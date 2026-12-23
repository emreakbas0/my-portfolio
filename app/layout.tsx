import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Shell } from "./shell";

export const metadata: Metadata = {
  title: { default: "Emre Akbaş | Software Engineer", template: "%s | Emre Akbaş" },
  description: "Emre Akbaş’s software projects, backend development experience, AI work and travel journal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell></body>
    </html>
  );
}
