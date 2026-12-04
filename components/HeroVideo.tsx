"use client";
import { useEffect, useRef, useState } from "react";
import HeroLogo from "./HeroLogo";

/** Instant (s) où le logo apparaît : la voiture est révélée, la traînée lime entoure le véhicule. */
const LOGO_AT = 8.45;
const BASE = "/media/hero-v1";
type Mode = "pending" | "video" | "still";
type Variant = "1080" | "720";
// Profils H.264 déclarés pour que le navigateur écarte un format qu'il ne sait pas lire sans rien télécharger.
const MP4_TYPE: Record<Variant, string> = { "1080": 'video/mp4; codecs="avc1.640029"', "720": 'video/mp4; codecs="avc1.640028"' };

interface Props { pauseLabel: string; playLabel: string }

/**
 * Fond vidéo du hero.
 * - SSR : seule l'affiche (1re image de la vidéo) est rendue → aucun écran noir, LCP rapide, pas de décalage.
 * - Après hydratation : choix du fichier (1080p ≥ 768 px, 720p en dessous), WebM puis MP4.
 * - Repli « image fixe + logo » : mouvement réduit, économie de données, connexion lente, lecture bloquée ou erreur.
 * - Le logo se révèle sur la fin de la séquence, synchronisé sur l'horloge de la vidéo (et non sur un minuteur).
 */
export default function HeroVideo({ pauseLabel, playLabel }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fails = useRef(0);
  const userPaused = useRef(false);
  const [mode, setMode] = useState<Mode>("pending");
  const [variant, setVariant] = useState<Variant>("1080");
  const [playing, setPlaying] = useState(false);
  const [logoOn, setLogoOn] = useState(false);
  const [paused, setPaused] = useState(false);

  // 1) Choix du mode et du fichier
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slow = conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g";
    if (reduce || slow) { setMode("still"); return; }
    setVariant(window.matchMedia("(min-width: 768px)").matches ? "1080" : "720");
    // L'affiche couvre ce court délai : la vidéo ne se télécharge qu'une fois la page chargée.
    let t = 0;
    const start = () => { t = window.setTimeout(() => setMode("video"), 150); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { window.clearTimeout(t); window.removeEventListener("load", start); };
  }, []);

  // 2) Lecture, repli si bloquée, pause hors écran, synchronisation du logo
  useEffect(() => {
    const v = video.current;
    if (mode !== "video" || !v) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p) p.catch(() => setMode("still")); // autoplay refusé (ex. économie d'énergie iOS)

    const io = new IntersectionObserver(([e]) => {
      if (userPaused.current) return;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.15 });
    if (box.current) io.observe(box.current);

    let stop = false;
    let raf = 0;
    const check = () => setLogoOn(v.currentTime >= LOGO_AT);
    type RVFC = (cb: () => void) => number;
    const rvfc = (v as HTMLVideoElement & { requestVideoFrameCallback?: RVFC }).requestVideoFrameCallback?.bind(v);
    const loop = () => { if (stop) return; check(); if (rvfc) rvfc(loop); else raf = requestAnimationFrame(loop); };
    if (rvfc) rvfc(loop); else raf = requestAnimationFrame(loop);
    v.addEventListener("seeked", check);

    return () => { stop = true; cancelAnimationFrame(raf); io.disconnect(); v.removeEventListener("seeked", check); };
  }, [mode, variant]);

  const sourceError = () => { fails.current += 1; if (fails.current >= 2) setMode("still"); };

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}); setPaused(false); }
    else { userPaused.current = true; v.pause(); setPaused(true); }
  };

  const still = mode === "still";
  return (
    <div ref={box} data-testid="hero-media" data-mode={mode} className="absolute inset-0 overflow-hidden bg-midnight">
      {/* Affiche = 1re image de la vidéo (démarrage sans saut) ; mouvement réduit → image « révélation » dès le HTML serveur */}
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={`${BASE}-still-1280.jpg 1280w, ${BASE}-still-1920.jpg 1920w`} sizes="100vw" />
        <img
          src={`${BASE}-poster-1280.jpg`}
          srcSet={`${BASE}-poster-1280.jpg 1280w, ${BASE}-poster-1920.jpg 1920w`}
          sizes="100vw"
          width={1920}
          height={1080}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-[50%_52%]"
        />
      </picture>

      {still && (
        <img
          src={`${BASE}-still-1280.jpg`}
          srcSet={`${BASE}-still-1280.jpg 1280w, ${BASE}-still-1920.jpg 1920w`}
          sizes="100vw"
          width={1920}
          height={1080}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-[50%_52%]"
        />
      )}

      {mode === "video" && (
        <video
          key={variant}
          ref={video}
          className={`hero-video absolute inset-0 h-full w-full object-cover object-center lg:object-[50%_52%] ${playing ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={`${BASE}-poster-1280.jpg`}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setPlaying(true)}
        >
          <source src={`${BASE}-${variant}.webm`} type="video/webm; codecs=vp9" onError={sourceError} />
          <source src={`${BASE}-${variant}.mp4`} type={MP4_TYPE[variant]} onError={sourceError} />
        </video>
      )}

      {/* Lisibilité : voiles sombres discrets, seulement là où le texte se superpose (desktop) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[58%] bg-gradient-to-t from-midnight via-midnight/70 to-transparent lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-0 hidden w-[52%] bg-gradient-to-r from-midnight/70 to-transparent rtl:bg-gradient-to-l lg:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-midnight/70 to-transparent" />

      {/* Logo final (au-dessus de la voiture, jamais dupliqué : la vidéo n'en contient pas) */}
      <div aria-hidden="true" className="pointer-events-none absolute start-1/2 top-[17%] w-[56%] max-w-[560px] -translate-x-1/2 rtl:translate-x-1/2 lg:top-[20%] lg:w-[31%]">
        <HeroLogo on={logoOn} staticMode={still} />
      </div>

      {mode === "video" && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? playLabel : pauseLabel}
          className="absolute bottom-3 end-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-midnight/60 text-white backdrop-blur transition-colors hover:border-lime hover:text-lime active:scale-95 lg:bottom-auto lg:end-8 lg:top-24"
        >
          {paused ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" /></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1" /><rect x="9.5" y="2.5" width="3" height="11" rx="1" /></svg>
          )}
        </button>
      )}
    </div>
  );
}
