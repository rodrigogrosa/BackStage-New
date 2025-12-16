import http from 'http';
export default class HTTPServer {
    private readonly proxyEndpoint;
    private readonly backstageBundleDir;
    private readonly backstagePort;
    private readonly mkdocsTargetAddress;
    private readonly verbose;
    constructor(backstageBundleDir: string, backstagePort: number, mkdocsTargetAddress: string, verbose: boolean);
    private createProxy;
    serve(): Promise<http.Server>;
}
