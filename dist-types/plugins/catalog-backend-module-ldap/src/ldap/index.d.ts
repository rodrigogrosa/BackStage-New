import { LdapVendor } from './vendors';
export { LdapClient } from './client';
export { mapStringAttr } from './util';
export { readProviderConfigs, readLdapLegacyConfig } from './config';
export type { LdapProviderConfig, GroupConfig, UserConfig, BindConfig, TLSConfig, VendorConfig, } from './config';
export type { LdapVendor } from './vendors';
export { LDAP_DN_ANNOTATION, LDAP_RDN_ANNOTATION, LDAP_UUID_ANNOTATION, } from './constants';
export { defaultGroupTransformer, defaultUserTransformer, readLdapOrg, } from './read';
export type { GroupTransformer, UserTransformer } from './types';
/**
 * An LDAP Vendor types.
 *
 * @public
 */
export declare const vendors: {
    readonly activeDirectory: LdapVendor;
    readonly aeDir: LdapVendor;
    readonly freeIpa: LdapVendor;
    readonly googleLdap: LdapVendor;
    readonly lldap: LdapVendor;
    readonly default: LdapVendor;
};
