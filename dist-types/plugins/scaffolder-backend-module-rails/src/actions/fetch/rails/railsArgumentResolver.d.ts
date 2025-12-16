declare const Webpacker: {
    readonly react: "react";
    readonly vue: "vue";
    readonly angular: "angular";
    readonly elm: "elm";
    readonly stimulus: "stimulus";
};
declare const Database: {
    readonly mysql: "mysql";
    readonly postgresql: "postgresql";
    readonly sqlite3: "sqlite3";
    readonly oracle: "oracle";
    readonly sqlserver: "sqlserver";
    readonly jdbcmysql: "jdbcmysql";
    readonly jdbcsqlite3: "jdbcsqlite3";
    readonly jdbcpostgresql: "jdbcpostgresql";
    readonly jdbc: "jdbc";
};
declare const RailsVersion: {
    readonly dev: "dev";
    readonly edge: "edge";
    readonly master: "master";
    readonly fromImage: "fromImage";
};
export type RailsRunOptions = {
    api?: boolean;
    database?: (typeof Database)[keyof typeof Database];
    force?: boolean;
    minimal?: boolean;
    railsVersion?: (typeof RailsVersion)[keyof typeof RailsVersion];
    skipActionCable?: boolean;
    skipActionMailbox?: boolean;
    skipActionMailer?: boolean;
    skipActionText?: boolean;
    skipActiveStorage?: boolean;
    skipBundle?: boolean;
    skipTest?: boolean;
    skipWebpackInstall?: boolean;
    skipActiveRecord?: boolean;
    template?: string;
    webpacker?: (typeof Webpacker)[keyof typeof Webpacker];
};
export declare const railsArgumentResolver: (projectRoot: string, options: RailsRunOptions, executionOnContainer?: boolean) => string[];
export {};
