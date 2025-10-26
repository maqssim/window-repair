"use client";

import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

const calculateTimeLeft = (targetDate: string): TimeLeft | null => {
  const difference = +new Date(targetDate) - +new Date();
  let timeLeft: TimeLeft | null = null;

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
    };
  }

  return timeLeft;
};

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 60000); 

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return <div className="text-center text-lg font-semibold">Акция завершена!</div>;
  }

  return (
    <div className="flex justify-center gap-3 text-center">
      <div className="flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-lg w-20 shadow-lg">
        <span className="text-3xl font-bold text-blue-600">{timeLeft.days}</span>
        <span className="text-xs uppercase text-gray-600">Дней</span>
      </div>
      <div className="flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-lg w-20 shadow-lg">
        <span className="text-3xl font-bold text-blue-600">{timeLeft.hours}</span>
        <span className="text-xs uppercase text-gray-600">Часов</span>
      </div>
      <div className="flex flex-col items-center justify-center p-3 bg-white border border-gray-200 rounded-lg w-20 shadow-lg">
        <span className="text-3xl font-bold text-blue-600">{timeLeft.minutes}</span>
        <span className="text-xs uppercase text-gray-600">Минут</span>
      </div>
    </div>
  );
}
