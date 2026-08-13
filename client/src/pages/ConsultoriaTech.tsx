import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, ArrowLeft, CheckCircle2, Target, TrendingUp, Users, Cloud, Lock } from "lucide-react";
import { Link } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { serviceSchema } from "@/components/Seo";

export default function ConsultoriaTech() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="Consultoria em Tecnologia e Transformação Digital | TRB Marketing" description="Consultoria estratégica em tecnologia, arquitetura de soluções, cloud, DevOps e transformação digital para empresas que precisam evoluir com segurança." path="/consultoria-tech" schema={serviceSchema("Consultoria em Tecnologia", "Consultoria estratégica em tecnologia, arquitetura de soluções, cloud, DevOps e transformação digital.", "/consultoria-tech")} />
      <WhatsAppButton />
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  TRB Marketing
                </p>
                <p className="text-xs text-slate-400">Technology Solutions</p>
              </div>
            </a>
          </Link>
          <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 border-0">
            <a href="#contato">Solicitar Orçamento</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        <div className="container relative">
          <Link href="/">
            <a className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8">
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar para Home</span>
            </a>
          </Link>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              <span>Consultoria em Tecnologia</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Consultoria Estratégica em{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Tecnologia
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Assessoria especializada para transformação digital, arquitetura de soluções, otimização de infraestrutura e estratégias tecnológicas que impulsionam o crescimento do seu negócio. Decisões mais inteligentes com base em expertise técnica comprovada.
            </p>
          </div>
        </div>
      </section>

      {/* Áreas de Consultoria */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Áreas de <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Consultoria</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Transformação Digital",
                description: "Planejamento estratégico para digitalização de processos, adoção de novas tecnologias e modernização da infraestrutura de TI."
              },
              {
                title: "Arquitetura de Soluções",
                description: "Definição de arquitetura técnica escalável, escolha de tecnologias adequadas e design de sistemas robustos e eficientes."
              },
              {
                title: "Otimização de Infraestrutura",
                description: "Análise e melhoria de performance, redução de custos com cloud, otimização de servidores e recursos computacionais."
              },
              {
                title: "Segurança da Informação",
                description: "Auditoria de segurança, implementação de boas práticas, conformidade com LGPD e proteção contra ameaças cibernéticas."
              },
              {
                title: "DevOps e CI/CD",
                description: "Implementação de cultura DevOps, automação de deploy, integração contínua e entrega contínua para agilizar releases."
              },
              {
                title: "Cloud Computing",
                description: "Migração para nuvem (AWS, Azure, Google Cloud), otimização de custos e arquitetura cloud-native."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all">
                <CardContent className="p-6 space-y-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que contratar <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Consultoria Tech</span>?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "Decisões Estratégicas",
                description: "Orientação especializada para escolher as melhores tecnologias e abordagens para seus objetivos de negócio."
              },
              {
                icon: TrendingUp,
                title: "Redução de Custos",
                description: "Identificação de desperdícios, otimização de recursos e investimentos mais assertivos em tecnologia."
              },
              {
                icon: Users,
                title: "Capacitação de Equipe",
                description: "Transferência de conhecimento, treinamentos e mentoria para sua equipe técnica interna."
              },
              {
                icon: Lock,
                title: "Mitigação de Riscos",
                description: "Identificação antecipada de problemas, prevenção de falhas e garantia de continuidade dos negócios."
              }
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center mx-auto">
                  <item.icon className="h-8 w-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços Inclusos */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                O que está <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">incluído</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Diagnóstico completo da infraestrutura atual",
                "Análise de gaps e oportunidades de melhoria",
                "Roadmap tecnológico personalizado",
                "Documentação técnica detalhada",
                "Recomendações de ferramentas e plataformas",
                "Estimativas de custos e ROI",
                "Plano de implementação por fases",
                "Acompanhamento e suporte pós-consultoria",
                "Workshops e apresentações executivas",
                "Benchmarking com mercado",
                "Análise de segurança e conformidade",
                "Estratégia de escalabilidade"
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-slate-800/30 border border-slate-700/50">
                  <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-slate-300">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metodologia */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nossa <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Metodologia</span>
            </h2>
          </div>
          <div className="max-w-5xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "Diagnóstico Inicial",
                description: "Reuniões com stakeholders, levantamento de processos atuais, análise de infraestrutura e identificação de dores e objetivos."
              },
              {
                step: "02",
                title: "Análise Profunda",
                description: "Avaliação técnica detalhada, benchmarking com mercado, análise de custos e identificação de oportunidades de melhoria."
              },
              {
                step: "03",
                title: "Proposta de Solução",
                description: "Elaboração de roadmap tecnológico, definição de arquitetura, seleção de tecnologias e estimativa de investimentos."
              },
              {
                step: "04",
                title: "Apresentação Executiva",
                description: "Workshop com tomadores de decisão, apresentação de recomendações, discussão de prioridades e alinhamento estratégico."
              },
              {
                step: "05",
                title: "Plano de Ação",
                description: "Detalhamento de implementação por fases, definição de responsabilidades, cronograma e indicadores de sucesso."
              },
              {
                step: "06",
                title: "Acompanhamento",
                description: "Suporte durante implementação, revisões periódicas, ajustes de rota e garantia de atingimento dos objetivos."
              }
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="flex-shrink-0 h-16 w-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contato" className="py-20 bg-gradient-to-r from-cyan-600 to-blue-700">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Vamos transformar sua empresa?
            </h2>
            <p className="text-xl text-cyan-50">
              Agende uma reunião estratégica gratuita e descubra como a tecnologia pode impulsionar seus resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                <a href="mailto:contato@trbmarketing.com.br">Agendar Consultoria</a>
              </Button>
              <Link href="/">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Ver Outros Serviços
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-slate-950">
        <div className="container">
          <div className="text-center text-sm text-slate-400">
            <p>© {new Date().getFullYear()} TRB Marketing. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
