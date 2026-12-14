
import React, { useState, useEffect } from "react";

const CountDown = ({ expiryDate }) => {
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    const calculateTime = () => {
      const millisLeft = expiryDate - Date.now();

      if (millisLeft < 0) {
        clearInterval(timer);
        setTimeText("EXPIRED");
        return;
      }

      const secondsLeft = millisLeft / 1000;
      const minutesLeft = secondsLeft / 60;
      const hoursLeft = minutesLeft / 60;

      setTimeText(
        `${Math.floor(hoursLeft)}h ${Math.floor(minutesLeft % 60)}m ${Math.floor(
          secondsLeft % 60
        )}s`
      );
    };

    const timer = setInterval(calculateTime, 1000);

    calculateTime();

    return () => {
      clearInterval(timer);
    };
  }, [expiryDate]);

  return <div className="de_countdown">{timeText}</div>;
};

export default CountDown;
