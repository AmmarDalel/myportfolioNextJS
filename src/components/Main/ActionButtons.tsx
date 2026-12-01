import React from "react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { githubUrl, linkedinUrl } from "@/Data/data";

const ActionButtons = async () => {
  const t = await getTranslations("Buttons");

  return (
    <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start '>
      <Button className='bg-orange-500 hover:bg-orange-600 text-white px-12 py-6 rounded-full cursor-pointer'>
        <a href='mailto:ammardalel07@gmail.com'>{t("contactMe")}</a>
      </Button>

      <a
        href='/cv.pdf'
        download
        className='border border-gray-600 hover:text-gray-800 hover:bg-gray-700 bg-gray-800 text-orange-500 px-8 py-3 rounded-full flex items-center justify-center transition'
      >
        <Download className='w-4 h-4 mr-2' />
        {t("downloadResume")}
      </a>

      <div className='flex gap-3 justify-center'>
        <a
          href={linkedinUrl}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='LinkedIn'
          className='w-12 h-12 rounded-full border border-gray-600 bg-gray-800 text-orange-500 hover:bg-orange-500 hover:text-white flex items-center justify-center transition'
        >
          <FaLinkedinIn className='w-5 h-5' />
        </a>
        <a
          href={githubUrl}
          target='_blank'
          rel='noopener noreferrer'
          aria-label='GitHub'
          className='w-12 h-12 rounded-full border border-gray-600 bg-gray-800 text-orange-500 hover:bg-orange-500 hover:text-white flex items-center justify-center transition'
        >
          <FaGithub className='w-5 h-5' />
        </a>
      </div>
    </div>
  );
};

export default ActionButtons;
