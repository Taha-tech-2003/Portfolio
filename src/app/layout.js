"use client";

import "@/styles/global.css";
import { useEffect, useState } from "react";
import { GeistSans } from "geist/font/sans";
import SplashScreen from "./component/splash";

export default function RootLayout({ children }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("visited");
    let timer = null;

    if (!hasVisited) {
      sessionStorage.setItem("visited", "true");
      timer = setTimeout(() => {
        setShowSplash(false);
      }, 2000);
    } else {
      setShowSplash(false);
    }
    return () => timer && clearTimeout(timer);
  }, []);

  return (
    <html
      className="scroll-smooth overflow-x-hidden "
      lang="en"
    >
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="font-geist">
        {showSplash ? (
          <SplashScreen />
        ) : (
          <div className="opacity-0 animate-fadeIn">
            {children}
          </div>
        )}
      </body>
    </html>
  );
}
