import { Earning } from '@/app/[locale]/(unauthorized)/page';
import AvaregeStatisticCards from '@/store/static/AvaregeStatisticCards.json';

export const formatDateToMonthDay = (date: Date | string, locale: string) => {
  const parsedDate = new Date(date);
  const month = parsedDate.toLocaleString(locale, { month: 'long' });
  const day = parsedDate.getDate();
  return `${month} ${day}`;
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
      title: index != 0 ? '$' + title.toLocaleString('en-US') : title,
    };
  });
};