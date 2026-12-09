import Image from "next/image"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight, Eye } from "lucide-react"
import { Link } from "@/i18n/navigation"

const ARROW_CLASS =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1 text-white opacity-0 transition-opacity duration-200 hover:bg-black/70 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"

type Props = {
  images: string[]
  projectTitle: string
  /** Makes the image itself open this page, under the slider controls. */
  href?: string
}

function ProjectImageSlider({ images, projectTitle, href }: Props) {
  const t = useTranslations("Projects.controls")
  const [current, setCurrent] = useState(0)

  const total = images.length
  const hasMultiple = total > 1

  const show = (index: number) => setCurrent((index + total) % total)

  if (total === 0) return null

  return (
    <div className="relative h-48 overflow-hidden group">
      <Image
        src={images[current]}
        alt={t("imageAlt", { title: projectTitle, index: current + 1, total })}
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent" />

      {href && (
        // Pointer shortcut only: the card title is the accessible link to the same page.
        <Link href={href} tabIndex={-1} aria-hidden className="absolute inset-0" />
      )}

      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={() => show(current - 1)}
            aria-label={t("previousImage")}
            className={`${ARROW_CLASS} left-2`}
          >
            <ChevronLeft className="w-4 h-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => show(current + 1)}
            aria-label={t("nextImage")}
            className={`${ARROW_CLASS} right-2`}
          >
            <ChevronRight className="w-4 h-4" aria-hidden />
          </button>

          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex">
            {images.map((image, index) => (
              <button
                key={`${index}-${image}`}
                type="button"
                onClick={() => show(index)}
                aria-label={t("goToImage", { index: index + 1 })}
                aria-current={index === current}
                className="group/dot flex size-6 items-center justify-center"
              >
                <span
                  className={`size-2 rounded-full transition-colors duration-200 ${
                    index === current ? "bg-orange-500" : "bg-white/50 group-hover/dot:bg-white/80"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <Eye className="w-3 h-3" aria-hidden />
            <span className="sr-only">{t("imageCount", { total })}</span>
            <span aria-hidden>{total}</span>
          </div>
        </>
      )}
    </div>
  )
}

export default ProjectImageSlider
