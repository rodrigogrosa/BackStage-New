import { ChildProcess } from 'child_process';
interface RequestMeta {
    generation: number;
}
type MethodHandler<TRequest, TResponse> = (req: TRequest, meta: RequestMeta) => Promise<TResponse>;
export declare class IpcServer {
    #private;
    addChild(child: ChildProcess): void;
    registerMethod<TRequest, TResponse>(method: string, handler: MethodHandler<TRequest, TResponse>): void;
}
export {};
