import { useTranslations } from "next-intl"
import { events } from "@/Data/data"
import SectionHeader from "../SectionHeader"
import EventsMarquee from "./EventsMarquee"

export function Gallery() {
  const t = useTranslations("Events")

  return (
    <section className="bg-gray-900 py-20 text-white" id="gallery">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          titleWhite={t("titleWhite")}
          titleOrange={t("titleOrange")}
          paragraph={t("paragraph")}
        />
      </div>

      <EventsMarquee events={events} />
    </section>
  )
}
