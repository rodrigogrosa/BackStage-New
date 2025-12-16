import { BackstageCommand } from './types';
type Node = TreeNode | LeafNode;
interface TreeNode {
    $$type: '@tree/root';
    name: string;
    children: TreeNode[];
}
interface LeafNode {
    $$type: '@tree/leaf';
    name: string;
    command: BackstageCommand;
}
/**
 * A sparse graph of commands.
 */
export declare class CommandGraph {
    private graph;
    /**
     * Adds a command to the graph. The graph is sparse, so we use the path to determine the nodes
     *    to traverse. Only leaf nodes should have a command/action.
     */
    add(command: BackstageCommand): void;
    /**
     * Given a path, try to find a command that matches it.
     */
    find(path: string[]): BackstageCommand | undefined;
    atDepth(depth: number): Node[];
}
export {};
