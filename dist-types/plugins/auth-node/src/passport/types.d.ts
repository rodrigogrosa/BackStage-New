import { Profile } from 'passport';
/** @public */
export type PassportProfile = Profile & {
    avatarUrl?: string;
    email?: string;
    photo?: string;
};
/** @public */
export type PassportDoneCallback<TResult, TPrivateInfo = never> = (err?: Error, result?: TResult, privateInfo?: TPrivateInfo) => void;
