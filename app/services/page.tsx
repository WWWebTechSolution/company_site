"use client"

import { Header } from "@/components/header"
import { SquaresBackground } from "@/components/ui/squares-background"
import { useScrollToForm } from "@/hooks/use-scroll-to-form"

export default function ServicesPage() {
  const scrollToForm = useScrollToForm()
  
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">Услуги</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Создаем инновационные технологические решения для бизнеса будущего
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* AI Solutions */}
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 hover:border-[#00F0FF]/50 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#00F0FF]">AI Решения</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Разрабатываем интеллектуальные системы на базе машинного обучения и нейронных сетей
                  </p>
                  <ul className="space-y-3 text-sm text-gray-400">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Чат-боты и виртуальные ассистенты
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Анализ данных и предиктивная аналитика
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Обработка естественного языка (NLP)
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Автоматизация с помощью ИИ
                    </li>
                  </ul>
                </div>
              </div>

              {/* Web Development */}
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-gray-700/50 hover:border-[#00F0FF]/50 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-[#00F0FF]">Веб-разработка</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    Полный цикл разработки веб-приложений от концепции до запуска
                  </p>
                  <ul className="space-y-3 text-sm text-gray-400">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Frontend на Next.js, React, Vue, Angular
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Backend на Node.js, Python, Go
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      Микросервисная архитектура
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-[#00F0FF] rounded-full mr-3"></div>
                      DevOps и облачные решения
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Процесс{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                Разработки
              </span>
            </h2>

            <div className="text-center mb-12">
              <p className="text-lg text-gray-300 mb-8">
                Мы предоставляем для клиентов простые шаги для реализации продвинутых IT процессов:
              </p>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
              {[
                { step: "01", title: "Создание сайта-черновика" },
                { step: "02", title: "Обработка требований" },
                { step: "03", title: "Определение сроков" },
                { step: "04", title: "Последовательность этапов работ" },
                { step: "05", title: "Поэтапные демонстрации работ" },
                { step: "06", title: "Валидация готового сайта" },
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center text-lg font-bold group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <h3 className="text-sm font-bold text-[#00F0FF] leading-tight">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Готовы начать{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                проект?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8">Свяжитесь с нами для обсуждения вашей идеи</p>
            <button 
              onClick={scrollToForm}
              className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-105"
            >
              Оставить заявку
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
