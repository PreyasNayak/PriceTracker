
import { z } from "zod";

const productFields = {
  title: z.string().trim().min(2).max(150),

  productUrl: z.string().url().max(2048).refine(
    (value) => {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    },
    "Only HTTP and HTTPS URLs are allowed"
  ),

  imageUrl: z.union([
    z.literal(""),
    z.string().url().max(2048).refine(
      (value) => {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
      },
      "Image URL must use HTTP or HTTPS"
    )
  ]).optional(),

  store: z.string().trim().min(2).max(60),

  currentPrice: z.number().finite().min(0),

  targetPrice: z.number().finite().min(0),

  currency: z.enum(["INR", "USD"]).default("INR"),

  isActive: z.boolean().optional()
};

export const createProductSchema = z.object({
  ...productFields
});


export const updateProductSchema = z.object({
  title: productFields.title.optional(),
  productUrl: productFields.productUrl.optional(),
  imageUrl: productFields.imageUrl.optional(),
  store: productFields.store.optional(),
  currentPrice: productFields.currentPrice.optional(),
  targetPrice: productFields.targetPrice.optional(),
  currency: z.enum(["INR", "USD"]).optional(),
  isActive: productFields.isActive
}).refine(
  (data) => Object.keys(data).length > 0,
  "At least one field must be provided"
);
