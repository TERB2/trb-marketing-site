import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Database, ArrowLeft, CheckCircle2, Cog, Lock, Zap, Cloud, Users } from "lucide-react";
import { Link } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { serviceSchema } from "@/components/Seo";

export default function SistemasCustomizados() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="Sistemas Customizados para Empresas | TRB Marketing" description="Desenvolvemos sistemas sob medida, plataformas corporativas, dashboards e aplicações integradas para automatizar processos e apoiar decisões." path="/sistemas-customizados" schema={serviceSchema("Sistemas Customizados", "Desenvolvimento de sistemas sob medida, dashboards e aplicações corporativas escaláveis.", "/sistemas-customizados")} />
      <WhatsAppButton />
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Database className="h-6 w-6 text-white" />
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
              <Database className="h-4 w-4" />
              <span>Sistemas Customizados</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Sistemas Sob Medida para{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Seu Negócio
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Desenvolvemos aplicações customizadas que atendem exatamente às necessidades do seu negócio. Desde sistemas de gestão interna até plataformas complexas, criamos soluções escaláveis, seguras e eficientes que impulsionam sua operação.
            </p>
          </div>
        </div>
      </section>

      {/* Tipos de Sistemas */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Tipos de <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Sistemas</span> que Desenvolvemos
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Sistemas de Gestão (ERP)",
                description: "Soluções completas para gestão empresarial, integrando financeiro, estoque, vendas, compras e recursos humanos em uma única plataforma."
              },
              {
                title: "CRM Personalizado",
                description: "Gestão de relacionamento com clientes adaptada ao seu processo de vendas, com automação de marketing e análise de funil de vendas."
              },
              {
                title: "Sistemas de Controle de Produção",
                description: "Acompanhamento em tempo real da produção, controle de qualidade, rastreabilidade e otimização de processos industriais."
              },
              {
                title: "Plataformas de Agendamento",
                description: "Sistemas de agendamento online com calendário inteligente, notificações automáticas e integração com pagamentos."
              },
              {
                title: "Dashboards e BI",
                description: "Painéis de controle interativos com visualização de dados, relatórios personalizados e indicadores de performance (KPIs)."
              },
              {
                title: "Sistemas de Automação",
                description: "Automatização de processos repetitivos, workflows customizados e integração entre diferentes ferramentas e sistemas."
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

      {/* Diferenciais */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Por que escolher <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Sistemas Customizados</span>?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Cog,
                title: "Totalmente Personalizado",
                description: "Sistema desenvolvido especificamente para atender seus processos e necessidades únicas, sem limitações de software pronto."
              },
              {
                icon: Zap,
                title: "Escalabilidade",
                description: "Arquitetura preparada para crescer junto com seu negócio, suportando aumento de usuários e volume de dados."
              },
              {
                icon: Lock,
                title: "Segurança Avançada",
                description: "Controle de acesso granular, criptografia de dados, auditoria completa e conformidade com LGPD."
              },
              {
                icon: Cloud,
                title: "Cloud ou On-Premise",
                description: "Flexibilidade para hospedar na nuvem (AWS, Azure, Google Cloud) ou em servidores próprios conforme sua necessidade."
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

      {/* Funcionalidades */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Funcionalidades</span> Comuns
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Autenticação e controle de acesso por perfis",
                "Cadastros e formulários personalizados",
                "Relatórios e exportação de dados (PDF, Excel)",
                "Notificações por e-mail e SMS",
                "API REST para integrações",
                "Upload e gestão de arquivos",
                "Histórico e auditoria de ações",
                "Busca avançada e filtros",
                "Painel administrativo completo",
                "Backup automático de dados",
                "Logs de sistema e monitoramento",
                "Responsivo para mobile e tablet"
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

      {/* Tecnologias */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Stack</span> Tecnológico
            </h2>
          </div>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Node.js", "Python", "React", "Vue.js",
              "PostgreSQL", "MongoDB", "MySQL", "Redis",
              "Docker", "Kubernetes", "AWS", "Azure"
            ].map((tech) => (
              <div key={tech} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all text-center">
                <span className="text-slate-300 font-medium text-sm">{tech}</span>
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
              Vamos desenvolver seu sistema?
            </h2>
            <p className="text-xl text-cyan-50">
              Agende uma reunião para discutir suas necessidades e receber uma proposta personalizada.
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
