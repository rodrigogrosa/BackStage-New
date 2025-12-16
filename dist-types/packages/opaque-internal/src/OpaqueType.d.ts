/**
 * A helper for working with opaque types.
 */
export declare class OpaqueType<T extends {
    public: {
        $$type: string;
    };
    versions: {
        version: string | undefined;
    };
}> {
    #private;
    /**
     * Creates a new opaque type.
     *
     * @param options.type The type identifier of the opaque type
     * @param options.versions The available versions of the opaque type
     * @returns A new opaque type helper
     */
    static create<T extends {
        public: {
            $$type: string;
        };
        versions: {
            version: string | undefined;
        };
    }>(options: {
        type: T['public']['$$type'];
        versions: Array<T['versions']['version']>;
    }): OpaqueType<T>;
    private constructor();
    /**
     * The internal version of the opaque type, used like this: `typeof MyOpaqueType.TPublic`
     *
     * @remarks
     *
     * This property is only useful for type checking, its runtime value is `undefined`.
     */
    TPublic: T['public'];
    /**
     * The internal version of the opaque type, used like this: `typeof MyOpaqueType.TInternal`
     *
     * @remarks
     *
     * This property is only useful for type checking, its runtime value is `undefined`.
     */
    TInternal: T['public'] & T['versions'];
    /**
     * @param value Input value expected to be an instance of this opaque type
     * @returns True if the value matches this opaque type
     */
    isType: (value: unknown) => value is T["public"];
    /**
     * @param value Input value expected to be an instance of this opaque type
     * @throws If the value is not an instance of this opaque type or is of an unsupported version
     * @returns The internal version of the opaque type
     */
    toInternal: (value: unknown) => T["public"] & T["versions"];
    /**
     * Creates an instance of the opaque type, returning the public type.
     *
     * @param version The version of the instance to create
     * @param value The remaining public and internal properties of the instance
     * @returns An instance of the opaque type
     */
    createInstance<TVersion extends T['versions']['version'], TPublic extends T['public']>(version: TVersion, props: Omit<T['public'], '$$type'> & (T['versions'] extends infer UVersion ? UVersion extends {
        version: TVersion;
    } ? Omit<UVersion, 'version'> : never : never) & Object): TPublic;
}
