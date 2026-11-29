"use client";

/* eslint-disable @typescript-eslint/no-explicit-any, prefer-rest-params */

import { useEffect } from "react";

const YM_ID = process.env.NEXT_PUBLIC_YM_ID;
const OPT_OUT_KEY = "lidera_no_track";

export default function Analytics() {
  useEffect(() => {
    if (!YM_ID) return;

    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("notrack") === "1") localStorage.setItem(OPT_OUT_KEY, "1");
      if (params.get("notrack") === "0") localStorage.removeItem(OPT_OUT_KEY);
      if (localStorage.getItem(OPT_OUT_KEY) === "1") return;
    } catch {
      // اگر localStorage در دسترس نبود، ادامه بده
    }

    const w = window as any;
    if (w.ym) return;

    w.ym = function () {
      (w.ym.a = w.ym.a || []).push(arguments);
    };
    w.ym.l = Date.now();

    const s = document.createElement("script");
    s.async = true;
    s.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.appendChild(s);

    w.ym(Number(YM_ID), "init", {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: false,
    });
  }, []);

  return null;
}