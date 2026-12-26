import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageProvider";
import { AppShell } from "@/components/AppShell";

export const metadata = { title: "MATCH VISION", description: "CS2 demo analysis platform" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <AppShell>{children}</AppShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
