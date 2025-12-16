import { LinkButton } from '@backstage/core-components';
import Button from '@material-ui/core/Button';
import { ComponentProps } from 'react';
export declare const NextButton: (props: ComponentProps<typeof Button> & {
    loading?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export declare const BackButton: (props: ComponentProps<typeof Button>) => import("react/jsx-runtime").JSX.Element;
export declare const ViewComponentButton: (props: ComponentProps<typeof LinkButton>) => import("react/jsx-runtime").JSX.Element;
