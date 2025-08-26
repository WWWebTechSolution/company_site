"use client"

import { Header } from "@/components/header"
import { SquaresBackground } from "@/components/ui/squares-background"
import { useScrollToForm } from "@/hooks/use-scroll-to-form"

export default function CasesPage() {
  const scrollToForm = useScrollToForm()
  
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/WTS.pdf'
    link.download = 'WTS.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
  
  return (
    <div className="min-h-screen bg-[#0D0D15] text-white relative overflow-hidden">
      <SquaresBackground />
      <Header />

      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="px-4 py-16 md:py-24">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Наши{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">Кейсы</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Реальные проекты, которые изменили бизнес наших клиентов
            </p>
            <button 
              onClick={handleDownload}
              className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-105"
            >
              Скачать презентацию
            </button>
          </div>
        </section>

        {/* Cases Grid */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* TaskFlow с реальным изображением */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#00F0FF]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/taskflow-screenshot.png"
                    alt="TaskFlow - Управление проектами для фрилансеров"
                    className="w-full h-full object-contain bg-white/5"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#00F0FF]">TaskFlow</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Платформа управления проектами для российских фрилансеров с трекингом времени и Kanban-досками
                  </p>
                </div>
              </div>

              {/* Профиль дизайнера с эффектом стекла */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/designer-profile-glass.png"
                    alt="Профиль дизайнера с эффектом стекла"
                    className="w-full h-full object-contain bg-gradient-to-br from-purple-900/20 to-blue-900/20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#A020F0]">Профиль дизайнера</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Современный профиль UI/UX дизайнера с эффектом стекла и градиентным фоном
                  </p>
                </div>
              </div>

              {/* Сайт премиум отеля для кошек */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/feline-luxury-hotel.png"
                    alt="Feline Luxury - премиум отель для кошек"
                    className="w-full h-full object-contain bg-gray-900/50"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#00F0FF]">Feline Luxury</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Минималистичный сайт премиум отеля для кошек с элегантной типографикой
                  </p>
                </div>
              </div>

              {/* Система управления производством */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/parts-website.png"
                    alt="Запчасти для спецтехники - каталог премиум качества"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#A020F0]">Каталог запчастей</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Интернет-магазин оригинальных запчастей для спецтехники с удобной навигацией и системой поиска
                  </p>
                </div>
              </div>

              {/* Медицинская платформа */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/securecore-website.png"
                    alt="SecureCore - решения кибербезопасности"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#00F0FF]">SecureCore</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Платформа кибербезопасности с передовыми технологиями защиты данных и мониторинга угроз
                  </p>
                </div>
              </div>

              {/* Финтех решение */}
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/stroymaster-website.png"
                    alt="Строймастер - каталог строительных инструментов"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                </div>

                <div className="relative z-10 p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#A020F0]">Строймастер</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Интернет-магазин строительных инструментов с широким ассортиментом и быстрой доставкой
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Хотите стать{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                следующим?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8">Обсудим ваш проект и создадим что-то удивительное</p>
            <button 
              onClick={scrollToForm}
              className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-105"
            >
              Начать проект
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
