import { PlaywrightTestConfig } from '@playwright/test';
/**
 * Generates a list of playwright projects by scanning the monorepo for packages with an `e2e-tests/` folder.
 *
 * @public
 */
export declare function generateProjects(): PlaywrightTestConfig['projects'];
