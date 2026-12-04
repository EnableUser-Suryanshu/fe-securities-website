"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/** Google Maps loads only when the visitor asks for it (privacy and page speed). */
export function MapEmbed({ embedUrl, mapsUrl, address }: { embedUrl: string; mapsUrl: string; address: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative h-full min-h-72 overflow-hidden bg-gradient-to-br from-sky to-fe-green-50/60">
      {loaded ? (
        <iframe
          title={`Map showing ${address}`}
          src={embedUrl}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <MapPin aria-hidden="true" className="size-7 text-fe-blue" strokeWidth={1.75} />
          <p className="max-w-xs text-[0.875rem] text-body">{address}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="min-h-11 cursor-pointer rounded-full border border-fe-blue/60 bg-white px-5 text-[0.875rem] font-medium text-fe-blue hover:bg-fe-blue-50"
            >
              Show map
            </button>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-fe-blue px-5 text-[0.875rem] font-medium text-white hover:bg-fe-blue-dark"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="text-[0.75rem] text-muted">The map is provided by Google and loads only when you choose to show it.</p>
        </div>
      )}
    </div>
  );
}
