import { ApiRef, SessionApi, ProfileInfoApi, IconComponent } from '@backstage/core-plugin-api';
/** @public */
export declare const ProviderSettingsItem: (props: {
    title: string;
    description: string;
    icon: IconComponent;
    apiRef: ApiRef<ProfileInfoApi & SessionApi>;
}) => import("react/jsx-runtime").JSX.Element;
