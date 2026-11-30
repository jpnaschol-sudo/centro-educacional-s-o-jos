import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BookOpen, Sprout, HeartHandshake, Star, GraduationCap, Phone, Mail, MapPin,
  Instagram, MessageCircle, Menu, X, ArrowRight, Clock, Sun, Moon,
} from "lucide-react";
import logo from "@/assets/cesj-logo.png";
import hero from "@/assets/hero-classroom.jpg";
import infantil from "@/assets/infantil.jpg";
import fundamental from "@/assets/fundamental.jpg";
import gProject from "@/assets/gallery-project.jpg";
import gArt from "@/assets/gallery-art.jpg";
import uniforme from "@/assets/uniforme.jpg";
import videoMatricula from "@/assets/videos/cesj-matricula-aberta.mp4.asset.json";
import videoPoster from "@/assets/videos/cesj-matricula-aberta-poster.jpg.asset.json";

// Dados editáveis da escola
const SCHOOL = {
  name: "Centro Educacional São José",
  phone: "(85) 3232-1541",
  phoneHref: "tel:+558532321541",
  whatsapp: "https://wa.me/558532321541?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20matr%C3%ADculas.",
  email: "centroeduc.saojose@gmail.com",
  address: "Rua Boa Noite, 149, Montese, Fortaleza – CE",
  instagram: "@centroeduc.saojose",
  instagramUrl: "https://www.instagram.com/centroeduc.saojose/",
  hours: {
    days: "Segunda a sexta",
    morning: "7h às 11h",
    afternoon: "13h às 17h",
  },
};
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent("Rua Boa Noite, 149, Montese, Fortaleza - CE")}&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Rua Boa Noite, 149, Montese, Fortaleza - CE")}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro Educacional São José | Escola no Montese, Fortaleza" },
      { name: "description", content: "Há mais de 50 anos construindo caminhos de aprendizagem. Educação Infantil e Ensino Fundamental em Fortaleza – CE. Segunda a sexta, manhã 7h às 11h e tarde 13h às 17h. Fale conosco sobre matrículas." },
      { property: "og:title", content: "Centro Educacional São José" },
      { property: "og:description", content: "Educação que transforma, valores que acompanham para toda a vida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["Sobre", "#sobre"], ["Ensino", "#ensino"], ["Proposta", "#proposta"],
  ["Galeria", "#galeria"], ["Vídeos", "#videos"], ["Matrículas", "#matriculas"],
  ["Horários", "#horarios"], ["Contato", "#contato"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-wide transition-all hover:-translate-y-0.5";
const btnGold = `${btn} bg-gold text-navy shadow-soft hover:brightness-105`;
const btnPrimary = `${btn} bg-primary text-primary-foreground shadow-soft hover:brightness-110`;
const btnOutline = `${btn} border-2 border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground hover:text-navy`;

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary"><span className="h-0.5 w-8 rounded bg-gold" />{children}</p>;
}

function Index() {
  useReveal();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* Cabeçalho */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? "bg-card/95 shadow-soft backdrop-blur" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <img src={logo} alt="Logo CESJ" width={48} height={48} className="h-11 w-11 shrink-0 sm:h-12 sm:w-12" />
            <span className={`min-w-0 leading-tight ${scrolled || open ? "text-navy" : "text-primary-foreground"}`}>
              <span className="block text-[11px] font-semibold uppercase tracking-widest opacity-80">Centro Educacional</span>
              <span className="block truncate font-display text-lg font-bold">São José</span>
            </span>
          </a>
          <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className={`text-[13px] font-semibold transition-colors hover:text-gold xl:text-sm ${scrolled ? "text-navy" : "text-primary-foreground"}`}>{l}</a>
            ))}
            <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" className={`${btnGold} hidden px-5 py-2.5 xl:inline-flex`}>Matrículas</a>
          </nav>
          <button aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)} className={`rounded-full p-2 lg:hidden ${scrolled || open ? "text-navy" : "text-primary-foreground"}`}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="border-t border-border bg-card px-4 pb-6 pt-2 lg:hidden">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-border py-3.5 font-semibold text-navy">{l}</a>
            ))}
            <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" className={`${btnGold} mt-5 w-full`}><MessageCircle className="h-4 w-4" />Falar no WhatsApp</a>
          </nav>
        )}
      </header>

      {/* Início */}
      <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden">
        <img src={hero} alt="Alunos do CESJ com a farda da escola em sala de aula" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pt-24">
          <div className="text-primary-foreground">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" /> Há mais de 50 anos em Fortaleza
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Educação que transforma, <span className="text-gold">valores que acompanham</span> para toda a vida.
            </h1>
            <p className="mt-6 max-w-xl text-base text-primary-foreground/85 sm:text-lg">
              Há mais de 50 anos construindo caminhos de aprendizagem, desenvolvimento e novas oportunidades.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#sobre" className={btnGold}>CONHEÇA NOSSA ESCOLA <ArrowRight className="h-4 w-4" /></a>
              <a href="#contato" className={btnOutline}>FALE CONOSCO</a>
            </div>
          </div>
          <div className="relative mx-auto w-56 sm:w-72 lg:w-full lg:max-w-md">
            <div className="absolute inset-[-8%] rounded-full bg-gold/30 blur-3xl" />
            <img src={logo} alt="Coruja, mascote oficial do Centro Educacional São José" className="animate-floaty relative w-full drop-shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="relative scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
          <div className="reveal relative">
            <img src={fundamental} alt="Alunos do Centro Educacional São José com a farda da escola" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
            <div className="absolute -bottom-8 -right-3 flex items-center gap-3 rounded-2xl bg-card p-4 pr-6 shadow-soft sm:-right-8">
              <img src={logo} alt="" className="h-14 w-14" loading="lazy" />
              <div><p className="font-display text-3xl font-bold text-primary">+50</p><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">anos de história</p></div>
            </div>
          </div>
          <div className="reveal mt-6 lg:mt-0">
            <Eyebrow>Sobre a escola</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Uma história dedicada à educação</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Há mais de cinco décadas, o Centro Educacional São José dedica-se à educação, ao desenvolvimento e à formação de crianças, valorizando o aprendizado, o respeito e a construção de conhecimentos.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <img src={infantil} alt="Crianças da Educação Infantil com a farda da escola" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              <img src={gArt} alt="Aula de artes com alunos usando a farda" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Ensino */}
      <section id="ensino" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Ensino</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Etapas de ensino</h2>
            <p className="mt-4 text-muted-foreground">Acompanhando cada fase do crescimento com cuidado e dedicação.</p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {[
              { t: "Educação Infantil", img: infantil, d: "Os primeiros passos da vida escolar, em um ambiente acolhedor que estimula a curiosidade, a convivência e o aprendizado." },
              { t: "Ensino Fundamental", img: fundamental, d: "Uma etapa de construção de conhecimentos, autonomia e valores, preparando cada aluno para novos desafios." },
            ].map((c) => (
              <article key={c.t} className="reveal group overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="overflow-hidden"><img src={c.img} alt={c.t} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="p-7 sm:p-8">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/25 text-primary"><GraduationCap /></div>
                  <h3 className="font-display text-2xl font-bold text-navy">{c.t}</h3>
                  <p className="mt-3 text-muted-foreground">{c.d}</p>
                  <a href="#contato" className={`${btnPrimary} mt-6`}>SAIBA MAIS <ArrowRight className="h-4 w-4" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Proposta */}
      <section id="proposta" className="relative scroll-mt-24 overflow-hidden bg-navy py-20 text-primary-foreground sm:py-28">
        <img src={logo} alt="" aria-hidden className="pointer-events-none absolute -right-24 -top-24 w-80 opacity-[0.07] sm:w-[28rem]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <div className="reveal max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold"><span className="h-0.5 w-8 rounded bg-gold" />Nossa proposta</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">O que nos guia todos os dias</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { i: BookOpen, t: "Aprendizagem", d: "Construção de conhecimentos com significado." },
              { i: Sprout, t: "Desenvolvimento", d: "Crescimento integral de cada criança." },
              { i: HeartHandshake, t: "Respeito", d: "Convivência baseada em valores." },
              { i: Star, t: "Dedicação", d: "Compromisso com cada aluno e família." },
              { i: GraduationCap, t: "Formação educacional", d: "Bases sólidas para o futuro." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="reveal rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy"><Icon className="h-6 w-6" /></div>
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div><Eyebrow>Galeria</Eyebrow><h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Nosso dia a dia</h2></div>
            <p className="max-w-sm text-sm text-muted-foreground">Um pouco do nosso dia a dia, com os alunos usando a farda do CESJ.</p>
          </div>
          <div className="mt-12 grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4">
            {[
              { s: hero, a: "Atividade em sala de aula", c: "col-span-2 row-span-2" },
              { s: gProject, a: "Projeto de ciências", c: "" },
              { s: gArt, a: "Aula de artes", c: "" },
              { s: infantil, a: "Educação Infantil", c: "" },
              { s: fundamental, a: "Momento de leitura", c: "" },
            ].map((g) => (
              <figure key={g.a} className={`reveal group relative overflow-hidden rounded-3xl ${g.c}`}>
                <img src={g.s} alt={g.a} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy/80 to-transparent p-4 text-sm font-semibold text-primary-foreground">{g.a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Vídeos */}
      <section id="videos" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_auto]">
          <div className="reveal">
            <Eyebrow>Vídeos</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Matrículas abertas no CESJ</h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Veja o recado da nossa escola: um pouco do nosso jeito de ensinar, de acolher e de acompanhar cada família.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#contato" className={btnPrimary}>FALE CONOSCO <ArrowRight className="h-4 w-4" /></a>
              <a href={SCHOOL.instagramUrl} target="_blank" rel="noreferrer" className={`${btn} border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground`}><Instagram className="h-4 w-4" />VER MAIS NO INSTAGRAM</a>
            </div>
          </div>
          <div className="reveal mx-auto">
            <div className="rounded-[2.2rem] border-[10px] border-navy bg-navy p-1 shadow-soft">
              <video
                controls
                playsInline
                preload="none"
                poster={videoPoster.url}
                src={videoMatricula.url}
                aria-label="Vídeo do Centro Educacional São José: matrículas abertas"
                className="aspect-[9/16] w-[250px] rounded-[1.7rem] bg-navy object-cover sm:w-[290px]"
              />
            </div>
            <p className="mt-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Duração: 39 segundos</p>
          </div>
        </div>
      </section>

      {/* Uniforme */}
      <section id="uniforme" className="scroll-mt-24 bg-secondary py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 md:grid-cols-2">
          <img src={uniforme} alt="Farda do Centro Educacional São José: camiseta branca com gola redonda e mangas com linha azul" loading="lazy" className="reveal w-full rounded-3xl shadow-soft" />
          <div className="reveal">
            <Eyebrow>Nossa farda</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Orgulho de vestir o CESJ</h2>
            <p className="mt-5 text-lg text-muted-foreground">Camiseta branca com o brasão da coruja, gola redonda com detalhe azul e mangas com uma linha azul.</p>
          </div>
        </div>
      </section>

      {/* Matrículas */}
      <section id="matriculas" className="scroll-mt-24 px-5 py-20 sm:px-6 sm:py-28">
        <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-primary-foreground shadow-soft sm:px-14">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-gold/25 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">Matrículas</p>
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Prepare seu filho para um futuro cheio de possibilidades!</h2>
              <p className="mt-5 max-w-xl text-primary-foreground/85">Conheça nossa escola e descubra uma jornada de aprendizado, desenvolvimento e novas experiências.</p>
              <a href="#contato" className={`${btnGold} mt-8`}>ENTRE EM CONTATO <ArrowRight className="h-4 w-4" /></a>
            </div>
            <img src={logo} alt="Mascote coruja do CESJ" loading="lazy" className="animate-floaty mx-auto w-40 drop-shadow-2xl sm:w-56" />
          </div>
        </div>
      </section>

      {/* Horários */}
      <section id="horarios" className="scroll-mt-24 bg-secondary py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <div className="reveal text-center">
            <Eyebrow>Horários</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Horários de funcionamento</h2>
            <p className="mt-3 font-semibold text-primary">{SCHOOL.hours.days}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              { i: Sun, t: "Manhã", h: SCHOOL.hours.morning },
              { i: Moon, t: "Tarde", h: SCHOOL.hours.afternoon },
            ].map(({ i: Icon, t, h }) => (
              <div key={t} className="reveal flex items-center gap-5 rounded-3xl bg-card p-6 shadow-soft sm:p-8">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gold/25 text-primary"><Icon className="h-7 w-7" /></span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t}</p>
                  <p className="font-display text-2xl font-bold text-navy sm:text-3xl">{h}</p>
                  <p className="text-sm font-semibold text-primary">{SCHOOL.hours.days}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="scroll-mt-24 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="reveal mx-auto max-w-2xl text-center">
            <Eyebrow>Contato</Eyebrow>
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Fale conosco</h2>
            <p className="mt-4 text-muted-foreground">Estamos prontos para receber você e sua família.</p>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="reveal space-y-4">
              {[
                { i: Phone, l: "Telefone", v: SCHOOL.phone, h: SCHOOL.phoneHref },
                { i: Mail, l: "E-mail", v: SCHOOL.email, h: `mailto:${SCHOOL.email}` },
                { i: MapPin, l: "Endereço", v: SCHOOL.address, h: MAP_LINK },
              ].map(({ i: Icon, l, v, h }) => (
                <a key={l} href={h} target={l === "Endereço" ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-soft">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0"><span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">{l}</span><span className="block break-words font-semibold text-navy">{v}</span></span>
                </a>
              ))}
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"><Clock className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">Horários · {SCHOOL.hours.days}</span>
                  <span className="block font-semibold text-navy">Manhã {SCHOOL.hours.morning} · Tarde {SCHOOL.hours.afternoon}</span>
                </span>
              </div>
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" className={btnGold}><MessageCircle className="h-4 w-4" />WhatsApp</a>
                <a href={SCHOOL.phoneHref} className={btnPrimary}><Phone className="h-4 w-4" />Ligar</a>
                <a href={`mailto:${SCHOOL.email}`} className={`${btn} border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground`}><Mail className="h-4 w-4" />E-mail</a>
              </div>
            </div>
            <div className="reveal overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe title="Mapa: Rua Boa Noite, 149, Montese, Fortaleza – CE" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full lg:h-full lg:min-h-[420px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="bg-secondary py-20">
        <div className="reveal mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
          <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft"><Instagram className="h-8 w-8" /></div>
          <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">Siga a gente no Instagram</h2>
          <p className="mt-3 text-lg font-semibold text-primary">{SCHOOL.instagram}</p>
          <p className="mt-2 max-w-md text-muted-foreground">Acompanhe as novidades, eventos e o dia a dia da nossa escola.</p>
          <a href={SCHOOL.instagramUrl} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8`}>ACOMPANHE NOSSO INSTAGRAM</a>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="bg-navy pt-16 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 sm:px-6 md:grid-cols-3">
          <div className="flex items-center gap-4">
            <img src={logo} alt="Logo CESJ" loading="lazy" className="h-20 w-20" />
            <p className="font-display text-xl font-bold">{SCHOOL.name}</p>
          </div>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li><a href={SCHOOL.phoneHref} className="flex gap-2 hover:text-gold"><Phone className="h-4 w-4 shrink-0" />{SCHOOL.phone}</a></li>
            <li><a href={`mailto:${SCHOOL.email}`} className="flex gap-2 break-all hover:text-gold"><Mail className="h-4 w-4 shrink-0" />{SCHOOL.email}</a></li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" />{SCHOOL.address}</li>
            <li><a href={SCHOOL.instagramUrl} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-gold"><Instagram className="h-4 w-4 shrink-0" />{SCHOOL.instagram}</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0" />{SCHOOL.hours.days} · Manhã {SCHOOL.hours.morning} · Tarde {SCHOOL.hours.afternoon}</li>
          </ul>
          <nav className="grid grid-cols-2 gap-2 text-sm text-primary-foreground/80">
            {NAV.map(([l, h]) => <a key={h} href={h} className="hover:text-gold">{l}</a>)}
          </nav>
        </div>
        <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} {SCHOOL.name}. Todos os direitos reservados.
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a href={SCHOOL.whatsapp} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy shadow-soft transition-transform hover:scale-110">
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
