import { useEffect, useState } from "react";

function Countdown() {
  const weddingDate = new Date("2027-02-14T00:00:00");

  const calculateTimeLeft = () => {
    const difference = weddingDate - new Date();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-[#f8f4f0]">
      <p className="uppercase tracking-[4px] text-[#b08d57]">
        Save The Date
      </p>

      <h2 className="text-5xl font-serif mt-4">
        Countdown To Forever
      </h2>

      <div className="flex gap-6 flex-wrap justify-center mt-12">
        <div className=" w-24 text-center">
          <h3 className="text-5xl">{timeLeft.days}</h3>
          <p>Days</p>
        </div>

        <div className="w-24 text-center">
          <h3 className="text-5xl">{timeLeft.hours}</h3>
          <p>Hours</p>
        </div>

        <div className="w-24 text-center">
          <h3 className="text-5xl">{timeLeft.minutes}</h3>
          <p>Minutes</p>
        </div>

        <div className="w-24 text-center">
          <h3 className="text-5xl">{timeLeft.seconds}</h3>
          <p>Seconds</p>
        </div>
      </div>
    </section>
  );
}

export default Countdown;