/* eslint-disable */
// Weight Hover — Originkit (adapted with CSS variable-font staggered transitions)

import React, { useMemo, useState } from "react"

type StaggerFrom = "first" | "last" | "center" | "random"

type Props = {
    label: string
    fromWeight?: number
    toWeight?: number
    staggerDuration?: number
    staggerFrom?: StaggerFrom
    fontSize?: string | number
    color?: string
    style?: React.CSSProperties
}

export default function WeightHover({
    label = "Achievements",
    fromWeight = 700,
    toWeight = 900,
    staggerDuration = 28,
    staggerFrom = "center",
    fontSize = "var(--text-section, clamp(2.1rem, 1.6rem + 1.8vw, 3.4rem))",
    color = "#F8F5EF",
    style,
}: Props) {
    const [hovered, setHovered] = useState(false)
    const letters = useMemo(() => (label ? label.split("") : []), [label])

    const delays = useMemo(() => {
        const len = letters.length
        return letters.map((_, i) => {
            let idx = i
            if (staggerFrom === "last") idx = len - 1 - i
            else if (staggerFrom === "center") idx = Math.abs(i - (len - 1) / 2)
            return `${Math.round(idx * staggerDuration)}ms`
        })
    }, [letters, staggerDuration, staggerFrom])

    return (
        <span
            className="ok-weight-hover"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: "inline-flex",
                flexWrap: "wrap",
                fontFamily: 'var(--font-display, "Playfair Display", "Cinzel", Georgia, serif)',
                fontWeight: fromWeight,
                fontSize,
                color,
                lineHeight: 1.24,
                verticalAlign: "top",
                letterSpacing: "-0.02em",
                cursor: "default",
                ...style,
            }}
        >
            {letters.map((ch, i) => (
                <span
                    key={i}
                    style={{
                        display: "inline-block",
                        whiteSpace: "pre",
                        fontWeight: hovered ? toWeight : fromWeight,
                        color: hovered ? "var(--section-accent)" : color,
                        transform: hovered ? "translateY(-1px)" : "translateY(0)",
                        transition: `color 0.35s ease ${delays[i]}, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1) ${delays[i]}`,
                    }}
                >
                    {ch}
                </span>
            ))}
        </span>
    )
}

