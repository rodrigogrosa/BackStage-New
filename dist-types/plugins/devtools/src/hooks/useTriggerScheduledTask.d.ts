export declare const useTriggerScheduledTask: () => {
    triggerTask: (plugin: string, taskId: string) => Promise<void>;
    isTriggering: boolean;
    triggerError: string | undefined;
};
