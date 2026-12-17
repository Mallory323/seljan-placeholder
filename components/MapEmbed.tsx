"use client";

import { useState } from "react";

export function MapEmbed({ query, title }: { query: string; title: string }) {
  const [allowed, setAllowed] = useState(false);

  if (!allowed) {
    return (
      <button className="embed-consent" type="button" onClick={() => setAllowed(true)}>
        Load interactive map
        <small>Loads content from Google Maps</small>
      </button>
    );
  }

  return (
    <iframe
      title={title}
      referrerPolicy="no-referrer"
      src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
    />
  );
}
