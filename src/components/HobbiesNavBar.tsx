"use client";
import { useEffect, useState } from "react";
import SpaceHeader from "./SpaceHeader";
export default function HobbiesNavBar() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const check = async () => {
      try {
        const response = await fetch("/api/twitch", { signal: controller.signal });
        if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
          const data = await response.json();
          setLive(data.isLive === true);
        }
      } catch { /* Optional live status on static hosting. */ }
    };
    void check();
    const interval = setInterval(check, 300000);
    return () => { controller.abort(); clearInterval(interval); };
  }, []);
  return <SpaceHeader personal live={live} />;
}
