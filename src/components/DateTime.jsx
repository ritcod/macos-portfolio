import { useEffect, useState } from "react";

const DateTime = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const dateParts = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).formatToParts(now);
  const date = ["weekday", "month", "day"]
    .map((type) => dateParts.find((part) => part.type === type)?.value)
    .join(" ");
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(now)
    .replace(" AM", "Am")
    .replace(" PM", "Pm");

  return <span>{`${date} ${time}`}</span>;
};

export default DateTime;
