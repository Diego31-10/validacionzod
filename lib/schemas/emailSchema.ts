import { z } from 'zod';
import { errorMessages } from '../constants/errorMessages';

export const emailSchema = z
  .string({ required_error: errorMessages.REQUIRED_EMAIL })
  .trim()
  .min(1, { message: errorMessages.REQUIRED_EMAIL })
  .toLowerCase()
  .email({ message: errorMessages.INVALID_EMAIL });

export type EmailInput = z.infer<typeof emailSchema>;