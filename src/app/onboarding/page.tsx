'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Save, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserProfile } from "@/lib/types";
import { calculateBMI, getBMICategory, calculateAge, validateWeightGoal } from "@/lib/utils";

const STEPS = [
  {
    id: 1,
    title: "Dados Básicos",
    description: "Informações pessoais essenciais"
  },
  {
    id: 2,
    title: "Saúde e Restrições",
    description: "Condições médicas e alergias"
  },
  {
    id: 3,
    title: "Objetivos e Atividade",
    description: "Metas e nível de exercício"
  },
  {
    id: 4,
    title: "Preferências",
    description: "Estilo de vida e preferências culinárias"
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    user_id: 'temp-user-id',
    allergies: [],
    intolerances: [],
    medical_conditions: [],
    equipment: [],
    secondary_goals: []
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [bmiInfo, setBmiInfo] = useState<{ bmi: number; category: string } | null>(null);
  const router = useRouter();

  // Calcular IMC quando altura e peso mudarem
  useEffect(() => {
    if (formData.height_cm && formData.weight_kg) {
      const bmi = calculateBMI(formData.weight_kg, formData.height_cm);
      const category = getBMICategory(bmi);
      setBmiInfo({ bmi: Math.round(bmi * 10) / 10, category });
    }
  }, [formData.height_cm, formData.weight_kg]);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.date_of_birth) newErrors.date_of_birth = 'Data de nascimento é obrigatória';
        if (!formData.sex) newErrors.sex = 'Sexo é obrigatório';
        if (!formData.height_cm || formData.height_cm < 100) newErrors.height_cm = 'Altura deve ser maior que 100cm';
        if (!formData.weight_kg || formData.weight_kg < 30) newErrors.weight_kg = 'Peso deve ser maior que 30kg';
        
        // Validar idade mínima
        if (formData.date_of_birth) {
          const age = calculateAge(formData.date_of_birth);
          if (age < 16) {
            newErrors.date_of_birth = 'Idade mínima é 16 anos';
          }
        }
        break;

      case 2:
        if (!formData.dietary_preferences) newErrors.dietary_preferences = 'Preferências alimentares são obrigatórias';
        break;

      case 3:
        if (!formData.goal_type) newErrors.goal_type = 'Objetivo é obrigatório';
        if (!formData.activity_level) newErrors.activity_level = 'Nível de atividade é obrigatório';
        
        // Validar objetivo de peso
        if (formData.goal_type === 'perder' && formData.goal_weight_kg && formData.weight_kg && formData.goal_timeframe_months) {
          const validation = validateWeightGoal(formData.weight_kg, formData.goal_weight_kg, formData.goal_timeframe_months);
          if (!validation.isValid) {
            newErrors.goal_weight_kg = validation.message || 'Objetivo muito ambicioso';
          }
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem('onboardingDraft', JSON.stringify(formData));
    alert('Rascunho guardado! Podes continuar mais tarde.');
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    try {
      // Simular processamento
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Guardar perfil
      localStorage.setItem('userProfile', JSON.stringify(formData));
      localStorage.removeItem('onboardingDraft');
      
      // Redirecionar para seleção de plano
      router.push('/plan/select');
      
    } catch (error) {
      setErrors({ submit: 'Erro ao guardar perfil. Tente novamente.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Carregar rascunho se existir
  useEffect(() => {
    const draft = localStorage.getItem('onboardingDraft');
    if (draft) {
      setFormData(JSON.parse(draft));
    }
  }, []);

  const progress = (currentStep / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao início
          </Link>
          
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-2xl text-gray-900">NutriPlan</span>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Criar o teu plano personalizado</h1>
          <p className="text-gray-600">Passo {currentStep} de 4 - {STEPS[currentStep - 1].description}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progresso</span>
            <span>{Math.round(progress)}% completo</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl">{STEPS[currentStep - 1].title}</CardTitle>
            <p className="text-gray-600">{STEPS[currentStep - 1].description}</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Step 1: Dados Básicos */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dob">Data de nascimento</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={formData.date_of_birth || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, date_of_birth: e.target.value }))}
                      className={errors.date_of_birth ? 'border-red-500' : ''}
                    />
                    {errors.date_of_birth && <p className="text-sm text-red-500">{errors.date_of_birth}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sex">Sexo</Label>
                    <Select value={formData.sex || ''} onValueChange={(value) => setFormData(prev => ({ ...prev, sex: value as any }))}>
                      <SelectTrigger className={errors.sex ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Selecionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="feminino">Feminino</SelectItem>
                        <SelectItem value="outro">Outro</SelectItem>
                        <SelectItem value="prefiro_nao_dizer">Prefiro não dizer</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.sex && <p className="text-sm text-red-500">{errors.sex}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Altura (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="170"
                      value={formData.height_cm || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, height_cm: parseInt(e.target.value) || 0 }))}
                      className={errors.height_cm ? 'border-red-500' : ''}
                    />
                    {errors.height_cm && <p className="text-sm text-red-500">{errors.height_cm}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Peso atual (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="70"
                      value={formData.weight_kg || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, weight_kg: parseInt(e.target.value) || 0 }))}
                      className={errors.weight_kg ? 'border-red-500' : ''}
                    />
                    {errors.weight_kg && <p className="text-sm text-red-500">{errors.weight_kg}</p>}
                  </div>
                </div>

                {/* IMC Info */}
                {bmiInfo && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <p className="text-sm text-emerald-800">
                      <strong>IMC:</strong> {bmiInfo.bmi} - {bmiInfo.category}
                    </p>
                  </div>
                )}

                {/* Medidas opcionais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="waist">Cintura (cm) - Opcional</Label>
                    <Input
                      id="waist"
                      type="number"
                      placeholder="80"
                      value={formData.waist_cm || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, waist_cm: parseInt(e.target.value) || undefined }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hip">Quadril (cm) - Opcional</Label>
                    <Input
                      id="hip"
                      type="number"
                      placeholder="90"
                      value={formData.hip_cm || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, hip_cm: parseInt(e.target.value) || undefined }))}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Saúde e Restrições */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="dietary_preferences">Preferências alimentares</Label>
                  <Select value={formData.dietary_preferences || ''} onValueChange={(value) => setFormData(prev => ({ ...prev, dietary_preferences: value as any }))}>
                    <SelectTrigger className={errors.dietary_preferences ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Selecionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="omnivoro">Omnívoro</SelectItem>
                      <SelectItem value="vegetariano">Vegetariano</SelectItem>
                      <SelectItem value="vegano">Vegano</SelectItem>
                      <SelectItem value="pescetariano">Pescetariano</SelectItem>
                      <SelectItem value="sem_restricoes">Sem restrições</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.dietary_preferences && <p className="text-sm text-red-500">{errors.dietary_preferences}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Alergias alimentares</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Amendoim', 'Frutos secos', 'Leite', 'Ovos', 'Peixe', 'Marisco', 'Soja', 'Glúten'].map((allergy) => (
                      <div key={allergy} className="flex items-center space-x-2">
                        <Checkbox
                          id={allergy}
                          checked={formData.allergies?.includes(allergy) || false}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({ ...prev, allergies: [...(prev.allergies || []), allergy] }));
                            } else {
                              setFormData(prev => ({ ...prev, allergies: prev.allergies?.filter(a => a !== allergy) || [] }));
                            }
                          }}
                        />
                        <Label htmlFor={allergy} className="text-sm">{allergy}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Intolerâncias</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Lactose', 'Glúten', 'Frutose', 'Histamina'].map((intolerance) => (
                      <div key={intolerance} className="flex items-center space-x-2">
                        <Checkbox
                          id={intolerance}
                          checked={formData.intolerances?.includes(intolerance) || false}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({ ...prev, intolerances: [...(prev.intolerances || []), intolerance] }));
                            } else {
                              setFormData(prev => ({ ...prev, intolerances: prev.intolerances?.filter(i => i !== intolerance) || [] }));
                            }
                          }}
                        />
                        <Label htmlFor={intolerance} className="text-sm">{intolerance}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Condições médicas relevantes</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {['Diabetes', 'Hipertensão', 'Problemas renais', 'Problemas cardíacos', 'Problemas de tiroide'].map((condition) => (
                      <div key={condition} className="flex items-center space-x-2">
                        <Checkbox
                          id={condition}
                          checked={formData.medical_conditions?.includes(condition) || false}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({ ...prev, medical_conditions: [...(prev.medical_conditions || []), condition] }));
                            } else {
                              setFormData(prev => ({ ...prev, medical_conditions: prev.medical_conditions?.filter(c => c !== condition) || [] }));
                            }
                          }}
                        />
                        <Label htmlFor={condition} className="text-sm">{condition}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medications">Medicamentos que influenciam peso/apetite</Label>
                  <Textarea
                    id="medications"
                    placeholder="Lista os medicamentos que tomas (opcional)"
                    value={formData.medications || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, medications: e.target.value }))}
                  />
                </div>

                {/* Aviso médico */}
                {formData.medical_conditions && formData.medical_conditions.length > 0 && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="text-amber-800 font-medium">Aviso importante</p>
                        <p className="text-amber-700 mt-1">
                          Devido às condições médicas indicadas, recomendamos que consultes um profissional de saúde antes de iniciar qualquer plano nutricional.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Objetivos e Atividade */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goal_type">Objetivo principal</Label>
                  <Select value={formData.goal_type || ''} onValueChange={(value) => setFormData(prev => ({ ...prev, goal_type: value as any }))}>
                    <SelectTrigger className={errors.goal_type ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Selecionar objetivo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="perder">Perder peso</SelectItem>
                      <SelectItem value="manter">Manter peso</SelectItem>
                      <SelectItem value="ganhar">Ganhar peso/massa</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.goal_type && <p className="text-sm text-red-500">{errors.goal_type}</p>}
                </div>

                {formData.goal_type === 'perder' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="goal_weight">Peso objetivo (kg)</Label>
                      <Input
                        id="goal_weight"
                        type="number"
                        placeholder="65"
                        value={formData.goal_weight_kg || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, goal_weight_kg: parseInt(e.target.value) || undefined }))}
                        className={errors.goal_weight_kg ? 'border-red-500' : ''}
                      />
                      {errors.goal_weight_kg && <p className="text-sm text-red-500">{errors.goal_weight_kg}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeframe">Prazo (meses)</Label>
                      <Input
                        id="timeframe"
                        type="number"
                        placeholder="3"
                        value={formData.goal_timeframe_months || ''}
                        onChange={(e) => setFormData(prev => ({ ...prev, goal_timeframe_months: parseInt(e.target.value) || undefined }))}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="activity_level">Nível de atividade física</Label>
                  <Select value={formData.activity_level || ''} onValueChange={(value) => setFormData(prev => ({ ...prev, activity_level: value as any }))}>
                    <SelectTrigger className={errors.activity_level ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Selecionar nível" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentario">Sedentário (pouco ou nenhum exercício)</SelectItem>
                      <SelectItem value="leve">Leve (exercício 1-3 dias/semana)</SelectItem>
                      <SelectItem value="moderado">Moderado (exercício 3-5 dias/semana)</SelectItem>
                      <SelectItem value="intenso">Intenso (exercício 6-7 dias/semana)</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.activity_level && <p className="text-sm text-red-500">{errors.activity_level}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Objetivos secundários (opcional)</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {['Melhorar sono', 'Aumentar energia', 'Reduzir stress', 'Melhorar digestão', 'Aumentar massa muscular'].map((goal) => (
                      <div key={goal} className="flex items-center space-x-2">
                        <Checkbox
                          id={goal}
                          checked={formData.secondary_goals?.includes(goal) || false}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({ ...prev, secondary_goals: [...(prev.secondary_goals || []), goal] }));
                            } else {
                              setFormData(prev => ({ ...prev, secondary_goals: prev.secondary_goals?.filter(g => g !== goal) || [] }));
                            }
                          }}
                        />
                        <Label htmlFor={goal} className="text-sm">{goal}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Preferências */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cooking_time">Tempo disponível para cozinhar (minutos/dia)</Label>
                    <Input
                      id="cooking_time"
                      type="number"
                      placeholder="30"
                      value={formData.cooking_time_minutes || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, cooking_time_minutes: parseInt(e.target.value) || undefined }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Orçamento alimentar semanal (€)</Label>
                    <Input
                      id="budget"
                      type="number"
                      placeholder="50"
                      value={formData.weekly_budget || ''}
                      onChange={(e) => setFormData(prev => ({ ...prev, weekly_budget: parseInt(e.target.value) || undefined }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Equipamento disponível</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Forno', 'Fogão', 'Micro-ondas', 'Grelhador', 'Fritadeira de ar', 'Liquidificador'].map((equipment) => (
                      <div key={equipment} className="flex items-center space-x-2">
                        <Checkbox
                          id={equipment}
                          checked={formData.equipment?.includes(equipment) || false}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setFormData(prev => ({ ...prev, equipment: [...(prev.equipment || []), equipment] }));
                            } else {
                              setFormData(prev => ({ ...prev, equipment: prev.equipment?.filter(e => e !== equipment) || [] }));
                            }
                          }}
                        />
                        <Label htmlFor={equipment} className="text-sm">{equipment}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="diet_history">Histórico de dietas (opcional)</Label>
                  <Textarea
                    id="diet_history"
                    placeholder="Conta-nos sobre dietas que já experimentaste - o que funcionou e o que não funcionou"
                    value={formData.diet_history || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, diet_history: e.target.value }))}
                  />
                </div>

                {/* Horários de refeição */}
                <div className="space-y-2">
                  <Label>Horários habituais de refeição (opcional)</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="breakfast_time" className="text-sm">Pequeno-almoço</Label>
                      <Input
                        id="breakfast_time"
                        type="time"
                        value={formData.meal_times?.breakfast || ''}
                        onChange={(e) => setFormData(prev => ({ 
                          ...prev, 
                          meal_times: { ...prev.meal_times, breakfast: e.target.value } as any
                        }))}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="lunch_time" className="text-sm">Almoço</Label>
                      <Input
                        id="lunch_time"
                        type="time"
                        value={formData.meal_times?.lunch || ''}
                        onChange={(e) => setFormData(prev => ({ 
                          ...prev, 
                          meal_times: { ...prev.meal_times, lunch: e.target.value } as any
                        }))}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="dinner_time" className="text-sm">Jantar</Label>
                      <Input
                        id="dinner_time"
                        type="time"
                        value={formData.meal_times?.dinner || ''}
                        onChange={(e) => setFormData(prev => ({ 
                          ...prev, 
                          meal_times: { ...prev.meal_times, dinner: e.target.value } as any
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {errors.submit && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6">
              <div className="flex space-x-2">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Anterior
                  </Button>
                )}
                
                <Button variant="outline" onClick={handleSaveDraft}>
                  <Save className="h-4 w-4 mr-2" />
                  Guardar rascunho
                </Button>
              </div>

              <Button
                onClick={handleNext}
                disabled={isLoading}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
              >
                {isLoading ? 'A processar...' : currentStep === 4 ? 'Finalizar' : 'Próximo'}
                {!isLoading && currentStep < 4 && <ArrowRight className="h-4 w-4 ml-2" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Steps Indicator */}
        <div className="mt-8 flex justify-center">
          <div className="flex space-x-2">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`w-3 h-3 rounded-full ${
                  step.id <= currentStep ? 'bg-emerald-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}