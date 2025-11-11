import { z } from 'zod';
import { errorMessages } from '../constants/errorMessages';

export const passwordSchema = z
  .string({ required_error: errorMessages.REQUIRED_PASSWORD })
  .trim()
  .min(10, { message: errorMessages.PASSWORD_TOO_SHORT })
  .max(10, { message: "La cédula debe tener exactamente 10 dígitos" })
  .refine(
    (val) => /^\d+$/.test(val),
    { message: "La cédula solo puede contener números" }
  )
  .refine(
    (val) => {
      const tercerDigito = parseInt(val.charAt(2));
      return [0, 6, 9].includes(tercerDigito);
    },
    { message: "El tercer dígito de la cédula debe ser 0, 6 o 9" }
  );

export type PasswordInput = z.infer<typeof passwordSchema>;