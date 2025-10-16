import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageCircle, Calendar, CheckCircle, Instagram, Mail, Phone } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header/Navigation */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-semibold text-foreground">Aline Saleh</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
            <a href="#servicos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Serviços</a>
            <a href="#como-funciona" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Como Funciona</a>
            <a href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contato</a>
          </nav>
          <Button asChild className="hidden md:inline-flex">
            <a href="#contato">Agendar Consulta</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-accent/30 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Heart className="h-4 w-4" />
              <span>Psicóloga CRP XX/XXXXX</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Aline Saleh
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground font-light">
              Terapia Online e Presencial
            </p>
            <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
              Um espaço seguro e acolhedor para você se conhecer melhor, superar desafios e construir uma vida mais equilibrada e significativa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" asChild className="text-base">
                <a href="#contato">Agendar Consulta</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base">
                <a href="#sobre">Saiba Mais</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Sobre Mim</h3>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <p className="text-foreground/90 leading-relaxed">
                  Olá! Sou Aline Saleh, psicóloga com formação em Psicologia Clínica e especialização em Terapia Cognitivo-Comportamental. Minha missão é oferecer um espaço de escuta ativa, acolhimento e transformação.
                </p>
                <p className="text-foreground/90 leading-relaxed">
                  Acredito que cada pessoa possui recursos internos para lidar com seus desafios. Meu papel é auxiliar você a descobrir e fortalecer esses recursos, promovendo autoconhecimento e bem-estar emocional.
                </p>
                <p className="text-foreground/90 leading-relaxed">
                  Trabalho com uma abordagem humanizada e baseada em evidências científicas, respeitando a singularidade de cada indivíduo e seu tempo de processo terapêutico.
                </p>
              </div>
              <div className="bg-muted/50 rounded-2xl aspect-square flex items-center justify-center">
                <div className="text-center p-8">
                  <Heart className="h-20 w-20 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground italic">
                    "A terapia é um encontro entre duas pessoas que se comprometem com a transformação."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Serviços</h3>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Atendimento personalizado para suas necessidades, com flexibilidade e acolhimento.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">Terapia Individual</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Atendimento personalizado para trabalhar questões como ansiedade, depressão, autoestima, relacionamentos e autoconhecimento.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">Terapia Online</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Atendimento por videochamada com a mesma qualidade e eficácia da terapia presencial, no conforto da sua casa.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">Acolhimento</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Espaço seguro e livre de julgamentos, onde você pode ser quem realmente é e trabalhar suas questões com respeito e empatia.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 max-w-3xl mx-auto">
            <Card className="bg-accent/50 border-accent">
              <CardContent className="p-8">
                <h4 className="text-xl font-semibold text-foreground mb-4">Principais áreas de atuação:</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Ansiedade e estresse",
                    "Depressão e tristeza",
                    "Autoestima e autoconhecimento",
                    "Relacionamentos interpessoais",
                    "Luto e perdas",
                    "Transições de vida",
                    "Desenvolvimento pessoal",
                    "Questões familiares"
                  ].map((area) => (
                    <div key={area} className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/90">{area}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="como-funciona" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Como Funciona</h3>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Entre em Contato",
                description: "Envie uma mensagem pelo WhatsApp ou Instagram para agendar sua primeira consulta."
              },
              {
                step: "2",
                title: "Primeira Sessão",
                description: "Conheceremos suas necessidades e expectativas em um ambiente acolhedor e confidencial."
              },
              {
                step: "3",
                title: "Plano Terapêutico",
                description: "Juntos, definiremos objetivos e a frequência das sessões mais adequada para você."
              },
              {
                step: "4",
                title: "Acompanhamento",
                description: "Sessões regulares para trabalhar suas questões e promover transformações significativas."
              }
            ].map((item) => (
              <div key={item.step} className="text-center space-y-3">
                <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Entre em Contato</h3>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Estou à disposição para esclarecer dúvidas e agendar sua consulta. Escolha a forma de contato que preferir.
            </p>
          </div>
          <div className="max-w-3xl mx-auto grid md:grid-cols-3 gap-6">
            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Phone className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">WhatsApp</h4>
                  <Button variant="outline" asChild className="w-full">
                    <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
                      Enviar Mensagem
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Instagram className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Instagram</h4>
                  <Button variant="outline" asChild className="w-full">
                    <a href="https://instagram.com/Alinesaleh.terapia" target="_blank" rel="noopener noreferrer">
                      @alinesaleh.terapia
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-6 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Mail className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">E-mail</h4>
                  <Button variant="outline" asChild className="w-full">
                    <a href="mailto:contato@alinesaleh.com.br">
                      Enviar E-mail
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 bg-card/50">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Aline Saleh - Psicóloga CRP XX/XXXXX</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://instagram.com/Alinesaleh.terapia" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="mailto:contato@alinesaleh.com.br" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

