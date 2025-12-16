import { Entity } from '@backstage/catalog-model';
import { InfoCardVariants, TableColumn, TableOptions } from '@backstage/core-components';
/** @public */
export type RelatedEntitiesCardProps<T extends Entity> = {
    variant?: InfoCardVariants;
    title: string;
    columns: TableColumn<T>[];
    entityKind?: string;
    relationType: string;
    emptyMessage: string;
    emptyHelpLink: string;
    asRenderableEntities: (entities: Entity[]) => T[];
    tableOptions?: TableOptions;
};
/**
 * A low level card component that can be used as a building block for more
 * specific cards.
 *
 * @remarks
 *
 * You probably want to make a dedicated component for your needs, which renders
 * this card as its implementation with some of the props set to the appropriate
 * values.
 *
 * @public
 */
export declare const RelatedEntitiesCard: {
    <T extends Entity>(props: RelatedEntitiesCardProps<T>): import("react/jsx-runtime").JSX.Element;
    componentEntityColumns: TableColumn<import("@backstage/catalog-model").ComponentEntity>[];
    componentEntityHelpLink: string;
    asComponentEntities: (entities: Entity[]) => import("@backstage/catalog-model").ComponentEntity[];
    resourceEntityColumns: TableColumn<import("@backstage/catalog-model").ResourceEntity>[];
    resourceEntityHelpLink: string;
    asResourceEntities: (entities: Entity[]) => import("@backstage/catalog-model").ResourceEntity[];
    systemEntityColumns: TableColumn<import("@backstage/catalog-model").SystemEntity>[];
    systemEntityHelpLink: string;
    asSystemEntities: (entities: Entity[]) => import("@backstage/catalog-model").SystemEntity[];
    domainEntityColums: TableColumn<import("@backstage/catalog-model").DomainEntity>[];
    domainEntityHelpLink: string;
    asDomainEntities: (entities: Entity[]) => import("@backstage/catalog-model").DomainEntity[];
};
