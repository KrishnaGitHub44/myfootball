declare module 'dotenv' {
    export interface DotenvConfigOptions {
    }

    export interface DotenvConfigOutput {
    }

    export function config(options?: DotenvConfigOptions): DotenvConfigOutput;
}
