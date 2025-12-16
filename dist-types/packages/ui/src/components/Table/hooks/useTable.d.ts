import type { UseTableConfig, UseTableResult } from './types';
/**
 * Hook for managing table state including pagination and future features like sorting.
 * Supports both controlled and uncontrolled modes using offset/pageSize pattern (Backstage style).
 *
 * @public
 */
export declare function useTable<T = any>(config?: UseTableConfig<T>): UseTableResult<T>;
