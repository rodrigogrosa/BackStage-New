import express from 'express';
import { UserSettingsStore } from '../database/UserSettingsStore';
import { SignalsService } from '@backstage/plugin-signals-node';
import { HttpAuthService } from '@backstage/backend-plugin-api';
export declare function createRouter(options: {
    httpAuth: HttpAuthService;
    userSettingsStore: UserSettingsStore;
    signals: SignalsService;
}): Promise<express.Router>;
