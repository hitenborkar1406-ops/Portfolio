/* eslint-disable */
// Text Morph — Originkit

"use client"

import React, { useId, useMemo } from "react"

function mapEaseToCSS(ease: any): string {
    if (Array.isArray(ease) && ease.length === 4) {
        return `cubic-bezier(${ease.join(",")})`
    }
    switch (ease) {
        case "linear":
            return "linear"
        case "easeIn":
            return "ease-in"
        case "easeOut":
            return "ease-out"
        case "easeInOut":
            return "ease-in-out"
        default:
            return "ease-in-out"
    }
}

export default function TextMorph(props: any) {
    const {
        words = "Let's talk\nOpen to SDE Roles\nLet's ship something",
        color = "#F8F5EF",
        font = {
            fontFamily: '"Playfair Display", "Cinzel", Georgia, serif',
            fontSize: "var(--text-section, clamp(2.1rem, 1.6rem + 1.8vw, 3.4rem))",
            fontWeight: 700,
            lineHeight: "1.1em",
            letterSpacing: "-0.02em",
            textAlign: "center",
        },
        transition = { type: "tween", duration: 0.9, delay: 2.2, ease: "easeInOut" },
        tag = "div",
    } = props

    const morph = Math.max(0.1, transition?.duration ?? 0.9)
    const hold = Math.max(0, transition?.delay ?? 2.2)
    const easeCSS = mapEaseToCSS(transition?.ease ?? "easeInOut")
    const Tag = (tag ?? "div") as any

    const wordList = useMemo<string[]>(
        () =>
            (words as string)
                .split(/\r?\n|,/)
                .map((w) => w.trim())
                .filter(Boolean),
        [words]
    )

    const rawId = useId()
    const safeId = rawId.replace(/[:]/g, "")
    const animName = `tm-rot-${safeId}`

    const count = Math.max(1, wordList.length)
    const slot = morph + hold
    const cycle = slot * count
    const pct = (s: number) => Math.min(100, (s / cycle) * 100).toFixed(4)
    const mIn = pct(morph)
    const mHold = pct(morph + hold)
    const mOut = pct(2 * morph + hold)

    const keyframes = `
@keyframes ${animName} {
  0% {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(6%);
  }
  ${mIn}% {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0);
  }
  ${mHold}% {
    opacity: 1;
    filter: blur(0px);
    transform: translateY(0);
  }
  ${mOut}%, 100% {
    opacity: 0;
    filter: blur(6px);
    transform: translateY(-6%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .tm-word { animation: none !important; opacity: 0 !important; filter: none !important; }
  .tm-word:first-child { opacity: 1 !important; transform: translateY(0) !important; }
}
`

    // One grid cell reserves space for the longest wrapped phrase. The first
    // actual phrase stays visible when the visitor disables animation.
    return (
        <Tag style={{ display: "grid", width: "100%", ...font }}>
            <style>{keyframes}</style>
            <span style={{ display: "grid", placeItems: "center" }}>
                {wordList.map((word, i) => (
                    <span key={word} className="tm-word" style={{
                        gridArea: "1 / 1",
                        minWidth: 0,
                        textWrap: "balance",
                        color,
                        opacity: 0,
                        animation: `${animName} ${cycle}s ${(slot * i - morph).toFixed(3)}s infinite ${easeCSS}`,
                    }}>
                        {word}
                    </span>
                ))}
            </span>
        </Tag>
    )
}
