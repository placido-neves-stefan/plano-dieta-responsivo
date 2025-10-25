import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Calcular IMC
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// Categorizar IMC
export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Baixo peso';
  if (bmi < 25) return 'Peso normal';
  if (bmi < 30) return 'Sobrepeso';
  return 'Obesidade';
}

// Calcular idade
export function calculateAge(dateOfBirth: string): number {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

// Validar objetivo de perda de peso
export function validateWeightGoal(currentWeight: number, goalWeight: number, timeframeMonths: number): {
  isValid: boolean;
  message?: string;
  recommendedGoal?: number;
} {
  const weightLoss = currentWeight - goalWeight;
  const weeklyLoss = weightLoss / (timeframeMonths * 4);
  
  if (weeklyLoss > 1) {
    const recommendedGoal = currentWeight - (timeframeMonths * 4 * 0.75); // 0.75kg por semana máximo
    return {
      isValid: false,
      message: 'Objetivo muito ambicioso. Recomendamos perda máxima de 0.5-1kg por semana.',
      recommendedGoal: Math.round(recommendedGoal * 10) / 10
    };
  }
  
  return { isValid: true };
}

// Formatar data para português
export function formatDatePT(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}

// Validar email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Gerar ID único
export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Calcular calorias base (TMB - Taxa Metabólica Basal)
export function calculateBMR(weight: number, height: number, age: number, sex: string): number {
  if (sex === 'masculino') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
  } else {
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  }
}

// Calcular calorias totais com atividade física
export function calculateTotalCalories(bmr: number, activityLevel: string): number {
  const multipliers = {
    sedentario: 1.2,
    leve: 1.375,
    moderado: 1.55,
    intenso: 1.725
  };
  
  return bmr * (multipliers[activityLevel as keyof typeof multipliers] || 1.2);
}

// Calcular macronutrientes
export function calculateMacros(calories: number, goal: string) {
  let proteinPercent = 0.25;
  let carbPercent = 0.45;
  let fatPercent = 0.30;
  
  if (goal === 'perder') {
    proteinPercent = 0.30;
    carbPercent = 0.35;
    fatPercent = 0.35;
  } else if (goal === 'ganhar') {
    proteinPercent = 0.25;
    carbPercent = 0.50;
    fatPercent = 0.25;
  }
  
  return {
    protein_g: Math.round((calories * proteinPercent) / 4),
    carbs_g: Math.round((calories * carbPercent) / 4),
    fat_g: Math.round((calories * fatPercent) / 9)
  };
}