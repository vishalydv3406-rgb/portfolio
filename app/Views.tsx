"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function Views() {
  const route = usePathname();
  useEffect(() => {
    if (
      navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
    )
      return;
    const timer = setTimeout(() => {
      if (document.visibilityState === "visible")
        void fetch("/api/views", {
          method: "POST",
          headers: { "x-portfolio-page": route },
          credentials: "omit",
          referrerPolicy: "no-referrer",
          keepalive: true,
        }).catch(() => {});
    }, 1000);
    return () => clearTimeout(timer);
  }, [route]);
  return null;
}
