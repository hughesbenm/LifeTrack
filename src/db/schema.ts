import {
	sqliteTable,
	text,
	integer,
	real,
	index,
	uniqueIndex,
	type AnySQLiteColumn,
} from "drizzle-orm/sqlite-core";
import { randomUUID } from "expo-crypto";

export const ingredients = sqliteTable(
	"ingredients",
	{
		id: text("id").primaryKey(),
		name: text("name").notNull(),
		nameKey: text("name_key").notNull(),
		parentId: text("parent_id").references((): AnySQLiteColumn => ingredients.id, {
			onDelete: "set null",
		}),
	},
	(t) => [
		uniqueIndex("ingredients_name_key_unique").on(t.nameKey),
		index("ingredients_parent_idx").on(t.parentId),
	],
);

export const pantries = sqliteTable("pantries", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
});

export const pantryIngredients = sqliteTable(
	"pantry_ingredients",
	{
		id: text("id").primaryKey(),
		pantryId: text("pantry_id")
			.notNull()
			.references(() => pantries.id, { onDelete: "cascade" }),
		ingredientId: text("ingredient_id")
			.notNull()
			.references(() => ingredients.id, { onDelete: "cascade" }),
		quantity: real("quantity"),
		unit: text("unit"),
		updatedAt: integer("updated_at", { mode: "timestamp" })
			.$defaultFn(() => new Date())
			.$onUpdateFn(() => new Date()),
	},
	(t) => [
		index("pantry_ingredients_pantry_idx").on(t.pantryId),
		index("pantry_ingredients_ingredient_idx").on(t.ingredientId),
	],
);

export const recipes = sqliteTable("recipes", {
	id: text("id").primaryKey(),
	name: text("name").notNull(),
	description: text("description"),
	createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const recipeIngredients = sqliteTable(
	"recipe_ingredients",
	{
		id: text("id").primaryKey(),
		recipeId: text("recipe_id")
			.notNull()
			.references(() => recipes.id, { onDelete: "cascade" }),
		ingredientId: text("ingredient_id")
			.notNull()
			.references(() => ingredients.id, { onDelete: "restrict" }),
		position: integer("position").notNull(),
		quantity: real("quantity"),
		unit: text("unit"),
		preparation: text("preparation"),
	},
	(t) => [
		index("recipe_ingredients_recipe_position_idx").on(t.recipeId, t.position),
		index("recipe_ingredients_ingredient_idx").on(t.ingredientId),
	],
);

export const recipeSteps = sqliteTable(
	"recipe_steps",
	{
		id: text("id").primaryKey(),
		recipeId: text("recipe_id")
			.notNull()
			.references(() => recipes.id, { onDelete: "cascade" }),
		text: text("text").notNull(),
		position: integer("position").notNull(),
	},
	(t) => [index("recipe_steps_recipe_position_idx").on(t.recipeId, t.position)],
);

export const recipeNotes = sqliteTable(
	"recipe_notes",
	{
		id: text("id").primaryKey(),
		recipeId: text("recipe_id")
			.notNull()
			.references(() => recipes.id, { onDelete: "cascade" }),
		text: text("text").notNull(),
		position: integer("position").notNull(),
	},
	(t) => [index("recipe_notes_recipe_position_idx").on(t.recipeId, t.position)],
);