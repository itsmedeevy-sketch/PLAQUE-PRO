"use client";
import { useEffect } from "react";
import { REF_KEY, refFromSearch } from "@/lib/attribution";

/** Mémorise la source du trafic (UTM) pour la session ; n'affiche rien. */
export default function RefCapture() {
  useEffect(() => {
    try {
      const ref = refFromSearch(window.location.search);
      if (ref) sessionStorage.setItem(REF_KEY, ref);
    } catch { /* stockage indisponible : sans effet */ }
  }, []);
  return null;
}
