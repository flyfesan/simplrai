import { jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export type Message = {
  id: string;
  role: `user` | `assistant`;
  content: string;
  createdAt: string;
};

export const session = pgTable(`session`, {
  id: uuid(`id`).defaultRandom().primaryKey(),
  title: text(`title`).notNull(),
  messages: jsonb(`messages`).$type<Message[]>().default([]).notNull(),
  createdAt: timestamp(`created_at`).defaultNow().notNull(),
});
