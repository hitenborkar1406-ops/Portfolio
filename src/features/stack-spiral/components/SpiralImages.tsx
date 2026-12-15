// Spiral Images — adapted from Originkit for the portfolio's SVG cards.
import React, { useEffect, useRef } from "react"

const angleRange = 2.5 * Math.PI * 2
const speed = 0.021 // fraction of the path travelled per second

// Tabulate the arc length of the unit spiral once. Equal distances along
// the curve keep neighbouring cards apart as the radius decreases.
function makeArcTable() {
    const samples = 1024
    const lengths = new Float32Array(samples + 1)
    for (let i = 1; i <= samples; i++) {
        const radius = 1 - (i - 0.5) / samples
        lengths[i] = lengths[i - 1] + Math.hypot(1, radius * angleRange) / samples
    }
    const table = new Float32Array(samples + 1)
    let j = 1
    for (let i = 0; i <= samples; i++) {
        const target = lengths[samples] * i / samples
        while (j < samples && lengths[j] < target) j++
        const fraction = (target - lengths[j - 1]) / (lengths[j] - lengths[j - 1])
        table[i] = (j - 1 + fraction) / samples
    }
    return table
}

const arcTable = makeArcTable()

function arcToPosition(distance: number) {
    const x = distance * (arcTable.length - 1)
    const i = Math.floor(x)
    return arcTable[i] + (arcTable[i + 1] - arcTable[i]) * (x - i)
}

interface SpiralProps {
    images: { src: string }[]
    label: string
    paused: boolean
}

export default function SpiralImages({ images, label, paused }: SpiralProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const progress = useRef(0)
    const hovered = useRef(false)
    const cards = useRef<HTMLImageElement[]>([])

    useEffect(() => {
        cards.current = images.map(({ src }) => {
            const image = new Image()
            image.src = src
            return image
        })
    }, [images])

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext("2d")
        if (!canvas || !ctx) return

        const items = cards.current
        let visible = false
        let frame = 0
        let last = 0

        function requestDraw() {
            if (visible && !frame) frame = requestAnimationFrame(draw)
        }

        const draw = (now: number) => {
            frame = 0
            if (!visible) return
            const delta = last ? Math.min((now - last) / 1000, 0.1) : 0
            last = now
            if (!paused) {
                progress.current = (progress.current + delta * speed * (hovered.current ? 0.35 : 1)) % 1
                requestDraw()
            }

            const size = canvas.width
            ctx.clearRect(0, 0, size, size)
            for (let i = 0; i < items.length; i++) {
                const image = items[i]
                if (!image.complete || !image.naturalWidth) continue

                // Start halfway between slots so all tools appear in the still view.
                const distance = (progress.current + (i + 0.5) / items.length) % 1
                const t = arcToPosition(distance)
                const angle = t * angleRange
                const radius = (1 - t) * size * 0.45
                const width = size * 0.165 * Math.pow(1 - t, 0.4)
                const height = width * image.naturalHeight / image.naturalWidth

                ctx.save()
                // The widest turn starts on the right, so offset the origin to centre the full path.
                ctx.translate(size * 0.46 + radius * Math.cos(angle), size / 2 - radius * Math.sin(angle))
                ctx.rotate(-angle - Math.atan2((1 - t) * angleRange, -1))
                ctx.globalAlpha = Math.min(1, Math.min(distance, 1 - distance) * items.length * 2)
                ctx.drawImage(image, -width / 2, -height / 2, width, height)
                ctx.restore()
            }
        }

        const resize = new ResizeObserver(() => {
            const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2))
            if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size
            requestDraw()
        })
        const visibility = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            last = 0
            requestDraw()
        })
        resize.observe(canvas)
        visibility.observe(canvas)
        for (const image of items) image.addEventListener("load", requestDraw)
        return () => {
            cancelAnimationFrame(frame)
            visibility.disconnect()
            resize.disconnect()
            for (const image of items) image.removeEventListener("load", requestDraw)
        }
    }, [images, paused])

    return (
        <canvas
            ref={canvasRef}
            role="img"
            aria-label={label}
            onPointerEnter={() => { hovered.current = true }}
            onPointerLeave={() => { hovered.current = false }}
            style={{ display: "block", width: "100%", height: "100%" }}
        />
    )
}
