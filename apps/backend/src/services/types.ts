import z from "zod";

export const CreateSessionSchema = z.object({
  title: z.string().min(1),
});
export type CreateSessionInput = z.infer<typeof CreateSessionSchema>;

export const CreateMessageSchema = z.object({
  sessionId: z.uuid().nonempty(),
  role: z.enum([`user`, `assistant`]),
  content: z.string().min(1),
});
export type CreateMessageInput = z.infer<typeof CreateMessageSchema>;
