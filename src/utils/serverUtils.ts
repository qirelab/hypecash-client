import { Earning } from '@/app/[locale]/(unauthorized)/page';
import AvaregeStatisticCards from '@/store/static/AvaregeStatisticCards.json';

export const formatDateToMonthDay = (date: Date | string, locale: string) => {
  const parsedDate = new Date(date);
  const month = parsedDate.toLocaleString(locale, { month: 'long' });
  const day = parsedDate.getDate();
  return `${month} ${day}`;
};

export const invalidEmail = (value: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return !emailRegex.test(value);
};

export const validateEmail = (email: string): string | null => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email) return 'auth_block.email_validation.required';
  if (!emailRegex.test(email)) return 'auth_block.email_validation.invalid';
  return null;
};

export const getFormatedEarnings = (earnings: Earning) => {
  return AvaregeStatisticCards.map((card, index) => {
    let title = earnings[card.title as keyof Earning];
    if (index === 0) {
      const time = new Date(title);
      title = `${time.getHours()}h ${time.getMinutes()}m ${time.getSeconds()}s`;
    }

    return {
      ...card,
      title: index != 0 ?
        '$' + (Number(title) / 1000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : title,
    };
  });
};

export function getTimeUntilMidnight(baseDate?: string) {
  const now = baseDate ? new Date(baseDate) : new Date();
  const midnight = new Date(now);
  midnight.setUTCHours(24, 0, 0, 0);
  const diff = midnight.getTime() - now.getTime();

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { hours, minutes, seconds };
}