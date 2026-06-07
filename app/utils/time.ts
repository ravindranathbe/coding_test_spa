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
