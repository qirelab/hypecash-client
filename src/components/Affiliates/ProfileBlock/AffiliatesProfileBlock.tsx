'use client';
import AffiliateUserInfoBlock from './AffiliateUserInfoBlock/AffiliateUserInfoBlock';
import AffiliateStatsBlock from './AffiliateStatsBlock/AffiliateStatsBlock';
import { StyleddAffiliatesProfile } from './AffiliatesProfileBlock.styles';

export default function AffiliatesProfileBlock() {
  return (
    <StyleddAffiliatesProfile>
      <AffiliateUserInfoBlock />
      <AffiliateStatsBlock />
    </StyleddAffiliatesProfile>
  );
}
