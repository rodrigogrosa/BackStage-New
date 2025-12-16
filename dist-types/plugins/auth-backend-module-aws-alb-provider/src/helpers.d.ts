import { KeyObject } from 'crypto';
import { JWTHeaderParameters } from 'jose';
import NodeCache from 'node-cache';
import { PassportProfile, ProfileInfo } from '@backstage/plugin-auth-node';
export declare const makeProfileInfo: (profile: PassportProfile, idToken?: string) => ProfileInfo;
export declare const provisionKeyCache: (region: string, keyCache: NodeCache) => (header: JWTHeaderParameters) => Promise<KeyObject>;
