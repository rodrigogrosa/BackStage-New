import { DocsTableRow } from './types';
/**
 * Not directly exported, but through DocsTable.actions and EntityListDocsTable.actions
 *
 * @public
 */
export declare const actionFactories: {
    createCopyDocsUrlAction(copyToClipboard: Function): (row: DocsTableRow) => {
        icon: () => import("react/jsx-runtime").JSX.Element;
        tooltip: string;
        onClick: () => any;
    };
    createStarEntityAction(isStarredEntity: Function, toggleStarredEntity: Function): (row: DocsTableRow) => {
        cellStyle: {
            paddingLeft: string;
        };
        icon: () => import("react/jsx-runtime").JSX.Element;
        tooltip: string;
        onClick: () => any;
    };
};
