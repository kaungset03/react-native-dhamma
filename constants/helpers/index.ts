export const formatTime = (millis: number | undefined) => {
  if (typeof millis === "number") {
    const totalSeconds = Math.floor(millis / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedSeconds = seconds.toString().padStart(2, "0");

    if (hours > 0) {
      return `${hours}:${minutes}:${formattedSeconds}`;
    }
    return `${minutes}:${formattedSeconds}`;
  }
  return "00:00";
};
