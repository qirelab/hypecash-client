'use client';
import { useEffect, useState, RefObject } from 'react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useRouter } from '@/i18n/routing';
import tiers from '@/store/static/Affiliates/TiersList.json';

export function useUtils() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const router = useRouter();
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

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const capitalizeEachWord = (s: string) => s.split(' ').map(word => capitalize(word)).join(' ');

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
  type OfferStatusKey = 'in-progress' | 'completed' | 'expired';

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

  const offerStatusMap: Record<OfferStatusKey,
    {
      icon: string | null,
      name: string | null,
      text: string | null,
      colorText: string | null
    }> =
  {
    'in-progress': {
      icon: 'Pending', text: null,
      name: 'pending', colorText: '#EFC045',
    },
    'completed': {
      icon: 'Completed', text: null,
      name: 'completed', colorText: '#91FF4D',
    },
    'expired': {
      icon: null, text: null,
      name: 'expired', colorText: null,
    },
  };

  type WithdrawlsStatusKey =
    | 'success' | 'unclaimed' | 'onhold'
    | 'failed' | 'returned' | 'blocked'
    | 'refunded' | 'denied' | 'canceled'
    | 'pending' | 'completed';

  const WithdrawlsStatusMap: Record<WithdrawlsStatusKey,
    {
      icon: string, name: string, colorText: string
    }> =
  {
    'success': { icon: 'Completed', name: 'paid', colorText: '#91FF4D' },
    'completed': { icon: 'Completed', name: 'paid', colorText: '#91FF4D' },
    'unclaimed': { icon: 'Reconciled', name: 'unclaimed', colorText: '#FF8D8D' },
    'onhold': { icon: 'Pending', name: 'on hold', colorText: '#EFC045' },
    'failed': { icon: 'Reconciled', name: 'failed', colorText: '#FF8D8D' },
    'returned': { icon: 'Reconciled', name: 'returned', colorText: '#FF8D8D' },
    'blocked': { icon: 'Reconciled', name: 'blocked', colorText: '#FF8D8D' },
    'refunded': { icon: 'Reconciled', name: 'refunded', colorText: '#FF8D8D' },
    'denied': { icon: 'Reconciled', name: 'denied', colorText: '#FF8D8D' },
    'canceled': { icon: 'Reconciled', name: 'canceled', colorText: '#FF8D8D' },
    'pending': { icon: 'Pending', name: 'pending', colorText: '#EFC045' },
  };

  const mapWithdrawlsStatusToStatusTable = (status: string): {
    icon: string, colorText: string, name: string
  } => {
    const key = status.toLowerCase() as WithdrawlsStatusKey;
    return WithdrawlsStatusMap[key] || { icon: 'Pending', name: 'onhold', colorText: '#EFC045' };
  };

  const parseNumberParts = (value: number | string) => {
    const num = Number(value);
    if (isNaN(num)) return { integer: undefined, fraction: undefined };

    if (num % 1 === 0) {
      return { integer: num.toString(), fraction: undefined };
    }

    const [integer, fraction] = num.toFixed(2).split('.');

    return { integer, fraction };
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

  const mapOfferStatusToStatusTable = (status: string): {
    icon: string | null, colorText: string | null, name: string | null, text: string | null,
  } => {
    const key = status.toLowerCase() as OfferStatusKey;
    return offerStatusMap[key] || { icon: 'Pending', name: 'pending', colorText: '#EFC045' };
  };

  const getInfoByTier = (tierNumber: number): { tierNumber: number; commissionPercent: number; earningsRequirement: number; } => {
    const tier = tiers.find(t => t.tierNumber === tierNumber);
    return tier || tiers[0];
  };

  const calculateLevelProgress = (earning: number, threshold: number) => {
    const level = Math.floor(earning / threshold);
    const progress = earning % threshold;
    const percentage = Math.floor((progress / threshold) * 100);
    const coinsToLevelUp = threshold - progress;

    return { level, progress: percentage, coinsToLevelUp };
  };

  const getParamsFromURL = (...keys: string[]) =>
    Object.fromEntries(keys.map((key) => [key, searchParams.get(key)]));

  const setParamsToURL = (params: Record<string, string | null>) => {
    const newParams = new URLSearchParams(searchParams.toString());

    Object.entries(params).forEach(([key, value]) => {
      if (value === null || value === '') {
        newParams.delete(key);
      } else {
        newParams.set(key, value);
      }
    });

    router.replace(`?${newParams.toString()}`, { scroll: false });
  };

  const convertCurrency = (amount: number, exchangeRate: number) => {
    return Number((amount / exchangeRate).toFixed(2));
  };

  const convertCurrencyToBase = (amount: number, exchangeRate: number) => {
    return Number((amount * exchangeRate).toFixed(2));
  };
  const getCurrencySymbol = (currency: string) => {
    return getSymbolFromCurrency(currency);
  };

  return {
    getTimeAgo,
    calculatePrice,
    getCompletionTime,
    useIsVisible,
    mapStatusToStatusToolTip,
    isTaskExpired,
    mapStatusToStatusTable,
    mapWithdrawlsStatusToStatusTable,
    capitalize,
    capitalizeEachWord,
    getInfoByTier,
    calculateLevelProgress,
    mapOfferStatusToStatusTable,
    getParamsFromURL,
    setParamsToURL,
    parseNumberParts,
    convertCurrency,
    convertCurrencyToBase,
    getCurrencySymbol,
  };
}
