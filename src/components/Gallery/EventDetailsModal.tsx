"use client"

import { useEffect, useRef, useState } from "react"
import type { KeyboardEvent as ReactKeyboardEvent } from "react"
import { useTranslations } from "next-intl"
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react"
import type { Event } from "@/Data/data"

const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-orange-500"

type Props = {
  event: Event | null
  onClose: () => void
}

/**
 * Full view of one event: large photos with thumbnails and the complete description.
 * Built on the native <dialog> element, which provides the focus trap, Escape to
 * close and the backdrop.
 */
export default function EventDetailsModal({ event, onClose }: Props) {
  const t = useTranslations("Events")
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (event) {
      setCurrent(0)
      if (!dialog.open) dialog.showModal()
      document.documentElement.style.overflow = "hidden"
    } else if (dialog.open) {
      dialog.close()
    }

    return () => {
      document.documentElement.style.overflow = ""
    }
  }, [event])

  const images = event?.images ?? []
  const total = images.length
  const hasMultiple = total > 1
  const show = (index: number) => setCurrent((index + total) % total)

  const handleKeyDown = (keyEvent: ReactKeyboardEvent<HTMLDialogElement>) => {
    if (!hasMultiple) return
    if (keyEvent.key === "ArrowLeft") show(current - 1)
    if (keyEvent.key === "ArrowRight") show(current + 1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="event-details-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      // A click on the backdrop lands on the <dialog> element itself.
      onClick={(clickEvent) => clickEvent.target === clickEvent.currentTarget && onClose()}
      className="m-auto max-h-[92dvh] w-[min(64rem,94vw)] overflow-hidden rounded-2xl border border-white/10 bg-gray-900 p-0 text-white shadow-2xl shadow-black/60 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {event && (
        <div className="flex max-h-[92dvh] flex-col lg:flex-row">
          <div className="relative flex shrink-0 flex-col bg-black lg:w-3/5">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[32rem] lg:flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[current]}
                alt={t("controls.imageAlt", { title: event.title, index: current + 1, total })}
                className="absolute inset-0 size-full object-contain"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => show(current - 1)}
                    aria-label={t("controls.previousImage")}
                    className={`${ARROW_CLASS} left-3`}
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    onClick={() => show(current + 1)}
                    aria-label={t("controls.nextImage")}
                    className={`${ARROW_CLASS} right-3`}
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-medium tabular-nums">
                    {current + 1}/{total}
                  </span>
                </>
              )}
            </div>

            {hasMultiple && (
              <div className="flex gap-2 overflow-x-auto bg-gray-950 p-3">
                {images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => show(index)}
                    aria-label={t("controls.goToImage", { index: index + 1 })}
                    aria-current={index === current}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
                      index === current
                        ? "border-orange-500"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="" loading="lazy" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6 lg:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label={t("controls.close")}
              className="absolute top-4 right-4 rounded-full p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-500"
            >
              <X className="size-5" aria-hidden />
            </button>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pr-10 text-sm text-gray-400">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 font-medium text-orange-400">
                <Calendar className="size-4" aria-hidden />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden />
                {event.location}
              </span>
            </div>

            <h3 id="event-details-title" className="text-2xl leading-snug font-bold">
              {event.title}
            </h3>

            <p className="leading-relaxed text-gray-300">{t(`items.${event.id}.description`)}</p>
          </div>
        </div>
      )}
    </dialog>
  )
}
