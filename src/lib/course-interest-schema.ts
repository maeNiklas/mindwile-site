import { z } from 'zod';

export const courseInterestSchema = z.object({
  email: z.string().trim().email('Ange en giltig e-postadress.').max(254),
});