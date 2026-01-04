import type { Metadata } from "next";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";

export const metadata: Metadata = {
  title: "TechFirm - Custom Software Development",
  description: "The complete AI-powered developer platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}