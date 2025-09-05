"use client";

import React, { useState, useEffect } from "react";
import { useDarkMode } from "./DarkModeContext";

function Hero() {
  const [headerPosition, setHeaderPosition] = useState(400);
  const [underHeaderOpacity, setUnderHeaderOpacity] = useState(0);
  const [isPhone, setIsPhone] = useState(false);
  const { darkMode } = useDarkMode();

  useEffect(() => {
    const checkIsPhone = () => {
      setIsPhone(window.innerWidth < 768);
    };

    checkIsPhone();
    window.addEventListener("resize", checkIsPhone);

    return () => {
      window.removeEventListener("resize", checkIsPhone);
    };
  }, []);

  return (
    <div
      className="main-container pointer flex justify-center items-center"
      style={{
        transition: "transform 0.3s ease-in-out",
        transform: `translateY(-${0}px)`,
      }}
    >
      <div
        className={`${
          darkMode ? "text-dark" : "text-light"
        } hero-content rounded-xl h-[85vh] flex flex-col items-center justify-center overflow-hidden max-w-full md:max-w-[60vw] mx-auto`}
      >
        <div className="w-full overflow-x-hidden"></div>
        <div className="p-0 flex flex-col items-center gap-4 relative w-full">
          <div className="text-center p-5 py-5 w-full">
            <div className="mainHeader header-font pt-4 overflow-hidden">
              <h2
                className={`font-bold text-slate-200 py-0 mt-28 header-font mx-auto ${
                  isPhone ? "text-5xl mt-[-1rem]" : "text-[6vw] leading-tight"
                }`}
              >
                Hi. I'm Jonas!{" "}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
