import { useState, useRef } from "react";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const timerRef = useRef(null);

  const startTimer = () => {
    if (running) return;

    setRunning(true);

    timerRef.current = setInterval(() => {
      setTime(prev => prev + 10);
    }, 10);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    setRunning(false);
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    setRunning(false);
    setTime(0);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}:${String(milliseconds).padStart(2,"0")}`;
  };

  return (
    <>
      <div className="timer">{formatTime(time)}</div>

      <div className="buttons">
        {!running && (
          <button className="start" onClick={startTimer}>Start</button>
        )}

        {running && (
          <button className="stop" onClick={stopTimer}>Stop</button>
        )}

        <button className="reset" onClick={resetTimer}>Reset</button>
      </div>
    </>
  );
}
