import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Green Chillis — Market Entry for South Asia & Southeast Asia",
  description:
    "Green Chillis helps international education institutions enter, operate and grow across South Asia and Southeast Asia without building the complete local infrastructure themselves.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
