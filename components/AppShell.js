"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/LanguageProvider";

const NAV = [
  { href: "/", key: "nav.home", icon: "⌂" },
  { href: "/matches", key: "nav.matches", icon: "⚔" },
  { href: "/demo", key: "nav.demo", icon: "▶" },
  { href: "/players", key: "nav.players", icon: "◉" },
  { href: "/steam", key: "nav.steam", icon: "⎈" },
  { href: "/settings", key: "nav.settings", icon: "⚙" },
];

export function AppShell({ children }) {
  const pathname = usePathname();
  const { t } = useI18n();
  return (
    <div className="shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <span className="brand-mark">MV</span>
          <span className="brand-text">MATCH<br />VISION</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={`nav-link${active ? " active" : ""}`} aria-current={active ? "page" : undefined}>
                <span className="nav-icon" aria-hidden="true">{item.icon}</span>
                <span>{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>
        <p className="tagline">{t("tagline")}</p>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}
