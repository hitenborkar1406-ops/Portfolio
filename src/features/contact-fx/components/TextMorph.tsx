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
            fontFamily: '"Instrument Serif", Georgia, serif',
            fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
            fontWeight: 700,
            lineHeight: "1.15em",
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
    const filterId = `tm-thr-${safeId}`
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
    filter: blur(18px);
    transform: translate(-50%, -50%) scale(0.84);
  }
  ${mIn}% {
    opacity: 1;
    filter: blur(0px);
    transform: translate(-50%, -50%) scale(1);
  }
  ${mHold}% {
    opacity: 1;
    filter: blur(0px);
    transform: translate(-50%, -50%) scale(1);
  }
  ${mOut}%, 100% {
    opacity: 0;
    filter: blur(18px);
    transform: translate(-50%, -50%) scale(1.16);
  }
}
`

    const typeface = font ?? {}
    const textAlign: string = (typeface as any)?.textAlign ?? "center"
    const fontStyle = Object.fromEntries(
        Object.entries(typeface).filter(([k]) => k !== "textAlign")
    )

    const longest = wordList.reduce(
        (acc, w) => (w.length > acc.length ? w : acc),
        ""
    )

    return (
        <Tag
            style={{
                position: "relative",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "visible",
                userSelect: "none",
            }}
        >
            <style>{keyframes}</style>

            <svg
                style={{
                    position: "absolute",
                    width: 0,
                    height: 0,
                    pointerEvents: "none",
                }}
                aria-hidden
            >
                <defs>
                    <filter id={filterId}>
                        <feColorMatrix
                            in="SourceGraphic"
                            type="matrix"
                            values="1 0 0 0 0
                                    0 1 0 0 0
                                    0 0 1 0 0
                                    0 0 0 24 -9"
                            result="goo"
                        />
                        <feComposite
                            in="SourceGraphic"
                            in2="goo"
                            operator="atop"
                        />
                    </filter>
                </defs>
            </svg>

            <div
                style={{
                    position: "relative",
                    filter: `url(#${filterId})`,
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: textAlign as any,
                    ...fontStyle,
                }}
            >
                <div
                    style={{
                        position: "relative",
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",
                        lineHeight: 1.2,
                        minHeight: "1.25em",
                    }}
                >
                    <span
                        style={{
                            visibility: "hidden",
                            whiteSpace: "nowrap",
                            display: "inline-block",
                        }}
                    >
                        {longest || " "}
                    </span>

                    {wordList.map((word, i) => (
                        <span
                            key={`${word}-${i}`}
                            style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                opacity: 0,
                                color,
                                whiteSpace: "nowrap",
                                animation: `${animName} ${cycle}s ${(slot * i).toFixed(3)}s infinite ${easeCSS}`,
                                willChange: "opacity, filter, transform",
                            }}
                        >
                            {word}
                        </span>
                    ))}
                </div>
            </div>
        </Tag>
    )
}

