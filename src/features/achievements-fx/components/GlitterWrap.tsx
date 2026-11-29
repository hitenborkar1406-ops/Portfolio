/* eslint-disable */
// Glitter Wrap — Originkit (adapted with IntersectionObserver)

import React, { CSSProperties, useEffect, useRef } from "react"

function parseColor(input: string): [number, number, number, number] {
    if (!input) return [255, 255, 255, 1]
    const s = input.trim()
    if (s.startsWith("#")) {
        let hex = s.slice(1)
        if (hex.length === 3) {
            hex = hex.split("").map((c) => c + c).join("")
        }
        const num = parseInt(hex, 16)
        return [(num >> 16) & 255, (num >> 8) & 255, num & 255, 1]
    }
    const m = s.match(/rgba?\(([^)]+)\)/i)
    if (m) {
        const parts = m[1].split(",").map((p) => parseFloat(p.trim()))
        return [parts[0] || 0, parts[1] || 0, parts[2] || 0, parts[3] == null ? 1 : parts[3]]
    }
    return [255, 255, 255, 1]
}

type Props = {
    particleCount?: number
    color1?: string
    color2?: string
    color3?: string
    speed?: number
    density?: number
    starSize?: number
    focalDepth?: number
    turbulence?: number
    brightness?: number
    glitterIntensity?: number
    trailAmount?: number
    reverse?: boolean
    style?: CSSProperties
}

export default function GlitterWrap(props: Props) {
    const merged = {
        particleCount: 280,
        color1: "#FFFFFF",
        color2: "#F5C36C",
        color3: "#38BDF8",
        speed: 4,
        density: 90,
        starSize: 12,
        focalDepth: 14,
        turbulence: 1,
        brightness: 72,
        glitterIntensity: 4,
        trailAmount: 92,
        reverse: false,
        ...props,
    }

    const containerRef = useRef<HTMLDivElement | null>(null)
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const rafRef = useRef<number | null>(null)
    const sizeRef = useRef({ w: 0, h: 0, dpr: 1 })
    const propsRef = useRef(merged)
    propsRef.current = merged

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current
        if (!container || !canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        type Star = {
            x: number
            y: number
            z: number
            px: number
            py: number
            seed: number
            vmul: number
            colorIdx: number
            flashUntil: number
            nextFlash: number
        }

        const stars: Star[] = []
        let elapsed = 0
        let lastT = performance.now()
        let isInView = true

        const cfg = () => {
            const p = propsRef.current
            return {
                reverse: p.reverse,
                density: p.density,
                stepZ: p.speed * 0.0008,
                focalDepth: p.focalDepth / 100,
                starScale: p.starSize * 0.15,
                turbulence: p.turbulence * 0.2,
                glitter: p.glitterIntensity * 0.1,
                brightness: Math.min(1, p.brightness / 100),
                trail: p.trailAmount / 100,
            }
        }

        const resetStar = (s: Star, initial = false) => {
            const { density, reverse, focalDepth, glitter } = cfg()
            const angle = Math.random() * Math.PI * 2
            const radius = (0.2 + Math.random() * 0.8) * (density / 15)
            s.x = Math.cos(angle) * radius
            s.y = Math.sin(angle) * radius
            if (reverse) {
                s.z = initial ? focalDepth + Math.random() * (1 - focalDepth) : focalDepth
            } else {
                s.z = initial ? Math.random() : 1.0
            }
            s.px = NaN
            s.py = NaN
            s.seed = Math.random() * 1000
            s.vmul = 0.6 + Math.random() * 0.8
            s.colorIdx = Math.floor(Math.random() * 3)
            s.flashUntil = 0
            s.nextFlash = elapsed + 1 + Math.random() * 4 * (1 / Math.max(0.0001, glitter))
        }

        const syncCount = () => {
            const count = Math.max(1, Math.floor(propsRef.current.particleCount))
            if (stars.length > count) stars.length = count
            while (stars.length < count) {
                const s: Star = {
                    x: 0,
                    y: 0,
                    z: 0,
                    px: NaN,
                    py: NaN,
                    seed: 0,
                    vmul: 1,
                    colorIdx: 0,
                    flashUntil: 0,
                    nextFlash: 0,
                }
                resetStar(s, true)
                stars.push(s)
            }
        }

        const resize = (entry?: ResizeObserverEntry) => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            const cr = entry?.contentRect
            const rectW = cr?.width || container.clientWidth || container.getBoundingClientRect().width
            const rectH = cr?.height || container.clientHeight || container.getBoundingClientRect().height
            const w = Math.max(1, Math.floor(rectW) || 600)
            const h = Math.max(1, Math.floor(rectH) || 400)
            const prev = sizeRef.current
            if (prev.w === w && prev.h === h && prev.dpr === dpr) return
            sizeRef.current = { w, h, dpr }
            canvas.width = Math.floor(w * dpr)
            canvas.height = Math.floor(h * dpr)
            canvas.style.width = `${w}px`
            canvas.style.height = `${h}px`
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            ctx.clearRect(0, 0, w, h)
        }

        syncCount()
        resize()
        const ro = new ResizeObserver((entries) => resize(entries[0]))
        ro.observe(container)

        const p1 = parseColor(merged.color1)
        const p2 = parseColor(merged.color2)
        const p3 = parseColor(merged.color3)
        const rgbStrs = [
            `rgb(${p1[0]}, ${p1[1]}, ${p1[2]})`,
            `rgb(${p2[0]}, ${p2[1]}, ${p2[2]})`,
            `rgb(${p3[0]}, ${p3[1]}, ${p3[2]})`,
        ]

        const drawFrame = (deltaSec: number) => {
            const { reverse, stepZ, focalDepth, starScale, turbulence, glitter, brightness, trail } = cfg()
            syncCount()

            const { w, h } = sizeRef.current
            const cx = w / 2
            const cy = h / 2
            const projScale = Math.min(w, h) * 0.9
            const dt = Math.max(0.001, Math.min(0.1, deltaSec)) * 60

            const keep = Math.pow(Math.min(0.98, Math.max(0, trail)), dt)
            const trailAlpha = Math.max(0.02, 1 - keep)
            ctx.globalAlpha = 1
            ctx.globalCompositeOperation = "destination-out"
            ctx.fillStyle = `rgba(0, 0, 0, ${trailAlpha})`
            ctx.fillRect(0, 0, w, h)
            ctx.globalCompositeOperation = "lighter"

            for (let i = 0; i < stars.length; i++) {
                const s = stars[i]
                const vz = stepZ * s.vmul * dt
                if (reverse) {
                    s.z += vz
                    if (s.z >= 1.0) {
                        resetStar(s)
                        continue
                    }
                } else {
                    s.z -= vz
                    if (s.z <= focalDepth) {
                        resetStar(s)
                        continue
                    }
                }

                let tx = s.x
                let ty = s.y
                if (turbulence > 0) {
                    const t = elapsed * 1.2 + s.seed
                    const amp = turbulence * (1 - s.z) * 0.25
                    tx += Math.sin(t + s.seed) * amp
                    ty += Math.cos(t * 1.13 + s.seed * 0.7) * amp
                }

                const persp = focalDepth / Math.max(s.z, 0.0001)
                const sx = cx + tx * persp * projScale
                const sy = cy + ty * persp * projScale

                if (!reverse && (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20)) {
                    resetStar(s)
                    continue
                }

                let flashMult = 1
                if (glitter > 0) {
                    if (elapsed >= s.nextFlash && s.flashUntil < elapsed) {
                        s.flashUntil = elapsed + 0.04 + Math.random() * 0.07
                        s.nextFlash = elapsed + 1 + Math.random() * 4 * (1 / Math.max(0.0001, glitter))
                    }
                    if (elapsed <= s.flashUntil) flashMult = 1 + 2.5 * glitter
                }

                const sizePersp = Math.min(2.5, (focalDepth / Math.max(s.z, 0.0001)) * 0.6)
                const baseR = Math.max(0.25, starScale * (0.4 + sizePersp))
                const maxR = 1 + starScale * 2.5
                const r = Math.min(baseR * flashMult, maxR)

                const lifeT = reverse ? s.z : 1 - s.z
                const fadeIn = reverse ? Math.min(1, (s.z - focalDepth) / (1 - focalDepth) / 0.12) : 1
                const a = Math.min(1, reverse ? 0.85 - lifeT * 0.6 : lifeT * 0.9 + 0.05) * fadeIn * brightness * (flashMult > 1 ? 1 : 0.85)
                const colStr = rgbStrs[s.colorIdx]

                if (!Number.isNaN(s.px) && !Number.isNaN(s.py)) {
                    ctx.globalAlpha = a * 0.5
                    ctx.strokeStyle = colStr
                    ctx.lineWidth = Math.max(0.4, r * 0.4)
                    ctx.beginPath()
                    ctx.moveTo(s.px, s.py)
                    ctx.lineTo(sx, sy)
                    ctx.stroke()
                }

                ctx.globalAlpha = a
                ctx.fillStyle = colStr
                ctx.fillRect(sx - r, sy - r, r * 2, r * 2)

                if (flashMult > 1) {
                    const rf = Math.min(r * 1.4, maxR * 1.4)
                    ctx.globalAlpha = a * 0.5
                    ctx.fillRect(sx - rf, sy - rf, rf * 2, rf * 2)
                }

                s.px = sx
                s.py = sy
            }

            ctx.globalAlpha = 1
            ctx.globalCompositeOperation = "source-over"
            elapsed += Math.min(0.1, Math.max(0, deltaSec))
        }

        const loop = (t: number) => {
            if (!isInView) {
                rafRef.current = null
                return
            }
            const deltaSec = (t - lastT) / 1000
            lastT = t
            drawFrame(deltaSec)
            rafRef.current = requestAnimationFrame(loop)
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                isInView = Boolean(entry?.isIntersecting)
                if (isInView && rafRef.current == null) {
                    lastT = performance.now()
                    rafRef.current = requestAnimationFrame(loop)
                }
            },
            { threshold: 0.01 }
        )
        io.observe(container)

        rafRef.current = requestAnimationFrame(loop)

        return () => {
            if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
            io.disconnect()
            ro.disconnect()
        }
    }, [])

    return (
        <div
            ref={containerRef}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                pointerEvents: "none",
                ...merged.style,
            }}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    display: "block",
                }}
            />
        </div>
    )
}

