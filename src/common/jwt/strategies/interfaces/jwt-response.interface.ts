export interface IJwtResponse {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    user: {
        id: string;
        name: string;
        email: string;
        status: string;
        emailVerified: boolean;
    };
}

export interface IRefreshTokenResponse {
    access_token: string;
    expires_in: number;
}
