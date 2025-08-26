export const formatDate = (date: Date): string => {
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const weekday = date.toLocaleDateString("en-GB", {
    weekday: "long",
  });

  const dayMonthYear = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });

  return `${time} - ${weekday}, ${dayMonthYear}`;
};
