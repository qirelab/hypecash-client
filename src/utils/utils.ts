'use client';
import { useTranslations } from 'next-intl';

export function useUtils() {
  const t = useTranslations();
  const getTimeAgo = (time: number): string => {
    const seconds = Math.floor((Date.now() - time) / 1000);
    const intervals = [
      { label: t('year'), seconds: 31536000 },
      { label: t('month'), seconds: 2592000 },
      { label: t('day'), seconds: 86400 },
      { label: t('hour'), seconds: 3600 },
      { label: t('minute'), seconds: 60 },
      { label: t('second'), seconds: 1 },
    ];

    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1) return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
    }

    return `0 ${t('second')} ${t('ago')}`;
  };


  const formatDateToMonthDay = (date: Date | string, locale: string) => {
    const parsedDate = new Date(date);
    const month = parsedDate.toLocaleString(locale, { month: 'long' });
    const day = parsedDate.getDate();
    return `${month} ${day}`;
  };

  return {
    getTimeAgo,
    formatDateToMonthDay,
  };
}
