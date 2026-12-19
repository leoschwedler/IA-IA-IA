"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// O confete é decorativo e roda uma vez: a biblioteca só é baixada depois que
// a página já apareceu, e nunca para quem prefere movimento reduzido.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const CORES = ["#ffc61a", "#f5b800", "#4cc27d", "#ffffff", "#ff7a59"];

export default function Confete() {
  const [tamanho, setTamanho] = useState<{ w: number; h: number } | null>(null);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    const reduzir = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduzir) return;

    const medir = () =>
      setTamanho({ w: window.innerWidth, h: window.innerHeight });
    const iniciar = () => {
      medir();
      setAtivo(true);
    };

    // Espera o navegador ficar ocioso para não competir com a primeira pintura.
    const temIdle = "requestIdleCallback" in window;
    const ocioso = temIdle
      ? window.requestIdleCallback(iniciar, { timeout: 1500 })
      : window.setTimeout(iniciar, 300);

    window.addEventListener("resize", medir, { passive: true });
    return () => {
      if (temIdle) window.cancelIdleCallback(ocioso);
      else window.clearTimeout(ocioso);
      window.removeEventListener("resize", medir);
    };
  }, []);

  if (!ativo || !tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.w}
      height={tamanho.h}
      colors={CORES}
      numberOfPieces={350}
      recycle={false}
      gravity={0.18}
      initialVelocityY={14}
      tweenDuration={4000}
      onConfettiComplete={(c) => {
        c?.reset();
        setAtivo(false);
      }}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50 }}
    />
  );
}
