import React from "react";
import ShopEase from "../../assets/ShopEase.png";
import FbIcon from "../common/FbIcon";
import InstaIcon from "../common/InstaIcon";
function Footer({ content }) {
  return (
    <div className=" px-16 mt-10 flex flex-col ">
      <div className="self-center">
        {/*Logo*/}
        <a href="/">
          <img src={ShopEase} alt="" />
        </a>
      </div>
      <div className="flex border-b-[2px] border-b-gray-100 p-6 gap-4 justify-between text-gray-700">
        {content?.items &&
          content?.items?.map((item, index) => {
            return (
              <div className="flex flex-col gap-1">
                <p className="text-lg mb-2 font-medium text-gray-600 border-b-2 border-b-gray-200">
                  {item?.title}
                </p>
                {item?.list &&
                  item?.list?.map((listitem, index) => (
                    <a
                      className="flex flex-col box text-gray-400 font-medium  hover:text-gray-700 tracking-[0.16px] "
                      href={listitem?.path}
                    >
                      {listitem?.label}
                    </a>
                  ))}
              </div>
            );
          })}
        <div className="flex gap-2 justify-between">
          <a href="/" className="hover:cursor-pointer">
            <FbIcon />
          </a>
          <a href="/" className="hover:cursor-pointer">
            {" "}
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
