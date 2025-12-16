import { Profile } from 'passport';
/** @public */
export type AzureEasyAuthResult = {
    fullProfile: Profile;
    accessToken?: string;
};
