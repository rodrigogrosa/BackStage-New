import { TransformableInfo } from 'logform';
import { WinstonLoggerLevelOverrideMatchers } from './types';
/**
 * Create a predicate function that determines whether a log entry matches
 * all specified override matchers.
 *
 * Iterates over each key-matcher pair in the provided `matchers` object,
 * retrieves the corresponding field from the `log` object, and checks if
 * the field matches the matcher using `isLogFieldMatching`. Returns `true`
 * only if all matchers are satisfied.
 *
 * @param matchers - An object where each key corresponds to a log field and each value is a matcher to test against that field.
 * @returns A function that takes a log entry and returns `true` if it matches all specified matchers, otherwise `false`.
 */
export declare const createLogMatcher: (matchers: WinstonLoggerLevelOverrideMatchers) => ((log: TransformableInfo) => boolean);
