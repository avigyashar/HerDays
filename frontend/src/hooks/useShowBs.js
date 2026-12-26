import { useState } from "react";

const KEY = "herdays_show_bs";

export function useShowBs() {
  const [showBs, setShowBs] = useState(() => localStorage.getItem(KEY) !== "off");
  const change = (on) => {
    localStorage.setItem(KEY, on ? "on" : "off");
    setShowBs(on);
  };
  return [showBs, change];
}
