CREATE TABLE `articles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(256) NOT NULL,
	`titleAr` varchar(256),
	`slug` varchar(128) NOT NULL,
	`content` text NOT NULL,
	`contentAr` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `articles_id` PRIMARY KEY(`id`),
	CONSTRAINT `articles_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `contact_submissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`email` varchar(320) NOT NULL,
	`message` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contact_submissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(256) NOT NULL,
	`titleAr` varchar(256),
	`description` text NOT NULL,
	`descriptionAr` text,
	`lessons` text NOT NULL,
	`lessonsAr` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rocket_engines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`nameAr` varchar(128),
	`thrust` int NOT NULL,
	`specificImpulse` int NOT NULL,
	`chamberPressure` int NOT NULL,
	`fuelType` varchar(64) NOT NULL,
	`fuelTypeAr` varchar(64),
	`coolingMethod` varchar(64) NOT NULL,
	`coolingMethodAr` varchar(64),
	`description` text NOT NULL,
	`descriptionAr` text,
	`imageUrl` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `rocket_engines_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `space_missions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`nameAr` varchar(128),
	`summary` text NOT NULL,
	`summaryAr` text,
	`timeline` text NOT NULL,
	`timelineAr` text,
	`imageUrl` varchar(512),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `space_missions_id` PRIMARY KEY(`id`)
);
