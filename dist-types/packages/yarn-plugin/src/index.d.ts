/**
 * Yarn plugin for resolving package versions based on
 * a Backstage version manifest.
 *
 * @packageDocumentation
 */
import { Plugin, Hooks } from '@yarnpkg/core';
import { Hooks as PackHooks } from '@yarnpkg/plugin-pack';
import { Hooks as EssentialHooks } from '@yarnpkg/plugin-essentials';
/**
 * @public
 */
declare const plugin: Plugin<Hooks & EssentialHooks & PackHooks>;
export default plugin;
