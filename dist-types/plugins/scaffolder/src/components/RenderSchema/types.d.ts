import { ClassNameMap } from '@material-ui/core/styles/withStyles';
export type Expanded = {
    [key: string]: boolean;
};
export type SchemaRenderContext = {
    parent?: SchemaRenderContext;
    parentId: string;
    classes: ClassNameMap;
    expanded: [Expanded, React.Dispatch<React.SetStateAction<Expanded>>];
    headings: [React.JSX.Element, ...React.JSX.Element[]];
};
export type SchemaRenderStrategy = 'root' | 'properties';
