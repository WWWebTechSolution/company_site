"use client"

import { Header } from "@/components/header"
import { SquaresBackground } from "@/components/ui/squares-background"
import { useScrollToForm } from "@/hooks/use-scroll-to-form"

export default function AboutPage() {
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
              О <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">нас</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Команда экспертов, создающая будущее технологий уже сегодня
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Наша{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                    Миссия
                  </span>
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  Компания выстроена на основании многолетнего опыта в IT-индустрии с учетом потребностей клиентов и
                  применением новейших AI-решений
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#00F0FF] mb-2 counter" data-target="8">
                      8
                    </div>
                    <div className="text-gray-400 text-sm">лет на рынке</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-[#A020F0] mb-2 counter" data-target="50">
                      50+
                    </div>
                    <div className="text-gray-400 text-sm">проектов</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="w-full h-80 rounded-2xl bg-gradient-to-br from-[#00F0FF]/20 to-[#A020F0]/20 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center animate-pulse">
                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Наши{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                Ценности
              </span>
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#00F0FF]">Инновации</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Мы всегда ищем новые способы решения задач и внедряем передовые технологии
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#A020F0] to-[#00F0FF] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#A020F0]">Качество</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Каждый проект проходит строгий контроль качества и соответствует высоким стандартам
                </p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#00F0FF]">Команда</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Мы работаем как единая команда с клиентами для достижения общих целей
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Готовы работать{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                с нами?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8">Давайте создадим что-то удивительное вместе</p>
            <button 
              onClick={scrollToForm}
              className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-105"
            >
              Связаться с нами
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
