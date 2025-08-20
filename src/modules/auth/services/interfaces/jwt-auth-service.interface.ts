import { IJwtPayload } from "src/common/jwt/strategies/interfaces/jwt-payload.interface";
import { IUserResponse } from "src/common/jwt/strategies/interfaces/user-response.interface";


export interface ITokenPair {
    accessToken: string;
    refreshToken: string;
}

export interface IAuthService {
    generateToken(user: IUserResponse): string;
    generateTokenPair(user: IUserResponse): ITokenPair;
    verifyToken(token: string): IJwtPayload;
    verifyRefreshToken(refreshToken: string): IJwtPayload;
    refreshAccessToken(refreshToken: string): string;
    logout(refreshToken: string): void;
    getUserIdFromToken(token: string): string;
    isTokenBlacklisted(token: string): boolean;
}
