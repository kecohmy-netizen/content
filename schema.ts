
/**
 * Note: This file represents the Drizzle ORM schema for Opal AI.
 * In this SPA, these types serve as the source of truth for our mock data operations.
 */

import { pgTable, text, timestamp, uuid, jsonb, integer, array } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  role: text('role').notNull(), // 'admin' | 'member'
  orgId: uuid('org_id'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const workspaces = pgTable('workspaces', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  billingTier: text('billing_tier').notNull(), // 'free' | 'pro' | 'enterprise'
  apiKeysEncrypted: text('api_keys_encrypted'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const prompts = pgTable('prompts', {
  id: uuid('id').primaryKey().defaultRandom(),
  workspaceId: uuid('workspace_id').references(() => workspaces.id),
  title: text('title').notNull(),
  description: text('description'),
  tags: text('tags').array(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const promptVersions = pgTable('prompt_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  promptId: uuid('prompt_id').references(() => prompts.id),
  content: text('content').notNull(),
  modelConfig: jsonb('model_config').notNull(),
  versionHash: text('version_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const evaluations = pgTable('evaluations', {
  id: uuid('id').primaryKey().defaultRandom(),
  versionId: uuid('version_id').references(() => promptVersions.id),
  inputVariableSet: jsonb('input_variable_set'),
  outputResult: text('output_result'),
  score: integer('score'), // 0-100
  createdAt: timestamp('created_at').defaultNow(),
});
