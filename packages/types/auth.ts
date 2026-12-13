import { AuthChallengePurpose } from "../../apps/server/src/generated/prisma/client";
import { JsonValue } from "../../apps/server/src/generated/prisma/internal/prismaNamespaceBrowser";

export interface IUser {
    id?: string;
    fullName: string | null;
    email: string;
    userName?: string | null;
    password?: string | null;
    avatarUrl?: string | null;
    emailVerified?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
}

export interface ISession {
    id?: string;
    userID: string;
    token: string;
    isPermanent: boolean;
    deviceInfo?: IDevice | JsonValue | null;
    createdAt?: string | Date;
    updatedAt?: string | Date;
}

export interface IDevice {
    [key: string]: string | null;
    browser: string;
    os: string;
    device: string;
    location: string;
}

export interface IAuthChallenge {
    id: string;
    userID: string
    tokenHash: string;
    purpose: AuthChallengePurpose;
    createdAt?: Date | string;
}