import { SchedulerServiceTaskScheduleDefinition } from '@backstage/backend-plugin-api';
import { Config } from '@backstage/config';
import { JsonValue } from '@backstage/types';
import { SearchOptions } from 'ldapts';
/**
 * The configuration parameters for a single LDAP provider.
 *
 * @public
 */
export type LdapProviderConfig = {
    id: string;
    target: string;
    tls?: TLSConfig;
    bind?: BindConfig;
    users: UserConfig[];
    groups: GroupConfig[];
    schedule?: SchedulerServiceTaskScheduleDefinition;
    vendor?: VendorConfig;
};
/**
 * TLS settings
 *
 * @public
 */
export type TLSConfig = {
    rejectUnauthorized?: boolean;
    keys?: string;
    certs?: string;
};
/**
 * The settings to use for the a command.
 *
 * @public
 */
export type BindConfig = {
    dn: string;
    secret: string;
};
/**
 * The settings that govern the reading and interpretation of users.
 *
 * @public
 */
export type UserConfig = {
    dn: string;
    options: SearchOptions;
    set?: {
        [path: string]: JsonValue;
    };
    map: {
        rdn: string;
        name: string;
        description?: string;
        displayName: string;
        email: string;
        picture?: string;
        memberOf: string | null;
    };
};
/**
 * The settings that govern the reading and interpretation of groups.
 *
 * @public
 */
export type GroupConfig = {
    dn: string;
    options: SearchOptions;
    set?: {
        [path: string]: JsonValue;
    };
    map: {
        rdn: string;
        name: string;
        description: string;
        type: string;
        displayName: string;
        email?: string;
        picture?: string;
        memberOf: string | null;
        members: string | null;
    };
};
/**
 * Configuration for LDAP vendor-specific attributes.
 *
 * Allows custom attribute names for distinguished names (DN) and
 * universally unique identifiers (UUID) in LDAP directories.
 *
 * @public
 */
export type VendorConfig = {
    /**
     * Attribute name for the distinguished name (DN) of an entry,
     */
    dnAttributeName?: string;
    /**
     * Attribute name for the unique identifier (UUID) of an entry,
     */
    uuidAttributeName?: string;
};
/**
 * Parses configuration.
 *
 * @param config - The root of the LDAP config hierarchy
 *
 * @public
 * @deprecated This exists for backwards compatibility only and will be removed in the future.
 */
export declare function readLdapLegacyConfig(config: Config): LdapProviderConfig[];
/**
 * Parses all configured providers.
 *
 * @param config - The root of the LDAP config hierarchy
 *
 * @public
 */
export declare function readProviderConfigs(config: Config): LdapProviderConfig[];
