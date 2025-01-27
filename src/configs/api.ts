import { initQueryClient } from '@ts-rest/react-query';
import { authContract } from './api-contracts';

export const api = initQueryClient(authContract, {
  baseUrl: 'https://staging-hypecash-api-943e023905f1.herokuapp.com/api/v1',
  credentials: 'include',
  baseHeader: {},
});