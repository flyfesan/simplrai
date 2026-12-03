import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const messages = pgTable(`messages`, {
  id: serial(`id`).primaryKey(),
  role: text(`role`).notNull(),
  content: text(`content`).notNull(),
  createdAt: timestamp(`created_at`).defaultNow().notNull(),
});
