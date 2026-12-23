import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter at least 2 characters for your name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .max(120, 'Subject must be 120 characters or fewer.')
    .optional()
    .default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Message should be at least 10 characters.')
    .max(2500, 'Message must be 2,500 characters or fewer.'),
  website: z.string().max(0).optional().default(''),
});

export type ContactInput = z.infer<typeof contactSchema>;
