export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 px-4 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="flex flex-col md:flex-row items-center gap-x-4 gap-y-2 text-center md:text-left">
          <p className="font-bold text-white">ОКОН-МАСТЕР.РФ</p>
          <span className="hidden md:block text-gray-600">|</span>
          <p>okon-master.rf@mail.ru</p>
          <span className="hidden md:block text-gray-600">|</span>
          <p>&copy; {new Date().getFullYear()} Все права защищены.</p>
        </div>
        <div className="flex items-center gap-x-2 mt-4 md:mt-0">
          <button className="text-xs border border-gray-600 rounded-md px-2 py-1 hover:bg-gray-800 hover:text-white transition-colors">
            Заказать сайт
          </button>
          <button className="text-xs border border-gray-600 rounded-md px-2 py-1 hover:bg-gray-800 hover:text-white transition-colors">
            Стать мастером
          </button>
          <button className="text-xs border border-gray-600 rounded-md px-2 py-1 hover:bg-gray-800 hover:text-white transition-colors">
            Пожаловаться на мастера
          </button>
        </div>
      </div>
    </footer>
  );
}
