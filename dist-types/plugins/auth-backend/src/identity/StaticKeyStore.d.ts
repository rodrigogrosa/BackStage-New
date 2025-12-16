import { AnyJWK, KeyStore, StoredKey } from './types';
import { JWK } from 'jose';
import { Config } from '@backstage/config';
export type KeyPair = {
    publicKey: JWK;
    privateKey: JWK;
};
export type StaticKeyConfig = {
    publicKeyFile: string;
    privateKeyFile: string;
    keyId: string;
    algorithm: string;
};
/**
 * Key store that loads predefined public/private key pairs from disk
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
 * private and public key paths in the StaticKeyStore.create(...) method.
 */
export declare class StaticKeyStore implements KeyStore {
    private readonly keyPairs;
    private readonly createdAt;
    private constructor();
    static fromConfig(config: Config): Promise<StaticKeyStore>;
    addKey(_key: AnyJWK): Promise<void>;
    listKeys(): Promise<{
        items: StoredKey[];
    }>;
    getPrivateKey(keyId: string): JWK;
    removeKeys(_kids: string[]): Promise<void>;
    private keyPairToStoredKey;
    private static loadKeyPair;
    private static loadPublicKeyFromFile;
    private static loadPrivateKeyFromFile;
    private static loadKeyFromFile;
}
