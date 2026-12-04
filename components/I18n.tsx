"use client";
import { createContext, useContext, type ReactNode } from "react";
import { getDict, homePath, type Dict, type Lang } from "@/lib/i18n";

interface Ctx { lang: Lang; t: Dict; home: string }
const I18nContext = createContext<Ctx>({ lang: "fr", t: getDict("fr"), home: "/" });

/** Fournit langue + textes aux composants clients (les composants serveur reçoivent `lang` en prop). */
export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <I18nContext.Provider value={{ lang, t: getDict(lang), home: homePath(lang) }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
