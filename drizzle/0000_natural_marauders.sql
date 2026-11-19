CREATE TABLE `pantry_items` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`quantity` integer,
	`unit` text,
	`category` text,
	`expiration_date` integer,
	`created_at` integer DEFAULT '"2026-11-19T21:51:24.559Z"'
);
--> statement-breakpoint
CREATE TABLE `recipes` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`category` text,
	`tags` text,
	`ingredients` text,
	`steps` text,
	`created_at` integer DEFAULT '"2026-11-19T21:51:24.559Z"'
);
