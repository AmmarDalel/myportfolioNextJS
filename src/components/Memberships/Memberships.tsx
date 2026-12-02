import { getTranslations } from "next-intl/server"
import { memberships } from "@/Data/data"
import SectionHeader from "../SectionHeader"
import MembershipCard from "./MembershipCard"

export default async function Memberships() {
  if (memberships.length === 0) return null

  const t = await getTranslations("Memberships")

  return (
    <section id="recognition" className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          titleWhite={t("titleWhite")}
          titleOrange={t("titleOrange")}
          paragraph={t("paragraph")}
        />

        <ul className="space-y-8">
          {memberships.map((membership) => (
            <li key={membership.id}>
              <MembershipCard membership={membership} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
