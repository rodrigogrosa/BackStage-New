export type Todo = {
    title: string;
    id: string;
    author?: string;
    timestamp: number;
};
type TodosTableProps = {
    todos: Todo[];
    onEdit(todo: Todo): any;
};
export declare const TodoList: ({ onEdit }: {
    onEdit(todo: Todo): any;
}) => import("react/jsx-runtime").JSX.Element;
export declare function TodosTable({ todos, onEdit }: TodosTableProps): import("react/jsx-runtime").JSX.Element;
export {};
