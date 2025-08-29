import { z } from 'zod';

export const partySchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().optional(),
  email: z.string().email()
});

export const dossierCreateSchema = z.object({
  title: z.string().min(1),
  address: z.string().min(1),
  vendeurs: z.array(partySchema),
  acquereurs: z.array(partySchema)
});

export const uploadUrlSchema = z.object({
  dossierId: z.string().uuid(),
  kind: z.string(),
  filename: z.string()
});

export const requestSchema = z.object({
  dossierId: z.string().uuid(),
  targetEmail: z.string().email(),
  kind: z.string(),
  message: z.string().optional(),
  dueDate: z.string().optional()
});
