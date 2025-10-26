"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  Menu, X, Phone, Send, Check, ArrowRight, Star, ChevronLeft, ChevronRight,
  Users, Clock, ShieldCheck, FileSignature, Coins, Trash2
} from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import Image from "next/image";
import { mastersData } from "./masters/masters-data";
import { caseHistoriesData } from "./case-histories/case-histories-data";
import { OfferModal } from "@/components/OfferModal";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

const services = [
  {
    title: "Регулировка окна",
    description: "Устраняем заедания, продувания, возвращаем лёгкость открывания.",
    price: "от 800 руб.",
  },
  {
    title: "Замена уплотнителя",
    description: "Новый контур герметичности, тёплые и тихие окна.",
    price: "от 1200 руб./створка",
  },
  {
    title: "Сезонное обслуживание",
    items: [
      "Чистка элементов фурнитуры",
      "Смазка механизма",
      "Регулировка",
      "Обработка уплотнителя",
    ],
    price: "фикс цена 1490 руб",
  },
  {
    title: "Замена фурнитуры",
    description: "Ручки, петли, замки – надёжные комплектующие под ваш профиль.",
    price: "от 1500 руб.",
  },
  {
    title: "Устранение продувания",
    description: "Комплексный подход: регулировка, уплотнитель, прижим створки.",
    price: "от 1000 руб.",
  },
];

// A simple component for the WhatsApp icon
const WhatsAppIcon = (props: React.ComponentProps<'svg'>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.04 22c-5.46 0-9.91-4.45-9.91-9.91S6.58 2.18 12.04 2.18c5.46 0 9.91 4.45 9.91 9.91 0 2.65-1.04 5.04-2.75 6.75l.11.11c-.05.05-.1.1-.15.15l-.11-.11-1.2-1.2c-.3-.3-.71-.44-1.12-.44H16.4c-2.32 0-4.2-1.88-4.2-4.2V12.1c0-2.32 1.88-4.2 4.2-4.2h.1c2.32 0 4.2 1.88 4.2 4.2v.1c0 2.32-1.88 4.2-4.2 4.2h-.55" />
    <path d="m21 15-4-4" />
    <path d="m17 15 4-4" />
  </svg>
);

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const servicesScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  
  const mastersScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeMasterIndex, setActiveMasterIndex] = useState(0);
  
  const caseHistoriesScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeCaseHistoryIndex, setActiveCaseHistoryIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const scrollCaseHistories = (direction: 'left' | 'right') => {
    const container = caseHistoriesScrollRef.current;
    if (!container || container.children.length === 0) return;

    const card = container.children[0] as HTMLElement;
    const style = window.getComputedStyle(container);
    const gap = parseFloat(style.gap) || 24;
    
    const scrollAmount = card.offsetWidth + gap;
    const scrollDirection = direction === 'left' ? -scrollAmount : scrollAmount;

    container.scrollBy({ left: scrollDirection, behavior: 'smooth' });
  };
  
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const createScrollHandler = useCallback((
    containerRef: React.RefObject<HTMLDivElement>,
    setIndex: React.Dispatch<React.SetStateAction<number>>,
    gap: number
  ) => {
    return () => {
      const container = containerRef.current;
      if (!container || container.children.length === 0) return;
      const scrollLeft = container.scrollLeft;
      const cardWidth = (container.children[0] as HTMLElement).offsetWidth;
      const currentIndex = Math.round(scrollLeft / (cardWidth + gap));
      setIndex(currentIndex);
    };
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    if (numbers.length === 0) return "";
    
    let formatted = "+7";
    if (numbers.length > 1) {
      formatted += " (" + numbers.substring(1, 4);
    }
    if (numbers.length >= 5) {
      formatted += ") " + numbers.substring(4, 7);
    }
    if (numbers.length >= 8) {
      formatted += "-" + numbers.substring(7, 9);
    }
    if (numbers.length >= 10) {
      formatted += "-" + numbers.substring(9, 11);
    }
    return formatted;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    const numbers = input.replace(/\D/g, "");
    
    if (numbers.length <= 11) {
      const formatted = formatPhoneNumber(numbers.startsWith("7") ? numbers : "7" + numbers);
      setPhone(formatted);
    }
  };

  const handlePhoneFocus = () => {
    if (!phone) {
      setPhone("+7");
    }
  };

  const handlePhoneBlur = () => {
    // Очистить поле, если введено меньше 4 цифр (только "+7" или "+7 (")
    const numbers = phone.replace(/\D/g, "");
    if (numbers.length <= 1) {
      setPhone("");
    }
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 18) return;
    
    setIsSubmitting(true);
    setSubmitSuccess(false);

    const message = `
      🔔 Новая заявка на обратный звонок!
      -----------------------------------
      Телефон: ${phone}
      Страница: Главная
    `;

    try {
      const response = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setPhone("");
        setTimeout(() => setSubmitSuccess(false), 5000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const serviceContainer = servicesScrollRef.current;
    const handleServiceScroll = createScrollHandler(servicesScrollRef as React.RefObject<HTMLDivElement>, setActiveServiceIndex, 24);
    if (serviceContainer) {
      serviceContainer.addEventListener('scroll', handleServiceScroll);
      return () => serviceContainer.removeEventListener('scroll', handleServiceScroll);
    }
  }, [createScrollHandler]);
  
  useEffect(() => {
    const masterContainer = mastersScrollRef.current;
    const handleMasterScroll = createScrollHandler(mastersScrollRef as React.RefObject<HTMLDivElement>, setActiveMasterIndex, 32);
    if (masterContainer) {
      masterContainer.addEventListener('scroll', handleMasterScroll);
      return () => masterContainer.removeEventListener('scroll', handleMasterScroll);
    }
  }, [createScrollHandler]);

  useEffect(() => {
    const caseHistoriesContainer = caseHistoriesScrollRef.current;
    const handleCaseHistoriesScroll = createScrollHandler(caseHistoriesScrollRef as React.RefObject<HTMLDivElement>, setActiveCaseHistoryIndex, 32);
    if (caseHistoriesContainer) {
      caseHistoriesContainer.addEventListener('scroll', handleCaseHistoriesScroll);
      return () => caseHistoriesContainer.removeEventListener('scroll', handleCaseHistoriesScroll);
    }
  }, [createScrollHandler]);

  useEffect(() => {
    const container = caseHistoriesScrollRef.current;
    if (!container) return;

    const checkScrollability = () => {
      const atStart = container.scrollLeft < 5;
      const atEnd = container.scrollLeft > container.scrollWidth - container.clientWidth - 5;
      
      setCanScrollLeft(!atStart);
      setCanScrollRight(!atEnd);
    };

    container.addEventListener('scroll', checkScrollability, { passive: true });
    window.addEventListener('resize', checkScrollability, { passive: true });
    
    const timeoutId = setTimeout(checkScrollability, 100);

    return () => {
      clearTimeout(timeoutId);
      container.removeEventListener('scroll', checkScrollability);
      window.removeEventListener('resize', checkScrollability);
    };
  }, []);

  return (
    <>
      <main
        className="relative min-h-screen bg-cover bg-center text-white"
        style={{ backgroundImage: "url('/images/background/bg000.jpg')" }} // фон "Главная" (ниже перекрытие фона)
      >
        <div className="absolute inset-0 bg-black/30 backdrop-blur-none" />
        
        <div className="relative z-10 flex flex-col min-h-screen">
          <header className="z-50 px-4 pt-4">
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto p-4 bg-gray-500/10 backdrop-blur-sm border border-gray-100/50 rounded-2xl">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-white">ОКОН-МАСТЕР.РФ</h2>
                <p className="text-sm text-gray-100">Компания по ремонту окон</p>
              </div>
              <nav className="hidden md:block">
                <ul className="flex space-x-8 text-base text-gray-100">
                  <li><Link href="/#pricing" className="hover:text-blue-300 transition-colors">Цены</Link></li>
                  <li><Link href="/#masters" className="hover:text-blue-300 transition-colors">Мастера</Link></li>
                  <li><Link href="/#case-histories" className="hover:text-blue-300 transition-colors">Опыт</Link></li>
                </ul>
              </nav>
              <div className="hidden md:block text-lg font-semibold text-gray-100">
                <a href="tel:+79991234455" className="flex items-center gap-2 hover:text-blue-300 transition-colors">
                  <Phone className="h-5 w-5" />
                  +7 (999) 123-44-55
                </a>
              </div>
              <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(true)} className="text-white">
                  <Menu size={28} />
                </button>
              </div>
            </div>
          </header>

          {/* Mobile Menu Overlay */}
          <div
            className={`fixed inset-0 z-40 bg-gray-500/10 backdrop-blur-sm transition-opacity md:hidden ${
              isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Mobile Menu Panel */}
          <div
            className={`fixed top-0 right-0 h-full w-4/5 max-w-sm z-50 bg-gray-700/50 backdrop-blur-sm border-l border-gray-100/10 p-6 transition-transform md:hidden ${
              isMenuOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setIsMenuOpen(false)} className="text-white">
                <X size={28} />
              </button>
            </div>
            <nav className="flex flex-col space-y-6 text-lg items-center text-white">
              <Link href="/#pricing" className="hover:text-blue-300 transition-colors" onClick={() => setIsMenuOpen(false)}>Цены</Link>
              <Link href="/#masters" className="hover:text-blue-300 transition-colors" onClick={() => setIsMenuOpen(false)}>Мастера</Link>
              <Link href="/#case-histories" className="hover:text-blue-300 transition-colors" onClick={() => setIsMenuOpen(false)}>Опыт</Link>
              <div className="border-t border-white/50 w-full my-4" />
              <div className="text-xl font-semibold pt-4 text-white">
                <a href="tel:+79991234455" className="flex items-center justify-center gap-2 hover:text-blue-300 transition-colors">
                  <Phone className="h-6 w-6" />
                  +7 (999) 123-44-55
                </a>
              </div>
            </nav>
          </div>

          <section className="flex flex-col flex-grow items-center justify-center text-center px-4 sm:px-8">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tighter [text-shadow:0_3px_5px_rgba(0,0,0,0.5)]">
              Ремонт пластиковых <br /> окон в Москве
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
              Решим любую проблему с вашими окнами
            </p>
            
            {/* Mobile Action Buttons */}
            <div className="md:hidden flex flex-col items-stretch gap-3 mb-8 w-full max-w-xs mx-auto">
              <a href="https://wa.me/79991234455" target="_blank" className="flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-500/10 border border-gray-100/50 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all">
                <WhatsAppIcon className="h-5 w-5 text-blue-300" />
                <span className="text-white">WhatsApp</span>
              </a>
               <a href="https://t.me/username" target="_blank" className="flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-500/10 border border-gray-100/50 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all">
                <Send className="h-5 w-5 text-blue-300" />
                <span className="text-white">Telegram</span>
              </a>
              <a href="tel:+79991234455" className="flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-500/10 border border-gray-100/50 rounded-xl backdrop-blur-sm hover:bg-white/20 transition-all">
                <Phone className="h-5 w-5 text-blue-300" />
                <span className="text-white">Позвонить</span>
              </a>
            </div>

            <form onSubmit={handleCallbackSubmit} className="hidden md:flex flex-col sm:flex-row items-center gap-4">
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                onFocus={handlePhoneFocus}
                onBlur={handlePhoneBlur}
                placeholder="+7 (___) ___-__-__"
                required
                className="bg-gray-500/10 border border-gray-100/50 rounded-xl px-4 py-3 w-64 text-center text-white placeholder-gray-300 focus:outline-none transition backdrop-blur-md"
              />
              <button 
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className={`text-white font-bold px-6 py-3 rounded-xl transition-all w-64 backdrop-blur-sm ${
                  submitSuccess 
                    ? 'bg-green-500/40 border-green-400/50' 
                    : 'bg-gray-500/10 border border-gray-100/50 hover:bg-white/10 hover:shadow-lg'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {submitSuccess ? '✓ Заявка отправлена' : isSubmitting ? 'Отправка...' : 'Перезвоните мне'}
              </button>
            </form>
          </section>
        </div>
      </main>

      <section 
        className="relative bg-cover bg-center py-16 px-4"
        style={{ backgroundImage: "url('/images/background/bg001.jpg')" }} // фон "Специальное предложение" (ниже перекрытие, убрать при необходимости)
      >
        <div className="absolute inset-0 bg-gray-200" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-sm uppercase text-blue-600 font-bold tracking-wider">Специальное предложение</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold mt-2 mb-6 tracking-tight text-gray-800">Подготовка к зиме</h3>
          <p className="text-base text-gray-600 max-w-2xl mx-auto mb-12">
            Полный комплекс услуг для безупречной работы ваших окон в холодное время года. 
            Включает замену уплотнителя, чистку и смазку фурнитуры, а также точную регулировку.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-12">
            <div className="text-left bg-white p-8 rounded-2xl border border-gray-200 w-full md:w-auto shadow-lg">
              <h4 className="text-xl font-bold mb-4 text-gray-900">Что входит в услугу:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center"><Check className="h-5 w-5 mr-3 text-blue-600 shrink-0" /> Замена уплотнителя</li>
                <li className="flex items-center"><Check className="h-5 w-5 mr-3 text-blue-600 shrink-0" /> Чистка элементов фурнитуры</li>
                <li className="flex items-center"><Check className="h-5 w-5 mr-3 text-blue-600 shrink-0" /> Смазка механизма</li>
                <li className="flex items-center"><Check className="h-5 w-5 mr-3 text-blue-600 shrink-0" /> Финальная регулировка</li>
              </ul>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4">
                <span className="text-4xl font-bold text-blue-600">2990 ₽</span>
                <span className="text-lg text-gray-400 line-through ml-3">5500 ₽</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">Фиксированная цена за одну створку</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 w-full shadow-lg"
              >
                Получить предложение
              </button>
            </div>
          </div>

          <div className="pt-5">
            <h4 className="text-lg font-semibold mb-6 text-gray-900">Акция действует до 1 декабря 2025 года. Успейте!</h4>
            <CountdownTimer targetDate="2025-12-01T00:00:00" />
          </div>
          
        </div>
      </section>

      <section id="pricing" className="bg-gray-50 text-gray-900 pt-15 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Честные цены - никаких сюрпризов
            </h2>
            <p className="text-base text-gray-600 mt-3">Все цены на услуги известны заранее</p>
          </div>
          
          {/* Mobile: Horizontal Scroll */}
          <div className="sm:hidden">
            <div 
              ref={servicesScrollRef}
              className="flex overflow-x-auto space-x-6 pb-6 -mx-4 px-4 snap-x snap-mandatory scroll-p-4 no-scrollbar scroll-smooth"
            >
              {services.map((service, index) => (
                <div key={index} className="w-4/5 flex-shrink-0 snap-center">
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-lg flex flex-col h-full">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                    {service.description ? (
                      <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-grow">{service.description}</p>
                    ) : (
                      <ul className="text-sm text-gray-600 leading-relaxed mb-4 space-y-1.5 flex-grow">
                        {service.items?.map((item, i) => <li key={i} className="pl-2">{item}</li>)}
                      </ul>
                    )}
                    <p className="text-lg font-semibold text-blue-600 mt-auto">{service.price}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center space-x-3 mt-4">
              {services.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeServiceIndex === index ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link 
                href="/pricing" 
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-lg"
              >
                <span>Смотреть все цены</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Desktop: Grid */}
          <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 shadow-lg flex flex-col transition-all hover:shadow-xl h-full">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                {service.description ? (
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-grow">{service.description}</p>
                ) : (
                  <ul className="text-sm text-gray-600 leading-relaxed mb-4 space-y-1.5 flex-grow">
                    {service.items?.map((item, i) => <li key={i} className="pl-2">{item}</li>)}
                  </ul>
                )}
                <p className="text-lg font-semibold text-blue-600 mt-auto">{service.price}</p>
              </div>
            ))}
            <Link 
              href="/pricing" 
              className="bg-white rounded-xl p-6 border border-gray-200 shadow-lg flex flex-col items-center justify-center text-center group transition-all hover:shadow-xl hover:border-blue-500 h-full"
            >
              <h3 className="text-lg font-bold text-blue-600 group-hover:text-blue-700 transition-colors">Смотреть точные цены</h3>
              <ArrowRight className="h-6 w-6 mt-2 text-blue-600 group-hover:text-blue-700 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-20">
             <div className="bg-blue-600 border border-gray-200 text-gray-900 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between shadow-xl">
              <div>
                <h3 className="text-xl font-bold text-white">Не знаете какая услуга Вам нужна?</h3>
                <p className="text-white">Бесплатная консультация и расчет стоимости</p>
              </div>
              <a 
                href="tel:+79991234455" 
                className="flex items-center gap-3 text-xl font-bold bg-white text-blue-600 px-5 py-2.5 rounded-lg shadow-lg transition-transform hover:scale-105 mt-6 md:mt-0"
              >
                <Phone className="h-4 w-4" />
                <span>+7 (999) 123-44-55</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      <section id="masters" className="bg-gray-200 text-gray-900 py-15 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Наши мастера — ваша уверенность в качестве
            </h2>
            <p className="text-base text-gray-600 mt-3">Следим за сервисом и отвечаем за работу наших мастеров. Работаем по договору и даем гарантию.</p>
          </div>
          
          <div 
            ref={mastersScrollRef}
            className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar scroll-smooth snap-x snap-mandatory scroll-p-4"
          >
            {mastersData.map((master, index) => (
              <div key={index} className="w-4/5 sm:w-full flex-shrink-0 snap-center">
                <div className="bg-white text-gray-900 rounded-2xl border border-gray-200 shadow-lg h-full flex flex-col p-4 transition-all duration-300 hover:shadow-xl">
                  <div className="relative w-full aspect-[4/3] mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={master.photo}
                      alt={master.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="flex flex-col flex-grow items-center text-center">
                    <div className="w-full mb-4 bg-gray-100 border border-gray-200 rounded-lg p-3">
                      <h3 className="text-lg font-bold mb-1 text-gray-900">{master.name}</h3>
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                        <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-gray-900">{master.rating}</span>
                        <span>({master.totalReviews} оценок)</span>
                      </div>
                    </div>
                    
                    <div className="w-full text-left mb-4">
                      <div className="bg-gray-100 border border-gray-200 rounded-lg overflow-hidden">
                        <ul className="divide-y divide-gray-200">
                          {master.achievements.map((achievement, i) => {
                            const Icon = achievement.icon;
                            return (
                              <li key={i} className="flex items-center text-sm text-gray-700 p-3">
                                <Icon className={`h-5 w-5 mr-2 shrink-0 ${achievement.color}`} />
                                <span>{achievement.text}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>

                    <Link href={master.link} className="mt-auto w-full inline-block bg-blue-600 text-white text-center font-semibold px-4 py-3 rounded-lg hover:bg-blue-700 transition-all">
                      Подробнее о мастере
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sm:hidden flex justify-center items-center space-x-3 mt-4">
            {mastersData.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeMasterIndex === index ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      <section id="case-histories" className="bg-gray-50 text-gray-900 py-15 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              История обращений
            </h2>
            <p className="text-base text-gray-600 mt-3">Реальные кейсы наших клиентов и решённые проблемы</p>
          </div>

          <div className="relative">
            <div
              ref={caseHistoriesScrollRef}
              className="flex overflow-x-auto gap-6 pb-6 -mx-4 px-4 lg:mx-20 lg:px-0 snap-x snap-mandatory scroll-p-4 no-scrollbar scroll-smooth"
            >
              {caseHistoriesData.map((caseHistory) => (
                <div 
                  key={caseHistory.id} 
                  className="w-[80%] sm:w-[60%] lg:w-[calc(100%/3-16px)] flex-shrink-0 snap-center"
                >
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-lg h-full flex flex-col p-4">
                    {/* Title and Description */}
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{caseHistory.title}</h3>
                    <p className="text-sm text-gray-600 mb-4 leading-relaxed flex-grow">{caseHistory.description}</p>
                    
                    {/* Image */}
                    <div className="relative w-full aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden my-4">
                      <Image
                        src={caseHistory.image}
                        alt={caseHistory.title}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    
                    {/* Work list */}
                    <div className="mb-4">
                      <h4 className="text-sm font-bold text-gray-900 mb-2">Что было сделано:</h4>
                      <ul className="space-y-1.5">
                        {caseHistory.works.map((work, index) => (
                          <li key={index} className="flex justify-between items-start text-xs text-gray-700">
                            <span className="flex items-start pr-2">
                              <Check className="h-4 w-4 mr-1.5 text-blue-600 shrink-0 mt-0.5" />
                              <span>{work.name}</span>
                            </span>
                            <span className="font-semibold whitespace-nowrap">{work.price} ₽</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price */}
                    <div className="mt-auto pt-3 border-t border-gray-200">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold text-gray-700">Цена вопроса:</span>
                        <span className="text-lg font-bold text-blue-600">{caseHistory.totalPrice} ₽</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-gray-500">Гарантия:</span>
                        <span className="text-xs font-semibold text-gray-800">{caseHistory.warranty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Navigation Buttons */}
            <button 
              onClick={() => scrollCaseHistories('left')}
              disabled={!canScrollLeft}
              className="absolute top-1/2 left-4 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed hidden lg:flex items-center justify-center"
              aria-label="Previous case"
            >
              <ChevronLeft className="h-6 w-6 text-gray-800" />
            </button>
            <button 
              onClick={() => scrollCaseHistories('right')}
              disabled={!canScrollRight}
              className="absolute top-1/2 right-4 -translate-y-1/2 z-10 bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed hidden lg:flex items-center justify-center"
              aria-label="Next case"
            >
              <ChevronRight className="h-6 w-6 text-gray-800" />
            </button>
          </div>

          {/* Индикаторы прокрутки */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            {caseHistoriesData.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeCaseHistoryIndex === index ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

        </div>
      </section>

      <section 
        className="relative bg-cover bg-center text-gray-900 py-20 px-4"
        style={{ backgroundImage: "url('/images/background/bg005.jpg')" }} // фон "О компании"
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text */}
          <div className="border border-gray-200 rounded-2xl p-8 bg-gray-50/80 backdrop-blur-sm">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">
              О компании
            </h2>
            <div className="space-y-6 text-base text-gray-700">
              <p>
                Компания <strong>«ОКОН-МАСТЕР.РФ»</strong> — это команда профессионалов, которые уже более 10 лет занимаются ремонтом и обслуживанием оконных конструкций в Москве и области. Мы знаем всё о пластиковых окнах и готовы решить любую вашу проблему.
              </p>
              <p>
                Наши мастера — это сертифицированные специалисты с многолетним опытом, которые используют только качественные материалы и профессиональные инструменты. Мы не экономим на комплектующих и даем честную гарантию на все выполненные работы.
              </p>
              <p>
                Обращаясь к нам, вы можете рассчитывать на индивидуальный подход, оперативность и внимательное отношение. Мы заботимся о вашем комфорте и безопасности, предлагая лучшие решения для уюта в вашем доме.
              </p>
            </div>
          </div>

          {/* Right Column: Features */}
          <div className="space-y-3">
            {[
              { icon: Users, text: "Мастера со стажем работы от 7 лет" },
              { icon: Clock, text: "Быстро реагируем на обращение" },
              { icon: ShieldCheck, text: "Гарантия на все виды работ" },
              { icon: Coins, text: "Фиксированная стоимость по договору" },
              { icon: FileSignature, text: "Заключение официального договора" },
              { icon: Trash2, text: "Уборка мусора после работы" },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-gray-50/80 backdrop-blur-sm border border-gray-200 rounded-lg p-3 flex items-center">
                  <Icon className="h-6 w-6 text-gray-900 mr-3" />
                  <span className="text-gray-800 font-medium text-sm">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 text-gray-900 py-15 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Часто задаваемые вопросы
            </h2>
          </div>
          <Faq />
        </div>
      </section>

      <section className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto py-8 px-4 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <h2 className="text-2xl font-bold mb-4 md:mb-0">
            Остались вопросы? <br />
            Мы на связи!
          </h2>
          <a
            href="tel:+79991234455"
            className="flex items-center gap-3 text-xl font-bold bg-white text-blue-600 px-5 py-2.5 rounded-lg shadow-lg transition-transform hover:scale-105"
          >
            <Phone className="h-4 w-4" />
            <span>+7 (999) 123-44-55</span>
          </a>
        </div>
      </section>

      <OfferModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Footer />
    </>
  );
}
