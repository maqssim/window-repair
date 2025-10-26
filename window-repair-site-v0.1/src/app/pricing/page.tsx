"use client";

import Link from "next/link";
import { ArrowLeft, Check, Phone } from "lucide-react";

interface ServicePrice {
  title: string;
  description?: string;
  items?: string[];
  price: string;
  popular?: boolean;
}

const pricingData: ServicePrice[] = [
  {
    title: "Регулировка окна",
    description: "Устраняем заедания, продувания, возвращаем лёгкость открывания. Включает настройку всех механизмов створки.",
    price: "от 800 руб.",
  },
  {
    title: "Замена уплотнителя",
    description: "Новый контур герметичности для тёплых и тихих окон. Используем качественные европейские материалы.",
    price: "от 1200 руб./створка",
  },
  {
    title: "Сезонное обслуживание",
    items: [
      "Чистка элементов фурнитуры",
      "Смазка механизма",
      "Регулировка створок",
      "Обработка уплотнителя",
    ],
    price: "1490 руб.",
    popular: true,
  },
  {
    title: "Замена фурнитуры",
    description: "Ручки, петли, замки – надёжные комплектующие известных производителей под ваш профиль.",
    price: "от 1500 руб.",
  },
  {
    title: "Устранение продувания",
    description: "Комплексный подход: диагностика, регулировка прижима, замена уплотнителя при необходимости.",
    price: "от 1000 руб.",
  },
  {
    title: "Ремонт ручки окна",
    description: "Замена сломанных или изношенных ручек. Большой выбор цветов и моделей.",
    price: "от 600 руб.",
  },
  {
    title: "Замена стеклопакета",
    description: "Установка нового стеклопакета с учётом размеров и типа окна. Энергосберегающие варианты.",
    price: "от 3500 руб.",
  },
  {
    title: "Ремонт москитной сетки",
    description: "Восстановление или полная замена москитной сетки. Различные типы крепления.",
    price: "от 800 руб.",
  },
  {
    title: "Утепление откосов",
    description: "Профессиональная теплоизоляция откосов для защиты от холода и конденсата.",
    price: "от 2000 руб./окно",
  },
  {
    title: "Комплексная подготовка к зиме",
    items: [
      "Замена уплотнителя",
      "Чистка и смазка фурнитуры",
      "Регулировка прижима",
      "Финальная проверка",
    ],
    price: "2990 руб./створка",
    popular: true,
  },
  {
    title: "Смазка фурнитуры",
    description: "Профилактическая смазка всех подвижных элементов специальными составами.",
    price: "от 400 руб.",
  },
  {
    title: "Диагностика окна",
    description: "Полная проверка состояния окна с рекомендациями по ремонту. При заказе ремонта - бесплатно.",
    price: "Бесплатно*",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link 
            href="/" 
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-semibold">На главную</span>
          </Link>
          <div className="text-gray-900">
            <h2 className="text-xl font-bold">ОКОН-МАСТЕР.РФ</h2>
          </div>
          <a 
            href="tel:+79991234455" 
            className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors font-semibold"
          >
            <Phone className="h-5 w-5" />
            +7 (999) 123-44-55
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Прайс-лист на услуги
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Честные и прозрачные цены без скрытых платежей
          </p>
          <div className="inline-block bg-blue-50 border border-blue-200 rounded-xl p-6 shadow-lg">
            <p className="text-gray-900 mb-2">
              💎 При заказе нескольких услуг - <span className="text-blue-600 font-bold">скидка 15%</span>
            </p>
            <p className="text-gray-600 text-sm">
              *Выезд мастера и диагностика бесплатно при заказе ремонта
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="pb-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingData.map((service, index) => (
              <div 
                key={index} 
                className={`relative bg-white rounded-xl p-6 border transition-all duration-300 hover:shadow-xl flex flex-col ${
                  service.popular 
                    ? 'border-blue-300 shadow-lg ring-2 ring-blue-200' 
                    : 'border-gray-200 shadow-md hover:border-blue-300'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      Популярно
                    </span>
                  </div>
                )}
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 mt-2">
                  {service.title}
                </h3>
                
                {service.description ? (
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                ) : (
                  <ul className="text-gray-600 text-sm space-y-2 mb-6 flex-grow">
                    {service.items?.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                <div className="border-t border-gray-200 pt-4 mt-auto">
                  <p className="text-2xl font-bold text-blue-600">
                    {service.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 px-4 bg-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-12 text-center shadow-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Не нашли нужную услугу?
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Позвоните нам, и мы подберём решение для вашей задачи
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="tel:+79991234455" 
                className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg"
              >
                <Phone className="h-5 w-5" />
                <span>Позвонить сейчас</span>
              </a>
              <Link 
                href="/" 
                className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-semibold px-8 py-4 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all"
              >
                На главную
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center text-gray-600 text-sm">
          <p>© 2025 ОКОН-МАСТЕР.РФ — Профессиональный ремонт окон в Москве</p>
        </div>
      </footer>
    </div>
  );
}

