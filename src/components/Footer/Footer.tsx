import React from "react";
import FbIcon from "../common/FbIcon";
import InstaIcon from "../common/InstaIcon";

interface FooterItem {
  title: string;
  list: { label: string; path: string }[];
}

interface FooterContent {
  items: FooterItem[];
  copyright: string;
}

interface FooterProps {
  content?: FooterContent;
}

function Footer({ content }: FooterProps) {
  return (
    <div className="px-4 sm:px-8 lg:px-16 mt-4 flex flex-col bg-gray-100 pt-4">
      <div className="self-center mb-4">
        <a href="/" aria-label="SOKO, retour à l'accueil">
          <p className="text-2xl font-bold text-gray-800">SOKO</p>
        </a>
      </div>
      <div className="flex flex-col sm:flex-row flex-wrap border-b-[2px] border-b-gray-100 p-4 sm:p-6 gap-6 sm:gap-4 justify-between text-gray-700">
        {content?.items?.map((item, index) => (
          <div key={index} className="flex flex-col gap-1">
            <p className="text-lg mb-2 font-medium text-gray-600 border-b-2 border-b-gray-200">
              {item.title}
            </p>
            {item.list?.map((listitem, idx) => (
              <a
                key={idx}
                className="flex flex-col box text-gray-500 font-medium hover:text-gray-800 tracking-[0.16px]"
                href={listitem.path}
              >
                {listitem.label}
              </a>
            ))}
          </div>
        ))}
        <div className="flex gap-2 justify-between self-start sm:self-auto">
          <a href="/" aria-label="Facebook Soko" className="hover:cursor-pointer">
            <FbIcon />
          </a>
          <a href="/" aria-label="Instagram Soko" className="hover:cursor-pointer">
            <InstaIcon />
          </a>
        </div>
      </div>
      <p className="text-[12px] text-gray-500 text-center mb-4 content-center">
        {content?.copyright}
      </p>
    </div>
  );
}

export default Footer;
