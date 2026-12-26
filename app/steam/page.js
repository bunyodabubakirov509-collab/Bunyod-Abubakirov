"use client";
import { useI18n } from "@/lib/LanguageProvider";

export default function SteamPage() {
  const { t } = useI18n();
  return (
    <>
      <h1>{t("steam.title")}</h1>
      <div className="card stack">
        <p className="lead" style={{ margin: 0 }}>{t("steam.body")}</p>
        <span className="pill">{t("steam.status")}</span>
      </div>
    </>
  );
}
