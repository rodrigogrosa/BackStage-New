import { z as zod } from 'zod';
declare const remoteUrl: (z: typeof zod) => zod.ZodString;
declare const repoContentsUrl: (z: typeof zod) => zod.ZodString;
declare const commitHash: (z: typeof zod) => zod.ZodString;
export { remoteUrl };
export { repoContentsUrl };
export { commitHash };
