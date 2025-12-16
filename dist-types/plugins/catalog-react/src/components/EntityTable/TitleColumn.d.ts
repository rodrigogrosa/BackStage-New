/**
 * @alpha
 */
export type EntityTableColumnTitleProps = {
    translationKey: 'name' | 'system' | 'owner' | 'type' | 'lifecycle' | 'namespace' | 'description' | 'tags' | 'targets' | 'title' | 'label' | 'domain';
};
/**
 * @alpha
 */
export declare const EntityTableColumnTitle: ({ translationKey, }: EntityTableColumnTitleProps) => "Domain" | "System" | "Lifecycle" | "Namespace" | "Owner" | "Tags" | "Type" | "Name" | "Description" | "Targets" | "Title" | "Label";
