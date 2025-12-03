import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Data Analytics - Professional Reporting & Dashboard Services",
  description:
    "Expert data analysis, reporting, and dashboard solutions using JasperReports, Power BI, Tableau, and SQL.",
  keywords:
    "Data Analytics, JasperReports, Power BI, Tableau, SQL, ETL, Dashboard, Business Intelligence",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
