// src/app/(shop)/layOut.js


import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ShopLayout({ children }) {
  return (
    <>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">{children}</main>
      <Footer />
    </>
  );
}