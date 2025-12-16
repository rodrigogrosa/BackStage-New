/**
 * A Backstage catalog backend module that helps integrate towards LDAP
 *
 * @packageDocumentation
 */
export * from './processors';
export * from './ldap';
export { catalogModuleLdapOrgEntityProvider as default, ldapOrgEntityProviderTransformsExtensionPoint, type LdapOrgEntityProviderTransformsExtensionPoint, } from './module';
