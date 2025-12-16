import { CommandGraph } from './CommandGraph';
import { BackstageCommand } from './types';
export declare class CommandRegistry {
    private graph;
    constructor(graph: CommandGraph);
    addCommand(command: BackstageCommand): void;
}
