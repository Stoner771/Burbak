import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productName: text("product_name").notNull(),
  duration: text("duration").notNull(),
  price: integer("price").notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull(),
  customerEmail: text("customer_email").notNull(),
  paymentScreenshot: text("payment_screenshot"), // Will store file path or base64
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
}).extend({
  customerEmail: z.string().email("Please enter a valid email address"),
  customerPhone: z.string().min(10, "Phone number must be at least 10 digits"),
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  price: z.number().min(1, "Price must be greater than 0"),
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

// Product types for frontend
export interface ProductSubscription {
  duration: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'mobile' | 'pc';
  icon: string;
  features: string[];
  subscriptions: ProductSubscription[];
}
