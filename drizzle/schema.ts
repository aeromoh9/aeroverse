import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Rocket engines database
 */
export const rocketEngines = mysqlTable("rocket_engines", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  nameAr: varchar("nameAr", { length: 128 }),
  thrust: int("thrust").notNull(), // in kN
  specificImpulse: int("specificImpulse").notNull(), // in seconds
  chamberPressure: int("chamberPressure").notNull(), // in bar
  fuelType: varchar("fuelType", { length: 64 }).notNull(),
  fuelTypeAr: varchar("fuelTypeAr", { length: 64 }),
  coolingMethod: varchar("coolingMethod", { length: 64 }).notNull(),
  coolingMethodAr: varchar("coolingMethodAr", { length: 64 }),
  description: text("description").notNull(),
  descriptionAr: text("descriptionAr"),
  imageUrl: varchar("imageUrl", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type RocketEngine = typeof rocketEngines.$inferSelect;
export type InsertRocketEngine = typeof rocketEngines.$inferInsert;

/**
 * Aerospace courses
 */
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  titleAr: varchar("titleAr", { length: 256 }),
  description: text("description").notNull(),
  descriptionAr: text("descriptionAr"),
  lessons: text("lessons").notNull(), // JSON array of lesson titles
  lessonsAr: text("lessonsAr"), // JSON array of Arabic lesson titles
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

/**
 * Space missions
 */
export const spaceMissions = mysqlTable("space_missions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  nameAr: varchar("nameAr", { length: 128 }),
  summary: text("summary").notNull(),
  summaryAr: text("summaryAr"),
  timeline: text("timeline").notNull(), // JSON array of timeline events
  timelineAr: text("timelineAr"),
  imageUrl: varchar("imageUrl", { length: 512 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SpaceMission = typeof spaceMissions.$inferSelect;
export type InsertSpaceMission = typeof spaceMissions.$inferInsert;

/**
 * Articles/blog posts
 */
export const articles = mysqlTable("articles", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  titleAr: varchar("titleAr", { length: 256 }),
  slug: varchar("slug", { length: 128 }).notNull().unique(),
  content: text("content").notNull(),
  contentAr: text("contentAr"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Article = typeof articles.$inferSelect;
export type InsertArticle = typeof articles.$inferInsert;

/**
 * Contact form submissions
 */
export const contactSubmissions = mysqlTable("contact_submissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = typeof contactSubmissions.$inferInsert;
