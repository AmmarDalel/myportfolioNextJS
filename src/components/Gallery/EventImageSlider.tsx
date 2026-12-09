"use client"

import Image from "next/image"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight } from "lucide-react"

const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white opacity-0 transition-opacity duration-200 hover:bg-black/70 group-hover/slider:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"

type Props = {
  images: string[]
  title: string
  tabIndex?: number
}

export default function EventImageSlider({ images, title, tabIndex }: Props) {
  const t = useTranslations("Events.controls")
  const [current, setCurrent] = useState(0)

  const total = images.length
  const hasMultiple = total > 1
  const show = (index: number) => setCurrent((index + total) % total)

  if (total === 0) return null

  return (
    <div className="group/slider relative aspect-[16/10] overflow-hidden bg-gray-800">
      <Image
        src={images[current]}
        alt={t("imageAlt", { title, index: current + 1, total })}
        fill
        sizes="(min-width: 640px) 352px, 304px"
        draggable={false}
        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-gray-900/70 to-transparent" />

      {hasMultiple && (
        <>
          <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white tabular-nums">
            {current + 1}/{total}
          </span>

          <button
            type="button"
            onClick={() => show(current - 1)}
            tabIndex={tabIndex}
            aria-label={t("previousImage")}
            className={`${ARROW_CLASS} left-2`}
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => show(current + 1)}
            tabIndex={tabIndex}
            aria-label={t("nextImage")}
            className={`${ARROW_CLASS} right-2`}
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>

          <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2">
            {images.map((image, index) => (
              <button
                key={`${index}-${image}`}
                type="button"
                onClick={() => show(index)}
                tabIndex={tabIndex}
                aria-label={t("goToImage", { index: index + 1 })}
                aria-current={index === current}
                className="group/dot flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === current ? "w-4 bg-orange-500" : "w-1.5 bg-white/50 group-hover/dot:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
