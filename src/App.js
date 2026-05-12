import { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Zap,
  BarChart2,
  Lock,
  Eye,
  AlertTriangle,
  ChevronRight,
  Menu,
  X,
  Terminal,
  Wifi,
  Globe,
  CheckCircle,
  ArrowRight,
  Cpu,
  Database,
  Key,
  UserCheck,
  FileWarning,
  Smartphone,
} from 'lucide-react';

import logoImg from './TrustTech.png';

/* ─── Utility: simple scroll-reveal hook ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Animated counter ─── */
function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  const [ref, visible] = useReveal();
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(t);
      } else setVal(start);
    }, 20);
    return () => clearInterval(t);
  }, [visible, target]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ─── Scan line overlay ─── */
function ScanLines() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.025]">
      <div
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(95, 139, 29, 0.26) 2px, rgba(173,255,47,0.5) 3px)',
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
}

/* ─── Particle grid background ─── */
function GridBg() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
          linear-gradient(rgba(173,255,47,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(173,255,47,0.04) 1px, transparent 1px)
        `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        }}
      />
    </div>
  );
}

/* ─── Glitch text ─── */
function GlitchText({ text, className = '' }) {
  return (
    <span
      className={`relative inline-block ${className}`}
      style={{ fontFamily: "'Syne', sans-serif" }}>
      {text}
      <span
        aria-hidden
        className="absolute inset-0 opacity-0 text-[#ADFF2F]"
        style={{
          animation: 'glitch1 4s infinite',
          clipPath: 'polygon(0 20%,100% 20%,100% 40%,0 40%)',
          left: '2px',
        }}>
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 opacity-0 text-[#0ff]"
        style={{
          animation: 'glitch2 4s infinite 0.5s',
          clipPath: 'polygon(0 60%,100% 60%,100% 75%,0 75%)',
          left: '-2px',
        }}>
        {text}
      </span>
    </span>
  );
}

/* ─── Nav ─── */
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const links = ['Главная', 'Экстренная помощь', 'Аналитика', 'Инструменты'];
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-[#ADFF2F]/10' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-16 h-16 flex items-center justify-center">
              {/* Свечение */}
              <div className="absolute inset-0 rounded-lg bg-[#ADFF2F] opacity-20 blur-md" />

              {/* Логотип */}
              <img
                src={logoImg}
                alt="TrustTech Logo"
                className="relative z-10 w-full h-full object-contain"
              />
            </div>
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              Trust<span className="text-[#ADFF2F]">Tech</span>
            </span>
          </div>
        </div>
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l, i) => (
            <a
              key={i}
              href="#"
              className="px-4 py-2 text-sm text-gray-400 hover:text-[#ADFF2F] transition-colors rounded-lg hover:bg-[#ADFF2F]/5">
              {l}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <button className="relative px-5 py-2.5 text-sm font-semibold text-black bg-[#ADFF2F] rounded-full hover:bg-[#c8ff6a] transition-all duration-200 shadow-[0_0_20px_rgba(173,255,47,0.4)] hover:shadow-[0_0_30px_rgba(173,255,47,0.6)]">
            Связаться
          </button>
        </div>
        {/* Mobile */}
        <button className="md:hidden text-gray-400" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-black/95 border-t border-[#ADFF2F]/10 px-6 py-4 flex flex-col gap-2">
          {links.map((l, i) => (
            <a
              key={i}
              href="#"
              className="py-2 text-gray-400 hover:text-[#ADFF2F] transition-colors text-sm">
              {l}
            </a>
          ))}
          <button className="mt-2 px-5 py-2.5 text-sm font-semibold text-black bg-[#ADFF2F] rounded-full">
            Связаться
          </button>
        </div>
      )}
    </header>
  );
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden">
      <GridBg />
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(108, 167, 20, 0.58) 0%, transparent 70%)',
        }}
      />
      {/* Badge */}
      <div
        className="relative mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#ADFF2F]/30 bg-[#ADFF2F]/5 text-[#ADFF2F] text-xs font-mono"
        style={{ animation: 'fadeUp 0.9s ease both' }}>
        <span className="w-1.5 h-1.5 rounded-full bg-[#ADFF2F] animate-pulse" />
        Система активна — угрозы отслеживаются в реальном времени
      </div>
      {/* Headline */}
      <h1
        className="relative text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 max-w-4xl"
        style={{ animation: 'fadeUp 0.7s ease 0.1s both', fontFamily: "'Syne', sans-serif" }}>
        <GlitchText text="Trust Tech" /> —<br />
        <span className="text-[#ADFF2F]">Ваша крепость</span>
        <br />в цифровом мире
      </h1>
      {/* Sub */}
      <p
        className="relative text-gray-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-10"
        style={{ animation: 'fadeUp 0.7s ease 0.2s both', fontFamily: "'DM Sans', sans-serif" }}>
        Информационная площадка для обучения безопасному поведению в сети. Сайт содержит материалы о
        видах угроз, способах защиты и практические рекомендации для пользователей.
      </p>
      {/* CTAs */}
      <div
        className="relative flex flex-wrap gap-4 justify-center"
        style={{ animation: 'fadeUp 0.7s ease 0.3s both' }}>
        <button className="group flex items-center gap-2 px-7 py-3.5 bg-[#ADFF2F] text-black text-sm font-bold rounded-full shadow-[0_0_30px_rgba(173,255,47,0.35)] hover:shadow-[0_0_45px_rgba(173,255,47,0.55)] transition-all duration-300">
          Начать обучение
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
        <button className="flex items-center gap-2 px-7 py-3.5 border border-[#ADFF2F]/30 text-[#ADFF2F] text-sm font-semibold rounded-full hover:bg-[#ADFF2F]/5 transition-colors">
          <Eye size={15} />
          Проверить угрозы
        </button>
      </div>
      {/* Stats row */}
      <div
        className="relative mt-20 grid grid-cols-3 gap-8 max-w-xl w-full"
        style={{ animation: 'fadeUp 0.7s ease 0.45s both' }}>
        {[
          { val: 25, suf: '+', label: 'Угроз нейтрализовано' },
          { val: 87, suf: '%', label: 'Точность обнаружения' },
          { val: 35, suf: '+', label: 'Защищённых пользователей' },
        ].map(({ val, suf, label }, i) => (
          <div key={i} className="text-center">
            <div
              className="text-2xl sm:text-3xl font-black text-[#ADFF2F]"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              <Counter target={val} suffix={suf} />
            </div>
            <div
              className="text-xs text-gray-500 mt-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {label}
            </div>
          </div>
        ))}
      </div>
      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
        <div
          className="w-px h-10 bg-gradient-to-b from-transparent to-[#ADFF2F]"
          style={{ animation: 'pulse 2s infinite' }}
        />
      </div>
    </section>
  );
}

/* ─── Card component ─── */
function Card({ icon: Icon, title, desc, tag, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className="group relative rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm p-6 hover:border-[#ADFF2F]/25 transition-all duration-500 overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms, border-color 0.3s ease`,
      }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(173,255,47,0.06) 0%, transparent 70%)',
        }}
      />
      {tag && (
        <span className="inline-flex mb-4 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border border-[#ADFF2F]/30 text-[#ADFF2F] bg-[#ADFF2F]/5">
          {tag}
        </span>
      )}
      <div className="w-11 h-11 rounded-xl bg-[#ADFF2F]/10 border border-[#ADFF2F]/20 flex items-center justify-center mb-5 group-hover:bg-[#ADFF2F]/15 transition-colors">
        <Icon size={20} className="text-[#ADFF2F]" />
      </div>
      <h3
        className="text-white font-bold text-base mb-2"
        style={{ fontFamily: "'Syne', sans-serif" }}>
        {title}
      </h3>
      <p
        className="text-gray-500 text-sm leading-relaxed"
        style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {desc}
      </p>
      <div className="mt-5 flex items-center gap-1 text-[#ADFF2F] text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
        Подробнее <ChevronRight size={12} />
      </div>
    </div>
  );
}

/* ─── Modules section ─── */
function Modules() {
  const [ref, visible] = useReveal();
  const cards = [
    {
      icon: AlertTriangle,
      title: 'Модуль экстренного реагирования',
      tag: 'СРОЧНО',
      desc: 'Чёткие алгоритмы действий при обнаружении признаков взлома или попытки кражи данных. Пошаговые инструкции для немедленного реагирования.',
      delay: 0,
    },
    {
      icon: BarChart2,
      title: 'Аналитический блок',
      tag: '2025–2026',
      desc: 'Детальный разбор актуальных схем мошенничества: социальная инженерия, фишинг, дипфейки. Актуальная база угроз с примерами и разбором.',
      delay: 100,
    },
    {
      icon: UserCheck,
      title: 'Блок самопроверки',
      tag: 'ИНТЕРАКТИВ',
      desc: 'Интерактивные элементы, обучающие отличать реальные уведомления сервисов от поддельных сообщений злоумышленников.',
      delay: 200,
    },
    {
      icon: Lock,
      title: 'База превентивных мер',
      tag: 'ЗАЩИТА',
      desc: 'Инструкции по глубокой настройке приватности в социальных сетях и мессенджерах. Пошаговые гайды для всех платформ.',
      delay: 300,
    },
  ];
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            transition: 'all 0.6s ease',
          }}>
          <div className="inline-flex items-center gap-2 text-[#ADFF2F] text-xs font-mono mb-4 px-3 py-1 rounded-full border border-[#ADFF2F]/20 bg-[#ADFF2F]/5">
            <Cpu size={11} />
            ОСНОВНЫЕ МОДУЛИ
          </div>
          <h2
            className="text-3xl sm:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Ваш арсенал
            <br />
            <span className="text-[#ADFF2F]">кибербезопасности</span>
          </h2>
          <p
            className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Четыре ключевых модуля для полной защиты вашего цифрового присутствия.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <Card key={i} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Threat types section ─── */
function Threats() {
  const [ref, visible] = useReveal();
  const threats = [
    { icon: Globe, name: 'Фишинг', level: 92, color: '#ff4444' },
    { icon: FileWarning, name: 'Социальная инженерия', level: 85, color: '#ff8800' },
    { icon: Eye, name: 'Дипфейки', level: 73, color: '#ffcc00' },
    { icon: Wifi, name: 'Перехват трафика', level: 61, color: '#ADFF2F' },
    { icon: Smartphone, name: 'Мобильные угрозы', level: 55, color: '#ADFF2F' },
    { icon: Database, name: 'Утечки данных', level: 88, color: '#ff4444' },
  ];
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* BG accent */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #ADFF2F 0%, transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateX(-32px)',
            transition: 'all 0.7s ease',
          }}>
          <div className="inline-flex items-center gap-2 text-[#ADFF2F] text-xs font-mono mb-4 px-3 py-1 rounded-full border border-[#ADFF2F]/20 bg-[#ADFF2F]/5">
            <Terminal size={11} />
            КАРТА УГРОЗ
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-white mb-5"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Актуальные угрозы
            <br />
            <span className="text-[#ADFF2F]">2025–2026</span>
          </h2>
          <p
            className="text-gray-500 text-sm leading-relaxed mb-8"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Наша аналитическая команда отслеживает и классифицирует угрозы в режиме реального
            времени. Знайте врага в лицо — это первый шаг к защите.
          </p>
          <button className="group flex items-center gap-2 px-6 py-3 bg-[#ADFF2F]/10 border border-[#ADFF2F]/30 text-[#ADFF2F] text-sm font-semibold rounded-full hover:bg-[#ADFF2F]/15 transition-colors">
            Изучить полный отчёт{' '}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        {/* Right — threat bars */}
        <div className="flex flex-col gap-4">
          {threats.map(({ icon: Icon, name, level, color }, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Icon size={14} style={{ color }} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1.5">
                  <span
                    className="text-gray-300 text-xs font-medium"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {name}
                  </span>
                  <span className="text-xs font-mono" style={{ color }}>
                    {level}%
                  </span>
                </div>
                <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: visible ? `${level}%` : '0%',
                      background: color,
                      boxShadow: `0 0 8px ${color}80`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Self-check section ─── */
function SelfCheck() {
  const [ref, visible] = useReveal();
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const question = {
    q: 'Вы получили письмо от «Сбербанка» с просьбой срочно подтвердить данные карты. Что вы сделаете?',
    options: [
      { text: 'Перейду по ссылке в письме и введу данные', real: false },
      { text: 'Позвоню на официальный номер банка для проверки', real: true },
      { text: 'Отвечу на письмо с просьбой уточнить причину', real: false },
      { text: 'Проигнорирую письмо и удалю его', real: true },
    ],
  };
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            transition: 'all 0.6s ease',
          }}>
          <div className="inline-flex items-center gap-2 text-[#ADFF2F] text-xs font-mono mb-4 px-3 py-1 rounded-full border border-[#ADFF2F]/20 bg-[#ADFF2F]/5">
            <Zap size={11} />
            САМОПРОВЕРКА
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Проверьте свои знания
          </h2>
          <p className="text-gray-500 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Выберите правильные действия в реальной ситуации
          </p>
        </div>
        {/* Quiz card */}
        <div className="relative rounded-2xl border border-white/8 bg-white/[0.025] backdrop-blur-sm p-8 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(173,255,47,0.04) 0%, transparent 60%)',
            }}
          />
          <p
            className="text-white font-semibold text-base mb-6 leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            {question.q}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {question.options.map((opt, i) => {
              const isSelected = selected === i;
              const showResult = revealed;
              let border = 'border-white/10';
              let bg = 'bg-white/[0.02] hover:bg-white/[0.05]';
              let textCol = 'text-gray-300';
              if (showResult && opt.real) {
                border = 'border-[#ADFF2F]/50';
                bg = 'bg-[#ADFF2F]/10';
                textCol = 'text-[#ADFF2F]';
              }
              if (showResult && !opt.real && isSelected) {
                border = 'border-red-500/50';
                bg = 'bg-red-500/10';
                textCol = 'text-red-400';
              }
              return (
                <button
                  key={i}
                  onClick={() => {
                    setSelected(i);
                    setRevealed(false);
                  }}
                  className={`text-left px-4 py-3.5 rounded-xl border ${border} ${bg} ${textCol} text-sm transition-all duration-300 flex items-start gap-3`}
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px] font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt.text}
                </button>
              );
            })}
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => {
                if (selected !== null) setRevealed(true);
              }}
              className="px-5 py-2.5 bg-[#ADFF2F] text-black text-sm font-bold rounded-full shadow-[0_0_20px_rgba(173,255,47,0.3)] hover:shadow-[0_0_30px_rgba(173,255,47,0.5)] transition-all">
              Проверить ответ
            </button>
            <button
              onClick={() => {
                setSelected(null);
                setRevealed(false);
              }}
              className="px-5 py-2.5 border border-white/10 text-gray-400 text-sm rounded-full hover:border-white/20 transition-colors">
              Сбросить
            </button>
          </div>
          {revealed && (
            <div
              className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${selected !== null && question.options[selected].real ? 'bg-[#ADFF2F]/10 border border-[#ADFF2F]/30 text-[#ADFF2F]' : 'bg-red-500/10 border border-red-500/30 text-red-300'}`}
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {selected !== null && question.options[selected].real
                ? '✓ Верно! Никогда не переходите по ссылкам из писем. Всегда проверяйте информацию через официальные каналы.'
                : '✗ Осторожно! Это классический фишинговый сценарий. Банки никогда не запрашивают данные карты по email.'}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Prevention section ─── */
function Prevention() {
  const [ref, visible] = useReveal();
  const tips = [
    {
      icon: Key,
      title: 'Двухфакторная аутентификация',
      desc: 'Включите 2FA на всех важных аккаунтах — почта, банк, соцсети.',
    },
    {
      icon: Lock,
      title: 'Уникальные пароли',
      desc: 'Используйте менеджер паролей. Никогда не повторяйте пароли на разных сайтах.',
    },
    {
      icon: Smartphone,
      title: 'Приватность в мессенджерах',
      desc: 'Настройте кто видит ваш номер и статус. Используйте зашифрованные чаты.',
    },
    {
      icon: Globe,
      title: 'Настройки соцсетей',
      desc: 'Ограничьте видимость профиля. Отзовите доступ неиспользуемых приложений.',
    },
    {
      icon: Shield,
      title: 'Обновления ПО',
      desc: 'Устанавливайте обновления безопасности немедленно. Они закрывают уязвимости.',
    },
    {
      icon: Eye,
      title: 'Проверка устройств',
      desc: 'Регулярно проверяйте активные сессии и подключённые устройства во всех сервисах.',
    },
  ];
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #ADFF2F 0%, transparent 70%)' }}
      />
      <div className="max-w-7xl mx-auto">
        <div
          ref={ref}
          className="text-center mb-14"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'none' : 'translateY(24px)',
            transition: 'all 0.6s ease',
          }}>
          <div className="inline-flex items-center gap-2 text-[#ADFF2F] text-xs font-mono mb-4 px-3 py-1 rounded-full border border-[#ADFF2F]/20 bg-[#ADFF2F]/5">
            <Shield size={11} />
            ПРЕВЕНТИВНЫЕ МЕРЫ
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Защита начинается
            <br />
            <span className="text-[#ADFF2F]">с правильных привычек</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tips.map((t, i) => (
            <Card key={i} icon={t.icon} title={t.title} desc={t.desc} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─── */
function CTABanner() {
  const [ref, visible] = useReveal();
  return (
    <section className="py-16 px-6">
      <div
        ref={ref}
        className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden border border-[#ADFF2F]/20 p-12 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(173,255,47,0.06) 0%, rgba(0,0,0,0) 60%)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'scale(0.97)',
          transition: 'all 0.7s ease',
        }}>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 100%, rgba(173,255,47,0.08) 0%, transparent 70%)',
          }}
        />
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-[#ADFF2F]/10 border border-[#ADFF2F]/30 flex items-center justify-center mx-auto mb-6">
            <Shield size={26} className="text-[#ADFF2F]" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}>
            Начните защищаться
            <br />
            прямо сейчас
          </h2>
          <p
            className="text-gray-500 text-sm max-w-lg mx-auto mb-8"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Бесплатный доступ ко всем материалам. Без регистрации. Без скрытых платежей.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-3.5 bg-[#ADFF2F] text-black text-sm font-bold rounded-full shadow-[0_0_30px_rgba(173,255,47,0.4)] hover:shadow-[0_0_50px_rgba(173,255,47,0.6)] transition-all">
              Открыть базу знаний
            </button>
            <button className="px-8 py-3.5 border border-[#ADFF2F]/30 text-[#ADFF2F] text-sm font-semibold rounded-full hover:bg-[#ADFF2F]/5 transition-colors">
              Экстренная помощь
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center">
              {/* Свечение */}
              <div className="absolute inset-0 rounded-lg bg-[#ADFF2F] opacity-20 blur-md" />

              {/* Логотип */}
              <img
                src={logoImg}
                alt="TrustTech Logo"
                className="relative z-10 w-full h-full object-contain"
              />
            </div>
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              Trust<span className="text-[#ADFF2F]">Tech</span>
            </span>
          </div>
        </div>
        <p
          className="text-gray-600 text-xs text-center"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          © 2026 TrustTech. Все права защищены. Информация носит образовательный характер.
        </p>
      </div>
    </footer>
  );
}

/* ─── Root ─── */
export default function App() {
  return (
    <>
      {/* Inject fonts + keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:none; } }
        @keyframes glitch1 { 0%,85%,100%{opacity:0} 87%{opacity:0.6;transform:skewX(-4deg)} 89%{opacity:0} }
        @keyframes glitch2 { 0%,88%,100%{opacity:0} 90%{opacity:0.5;transform:skewX(3deg)} 92%{opacity:0} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #000; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #ADFF2F40; border-radius: 9999px; }
      `}</style>
      <ScanLines />
      <div className="min-h-screen bg-black text-white">
        <Header />
        <Hero />
        <Modules />
        <Threats />
        <SelfCheck />
        <Prevention />
        <CTABanner />
        <Footer />
      </div>
    </>
  );
}
