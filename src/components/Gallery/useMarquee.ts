"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type {
  FocusEvent as ReactFocusEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react"
import { animate, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react"
import type { PanInfo } from "motion/react"

const DEFAULT_SPEED = 40 // px per second
const MAX_FRAME_DELTA_MS = 50 // avoids a jump after the tab was in the background
const REVEAL_MARGIN = 48 // keeps a focused item clear of the faded edges
const ITEM_SELECTOR = "[data-marquee-item]"
const CLICK_TOLERANCE = 10 // px a pointer may move and still count as a click

const wrap = (min: number, max: number, value: number) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

type UseMarqueeOptions = {
  itemCount: number
  speed?: number
  /** Stops auto-scroll from outside, e.g. while a details dialog is open. */
  isHeld?: boolean
}

/**
 * Infinite horizontal marquee.
 *
 * The track renders one measured group of items followed by `cloneCount`
 * identical copies; the offset is wrapped to the width of a single group so the
 * loop is seamless. Auto-scroll stops while the user hovers, drags, navigates
 * with the keyboard, pauses it, scrolls it out of view, or prefers reduced motion.
 */
export function useMarquee({ itemCount, speed = DEFAULT_SPEED, isHeld = false }: UseMarqueeOptions) {
  const justPanned = useRef(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLUListElement>(null)
  const groupWidth = useRef(0)
  const nudge = useRef<{ stop: () => void } | null>(null)
  const x = useMotionValue(0)

  const [cloneCount, setCloneCount] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const prefersReducedMotion = useReducedMotion() ?? false
  const isInView = useInView(viewportRef)
  const isRunning =
    !prefersReducedMotion &&
    isInView &&
    !isHeld &&
    !isPaused &&
    !isHovered &&
    !isFocused &&
    !isDragging &&
    !isPressed

  const setOffset = useCallback(
    (value: number) => {
      const width = groupWidth.current
      x.set(width > 0 ? wrap(-width, 0, value) : 0)
    },
    [x],
  )

  const stopNudge = useCallback(() => {
    nudge.current?.stop()
    nudge.current = null
  }, [])

  const moveBy = useCallback(
    (distance: number) => {
      stopNudge()
      const from = x.get()

      if (prefersReducedMotion) {
        setOffset(from + distance)
        return
      }

      nudge.current = animate(from, from + distance, {
        type: "spring",
        stiffness: 260,
        damping: 34,
        onUpdate: setOffset,
        onComplete: () => {
          nudge.current = null
        },
      })
    },
    [prefersReducedMotion, setOffset, stopNudge, x],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    const group = groupRef.current
    if (!viewport || !group) return

    const measure = () => {
      const width = group.getBoundingClientRect().width
      groupWidth.current = width
      if (width > 0) setCloneCount(Math.max(1, Math.ceil(viewport.clientWidth / width)))
      setOffset(x.get())
    }

    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(group)
    return () => observer.disconnect()
  }, [setOffset, x])

  useEffect(() => stopNudge, [stopNudge])

  useAnimationFrame((_, delta) => {
    if (!isRunning || nudge.current) return
    setOffset(x.get() - (speed * Math.min(delta, MAX_FRAME_DELTA_MS)) / 1000)
  })

  const step = () => (itemCount > 0 ? groupWidth.current / itemCount : 0)

  const revealItem = (item: Element | null) => {
    const viewport = viewportRef.current
    if (!viewport || !item) return

    const bounds = viewport.getBoundingClientRect()
    const rect = item.getBoundingClientRect()
    if (rect.left < bounds.left) moveBy(bounds.left - rect.left + REVEAL_MARGIN)
    else if (rect.right > bounds.right) moveBy(bounds.right - rect.right - REVEAL_MARGIN)
  }

  return {
    viewportRef,
    groupRef,
    x,
    cloneCount,
    isPaused,
    canAutoPlay: !prefersReducedMotion,
    togglePaused: () => setIsPaused((paused) => !paused),
    next: () => moveBy(-step()),
    previous: () => moveBy(step()),
    viewportProps: {
      onPointerEnter: (event: ReactPointerEvent) => {
        if (event.pointerType === "mouse") setIsHovered(true)
      },
      onPointerLeave: () => {
        setIsHovered(false)
        setIsPressed(false)
      },
      onFocus: (event: ReactFocusEvent<HTMLElement>) => {
        // Only keyboard focus pauses the marquee; a mouse click must not freeze it.
        if (!event.target.matches(":focus-visible")) return
        setIsFocused(true)
        revealItem(event.target.closest(ITEM_SELECTOR))
      },
      onBlur: (event: ReactFocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false)
      },
      // Holding a finger or the mouse button down stops the track, so a tap lands
      // on the card that was under the pointer instead of one that slid in.
      onPointerDown: () => {
        justPanned.current = false
        setIsPressed(true)
      },
      onPointerUp: () => setIsPressed(false),
      onPointerCancel: () => setIsPressed(false),
      // A real drag that ends over a card must not open it; a few pixels of
      // jitter during a click must not swallow the click either.
      onClickCapture: (event: ReactMouseEvent) => {
        if (!justPanned.current) return
        justPanned.current = false
        event.preventDefault()
        event.stopPropagation()
      },
      onPanStart: () => {
        stopNudge()
        setIsDragging(true)
      },
      onPan: (_event: globalThis.PointerEvent, info: PanInfo) => {
        if (Math.abs(info.offset.x) > CLICK_TOLERANCE) justPanned.current = true
        setOffset(x.get() + info.delta.x)
      },
      onPanEnd: () => {
        setIsDragging(false)
        setIsPressed(false)
      },
    },
  }
}
