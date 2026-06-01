import { LoadingGrid } from "@/components/LoadingGrid";

export default function Loading() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-2/3 animate-pulse rounded-md bg-[#0A4A2E]/20" />
      <LoadingGrid />
    </div>
  );
}
