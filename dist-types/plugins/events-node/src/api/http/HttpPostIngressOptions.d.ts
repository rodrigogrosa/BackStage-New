import { RequestValidator } from './validation';
/**
 * @public
 */
export interface HttpPostIngressOptions {
    topic: string;
    validator?: RequestValidator;
}
