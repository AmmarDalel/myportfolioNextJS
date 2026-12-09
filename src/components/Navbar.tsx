import React from "react";
import { getTranslations } from "next-intl/server";
import { NavElements, email } from "@/Data/data";
import { Link } from "@/i18n/navigation";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";

async function Navbar() {
  const t = await getTranslations("Nav");
  const items = NavElements.map((element) => ({
    href: `/#${element.href}`,
    label: t(element.key),
  }));

  return (
    <header className='relative px-4 lg:px-8 py-4'>
      <nav aria-label={t("mainNavigation")} className='flex items-center justify-between max-w-7xl mx-auto'>
        <Logo />

        <ul className='hidden md:flex items-center space-x-8'>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className='text-gray-300 hover:text-white transition-colors'>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className='hidden md:flex items-center gap-4'>
          <LanguageSwitcher />
          <a
            href={`mailto:${email}`}
            className='rounded-full bg-orange-500 px-6 py-2 font-medium text-gray-950 transition-colors hover:bg-orange-600'
          >
            {t("letsTalk")}
          </a>
        </div>

        <div className='flex items-center gap-3 md:hidden'>
          <LanguageSwitcher />
          <MobileMenu items={items} openLabel={t("openMenu")} closeLabel={t("closeMenu")} />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
