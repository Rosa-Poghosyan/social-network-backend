import {z} from 'zod';

export const commentSchema = z.object({
    comment_id: z.number().optional(),
    uuid: z.uuid().optional(),
    post_id: z.number(),
    user_id: z.number(),
    parent_id: z.number().nullable().optional(),
    content: z.string().min(1).max(300),
    created_at: z.date().optional(),
    updated_at: z.date().optional(),
});

export type IComment = z.infer<typeof commentSchema>;