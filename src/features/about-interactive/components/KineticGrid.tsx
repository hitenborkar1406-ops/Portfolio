/* eslint-disable */
// Kinetic Grid — Originkit (adapted with IntersectionObserver & window pointer tracking)

"use client"

import React, { useRef, useEffect, type CSSProperties } from "react"

interface KineticGridProps {
    background?: string
    dotColor?: string
    lineColor?: string
    trailColor?: string
    spacing?: number
    radius?: number
    strength?: number
    trail?: boolean
    style?: CSSProperties
}

export default function KineticGrid(props: KineticGridProps) {
    const {
        background = "transparent",
        dotColor = "#F5C36C",
        lineColor = "#38BDF8",
        trailColor = "#F5C36C",
        spacing = 38,
        radius = 260,
        strength = 4,
        trail = true,
    } = props

    const hostRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -9999, y: -9999, active: false })
    const trailRef = useRef<{ x: number; y: number; t: number }[]>([])

    useEffect(() => {
        const host = hostRef.current
        const canvas = canvasRef.current
        if (!host || !canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const GAP = Math.max(12, spacing)
        const R = Math.max(1, radius)
        const PULL = (Math.max(1, Math.min(10, strength)) / 10) * 4

        let W = 1
        let H = 1
        let isInView = true
        let cols: {
            hx: number
            hy: number
            x: number
            y: number
            vx: number
            vy: number
        }[][] = []
        let dots: {
            hx: number
            hy: number
            x: number
            y: number
            vx: number
            vy: number
        }[] = []

        const build = (mw?: number, mh?: number) => {
            const r = host.getBoundingClientRect()
            W = Math.max(1, Math.floor(mw ?? r.width))
            H = Math.max(1, Math.floor(mh ?? r.height))
            const dpr = Math.min(2, window.devicePixelRatio || 1)
            canvas.width = Math.floor(W * dpr)
            canvas.height = Math.floor(H * dpr)
            canvas.style.width = W + "px"
            canvas.style.height = H + "px"
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            cols = []
            dots = []
            const nCols = Math.floor(W / GAP) + 2
            const nRows = Math.floor(H / GAP) + 2
            for (let c = 0; c < nCols; c++) {
                const col: typeof dots = []
                for (let rIdx = 0; rIdx < nRows; rIdx++) {
                    const hx = c * GAP
                    const hy = rIdx * GAP
                    const d = { hx, hy, x: hx, y: hy, vx: 0, vy: 0 }
                    col.push(d)
                    dots.push(d)
                }
                cols.push(col)
            }
        }

        build()

        const ro =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver((entries) => {
                      const cr = entries[0]?.contentRect
                      build(cr?.width, cr?.height)
                  })
                : null
        ro?.observe(host)

        const onWindowMove = (e: PointerEvent) => {
            const r = canvas.getBoundingClientRect()
            const mx = e.clientX - r.left
            const my = e.clientY - r.top
            if (mx >= -40 && mx <= r.width + 40 && my >= -40 && my <= r.height + 40) {
                mouseRef.current.x = mx
                mouseRef.current.y = my
                mouseRef.current.active = true
                const now = performance.now()
                const tr = trailRef.current
                tr.push({ x: mx, y: my, t: now })
                if (tr.length > 60) tr.shift()
            } else {
                mouseRef.current.active = false
            }
        }

        window.addEventListener("pointermove", onWindowMove, { passive: true })

        let raf = 0
        const frame = () => {
            if (!isInView) {
                raf = 0
                return
            }
            const m = mouseRef.current
            ctx.clearRect(0, 0, W, H)

            for (const d of dots) {
                let ax = (d.hx - d.x) * 0.08
                let ay = (d.hy - d.y) * 0.08
                if (m.active) {
                    const dx = m.x - d.x
                    const dy = m.y - d.y
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    if (dist < R && dist > 0.001) {
                        const f = (1 - dist / R) * PULL
                        ax += (dx / dist) * f
                        ay += (dy / dist) * f
                    }
                }
                d.vx = (d.vx + ax) * 0.82
                d.vy = (d.vy + ay) * 0.82
                d.x += d.vx
                d.y += d.vy
            }

            for (let c = 0; c < cols.length; c++) {
                for (let rIdx = 0; rIdx < cols[c].length; rIdx++) {
                    const d = cols[c][rIdx]
                    const right = cols[c + 1]?.[rIdx]
                    const down = cols[c]?.[rIdx + 1]
                    const prox = m.active
                        ? Math.max(0, 1 - Math.sqrt((m.x - d.x) ** 2 + (m.y - d.y) ** 2) / R)
                        : 0
                    if (right) {
                        ctx.globalAlpha = 0.05 + prox * 0.48
                        ctx.strokeStyle = lineColor
                        ctx.lineWidth = 0.5 + prox * 1.2
                        ctx.beginPath()
                        ctx.moveTo(d.x, d.y)
                        ctx.lineTo(right.x, right.y)
                        ctx.stroke()
                    }
                    if (down) {
                        ctx.globalAlpha = 0.05 + prox * 0.48
                        ctx.strokeStyle = lineColor
                        ctx.lineWidth = 0.5 + prox * 1.2
                        ctx.beginPath()
                        ctx.moveTo(d.x, d.y)
                        ctx.lineTo(down.x, down.y)
                        ctx.stroke()
                    }
                }
            }

            for (const d of dots) {
                const prox = m.active
                    ? Math.max(0, 1 - Math.sqrt((m.x - d.x) ** 2 + (m.y - d.y) ** 2) / R)
                    : 0
                ctx.globalAlpha = 0.18 + prox * 0.72
                ctx.fillStyle = dotColor
                ctx.beginPath()
                ctx.arc(d.x, d.y, 0.9 + prox * 2.0, 0, 2 * Math.PI)
                ctx.fill()
            }

            if (trail) {
                const now = performance.now()
                const tr = trailRef.current
                ctx.lineCap = "round"
                ctx.lineJoin = "round"
                for (let i = 1; i < tr.length; i++) {
                    const a = tr[i - 1]
                    const b = tr[i]
                    const age = now - b.t
                    if (age > 240) continue
                    ctx.globalAlpha = Math.max(0, 1 - age / 240) * 0.6
                    ctx.strokeStyle = trailColor
                    ctx.lineWidth = 1.6
                    ctx.beginPath()
                    ctx.moveTo(a.x, a.y)
                    ctx.lineTo(b.x, b.y)
                    ctx.stroke()
                }
            }

            ctx.globalAlpha = 1
            raf = requestAnimationFrame(frame)
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                isInView = Boolean(entry?.isIntersecting)
                if (isInView && !raf) raf = requestAnimationFrame(frame)
            },
            { threshold: 0.01 }
        )
        io.observe(host)

        raf = requestAnimationFrame(frame)

        return () => {
            cancelAnimationFrame(raf)
            io.disconnect()
            ro?.disconnect()
            window.removeEventListener("pointermove", onWindowMove)
        }
    }, [background, dotColor, lineColor, trailColor, spacing, radius, strength, trail])

    return (
        <div
            ref={hostRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                background,
                pointerEvents: "none",
                ...(props.style || {}),
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                }}
            />
        </div>
    )
}

