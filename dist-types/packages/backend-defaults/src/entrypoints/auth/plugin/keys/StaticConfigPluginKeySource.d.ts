import { Config } from '@backstage/config';
import { HumanDuration } from '@backstage/types';
import { JWK } from 'jose';
import { KeyPayload } from './types';
import { PluginKeySource } from './types';
export type KeyPair = {
    publicKey: JWK;
    privateKey?: JWK;
    keyId: string;
};
export type StaticKeyConfig = {
    publicKeyFile: string;
    privateKeyFile?: string;
    keyId: string;
    algorithm: string;
};
/**
 * Key source that loads predefined public/private key pairs from disk.
 *
 * The private key should be represented using the PKCS#8 format,
 * while the public key should be in the SPKI format.
 *
 * @remarks
 *
 * You can generate a public and private key pair, using
 * openssl:
 *
 * Generate a private key using the ES256 algorithm
 * ```sh
 * openssl ecparam -name prime256v1 -genkey -out private.ec.key
 * ```
 * Convert it to PKCS#8 format
 * ```sh
 * openssl pkcs8 -topk8 -inform PEM -outform PEM -nocrypt -in private.ec.key -out private.key
 * ```
 * Extract the public key
 * ```sh
 * openssl ec -inform PEM -outform PEM -pubout -in private.key -out public.key
 * ```
 *
 * Provide the paths to private.key and public.key as the respective
 * private and public key paths in the `create` method.
 */
export declare class StaticConfigPluginKeySource implements PluginKeySource {
    private readonly keyPairs;
    private readonly keyDurationSeconds;
    private constructor();
    static create(options: {
        sourceConfig: Config;
        keyDuration: HumanDuration;
    }): Promise<PluginKeySource>;
    getPrivateSigningKey(): Promise<JWK>;
    listKeys(): Promise<{
        keys: KeyPayload[];
    }>;
    private static loadKeyPair;
    private static loadPublicKeyFromFile;
    private static loadPrivateKeyFromFile;
    private static loadKeyFromFile;
    private keyPairToStoredKey;
}
