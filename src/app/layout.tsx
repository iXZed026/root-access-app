import type { Metadata } from "next";
import "./globals.css";
import Layout from "@/components/Layout/Layout";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});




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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          (function () {
            const isDark = localStorage.getItem("darkTheme");
            if (isDark === "true") {
              document.documentElement.classList.add("dark");
            }
          })();
        `,
          }}
        />
      </head>
      <body
        cz-shortcut-listen="true"
        className={`${manrope.className} bg-[var(--light-bg2)] text-[var(--black-color)] dark:bg-[var(--dark-bg)] dark:text-[var(--white-color)]`}
      >
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
