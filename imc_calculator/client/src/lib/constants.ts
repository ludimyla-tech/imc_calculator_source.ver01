/**
 * Constantes da aplicação de cálculo de IMC
 */

export const IMC_RANGES = {
  UNDERWEIGHT: {
    min: 0,
    max: 18.5,
    label: "Abaixo do peso",
    category: "underweight" as const,
  },
  NORMAL: {
    min: 18.5,
    max: 25,
    label: "Peso normal",
    category: "normal" as const,
  },
  OVERWEIGHT: {
    min: 25,
    max: 30,
    label: "Sobrepeso",
    category: "overweight" as const,
  },
  OBESITY_I: {
    min: 30,
    max: 35,
    label: "Obesidade grau I",
    category: "obesity_i" as const,
  },
  OBESITY_II: {
    min: 35,
    max: 40,
    label: "Obesidade grau II",
    category: "obesity_ii" as const,
  },
  OBESITY_III: {
    min: 40,
    max: Infinity,
    label: "Obesidade grau III",
    category: "obesity_iii" as const,
  },
};

export const VALIDATION_MESSAGES = {
  EMPTY_FIELDS: "Por favor, preencha todos os campos",
  INVALID_WEIGHT: "Peso inválido. Valor máximo permitido: 500 kg",
  INVALID_HEIGHT: "Altura inválida. Use o formato em metros (ex: 1.75)",
  ZERO_OR_NEGATIVE: "Peso e altura devem ser maiores que zero",
};

export const SUCCESS_MESSAGES = {
  CALCULATION_SUCCESS: (imc: number) => `IMC calculado: ${imc}`,
  FORM_CLEARED: "Formulário limpo",
};

export const HEALTH_RISKS = {
  underweight: "Risco de desnutrição e deficiências nutricionais",
  normal: "Peso saudável - baixo risco de doenças relacionadas ao peso",
  overweight: "Risco aumentado de doenças cardiovasculares e diabetes",
  obesity_i: "Risco significativo de doenças crônicas",
  obesity_ii: "Risco muito elevado de complicações de saúde",
  obesity_iii: "Risco crítico - recomenda-se acompanhamento médico urgente",
};

export const INPUT_CONSTRAINTS = {
  WEIGHT_MIN: 0,
  WEIGHT_MAX: 500,
  WEIGHT_STEP: 0.1,
  HEIGHT_MIN: 0,
  HEIGHT_MAX: 3,
  HEIGHT_STEP: 0.01,
};

export const ANIMATION_DELAYS = {
  CALCULATION: 500, // ms
};
