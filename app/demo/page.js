"use client";
import { useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";
import { DemoUpload } from "@/components/DemoUpload";
import { DemoResults } from "@/components/DemoResults";

export default function DemoPage() {
  const { t } = useI18n();
  const [analysis, setAnalysis] = useState(null);
  return (
    <>
      <h1>{t("demo.title")}</h1>
      <DemoUpload onAnalysis={setAnalysis} />
      {analysis && <div className="section"><DemoResults analysis={analysis} /></div>}
    </>
  );
}
