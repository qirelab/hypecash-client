'use client';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import {
  handleOffersBasicFetch,
  handleReview,
  handleStatistic,
  handleGetLeaderboard,
} from '@/api/statistic';
import {
  Earning,
  setEarning,
  setOffers,
  setReviews,
  setLeaderboard,
} from '@/store/slice/statistic';
import AvaregeStatisticCards from '@/store/static/AvaregeStatisticCards.json';
import { StatisticCard } from '@/components/StatisticsBlock/StatisticsBlock.styles';

const useStatistics = () => {
  const dispatch = useDispatch();
  const [updatedStatisticCards, setUpdatedStatisticCards] = useState<
    StatisticCard[] | null
  >(null);
  const { earning } = useSelector(
    (state: RootState) => state.statisticSliceMode
  );

  useEffect(() => {
    if (earning) {
      setUpdatedStatisticCards(
        AvaregeStatisticCards.map((card, index) => {
          let title = earning[card.title as keyof Earning];
          if (index === 0) {
            const time = new Date(title);
            title = `${time.getHours()}h ${time.getMinutes()}m ${time.getSeconds()}s`;
          }

          return {
            ...card,
            title: index != 0 ? '$' + title.toLocaleString('en-US') : title,
          };
        })
      );
    }
  }, [earning]);

  const fetchOffers = async () => {
    const resOffers = await handleOffersBasicFetch(
      'sort=popular&limit=3&offset=0'
    );
    dispatch(setOffers(resOffers.data));
  };

  const fetchReviews = async () => {
    const resReviews = await handleReview('limit=30&offset=0');
    dispatch(setReviews(resReviews.data));
  };

  const fetchEarning = async () => {
    const resEarning = await handleStatistic();
    dispatch(setEarning(resEarning.data));
  };

  const fetchLeaderboard = async () => {
    const resLeaderboard = await handleGetLeaderboard(0, 10);
    dispatch(setLeaderboard(resLeaderboard.data));
  };

  return {
    fetchOffers,
    fetchReviews,
    fetchEarning,
    fetchLeaderboard,
    updatedStatisticCards,
  };
};

export default useStatistics;
