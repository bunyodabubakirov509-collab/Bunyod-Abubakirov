"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";

export default function HomePage() {
  const { t } = useI18n();
  const [demos, setDemos] = useState(null);

  useEffect(() => {
    fetch("/api/demos").then((r) => r.json()).then((d) => setDemos(d.demos || [])).catch(() => setDemos([]));
  }, []);

  return (
    <>
      <h1>{t("home.title")}</h1>
      <p className="lead">{t("home.body")}</p>
      <Link href="/demo" className="btn">{t("home.cta")}</Link>

      <section className="section">
        <h2>{t("home.recent")}</h2>
        {demos === null ? <div className="empty">{t("common.loading")}</div>
          : demos.length === 0 ? <div className="empty">{t("home.empty")}</div>
          : <div className="stack">{demos.slice(0, 5).map((d) => (
              <Link key={d.id} href={`/matches/${d.id}`} className="list-row">
                <span>{d.filename}</span><span style={{ color: "var(--muted)" }}>{d.map}</span>
              </Link>))}</div>}
      </section>
    </>
  );
}
