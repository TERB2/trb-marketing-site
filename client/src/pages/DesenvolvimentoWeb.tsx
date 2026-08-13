import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, ArrowLeft, CheckCircle2, Zap, Smartphone, Search, TrendingUp, Shield } from "lucide-react";
import { Link } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { serviceSchema } from "@/components/Seo";

export default function DesenvolvimentoWeb() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="Desenvolvimento Web: Sites, Portais e Landing Pages | TRB Marketing" description="Desenvolvimento de sites institucionais, portais corporativos, landing pages e aplicações web responsivas, rápidas e preparadas para SEO." path="/desenvolvimento-web" schema={serviceSchema("Desenvolvimento Web", "Desenvolvimento de sites, portais corporativos, landing pages e aplicações web de alta performance.", "/desenvolvimento-web")} />
      <WhatsAppButton />
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Code2 className="h-6 w-6 text-white" />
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
              <Code2 className="h-4 w-4" />
              <span>Desenvolvimento Web</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Sites e Portais de{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Alta Performance
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Desenvolvemos sites institucionais, portais corporativos, e-commerce e landing pages com tecnologias modernas, design responsivo e otimização para mecanismos de busca. Sua presença digital com o padrão de excelência que seu negócio merece.
            </p>
          </div>
        </div>
      </section>

      {/* O que oferecemos */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              O que <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">oferecemos</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Soluções web completas e personalizadas para cada tipo de necessidade
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Sites Institucionais",
                description: "Presença digital profissional com design moderno, navegação intuitiva e conteúdo estratégico para fortalecer sua marca e gerar credibilidade."
              },
              {
                title: "Portais Corporativos",
                description: "Plataformas robustas para gestão de conteúdo, comunicação interna, integração de sistemas e centralização de informações empresariais."
              },
              {
                title: "Landing Pages",
                description: "Páginas de conversão otimizadas para campanhas de marketing digital, com foco em geração de leads e vendas online."
              },
              {
                title: "E-commerce",
                description: "Lojas virtuais completas com carrinho de compras, gateway de pagamento, gestão de produtos e painel administrativo."
              },
              {
                title: "Aplicações Web",
                description: "Sistemas web customizados, dashboards interativos, painéis de controle e ferramentas específicas para seu negócio."
              },
              {
                title: "Progressive Web Apps",
                description: "Aplicações web que funcionam como apps nativos, com suporte offline, notificações push e instalação no dispositivo."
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
              Benefícios do nosso <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Desenvolvimento Web</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Performance Otimizada",
                description: "Sites rápidos com carregamento otimizado, garantindo melhor experiência do usuário e melhor posicionamento no Google."
              },
              {
                icon: Smartphone,
                title: "Design Responsivo",
                description: "Layout adaptável para todos os dispositivos (desktop, tablet, smartphone) com experiência consistente."
              },
              {
                icon: Search,
                title: "SEO Integrado",
                description: "Estrutura otimizada para mecanismos de busca desde o desenvolvimento, aumentando sua visibilidade online."
              },
              {
                icon: Shield,
                title: "Segurança Avançada",
                description: "Proteção contra ataques, certificado SSL, backup automático e conformidade com LGPD."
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

      {/* Tecnologias */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Tecnologias</span> Utilizadas
            </h2>
            <p className="text-slate-400 text-lg">Stack moderno para desenvolvimento web de alta qualidade</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                "React", "Next.js", "TypeScript", "Tailwind CSS",
                "Node.js", "Vue.js", "HTML5", "CSS3",
                "Webpack", "Vite", "GraphQL", "REST APIs"
              ].map((tech) => (
                <div key={tech} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all text-center">
                  <span className="text-slate-300 font-medium text-sm">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nosso <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Processo</span> de Desenvolvimento
            </h2>
          </div>
          <div className="max-w-5xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "Briefing e Planejamento",
                description: "Reunião inicial para entender objetivos, público-alvo, funcionalidades desejadas e definir escopo do projeto."
              },
              {
                step: "02",
                title: "Design e Prototipagem",
                description: "Criação de wireframes, protótipos interativos e design visual alinhado com a identidade da sua marca."
              },
              {
                step: "03",
                title: "Desenvolvimento",
                description: "Codificação do front-end e back-end com tecnologias modernas, testes contínuos e entregas incrementais."
              },
              {
                step: "04",
                title: "Testes e Homologação",
                description: "Testes de funcionalidade, performance, responsividade e compatibilidade em diferentes navegadores e dispositivos."
              },
              {
                step: "05",
                title: "Deploy e Lançamento",
                description: "Publicação em ambiente de produção, configuração de domínio, SSL e monitoramento inicial."
              },
              {
                step: "06",
                title: "Suporte e Manutenção",
                description: "Acompanhamento pós-lançamento, atualizações, correções e melhorias contínuas."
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
              Pronto para criar seu site?
            </h2>
            <p className="text-xl text-cyan-50">
              Entre em contato e receba uma proposta personalizada para o desenvolvimento do seu projeto web.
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
