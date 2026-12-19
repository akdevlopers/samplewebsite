import { Suspense } from "react";
import BusPageClient from "@/components/BusPageClient";
import { BUSES } from "@/data/buses";

export const dynamicParams = false;

export function generateStaticParams() {
  return BUSES.map((bus) => ({ id: bus.id }));
}

export default async function BusPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Suspense fallback={<Loading text="Loading seats..." />}>
      <BusPageClient busId={id} />
    </Suspense>
  );
}

function Loading({ text }: { text: string }) {
  return (
    <main className="section">
      <div className="container">
        <p className="muted">{text}</p>
      </div>
    </main>
  );
}
