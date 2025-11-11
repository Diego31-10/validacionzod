import { z } from 'zod';
import { errorMessages } from '../constants/errorMessages';

// Función para validar solo letras (incluyendo acentos y ñ)
const onlyLetters = (str: string): boolean => {
  return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(str);
};

// Función para validar que la primera letra sea mayúscula
const startsWithUpperCase = (str: string): boolean => {
  if (!str || str.length === 0) return false;
  const firstLetter = str.charAt(0);
  return firstLetter === firstLetter.toUpperCase() && /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(firstLetter);
};

export const nameSchema = z
  .string({ required_error: errorMessages.REQUIRED_NAME })
  .trim()
  .min(2, { message: errorMessages.NAME_TOO_SHORT })
  .refine(onlyLetters, {
    message: errorMessages.NAME_ONLY_LETTERS,
  })
  .refine(startsWithUpperCase, {
    message: errorMessages.NAME_NOT_CAPITALIZED,
  });

export type NameInput = z.infer<typeof nameSchema>;