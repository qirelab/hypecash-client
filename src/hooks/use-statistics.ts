import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { handleOffersBasicFetch, handleReview, handleStatistic } from '@/api/statistic';
import { Earning, setEarning, setOffers, setReviews } from '@/store/slice/statistic';
import AvaregeStatisticCards from '@/store/static/AvaregeStatisticCards.json';
import { StatisticCard } from '@/components/StatisticsBlock/StatisticsBlock.styles';

const useStatistics = () => {
  const dispatch = useDispatch();
  const [updatedStatisticCards, setUpdatedStatisticCards] = useState<StatisticCard[] | null>(null);
  const { earning } = useSelector((state: RootState) => state.statisticSliceMode);

  useEffect(() => {
    if (earning) {
      setUpdatedStatisticCards(AvaregeStatisticCards.map((card, index) => {
        let title = earning[card.title as keyof Earning];
        if (index === 0) {
          const time = new Date(title);
          title = `${time.getHours()}h ${time.getMinutes()}m ${time.getSeconds()}s`;
        }

        return {
          ...card,
          title: index != 0 ? '$' + title.toLocaleString('en-US') : title,
        };
      }));
    }
  }, [earning]);

  const fetchOffers = async () => {
    try {
      const resOffers = await handleOffersBasicFetch('sort=popular&limit=3&offset=0');
      dispatch(setOffers(resOffers.data));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchReviews = async () => {
    try {
      const resReviews = await handleReview('limit=30&offset=0');
      dispatch(setReviews(resReviews.data));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchEarning = async () => {
    try {
      const resEarning = await handleStatistic();
      dispatch(setEarning(resEarning.data));
    } catch (error) {
      console.error(error);
    }
  };

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const resEarning = await handleStatistic();
  //       const resReviews = await handleReview("limit=30&offset=0");
  //       const resOffers = await handleOffersBasicFetch("sort=popular&limit=3&offset=0");

  //       dispatch(setStatisticState({ earning: resEarning.data, reviews: resReviews.data, offers: resOffers.data.offers }));
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  return { fetchOffers, fetchReviews, fetchEarning, updatedStatisticCards };
};

export default useStatistics;
