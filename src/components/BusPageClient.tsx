"use client";

import { useSearchParams } from "next/navigation";
import BusSeatSelect from "@/components/BusSeatSelect";

export default function BusPageClient({ busId }: { busId: string }) {
  const date = useSearchParams().get("date") ?? "";
  return <BusSeatSelect busId={busId} date={date} />;
}
