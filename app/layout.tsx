import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aptus Data Labs — Build. Orchestrate. Scale Enterprise AI Agents.",
  description:
    "Aptus Data Labs helps enterprises modernize data, cloud and AI foundations, deploy Generative and Agentic AI, and scale intelligent solutions across industries.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Urbanist:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
