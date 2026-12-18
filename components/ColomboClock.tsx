"use client";

import { useSyncExternalStore } from "react";

const minute = 60_000;
const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function readMinute() {
  return Math.floor(Date.now() / minute);
}

function subscribe(onChange: () => void) {
  let timeout: ReturnType<typeof setTimeout>;
  function schedule() {
    timeout = setTimeout(() => {
      onChange();
      schedule();
    }, minute - Date.now() % minute);
  }

  schedule();
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearTimeout(timeout);
    document.removeEventListener("visibilitychange", onChange);
  };
}

export default function ColomboClock() {
  const currentMinute = useSyncExternalStore(subscribe, readMinute, () => null);
  if (currentMinute === null) return null;

  const time = formatter.format(currentMinute * minute);
  return <time dateTime={time}>{time}</time>;
}
