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

  type StatusKey = 'in-progress' | 'completed' | 'reconciled' | 'expired' | 'not-started';

  const statusMap: Record<StatusKey,
    {
      icon: string | null,
      text: string | null,
      name: string | null,
      colorText: string | null
    }> =
  {
    'in-progress': {
      icon: 'Pending', text: 'the_task_is_completed_awaiting_reward',
      name: 'pending', colorText: '#EFC045',
    },
    'completed': {
      icon: 'Completed', text: 'the_task_was_successfully_completed',
      name: 'paid', colorText: '#91FF4D',
    },
    'reconciled': {
      icon: 'Reconciled', text: 'the_task_is_completed_but_fraud_was_detected',
      name: 'reconciled', colorText: '#FF8D8D',
    },
    'expired': {
      icon: null, text: 'expired',
      name: 'expired', colorText: null,
    },
    'not-started': {
      icon: null, text: null,
      name: null, colorText: null,
    },
  };

  const isTaskExpired = (offerStatus: string, taskStatus: string): boolean => {
    const normalizedTaskStatus = taskStatus.toLowerCase();
    return (
      offerStatus.toLowerCase() === 'expired' &&
      normalizedTaskStatus !== 'reconciled' &&
      normalizedTaskStatus !== 'completed'
    );
  };

  const mapStatusToStatusToolTip = (status: string): {
    icon: string | null, text: string | null
  } => {
    const key = status.toLowerCase() as StatusKey;
    return statusMap[key] || { icon: 'Pending', text: 'the_task_is_completed_awaiting_reward' };
  };

  const mapStatusToStatusTable = (status: string): {
    icon: string | null, colorText: string | null, name: string | null
  } => {
    const key = status.toLowerCase() as StatusKey;
    return statusMap[key] || { icon: 'Pending', name: 'Pending', colorText: '#EFC045' };
  };

  return {
    getTimeAgo,
    calculatePrice,
    getCompletionTime,
    useIsVisible,
    mapStatusToStatusToolTip,
    isTaskExpired,
    mapStatusToStatusTable,
  };
}