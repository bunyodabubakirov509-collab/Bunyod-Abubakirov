"use client";
import { use, useEffect, useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";
import { DemoResults } from "@/components/DemoResults";

export default function MatchPage({ params }) {
  const { id } = use(params);
  const { t } = useI18n();
  const [analysis, setAnalysis] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(`/api/demos/${id}`).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => setAnalysis(d.analysis)).catch(() => setFailed(true));
  }, [id]);
  if (failed) return <div className="notice-error">{t("common.error")}</div>;
  if (!analysis) return <div className="empty">{t("common.loading")}</div>;
  return (
    <>
      <h1>{analysis.filename}</h1>
      <DemoResults analysis={analysis} />
    </>
  );
}
