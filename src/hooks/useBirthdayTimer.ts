import { useEffect, useMemo, useState } from "react";

type BirthdayTimer = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getBirthdayStartDate() {
  const now = new Date();
  return new Date(now.getFullYear() - 16, now.getMonth(), now.getDate(), 0, 0, 0, 0);
}

function calculateTimer(startDate: Date): BirthdayTimer {
  const totalSeconds = Math.max(0, Math.floor((Date.now() - startDate.getTime()) / 1000));

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
  };
}

export function useBirthdayTimer() {
  const startDate = useMemo(() => getBirthdayStartDate(), []);
  const [timer, setTimer] = useState(() => calculateTimer(startDate));

  useEffect(() => {
    const interval = window.setInterval(() => setTimer(calculateTimer(startDate)), 1000);
    return () => window.clearInterval(interval);
  }, [startDate]);

  return timer;
}