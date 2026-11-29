/* eslint-disable */
// Black Hole — Originkit (adapted with transparent mix-blend-mode + IntersectionObserver)

"use client"
import * as React from "react"
import { useRef, useEffect, useCallback, useState } from "react"

type Particle = {
    angle: number
    radius: number
    height: number
    speedOffset: number
    colorIdx: number
}

type Centre = {
    voidRadius?: number
    voidX?: number
    voidY?: number
}

type Props = {
    showCenter?: boolean
    centre?: Centre
    particleCount?: number
    particleSize?: number
    colors?: string[]
    outerRadius?: number
    tilt?: number
    tiltSideway?: number
    trail?: number
    orbitSpeed?: number
    pullSpeed?: number
    style?: React.CSSProperties
}

const PERSPECTIVE = 1300

export default function BlackHole(props: Props) {
    const {
        showCenter = true,
        centre = { voidRadius: 34, voidX: 50, voidY: 50 },
        particleCount = 700,
        particleSize: particleSizeRaw = 6,
        colors = ["#F5C36C", "#38BDF8", "#FFFFFF"],
        outerRadius = 68,
        tilt = 22,
        tiltSideway = 165,
        trail = 42,
        orbitSpeed = 4,
        pullSpeed: pullSpeedRaw = 1,
        style,
    } = props

    const { voidRadius: rawVoidRadius = 34, voidX = 50, voidY = 50 } = centre
    const particleSize =
        0.5 + (Math.max(1, Math.min(50, particleSizeRaw ?? 6)) - 1) * (4 / 49)
    const pullSpeed = Math.max(0, pullSpeedRaw ?? 1) / 2
    const trailAlpha = Math.max(0.02, 1 - (Math.max(0, trail ?? 42) / 50) * 0.98)
    const voidRadius = showCenter !== false ? rawVoidRadius : 1

    const outerRadFromSize = useCallback(
        (w: number, _h: number) => {
            const maxR = w / 2
            const pct = Math.max(0, Math.min(100, outerRadius)) / 100
            return voidRadius + pct * (maxR - voidRadius)
        },
        [voidRadius, outerRadius]
    )

    const canvasRef = useRef<HTMLCanvasElement>(null)
    const fgCanvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const particlesRef = useRef<Particle[]>([])
    const animRef = useRef<number>(0)
    const sizeRef = useRef({ w: 600, h: 460 })
    const [sizeVersion, setSizeVersion] = useState(0)

    const initParticles = useCallback(
        (count: number, horizonRad: number, outerRad: number, colorsLength: number) => {
            const pts: Particle[] = []
            for (let i = 0; i < count; i++) {
                const radius = horizonRad + Math.pow(Math.random(), 2) * (outerRad - horizonRad)
                pts.push({
                    angle: Math.random() * Math.PI * 2,
                    radius,
                    height: (Math.random() - 0.5) * 16,
                    speedOffset: 0.75 + Math.random() * 0.5,
                    colorIdx: Math.floor(Math.random() * colorsLength),
                })
            }
            particlesRef.current = pts
        },
        []
    )

    useEffect(() => {
        const { w, h } = sizeRef.current
        initParticles(particleCount, voidRadius, outerRadFromSize(w, h), colors.length)
    }, [particleCount, voidRadius, colors.length, initParticles, outerRadFromSize, sizeVersion])

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current
        const fgCanvas = fgCanvasRef.current
        if (!container || !canvas || !fgCanvas) return

        const ro = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const { width, height } = entry.contentRect
                const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
                canvas.width = width * dpr
                canvas.height = height * dpr
                canvas.style.width = `${width}px`
                canvas.style.height = `${height}px`
                fgCanvas.width = width * dpr
                fgCanvas.height = height * dpr
                fgCanvas.style.width = `${width}px`
                fgCanvas.style.height = `${height}px`
                const prev = sizeRef.current
                sizeRef.current = { w: width, h: height }
                if (prev.w !== width || prev.h !== height) {
                    setSizeVersion((v) => v + 1)
                }
            }
        })
        ro.observe(container)
        return () => ro.disconnect()
    }, [])

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current
        const fgCanvas = fgCanvasRef.current
        if (!container || !canvas || !fgCanvas) return
        const ctx = canvas.getContext("2d")
        const fgCtx = fgCanvas.getContext("2d")
        if (!ctx || !fgCtx) return

        let lastTime = performance.now()
        let isInView = true

        const draw = (now: number) => {
            if (!isInView) {
                animRef.current = 0
                return
            }
            const dt = Math.min((now - lastTime) / 16.667, 3)
            lastTime = now

            const { w, h } = sizeRef.current
            const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            fgCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.globalAlpha = 1.0
            fgCtx.globalAlpha = 1.0

            ctx.globalCompositeOperation = "destination-out"
            ctx.fillStyle = `rgba(0, 0, 0, ${trailAlpha})`
            ctx.fillRect(0, 0, w, h)
            ctx.globalCompositeOperation = "source-over"

            fgCtx.globalCompositeOperation = "destination-out"
            fgCtx.fillStyle = `rgba(0, 0, 0, ${trailAlpha})`
            fgCtx.fillRect(0, 0, w, h)
            fgCtx.globalCompositeOperation = "source-over"

            const outerRad = outerRadFromSize(w, h)
            const voidCx = (voidX / 100) * w
            const voidCy = (voidY / 100) * h
            const pts = particlesRef.current
            const tiltRad = (tilt * Math.PI) / 180
            const tiltSidewayRad = (tiltSideway * Math.PI) / 180

            type ProjectedPt = {
                x: number
                y: number
                size: number
                alpha: number
                z: number
                color: string
            }

            const backgroundParticles: ProjectedPt[] = []
            const foregroundParticles: ProjectedPt[] = []

            for (let i = 0; i < pts.length; i++) {
                const pt = pts[i]
                const speedFactor = Math.sqrt(voidRadius / Math.max(pt.radius, 10))
                const localOrbitSpeed = orbitSpeed * speedFactor * pt.speedOffset
                const localPullSpeed = pullSpeed * speedFactor * pt.speedOffset

                pt.angle += localOrbitSpeed * 0.012 * dt
                pt.radius -= localPullSpeed * dt

                if (pt.radius < voidRadius) {
                    pt.radius =
                        voidRadius +
                        0.7 * (outerRad - voidRadius) +
                        Math.random() * 0.3 * (outerRad - voidRadius)
                    pt.angle = Math.random() * Math.PI * 2
                    pt.height = (Math.random() - 0.5) * 16
                    continue
                }

                const cosA = Math.cos(pt.angle)
                const sinA = Math.sin(pt.angle)
                const x_base = pt.radius * cosA
                const y_base = pt.height
                const z_base = pt.radius * sinA

                const x1 = x_base
                const y1 = y_base * Math.cos(tiltRad) + z_base * Math.sin(tiltRad)
                const z1 = -y_base * Math.sin(tiltRad) + z_base * Math.cos(tiltRad)

                const x3d = x1 * Math.cos(tiltSidewayRad) - y1 * Math.sin(tiltSidewayRad)
                const y3d = x1 * Math.sin(tiltSidewayRad) + y1 * Math.cos(tiltSidewayRad)
                const z3d = z1

                const scale = PERSPECTIVE / (PERSPECTIVE + z3d)
                const px = voidCx + x3d * scale
                const py = voidCy + y3d * scale

                if (px < -30 || px > w + 30 || py < -30 || py > h + 30) continue

                const size = Math.max(0.3, particleSize * scale)
                const alpha = Math.max(0.3, 1 - ((z3d + outerRad) / (2 * outerRad)) * 0.5)
                const color = colors[pt.colorIdx % colors.length]

                const projectedPt: ProjectedPt = { x: px, y: py, size, alpha, z: z3d, color }
                if (z3d >= 0) backgroundParticles.push(projectedPt)
                else foregroundParticles.push(projectedPt)
            }

            backgroundParticles.sort((a, b) => b.z - a.z)
            foregroundParticles.sort((a, b) => b.z - a.z)

            for (let i = 0; i < backgroundParticles.length; i++) {
                const pt = backgroundParticles[i]
                ctx.globalAlpha = pt.alpha
                ctx.fillStyle = pt.color
                ctx.beginPath()
                ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2)
                ctx.fill()
            }
            ctx.globalAlpha = 1.0

            if (showCenter !== false) {
                const rimGrad = ctx.createRadialGradient(
                    voidCx,
                    voidCy,
                    voidRadius * 0.85,
                    voidCx,
                    voidCy,
                    voidRadius * 1.08
                )
                rimGrad.addColorStop(0, "rgba(245, 195, 108, 0)")
                rimGrad.addColorStop(0.65, "rgba(245, 195, 108, 0.08)")
                rimGrad.addColorStop(1, "rgba(245, 195, 108, 0)")
                ctx.fillStyle = rimGrad
                ctx.beginPath()
                ctx.arc(voidCx, voidCy, voidRadius * 1.08, 0, Math.PI * 2)
                ctx.fill()
            }

            for (let i = 0; i < foregroundParticles.length; i++) {
                const pt = foregroundParticles[i]
                fgCtx.globalAlpha = pt.alpha
                fgCtx.fillStyle = pt.color
                fgCtx.beginPath()
                fgCtx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2)
                fgCtx.fill()
            }
            fgCtx.globalAlpha = 1.0

            animRef.current = requestAnimationFrame(draw)
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                isInView = Boolean(entry?.isIntersecting)
                if (isInView && !animRef.current) {
                    lastTime = performance.now()
                    animRef.current = requestAnimationFrame(draw)
                }
            },
            { threshold: 0.01 }
        )
        io.observe(container)

        animRef.current = requestAnimationFrame(draw)
        return () => {
            cancelAnimationFrame(animRef.current)
            io.disconnect()
        }
    }, [
        voidX,
        voidY,
        voidRadius,
        showCenter,
        particleCount,
        particleSize,
        JSON.stringify(colors),
        outerRadFromSize,
        tilt,
        tiltSideway,
        trailAlpha,
        orbitSpeed,
        pullSpeed,
    ])

    return (
        <div
            ref={containerRef}
            style={{
                width: "100%",
                height: "100%",
                background: "transparent",
                mixBlendMode: "screen",
                pointerEvents: "none",
                ...style,
                position: "relative",
                overflow: "hidden",
            }}
        >
            <canvas
                ref={canvasRef}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            />
            <canvas
                ref={fgCanvasRef}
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

