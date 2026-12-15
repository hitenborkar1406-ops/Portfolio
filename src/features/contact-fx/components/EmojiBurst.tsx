/* eslint-disable */
// Emoji Burst — Originkit

import React, { useRef, useEffect, useCallback, useState, type CSSProperties } from "react"
import { copyToClipboard } from "../../../shared/clipboard"

interface EmojiBurstProps {
    label?: string
    copiedLabel?: string
    copyText?: string
    emojis?: string
    burstCount?: number
    power?: number
    spread?: number
    gravity?: number
    emojiSize?: number
    shakeIntensity?: number
    style?: CSSProperties
}

interface Particle {
    el: HTMLSpanElement
    x: number
    y: number
    vx: number
    vy: number
    rot: number
    vrot: number
    size: number
    life: number
}

export default function EmojiBurst(props: EmojiBurstProps) {
    const {
        label = "hitenborkar1406@gmail.com",
        copiedLabel = "Copied! ✓",
        copyText = "hitenborkar1406@gmail.com",
        emojis = "⚡,✨,🚀,💛,🔥,💻,⭐",
        burstCount = 16,
        power = 11,
        spread = 58,
        gravity = 4,
        emojiSize = 18,
        shakeIntensity = 3,
        style,
    } = props

    const [copied, setCopied] = useState(false)
    const gravityVal = gravity * 0.15

    const containerRef = useRef<HTMLDivElement | null>(null)
    const layerRef = useRef<HTMLDivElement | null>(null)
    const objectRef = useRef<HTMLButtonElement | null>(null)
    const particlesRef = useRef<Particle[]>([])
    const rafRef = useRef<number>(0)
    const lastTsRef = useRef<number>(0)
    const copyTimerRef = useRef<number>(0)

    const cfgRef = useRef({
        emojis,
        burstCount,
        power,
        spread,
        gravity: gravityVal,
        emojiSize,
        shakeIntensity,
    })
    cfgRef.current = {
        emojis,
        burstCount,
        power,
        spread,
        gravity: gravityVal,
        emojiSize,
        shakeIntensity,
    }

    const step = useCallback((ts: number) => {
        const cont = containerRef.current
        const arr = particlesRef.current
        const cfg = cfgRef.current
        if (!cont) {
            rafRef.current = 0
            return
        }
        let dt = lastTsRef.current ? (ts - lastTsRef.current) / 16.6667 : 1
        lastTsRef.current = ts
        if (dt > 3) dt = 3
        for (let i = arr.length - 1; i >= 0; i--) {
            const p = arr[i]
            p.vy += cfg.gravity * dt
            p.x += p.vx * dt
            p.y += p.vy * dt
            p.rot += p.vrot * dt
            p.life -= dt
            if (p.life <= 0 || p.y > 260) {
                p.el.remove()
                arr.splice(i, 1)
                continue
            }
            const fade = p.life < 22 ? Math.max(0, p.life / 22) : 1
            p.el.style.opacity = String(fade)
            p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`
        }
        if (arr.length > 0) {
            rafRef.current = requestAnimationFrame(step)
        } else {
            rafRef.current = 0
            lastTsRef.current = 0
        }
    }, [])

    const burst = useCallback(() => {
        if (typeof window === "undefined") return
        const cont = containerRef.current
        const layer = layerRef.current
        const obj = objectRef.current
        if (!cont || !layer) return
        const cfg = cfgRef.current

        if (copyText) {
            void copyToClipboard(copyText).then((ok) => {
                if (!ok) return
                setCopied(true)
                if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
                copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
            })
        }

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const list = cfg.emojis
            .split(/[,\s]+/)
            .map((s) => s.trim())
            .filter(Boolean)
        const safe = list.length ? list : ["✨"]

        let ox = cont.clientWidth / 2
        let oy = cont.clientHeight / 2
        if (obj) {
            const cr = cont.getBoundingClientRect()
            const or = obj.getBoundingClientRect()
            ox = or.left - cr.left + or.width / 2
            oy = or.top - cr.top + or.height / 2
        }

        if (obj && typeof obj.animate === "function") {
            const s = cfg.shakeIntensity
            obj.animate(
                [
                    { transform: "translate(0px, 0px) rotate(0deg)" },
                    { transform: `translate(${s}px, ${-s * 0.6}px) rotate(-2deg)` },
                    { transform: `translate(${-s}px, ${s * 0.3}px) rotate(2deg)` },
                    { transform: "translate(0px, 0px) rotate(0deg)" },
                ],
                { duration: 240, easing: "cubic-bezier(.36,.07,.19,.97)" }
            )
        }

        const arr = particlesRef.current
        const size = cfg.emojiSize
        for (let k = 0; k < cfg.burstCount; k++) {
            if (arr.length >= 120) break
            const el = document.createElement("span")
            el.textContent = safe[(Math.random() * safe.length) | 0]
            el.style.position = "absolute"
            el.style.left = "0px"
            el.style.top = "0px"
            el.style.fontSize = `${size}px`
            el.style.lineHeight = "1"
            el.style.willChange = "transform, opacity"
            el.style.pointerEvents = "none"
            el.style.userSelect = "none"
            el.setAttribute("aria-hidden", "true")
            layer.appendChild(el)

            const ang = ((-90 + (Math.random() * 2 - 1) * cfg.spread) * Math.PI) / 180
            const speed = cfg.power * (0.65 + Math.random() * 0.8)
            arr.push({
                el,
                x: ox - size / 2,
                y: oy - size / 2,
                vx: Math.cos(ang) * speed,
                vy: Math.sin(ang) * speed,
                rot: Math.random() * 360,
                vrot: (Math.random() * 2 - 1) * 14,
                size,
                life: 160,
            })
        }
        if (!rafRef.current) {
            lastTsRef.current = 0
            rafRef.current = requestAnimationFrame(step)
        }
    }, [copyText, step])

    useEffect(() => {
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
            for (const p of particlesRef.current) p.el.remove()
            particlesRef.current = []
        }
    }, [])

    return (
        <div
            ref={containerRef}
            style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "visible",
                ...style,
            }}
        >
            <div
                ref={layerRef}
                aria-hidden="true"
                style={{
                    position: "absolute",
                    inset: "-140px -80px",
                    zIndex: 20,
                    pointerEvents: "none",
                }}
            />
            <button
                ref={objectRef}
                type="button"
                onClick={burst}
                className="contact__copy-btn"
                aria-label={`Copy email ${copyText}`}
            >
                <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>{copied ? copiedLabel : label}</span>
            </button>
        </div>
    )
}

