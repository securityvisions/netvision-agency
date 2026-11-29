import React, { useEffect, useState } from 'react';

function getTehranTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tehran',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export const TehranClock: React.FC = () => {
  const [time, setTime] = useState<string>(getTehranTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTehranTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tehran-clock" dir="ltr">
      TEHRAN · {time} IRST
    </span>
  );
};

export default TehranClock;
