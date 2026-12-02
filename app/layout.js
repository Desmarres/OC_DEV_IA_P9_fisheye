import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

export const metadata = {
  title: "Fisheye - Photographes professionnels",
  description: "Découvrez les photographes professionnels et leurs portfolios.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={dmSans.className}>
        {children}
      </body>
    </html>
  );
}
