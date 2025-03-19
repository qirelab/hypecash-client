'use client';
import { useEffect, useState, RefObject } from 'react';
import { useTranslations } from 'next-intl';

export function useUtils() {
  const t = useTranslations();
  const intervals = [
    { label: [t('year')], seconds: 31536000 },
    { label: [t('month')], seconds: 2592000 },
    { label: [t('day')], seconds: 86400 },
    { label: [t('hour')], seconds: 3600 },
    { label: [t('minute'), t('min')], seconds: 60 },
    { label: [t('second'), t('sec')], seconds: 1 },
  ];

  const getTimeAgo = (time: number): string => {
    const seconds = Math.floor((Date.now() - time) / 1000);

    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1) return `${count} ${interval.label[0]}${count > 1 ? 's' : ''} ago`;
    }

    return `0 ${t('second')} ${t('ago')}`;
  };

  const getCompletionTime = (millisecondsAgo: number): string => {
    const seconds = Math.floor(millisecondsAgo / 1000);
    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      const label = ['second', 'minute'].includes(interval.label[0]) ? interval.label[1] : interval.label[0];
      if (count >= 1) {
        return `${count} ${label}${count > 1 ? 's' : ''}`;
      }
    }

    return `0 ${t('sec')}`;
  };

  const formatDateToMonthDay = (date: Date | string, locale: string) => {
    const parsedDate = new Date(date);
    const month = parsedDate.toLocaleString(locale, { month: 'long' });
    const day = parsedDate.getDate();
    return `${month} ${day}`;
  };

  const calculatePrice = (basePrice: number, bonusPercent: number) => {
    return basePrice * (1 + bonusPercent);
  };

  const useIsVisible = (ref: RefObject<HTMLElement | null>, threshold = 1.0) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      if (!ref.current) return;

      const observer = new IntersectionObserver(
        ([entry]) => setIsVisible(entry.isIntersecting),
        { threshold }
      );

      observer.observe(ref.current);

      return () => observer.disconnect();
    }, [ref, threshold]);

    return isVisible;
  };

  return {
    getTimeAgo,
    formatDateToMonthDay,
    calculatePrice,
    getCompletionTime,
    useIsVisible,
  };
}
