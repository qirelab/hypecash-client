import { initContract } from '@ts-rest/core';
import { z } from 'zod';

export interface UserStatistic {
  earnings: {
    earning: number;
    referral: number;
    last30days: number;
  };
  countUserReffer: number;
  countCompletedOffers: number;
}

export interface UserSettings {
  showUSD: boolean;
  liveStats: boolean;
}

export interface User {
  uid: string;
  name: string;
  avatarUrl?: string;
  email: string;
  createdAt: Date;
  prevLoginAt: Date;
  private: boolean;
  signUpCountryCode: string;
  referralLink: string;
  emailVerified: boolean;
  promoEmailsOn: boolean;
  balance: number;
  tier: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    limit: number;
    offset: number;
  };
}

const c = initContract();

export const authContract = c.router({
  login: {
    method: 'POST',
    path: '/login',
    body: z.object({
      referral: z.string().nullable(),
    }),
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
  mobileLogin: {
    method: 'POST',
    path: '/mobile/login',
    body: z.object({
      referral: z.string().nullable(),
    }),
    headers: z.object({
      authorization: z.string().startsWith('Bearer '),
    }),
    strictStatusCodes: true,
    responses: {
      200: c.type<{ redirectUrl: string }>(),
      401: c.type<{ message: string }>(),
      500: c.type<{ message: string }>(),
    },
  },
  me: {
    method: 'GET',
    path: '/me',
    strictStatusCodes: true,
    responses: {
      200: c.type<{ user: User | null; message: string }>(),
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
