import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            ← Voltar ao início
          </Link>
          
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-2xl text-gray-900">NutriPlan</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Política de Privacidade
          </h1>
          <p className="text-xl text-gray-600">
            Como protegemos e utilizamos os teus dados pessoais
          </p>
        </div>

        <div className="space-y-8">
          {/* Introdução */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>1. Introdução</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>
                A NutriPlan está comprometida em proteger a tua privacidade e os teus dados pessoais. 
                Esta Política de Privacidade explica como recolhemos, utilizamos, armazenamos e protegemos 
                as tuas informações quando utilizas os nossos serviços.
              </p>
              <p>
                Ao utilizares a nossa plataforma, concordas com as práticas descritas nesta política.
              </p>
            </CardContent>
          </Card>

          {/* Dados Recolhidos */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>2. Dados que Recolhemos</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <h4>2.1 Dados Pessoais Básicos:</h4>
              <ul>
                <li>Nome completo</li>
                <li>Endereço de email</li>
                <li>Data de nascimento</li>
                <li>Sexo</li>
              </ul>

              <h4>2.2 Dados de Saúde e Estilo de Vida:</h4>
              <ul>
                <li>Altura e peso</li>
                <li>Objetivos de saúde</li>
                <li>Nível de atividade física</li>
                <li>Alergias e intolerâncias alimentares</li>
                <li>Condições médicas relevantes</li>
                <li>Medicamentos</li>
                <li>Preferências alimentares</li>
              </ul>

              <h4>2.3 Dados de Utilização:</h4>
              <ul>
                <li>Informações sobre como utilizas a plataforma</li>
                <li>Dados de navegação e interação</li>
                <li>Endereço IP e informações do dispositivo</li>
              </ul>
            </CardContent>
          </Card>

          {/* Finalidade */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>3. Finalidade do Tratamento</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>Utilizamos os teus dados para:</p>
              <ul>
                <li><strong>Criar planos nutricionais personalizados</strong> baseados no teu perfil de saúde</li>
                <li><strong>Fornecer recomendações</strong> adaptadas aos teus objetivos</li>
                <li><strong>Melhorar os nossos serviços</strong> através da análise de padrões de utilização</li>
                <li><strong>Comunicar contigo</strong> sobre o teu plano e atualizações do serviço</li>
                <li><strong>Processar pagamentos</strong> (quando aplicável)</li>
                <li><strong>Cumprir obrigações legais</strong> e regulamentares</li>
              </ul>
            </CardContent>
          </Card>

          {/* Base Legal */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>4. Base Legal</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>O tratamento dos teus dados baseia-se em:</p>
              <ul>
                <li><strong>Consentimento explícito</strong> para dados de saúde e criação de planos</li>
                <li><strong>Execução de contrato</strong> para fornecimento dos serviços</li>
                <li><strong>Interesse legítimo</strong> para melhoramento dos serviços</li>
                <li><strong>Cumprimento de obrigação legal</strong> quando exigido por lei</li>
              </ul>
            </CardContent>
          </Card>

          {/* Partilha de Dados */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>5. Partilha de Dados</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>Os teus dados podem ser partilhados com:</p>
              <ul>
                <li><strong>Nutricionistas certificados</strong> (apenas no plano Premium e com consentimento)</li>
                <li><strong>Fornecedores de serviços técnicos</strong> (hosting, pagamentos) sob acordos de confidencialidade</li>
                <li><strong>Autoridades competentes</strong> quando legalmente obrigatório</li>
              </ul>
              <p>
                <strong>Nunca vendemos os teus dados</strong> a terceiros para fins comerciais.
              </p>
            </CardContent>
          </Card>

          {/* Segurança */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>6. Segurança dos Dados</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>Implementamos medidas de segurança rigorosas:</p>
              <ul>
                <li><strong>Encriptação AES-256</strong> para dados sensíveis em repouso</li>
                <li><strong>HTTPS/TLS</strong> para todas as comunicações</li>
                <li><strong>Hashing bcrypt</strong> para passwords</li>
                <li><strong>Backups encriptados</strong> e seguros</li>
                <li><strong>Acesso restrito</strong> aos dados por parte da equipa</li>
                <li><strong>Monitorização contínua</strong> de segurança</li>
              </ul>
            </CardContent>
          </Card>

          {/* Retenção */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>7. Retenção de Dados</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <ul>
                <li><strong>Dados de conta ativa:</strong> Mantidos enquanto a conta estiver ativa</li>
                <li><strong>Dados de saúde:</strong> Eliminados 2 anos após inatividade da conta</li>
                <li><strong>Dados de pagamento:</strong> Mantidos conforme exigências fiscais (7 anos)</li>
                <li><strong>Logs de consentimento:</strong> Mantidos permanentemente para prova legal</li>
              </ul>
            </CardContent>
          </Card>

          {/* Direitos */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>8. Os Teus Direitos (RGPD)</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>Tens direito a:</p>
              <ul>
                <li><strong>Acesso:</strong> Solicitar cópia dos teus dados</li>
                <li><strong>Retificação:</strong> Corrigir dados incorretos</li>
                <li><strong>Eliminação:</strong> Apagar os teus dados ("direito ao esquecimento")</li>
                <li><strong>Limitação:</strong> Restringir o tratamento dos dados</li>
                <li><strong>Portabilidade:</strong> Receber os dados em formato estruturado</li>
                <li><strong>Oposição:</strong> Opor-te ao tratamento baseado em interesse legítimo</li>
                <li><strong>Retirar consentimento:</strong> A qualquer momento</li>
              </ul>
              <p>
                Para exercer estes direitos, contacta-nos através de <strong>privacidade@nutriplan.pt</strong>
              </p>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>9. Cookies e Tecnologias Similares</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>Utilizamos cookies para:</p>
              <ul>
                <li><strong>Cookies essenciais:</strong> Funcionamento básico da plataforma</li>
                <li><strong>Cookies de preferências:</strong> Lembrar as tuas configurações</li>
                <li><strong>Cookies analíticos:</strong> Compreender como utilizas o site</li>
              </ul>
              <p>
                Podes gerir as preferências de cookies nas configurações do teu navegador.
              </p>
            </CardContent>
          </Card>

          {/* Menores */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>10. Menores de Idade</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>
                Os nossos serviços destinam-se a pessoas com 16 anos ou mais. 
                Para menores entre 16-18 anos, é necessário consentimento parental.
              </p>
              <p>
                Não recolhemos intencionalmente dados de menores de 16 anos.
              </p>
            </CardContent>
          </Card>

          {/* Alterações */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>11. Alterações à Política</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-gray max-w-none">
              <p>
                Podemos atualizar esta política periodicamente. Notificar-te-emos sobre 
                alterações significativas por email ou através da plataforma.
              </p>
              <p>
                <strong>Última atualização:</strong> Janeiro 2024
              </p>
            </CardContent>
          </Card>

          {/* Contacto */}
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
            <CardHeader>
              <CardTitle className="text-white">12. Contacto e DPO</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-emerald-100">Encarregado de Proteção de Dados (DPO):</h4>
                  <p>Email: dpo@nutriplan.pt</p>
                  <p>Telefone: +351 XXX XXX XXX</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-emerald-100">Questões Gerais:</h4>
                  <p>Email: privacidade@nutriplan.pt</p>
                  <p>Morada: [Endereço da empresa]</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-emerald-100">Autoridade de Controlo:</h4>
                  <p>CNPD - Comissão Nacional de Proteção de Dados</p>
                  <p>Website: www.cnpd.pt</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p>
            Esta política está em conformidade com o RGPD (Regulamento Geral sobre a Proteção de Dados) 
            e a legislação portuguesa aplicável.
          </p>
        </div>
      </div>
    </div>
  );
}