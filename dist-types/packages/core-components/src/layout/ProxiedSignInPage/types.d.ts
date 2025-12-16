import { BackstageIdentityResponse, ProfileInfo } from '@backstage/core-plugin-api';
import { z } from 'zod';
export declare const proxiedSessionSchema: z.ZodObject<{
    providerInfo: z.ZodOptional<z.ZodObject<{}, "strip", z.ZodUnknown, z.objectOutputType<{}, z.ZodUnknown, "strip">, z.objectInputType<{}, z.ZodUnknown, "strip">>>;
    profile: z.ZodObject<{
        email: z.ZodOptional<z.ZodString>;
        displayName: z.ZodOptional<z.ZodString>;
        picture: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        displayName?: string | undefined;
        email?: string | undefined;
        picture?: string | undefined;
    }, {
        displayName?: string | undefined;
        email?: string | undefined;
        picture?: string | undefined;
    }>;
    backstageIdentity: z.ZodObject<{
        token: z.ZodString;
        identity: z.ZodObject<{
            type: z.ZodLiteral<"user">;
            userEntityRef: z.ZodString;
            ownershipEntityRefs: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        }, {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        }>;
    }, "strip", z.ZodTypeAny, {
        token: string;
        identity: {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        };
    }, {
        token: string;
        identity: {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        };
    }>;
}, "strip", z.ZodTypeAny, {
    backstageIdentity: {
        token: string;
        identity: {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        };
    };
    profile: {
        displayName?: string | undefined;
        email?: string | undefined;
        picture?: string | undefined;
    };
    providerInfo?: z.objectOutputType<{}, z.ZodUnknown, "strip"> | undefined;
}, {
    backstageIdentity: {
        token: string;
        identity: {
            type: "user";
            userEntityRef: string;
            ownershipEntityRefs: string[];
        };
    };
    profile: {
        displayName?: string | undefined;
        email?: string | undefined;
        picture?: string | undefined;
    };
    providerInfo?: z.objectInputType<{}, z.ZodUnknown, "strip"> | undefined;
}>;
/**
 * Generic session information for proxied sign-in providers, e.g. common
 * reverse authenticating proxy implementations.
 *
 * @public
 */
export type ProxiedSession = {
    providerInfo?: {
        [key: string]: unknown;
    };
    profile: ProfileInfo;
    backstageIdentity: Omit<BackstageIdentityResponse, 'id'>;
};
