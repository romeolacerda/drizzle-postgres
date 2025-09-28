import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';

// Definição da tabela users
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Type inference para TypeScript
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;