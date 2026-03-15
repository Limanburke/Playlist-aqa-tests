export function convertTimetoSeconds(timeStr: string): number {
  const time = timeStr.split(":");
  const minutes = Number(time[0]);
  const seconds = Number(time[1]);
  if (isNaN(minutes) || isNaN(seconds)) {
    return 0;
  }
  return minutes * 60 + seconds;
}
