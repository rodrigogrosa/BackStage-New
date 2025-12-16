import { PassportProfile } from '@backstage/plugin-auth-node';
import { Strategy as MicrosoftStrategy } from 'passport-microsoft';
export declare class ExtendedMicrosoftStrategy extends MicrosoftStrategy {
    private shouldSkipUserProfile;
    setSkipUserProfile(shouldSkipUserProfile: boolean): void;
    userProfile(accessToken: string, done: (err?: unknown, profile?: PassportProfile) => void): void;
    private hasGraphReadScope;
    private skipUserProfile;
    private getProfilePhotos;
    private getCurrentUserPhoto;
}
