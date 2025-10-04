export interface MessageAttributes {
    message_id: bigint;
    uuid: string;
    sender_id: bigint;
    receiver_id: bigint;
    content: string;
    is_read: boolean;
    created_at: Date;
}