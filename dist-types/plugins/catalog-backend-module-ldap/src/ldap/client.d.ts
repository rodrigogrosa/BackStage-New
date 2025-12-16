import { Client, Entry, SearchOptions, SearchResult } from 'ldapts';
import { BindConfig, TLSConfig } from './config';
import { LdapVendor } from './vendors';
import { LoggerService } from '@backstage/backend-plugin-api';
/**
 * Basic wrapper for the `ldapjs` library.
 *
 * Helps out with promisifying calls, paging, binding etc.
 *
 * @public
 */
export declare class LdapClient {
    private vendor;
    static create(logger: LoggerService, target: string, bind?: BindConfig, tls?: TLSConfig): Promise<LdapClient>;
    private readonly client;
    private readonly logger;
    constructor(client: Client, logger: LoggerService);
    /**
     * Performs an LDAP search operation.
     *
     * @param dn - The fully qualified base DN to search within
     * @param options - The search options
     */
    search(dn: string, options: SearchOptions): Promise<SearchResult>;
    /**
     * Get the Server Vendor.
     * Currently only detects Microsoft Active Directory Servers.
     *
     * @see https://ldapwiki.com/wiki/Determine%20LDAP%20Server%20Vendor
     */
    getVendor(): Promise<LdapVendor>;
    /**
     * Check if the LDAP server is Google LDAP by examining RootDSE and schema
     */
    private isGoogleLDAP;
    private checkGoogleSchema;
    private parseSchemaValues;
    /**
     * Get the Root DSE.
     *
     * @see https://ldapwiki.com/wiki/RootDSE
     */
    getRootDSE(): Promise<Entry | undefined>;
}
