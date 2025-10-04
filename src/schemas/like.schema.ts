import {z} from 'zod';

export const likeSchema = z.object({
  user_id: z.number(),
  post_id: z.number(),
  created_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export type ILike = z.infer<typeof likeSchema>;