"use client"

import { Button } from "@/components/ui/button"
import { Squares } from "@/components/ui/squares-background"
import { useEffect, useState } from "react"
import { useScrollToForm } from "@/hooks/use-scroll-to-form"

export function HeroSection() {
  const scrollToForm = useScrollToForm()
  const [isBackgroundLoaded, setIsBackgroundLoaded] = useState(false)
  const [showContent, setShowContent] = useState(false)

  const [codeLines] = useState([
    "import tensorflow as tf",
    "",
    "model = tf.keras.Sequential([",
    "  tf.keras.layers.Dense(128, activation='relu'),",
    "  tf.keras.layers.Dropout(0.2),",
    "  tf.keras.layers.Dense(10, activation='softmax')",
    "])",
    "",
    "model.compile(",
    "  optimizer='adam',",
    "  loss='sparse_categorical_crossentropy',",
    "  metrics=['accuracy']",
    ")",
    "",
    "# Train the model",
    "model.fit(x_train, y_train,",
    "         epochs=10,",
    "         validation_data=(x_test, y_test))",
    "",
    "# Evaluate performance",
    "test_loss, test_acc = model.evaluate(x_test, y_test)",
    "print(f'Test accuracy: {test_acc:.4f}')",
    "",
    "# Make predictions",
    "predictions = model.predict(x_test[:5])",
    "predicted_classes = tf.argmax(predictions, axis=1)",
  ])

  const [displayedCode, setDisplayedCode] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    // Имитируем загрузку фона
    const backgroundTimer = setTimeout(() => {
      setIsBackgroundLoaded(true)
    }, 500)

    return () => clearTimeout(backgroundTimer)
  }, [])

  useEffect(() => {
    // Показываем контент после загрузки фона
    if (isBackgroundLoaded) {
      const contentTimer = setTimeout(() => {
        setShowContent(true)
      }, 300)

      return () => clearTimeout(contentTimer)
    }
  }, [isBackgroundLoaded])

  useEffect(() => {
    if (!showContent) return

    const interval = setInterval(() => {
      const fullCode = codeLines.join("\n")

      if (currentIndex >= fullCode.length) {
        setCurrentIndex(0)
        setDisplayedCode("")
      } else {
        setDisplayedCode(fullCode.substring(0, currentIndex + 1))
        setCurrentIndex((prev) => prev + 1)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [currentIndex, codeLines, showContent])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D0D15] select-none">
      {/* Background Video */}
      <div
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${isBackgroundLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-65">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%A1%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0_1-MezZ9GkLReixkkaqFOVNxjyGFuccnS.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-[#0D0D15]/35"></div>
      </div>

      {/* Animated Background - reduced opacity to work with video */}
      <div
        className={`absolute inset-0 opacity-15 transition-opacity duration-1000 ${isBackgroundLoaded ? "opacity-15" : "opacity-0"}`}
      >
        <Squares direction="diagonal" speed={0.3} squareSize={60} borderColor="#00F0FF20" hoverFillColor="#A020F020" />
      </div>

      {/* AI Neural Networks Logos - Floating around the screen */}
      <div
        className={`absolute inset-0 pointer-events-none hidden md:block transition-opacity duration-1000 delay-500 ${showContent ? "opacity-100" : "opacity-0"}`}
      >
        {/* ChatGPT Logo */}
        <div className="absolute top-20 left-1/4 w-12 h-12 opacity-40 animate-float">
          <img src="/chatgpt-logo.png" alt="" className="w-full h-full rounded-full" />
        </div>

        {/* DeepSeek Logo */}
        <div className="absolute top-32 right-1/4 w-16 h-16 opacity-45 animate-float-delayed">
          <img src="/deepseek-logo.png" alt="" className="w-full h-full rounded-lg" />
        </div>

        {/* Claude Logo */}
        <div className="absolute bottom-1/3 left-16 w-14 h-14 opacity-40 animate-float-slow">
          <img src="/claude-logo.png" alt="" className="w-full h-full rounded-full" />
        </div>

        {/* Gemini Logo */}
        <div className="absolute bottom-1/4 right-20 w-12 h-12 opacity-35 animate-pulse">
          <img src="/gemini-logo.png" alt="" className="w-full h-full rounded-lg" />
        </div>

        {/* Midjourney Logo */}
        <div className="absolute top-1/2 left-8 w-12 h-12 opacity-30 animate-float">
          <img src="/midjourney-logo.png" alt="" className="w-full h-full rounded-lg" />
        </div>

        {/* Stable Diffusion Logo */}
        <div className="absolute top-2/3 right-12 w-14 h-14 opacity-35 animate-float-delayed">
          <img src="/stable-diffusion-logo.png" alt="" className="w-full h-full rounded-lg" />
        </div>

        {/* Perplexity Logo */}
        <div className="absolute top-1/3 right-1/3 w-10 h-10 opacity-30 animate-float-slow">
          <img src="/perplexity-logo.png" alt="" className="w-full h-full rounded-full" />
        </div>

        {/* Runway ML Logo */}
        <div className="absolute bottom-1/2 left-1/3 w-12 h-12 opacity-25 animate-float">
          <img src="/runway-logo.png" alt="" className="w-full h-full rounded-lg" />
        </div>
      </div>

      {/* Animated Circle with Video and Particle Ring - Desktop Only */}
      <div
        className={`absolute top-1/4 md:top-1/3 left-4 md:left-8 lg:left-16 w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 hidden md:block pointer-events-none transition-all duration-1000 delay-700 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <div className="relative w-full h-full">
          {/* Particle Ring */}
          <div className="absolute inset-0 w-full h-full">
            {/* Generate 12 particles around the circle */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-[#00F0FF] to-[#A020F0] rounded-full opacity-70"
                style={{
                  animation: `particle-orbit-${i % 4} ${3 + (i % 3)}s linear infinite`,
                  transformOrigin: "50% 50%",
                }}
              />
            ))}
          </div>

          {/* Main Circle with Video */}
          <div className="absolute inset-3 bg-[#0D0D15] rounded-full border border-[#00F0FF]/20 overflow-hidden">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover rounded-full opacity-80">
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%A1%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0_12-yTXGKEieujx8i6xdaS2Txnu0j4X6PN.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>

      {/* Animated Code - Desktop Only */}
      <div
        className={`absolute top-16 right-4 md:right-8 lg:right-16 xl:right-24 opacity-60 font-mono text-xs lg:text-sm text-[#00F0FF] hidden md:block pointer-events-none transition-all duration-1000 delay-1000 ${showContent ? "opacity-60 translate-x-0" : "opacity-0 translate-x-4"}`}
      >
        <div className="max-w-xs lg:max-w-sm">
          <pre className="whitespace-pre-wrap text-[#00F0FF] leading-relaxed">{displayedCode}</pre>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`relative z-10 text-center max-w-4xl mx-auto px-4 md:px-6 transition-all duration-1000 delay-500 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-400 mb-4 md:mb-6 leading-tight select-none">
          Заряжаем будущее
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#A020F0]">
            веб-разработки
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 md:mb-8 font-mono max-w-2xl mx-auto select-none px-2">
          Создаем инновационные веб-решения для малого и среднего бизнеса с использованием самых передовых технологий
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={scrollToForm}
            size="lg"
            className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#FF6B35]/80 hover:to-[#F7931E]/80 text-white font-semibold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.5)] select-none"
          >
            Описать готовый проект
          </Button>

          <Button
            onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSd77K3TesMhL3IbrsDXczhF9V3CULKpNR38WoLgpVLiUAYNIw/viewform?usp=dialog', '_blank')}
            size="lg"
            className="bg-gradient-to-r from-[#00F0FF] to-[#A020F0] hover:from-[#00F0FF]/80 hover:to-[#A020F0]/80 text-black font-semibold px-6 md:px-8 py-3 md:py-4 text-sm md:text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] select-none"
          >
            Получить сайт за 30 минут
          </Button>
        </div>
      </div>
    </section>
  )
}
