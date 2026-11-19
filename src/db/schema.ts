import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const recipes = sqliteTable('recipes', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	category: text('category'),
	tags: text('tags', { mode: 'json' }), // Stores JSON array
	ingredients: text('ingredients', { mode: 'json' }), // Stores JSON array
	steps: text('steps', { mode: 'json' }), // Stores JSON array
	createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()),
});

export const pantryItems = sqliteTable('pantry_items', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	quantity: integer('quantity'),
	unit: text('unit'),
	category: text('category'),
	expirationDate: integer('expiration_date', { mode: 'timestamp' }),
	createdAt: integer('created_at', { mode: 'timestamp' }).default(new Date()),
});