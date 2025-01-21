import { initContract } from '@ts-rest/core';
import { z } from 'zod';

type CountryCode = 'US' | 'RU' | 'FR' | 'BY';

interface UserStatistic {
  earnings: {
    earning: number;
    referral: number;
    last30days: number;
  };
  countUserReffer: number;
  countCompletedOffers: number;
}

export interface UserSettings {
  referrer: string;
  showUSD: boolean;
  liveStats: boolean;
  promoOffers: boolean;
}

export interface User {
  uid: string;
  name: string;
  avatarUrl?: string;
  email: string;
  createdAt: Date;
  prevLoginAt: Date;
  private: boolean;
  signUpCountryCode: CountryCode;
  referralLink: string;
  statistic: UserStatistic;
  emailVerified: boolean;
}

const c = initContract();

export const authContract = c.router({
  login: {
    method: 'POST',
    path: '/login',
    body: c.type<null>(),
    headers: z.object({
      authorization: z.string().startsWith('Bearer '),
    }),
    strictStatusCodes: true,
    responses: {
      200: c.type<User>(),
      400: c.type<{ message: string }>(),
      401: c.type<{ message: string }>(),
      404: c.type<{ message: string }>(),
      500: c.type<{ message: string }>(),
    },
  },
  me: {
    method: 'GET',
    path: '/me',
    strictStatusCodes: true,
    responses: {
      200: c.type<User>(),
      403: c.type<{ message: string }>(),
      404: c.type<{ message: string }>(),
      500: c.type<{ message: string }>(),
    },
  },
  logout: {
    method: 'POST',
    path: '/logout',
    body: c.type<null>(),
    strictStatusCodes: true,
    responses: {
      200: c.type<null>(),
      400: c.type<{ message: string }>(),
      401: c.type<{ message: string }>(),
      404: c.type<{ message: string }>(),
      500: c.type<{ message: string }>(),
    },
  },
}, {
  pathPrefix: '/auth',
});
