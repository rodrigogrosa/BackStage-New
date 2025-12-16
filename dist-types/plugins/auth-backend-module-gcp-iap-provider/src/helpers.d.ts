import { OAuth2Client } from 'google-auth-library';
import { GcpIapTokenInfo } from './types';
export declare function createTokenValidator(audience: string, providedClient?: OAuth2Client): (token: string) => Promise<GcpIapTokenInfo>;
