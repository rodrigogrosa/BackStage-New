import { AppConfig } from '@backstage/config';
import HtmlWebpackPlugin from 'html-webpack-plugin';
export declare class ConfigInjectingHtmlWebpackPlugin extends HtmlWebpackPlugin {
    #private;
    readonly name = "ConfigInjectingHtmlWebpackPlugin";
    constructor(options: HtmlWebpackPlugin.Options, getFrontendAppConfigs: () => AppConfig[]);
    apply: HtmlWebpackPlugin['apply'];
}
