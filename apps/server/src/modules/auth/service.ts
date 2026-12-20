import { ConflictError, UnauthorizedError } from "@/utils/AppError.js";
import { db, type DBClient } from "@/config/db.js";
import type { ISession, IUser } from "@packages/types/auth.js";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import {
    AuthChallengePurpose,
    AuthProvider,
} from "@/generated/prisma/browser.js";
import { Prisma } from "@/generated/prisma/client.js";

interface IUserCheck {
    userName: string;
    email: string;
    isLogin?: boolean;
}

// #region => User CRUD
const CreateUser = async (newData: IUser, client: DBClient = db) =>
    await client.user.create({ data: newData });

const UpdateUser = async (
    userID: string,
    newData: Partial<IUser>,
    client: DBClient = db,
) =>
    await client.user.update({
        where: { id: userID },
        data: newData,
    });

const FindUser = async (
    { id, email }: { id?: string; email?: string },
    client: DBClient = db,
) => {
    if (id)
        return await client.user.findUnique({
            where: { id, ...(email && { email }) },
        });
    else if (email) return await client.user.findUnique({ where: { email } });
    return null;
};

const DeleteUser = async (userID: string, client: DBClient = db) =>
    await client.user.delete({ where: { id: userID } });

const userCheck = async (
    { userName, email, isLogin }: IUserCheck,
    client: DBClient = db,
) => {
    // 1. Find the user
    const existingUser = await client.user.findFirst({
        where: { OR: [{ email: email ?? "" }, { userName: userName ?? "" }] },
    });

    if (!existingUser && isLogin)
        throw new UnauthorizedError("Invalid credentials.");
    else if (existingUser && !isLogin)
        throw new ConflictError(
            "An account already exists with provided details.",
        );
    return existingUser;
};
// #endregion

// #region => Session CRUD
const CreateSession = async (newData: ISession, client: DBClient = db) => {
    const { deviceInfo, ...sessionData } = newData;

    return client.session.create({
        data: {
            ...sessionData,
            ...(deviceInfo === undefined
                ? {}
                : {
                      deviceInfo:
                          deviceInfo === null
                              ? Prisma.DbNull
                              : (deviceInfo as Prisma.InputJsonValue),
                  }),
        },
    });
};

const UpdateSession = async (
    newData: {
        userID: string;
        sessionID: string;
        oldToken?: string;
        token: string;
    },
    client: DBClient = db,
) =>
    await client.session.update({
        where: {
            id: newData.sessionID,
            userID: newData.userID,
            ...(newData.oldToken && { token: newData.oldToken }),
        },
        data: { token: newData.token },
    });

const FindSession = async (sessionID: string, client: DBClient = db) =>
    await client.session.findUnique({ where: { id: sessionID } });

const FindSessions = async (userID: string, client: DBClient = db) =>
    await client.session.findMany({ where: { userID: userID } });

const DeleteSession = async (
    userID: string,
    sessionID: string,
    client: DBClient = db,
) => await client.session.delete({ where: { id: sessionID, userID: userID } });

const DeleteSessions = async (userID: string, client: DBClient = db) =>
    await client.session.deleteMany({ where: { userID: userID } });

// #endregion

// #region => AuthChallenges
const CreateAuthChallenge = async (
    newData: {
        userID: string;
        tokenHash: string;
        purpose: AuthChallengePurpose;
    },
    client: DBClient = db,
) => await client.authChallenge.create({ data: newData });

const FindAuthChallenge = async (tokenHash: string, client: DBClient = db) =>
    await client.authChallenge.findUnique({ where: { tokenHash } });

const FindAuthChallenges = async (
    userID: string,
    purpose: AuthChallengePurpose,
    client: DBClient = db,
) =>
    await client.authChallenge.findMany({
        where: { userID, ...(purpose && { purpose }) },
    });

const DeleteAuthChallenge = async (
    userID: string,
    id: string,
    client: DBClient = db,
) => await client.authChallenge.delete({ where: { userID, id } });

const DeleteAuthChallenges = async (
    userID: string,
    purpose: AuthChallengePurpose,
    client: DBClient = db,
) =>
    await client.authChallenge.deleteMany({
        where: { userID, ...(purpose && { purpose }) },
    });
// #endregion

// #region => User Account
const CreateUserAccount = async (
    newData: {
        userID: string;
        providerAccountId: string;
        provider: AuthProvider;
    },
    client: DBClient = db,
) => await client.userAccount.create({ data: newData });

const FindUserAccount = async (
    providerAccountId: string,
    provider: AuthProvider,
    client: DBClient = db,
) =>
    await client.userAccount.findFirst({
        where: { providerAccountId, provider },
    });

const FindUserAccounts = async (userID: string, client: DBClient = db) =>
    await client.userAccount.findMany({ where: { userID } });

const DeleteUserAccount = async (
    userID: string,
    id: string,
    client: DBClient = db,
) => await client.userAccount.delete({ where: { userID, id } });

const DeleteUserAccounts = async (userID: string, client: DBClient = db) =>
    await client.userAccount.deleteMany({ where: { userID } });
// #endregion

// #region => Password & Token Hashing
const HashPassword = async (value: string) => await bcrypt.hash(value, 12);

const ComparePasswordHash = async (value: string, hash: string) =>
    await bcrypt.compare(value, hash);

const HashToken = (token: string): string =>
    crypto.createHash("sha512").update(token).digest("hex");

const CompareTokenHash = (token: string, hash: string): boolean =>
    HashToken(token) === hash;
// #endregion

const AuthService = {
    // Password & Token
    HashPassword,
    ComparePasswordHash,
    HashToken,
    CompareTokenHash,

    // User
    CreateUser,
    UpdateUser,
    FindUser,
    DeleteUser,
    userCheck,

    // Session
    CreateSession,
    UpdateSession,
    FindSession,
    FindSessions,
    DeleteSession,
    DeleteSessions,

    // AuthChallenges
    CreateAuthChallenge,
    FindAuthChallenge,
    FindAuthChallenges,
    DeleteAuthChallenge,
    DeleteAuthChallenges,

    // UserAccount
    CreateUserAccount,
    FindUserAccount,
    FindUserAccounts,
    DeleteUserAccount,
    DeleteUserAccounts,
};

export default AuthService;
