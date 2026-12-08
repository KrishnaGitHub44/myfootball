export interface StartGoogleLoginApiInput {}

export interface GoogleLoginCallbackApiInput {
    state?: string;
    code?: string;
    error?: string;
}

export interface CurrentAccountApiInput {}

export interface LogoutApiInput {}
