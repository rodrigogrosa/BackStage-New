import { AttachAddon, IAttachOptions } from '@xterm/addon-attach';
export declare class PodExecTerminalAttachAddon extends AttachAddon {
    #private;
    constructor(socket: WebSocket, options?: IAttachOptions);
}
