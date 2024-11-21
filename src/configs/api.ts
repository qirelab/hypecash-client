import { initQueryClient } from '@ts-rest/react-query'
import { authContract } from "./api-contracts"

export const api = initQueryClient(authContract, {
    baseUrl: 'http://localhost:4000',
    credentials: 'include',
    baseHeader: {}
});