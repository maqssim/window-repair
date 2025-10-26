"use client";

import { useState, useRef, useEffect } from "react";
import { X, User, Phone, MessageSquare, ChevronDown, Bot, Check } from "lucide-react";
import Image from "next/image";
import { mastersData } from "../app/masters/masters-data";

interface OfferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ContactMethod = "WhatsApp" | "Telegram" | "По телефону";

export function OfferModal({ isOpen, onClose }: OfferModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [master, setMaster] = useState("");
  const [comment, setComment] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("По телефону");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
  const [isMastersDropdownOpen, setIsMastersDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMastersDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  if (!isOpen) return null;
  
  const mastersOptions = ["Самый быстрый", ...mastersData.map(m => m.name)];
  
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

  const getMasterPhoto = (masterName: string) => {
    if (masterName === "Самый быстрый") {
      return null;
    }
    const selectedMaster = mastersData.find(m => m.name === masterName);
    return selectedMaster ? selectedMaster.photo : null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    const message = `
      🔔 Новая заявка на "Подготовку к зиме"!
      -----------------------------------
      Имя: ${name}
      Телефон: ${phone}
      Мастер: ${master}
      Комментарий: ${comment || "Нет"}
      Способ связи: ${contactMethod}
    `;

    try {
      const response = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setName("");
        setPhone("");
        setMaster("");
        setComment("");
        setContactMethod("По телефону");
        setTimeout(() => {
          onClose();
          setSubmitStatus(null);
        }, 3000);
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderSubmitMessage = () => {
    if (!submitStatus) return null;
    if (submitStatus === "success") {
      return (
        <div className="text-center p-4 bg-green-500/30 border border-green-500 rounded-lg">
          <h3 className="font-bold text-lg text-white">Заявка успешно отправлена!</h3>
          <p className="text-green-200">Мы скоро свяжемся с вами. Окно закроется автоматически.</p>
        </div>
      );
    }
    if (submitStatus === "error") {
      return (
        <div className="text-center p-4 bg-red-500/30 border border-red-500 rounded-lg">
          <h3 className="font-bold text-lg text-white">Ошибка отправки</h3>
          <p className="text-red-200">Пожалуйста, попробуйте еще раз или свяжитесь с нами по телефону.</p>
        </div>
      );
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-none" // backdrop-blur размытие фона. (none, sm, md, lg, xl, 2xl, 3xl, 4xl, 5xl)
      onClick={onClose}
    >
      <div 
        className="bg-gray-800/50 border border-gray-500/50 rounded-2xl shadow-2xl p-8 w-full max-w-lg m-4 text-white relative backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold">Заявка на услугу</h2>
          <p className="text-gray-300">«Подготовка к зиме»</p>
        </div>
        
        {submitStatus ? renderSubmitMessage() : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Имя */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              />
            </div>
            
            {/* Телефон */}
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                onFocus={handlePhoneFocus}
                onBlur={handlePhoneBlur}
                required
                className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
                placeholder="+7 (999) 999-99-99"
              />
            </div>

            {/* Выбор мастера */}
            <div className="relative" ref={dropdownRef}>
              <Bot className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-10" size={20} />
              <button
                type="button"
                onClick={() => setIsMastersDropdownOpen(!isMastersDropdownOpen)}
                className="w-full flex items-center bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-10 text-left placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              >
                {master ? (
                  <div className="flex items-center gap-2">
                    {getMasterPhoto(master) && (
                      <Image 
                        src={getMasterPhoto(master)!} 
                        alt={master} 
                        width={24} 
                        height={24} 
                        className="rounded-full"
                      />
                    )}
                    <span>{master}</span>
                  </div>
                ) : (
                  <span className="text-gray-400">Выберите мастера</span>
                )}
                <ChevronDown 
                  className={`absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition-transform ${isMastersDropdownOpen ? 'rotate-180' : ''}`} 
                  size={20} 
                />
              </button>

              {isMastersDropdownOpen && (
                <div className="absolute z-20 top-full mt-2 w-full bg-gray-700/90 backdrop-blur-sm border border-white/20 rounded-lg shadow-lg overflow-hidden">
                  {mastersOptions.map(opt => {
                    const photo = getMasterPhoto(opt);
                    return (
                      <div
                        key={opt}
                        onClick={() => {
                          setMaster(opt);
                          setIsMastersDropdownOpen(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
                      >
                        {photo ? (
                          <Image 
                            src={photo}
                            alt={opt}
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                            <Bot size={18} className="text-gray-400" />
                          </div>
                        )}
                        <span className="flex-1">{opt}</span>
                        {master === opt && <Check size={20} className="text-blue-400" />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Комментарий */}
            <div className="relative">
              <MessageSquare className="absolute left-3 top-4 text-gray-400" size={20} />
              <textarea
                placeholder="Комментарий по желанию (например, перезвонить после 17:00)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-10 pr-4 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all resize-none"
              />
            </div>

            {/* Способ связи */}
            <div>
              <p className="text-sm text-gray-300 mb-2">Предпочтительный способ связи:</p>
              <div className="flex gap-2">
                {(["WhatsApp", "Telegram", "По телефону"] as ContactMethod[]).map(method => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setContactMethod(method)}
                    className={`flex-1 py-2 px-3 text-sm font-semibold rounded-lg transition-all border ${
                      contactMethod === method
                        ? "bg-blue-500 border-blue-400 shadow-lg"
                        : "bg-white/10 border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Кнопка отправки */}
            <div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg"
              >
                {isSubmitting ? "Отправка..." : "Отправить"}
              </button>
              <p className="text-sm text-gray-400 text-center mt-3">
                Перезвоним в течении 3-7 минут если не указано иного.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
