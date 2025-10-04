export interface IUser {
    user_id: number;
    uuid: string;
    username: string;
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
    bio?: string | null;
    avatar_url?: string | null;
    cover_url?: string | null;
    is_private: boolean;
    created_at: Date;
    updated_at: Date;
}

export type NewUserAttributes = Omit<IUser, 'user_id' | 'created_at' | 'updated_at'>;

export type ITokenPayload = Pick<IUser, 'user_id' | 'uuid' | 'username'>;