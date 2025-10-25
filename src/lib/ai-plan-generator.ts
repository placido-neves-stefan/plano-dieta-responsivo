import { UserProfile, PlanGenerationRequest, PlanGenerationResponse, NutritionPlan } from './types';
import { calculateAge, calculateBMR, calculateTotalCalories, calculateMacros, generateId } from './utils';

// Mock API para geração de planos nutricionais
export class AIPlaneGenerator {
  static async generatePlan(request: PlanGenerationRequest): Promise<PlanGenerationResponse> {
    // Simular delay da API
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const { profile, plan_type } = request;
    const age = calculateAge(profile.date_of_birth);
    const bmr = calculateBMR(profile.weight_kg, profile.height_cm, age, profile.sex);
    
    let activityMultiplier = 1.2;
    switch (profile.activity_level) {
      case 'leve': activityMultiplier = 1.375; break;
      case 'moderado': activityMultiplier = 1.55; break;
      case 'intenso': activityMultiplier = 1.725; break;
    }
    
    let caloriesTarget = bmr * activityMultiplier;
    
    // Ajustar calorias baseado no objetivo
    if (profile.goal_type === 'perder') {
      caloriesTarget -= 500; // Déficit de 500 calorias
    } else if (profile.goal_type === 'ganhar') {
      caloriesTarget += 300; // Superávit de 300 calorias
    }
    
    caloriesTarget = Math.round(caloriesTarget);
    const macros = calculateMacros(caloriesTarget, profile.goal_type);
    
    // Gerar plano baseado no tipo
    const plan: NutritionPlan = {
      id: generateId(),
      user_id: profile.user_id,
      plan_type,
      generated_at: new Date().toISOString(),
      calories_target: caloriesTarget,
      macros,
      meal_plan: generateMealPlan(profile, plan_type),
      shopping_list: generateShoppingList(profile, plan_type),
      tips: generateTips(profile, plan_type)
    };
    
    return {
      success: true,
      plan
    };
  }
}

function generateMealPlan(profile: UserProfile, planType: string) {
  const weeks = planType === 'gratuito' ? 1 : 4;
  const mealPlan = [];
  
  for (let week = 1; week <= weeks; week++) {
    const days = [];
    const dayNames = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    
    for (const day of dayNames) {
      days.push({
        day,
        meals: {
          breakfast: generateMeal('pequeno-almoço', profile, planType),
          lunch: generateMeal('almoço', profile, planType),
          snack: generateMeal('lanche', profile, planType),
          dinner: generateMeal('jantar', profile, planType)
        }
      });
    }
    
    mealPlan.push({ week, days });
  }
  
  return mealPlan;
}

function generateMeal(mealType: string, profile: UserProfile, planType: string) {
  const meals = {
    'pequeno-almoço': [
      {
        name: 'Aveia com Frutos Vermelhos',
        ingredients: ['50g aveia', '200ml leite magro', '100g frutos vermelhos', '1 colher mel'],
        preparation_time: 10,
        calories: 320,
        macros: { protein: 15, carbs: 45, fat: 8 },
        instructions: ['Cozer a aveia com leite', 'Adicionar frutos vermelhos', 'Adoçar com mel']
      },
      {
        name: 'Torrada Integral com Abacate',
        ingredients: ['2 fatias pão integral', '1/2 abacate', '1 ovo', 'sal e pimenta'],
        preparation_time: 15,
        calories: 380,
        macros: { protein: 18, carbs: 35, fat: 22 },
        instructions: ['Torrar o pão', 'Esmagar o abacate', 'Cozer ovo escalfado', 'Montar a torrada']
      }
    ],
    'almoço': [
      {
        name: 'Salmão Grelhado com Legumes',
        ingredients: ['150g salmão', '200g brócolos', '100g batata doce', 'azeite', 'limão'],
        preparation_time: 25,
        calories: 450,
        macros: { protein: 35, carbs: 25, fat: 20 },
        instructions: ['Grelhar o salmão', 'Cozer os brócolos no vapor', 'Assar a batata doce', 'Temperar com limão']
      },
      {
        name: 'Peito de Frango com Quinoa',
        ingredients: ['120g peito frango', '80g quinoa', '150g legumes variados', 'ervas aromáticas'],
        preparation_time: 30,
        calories: 420,
        macros: { protein: 40, carbs: 35, fat: 12 },
        instructions: ['Grelhar o frango', 'Cozer a quinoa', 'Saltear os legumes', 'Temperar com ervas']
      }
    ],
    'lanche': [
      {
        name: 'Iogurte Grego com Nozes',
        ingredients: ['150g iogurte grego', '20g nozes', '1 colher mel'],
        preparation_time: 5,
        calories: 220,
        macros: { protein: 15, carbs: 12, fat: 14 },
        instructions: ['Misturar iogurte com mel', 'Adicionar nozes picadas']
      }
    ],
    'jantar': [
      {
        name: 'Sopa de Legumes com Peixe',
        ingredients: ['100g pescada', '200g legumes variados', 'caldo de legumes', 'azeite'],
        preparation_time: 20,
        calories: 280,
        macros: { protein: 25, carbs: 15, fat: 12 },
        instructions: ['Fazer sopa de legumes', 'Adicionar peixe', 'Temperar com azeite']
      }
    ]
  };
  
  const mealOptions = meals[mealType as keyof typeof meals] || meals['almoço'];
  return mealOptions[Math.floor(Math.random() * mealOptions.length)];
}

function generateShoppingList(profile: UserProfile, planType: string): string[] {
  const basicList = [
    'Aveia',
    'Leite magro',
    'Frutos vermelhos',
    'Pão integral',
    'Ovos',
    'Abacate',
    'Salmão',
    'Peito de frango',
    'Brócolos',
    'Batata doce',
    'Quinoa',
    'Legumes variados',
    'Iogurte grego',
    'Nozes',
    'Mel',
    'Azeite',
    'Limão',
    'Ervas aromáticas'
  ];
  
  if (planType !== 'gratuito') {
    basicList.push(
      'Pescada',
      'Espinafres',
      'Tomate cherry',
      'Pepino',
      'Cenoura',
      'Alface',
      'Queijo fresco',
      'Amêndoas',
      'Sementes de chia'
    );
  }
  
  return basicList;
}

function generateTips(profile: UserProfile, planType: string): string[] {
  const basicTips = [
    'Bebe pelo menos 2 litros de água por dia',
    'Faz 5-6 refeições pequenas em vez de 3 grandes',
    'Mastiga bem os alimentos',
    'Evita comer 3 horas antes de dormir',
    'Inclui proteína em todas as refeições'
  ];
  
  if (planType !== 'gratuito') {
    basicTips.push(
      'Pratica exercício físico 3-4 vezes por semana',
      'Dorme 7-8 horas por noite',
      'Gere o stress com técnicas de relaxamento',
      'Faz um diário alimentar',
      'Consulta um nutricionista se tiveres dúvidas'
    );
  }
  
  return basicTips;
}