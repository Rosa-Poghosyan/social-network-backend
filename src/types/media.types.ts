export interface MediaAttributes {
    media_id: bigint;
    uuid: string;
    post_id?: bigint;
    comment_id?: bigint;
    message_id?: bigint;
    media_url: string;
    media_type: 'image' | 'video' | 'audio' | 'document' | 'other';
    created_at: Date
}