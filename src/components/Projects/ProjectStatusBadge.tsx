import type { ProjectStatus } from "@/Data/data"

type Props = {
  status?: ProjectStatus
  label: string
}

/** Marks a project still being built; renders nothing for completed projects. */
export default function ProjectStatusBadge({ status, label }: Props) {
  if (status !== "inProgress") return null

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
      <span className="relative flex size-2" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
      </span>
      {label}
    </span>
  )
}
