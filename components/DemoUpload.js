"use client";
import { useRef, useState } from "react";
import { useI18n } from "@/lib/LanguageProvider";

// phase: idle | uploading | parsing | done | error
export function DemoUpload({ onAnalysis }) {
  const { t } = useI18n();
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [phase, setPhase] = useState("idle");
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  function errorText(code) {
    return t(`demo.errors.${code}`) || t("common.error");
  }

  function upload(file) {
    setError(null);
    if (!file.name.toLowerCase().endsWith(".dem")) {
      setError(errorText("BAD_EXTENSION"));
      setPhase("error");
      return;
    }
    setPhase("uploading");
    setProgress(0);

    const form = new FormData();
    form.append("demo", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/demos");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.upload.onload = () => setPhase("parsing");
    xhr.onerror = () => {
      setError(errorText("NETWORK"));
      setPhase("error");
    };
    xhr.onload = () => {
      let body = null;
      try { body = JSON.parse(xhr.responseText); } catch { /* non-JSON */ }
      if (xhr.status >= 200 && xhr.status < 300 && body?.analysis) {
        setPhase("done");
        onAnalysis(body.analysis);
      } else {
        setError(errorText(body?.error?.code || "PARSE_FAILED"));
        setPhase("error");
      }
    };
    xhr.send(form);
  }

  function onDrop(e) {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  }

  const busy = phase === "uploading" || phase === "parsing";

  return (
    <div className="stack">
      <div
        className={`dropzone${drag ? " drag" : ""}`}
        role="button"
        tabIndex={0}
        aria-disabled={busy}
        onClick={() => !busy && inputRef.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && !busy && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); if (!busy) setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => !busy && onDrop(e)}
      >
        <p style={{ fontSize: 18, margin: "0 0 6px" }}>{t("demo.drop")}</p>
        <p className="lead" style={{ margin: 0 }}>{t("demo.hint")}</p>
        <input
          ref={inputRef}
          type="file"
          accept=".dem"
          hidden
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
        />
      </div>

      {phase === "uploading" && (
        <div className="card stack">
          <span>{t("demo.uploading")} — {progress}%</span>
          <div className="progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }} /></div>
        </div>
      )}
      {phase === "parsing" && (
        <div className="card stack">
          <span>{t("demo.parsing")}</span>
          <div className="progress indeterminate" role="progressbar" aria-label={t("demo.parsing")}><span /></div>
          <span className="lead" style={{ margin: 0 }}>{t("demo.parseNote")}</span>
        </div>
      )}
      {phase === "done" && <p style={{ color: "var(--win)", margin: 0 }}>{t("demo.done")}</p>}
      {error && <div className="notice-error" role="alert">{error}</div>}
      {(phase === "error" || phase === "done") && (
        <div><button className="btn btn-ghost" onClick={() => { setPhase("idle"); setError(null); }}>{t("demo.retry")}</button></div>
      )}
    </div>
  );
}
