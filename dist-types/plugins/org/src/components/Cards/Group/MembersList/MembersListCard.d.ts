import { EntityRelationAggregation } from '../../types';
/** @public */
export type MemberComponentClassKey = 'card' | 'avatar';
/** @public */
export type MembersListCardClassKey = 'root' | 'cardContent' | 'memberList';
/** @public */
export declare const MembersListCard: (props: {
    memberDisplayTitle?: string;
    pageSize?: number;
    showAggregateMembersToggle?: boolean;
    relationType?: string;
    /** @deprecated Please use `relationAggregation` instead */
    relationsType?: EntityRelationAggregation;
    relationAggregation?: EntityRelationAggregation;
}) => import("react/jsx-runtime").JSX.Element;
