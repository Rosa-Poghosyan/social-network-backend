export interface IRefreshToken {
    token_id?: number;
    token: string;
    user_id: number;
    revoked: boolean;
    expires_at: Date;
    created_at?: Date
}

export type ICreateRefreshToken  = Omit<IRefreshToken, 'token_id' | 'created_at'>;