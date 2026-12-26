// Spiral Images — adapted from Originkit for the portfolio's SVG cards.
import React, { useEffect, useRef, useState } from "react"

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
    images: { src: string; name: string; usage: string }[]
    label: string
    paused: boolean
}

export default function SpiralImages({ images, label, paused }: SpiralProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const progress = useRef(0)
    const [selected, setSelected] = useState(-1)
    const [holding, setHolding] = useState(false)
    const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
    const boxes = useRef<Array<{ index: number; x: number; y: number; rotation: number; w: number; h: number }>>([])
    const redraw = useRef<() => void>(() => {})
    const active = images[selected]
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

        redraw.current = requestDraw
        const draw = (now: number) => {
            frame = 0
            if (!visible) return
            const delta = last ? Math.min((now - last) / 1000, 0.1) : 0
            last = now
            if (!paused && !holding && selected < 0) {
                progress.current = (progress.current + delta * speed) % 1
                requestDraw()
            }

            const size = canvas.width
            boxes.current = []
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
                const x = size * 0.46 + radius * Math.cos(angle)
                const y = size / 2 - radius * Math.sin(angle)
                const rotation = -angle - Math.atan2((1 - t) * angleRange, -1)
                boxes.current.push({ index: i, x, y, rotation, w: width / 2, h: height / 2 })
                ctx.translate(x, y)
                ctx.rotate(rotation)
                ctx.globalAlpha = Math.min(1, Math.min(distance, 1 - distance) * items.length * 2)
                ctx.drawImage(image, -width / 2, -height / 2, width, height)
                if (i === selected) {
                    ctx.globalAlpha = 1
                    ctx.strokeStyle = "#ffd68c"
                    ctx.lineWidth = Math.max(2, size / 340)
                    ctx.beginPath()
                    ctx.roundRect(-width / 2, -height / 2, width, height, width * 0.13)
                    ctx.stroke()
                }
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
    }, [images, paused, holding, selected])

    function pick(event: React.PointerEvent<HTMLCanvasElement>) {
        const canvas = event.currentTarget
        const rect = canvas.getBoundingClientRect()
        const x = (event.clientX - rect.left) * canvas.width / rect.width
        const y = (event.clientY - rect.top) * canvas.height / rect.height
        // Undo each card's rotation. The last painted card is on top.
        for (let i = boxes.current.length - 1; i >= 0; i--) {
            const b = boxes.current[i]
            const dx = x - b.x, dy = y - b.y
            const cos = Math.cos(b.rotation), sin = Math.sin(b.rotation)
            if (Math.abs(dx * cos + dy * sin) <= b.w && Math.abs(dy * cos - dx * sin) <= b.h) return b.index
        }
        return -1
    }

    function reset() {
        drag.current = null
        setHolding(false)
        setSelected(-1)
    }

    return (
        <>
          <canvas ref={canvasRef} role="slider" tabIndex={0}
            aria-label="Technology stack. Drag or use arrow keys to explore. Escape clears the selection."
            aria-description={label} aria-valuemin={1} aria-valuemax={images.length}
            aria-valuenow={Math.max(selected + 1, 1)}
            aria-valuetext={active ? active.name + '. ' + active.usage : label}
            onKeyDown={e => {
                if (e.key === "Escape") return reset()
                if (e.key === "Home") setSelected(0)
                else if (e.key === "End") setSelected(images.length - 1)
                else if (["ArrowRight", "ArrowUp"].includes(e.key)) setSelected((selected + 1) % images.length)
                else if (["ArrowLeft", "ArrowDown"].includes(e.key)) setSelected((Math.max(selected, 0) + images.length - 1) % images.length)
                else return
                e.preventDefault()
            }}
            onBlur={reset}
            onPointerDown={e => {
                if (!e.isPrimary || e.button !== 0) return
                e.currentTarget.setPointerCapture(e.pointerId)
                drag.current = { x: e.clientX, start: progress.current, moved: false }
                setHolding(true)
            }}
            onPointerMove={e => {
                if (!e.isPrimary) return
                const d = drag.current
                if (d) {
                    const distance = e.clientX - d.x
                    if (!d.moved && Math.abs(distance) < 5) return
                    d.moved = true
                    progress.current = ((d.start + distance / e.currentTarget.clientWidth * 0.4) % 1 + 1) % 1
                    setSelected(-1)
                    redraw.current()
                } else if (e.pointerType === "mouse") {
                    setHolding(true)
                    setSelected(pick(e))
                }
            }}
            onPointerUp={e => {
                if (!drag.current || !e.isPrimary) return
                const index = drag.current.moved ? -1 : pick(e)
                setSelected(e.pointerType === "touch" && index === selected ? -1 : index)
                drag.current = null
                setHolding(e.pointerType === "mouse")
            }}
            onPointerCancel={reset}
            onPointerLeave={e => { if (e.pointerType === "mouse" && !drag.current) reset() }}
            style={{ display: "block", width: "100%", height: "100%", touchAction: "pan-y pinch-zoom", cursor: "grab" }}
          />
          {active && <div className="stack-caption"><strong>{active.name}</strong>{active.usage}</div>}
        </>
    )
}
