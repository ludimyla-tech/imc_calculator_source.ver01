/**
 * Utilitários para cálculo e classificação de IMC
 * Seguindo a fórmula padrão: IMC = peso (kg) / altura (m)²
 */

export interface IMCResult {
  imc: number;
  classification: string;
  category: IMCCategory;
  healthRisk: string;
}

export type IMCCategory =
  | "underweight"
  | "normal"
  | "overweight"
  | "obesity_i"
  | "obesity_ii"
  | "obesity_iii";

/**
 * Calcula o IMC a partir do peso e altura
 * @param weight - Peso em quilogramas
 * @param height - Altura em metros
 * @returns Objeto com IMC calculado e classificação
 */
export function calculateIMC(weight: number, height: number): IMCResult {
  // Validação básica
  if (weight <= 0 || height <= 0) {
    throw new Error("Peso e altura devem ser maiores que zero");
  }

  if (weight > 500) {
    throw new Error("Peso inválido. Valor máximo permitido: 500 kg");
  }

  if (height > 3) {
    throw new Error("Altura inválida. Use o formato em metros (ex: 1.75)");
  }

  // Fórmula do IMC
  const imc = weight / (height * height);
  const roundedIMC = Math.round(imc * 10) / 10;

  // Classificação
  const classification = classifyIMC(imc);
  const healthRisk = getHealthRisk(classification.category);

  return {
    imc: roundedIMC,
    classification: classification.label,
    category: classification.category,
    healthRisk,
  };
}

/**
 * Classifica o IMC conforme tabela padrão da OMS
 * @param imc - Valor do IMC
 * @returns Objeto com classificação e categoria
 */
function classifyIMC(imc: number): {
  label: string;
  category: IMCCategory;
} {
  if (imc < 18.5) {
    return {
      label: "Abaixo do peso",
      category: "underweight",
    };
  } else if (imc >= 18.5 && imc < 25) {
    return {
      label: "Peso normal",
      category: "normal",
    };
  } else if (imc >= 25 && imc < 30) {
    return {
      label: "Sobrepeso",
      category: "overweight",
    };
  } else if (imc >= 30 && imc < 35) {
    return {
      label: "Obesidade grau I",
      category: "obesity_i",
    };
  } else if (imc >= 35 && imc < 40) {
    return {
      label: "Obesidade grau II",
      category: "obesity_ii",
    };
  } else {
    return {
      label: "Obesidade grau III",
      category: "obesity_iii",
    };
  }
}

/**
 * Retorna o risco à saúde baseado na categoria de IMC
 * @param category - Categoria de IMC
 * @returns Descrição do risco à saúde
 */
function getHealthRisk(category: IMCCategory): string {
  switch (category) {
    case "underweight":
      return "Risco de desnutrição e deficiências nutricionais";
    case "normal":
      return "Peso saudável - baixo risco de doenças relacionadas ao peso";
    case "overweight":
      return "Risco aumentado de doenças cardiovasculares e diabetes";
    case "obesity_i":
      return "Risco significativo de doenças crônicas";
    case "obesity_ii":
      return "Risco muito elevado de complicações de saúde";
    case "obesity_iii":
      return "Risco crítico - recomenda-se acompanhamento médico urgente";
    default:
      return "Consulte um profissional de saúde";
  }
}

/**
 * Retorna a cor associada à categoria de IMC
 * @param category - Categoria de IMC
 * @returns Classe Tailwind CSS para a cor
 */
export function getCategoryColor(category: IMCCategory): string {
  switch (category) {
    case "underweight":
      return "text-blue-600";
    case "normal":
      return "text-green-600";
    case "overweight":
      return "text-yellow-600";
    case "obesity_i":
      return "text-orange-600";
    case "obesity_ii":
      return "text-red-600";
    case "obesity_iii":
      return "text-red-800";
    default:
      return "text-gray-600";
  }
}

/**
 * Retorna a cor de fundo associada à categoria de IMC
 * @param category - Categoria de IMC
 * @returns Classe Tailwind CSS para a cor de fundo
 */
export function getCategoryBgColor(category: IMCCategory): string {
  switch (category) {
    case "underweight":
      return "bg-blue-50";
    case "normal":
      return "bg-green-50";
    case "overweight":
      return "bg-yellow-50";
    case "obesity_i":
      return "bg-orange-50";
    case "obesity_ii":
      return "bg-red-50";
    case "obesity_iii":
      return "bg-red-100";
    default:
      return "bg-gray-50";
  }
}
