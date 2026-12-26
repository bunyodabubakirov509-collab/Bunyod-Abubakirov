"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";

export default function MatchesPage() {
  const { t } = useI18n();
  const [demos, setDemos] = useState(null);
  useEffect(() => {
    fetch("/api/demos").then((r) => r.json()).then((d) => setDemos(d.demos || [])).catch(() => setDemos([]));
  }, []);
  return (
    <>
      <h1>{t("matches.title")}</h1>
      {demos === null ? <div className="empty">{t("common.loading")}</div>
        : demos.length === 0 ? <div className="empty">{t("matches.empty")}</div>
        : <div className="stack">{demos.map((d) => (
            <Link key={d.id} href={`/matches/${d.id}`} className="list-row">
              <span>{d.filename}</span>
              <span style={{ color: "var(--muted)" }}>{d.map} · {t("demo.roundsPlayed")} {d.rounds_played} · {t("matches.open")} →</span>
            </Link>))}</div>}
    </>
  );
}
