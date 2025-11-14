import { AxiosResponse } from 'axios';
import { ClaimReferral, UserAffiliatesStats } from '@/components/Affiliates/ProfileBlock/AffiliatesProfileBlock.styles';
import { LeaderboardUser } from '@/components/Affiliates/LeaderboardBlock/LeaderboardSpotsBlock/LeaderboardSpotsBlock.styles';
import { UserAffiliate } from '@/components/Affiliates/AffiliatesTabs/AffiliatesTable/AffiliatesTable.styles';
import { EarningsData } from '@/components/Affiliates/AffiliatesTabs/EarningsСhart/EarningsChart.styles';
import {
  LeaderboardEntryResponse,
} from '@/components/Affiliates/LeaderboardBlock/LeaderboardStatsPopup/LeaderboardStatsPopup.styles';
import { PaginatedResponse } from '@/configs/api-contracts';
import { basicFetch, protectedFetch } from './base';

export const handleUserAffiliatesStats = (): Promise<AxiosResponse<UserAffiliatesStats>> => {
  return protectedFetch.get('/affiliates/stats');
};

export const handleAffiliatesClaimMoney = (): Promise<AxiosResponse<ClaimReferral>> => {
  return protectedFetch.post('/affiliates');
};

export const handleAffiliatesLeaderboardData = (): Promise<AxiosResponse<LeaderboardUser[]>> => {
  return basicFetch.get('/affiliates/leaderboard');
};

export const handleUserAffiliates = (offset: number = 0, limit: number = 10):
  Promise<AxiosResponse<PaginatedResponse<UserAffiliate>>> => {
  return protectedFetch.get(`/affiliates?offset=${offset}&limit=${limit}`);
};

export const handleAffiliatesChart = (lastdays: number = 30): Promise<AxiosResponse<EarningsData[]>> => {
  return protectedFetch.get(`/affiliates/chart?lastdays=${lastdays}`);
};

export const handleAffiliatesLeaderboardUserData = (uid: string): Promise<AxiosResponse<LeaderboardEntryResponse>> => {
  return protectedFetch.get('/affiliates/leaderboard/' + uid);
};