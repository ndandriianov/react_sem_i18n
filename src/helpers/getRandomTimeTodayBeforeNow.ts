export default function getRandomTimeTodayBeforeNow(): Date {
  const now = new Date();

  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const currentTime = now.getTime();

  const randomTime = startOfDay + Math.floor(Math.random() * (currentTime - startOfDay));

  return new Date(randomTime);
}