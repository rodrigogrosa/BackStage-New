import { IconComponent } from '@backstage/core-plugin-api';
import { HumanDuration } from '@backstage/types';
import { DefaultEntityPresentationApiRenderer } from './DefaultEntityPresentationApi';
export declare const DEFAULT_CACHE_TTL: HumanDuration;
export declare const DEFAULT_BATCH_DELAY: HumanDuration;
export declare const DEFAULT_ICONS: Record<string, IconComponent>;
export declare function createDefaultRenderer(options: {
    async: boolean;
}): DefaultEntityPresentationApiRenderer;
