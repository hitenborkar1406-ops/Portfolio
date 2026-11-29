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

const INTER_VARIABLE_FONT_FACE = `
@font-face {
    font-family: "InterVariableFramer";
    src: url("https://rsms.me/inter/font-files/InterVariable.woff2?v=4.0") format("woff2-variations");
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
}
`

export default function WeightHover({
    label = "Achievements",
    fromWeight = 400,
    toWeight = 900,
    staggerDuration = 28,
    staggerFrom = "center",
    fontSize = "clamp(2.2rem, 4.5vw, 3.4rem)",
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
                fontFamily: '"InterVariableFramer", "Inter", system-ui, sans-serif',
                fontSize,
                color,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                cursor: "default",
                ...style,
            }}
        >
            <style>{INTER_VARIABLE_FONT_FACE}</style>
            {letters.map((ch, i) => (
                <span
                    key={i}
                    style={{
                        display: "inline-block",
                        whiteSpace: "pre",
                        fontVariationSettings: `'wght' ${hovered ? toWeight : fromWeight}`,
                        color: hovered ? "#F5C36C" : color,
                        transition: `font-variation-settings 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${delays[i]}, color 0.35s ease ${delays[i]}`,
                    }}
                >
                    {ch}
                </span>
            ))}
        </span>
    )
}

