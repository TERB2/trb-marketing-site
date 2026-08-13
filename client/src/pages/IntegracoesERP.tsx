import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Workflow, ArrowLeft, CheckCircle2, RefreshCw, Database, Zap, Shield } from "lucide-react";
import { Link } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { serviceSchema } from "@/components/Seo";

export default function IntegracoesERP() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="Integrações ERP e Automação de Processos | TRB Marketing" description="Integramos sistemas, ERPs e APIs para sincronizar dados, reduzir tarefas manuais e conectar operações com SAP, TOTVS, Protheus e mais." path="/integracoes-erp" schema={serviceSchema("Integrações ERP", "Integrações entre ERP, APIs e sistemas corporativos para automação de processos e sincronização de dados.", "/integracoes-erp")} />
      <WhatsAppButton />
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Workflow className="h-6 w-6 text-white" />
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
              <Workflow className="h-4 w-4" />
              <span>Integrações ERP</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Integração de Sistemas e{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                ERPs Corporativos
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Conectamos seus sistemas legados com ERPs modernos, automatizamos processos e sincronizamos dados em tempo real. Eliminamos trabalho manual, reduzimos erros e aumentamos a eficiência operacional da sua empresa.
            </p>
          </div>
        </div>
      </section>

      {/* ERPs Suportados */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ERPs e <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Sistemas</span> Suportados
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Experiência comprovada em integração com os principais sistemas empresariais do mercado
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-12">
            {[
              "SAP Business One",
              "TOTVS Protheus",
              "TOTVS RM",
              "Senior Sistemas",
              "Sankhya",
              "Linx",
              "Omie",
              "Bling"
            ].map((erp) => (
              <div key={erp} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all text-center">
                <span className="text-white font-semibold">{erp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tipos de Integração */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tipos de <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Integração</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "E-commerce ↔ ERP",
                description: "Sincronização automática de pedidos, estoque, clientes e produtos entre sua loja virtual e o sistema de gestão."
              },
              {
                title: "CRM ↔ ERP",
                description: "Integração de dados de clientes, oportunidades de vendas e histórico de relacionamento com o ERP."
              },
              {
                title: "Marketplace ↔ ERP",
                description: "Conexão com marketplaces (Mercado Livre, B2W, Amazon) para gestão centralizada de vendas e estoque."
              },
              {
                title: "Sistema Legado ↔ ERP",
                description: "Migração e sincronização de dados entre sistemas antigos e novos ERPs sem perda de informações."
              },
              {
                title: "API ↔ ERP",
                description: "Desenvolvimento de APIs customizadas para integração com qualquer sistema ou aplicação externa."
              },
              {
                title: "BI ↔ ERP",
                description: "Extração de dados do ERP para ferramentas de Business Intelligence e geração de relatórios avançados."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all">
                <CardContent className="p-6 space-y-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                    <RefreshCw className="h-6 w-6 text-cyan-400" />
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
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Benefícios das <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Integrações</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Automação de Processos",
                description: "Elimine tarefas manuais repetitivas e reduza drasticamente o tempo gasto em digitação e transferência de dados."
              },
              {
                icon: Database,
                title: "Dados Centralizados",
                description: "Informações sincronizadas em tempo real entre todos os sistemas, garantindo consistência e confiabilidade."
              },
              {
                icon: CheckCircle2,
                title: "Redução de Erros",
                description: "Minimize erros humanos causados por digitação manual e retrabalho na transferência de informações."
              },
              {
                icon: Shield,
                title: "Segurança e Rastreabilidade",
                description: "Logs completos de todas as operações, garantindo auditoria e conformidade com normas e regulamentações."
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

      {/* Processo */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Como <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Funciona</span>
            </h2>
          </div>
          <div className="max-w-5xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "Análise e Mapeamento",
                description: "Levantamento detalhado dos sistemas, fluxos de dados, regras de negócio e requisitos de integração."
              },
              {
                step: "02",
                title: "Arquitetura da Solução",
                description: "Definição da melhor estratégia de integração: API REST, Webhooks, ETL, mensageria ou sincronização de banco de dados."
              },
              {
                step: "03",
                title: "Desenvolvimento",
                description: "Implementação dos conectores, middlewares e APIs necessários para comunicação entre os sistemas."
              },
              {
                step: "04",
                title: "Testes e Validação",
                description: "Testes rigorosos de cenários reais, validação de dados e simulação de carga para garantir estabilidade."
              },
              {
                step: "05",
                title: "Implantação",
                description: "Deploy em produção com migração controlada de dados e monitoramento em tempo real."
              },
              {
                step: "06",
                title: "Monitoramento Contínuo",
                description: "Acompanhamento da integração, alertas automáticos e suporte para ajustes e melhorias."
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
              Pronto para integrar seus sistemas?
            </h2>
            <p className="text-xl text-cyan-50">
              Agende uma consultoria gratuita e descubra como podemos otimizar seus processos com integrações inteligentes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                <a href="mailto:contato@trbmarketing.com.br">Solicitar Orçamento</a>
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
