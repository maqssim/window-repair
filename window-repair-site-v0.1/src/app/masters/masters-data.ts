import { Award, BadgeCheck, CalendarClock, CalendarDays, Gem, GemIcon, Heart, Medal, ThumbsUp, TrendingUp, Trophy, type LucideIcon } from "lucide-react";

interface Achievement {
  icon: LucideIcon;
  text: string;
  color: string;
}

export interface Master {
  slug: string;
  name: string;
  photo: string;
  rating: number;
  totalReviews: number;
  description: string[];
  achievements: Achievement[];
  link: string;
}

export const mastersData: Master[] = [
  {
    slug: "vitaly",
    name: "Виталий",
    photo: "/images/master1.jpg",
    rating: 4.9,
    totalReviews: 211,
    link: "/masters/vitaly",
    description: [
      "Выпoлню любые рaботы пo pемонту и обслуживaнию плаcтиковыx окон.",
      "Срочно выеду к Вам на адрес и устраню неисправность, либо произведу обслуживание окон, дверей и других ПВХ конструкций.",
    ],
    achievements: [
      { icon: Trophy, text: "Лучший мастер 2024", color: "text-blue-600" },
      { icon: ThumbsUp, text: "7+ лет опыта", color: "text-blue-600" },
      { icon: CalendarDays, text: "5+ лет в компании", color: "text-blue-600" },
    ],
  },
  {
    slug: "maksim",
    name: "Максим",
    photo: "/images/master2.jpg",
    rating: 5.0,
    totalReviews: 98,
    link: "/masters/maksim",
    description: [
      "Максим — квалифицированный специалист по ремонту оконных конструкций.",
      "Специализируется на замене фурнитуры и установке москитных сеток. Быстро и качественно решает поставленные задачи.",
    ],
    achievements: [
      { icon: Gem, text: "100% качество", color: "text-blue-600" },
      { icon: ThumbsUp, text: "5+ лет опыта", color: "text-blue-600" },
      { icon: CalendarDays, text: "3+ лет в компании", color: "text-blue-600" },
    ],
  },
  {
    slug: "sergey",
    name: "Сергей",
    photo: "/images/master3.jpg",
    rating: 4.8,
    totalReviews: 33,
    link: "/masters/sergey",
    description: [
      "Сергей — опытный мастер, который работает с окнами более 15 лет.",
      "Знает все тонкости и нюансы работы с профилями любых производителей. Гарантирует высокое качество и долговечность.",
    ],
    achievements: [
      { icon: BadgeCheck, text: "Проверенный мастер", color: "text-blue-600" },
      { icon: ThumbsUp, text: "12+ лет опыта", color: "text-blue-600" },
      { icon: CalendarDays, text: "1+ лет в компании", color: "text-blue-600" },
    ],
  },
  {
    slug: "anatoly",
    name: "Анатолий",
    photo: "/images/master4.jpg",
    rating: 5.0,
    totalReviews: 21,
    link: "/masters/anatoly",
    description: [
      "Анатолий — наш ведущий специалист по замене стеклопакетов.",
      "Профессионально выполняет работы любой сложности, от стандартных до нестандартных решений.",
    ],
    achievements: [
      { icon: BadgeCheck, text: "Проверенный мастер", color: "text-blue-600" },
      { icon: ThumbsUp, text: "8+ лет опыта", color: "text-blue-600" },
      { icon: CalendarDays, text: "Менее года в компании", color: "text-blue-600" },
    ],
  },
];
