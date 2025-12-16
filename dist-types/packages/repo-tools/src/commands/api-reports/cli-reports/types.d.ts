export type CliHelpPage = {
    path: string[];
    usage: string | undefined;
    options: string[];
    commands: string[];
    commandArguments: string[];
};
export type CliModel = {
    name: string;
    helpPages: CliHelpPage[];
};
