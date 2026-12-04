"use client";

import { useEffect } from "react";

// Keeps the utm_* values of the first landing URL for this browser session, so a visitor who
// moves between pages before filling a form still carries them. Sent forms add
// salesforgeTracking() to the JSON they post.

const KEY = "salesforge_utm";
const UTM = ["source", "medium", "campaign", "term", "content"] as const;

function storeFirstLandingUtm() {
  try {
    if (sessionStorage.getItem(KEY) !== null) return;
    const params = new URLSearchParams(location.search);
    const utm = Object.fromEntries(UTM.flatMap((k) => { const v = params.get(`utm_${k}`); return v ? [[k, v.slice(0, 200)]] : []; }));
    sessionStorage.setItem(KEY, JSON.stringify(utm));
  } catch { /* storage blocked: tracking is optional */ }
}

export function salesforgeTracking() {
  storeFirstLandingUtm();
  let utm: Record<string, string> = {};
  try { utm = JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { /* ignore */ }
  return { page: { url: location.href, title: document.title }, utm };
}

/** Mounted once in the root layout. */
export function SalesforgeTracking() {
  useEffect(storeFirstLandingUtm, []);
  return null;
}
