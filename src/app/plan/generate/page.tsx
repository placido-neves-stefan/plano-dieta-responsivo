'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Download, FileText, Calendar, Users, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AIPlaneGenerator } from "@/lib/ai-plan-generator";
import { NutritionPlan, UserProfile } from "@/lib/types";

export default function PlanGeneratePage() {
  const [isGenerating, setIsGenerating] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [plan, setPlan] = useState<NutritionPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const planType = searchParams.get('type') || 'gratuito';

  const generationSteps = [
    { step: 'Analisando o teu perfil...', progress: 20 },
    { step: 'Calculando necessidades nutricionais...', progress: 40 },
    { step: 'Selecionando receitas personalizadas...', progress: 60 },
    { step: 'Criando lista de compras...', progress: 80 },
    { step: 'Finalizando o teu plano...', progress: 100 }
  ];

  useEffect(() => {
    // Verificar se utilizador tem perfil
    const profile = localStorage.getItem('userProfile');
    if (!profile) {
      router.push('/onboarding');
      return;
    }
    
    const parsedProfile = JSON.parse(profile);
    setUserProfile(parsedProfile);
    
    // Simular processo de geração
    generatePlan(parsedProfile);
  }, [router, planType]);

  const generatePlan = async (profile: UserProfile) => {
    try {
      let stepIndex = 0;
      
      // Simular progresso
      const progressInterval = setInterval(() => {
        if (stepIndex < generationSteps.length) {
          setCurrentStep(generationSteps[stepIndex].step);
          setProgress(generationSteps[stepIndex].progress);
          stepIndex++;
        } else {
          clearInterval(progressInterval);
        }
      }, 800);

      // Gerar plano usando a API mock
      const response = await AIPlaneGenerator.generatePlan({
        profile,
        plan_type: planType as any
      });

      if (response.success) {
        setPlan(response.plan);
        
        // Guardar plano no localStorage
        const existingPlans = JSON.parse(localStorage.getItem('userPlans') || '[]');
        existingPlans.push(response.plan);
        localStorage.setItem('userPlans', JSON.stringify(existingPlans));
        
        // Simular envio de email
        setTimeout(() => {
          alert('📧 Plano enviado para o teu email!');
        }, 2000);
        
      } else {
        setError('Erro ao gerar plano. Tenta novamente.');
      }
    } catch (err) {
      setError('Erro inesperado. Tenta novamente.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    // Simular download de PDF
    alert('📄 Download do PDF iniciado! (Funcionalidade será implementada)');
  };

  const handleRequestConsultation = () => {
    router.push('/consultation/request');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Erro na Geração</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="space-y-3">
              <Button 
                onClick={() => window.location.reload()} 
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
              >
                Tentar Novamente
              </Button>
              <Link href="/plan/select">
                <Button variant="outline" className="w-full">
                  Voltar à Seleção de Planos
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
        <Card className="max-w-lg w-full">
          <CardContent className="p-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">A criar o teu plano...</h2>
              <p className="text-gray-600">Isto pode demorar alguns minutos</p>
            </div>
            
            <div className="space-y-4">
              <Progress value={progress} className="h-3" />
              <p className="text-sm text-gray-600 font-medium">{currentStep}</p>
              <p className="text-xs text-gray-500">{progress}% completo</p>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 <strong>Dica:</strong> Enquanto esperas, prepara-te para descobrir receitas deliciosas e saudáveis!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-600">A carregar plano...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/plan/select" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar aos planos
          </Link>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-2xl text-gray-900">NutriPlan</span>
          </div>
          
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="h-5 w-5" />
            <span className="font-semibold">Plano criado com sucesso!</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            O teu plano está pronto
          </h1>
          <p className="text-xl text-gray-600">
            Plano {plan.plan_type} personalizado para os teus objetivos
          </p>
        </div>

        {/* Plan Summary */}
        <Card className="mb-8 shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-lg">
            <CardTitle className="text-2xl text-center">Resumo do Teu Plano</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">{plan.calories_target}</div>
                <p className="text-gray-600">Calorias/dia</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">{plan.macros.protein_g}g</div>
                <p className="text-gray-600">Proteína/dia</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">{plan.meal_plan.length}</div>
                <p className="text-gray-600">{plan.meal_plan.length === 1 ? 'Semana' : 'Semanas'}</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Macronutrientes diários:</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Proteína:</span>
                  <span className="font-semibold ml-2">{plan.macros.protein_g}g</span>
                </div>
                <div>
                  <span className="text-gray-600">Carboidratos:</span>
                  <span className="font-semibold ml-2">{plan.macros.carbs_g}g</span>
                </div>
                <div>
                  <span className="text-gray-600">Gorduras:</span>
                  <span className="font-semibold ml-2">{plan.macros.fat_g}g</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Button 
            onClick={handleDownloadPDF}
            size="lg" 
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 h-16"
          >
            <Download className="h-5 w-5 mr-2" />
            Descarregar PDF Completo
          </Button>
          
          <Button 
            onClick={handleRequestConsultation}
            variant="outline" 
            size="lg"
            className="h-16 border-emerald-200 hover:bg-emerald-50"
          >
            <Users className="h-5 w-5 mr-2" />
            Solicitar Consulta Nutricional
          </Button>
        </div>

        {/* Plan Details */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Meal Plan Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Plano de Refeições
              </CardTitle>
            </CardHeader>
            <CardContent>
              {plan.meal_plan[0] && (
                <div className="space-y-4">
                  <h4 className="font-semibold">Semana 1 - Exemplo:</h4>
                  {plan.meal_plan[0].days.slice(0, 2).map((day, index) => (
                    <div key={index} className="border-l-4 border-emerald-500 pl-4">
                      <h5 className="font-medium text-emerald-700">{day.day}</h5>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p><strong>Pequeno-almoço:</strong> {day.meals.breakfast.name}</p>
                        <p><strong>Almoço:</strong> {day.meals.lunch.name}</p>
                        <p><strong>Jantar:</strong> {day.meals.dinner.name}</p>
                      </div>
                    </div>
                  ))}
                  <p className="text-sm text-gray-500 italic">
                    Ver plano completo no PDF...
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Shopping List Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Lista de Compras
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {plan.shopping_list.slice(0, 8).map((item, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-emerald-500 mr-2" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
                {plan.shopping_list.length > 8 && (
                  <p className="text-sm text-gray-500 italic">
                    +{plan.shopping_list.length - 8} itens adicionais no PDF...
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Dicas Personalizadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {plan.tips.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-700">{tip}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Próximos Passos</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-4xl mb-2">📧</div>
                <h4 className="font-semibold mb-2">1. Verifica o Email</h4>
                <p className="text-emerald-100 text-sm">
                  Enviámos o plano completo para o teu email
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">🛒</div>
                <h4 className="font-semibold mb-2">2. Faz as Compras</h4>
                <p className="text-emerald-100 text-sm">
                  Usa a lista de compras personalizada
                </p>
              </div>
              <div>
                <div className="text-4xl mb-2">🍽️</div>
                <h4 className="font-semibold mb-2">3. Começa Hoje</h4>
                <p className="text-emerald-100 text-sm">
                  Segue o plano e acompanha o progresso
                </p>
              </div>
            </div>
            
            <div className="mt-8">
              <Link href="/dashboard">
                <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100">
                  Ir para o Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Medical Disclaimer */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>⚠️ Aviso Médico:</strong> Este plano é baseado nas informações fornecidas e destina-se apenas a fins informativos. 
            Se tens condições médicas específicas, consulta um profissional de saúde antes de iniciar qualquer programa nutricional.
          </p>
        </div>
      </div>
    </div>
  );
}