"use client";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";

// Aggregates player numbers across every analysed demo. Uses only parsed values.
export default function PlayersPage() {
  const { t } = useI18n();
  const [rows, setRows] = useState(null);

  useEffect(() => {
    (async () => {
      const list = (await (await fetch("/api/demos")).json()).demos || [];
      const details = await Promise.all(list.map((d) => fetch(`/api/demos/${d.id}`).then((r) => r.json()).then((j) => j.analysis)));
      const agg = new Map();
      for (const a of details) {
        for (const p of a.players || []) {
          const row = agg.get(p.steamid) || { steamid: p.steamid, name: p.name, demos: 0, kills: 0, deaths: 0, damage: 0, rounds: 0, headshots: 0 };
          row.demos += 1; row.kills += p.kills; row.deaths += p.deaths; row.damage += p.damage; row.rounds += a.rounds_played; row.headshots += p.headshots;
          agg.set(p.steamid, row);
        }
      }
      setRows([...agg.values()].map((r) => ({ ...r, kd: r.deaths ? r.kills / r.deaths : r.kills, adr: r.rounds ? r.damage / r.rounds : 0, hs: r.kills ? (100 * r.headshots) / r.kills : 0 })).sort((a, b) => b.kills - a.kills));
    })().catch(() => setRows([]));
  }, []);

  return (
    <>
      <h1>{t("players.title")}</h1>
      {rows === null ? <div className="empty">{t("common.loading")}</div>
        : rows.length === 0 ? <div className="empty">{t("players.empty")}</div>
        : <div className="card table-wrap"><table><thead><tr>
            <th>{t("demo.player")}</th><th>{t("players.matchesCount")}</th><th>{t("demo.kills")}</th><th>{t("demo.deaths")}</th><th>{t("demo.kd")}</th><th>{t("demo.adr")}</th><th>{t("demo.hs")}</th>
          </tr></thead><tbody>{rows.map((r) => (
            <tr key={r.steamid}><td>{r.name}</td><td>{r.demos}</td><td>{r.kills}</td><td>{r.deaths}</td><td>{r.kd.toFixed(2)}</td><td>{r.adr.toFixed(1)}</td><td>{r.hs.toFixed(1)}%</td></tr>
          ))}</tbody></table></div>}
    </>
  );
}
