"use client";
import { useI18n } from "@/lib/LanguageProvider";

export function DemoResults({ analysis }) {
  const { t } = useI18n();
  const rounds = analysis.rounds || [];
  const players = analysis.players || [];

  return (
    <div className="stack">
      <div className="grid grid-3">
        <div className="card"><div className="stat-label">{t("demo.map")}</div><div className="stat-value">{analysis.map}</div></div>
        <div className="card"><div className="stat-label">{t("demo.roundsPlayed")}</div><div className="stat-value">{analysis.rounds_played}</div></div>
        <div className="card"><div className="stat-label">{t("demo.player")}</div><div className="stat-value">{players.length}</div></div>
      </div>

      {analysis.warnings?.map((w) => <div key={w} className="empty">{w}</div>)}

      <section className="card section">
        <h2>{t("demo.scoreboard")}</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t("demo.player")}</th><th>{t("demo.kills")}</th><th>{t("demo.deaths")}</th><th>{t("demo.assists")}</th>
                <th>{t("demo.kd")}</th><th>{t("demo.adr")}</th><th>{t("demo.hs")}</th><th>{t("demo.mvps")}</th>
                <th>{t("demo.utility")}</th><th>{t("demo.flashes")}</th><th>{t("demo.weapons")}</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.steamid}>
                  <td>{p.name}</td><td>{p.kills}</td><td>{p.deaths}</td><td>{p.assists}</td>
                  <td>{p.kd.toFixed(2)}</td><td>{p.adr}</td><td>{p.headshot_pct}%</td><td>{p.mvps}</td>
                  <td>{p.utility_damage}</td><td>{p.flashes_thrown}</td>
                  <td style={{ textAlign: "left" }}>{Object.keys(p.weapons).slice(0, 3).join(", ") || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card section">
        <h2>{t("demo.rounds")}</h2>
        {rounds.length === 0 ? (
          <div className="empty">{t("demo.noRounds")}</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>{t("demo.winner")}</th><th>{t("demo.reason")}</th></tr></thead>
              <tbody>
                {rounds.map((r) => (
                  <tr key={r.round}>
                    <td>{r.round}</td>
                    <td><span className={`pill ${String(r.winner).toLowerCase() === "ct" ? "ct" : "t"}`}>{String(r.winner).toLowerCase() === "ct" ? t("demo.ct") : t("demo.t")}</span></td>
                    <td>{r.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card section">
        <h2>{t("demo.timeline")}</h2>
        {(analysis.timeline || []).length === 0 ? (
          <div className="empty">—</div>
        ) : (
          <ol className="timeline" style={{ padding: 0, margin: 0 }}>
            {analysis.timeline.map((e, i) => (
              <li key={`${e.tick}-${i}`}>
                <b>{e.attacker}</b> → <b>{e.victim}</b> · {e.weapon}
                {e.headshot && <span className="kill-hs"> · {t("demo.headshot")}</span>}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
