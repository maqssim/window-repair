"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Star, Phone, Award, ThumbsUp, TrendingUp, ChevronDown, X } from "lucide-react";

// Импортируем только отзывы и связанные функции
import { allReviews, parseRussianDate, type Review } from "./reviews-data";
import { mastersData } from "../masters-data";

const masterData = mastersData.find(m => m.slug === 'anatoly');

// Типы сортировки
type SortOption = "useful" | "high-rating" | "low-rating" | "newest";

const sortOptions = {
  useful: "Полезные",
  "high-rating": "С высокой оценкой",
  "low-rating": "С низкой оценкой",
  newest: "Новые",
};

export default function AnatolyPage() {
  const [sortBy, setSortBy] = useState<SortOption>("useful");
  const [visibleReviews, setVisibleReviews] = useState(5); // Начальные 5 отзывов
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const sortedReviews = [...allReviews].sort((a, b) => {
    const dateA = parseRussianDate(a.date).getTime();
    const dateB = parseRussianDate(b.date).getTime();

    switch (sortBy) {
      case "useful":
        // Сначала по классу (полезные первые), потом по дате (новые первые)
        if (a.class !== b.class) {
          return a.class - b.class; // class 1 будет перед class 2
        }
        return dateB - dateA; // Новые первые

      case "high-rating":
        // Сначала по рейтингу (высокие первые), потом по дате (новые первые)
        if (a.rating !== b.rating) {
          return b.rating - a.rating; // От высокого к низкому
        }
        return dateB - dateA; // Новые первые

      case "low-rating":
        // Сначала по рейтингу (низкие первые), потом по дате (новые первые)
        if (a.rating !== b.rating) {
          return a.rating - b.rating; // От низкого к высокому
        }
        return dateB - dateA; // Новые первые

      case "newest":
        // Только по дате (новые первые)
        return dateB - dateA;

      default:
        return 0;
    }
  });

  const displayedReviews = sortedReviews.slice(0, visibleReviews);
  const hasMoreReviews = visibleReviews < allReviews.length;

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

      {/* Master Profile */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Photo */}
            <div className="w-full md:w-80 flex-shrink-0">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden ring-4 ring-gray-200 shadow-xl">
                <Image
                  src={masterData!.photo}
                  alt={masterData!.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
            </div>

            {/* Info */}
            <div className="flex-grow">
              
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                {masterData!.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-2">
                  <Star className="h-6 w-6 text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-gray-900">{masterData!.rating}</span>
                </div>
                <span className="text-gray-600">({masterData!.totalReviews} оценок)</span>
              </div>

              {/* Description */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
                {masterData!.description.map((p, i) => (
                  <p key={i} className="text-gray-700 leading-relaxed mb-3">
                    {p}
                  </p>
                ))}
              </div>

              {/* Achievements */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {masterData!.achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                      <Icon className={`h-6 w-6 ${achievement.color}`} />
                      <span className="text-sm font-semibold text-gray-700">{achievement.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* CTA Button */}
              <a
                href="tel:+79991234455"
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg"
              >
                <Phone className="h-5 w-5" />
                Записаться к этому мастеру
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Reviews Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Отзывы ({allReviews.length})
            </h2>
            
            {/* Sort Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-semibold"
              >
                <span>{sortOptions[sortBy]}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {(Object.keys(sortOptions) as SortOption[]).map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSortBy(option);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                        sortBy === option ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {sortOptions[option]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            {displayedReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-xl p-6 border border-gray-200 shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{review.name}</h3>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < review.rating
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                <p className="text-gray-700 leading-relaxed mb-4">{review.text}</p>
                
                {review.photo && (
                  <div 
                    className="relative w-48 h-48 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setLightboxImage(review.photo!)}
                  >
                    <Image
                      src={review.photo}
                      alt="Фото отзыва"
                      fill
                      style={{ objectFit: 'cover' }}
                      className="rounded-lg"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {hasMoreReviews && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setVisibleReviews((prev) => prev + 10)} // Показать еще 10 отзывов
                className="bg-white border border-gray-300 text-gray-700 font-semibold px-8 py-3 rounded-xl hover:bg-gray-50 transition-all shadow-sm"
              >
                Показать еще
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center text-gray-600 text-sm">
          <p>© 2025 ОКОН-МАСТЕР.РФ — Профессиональный ремонт окон в Москве</p>
        </div>
      </footer>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full h-full">
            <Image
              src={lightboxImage}
              alt="Фото отзыва"
              fill
              style={{ objectFit: 'contain' }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}