import { SpaceProps } from '../../types';
/** @public */
export interface ContainerProps {
    children?: React.ReactNode;
    className?: string;
    my?: SpaceProps['my'];
    mb?: SpaceProps['mb'];
    mt?: SpaceProps['mt'];
    py?: SpaceProps['py'];
    pb?: SpaceProps['pb'];
    pt?: SpaceProps['pt'];
    style?: React.CSSProperties;
}
