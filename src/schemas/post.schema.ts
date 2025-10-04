import {z} from 'zod';

export const postSchema = z.object({
    post_id: z.number().optional(),
    uuid: z.uuid().optional(),
    user_id: z.number(),
    content: z.string().min(1).max(500),
    visibility: z.enum(['public', 'private', 'followers']).default('public'),
    created_at: z.date().optional(),
    updated_at: z.date().optional(),
});

export type IPost = z.infer<typeof postSchema>;