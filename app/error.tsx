"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto my-12 max-w-lg rounded-xl bg-[#C0392B] p-6 text-white">
      <h2 className="font-headline text-2xl">Haɗin yanar-gizo ya ƙare</h2>
      <p className="mt-2 text-sm">An samu matsala wajen loda bayanai. Da fatan a sake gwadawa.</p>
      <Button className="mt-4" variant="secondary" onClick={reset}>
        Sake gwadawa
      </Button>
    </div>
  );
}
