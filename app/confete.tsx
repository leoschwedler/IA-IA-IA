"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

const CORES = ["#ffc61a", "#f5b800", "#4cc27d", "#ffffff", "#ff7a59"];

export default function Confete() {
  const [tamanho, setTamanho] = useState<{ w: number; h: number } | null>(null);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzir) return;

    const medir = () => setTamanho({ w: window.innerWidth, h: window.innerHeight });
    medir();
    setAtivo(true);
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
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
