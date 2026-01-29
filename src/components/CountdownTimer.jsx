import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Target date: February 5th, 2026
    const targetDate = new Date("2026-02-05T00:00:00");

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="text-2xl md:text-4xl font-serif text-royal-gold font-bold">
        {value < 10 ? `0${value}` : value}
      </div>
      <div className="text-xs md:text-sm font-sans text-royal-cream/60 uppercase tracking-widest mt-1">
        {label}
      </div>
    </div>
  );

  return (
    <div className="flex justify-center items-center py-3 animate-fade-in-up">
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-2xl md:text-4xl text-royal-gold/50 font-serif pb-4 mx-1">:</span>
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <span className="text-2xl md:text-4xl text-royal-gold/50 font-serif pb-4 mx-1">:</span>
      <TimeUnit value={timeLeft.minutes} label="Mins" />
      <span className="text-2xl md:text-4xl text-royal-gold/50 font-serif pb-4 mx-1">:</span>
      <TimeUnit value={timeLeft.seconds} label="Secs" />
    </div>
  );
};

export default CountdownTimer;
