import { UponSanitizeElementHook } from 'dompurify';
/**
 * Removes unsafe meta tags from the DOM while preserving allowed refresh redirect tags.
 * Only meta tags used for page refreshing/redirects are allowed as they are required
 * for the TechDocs redirect feature.
 */
export declare const removeUnsafeMetaTags: UponSanitizeElementHook;
