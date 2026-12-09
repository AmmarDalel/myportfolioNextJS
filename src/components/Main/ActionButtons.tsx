import React from "react";
import { getTranslations } from "next-intl/server";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { email, githubUrl, linkedinUrl } from "@/Data/data";

const SOCIAL_LINK_CLASS =
  "w-12 h-12 rounded-full border border-gray-600 bg-gray-800 text-orange-500 hover:bg-orange-500 hover:text-gray-950 flex items-center justify-center transition";

const ActionButtons = async () => {
  const t = await getTranslations("Buttons");

  return (
    <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
      <a
        href={`mailto:${email}`}
        className='inline-flex items-center justify-center rounded-full bg-orange-500 px-12 py-3 font-semibold text-gray-950 transition hover:bg-orange-600'
      >
        {t("contactMe")}
      </a>

      <a
        href='/cv.pdf'
        download
        className='border border-gray-600 hover:text-orange-400 hover:bg-gray-700 bg-gray-800 text-orange-500 px-8 py-3 rounded-full flex items-center justify-center transition'
      >
        <Download className='w-4 h-4 mr-2' aria-hidden />
        {t("downloadResume")}
      </a>

      <div className='flex gap-3 justify-center'>
        <a
          href={linkedinUrl}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='LinkedIn'
          className={SOCIAL_LINK_CLASS}
        >
          <FaLinkedinIn className='w-5 h-5' aria-hidden />
        </a>
        <a
          href={githubUrl}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='GitHub'
          className={SOCIAL_LINK_CLASS}
        >
          <FaGithub className='w-5 h-5' aria-hidden />
        </a>
      </div>
    </div>
  );
};

export default ActionButtons;
