/**
 * Deeply freezes an object by recursively freezing all of its properties.
 * From https://gist.github.com/tkrotoff/e997cd6ff8d6cf6e51e6bb6146407fc3 +
 *  https://stackoverflow.com/a/69656011
 */
export declare function deepFreeze<T>(obj: T): DeepReadonly<T>;
