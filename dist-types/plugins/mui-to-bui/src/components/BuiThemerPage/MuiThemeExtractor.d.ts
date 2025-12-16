import { JSX } from 'react';
import { AppTheme } from '@backstage/core-plugin-api';
import { Theme } from '@mui/material/styles';
export declare function MuiThemeExtractor(props: {
    appTheme: AppTheme;
    children: (theme: Theme) => JSX.Element;
}): JSX.Element;
