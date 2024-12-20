import { initQueryClient } from '@ts-rest/react-query';
import { authContract } from './api-contracts';

export const api = initQueryClient(authContract, {
  baseUrl: process.env.NEXT_PUBLIC_SERVER || 'http://localhost:4000/api/v1',
  credentials: 'include',
  baseHeader: {},
});