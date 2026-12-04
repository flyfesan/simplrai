# Drizzle ORM Guide

Database connection is configured in [db.ts](../apps/backend/src/db.ts) and schema discovery is set in [drizzle.config.ts](../apps/backend/drizzle.config.ts).

---

## 1. Create a model

Define tables with `pgTable` inside `apps/backend/src/models/`, then re-export them from [models/index.ts](../apps/backend/src/models/index.ts) so `db` and `drizzle-kit` pick them up automatically.

```ts
// apps/backend/src/models/session.ts
import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const session = pgTable(`session`, {
  id: serial(`id`).primaryKey(),
  title: text(`title`).notNull(),
});
```

```ts
// apps/backend/src/models/index.ts
export { session } from "./session";
```

---

## 2. Create a relation

PostgreSQL stores relationships using a **foreign key column** on the child table, and Drizzle exposes nested queries via **`relations()`**.

1. Add the foreign key column on the child table (`message.sessionId` -> `session.id`):

```ts
import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const message = pgTable(`message`, {
  id: serial(`id`).primaryKey(),
  sessionId: integer(`session_id`).references(function refSession() {
    return session.id;
  }, { onDelete: `cascade` }),
  role: text(`role`).notNull(),
  content: text(`content`).notNull(),
  createdAt: timestamp(`created_at`).defaultNow().notNull(),
});
```

2. Define `relations()` for both sides and export them from [models/index.ts](../apps/backend/src/models/index.ts):

```ts
export const sessionRelations = relations(
  session,
  function defineSessionRelations({ many }) {
    return {
      messages: many(message),
    };
  },
);

export const messageRelations = relations(
  message,
  function defineMessageRelations({ one }) {
    return {
      session: one(session, {
        fields: [message.sessionId],
        references: [session.id],
      }),
    };
  },
);
```

See [session.ts](../apps/backend/src/models/session.ts) for the live example.

---

## 3. How to use

### Query in services (`apps/backend/src/services/`)

- **Insert a row**:
  ```ts
  const rows = await db.insert(message).values({ sessionId: 1, role: `user`, content: `Hello` }).returning();
  const created = rows.at(0);
  ```
- **Select rows (SQL-style)**:
  ```ts
  import { eq } from "drizzle-orm";

  const rows = await db.select().from(message).where(eq(message.sessionId, 1));
  ```
- **Relational query (nested array)**:
  ```ts
  const sessions = await db.query.session.findMany({
    with: { messages: true },
  });
  ```

### Sync schema to PostgreSQL

Run from the repo root (using the scripts in [package.json](../apps/backend/package.json)):

```bash
# Quick dev sync (pushes schema directly without migration files)
pnpm --filter @simplrai/backend db:push

# Production workflow (generate SQL migrations, then apply)
pnpm --filter @simplrai/backend db:generate
pnpm --filter @simplrai/backend db:migrate
```
