export interface CurrentAccountApiOutput {
    user: {
        id: string;
        email: string;
        name: string;
        picture?: string;
    };
    membership: {
        plan: 'free';
        status: 'active';
        label: string;
    };
}
