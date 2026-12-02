import Image from "next/image"
import { getFormatter, getTranslations } from "next-intl/server"
import { BadgeCheck, Building2, Calendar, MapPin } from "lucide-react"
import type { Membership } from "@/Data/data"

const META_CLASS = "inline-flex items-center gap-1.5"

export default async function MembershipCard({ membership }: { membership: Membership }) {
  const t = await getTranslations(`Memberships.items.${membership.id}`)
  const format = await getFormatter()
  const { image } = membership

  const since = new Date(`${membership.since}-01T00:00:00Z`)
  const sinceLabel = format.dateTime(since, { month: "long", year: "numeric", timeZone: "UTC" })

  return (
    <article className="group relative isolate grid overflow-hidden rounded-3xl border border-white/10 bg-gray-800/40 shadow-2xl shadow-black/30 transition-colors duration-300 hover:border-orange-500/40 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* Soft brand glow behind the text column */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-orange-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 md:opacity-70"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-gray-900 md:aspect-auto md:min-h-[28rem]">
        <Image
          src={image.src}
          alt={t("imageAlt")}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 100vw"
          style={{ objectPosition: image.focus }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-gray-900/40"
        />
      </div>

      <div className="flex flex-col justify-center gap-6 p-7 sm:p-10 lg:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 ring-1 ring-orange-500/30">
            <BadgeCheck className="size-6" aria-hidden />
          </span>
          <span className="rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-semibold tracking-wider text-orange-400 uppercase">
            {t("role")}
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl leading-tight font-bold text-white sm:text-3xl">{t("title")}</h3>
          <p className={`${META_CLASS} text-sm font-medium text-gray-300`}>
            <Building2 className="size-4 shrink-0 text-orange-500" aria-hidden />
            {t("organization")}
          </p>
        </div>

        <p className="leading-relaxed text-gray-400 sm:text-lg">{t("description")}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-sm text-gray-400">
          <span className={META_CLASS}>
            <Calendar className="size-4 text-orange-500" aria-hidden />
            <time dateTime={membership.since} className="capitalize">
              {sinceLabel}
            </time>
          </span>
          <span className={META_CLASS}>
            <MapPin className="size-4 text-orange-500" aria-hidden />
            {t("location")}
          </span>
        </div>
      </div>
    </article>
  )
}
