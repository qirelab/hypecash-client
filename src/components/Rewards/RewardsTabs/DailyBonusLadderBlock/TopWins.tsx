import { JSX, useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import SvgArrowSquareOut from '@/icons/ArrowSquareOut';
import Trophy from '@/icons/Trophy';
import { StyledRating, StyledUser } from './TopWins.styled';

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

const getRows = (
  users: {
    rating: number;
    username: string;
    prize: number;
  }[]
) =>
  users.map(({ rating, username, prize }) => ({
    rating: RatingEl(rating),
    username: UserEl(username),
    prize: PrizeEl(prize),
  }));

const columns: ColumnDefinition<Row>[] = [
  { key: 'rating', label: '#', align: 'left', width: 37 },
  { key: 'username', label: 'User name', align: 'left' },
  { key: 'prize', label: 'Prize', align: 'right', width: 60 },
];

const RatingEl = (rating: number) => (
  <StyledRating
    bgColor={getRatingColor(rating).bg}
    color={getRatingColor(rating).text}
  >
    {rating}
  </StyledRating>
);
const UserEl = (user: string) => (
  <StyledUser>
    <HypeAvatar size="28px" showborder={false} /> {user}{' '}
    <Link href="#">
      <SvgArrowSquareOut fill="#91FF4D" />
    </Link>
  </StyledUser>
);
const PrizeEl = (prize: number) => <Box>${prize}</Box>;

const FAKE_USERS = [
  {
    rating: 1,
    username: 'Name',
    prize: 50,
  },
  {
    rating: 2,
    username: 'Name',
    prize: 50,
  },
  {
    rating: 3,
    username: 'Name',
    prize: 50,
  },
];

interface Props {
  users: unknown[] | undefined;
}

const TopWins: React.FC<Props> = ({ users = FAKE_USERS }) => {
  const t = useTranslations();
  const rows = useMemo(() => getRows(FAKE_USERS), [users]);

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
