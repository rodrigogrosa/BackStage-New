export declare const useScheduledTasks: (plugin: string) => {
    scheduledTasks: import("@backstage/plugin-devtools-common/alpha").TaskApiTasksResponse[] | undefined;
    loading: boolean;
    error: string | undefined;
};
