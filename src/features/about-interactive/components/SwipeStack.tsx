/* eslint-disable */
// Swipe Stack — Originkit (adapted for native pointer drag + rich credential cards)

import React, { useRef, useState } from "react"

export interface SwipeCardItem {
    id: string
    eyebrow: string
    title: string
    subtitle: string
    detail: string
    accent: string
    tag: string
}

interface SwipeStackProps {
    items: SwipeCardItem[]
    swipeThreshold?: number
}

export default function SwipeStack({
    items,
    swipeThreshold = 55,
}: SwipeStackProps) {
    const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i))
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const dragStartRef = useRef<{ x: number; y: number } | null>(null)
    const movedRef = useRef(false)

    const cycleNext = () => {
        setOrder((prev) => {
            const [first, ...rest] = prev
            return [...rest, first]
        })
    }

    const cyclePrev = () => {
        setOrder((prev) => {
            const last = prev[prev.length - 1]
            return [last, ...prev.slice(0, -1)]
        })
    }

    const cycleTo = (targetIdx: number) => {
        setOrder((prev) => {
            const pos = prev.indexOf(targetIdx)
            if (pos <= 0) return prev
            return [...prev.slice(pos), ...prev.slice(0, pos)]
        })
    }

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture?.(e.pointerId)
        dragStartRef.current = { x: e.clientX, y: e.clientY }
        movedRef.current = false
        setIsDragging(true)
    }

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragStartRef.current) return
        const dx = e.clientX - dragStartRef.current.x
        const dy = e.clientY - dragStartRef.current.y
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) movedRef.current = true
        setDragOffset({ x: dx, y: dy })
    }

    const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragStartRef.current) return
        try {
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId)
            }
        } catch {
            // Ignore pointer capture release errors on detached pointers
        }
        const dx = e.clientX - dragStartRef.current.x
        dragStartRef.current = null
        setIsDragging(false)
        setDragOffset({ x: 0, y: 0 })

        if (e.type === "pointercancel") return
        if (!movedRef.current) {
            cycleNext()
        } else if (dx > swipeThreshold) {
            cyclePrev()
        } else if (dx < -swipeThreshold) {
            cycleNext()
        }
    }

    const activeIdx = order[0] ?? 0

    return (
        <div className="swipe-stack-shell">
            <div
                className="swipe-stack-stage"
                tabIndex={0}
                role="region"
                aria-live="polite"
                aria-roledescription="carousel"
                aria-label="Credentials card deck"
                onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") {
                        e.preventDefault()
                        cyclePrev()
                    } else if (e.key === "ArrowRight") {
                        e.preventDefault()
                        cycleNext()
                    }
                }}
            >
                {order.map((itemIdx, stackPos) => {
                    const item = items[itemIdx]
                    const isTop = stackPos === 0
                    const total = order.length

                    // Fan cards cleanly behind the active card
                    const fanRot = isTop
                        ? isDragging
                            ? dragOffset.x * 0.06
                            : 0
                        : stackPos * 2.6
                    const fanX = isTop
                        ? isDragging
                            ? dragOffset.x
                            : 0
                        : stackPos * 6
                    const fanY = isTop
                        ? isDragging
                            ? dragOffset.y
                            : 0
                        : -stackPos * 6
                    const scale = isTop
                        ? isDragging
                            ? 1.03
                            : 1
                        : Math.max(0.84, 1 - stackPos * 0.045)
                    const opacity = stackPos > 4 ? 0 : 1 - stackPos * 0.14

                    return (
                        <div
                            key={item.id}
                            aria-hidden={!isTop}
                            className={`swipe-stack-card ${isTop ? "is-top" : ""}`}
                            style={
                                {
                                    "--card-accent": item.accent,
                                    zIndex: total - stackPos,
                                    opacity,
                                    transform: `translate3d(${fanX}px, ${fanY}px, 0) rotate(${fanRot}deg) scale(${scale})`,
                                    transition:
                                        isTop && isDragging
                                            ? "none"
                                            : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
                                    cursor: isTop
                                        ? isDragging
                                            ? "grabbing"
                                            : "grab"
                                        : "default",
                                } as React.CSSProperties
                            }
                            onPointerDown={isTop ? onPointerDown : undefined}
                            onPointerMove={isTop ? onPointerMove : undefined}
                            onPointerUp={isTop ? onPointerUp : undefined}
                            onPointerCancel={isTop ? onPointerUp : undefined}
                        >
                            <div className="swipe-stack-card__bar" aria-hidden="true" />
                            <div className="swipe-stack-card__top">
                                <span className="swipe-stack-card__eyebrow">{item.eyebrow}</span>
                                <span className="swipe-stack-card__tag">{item.tag}</span>
                            </div>

                            <div className="swipe-stack-card__body">
                                <h3 className="swipe-stack-card__title">{item.title}</h3>
                                <div className="swipe-stack-card__sub">{item.subtitle}</div>
                                <p className="swipe-stack-card__detail">{item.detail}</p>
                            </div>

                            <div className="swipe-stack-card__foot">
                                <span className="swipe-stack-card__count">
                                    0{itemIdx + 1} / 0{total}
                                </span>
                                <span className="swipe-stack-card__hint">
                                    {isTop ? "Drag or click card →" : ""}
                                </span>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="swipe-stack-controls">
                <button
                    type="button"
                    className="swipe-stack-btn"
                    onClick={cyclePrev}
                    aria-label="Previous credential card"
                >
                    ← Prev
                </button>
                <div className="swipe-stack-dots">
                    {items.map((it, idx) => (
                        <button
                            key={it.id}
                            type="button"
                            className={`swipe-stack-dot ${idx === activeIdx ? "is-active" : ""}`}
                            onClick={() => cycleTo(idx)}
                            aria-label={`Show credential ${idx + 1}: ${it.title}`}
                            aria-pressed={idx === activeIdx}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    className="swipe-stack-btn"
                    onClick={cycleNext}
                    aria-label="Next credential card"
                >
                    Next →
                </button>
            </div>
        </div>
    )
}

