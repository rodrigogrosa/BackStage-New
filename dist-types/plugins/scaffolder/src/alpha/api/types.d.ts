import { ScaffolderFormDecorator } from '@backstage/plugin-scaffolder-react/alpha';
/** @alpha */
export interface ScaffolderFormDecoratorsApi {
    getFormDecorators(): Promise<ScaffolderFormDecorator[]>;
}
