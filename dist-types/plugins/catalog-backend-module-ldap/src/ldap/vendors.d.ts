import { Entry } from 'ldapts';
/**
 * An LDAP Vendor handles unique nuances between different vendors.
 *
 * @public
 */
export type LdapVendor = {
    /**
     * The attribute name that holds the distinguished name (DN) for an entry.
     */
    dnAttributeName: string;
    /**
     * The attribute name that holds a universal unique identifier for an entry.
     */
    uuidAttributeName: string;
    /**
     * Decode ldap entry values for a given attribute name to their string representation.
     *
     * @param entry - The ldap entry
     * @param name - The attribute to decode
     */
    decodeStringAttribute: (entry: Entry, name: string) => string[];
};
export declare const DefaultLdapVendor: LdapVendor;
export declare const ActiveDirectoryVendor: LdapVendor;
export declare const FreeIpaVendor: LdapVendor;
export declare const AEDirVendor: LdapVendor;
export declare const GoogleLdapVendor: LdapVendor;
export declare const LLDAPVendor: LdapVendor;
