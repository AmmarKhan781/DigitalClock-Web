import React, { useState, useEffect } from "react";

const Digitalwatch = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const intervalid = setInterval(() => {
      setTime(new Date());
      return () => {
        clearInterval(intervalid);
      };
    }, 1000);
  }, []);
  function formatTime() {
    let hours = time.getHours();
    const mins = time.getMinutes();
    const secs = time.getSeconds();
    const meridiem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${padzero(hours)}:${padzero(mins)}:${padzero(secs)} ${meridiem}`;
  }
  function padzero(number) {
    return (number < 10 ? "0" : "") + number;
  }
  return (
    <>
      <h1 className="hr">Tera Waqt Pehle Hi Khrab Chal Hai To Tu Na Hi Dekh</h1>
      <h1 className="hy">DIGITAL WATCH</h1>
      <div className="main-div">
        <div className="clock">
          <span>{formatTime()}</span>
        </div>
      </div>
    </>
  );
};

export default Digitalwatch;
