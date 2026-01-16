import { JSX, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { openModal } from '@/store/slice/modal';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';
import Trophy from '@/icons/Trophy';
import LeaderboardStatsPopup from '@/components/Leaderboard/LeaderboardBlock/LeaderboardStatsPopup/LeaderboardStatsPopup';
import { StyledRating, StyledUser } from './TopWins.styled';
import { type TopWins } from './DailyBonusLadderBlock.styles';

interface Row {
  rating: JSX.Element;
  username: JSX.Element;
  prize: JSX.Element;
}

const getRatingColor = (rating: number) => {
  switch (rating) {
    case 1:
      return { text: '#EFC045', bg: '#EFC04533' };
    case 2:
      return { text: '#A7B1F4', bg: '#A7B1F433' };
    case 3:
      return { text: '#FF9123', bg: '#FF912333' };
    default:
      return { text: '#FFFFFF', bg: '#4E548A' };
  }
};

interface Props {
  users: TopWins;
}

const TopWins: React.FC<Props> = ({ users = [] }) => {
  const dispatch = useDispatch();
  const t = useTranslations();

  const columns: ColumnDefinition<Row>[] = useMemo(() => [
    { key: 'rating', label: '#', align: 'left', width: 37 },
    { key: 'username', label: t('user_name'), align: 'left' },
    { key: 'prize', label: t('prize'), align: 'right', width: 60 },
  ], []);

  const RatingEl = (rating: number) => (
    <StyledRating
      bgColor={getRatingColor(rating).bg}
      color={getRatingColor(rating).text}
    >
      {rating}
    </StyledRating>
  );

  const UserEl = (user: string, avatar: string, url: string) => (
    <StyledUser>
      <HypeAvatar src={avatar} size="28px" showborder={false} /> {user}{' '}
      <SvgArrowSquareOut
        style={{ cursor: 'pointer' }}
        fill="#91FF4D"
        onClick={() =>
          dispatch(
            openModal({
              content: <LeaderboardStatsPopup uid={url} />,
              id: 'affiliates-leaderboard-popup',
            })
          )
        }
      />
    </StyledUser>
  );

  const PrizeEl = (prize: string) => <Box>${prize}</Box>;

  const getRows = (
    users: TopWins
  ) =>
    users.toSorted((a, b) => b.winsLast24h - a.winsLast24h).map(({ name, winsLast24h, avatarUrl, userUid }, idx) => ({
      rating: RatingEl(idx + 1),
      username: UserEl(name, avatarUrl, userUid),
      prize: PrizeEl((winsLast24h / 1000).toFixed(2)),
    }));

  const rows = useMemo(() => getRows(users), [users]);

  return (
    <>
      <Box display="flex" alignSelf="flex-start" alignItems="center" gap="10px">
        <Trophy />
        <Typography fontSize="24px" fontWeight={700}>
          {t('top_wins')}
        </Typography>
      </Box>
      <HypeTable name={t('top_wins')} columns={columns} rows={rows} />
    </>
  );
};

export default TopWins;
