import { Button } from "@/components/ui/button";
import { Zap, Calendar, Clock, ArrowLeft, Share2, Facebook, Linkedin, Twitter } from "lucide-react";
import { Link, useRoute } from "wouter";
import WhatsAppButton from "@/components/WhatsAppButton";
import Seo, { organizationNode, siteUrl } from "@/components/Seo";

// Dados dos artigos (em produção, viriam de uma API ou CMS)
const articles: Record<string, any> = {
  "ia-reduzir-custos-operacionais": {
    title: "Como a IA pode reduzir custos operacionais em até 40% na sua empresa",
    category: "Inteligência Artificial",
    date: "2025-10-22",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    author: "Equipe TRB Marketing",
    content: `
A **Inteligência Artificial** deixou de ser ficção científica e se tornou uma ferramenta estratégica essencial para empresas que buscam competitividade no mercado atual. Segundo pesquisas recentes, 90% dos profissionais de tecnologia já utilizam IA diariamente, economizando em média duas horas por dia. Mas o impacto vai muito além da produtividade individual: empresas maduras em IA reportam até **85% mais satisfação com o retorno sobre investimento (ROI)**.

Neste artigo, vamos explorar como sua empresa pode implementar soluções de IA para reduzir custos operacionais significativamente, com exemplos práticos e estratégias comprovadas.

## Por que a IA está transformando a gestão de custos?

A Inteligência Artificial permite que empresas automatizem processos repetitivos, otimizem recursos e tomem decisões baseadas em dados com precisão sem precedentes. Diferente de soluções tradicionais, a IA aprende continuamente com os dados, melhorando sua performance ao longo do tempo.

### Principais áreas de impacto:

**1. Automação de processos administrativos**

Tarefas como processamento de documentos, entrada de dados, reconciliação financeira e gestão de inventário podem ser automatizadas com IA. Empresas que implementaram RPA (Robotic Process Automation) combinado com IA reportam redução de até 70% no tempo gasto em processos administrativos.

**2. Otimização de recursos e previsão de demanda**

Algoritmos de machine learning analisam padrões históricos e variáveis externas para prever demanda com alta precisão. Isso permite:
- Redução de estoque parado (economia de até 30% em custos de armazenagem)
- Melhor alocação de recursos humanos
- Compras mais estratégicas e negociações melhores com fornecedores

**3. Manutenção preditiva**

Em setores industriais e de serviços, a IA pode prever falhas em equipamentos antes que elas aconteçam, reduzindo custos com:
- Paradas não planejadas (que custam em média 15-20% da capacidade produtiva)
- Manutenções corretivas emergenciais (3-5x mais caras que preventivas)
- Substituição prematura de equipamentos

**4. Atendimento ao cliente automatizado**

Chatbots e assistentes virtuais com IA podem resolver até 80% das dúvidas comuns dos clientes, reduzindo drasticamente o custo por atendimento enquanto mantêm (ou melhoram) a satisfação do cliente.

## Cases reais de redução de custos com IA

### Indústria: Redução de 42% em custos de manutenção

Uma indústria de manufatura implementou sensores IoT combinados com IA para monitorar equipamentos em tempo real. O sistema prevê falhas com 95% de precisão, permitindo manutenções programadas que reduziram:
- 42% nos custos de manutenção
- 38% no tempo de inatividade não planejado
- 25% no consumo de energia

### Varejo: Economia de R$ 2,5 milhões/ano em estoque

Uma rede de varejo implementou IA para otimizar gestão de estoque e previsão de demanda. Resultados após 12 meses:
- Redução de 35% em produtos com baixo giro
- Diminuição de 28% em perdas por vencimento
- Aumento de 15% na margem de lucro

### Serviços financeiros: 70% de redução em processamento manual

Um banco médio automatizou análise de crédito e processamento de documentos com IA:
- Tempo de análise caiu de 5 dias para 2 horas
- Redução de 70% em custos operacionais da área
- Diminuição de 85% em erros humanos

## Como implementar IA na sua empresa: Passo a passo

### 1. Identifique processos de alto custo

Mapeie os processos que consomem mais recursos (tempo, dinheiro, pessoas). Priorize aqueles que são:
- Repetitivos e baseados em regras
- Intensivos em dados
- Com alto volume de transações
- Propensos a erros humanos

### 2. Comece pequeno: Projetos piloto

Não tente transformar tudo de uma vez. Escolha um processo específico para um projeto piloto:
- Defina métricas claras de sucesso
- Estabeleça um prazo de 3-6 meses
- Documente aprendizados
- Escale gradualmente após validação

### 3. Garanta qualidade dos dados

IA é tão boa quanto os dados que a alimentam. Antes de implementar:
- Limpe e organize seus dados históricos
- Estabeleça processos de governança de dados
- Garanta integração entre sistemas
- Implemente coleta contínua de dados relevantes

### 4. Escolha as ferramentas certas

Existem três caminhos principais:

**Soluções prontas (SaaS)**
- Rápidas de implementar
- Menor investimento inicial
- Limitadas em customização

**Plataformas low-code/no-code**
- Equilíbrio entre flexibilidade e velocidade
- Requerem menos expertise técnica
- Boas para processos específicos

**Desenvolvimento customizado**
- Máxima flexibilidade
- Maior investimento inicial
- Ideal para processos únicos ou estratégicos

### 5. Treine sua equipe

A resistência à mudança é o maior obstáculo. Invista em:
- Treinamento técnico para equipes de TI
- Capacitação de usuários finais
- Comunicação clara sobre benefícios
- Suporte contínuo durante a transição

## Erros comuns a evitar

### ❌ Não definir objetivos claros

Implementar IA "porque todo mundo está fazendo" é receita para fracasso. Defina KPIs específicos e mensuráveis.

### ❌ Subestimar a importância dos dados

Dados ruins = resultados ruins. Invista tempo em qualidade de dados antes de implementar IA.

### ❌ Ignorar a mudança cultural

Tecnologia sozinha não transforma empresas. Prepare sua equipe para trabalhar com IA, não contra ela.

### ❌ Esperar resultados imediatos

IA requer tempo para aprender e otimizar. Tenha paciência e ajuste continuamente.

## Quanto custa implementar IA?

O investimento varia drasticamente conforme o escopo:

**Projetos pequenos (chatbot, automação simples)**
- Investimento: R$ 20.000 - R$ 80.000
- ROI esperado: 6-12 meses

**Projetos médios (otimização de processos, previsão de demanda)**
- Investimento: R$ 100.000 - R$ 500.000
- ROI esperado: 12-18 meses

**Projetos grandes (transformação digital completa)**
- Investimento: R$ 500.000+
- ROI esperado: 18-36 meses

**Importante:** Empresas maduras em IA têm ROI significativamente melhor. O primeiro projeto é sempre o mais desafiador.

## O futuro da IA nas empresas

As tendências para 2025-2026 incluem:

**IA Generativa em processos empresariais**
Além de chatbots, IA generativa está sendo usada para criar relatórios, análises, propostas comerciais e até código.

**Sistemas multiagentes**
Múltiplas IAs especializadas trabalhando em conjunto para resolver problemas complexos.

**IA específica de domínio**
Modelos treinados especificamente para setores (saúde, finanças, manufatura) com performance superior a modelos genéricos.

**Hiperautomação**
Combinação de IA, RPA, machine learning e analytics para automatização end-to-end de processos complexos.

## Conclusão

A Inteligência Artificial não é mais uma opção, mas uma necessidade competitiva. Empresas que adotam IA de forma estratégica estão reduzindo custos operacionais em 30-40%, melhorando a experiência do cliente e liberando suas equipes para focar em atividades de maior valor.

O segredo está em começar pequeno, aprender rápido e escalar gradualmente. Não espere ter tudo perfeito para começar – a jornada de IA é iterativa e os aprendizados ao longo do caminho são tão valiosos quanto os resultados finais.

**Pronto para transformar sua empresa com IA?** Nossa equipe de especialistas pode ajudar você a identificar oportunidades, desenvolver uma estratégia personalizada e implementar soluções que geram resultados reais.
    `
  }
};

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug || "";
  const article = articles[slug];

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Artigo não encontrado</h1>
          <Link href="/blog">
            <Button>Voltar para o Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = article.title;
  const articleDescription = "Descubra como aplicar inteligência artificial à automação, à previsão de demanda e às decisões operacionais com um roteiro responsável de implementação.";
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode,
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: articleDescription,
        datePublished: article.date,
        dateModified: article.date,
        mainEntityOfPage: `${siteUrl}/blog/${slug}`,
        inLanguage: "pt-BR",
        author: { "@id": `${siteUrl}/#organization` },
        publisher: { "@id": `${siteUrl}/#organization` },
        image: article.image,
        isPartOf: { "@id": `${siteUrl}/blog/#blog` },
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      <Seo title={`${article.title} | TRB Marketing`} description={articleDescription} path={`/blog/${slug}`} type="article" schema={articleSchema} />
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
          <Link href="/blog">
            <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao Blog
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
      </div>

      {/* Article Content */}
      <article className="container py-12 -mt-32 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Category Badge */}
          <div className="mb-6">
            <span className="px-4 py-2 rounded-full bg-cyan-500/90 text-white text-sm font-medium">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {article.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-slate-400 mb-8 pb-8 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              <span>{formatDate(article.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>{article.readTime} de leitura</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Por {article.author}</span>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-12">
            <span className="text-slate-400 text-sm">Compartilhar:</span>
            <div className="flex gap-2">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-blue-700 flex items-center justify-center transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: shareTitle, url: shareUrl });
                  }
                }}
                className="h-10 w-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert prose-lg max-w-none">
            <div 
              className="article-content space-y-6 text-slate-300 leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: article.content
                  .split('\n\n')
                  .map((paragraph: string) => {
                    if (paragraph.startsWith('## ')) {
                      return `<h2 class="text-3xl font-bold text-white mt-12 mb-6">${paragraph.slice(3)}</h2>`;
                    } else if (paragraph.startsWith('### ')) {
                      return `<h3 class="text-2xl font-bold text-white mt-8 mb-4">${paragraph.slice(4)}</h3>`;
                    } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                      return `<p class="text-xl font-semibold text-cyan-400 mt-6 mb-3">${paragraph.slice(2, -2)}</p>`;
                    } else if (paragraph.startsWith('- ')) {
                      const items = paragraph.split('\n').map(item => 
                        item.startsWith('- ') ? `<li>${item.slice(2)}</li>` : item
                      ).join('');
                      return `<ul class="list-disc list-inside space-y-2 ml-4">${items}</ul>`;
                    } else if (paragraph.startsWith('❌ ')) {
                      return `<div class="bg-red-500/10 border-l-4 border-red-500 p-4 my-4"><p class="font-semibold text-red-400">${paragraph}</p></div>`;
                    } else {
                      return `<p class="mb-4">${paragraph.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')}</p>`;
                    }
                  })
                  .join('')
              }}
            />
          </div>

          {/* CTA Box */}
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-700">
            <div className="text-center space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Pronto para implementar IA na sua empresa?
              </h3>
              <p className="text-cyan-50 text-lg">
                Nossa equipe de especialistas pode ajudar você a identificar oportunidades e desenvolver soluções personalizadas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/#contato">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                    Falar com Especialista
                  </Button>
                </Link>
                <Link href="/blog">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Ler Mais Artigos
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-slate-950 mt-16">
        <div className="container">
          <div className="text-center text-sm text-slate-400">
            <p>© {new Date().getFullYear()} TRB Marketing. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
