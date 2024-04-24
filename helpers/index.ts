export const formatTime = (millis: number | undefined) => {
  if (typeof millis === "number") {
    const totalSeconds = Math.floor(millis / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const formattedHours = hours.toString().padStart(2, "0");
    const formattedMinutes = minutes.toString().padStart(2, "0");
    const formattedSeconds = seconds.toString().padStart(2, "0");
    if(hours > 0){
      return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    }
    return `${formattedMinutes}:${formattedSeconds}`;
    
  }
  return "00:00";
};

// // album
// FupaKiauCMoHifxIz1uH

// //speaker
// chsvgQdzRQ5uPrLCuQGK
