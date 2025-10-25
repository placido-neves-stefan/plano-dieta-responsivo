'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowLeft, CreditCard, Shield, Clock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const PLANS = [
  {
    id: 'gratuito',
    name: 'Teste Gratuito',
    price: 0,
    period: '7 dias grátis',
    description: 'Experimenta o nosso plano básico',
    features: [
      'Plano básico de 1 semana',
      '5 receitas simples',
      'Lista de compras',
      'Cálculo de calorias',
      'Suporte por email'
    ],
    popular: false,
    color: 'gray'
  },
  {
    id: 'mensal',
    name: 'Plano Mensal',
    price: 19,
    period: 'por mês',
    description: 'Ideal para começar a tua jornada',
    features: [
      'Plano completo de 4 semanas',
      '20+ receitas variadas',
      'Lista de compras semanal',
      'Acompanhamento de progresso',
      'Suporte por email',
      'Ajustes mensais do plano'
    ],
    popular: true,
    color: 'emerald'
  },
  {
    id: 'premium',
    name: 'Plano Premium',
    price: 39,
    period: 'por mês',
    description: 'Acompanhamento completo e personalizado',
    features: [
      'Tudo do plano mensal',
      'Consulta com nutricionista',
      'Ajustes semanais do plano',
      'Receitas premium exclusivas',
      'Suporte prioritário',
      'Relatórios detalhados de progresso',
      'Acesso a webinars exclusivos'
    ],
    popular: false,
    color: 'purple'
  }
];

export default function PlanSelectPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>('mensal');
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Verificar se utilizador completou onboarding
    const profile = localStorage.getItem('userProfile');
    if (!profile) {
      router.push('/onboarding');
      return;
    }
    setUserProfile(JSON.parse(profile));
  }, [router]);

  const handlePlanSelect = async (planId: string) => {
    setSelectedPlan(planId);
    setIsLoading(true);

    try {
      if (planId === 'gratuito') {
        // Plano gratuito - gerar plano imediatamente
        router.push('/plan/generate?type=gratuito');
      } else {
        // Planos pagos - ir para checkout
        router.push(`/plan/checkout?plan=${planId}`);
      }
    } catch (error) {
      console.error('Erro ao selecionar plano:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-600">A carregar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/onboarding" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao questionário
          </Link>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-2xl text-gray-900">NutriPlan</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Escolhe o plano ideal para ti
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Perfil criado com sucesso! Agora seleciona o plano que melhor se adapta aos teus objetivos.
          </p>
          
          {/* User Summary */}
          <div className="inline-flex items-center space-x-4 text-sm text-gray-600 bg-white rounded-full px-6 py-2 shadow-sm">
            <span>👤 {userProfile.sex === 'masculino' ? 'Homem' : userProfile.sex === 'feminino' ? 'Mulher' : 'Pessoa'}</span>
            <span>📏 {userProfile.height_cm}cm</span>
            <span>⚖️ {userProfile.weight_kg}kg</span>
            <span>🎯 {userProfile.goal_type === 'perder' ? 'Perder peso' : userProfile.goal_type === 'manter' ? 'Manter peso' : 'Ganhar peso'}</span>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {PLANS.map((plan) => (
            <Card 
              key={plan.id}
              className={`relative border-2 transition-all duration-300 hover:shadow-xl cursor-pointer ${
                selectedPlan === plan.id 
                  ? 'border-emerald-400 shadow-lg scale-105' 
                  : 'border-gray-200 hover:border-emerald-300'
              } ${plan.popular ? 'ring-2 ring-emerald-200' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white">
                  Mais Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}€</span>
                  <span className="text-gray-600 ml-1">{plan.period}</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600' 
                      : 'bg-gray-900 hover:bg-gray-800'
                  } ${selectedPlan === plan.id ? 'ring-2 ring-emerald-300' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlanSelect(plan.id);
                  }}
                  disabled={isLoading && selectedPlan === plan.id}
                >
                  {isLoading && selectedPlan === plan.id ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      A processar...
                    </div>
                  ) : (
                    plan.id === 'gratuito' ? 'Começar teste grátis' : 'Escolher plano'
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Comparison */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Comparação de funcionalidades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Funcionalidade</th>
                    <th className="text-center py-3 px-4">Gratuito</th>
                    <th className="text-center py-3 px-4">Mensal</th>
                    <th className="text-center py-3 px-4">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-3 px-4">Duração do plano</td>
                    <td className="text-center py-3 px-4">1 semana</td>
                    <td className="text-center py-3 px-4">4 semanas</td>
                    <td className="text-center py-3 px-4">4 semanas</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Número de receitas</td>
                    <td className="text-center py-3 px-4">5</td>
                    <td className="text-center py-3 px-4">20+</td>
                    <td className="text-center py-3 px-4">30+</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Lista de compras</td>
                    <td className="text-center py-3 px-4">✅</td>
                    <td className="text-center py-3 px-4">✅</td>
                    <td className="text-center py-3 px-4">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Consulta nutricional</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">✅</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-3 px-4">Ajustes do plano</td>
                    <td className="text-center py-3 px-4">❌</td>
                    <td className="text-center py-3 px-4">Mensais</td>
                    <td className="text-center py-3 px-4">Semanais</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4">Suporte</td>
                    <td className="text-center py-3 px-4">Email</td>
                    <td className="text-center py-3 px-4">Email</td>
                    <td className="text-center py-3 px-4">Prioritário</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Security & Guarantees */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <Shield className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Pagamento Seguro</h3>
              <p className="text-sm text-gray-600">
                Processamento seguro via Stripe. Os teus dados estão protegidos.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <Clock className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Cancelamento Fácil</h3>
              <p className="text-sm text-gray-600">
                Cancela a qualquer momento. Sem compromissos ou taxas ocultas.
              </p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardContent className="p-6">
              <CreditCard className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Garantia 30 Dias</h3>
              <p className="text-sm text-gray-600">
                Se não ficares satisfeito, devolvemos o teu dinheiro.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center text-2xl">Perguntas Frequentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Posso mudar de plano depois?</h4>
              <p className="text-sm text-gray-600">
                Sim! Podes fazer upgrade ou downgrade do teu plano a qualquer momento na tua área de utilizador.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">O plano gratuito tem limitações?</h4>
              <p className="text-sm text-gray-600">
                O plano gratuito inclui um plano básico de 1 semana com 5 receitas. É perfeito para experimentares o nosso serviço.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Como funciona a consulta nutricional?</h4>
              <p className="text-sm text-gray-600">
                No plano Premium, tens acesso a uma consulta mensal por videochamada com um nutricionista certificado.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Os dados estão seguros?</h4>
              <p className="text-sm text-gray-600">
                Sim! Todos os dados são encriptados e armazenados de forma segura. Cumprimos rigorosamente o RGPD.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}