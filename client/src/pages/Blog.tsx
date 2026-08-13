import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Link } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useState } from "react";
import Seo, { organizationNode, siteUrl } from "@/components/Seo";

// Dados de exemplo dos artigos do blog
const blogPosts = [
  {
    id: 1,
    title: "Como a IA pode reduzir custos operacionais em até 40% na sua empresa",
    excerpt: "Descubra como empresas estão usando Inteligência Artificial para automatizar processos, reduzir custos e aumentar a produtividade em até 40%. Casos reais e estratégias práticas.",
    category: "Inteligência Artificial",
    date: "2025-10-22",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    slug: "ia-reduzir-custos-operacionais"
  },
  {
    id: 2,
    title: "API-First: A nova estratégia para integração de sistemas em 2025",
    excerpt: "Entenda por que a abordagem API-First está dominando o mercado e como ela pode transformar a forma como sua empresa integra sistemas e aplicações.",
    category: "Integração",
    date: "2025-10-20",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    slug: "api-first-integracao-sistemas"
  },
  {
    id: 3,
    title: "5 sinais de que sua empresa precisa de um ERP moderno",
    excerpt: "Planilhas desorganizadas? Dados duplicados? Processos manuais? Descubra os sinais claros de que chegou a hora de investir em um sistema ERP integrado.",
    category: "ERP",
    date: "2025-10-18",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    slug: "sinais-empresa-precisa-erp"
  },
  {
    id: 4,
    title: "Migração para nuvem: Guia completo para empresas brasileiras",
    excerpt: "Um guia passo a passo para migrar sua infraestrutura para a nuvem com segurança, reduzindo custos e aumentando a escalabilidade do seu negócio.",
    category: "Cloud Computing",
    date: "2025-10-15",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    slug: "migracao-nuvem-guia-completo"
  },
  {
    id: 5,
    title: "Transformação digital: Por onde começar na sua empresa?",
    excerpt: "Transformação digital vai além de tecnologia. Descubra o passo a passo para iniciar a jornada de transformação com foco em pessoas, processos e resultados.",
    category: "Transformação Digital",
    date: "2025-10-12",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
    slug: "transformacao-digital-por-onde-comecar"
  },
  {
    id: 6,
    title: "React 19: Novidades e quando migrar seu projeto",
    excerpt: "Conheça as principais novidades do React 19, incluindo Server Components, Actions e melhorias de performance. Vale a pena migrar agora?",
    category: "Desenvolvimento Web",
    date: "2025-10-10",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    slug: "react-19-novidades-migracao"
  }
];

const categories = ["Todos", "Inteligência Artificial", "Integração", "ERP", "Cloud Computing", "Transformação Digital", "Desenvolvimento Web"];

const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationNode,
    {
      "@type": "Blog",
      "@id": `${siteUrl}/blog/#blog`,
      url: `${siteUrl}/blog`,
      name: "Insights sobre Tecnologia | TRB Marketing",
      description: "Conteúdos da TRB Marketing sobre IA, ERP, integração de sistemas, cloud e desenvolvimento web.",
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "Todos" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title="Blog de Tecnologia, ERP e IA para Empresas | TRB Marketing" description="Insights práticos sobre inteligência artificial, integração de sistemas, ERP, desenvolvimento web e transformação digital para empresas." path="/blog" schema={blogSchema} />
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
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Home</a>
            </Link>
            <Link href="/blog">
              <a className="text-sm text-cyan-400 font-medium">Blog</a>
            </Link>
          </nav>
          <Link href="/#contato">
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 border-0">
              Contato
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
              <Zap className="h-4 w-4" />
              <span>Blog TRB Marketing</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Insights sobre{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Tecnologia
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Artigos, tutoriais e tendências sobre desenvolvimento web, integração de sistemas, cloud computing e transformação digital.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto pt-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar artigos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-slate-900/50">
        <div className="container">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                    : "bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 flex-1">
        <div className="container">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-slate-400">Nenhum artigo encontrado.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <a className="block group">
                    <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all h-full overflow-hidden">
                      {/* Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="px-3 py-1 rounded-full bg-cyan-500/90 text-white text-xs font-medium">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      <CardContent className="p-6 space-y-4">
                        {/* Meta Info */}
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{formatDate(post.date)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>

                        {/* Read More */}
                        <div className="flex items-center gap-2 text-cyan-400 font-medium text-sm group-hover:gap-3 transition-all">
                          <span>Ler mais</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-blue-700">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Precisa de ajuda com tecnologia?
            </h2>
            <p className="text-xl text-cyan-50">
              Nossa equipe está pronta para transformar os desafios da sua empresa em soluções inovadoras.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/#contato">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                  Falar com Especialista
                </Button>
              </Link>
              <Link href="/">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Conhecer Serviços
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
