export interface IJwtPayload {
    sub: string;
    email: string;
    name?: string;
    status?: string;
    type: "access" | "refresh";
    iat?: number;
    exp?: number;
}
