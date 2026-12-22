import { z } from 'zod';

// Types
import { Product } from '@app-types/product';
import { Character } from '@app-types/user';

// Remote json is checked at runtime, so a broken or changed file is caught here
// instead of crashing a screen. Unknown extra keys are dropped.

const productColorSchema = z.object({
  id: z.string(),
  name: z.string(),
  hex: z.string(),
  image: z.string(),
});

export const productSchema: z.ZodType<Product> = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number().nonnegative(),
  currency: z.string(),
  category: z.enum(['men', 'women', 'kids', 'ftw', 'accessories']),
  thumbnail: z.string(),
  sizes: z.array(z.string()).min(1),
  colors: z.array(productColorSchema).min(1),
  description: z.string(),
  highlights: z.array(z.string()),
  relatedProductIds: z.array(z.string()),
});

export const productsResponseSchema = z.object({
  products: z.array(productSchema).min(1),
});

const locationRefSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export const characterSchema: z.ZodType<Character> = z.object({
  id: z.number(),
  name: z.string(),
  status: z.enum(['Alive', 'Dead', 'unknown']),
  species: z.string(),
  type: z.string(),
  gender: z.string(),
  origin: locationRefSchema,
  location: locationRefSchema,
  image: z.string(),
  episode: z.array(z.string()),
  url: z.string(),
  created: z.string(),
});
