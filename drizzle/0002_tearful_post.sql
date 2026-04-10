CREATE TABLE `colorVariants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`productId` int NOT NULL,
	`colorName` varchar(100) NOT NULL,
	`hexCode` varchar(7) NOT NULL,
	`image` text NOT NULL,
	`sortOrder` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `colorVariants_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `cartItems` ADD `colorVariantId` int;