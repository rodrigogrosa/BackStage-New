import { UponSanitizeAttributeHook } from 'dompurify';
/**
 * Removes attributes that should only be present on meta tags from other elements.
 * This ensures that http-equiv and content attributes are only allowed on meta tags
 * where they are required for the redirect feature.
 */
export declare const removeRestrictedAttributes: UponSanitizeAttributeHook;
