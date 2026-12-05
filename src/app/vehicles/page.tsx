import type { Metadata } from "next";
import { Suspense } from "react";
import Header from "@/components/Header";
import ListingBrowser from "@/components/listing/ListingBrowser";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { ALL_VEHICLES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Used & Premium Cars and Bikes for Sale | Motoryn",
  description:
    "Browse every vehicle at Motoryn in one place: used cars, used bikes, premium cars and premium bikes. Filter by type, brand, model, price, year, kilometres and more.",
};

export default function VehiclesPage() {
  return (
    <>
      <Header />
      <main className="pt-18">
        <h1 className="sr-only">Used and Premium Cars and Bikes for Sale</h1>
        <Suspense fallback={<div className="mx-auto h-[60vh] max-w-7xl" />}>
          <ListingBrowser items={ALL_VEHICLES} noun="vehicles" />
        </Suspense>
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
