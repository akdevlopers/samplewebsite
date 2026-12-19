"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import TicketView from "@/components/TicketView";

function TicketLoader() {
  const id = useSearchParams().get("id") ?? "";
  return <TicketView id={id} />;
}

export default function TicketPage() {
  return (
    <Suspense
      fallback={
        <main className="section">
          <div className="container">
            <p className="muted">Loading ticket...</p>
          </div>
        </main>
      }
    >
      <TicketLoader />
    </Suspense>
  );
}
