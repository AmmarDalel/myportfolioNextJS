"use client"

import { useTranslations } from "next-intl"
import { ArrowRight, Calendar, MapPin } from "lucide-react"
import type { Event } from "@/Data/data"
import EventImageSlider from "./EventImageSlider"

type Props = {
  event: Event
  onOpen: (event: Event) => void
  /** A marquee copy: still clickable, but kept out of the keyboard tab order. */
  isClone?: boolean
}

export default function EventCard({ event, onOpen, isClone = false }: Props) {
  const tabIndex = isClone ? -1 : undefined

  const t = useTranslations("Events")

  return (
    <article
      // The whole card opens the details; the photo arrows and dots keep their own job.
      onClick={(clickEvent) => {
        if ((clickEvent.target as HTMLElement).closest("button")) return
        onOpen(event)
      }}
      className="group/card flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-800/40 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/10"
    >
      <EventImageSlider images={event.images} title={event.title} tabIndex={tabIndex} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-2.5 py-1 font-medium text-orange-400">
            <Calendar className="size-3.5" aria-hidden />
            {event.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden />
            {event.location}
          </span>
        </div>

        <h3 className="text-lg leading-snug font-semibold text-white">{event.title}</h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">
          {t(`items.${event.id}.description`)}
        </p>

        <button
          type="button"
          onClick={() => onOpen(event)}
          tabIndex={tabIndex}
          aria-haspopup="dialog"
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-500/60 px-4 py-2.5 text-sm font-medium text-orange-500 transition-colors group-hover/card:bg-orange-500 group-hover/card:text-gray-950 hover:bg-orange-500 hover:text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          {t("controls.viewDetails")}
          <ArrowRight
            className="size-4 transition-transform group-hover/card:translate-x-1"
            aria-hidden
          />
        </button>
      </div>
    </article>
  )
}
