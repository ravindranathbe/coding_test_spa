import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

export const formatEstimatedHours = (time: string) => {
  const [hours, minutes, seconds] = time.split(':').map(Number);

  const d = dayjs.duration({
    hours,
    minutes,
    seconds,
  });

  return `${Math.floor(d.asHours())}h ${d.minutes()}m`;
};

export function decimalHoursToTime(hours: number): string {
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);

  const hh = String(wholeHours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');

  return `${hh}:${mm}:00`;
}
