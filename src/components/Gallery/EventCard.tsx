"use client"

import { useTranslations } from "next-intl"
import { Calendar, MapPin } from "lucide-react"
import type { Event } from "@/Data/data"
import EventImageSlider from "./EventImageSlider"

export default function EventCard({ event }: { event: Event }) {
  const t = useTranslations("Events")

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-800/40 transition duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/10">
      <EventImageSlider images={event.images} title={event.title} />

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

        <p className="text-sm leading-relaxed text-gray-400">
          {t(`items.${event.id}.description`)}
        </p>
      </div>
    </article>
  )
}
