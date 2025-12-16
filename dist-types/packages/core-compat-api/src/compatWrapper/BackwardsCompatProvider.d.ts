import { ReactNode } from 'react';
import { FrontendPlugin as NewFrontendPlugin } from '@backstage/frontend-plugin-api';
import { BackstagePlugin as LegacyBackstagePlugin } from '@backstage/core-plugin-api';
export declare function toLegacyPlugin(plugin: NewFrontendPlugin): LegacyBackstagePlugin;
export declare function BackwardsCompatProvider(props: {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
