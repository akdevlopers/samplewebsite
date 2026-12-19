"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import SearchResults from "@/components/SearchResults";

function SearchLoader() {
  const params = useSearchParams();
  return (
    <SearchResults
      from={params.get("from") ?? ""}
      to={params.get("to") ?? ""}
      date={params.get("date") ?? ""}
      operator={params.get("operator") ?? ""}
    />
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="section">
          <div className="container">
            <p className="muted">Loading buses...</p>
          </div>
        </main>
      }
    >
      <SearchLoader />
    </Suspense>
  );
}
