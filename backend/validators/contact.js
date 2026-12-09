import { z } from 'zod'

// What a valid contact form looks like. Anything else is rejected with a clear message per field.
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Name is too long.'),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.').max(254, 'Email is too long.'),
  phone: z.string().trim().max(30, 'Phone number is too long.').regex(/^[+()\d\s.-]*$/, 'Use only digits, spaces and + ( ) . -').optional(),
  subject: z.string().trim().min(3, 'Please add a short subject.').max(150, 'Subject is too long.'),
  message: z.string().trim().min(10, 'Please write at least 10 characters.').max(3000, 'Message is too long (3000 characters maximum).'),
  website: z.string().max(200).optional(), // honeypot: hidden from people, bots fill it in
})
