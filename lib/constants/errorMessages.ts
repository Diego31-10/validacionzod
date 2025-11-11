export const errorMessages = {
    // Nombre
    INVALID_NAME: "Ingrese nombre válido",
    REQUIRED_NAME: "Ingrese nombre válido",
    NAME_TOO_SHORT: "El nombre debe tener al menos 2 caracteres",
    NAME_ONLY_LETTERS: "El nombre solo puede contener letras",
    NAME_NOT_CAPITALIZED: "La primera letra debe ser mayúscula",
    
    // Email
    INVALID_EMAIL: "Email inválido",
    REQUIRED_EMAIL: "Rellene el email",
    
    // Password/Cédula
    INVALID_PASSWORD: "Cédula inválida según algoritmo de verificación",
    REQUIRED_PASSWORD: "Rellene la cédula",
    PASSWORD_TOO_SHORT: "La cédula debe tener exactamente 10 dígitos",
    PASSWORD_THIRD_DIGIT: "El tercer dígito debe ser 0, 6 o 9",
  } as const;