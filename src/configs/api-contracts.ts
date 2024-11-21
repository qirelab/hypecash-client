import {initContract} from "@ts-rest/core";
import { z } from "zod";

export type User  = {
    id: string;
    name: string;
    email: string;
    registrationDate: Date;
    balance: number;
    lastLogin: Date;
    referralCode: string;
    isActive: boolean;
}

const c = initContract();

export const authContract = c.router({
    login: {
        method: "POST",
        path: "/login",
        body: c.type<null>(),
        headers: z.object({
            authorization: z.string().startsWith("Bearer ")
        }),
        strictStatusCodes: true,
        responses: {
            200: c.type<User>(),
            400: c.type<{ message: string}>(),
            401: c.type<{ message: string}>(),
            404: c.type<{ message: string}>(),
            500: c.type<{ message: string}>(),
        }
    },
    me: {
        method: "GET",
        path: "/me",
        strictStatusCodes: true,
        responses:  {
            200: c.type<User>(),
            403: c.type<{ message: string }>(),
            404: c.type<{ message: string }>(),
            500: c.type<{ message: string }>(),
        },
    },
    logout: {
        method: "POST",
        path: "/logout",
        body: c.type<null>(),
        strictStatusCodes: true,
        responses:  {
            200: c.type<null>(),
            400: c.type<{ message: string }>(),
            401: c.type<{ message: string }>(),
            404: c.type<{ message: string }>(),
            500: c.type<{ message: string }>(),
        },
    },
}, {
    pathPrefix: "/auth"
});
