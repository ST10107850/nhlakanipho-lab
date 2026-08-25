import { ClientOnly } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

function GradientBlob() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="h-[62%] w-[62%] rounded-full bg-gradient-accent opacity-30 blur-3xl" />
    </div>
  );
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

function LazyScene() {
  const [state, setState] = useState<"pending" | "ok" | "fallback">("pending");

  useEffect(() => {
    if (!supportsWebGL()) {
      setState("fallback");
      return;
    }
    const idle = window.setTimeout(() => setState("ok"), 200);
    return () => window.clearTimeout(idle);
  }, []);

  if (state !== "ok") return <GradientBlob />;

  return (
    <Suspense fallback={<GradientBlob />}>
      <HeroScene />
    </Suspense>
  );
}

export function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[520px]">
      <div
        aria-hidden
        className="absolute inset-[12%] rounded-full bg-primary/20 blur-[70px]"
      />
      <ClientOnly fallback={<GradientBlob />}>
        <LazyScene />
      </ClientOnly>
    </div>
  );
}
