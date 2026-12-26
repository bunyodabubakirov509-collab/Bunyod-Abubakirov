"""
MATCH VISION - real CS2 demo parser.

Reads a .dem file with demoparser2 and prints a JSON summary to stdout.
Nothing is estimated or invented: every number comes from parsed game events.
Exit code 1 + a JSON error object on stderr if parsing fails.
"""
import json
import re
import sys
from collections import defaultdict

from demoparser2 import DemoParser

STEAM_ID_RE = re.compile(r"^7656119\d{10}$")


def valid_sid(value):
    """Return the steamid as a string if it is a real Steam64 id, else None."""
    if value is None:
        return None
    text = str(value)
    if text.endswith(".0"):
        text = text[:-2]
    return text if STEAM_ID_RE.match(text) else None


def _rows(result):
    """demoparser2 returns a DataFrame for one event; normalise to list[dict]."""
    if result is None:
        return []
    if hasattr(result, "to_dict"):
        return result.to_dict(orient="records")
    return list(result)


def _events(parser, name):
    try:
        out = parser.parse_event(name)
    except TypeError:
        out = parser.parse_events([name])
    if isinstance(out, list) and out and isinstance(out[0], tuple):
        out = out[0][1]
    return _rows(out)


def fail(message, code="PARSE_FAILED"):
    sys.stderr.write(json.dumps({"error": code, "message": message}))
    sys.exit(1)


def clean_name(value):
    if value is None or (isinstance(value, float) and value != value):
        return None
    return str(value)


def main(path):
    try:
        parser = DemoParser(path)
    except Exception as exc:  # corrupt or non-demo file
        fail(f"Could not open demo: {exc}", "INVALID_DEMO")

    try:
        header = parser.parse_header()
    except Exception as exc:
        fail(f"Could not read demo header: {exc}", "INVALID_DEMO")

    map_name = header.get("map_name") or header.get("map") or "unknown"

    players = {}

    def player(sid, name):
        if sid not in players:
            players[sid] = {
                "steamid": sid, "name": clean_name(name) or "unknown", "kills": 0, "deaths": 0,
                "assists": 0, "headshots": 0, "damage": 0, "mvps": None,
                "weapons": defaultdict(int), "utility_damage": 0, "flashes_thrown": 0,
            }
        elif players[sid]["name"] == "unknown" and clean_name(name):
            players[sid]["name"] = clean_name(name)
        return players[sid]

    # Player names from the demo header info
    for row in _rows(parser.parse_player_info()):
        sid = valid_sid(row.get("steamid"))
        if sid:
            player(sid, row.get("name"))

    # Round results
    round_ends = _events(parser, "round_end")
    rounds = [
        {"round": i, "winner": r.get("winner"), "reason": r.get("reason")}
        for i, r in enumerate(round_ends, start=1)
    ]

    # Kills, deaths, assists, headshots, weapons
    timeline = []
    for d in _events(parser, "player_death"):
        attacker = valid_sid(d.get("attacker_steamid"))
        victim = valid_sid(d.get("user_steamid"))
        assister = valid_sid(d.get("assister_steamid"))
        weapon = clean_name(d.get("weapon")) or "unknown"
        headshot = bool(d.get("headshot"))
        if attacker and attacker != victim:
            a = player(attacker, d.get("attacker_name"))
            a["kills"] += 1
            a["weapons"][weapon] += 1
            if headshot:
                a["headshots"] += 1
        if victim:
            player(victim, d.get("user_name"))["deaths"] += 1
        if assister and assister != victim:
            player(assister, d.get("assister_name"))["assists"] += 1
        timeline.append({
            "tick": int(d.get("tick", 0) or 0),
            "type": "kill",
            "attacker": clean_name(d.get("attacker_name")),
            "victim": clean_name(d.get("user_name")),
            "weapon": weapon,
            "headshot": headshot,
        })

    # Damage for ADR (health damage dealt by each attacker to an enemy)
    utility_weapons = {"hegrenade", "inferno", "molotov", "incgrenade"}
    for h in _events(parser, "player_hurt"):
        attacker = valid_sid(h.get("attacker_steamid"))
        victim = valid_sid(h.get("user_steamid"))
        if attacker and attacker != victim:
            dmg = int(h.get("dmg_health", 0) or 0)
            p = player(attacker, h.get("attacker_name"))
            p["damage"] += dmg
            if h.get("weapon") in utility_weapons:
                p["utility_damage"] += dmg

    # Grenades thrown (utility statistics)
    for g in _events(parser, "flashbang_detonate"):
        sid = valid_sid(g.get("user_steamid"))
        if sid:
            player(sid, g.get("user_name"))["flashes_thrown"] += 1

    # MVP: only reported when the demo actually contains round_mvp events
    mvp_events = _events(parser, "round_mvp")
    mvp_available = len(mvp_events) > 0
    if mvp_available:
        for m in mvp_events:
            sid = valid_sid(m.get("user_steamid"))
            if sid:
                p = player(sid, m.get("user_name"))
                p["mvps"] = (p["mvps"] or 0) + 1

    rounds_played = len(rounds)
    player_list = []
    for p in players.values():
        kills = p["kills"]
        deaths_n = p["deaths"]
        player_list.append({
            "steamid": p["steamid"],
            "name": p["name"],
            "kills": kills,
            "deaths": deaths_n,
            "assists": p["assists"],
            "kd": round(kills / deaths_n, 2) if deaths_n else float(kills),
            "headshots": p["headshots"],
            "headshot_pct": round(100 * p["headshots"] / kills, 1) if kills else 0.0,
            "damage": p["damage"],
            "adr": round(p["damage"] / rounds_played, 1) if rounds_played else 0.0,
            "mvps": p["mvps"],
            "utility_damage": p["utility_damage"],
            "flashes_thrown": p["flashes_thrown"],
            "weapons": dict(sorted(p["weapons"].items(), key=lambda kv: -kv[1])),
        })
    # Drop players with no activity at all (spectators, bots)
    player_list = [p for p in player_list if p["kills"] or p["deaths"] or p["assists"] or p["damage"]]
    player_list.sort(key=lambda p: (-p["kills"], p["deaths"]))

    warnings = []
    if not rounds_played:
        warnings.append("No round_end events found; round results unavailable.")
    if not mvp_available:
        warnings.append("MVP data is not present in this demo.")

    result = {
        "map": map_name,
        "rounds_played": rounds_played,
        "mvp_available": mvp_available,
        "players": player_list,
        "rounds": rounds,
        "timeline": timeline[:500],
        "warnings": warnings,
    }
    # Replace NaN/Infinity (invalid in JSON) with null
    safe = json.loads(json.dumps(result), parse_constant=lambda c: None)
    sys.stdout.write(json.dumps(safe))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        fail("Usage: parse_demo.py <file.dem>", "USAGE")
    main(sys.argv[1])
