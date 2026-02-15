import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout/Layout";


export const metadata: Metadata = {
  title: "Root Access",
  description: "Learn everithing about it!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className="bg-[var(--light-bg)] text-[var(--black-color)] dark:bg-[var(--dark-bg)] dark:text-[var(--white-color)]"
      >
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
