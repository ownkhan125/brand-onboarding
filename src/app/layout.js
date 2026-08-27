import { Onest, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = Onest({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Nanolix Digital · Brand Onboarding",
  description:
    "The UI/UX agency that ships fast — brand onboarding to scope your project and start work.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
