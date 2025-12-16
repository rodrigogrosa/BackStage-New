import { TabProps } from '@material-ui/core/Tab';
import { ElementType } from 'react';
export type SubRoute = {
    path: string;
    title: string;
    children: JSX.Element;
    tabProps?: TabProps<ElementType, {
        component?: ElementType;
    }>;
};
