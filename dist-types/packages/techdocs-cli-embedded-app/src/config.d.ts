export declare function configLoader(): Promise<(import("@backstage/config").AppConfig | {
    context: string;
    data: {
        backend: {
            baseUrl: string;
        };
        techdocs: {
            builder: string;
        };
    };
})[]>;
