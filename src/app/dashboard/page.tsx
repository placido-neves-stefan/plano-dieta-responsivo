'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  Calendar, 
  TrendingDown, 
  FileText, 
  Settings, 
  Download,
  Plus,
  BarChart3,
  Clock,
  Target
} from "lucide-react";
import Link from "next/link";
import { NutritionPlan } from "@/lib/types";

export default function DashboardPage() {
  const [userPlans, setUserPlans] = useState<NutritionPlan[]>([]);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [currentWeight, setCurrentWeight] = useState<number>(0);
  const [weightProgress, setWeightProgress] = useState<number>(0);

  useEffect(() => {
    // Carregar dados do utilizador
    const profile = localStorage.getItem('userProfile');
    const plans = localStorage.getItem('userPlans');
    
    if (profile) {
      const parsedProfile = JSON.parse(profile);
      setUserProfile(parsedProfile);
      setCurrentWeight(parsedProfile.weight_kg);
      
      // Calcular progresso de peso (simulado)
      if (parsedProfile.goal_type === 'perder' && parsedProfile.goal_weight_kg) {
        const totalLoss = parsedProfile.weight_kg - parsedProfile.goal_weight_kg;
        const currentLoss = parsedProfile.weight_kg - currentWeight;
        const progress = (currentLoss / totalLoss) * 100;
        setWeightProgress(Math.min(Math.max(progress, 0), 100));
      }
    }
    
    if (plans) {
      setUserPlans(JSON.parse(plans));
    }
  }, [currentWeight]);

  const handleWeightUpdate = () => {
    const newWeight = prompt('Qual é o teu peso atual (kg)?', currentWeight.toString());
    if (newWeight && !isNaN(Number(newWeight))) {
      setCurrentWeight(Number(newWeight));
      // Aqui normalmente salvaria no backend
      alert('Peso atualizado com sucesso!');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const getGoalText = (goalType: string) => {
    switch (goalType) {
      case 'perder': return 'Perder peso';
      case 'manter': return 'Manter peso';
      case 'ganhar': return 'Ganhar peso';
      default: return 'Objetivo definido';
    }
  };

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Não tens perfil criado.</p>
          <Link href="/onboarding">
            <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
              Criar Perfil
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <span className="font-bold text-xl text-gray-900">NutriPlan</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/plan/select">
              <Button variant="outline" className="border-emerald-200 hover:bg-emerald-50">
                <Plus className="h-4 w-4 mr-2" />
                Novo Plano
              </Button>
            </Link>
            <Link href="/settings">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {getGreeting()}, {userProfile.name || 'Utilizador'}! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Acompanha o teu progresso e gere os teus planos nutricionais
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Peso Atual</p>
                  <p className="text-2xl font-bold text-gray-900">{currentWeight}kg</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <TrendingDown className="h-6 w-6 text-emerald-600" />
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleWeightUpdate}
                className="mt-2 text-emerald-600 hover:text-emerald-700 p-0 h-auto"
              >
                Atualizar peso
              </Button>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Objetivo</p>
                  <p className="text-lg font-semibold text-gray-900">{getGoalText(userProfile.goal_type)}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Target className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              {userProfile.goal_weight_kg && (
                <p className="text-sm text-gray-500 mt-1">Meta: {userProfile.goal_weight_kg}kg</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Planos Ativos</p>
                  <p className="text-2xl font-bold text-gray-900">{userPlans.length}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Progresso</p>
                  <p className="text-2xl font-bold text-gray-900">{Math.round(weightProgress)}%</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <Progress value={weightProgress} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Plans */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Os Meus Planos
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userPlans.length > 0 ? (
                  <div className="space-y-4">
                    {userPlans.map((plan, index) => (
                      <div key={plan.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <Badge 
                              variant={plan.plan_type === 'premium' ? 'default' : 'secondary'}
                              className={plan.plan_type === 'premium' ? 'bg-purple-500' : ''}
                            >
                              {plan.plan_type}
                            </Badge>
                            <span className="font-medium">
                              Plano {index + 1}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline">
                              <Download className="h-4 w-4 mr-1" />
                              PDF
                            </Button>
                            <Button size="sm" variant="ghost">
                              Ver Detalhes
                            </Button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                          <div>
                            <span className="font-medium">Calorias:</span> {plan.calories_target}/dia
                          </div>
                          <div>
                            <span className="font-medium">Proteína:</span> {plan.macros.protein_g}g/dia
                          </div>
                          <div>
                            <span className="font-medium">Duração:</span> {plan.meal_plan.length} semana{plan.meal_plan.length > 1 ? 's' : ''}
                          </div>
                        </div>
                        
                        <p className="text-xs text-gray-500 mt-2">
                          Criado em {new Date(plan.generated_at).toLocaleDateString('pt-PT')}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum plano ativo</h3>
                    <p className="text-gray-600 mb-4">Cria o teu primeiro plano nutricional personalizado</p>
                    <Link href="/plan/select">
                      <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
                        <Plus className="h-4 w-4 mr-2" />
                        Criar Primeiro Plano
                      </Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <span className="text-gray-600">Plano nutricional criado</span>
                    <span className="text-gray-400">há 2 horas</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600">Perfil atualizado</span>
                    <span className="text-gray-400">há 1 dia</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-600">Conta criada</span>
                    <span className="text-gray-400">há 2 dias</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/plan/select" className="block">
                  <Button className="w-full justify-start bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Criar Novo Plano
                  </Button>
                </Link>
                
                <Button variant="outline" className="w-full justify-start" onClick={handleWeightUpdate}>
                  <TrendingDown className="h-4 w-4 mr-2" />
                  Atualizar Peso
                </Button>
                
                <Link href="/consultation/request" className="block">
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Consulta Nutricional
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Profile Summary */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Resumo do Perfil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Altura:</span>
                  <span className="font-medium">{userProfile.height_cm}cm</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Peso:</span>
                  <span className="font-medium">{currentWeight}kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Atividade:</span>
                  <span className="font-medium capitalize">{userProfile.activity_level}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Dieta:</span>
                  <span className="font-medium capitalize">{userProfile.dietary_preferences}</span>
                </div>
                
                <Link href="/settings" className="block">
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <Settings className="h-4 w-4 mr-2" />
                    Editar Perfil
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">💡 Dica do Dia</h3>
                <p className="text-sm text-emerald-100">
                  Bebe um copo de água antes de cada refeição. Ajuda na digestão e pode reduzir o apetite.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}