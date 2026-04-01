import {
  Baby,
  Calendar,
  Droplets,
  Heart,
  Hospital,
  Info,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  UserStar,
  Users,
  type LucideIcon,
} from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";

type PageKey = "inicio" | "precisam" | "cadastro" | "informacoes" | "criancas";

type ChildCase = {
  name: string;
  age: number;
  condition: string;
  bloodType: string;
  urgency: string;
};

const navItems: Array<{ key: PageKey; label: string; icon: LucideIcon }> = [
  { key: "inicio", label: "Início", icon: Sparkles },
  { key: "precisam", label: "Precisam", icon: Users },
  { key: "cadastro", label: "Cadastrar", icon: UserStar },
  { key: "informacoes", label: "Informações", icon: Info },
  { key: "criancas", label: "Crianças", icon: Baby },
];

const childCases: ChildCase[] = [
  { name: "Lucas", age: 6, condition: "Leucemia", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Maria", age: 10, condition: "Doença sanguínea", bloodType: "A+", urgency: "Urgente" },
  { name: "Ana Clara", age: 7, condition: "Tratamento oncológico", bloodType: "B+", urgency: "Muito urgente" },
  { name: "João Pedro", age: 9, condition: "Anemia severa", bloodType: "O+", urgency: "Alta prioridade" },
  { name: "Sofia", age: 5, condition: "Cirurgia cardíaca", bloodType: "AB+", urgency: "Urgente" },
  { name: "Miguel", age: 11, condition: "Talassemia", bloodType: "A-", urgency: "Alta prioridade" },
  { name: "Helena", age: 8, condition: "Transplante de medula", bloodType: "B-", urgency: "Urgente" },
  { name: "Davi", age: 12, condition: "Hemofilia", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Lívia", age: 4, condition: "Câncer infantil", bloodType: "AB-", urgency: "Muito urgente" },
  { name: "Enzo", age: 13, condition: "Doença renal crônica", bloodType: "A+", urgency: "Urgente" },
  { name: "Valentina", age: 6, condition: "Anemia falciforme", bloodType: "O+", urgency: "Alta prioridade" },
  { name: "Arthur", age: 7, condition: "Acidente grave", bloodType: "B+", urgency: "Muito urgente" },
  { name: "Isabella", age: 9, condition: "Pós-cirúrgico", bloodType: "A-", urgency: "Urgente" },
  { name: "Theo", age: 5, condition: "Leucemia", bloodType: "O+", urgency: "Muito urgente" },
  { name: "Heloísa", age: 11, condition: "Tratamento imunológico", bloodType: "AB+", urgency: "Urgente" },
  { name: "Benício", age: 8, condition: "Trombocitopenia", bloodType: "B-", urgency: "Alta prioridade" },
  { name: "Rafaela", age: 10, condition: "Anemia aplástica", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Gael", age: 6, condition: "Infecção grave", bloodType: "A+", urgency: "Urgente" },
  { name: "Lorena", age: 7, condition: "Cirurgia de emergência", bloodType: "AB+", urgency: "Muito urgente" },
  { name: "Matheus", age: 12, condition: "Púrpura trombocitopênica", bloodType: "O+", urgency: "Alta prioridade" },
  { name: "Yasmin", age: 5, condition: "Tratamento de câncer", bloodType: "A-", urgency: "Urgente" },
  { name: "Nicolas", age: 9, condition: "Doença hematológica rara", bloodType: "B+", urgency: "Muito urgente" },
  { name: "Cecília", age: 8, condition: "Transfusão contínua", bloodType: "O-", urgency: "Alta prioridade" },
  { name: "Samuel", age: 13, condition: "Trauma grave", bloodType: "AB-", urgency: "Muito urgente" },
  { name: "Lara", age: 6, condition: "Anemia grave", bloodType: "A+", urgency: "Urgente" },
  { name: "Pedro Henrique", age: 11, condition: "Cirurgia ortopédica complexa", bloodType: "B-", urgency: "Alta prioridade" },
  { name: "Manuela", age: 4, condition: "Leucemia linfoide", bloodType: "O+", urgency: "Muito urgente" },
  { name: "Gustavo", age: 10, condition: "Complicação respiratória", bloodType: "AB+", urgency: "Urgente" },
  { name: "Beatriz", age: 8, condition: "Anemia crônica", bloodType: "A+", urgency: "Urgente" },
  { name: "Vitor", age: 7, condition: "Pós-operatório cardíaco", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Alice", age: 6, condition: "Tratamento de medula", bloodType: "B+", urgency: "Alta prioridade" },
  { name: "Caio", age: 12, condition: "Hemorragia interna", bloodType: "AB+", urgency: "Muito urgente" },
  { name: "Clara", age: 9, condition: "Leucemia mieloide", bloodType: "A-", urgency: "Urgente" },
  { name: "Ruan", age: 5, condition: "Doença autoimune", bloodType: "O+", urgency: "Alta prioridade" },
  { name: "Emanuelly", age: 4, condition: "Anemia severa", bloodType: "B-", urgency: "Muito urgente" },
  { name: "Joaquim", age: 11, condition: "Transfusão de plaquetas", bloodType: "AB-", urgency: "Urgente" },
  { name: "Olívia", age: 7, condition: "Doença rara do sangue", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Ravi", age: 10, condition: "Acidente com trauma", bloodType: "A+", urgency: "Alta prioridade" },
  { name: "Melissa", age: 6, condition: "Terapia oncológica", bloodType: "B+", urgency: "Urgente" },
  { name: "Ian", age: 13, condition: "Cirurgia vascular", bloodType: "O+", urgency: "Urgente" },
  { name: "Esther", age: 5, condition: "Deficiência de plaquetas", bloodType: "AB+", urgency: "Alta prioridade" },
  { name: "Henrique", age: 9, condition: "Anemia falciforme", bloodType: "A-", urgency: "Urgente" },
  { name: "Laís", age: 8, condition: "Tratamento contínuo", bloodType: "O-", urgency: "Muito urgente" },
  { name: "Ryan", age: 7, condition: "Infecção generalizada", bloodType: "B+", urgency: "Muito urgente" },
  { name: "Antonella", age: 6, condition: "Pós-transplante", bloodType: "AB-", urgency: "Alta prioridade" },
  { name: "Felipe", age: 12, condition: "Hemofilia grave", bloodType: "O+", urgency: "Urgente" },
  { name: "Aurora", age: 4, condition: "Leucemia aguda", bloodType: "A+", urgency: "Muito urgente" },
  { name: "Bruno", age: 10, condition: "Cirurgia de urgência", bloodType: "B-", urgency: "Alta prioridade" },
];

function UrgencyBadge({ urgency }: { urgency: string }) {
  const variant = urgency.includes("Muito") ? "destructive" : urgency.includes("Alta") ? "secondary" : "outline";
  return <Badge variant={variant}>{urgency}</Badge>;
}

function PageContainer({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-6xl rounded-3xl border border-white/45 bg-white/85 p-5 shadow-xl backdrop-blur-xl md:p-8">
      <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-2 max-w-4xl text-sm text-muted-foreground md:text-base">{subtitle}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

function App() {
  const [activePage, setActivePage] = useState<PageKey>("inicio");

  const page = useMemo(() => {
    if (activePage === "inicio") {
      return (
        <>
          <section className="mx-auto grid w-full max-w-6xl gap-6 rounded-3xl border border-white/45 bg-white/85 p-5 shadow-xl backdrop-blur-xl md:grid-cols-[1.2fr_1fr] md:p-8">
            <div>
              <Badge className="rounded-full bg-primary/12 px-4 py-1 text-primary" variant="outline">
                <Sparkles className="h-3.5 w-3.5" />
                Plataforma solidária moderna
              </Badge>
              <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                Doe sangue, <span className="text-primary">salve vidas</span>, e espalhe esperança.
              </h1>
              <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
                A Missão Vida conecta doadores, hospitais e famílias em poucos cliques, com foco em agilidade, cuidado e
                impacto real.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="rounded-full px-6" onClick={() => setActivePage("cadastro")}>
                  Quero doar agora
                </Button>
                <Button className="rounded-full px-6" onClick={() => setActivePage("informacoes")} variant="outline">
                  Ver orientações
                </Button>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <Card className="gap-2 border-primary/20 py-4">
                  <CardContent className="px-4">
                    <p className="text-xl font-bold text-primary">2.450+</p>
                    <p className="text-xs text-muted-foreground">Doadores ativos</p>
                  </CardContent>
                </Card>
                <Card className="gap-2 border-primary/20 py-4">
                  <CardContent className="px-4">
                    <p className="text-xl font-bold text-primary">690</p>
                    <p className="text-xs text-muted-foreground">Doações no mês</p>
                  </CardContent>
                </Card>
                <Card className="gap-2 border-primary/20 py-4">
                  <CardContent className="px-4">
                    <p className="text-xl font-bold text-primary">24h</p>
                    <p className="text-xs text-muted-foreground">Alerta de urgência</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Card className="relative overflow-hidden border-primary/25 bg-gradient-to-br from-white via-rose-50/70 to-sky-100/60 py-0 shadow-lg">
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-primary/20 blur-2xl" />
              <div className="absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-sky-300/30 blur-2xl" />
              <CardContent className="relative flex min-h-[320px] items-center justify-center p-6 md:p-8">
                <div className="absolute left-6 top-6 rounded-full border border-primary/20 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Heart className="h-3.5 w-3.5" />
                    Símbolo amigável
                  </span>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-xl backdrop-blur">
                  <img alt="Mascote da campanha em pixel art" className="mx-auto h-48 w-48 object-contain md:h-56 md:w-56" src="./mascote-pixel.svg" />
                </div>
              </CardContent>
            </Card>
          </section>

          <PageContainer title="Como funciona" subtitle="Passo a passo simples para começar a ajudar ainda hoje.">
            <div className="grid gap-4 md:grid-cols-4">
              <InfoCard icon={UserStar} title="1. Cadastre-se" subtitle="Preencha seus dados em menos de 2 minutos." />
              <InfoCard icon={Shield} title="2. Faça triagem" subtitle="Nossa equipe valida tudo com segurança." />
              <InfoCard icon={Calendar} title="3. Agende" subtitle="Escolha o melhor dia e horário." />
              <InfoCard icon={Heart} title="4. Doe e transforme" subtitle="Cada doação pode ajudar até 4 vidas." />
            </div>
          </PageContainer>
        </>
      );
    }

    if (activePage === "precisam") {
      return (
        <PageContainer
          title="Quem está precisando agora"
          subtitle="Chamados ativos com prioridade médica. Doações rápidas evitam interrupções nos tratamentos."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard icon={Heart} title="Ana, 8 anos" subtitle="Leucemia • Tipo O- • Urgência máxima" />
            <InfoCard icon={Hospital} title="Carlos, 45 anos" subtitle="Cirurgia cardíaca • Tipo A+ • Prioridade" />
            <InfoCard icon={Droplets} title="Bianca, 29 anos" subtitle="Pós-parto • Tipo B+ • Necessidade imediata" />
            <InfoCard icon={Shield} title="Renato, 62 anos" subtitle="Tratamento oncológico • Tipo AB-" />
            <InfoCard icon={Baby} title="Ravi, 10 anos" subtitle="Trauma pediátrico • Tipo A+ • Alta prioridade" />
            <InfoCard icon={Users} title="Banco em alerta" subtitle="Tipos O- e AB- com estoque crítico nesta semana." />
          </div>
        </PageContainer>
      );
    }

    if (activePage === "cadastro") {
      return (
        <PageContainer
          title="Cadastro de doadores"
          subtitle="Entre para a rede de doação e receba alertas compatíveis com seu tipo sanguíneo."
        >
          <Card className="max-w-2xl py-4">
            <CardContent className="grid gap-4 pt-2">
              <Input placeholder="Nome completo" type="text" />
              <div className="grid gap-4 md:grid-cols-2">
                <Input placeholder="Idade" type="number" />
                <Input placeholder="Cidade" type="text" />
              </div>
              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Selecione o tipo sanguíneo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a+">A+</SelectItem>
                  <SelectItem value="a-">A-</SelectItem>
                  <SelectItem value="b+">B+</SelectItem>
                  <SelectItem value="b-">B-</SelectItem>
                  <SelectItem value="ab+">AB+</SelectItem>
                  <SelectItem value="ab-">AB-</SelectItem>
                  <SelectItem value="o+">O+</SelectItem>
                  <SelectItem value="o-">O-</SelectItem>
                </SelectContent>
              </Select>
              <Button className="w-fit rounded-full px-6">Cadastrar na rede</Button>
            </CardContent>
          </Card>
        </PageContainer>
      );
    }

    if (activePage === "informacoes") {
      return (
        <PageContainer
          title="Informações completas para doação"
          subtitle="Tudo que você precisa saber para doar com segurança, tranquilidade, e confiança."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <InfoListCard
              title="Quem pode doar"
              items={[
                "Ter entre 16 e 69 anos.",
                "Pesar mais de 50 kg.",
                "Estar em boas condições de saúde.",
                "Dormir pelo menos 6 horas na noite anterior.",
                "Levar documento oficial com foto.",
                "Estar hidratado e alimentado.",
              ]}
            />
            <InfoListCard
              title="Quando aguardar para doar"
              items={[
                "Gripe, febre, infecção ativa ou mal-estar.",
                "Tatuagem, piercing ou micropigmentação recente.",
                "Pós-cirurgia, conforme avaliação médica.",
                "Uso de medicamentos com restrição temporária.",
                "Consumo de álcool nas últimas 12 horas.",
                "Vacinação recente, dependendo da vacina.",
              ]}
            />
            <InfoListCard
              title="Cuidados antes e depois"
              items={[
                "Evite alimentos gordurosos por 3 horas antes.",
                "Beba água antes e depois da doação.",
                "Informe todo histórico de saúde na triagem.",
                "Evite esforço físico intenso no mesmo dia.",
                "Se houver tontura, comunique a equipe.",
                "Faça uma refeição leve após doar.",
              ]}
            />
            <InfoListCard
              title="Situações com alta necessidade"
              items={[
                "Leucemia e doenças hematológicas.",
                "Tratamentos oncológicos pediátricos e adultos.",
                "Acidentes com trauma grave.",
                "Partos com hemorragia.",
                "Cirurgias de grande porte.",
                "Transplantes e anemias crônicas.",
              ]}
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <InfoCard icon={Calendar} title="Intervalo entre doações" subtitle="Homens: 60 dias • Mulheres: 90 dias" />
            <InfoCard icon={Phone} title="Atendimento ativo" subtitle="Suporte e orientação todos os dias." />
            <InfoCard icon={Hospital} title="Rede hospitalar" subtitle="Parcerias com hemocentros e hospitais locais." />
          </div>
        </PageContainer>
      );
    }

    return (
      <PageContainer
        title="Crianças que precisam de você"
        subtitle="Lista ampliada de casos pediátricos em acompanhamento. Sua doação mantém tratamentos ativos."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {childCases.map((child) => (
            <Card className="gap-3 py-4" key={child.name}>
              <CardContent className="px-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold md:text-lg">
                    {child.name}, {child.age} anos
                  </h3>
                  <UrgencyBadge urgency={child.urgency} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{child.condition}</p>
                <p className="mt-2 text-sm font-semibold">Tipo sanguíneo: {child.bloodType}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button className="mt-6 rounded-full px-6" onClick={() => setActivePage("cadastro")}>
          Quero ajudar agora
        </Button>
      </PageContainer>
    );
  }, [activePage]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_20%_0%,#fff_0%,#fde7eb_30%,#fbcfe8_58%,#bfdbfe_100%)] px-4 py-6 md:px-8 md:py-8">
      <div className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-sky-300/30 blur-3xl" />

      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/45 bg-white/85 p-4 shadow-xl backdrop-blur-xl">
        <div>
          <p className="text-xl font-black text-primary">Missão Vida</p>
          <p className="text-xs text-muted-foreground">Doe sangue, conecte esperança, salve vidas.</p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/85 px-3 py-2">
          <MapPin className="h-4 w-4 text-primary" />
          <p className="text-xs font-medium">Hemocentros em toda a região</p>
        </div>

        <img alt="Mascote pixel retrô" className="h-14 w-14 rounded-lg border border-border bg-white p-1" src="./mascote-pixel.svg" />
      </header>

      <nav className="mx-auto mt-4 flex w-full max-w-6xl flex-wrap gap-2 rounded-2xl border border-white/45 bg-white/80 p-3 shadow-md backdrop-blur-xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.key;

          return (
            <Button
              className="rounded-xl"
              key={item.key}
              onClick={() => setActivePage(item.key)}
              size="sm"
              variant={isActive ? "default" : "secondary"}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      <div className="mt-4 space-y-4">{page}</div>
    </main>
  );
}

function InfoCard({ icon: Icon, title, subtitle }: { icon: LucideIcon; title: string; subtitle: string }) {
  return (
    <Card className="gap-3 py-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="px-4">
        <div className="mb-2 inline-flex rounded-xl bg-primary/10 p-2 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="text-base font-semibold md:text-lg">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </CardContent>
    </Card>
  );
}

function InfoListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card className="gap-3 py-4">
      <CardHeader className="pb-1">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-6">
        <ul className="list-inside list-disc space-y-1.5 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default App;
