import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Database, Workflow, Zap, CheckCircle2, ArrowRight, Mail, Phone, Linkedin } from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { organizationNode, siteUrl } from "@/components/Seo";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationNode,
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "TRB Marketing", inLanguage: "pt-BR", publisher: { "@id": `${siteUrl}/#organization` } },
    {
      "@type": "ItemList",
      name: "Serviços de tecnologia da TRB Marketing",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Desenvolvimento Web", url: `${siteUrl}/desenvolvimento-web` },
        { "@type": "ListItem", position: 2, name: "Sistemas Customizados", url: `${siteUrl}/sistemas-customizados` },
        { "@type": "ListItem", position: 3, name: "Integrações ERP", url: `${siteUrl}/integracoes-erp` },
        { "@type": "ListItem", position: 4, name: "Consultoria em Tecnologia", url: `${siteUrl}/consultoria-tech` },
      ],
    },
  ],
};

export default function TRBHome() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="TRB Marketing | Consultoria e Desenvolvimento em Tecnologia" description="Consultoria em tecnologia, desenvolvimento web, sistemas sob medida e integrações ERP para empresas que buscam eficiência e crescimento." schema={homeSchema} />
      <WhatsAppButton />
      {/* Header/Navigation */}
      <header className="border-b border-white/10 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Code2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                TRB Marketing
              </p>
              <p className="text-xs text-slate-400">Technology Solutions</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#servicos" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Serviços</a>
            <a href="#tecnologias" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Tecnologias</a>
            <a href="#processo" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Processo</a>
            <a href="/blog" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Blog</a>
            <a href="#contato" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Contato</a>
          </nav>
          <Button className="hidden md:inline-flex bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 border-0">
            <a href="#contato">Solicitar Orçamento</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        <div className="container relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
              <Zap className="h-4 w-4" />
              <span>Transformação Digital e Inovação Tecnológica</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Soluções em{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Tecnologia
              </span>
              <br />
              para o seu Negócio
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Consultoria especializada, desenvolvimento web de alta performance, sistemas customizados e integrações com ERPs para impulsionar sua empresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" className="text-base bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 border-0">
                <a href="#contato" className="flex items-center gap-2">
                  Começar Projeto
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-base border-slate-600 hover:bg-slate-800 hover:border-cyan-500">
                <a href="#servicos">Conhecer Serviços</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="py-20 bg-slate-900/50 backdrop-blur-sm">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nossos <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Serviços</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Soluções completas de tecnologia para transformar e acelerar o crescimento da sua empresa
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Code2,
                title: "Desenvolvimento Web",
                description: "Sites institucionais, portais corporativos e landing pages responsivas com tecnologias modernas e performance otimizada.",
                keywords: ["React", "Next.js", "TypeScript", "SEO"],
                link: "/desenvolvimento-web"
              },
              {
                icon: Database,
                title: "Sistemas Customizados",
                description: "Desenvolvimento de sistemas sob medida para atender necessidades específicas do seu negócio com escalabilidade.",
                keywords: ["Full-stack", "APIs", "Cloud", "Segurança"],
                link: "/sistemas-customizados"
              },
              {
                icon: Workflow,
                title: "Integrações ERP",
                description: "Integração de sistemas legados com ERPs modernos, automação de processos e sincronização de dados em tempo real.",
                keywords: ["SAP", "TOTVS", "Protheus", "APIs REST"],
                link: "/integracoes-erp"
              },
              {
                icon: Zap,
                title: "Consultoria Tech",
                description: "Análise de infraestrutura, arquitetura de soluções, otimização de processos e estratégias de transformação digital.",
                keywords: ["Arquitetura", "DevOps", "Cloud", "Estratégia"],
                link: "/consultoria-tech"
              }
            ].map((service, index) => (
              <a key={index} href={service.link || "#servicos"} className="block">
                <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10 group h-full">
                  <CardContent className="p-6 space-y-4">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-blue-600/30 transition-all">
                      <service.icon className="h-7 w-7 text-cyan-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white">{service.title}</h4>
                    <p className="text-slate-400 leading-relaxed text-sm">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {service.keywords.map((keyword) => (
                        <span key={keyword} className="text-xs px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Por que escolher a <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">TRB Marketing</span>?
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Expertise Técnica",
                  description: "Equipe especializada com anos de experiência em desenvolvimento e arquitetura de soluções tecnológicas complexas."
                },
                {
                  title: "Metodologia Ágil",
                  description: "Entregas rápidas e iterativas com feedback contínuo, garantindo alinhamento com suas expectativas."
                },
                {
                  title: "Suporte Dedicado",
                  description: "Acompanhamento completo do projeto, desde o planejamento até a implantação e manutenção contínua."
                }
              ].map((item, index) => (
                <div key={index} className="space-y-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tecnologias Section */}
      <section id="tecnologias" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Tecnologias</span> que Dominamos
            </h2>
            <p className="text-slate-400 text-lg">Stack moderno para soluções de alta performance</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                "React", "Next.js", "TypeScript", "Node.js",
                "Python", "PostgreSQL", "MongoDB", "AWS",
                "Docker", "Kubernetes", "GraphQL", "REST APIs"
              ].map((tech) => (
                <div key={tech} className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-cyan-500/50 transition-all text-center">
                  <span className="text-slate-300 font-medium">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Processo Section */}
      <section id="processo" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Nosso <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Processo</span>
            </h2>
          </div>
          <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Descoberta",
                description: "Entendemos profundamente seu negócio, desafios e objetivos estratégicos."
              },
              {
                step: "02",
                title: "Planejamento",
                description: "Definimos arquitetura, tecnologias e cronograma detalhado do projeto."
              },
              {
                step: "03",
                title: "Desenvolvimento",
                description: "Construímos a solução com entregas incrementais e testes contínuos."
              },
              {
                step: "04",
                title: "Implantação",
                description: "Deploy em produção com monitoramento e suporte pós-lançamento."
              }
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <div className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent opacity-50">
                  {item.step}
                </div>
                <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-20 bg-gradient-to-r from-cyan-600 to-blue-700">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Pronto para Transformar seu Negócio?
            </h2>
            <p className="text-xl text-cyan-50">
              Entre em contato e descubra como podemos impulsionar sua empresa com tecnologia de ponta.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                <Mail className="h-5 w-5 mr-2" />
                contato@trbmarketing.com.br
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Phone className="h-5 w-5 mr-2" />
                (11) 99987-2384
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-slate-950">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">TRB Marketing</p>
                <p className="text-xs text-slate-400">Technology Solutions</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="mailto:contato@trbmarketing.com.br" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} TRB Marketing. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
