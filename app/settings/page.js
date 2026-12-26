"use client";
import { useI18n, } from "@/lib/LanguageProvider";
import { LANGUAGES } from "@/lib/i18n";

export default function SettingsPage() {
  const { t, lang, setLang } = useI18n();
  return (
    <>
      <h1>{t("settings.title")}</h1>
      <div className="card stack">
        <label className="stack">
          <span style={{ fontWeight: 600 }}>{t("settings.language")}</span>
          <span className="lead" style={{ margin: 0 }}>{t("settings.languageHint")}</span>
          <select className="select" value={lang} onChange={(e) => setLang(e.target.value)}>
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
        </label>
        <div>
          <span style={{ fontWeight: 600 }}>{t("settings.theme")}</span>
          <p className="lead" style={{ margin: "4px 0 0" }}>{t("settings.themeValue")}</p>
        </div>
        <div>
          <span style={{ fontWeight: 600 }}>{t("settings.about")}</span>
          <p className="lead" style={{ margin: "4px 0 0" }}>MATCH VISION · {t("settings.version")} 0.1.0</p>
        </div>
      </div>
    </>
  );
}
