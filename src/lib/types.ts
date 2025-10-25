// Tipos para a plataforma de planos de dieta

export interface User {
  id: string;
  name: string;
  email: string;
  created_at: string;
  consent_version: string;
}

export interface UserProfile {
  user_id: string;
  date_of_birth: string;
  sex: 'masculino' | 'feminino' | 'outro' | 'prefiro_nao_dizer';
  height_cm: number;
  weight_kg: number;
  activity_level: 'sedentario' | 'leve' | 'moderado' | 'intenso';
  goal_type: 'perder' | 'manter' | 'ganhar';
  goal_weight_kg?: number;
  goal_timeframe_months?: number;
  allergies: string[];
  intolerances: string[];
  dietary_preferences: 'omnivoro' | 'vegetariano' | 'vegano' | 'pescetariano' | 'sem_restricoes';
  medical_conditions: string[];
  medications: string;
  
  // Campos opcionais
  waist_cm?: number;
  hip_cm?: number;
  body_fat_percentage?: number;
  meal_times?: {
    breakfast: string;
    lunch: string;
    dinner: string;
  };
  cooking_time_minutes?: number;
  weekly_budget?: number;
  equipment: string[];
  secondary_goals: string[];
  diet_history: string;
}

export interface NutritionPlan {
  id: string;
  user_id: string;
  plan_type: 'gratuito' | 'mensal' | 'premium';
  generated_at: string;
  calories_target: number;
  macros: {
    protein_g: number;
    carbs_g: number;
    fat_g: number;
  };
  meal_plan: WeeklyMealPlan[];
  shopping_list: string[];
  tips: string[];
  pdf_url?: string;
}

export interface WeeklyMealPlan {
  week: number;
  days: DailyMealPlan[];
}

export interface DailyMealPlan {
  day: string;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    snack: Meal;
    dinner: Meal;
  };
}

export interface Meal {
  name: string;
  ingredients: string[];
  preparation_time: number;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  instructions: string[];
}

export interface Payment {
  id: string;
  user_id: string;
  stripe_payment_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  plan_type: 'mensal' | 'premium';
  created_at: string;
}

export interface OnboardingStep {
  step: number;
  title: string;
  description: string;
  fields: string[];
}

export interface PlanGenerationRequest {
  profile: UserProfile;
  plan_type: 'gratuito' | 'mensal' | 'premium';
}

export interface PlanGenerationResponse {
  success: boolean;
  plan: NutritionPlan;
  message?: string;
}