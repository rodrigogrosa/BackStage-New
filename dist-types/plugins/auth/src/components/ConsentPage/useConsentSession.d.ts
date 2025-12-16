interface Session {
    id: string;
    clientName?: string;
    clientId: string;
    redirectUri: string;
    scopes?: string[];
    responseType?: string;
    state?: string;
    nonce?: string;
    codeChallenge?: string;
    codeChallengeMethod?: string;
    expiresAt?: string;
}
type ConsentState = {
    status: 'loading';
} | {
    status: 'error';
    error: string;
} | {
    status: 'loaded';
    session: Session;
} | {
    status: 'submitting';
    session: Session;
    action: 'approve' | 'reject';
} | {
    status: 'completed';
    action: 'approve' | 'reject';
};
export declare const useConsentSession: (opts: {
    sessionId?: string;
}) => {
    state: ConsentState;
    handleAction: (action: "approve" | "reject") => Promise<void>;
};
export {};
