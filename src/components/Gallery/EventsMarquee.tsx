"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { motion } from "motion/react"
import type { Event } from "@/Data/data"
import EventCard from "./EventCard"
import EventDetailsModal from "./EventDetailsModal"
import { useMarquee } from "./useMarquee"

const GROUP_CLASS = "flex gap-6 pr-6"
const CONTROL_CLASS =
  "inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-gray-300 transition-colors hover:border-orange-500 hover:bg-orange-500 hover:text-gray-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"

type EventItemsProps = {
  events: Event[]
  onOpen: (event: Event) => void
  isClone?: boolean
}

function EventItems({ events, onOpen, isClone = false }: EventItemsProps) {
  return events.map((event) => (
    <li key={event.id} data-marquee-item className="w-[19rem] shrink-0 sm:w-[22rem]">
      <EventCard event={event} onOpen={onOpen} isClone={isClone} />
    </li>
  ))
}

export default function EventsMarquee({ events }: { events: Event[] }) {
  const t = useTranslations("Events.controls")
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const marquee = useMarquee({ itemCount: events.length, isHeld: selectedEvent !== null })

  return (
    <motion.div
      role="group"
      aria-roledescription="carousel"
      aria-label={t("label")}
      className="mx-auto max-w-screen-2xl"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        ref={marquee.viewportRef}
        className="cursor-grab touch-pan-y overflow-x-clip py-4 select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        {...marquee.viewportProps}
      >
        <motion.div className="flex w-max will-change-transform" style={{ x: marquee.x }}>
          <ul ref={marquee.groupRef} className={GROUP_CLASS}>
            <EventItems events={events} onOpen={setSelectedEvent} />
          </ul>
          {Array.from({ length: marquee.cloneCount }, (_, index) => (
            // Copies stay clickable (they are what fills the right side of the loop) but
            // are hidden from screen readers and skipped by Tab, so nothing is announced twice.
            <ul key={index} className={GROUP_CLASS} aria-hidden>
              <EventItems events={events} onOpen={setSelectedEvent} isClone />
            </ul>
          ))}
        </motion.div>
      </motion.div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button type="button" onClick={marquee.previous} aria-label={t("previous")} className={CONTROL_CLASS}>
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        {marquee.canAutoPlay && (
          <button
            type="button"
            onClick={marquee.togglePaused}
            aria-label={marquee.isPaused ? t("play") : t("pause")}
            className={CONTROL_CLASS}
          >
            {marquee.isPaused ? (
              <Play className="size-4" aria-hidden />
            ) : (
              <Pause className="size-4" aria-hidden />
            )}
          </button>
        )}
        <button type="button" onClick={marquee.next} aria-label={t("next")} className={CONTROL_CLASS}>
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>

      <EventDetailsModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </motion.div>
  )
}
