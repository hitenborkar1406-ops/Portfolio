/* eslint-disable */
// Pixel Reveal — Crisp portrait frame without obstructing facial detail

import * as React from "react"

type Direction = "up" | "down" | "left" | "right"

type Props = {
    imageSrc: string
    gridSize?: number
    transitionColor?: string
    edgeHeight?: number
    transition?: {
        type?: "tween" | "spring"
        duration?: number
        ease?: string | number[]
    }
    direction?: Direction
    onRevealComplete?: () => void
    style?: React.CSSProperties
}

export default function PixelReveal({
    imageSrc,
    onRevealComplete,
    style,
}: Props) {
    React.useEffect(() => {
        onRevealComplete?.()
    }, [onRevealComplete])

    return (
        <div
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                background: "#0a0d16",
                ...style,
            }}
        >
            {imageSrc ? (
                <img
                    src={imageSrc}
                    alt="Hiten Borkar"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center 12%",
                        display: "block",
                        userSelect: "none",
                        pointerEvents: "none",
                    }}
                />
            ) : null}
        </div>
    )
}
