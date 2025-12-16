export declare class FakeMicrosoftAPI {
    generateAccessToken(scope: string): string;
    generateAuthCode(scope: string): string;
    generateRefreshToken(scope: string): string;
    token(formData: URLSearchParams): {
        access_token: string;
        scope: string;
        refresh_token?: string;
        id_token?: string;
    };
    tokenHasScope(token: string, scope: string): boolean;
    private tokenWithClaims;
    private allClaimsForScope;
    private encodeClaims;
    private decodeClaims;
    private hasScope;
    private parseScope;
    private scopeFromClaims;
}
