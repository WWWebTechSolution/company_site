"use client"

import { Header } from "@/components/header"
import { SquaresBackground } from "@/components/ui/squares-background"
import { useState } from "react"
import { useScrollToForm } from "@/hooks/use-scroll-to-form"

export default function ContactsPage() {
  const scrollToForm = useScrollToForm()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' })

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/WTS.pdf'
    link.download = 'WTS.pdf'
    link.target = '_blank'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        name: formData.get('name') as string,
        company: formData.get('company') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        projectType: formData.get('projectType') as string,
        budget: formData.get('budget') as string,
        description: formData.get('description') as string,
        privacy: formData.get('privacy') === 'on'
      }

      const response = await fetch('http://localhost:5000/api/contacts/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus({ 
          type: 'success', 
          message: 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.' 
        })
        // Сброс формы
        if (e.currentTarget) {
          e.currentTarget.reset()
        }
      } else {
        throw new Error(result.error || 'Ошибка отправки заявки')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus({ 
        type: 'error', 
        message: 'Не удалось отправить заявку. Попробуйте еще раз или свяжитесь с нами напрямую.' 
      })
    } finally {
      setIsSubmitting(false)
    }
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
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                Контакты
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
              Готовы обсудить ваш проект? Свяжитесь с нами любым удобным способом
            </p>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 p-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-8">
                    Оставить{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                      заявку
                    </span>
                  </h2>

                  <form className="space-y-6" data-form="application" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Имя *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all duration-300"
                          placeholder="Ваше имя"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Компания</label>
                        <input
                          type="text"
                          name="company"
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#A020F0] focus:ring-1 focus:ring-[#A020F0] transition-all duration-300"
                          placeholder="Название компании"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Телефон</label>
                        <input
                          type="tel"
                          name="phone"
                          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#A020F0] focus:ring-1 focus:ring-[#A020F0] transition-all duration-300"
                          placeholder="+7 (999) 123-45-67"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Тип проекта *</label>
                      <select
                        name="projectType"
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all duration-300"
                      >
                        <option value="">Выберите тип проекта</option>
                        <option value="ai">AI решения</option>
                        <option value="mobile">Мобильное приложение</option>
                        <option value="web">Веб-приложение</option>
                        <option value="consulting">IT консалтинг</option>
                        <option value="other">Другое</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Бюджет</label>
                      <select 
                        name="budget"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#A020F0] focus:ring-1 focus:ring-[#A020F0] transition-all duration-300">
                        <option value="">Выберите бюджет</option>
                        <option value="small">До 500 000 ₽</option>
                        <option value="medium">500 000 - 2 000 000 ₽</option>
                        <option value="large">2 000 000 - 5 000 000 ₽</option>
                        <option value="enterprise">Свыше 5 000 000 ₽</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Описание проекта *</label>
                      <textarea
                        name="description"
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF] transition-all duration-300 resize-none"
                        placeholder="Расскажите подробнее о вашем проекте, целях и требованиях..."
                      ></textarea>
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="privacy"
                        name="privacy"
                        required
                        className="mt-1 w-4 h-4 text-[#00F0FF] bg-gray-800 border-gray-600 rounded focus:ring-[#00F0FF] focus:ring-2"
                      />
                      <label htmlFor="privacy" className="text-sm text-gray-300">
                        Я согласен с{" "}
                        <a href="#" className="text-[#00F0FF] hover:text-[#A020F0] transition-colors duration-300">
                          политикой конфиденциальности
                        </a>{" "}
                        и обработкой персональных данных *
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-[#00F0FF] focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
                    </button>

                    {submitStatus.type && (
                      <div className={`p-4 rounded-lg ${
                        submitStatus.type === 'success' 
                          ? 'bg-green-500/20 border border-green-500/50 text-green-400' 
                          : 'bg-red-500/20 border border-red-500/50 text-red-400'
                      }`}>
                        {submitStatus.message}
                      </div>
                    )}
                  </form>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                {/* Contact Methods */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 p-8">
                    <h3 className="text-xl font-bold mb-6 text-[#A020F0]">Свяжитесь с нами</h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium text-white">Email</div>
                          <div className="text-gray-400">wwebtechsolution@outlook.com</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#A020F0] to-[#00F0FF] flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                        </div>
                        <div>
                          <div className="font-medium text-white">Телефон</div>
                          <div className="text-gray-400">+7 (921) 802-48-36</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 p-8">
                    <h3 className="text-xl font-bold mb-6 text-[#00F0FF]">Время работы</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-300">Режим работы</span>
                        <span className="text-white font-semibold">24/7</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[#00F0FF] font-medium">{""}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#A020F0]/5 to-[#00F0FF]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 p-8">
                    <h3 className="text-xl font-bold mb-6 text-[#A020F0]">Мы в соцсетях</h3>
                    <div className="flex gap-4">
                      {/* WhatsApp */}
                      <a
                        href="https://wa.me/+79218024836"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                        </svg>
                      </a>
                      {/* Telegram */}
                      <a
                        href="https://t.me/dmitriii_D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#A020F0] to-[#00F0FF] flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                        </svg>
                      </a>
                      {/* Instagram */}
                      <a
                        href="https://www.instagram.com/webtechsolutioon/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#A020F0] flex items-center justify-center hover:scale-110 transition-transform duration-300"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.281-.073-1.689-.073-4.948 0-3.204.013-3.583.072-4.948.196-4.354-2.617-6.78-6.979-6.98-1.281-.057-1.69-.073-4.949-.073zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.281.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.057-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Часто задаваемые{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                вопросы
              </span>
            </h2>

            <div className="space-y-6">
              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#00F0FF]/50 transition-all duration-300 p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-3 text-[#00F0FF]">
                    Сколько времени занимает разработка проекта?
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Время разработки зависит от сложности проекта. Простые веб-сайты — 10 дней, полная разработка
                    интернет-магазинов до 3 месяцев, сложные AI-решения до 2 месяцев. Точные сроки обсуждаются
                    индивидуально.
                  </p>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#A020F0]/50 transition-all duration-300 p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-3 text-[#A020F0]">
                    Предоставляете ли вы поддержку после запуска?
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Да, мы предоставляем техническую поддержку и сопровождение проектов. Включает исправление ошибок,
                    обновления, консультации и развитие функционала по мере необходимости.
                  </p>
                </div>
              </div>

              <div className="group relative bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl border border-gray-700/50 hover:border-[#00F0FF]/50 transition-all duration-300 p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/5 to-[#A020F0]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold mb-3 text-[#00F0FF]">Работаете ли вы с международными клиентами?</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Конечно! Мы работаем с клиентами по всему миру. Наша команда свободно владеет английским языком и
                    имеет опыт работы с международными проектами и стандартами.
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
              Готовы начать{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
                сотрудничество?
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Мы ответим на ваши вопросы в крайтчайшее время и предложим оптимальное решение
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={scrollToForm}
                className="px-8 py-4 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#00F0FF]/25 transition-all duration-300 hover:scale-105"
              >
                Заказать звонок
              </button>
              <button 
                onClick={handleDownload}
                className="px-8 py-4 border border-gray-700 text-white font-semibold rounded-xl hover:border-[#A020F0] hover:bg-[#A020F0]/10 transition-all duration-300"
              >
                Скачать презентацию
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
