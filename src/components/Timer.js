import React, { useEffect, useState } from 'react';

function TimerApp() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running) {
      timer = setInterval(() => {
        setSeconds((a) => a + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [running]); // runs when running changes

  return (
    <div>
      <h2>Timer Application</h2>
      <p>{seconds} Seconds</p>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Stop</button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}

export default TimerApp;
