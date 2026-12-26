"""
MATCH VISION - real CS2 demo parser.

Reads a .dem file with demoparser2 and prints a JSON summary to stdout.
Nothing is estimated or invented: every number comes from parsed game events.
Exit code 1 + a JSON error object on stderr if parsing fails.
"""
import json
import sys
from collections import defaultdict

from demoparser2 import DemoParser


def _rows(result):
    """demoparser2 returns a DataFrame for one event; normalise to list[dict]."""
    if result is None:
        return []
    if hasattr(result, "to_dict"):
        return result.to_dict(orient="records")
    return list(result)


def _events(parser, name, **kw):
    out = parser.parse_events(name, **kw)
    # Multi-event calls can return a list of (event_name, DataFrame) pairs.
    if isinstance(out, list) and out and isinstance(out[0], tuple):
        out = out[0][1]
    return _rows(out)


def fail(message, code="PARSE_FAILED"):
    sys.stderr.write(json.dumps({"error": code, "message": message}))
    sys.exit(1)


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

    # Players and their steam ids
    info_rows = _rows(parser.parse_player_info())
    players = {}
    for row in info_rows:
        sid = str(row.get("steamid"))
        if sid and sid != "None":
            players[sid] = {
                "steamid": sid,
                "name": row.get("name") or "unknown",
                "kills": 0,
                "deaths": 0,
                "assists": 0,
                "headshots": 0,
                "damage": 0,
                "mvps": 0,
                "weapons": defaultdict(int),
                "utility_damage": 0,
                "flashes_thrown": 0,
            }

    def player(sid, name):
        sid = str(sid)
        if sid not in players:
            players[sid] = {
                "steamid": sid, "name": name or "unknown", "kills": 0, "deaths": 0,
                "assists": 0, "headshots": 0, "damage": 0, "mvps": 0,
                "weapons": defaultdict(int), "utility_damage": 0, "flashes_thrown": 0,
            }
        return players[sid]

    # Round results
    round_ends = _events(parser, "round_end")
    rounds = []
    for i, r in enumerate(round_ends, start=1):
        rounds.append({
            "round": i,
            "winner": r.get("winner"),
            "reason": r.get("reason"),
        })

    # Kills, deaths, assists, headshots, weapons
    deaths = _events(parser, "player_death")
    timeline = []
    for d in deaths:
        attacker = d.get("attacker_steamid")
        victim = d.get("user_steamid")
        weapon = d.get("weapon") or "unknown"
        headshot = bool(d.get("headshot"))
        assister = d.get("assister_steamid")
        if attacker and str(attacker) != "None" and str(attacker) != str(victim):
            a = player(attacker, d.get("attacker_name"))
            a["kills"] += 1
            a["weapons"][weapon] += 1
            if headshot:
                a["headshots"] += 1
        if victim and str(victim) != "None":
            v = player(victim, d.get("user_name"))
            v["deaths"] += 1
        if assister and str(assister) != "None":
            player(assister, d.get("assister_name"))["assists"] += 1
        timeline.append({
            "tick": int(d.get("tick", 0) or 0),
            "type": "kill",
            "attacker": d.get("attacker_name"),
            "victim": d.get("user_name"),
            "weapon": weapon,
            "headshot": headshot,
        })

    # Damage for ADR (sum of health damage dealt by each attacker)
    for h in _events(parser, "player_hurt"):
        attacker = h.get("attacker_steamid")
        victim = h.get("user_steamid")
        if attacker and str(attacker) != "None" and str(attacker) != str(victim):
            dmg = int(h.get("dmg_health", 0) or 0)
            player(attacker, h.get("attacker_name"))["damage"] += dmg
            if h.get("weapon") in {"hegrenade", "inferno", "molotov", "incgrenade"}:
                player(attacker, h.get("attacker_name"))["utility_damage"] += dmg

    # Grenades thrown (utility statistics)
    for g in _events(parser, "flashbang_detonate"):
        sid = g.get("user_steamid")
        if sid and str(sid) != "None":
            player(sid, g.get("user_name"))["flashes_thrown"] += 1

    # MVPs
    for m in _events(parser, "round_mvp"):
        sid = m.get("user_steamid")
        if sid and str(sid) != "None":
            player(sid, m.get("user_name"))["mvps"] += 1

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
    player_list.sort(key=lambda p: (-p["kills"], p["deaths"]))

    result = {
        "map": map_name,
        "rounds_played": rounds_played,
        "players": player_list,
        "rounds": rounds,
        "timeline": timeline[:500],
        "warnings": [] if rounds_played else ["No round_end events found; round results unavailable."],
    }
    sys.stdout.write(json.dumps(result))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        fail("Usage: parse_demo.py <file.dem>", "USAGE")
    main(sys.argv[1])
