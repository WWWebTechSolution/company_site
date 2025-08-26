import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#0D0D15] border-t border-[#00F0FF]/20 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-[#00F0FF] font-mono">
              WebTech<span className="text-[#A020F0]">Solution</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Создаем инновационные технологические решения для бизнеса будущего
            </p>
            <div className="flex space-x-4">
              <Button
                size="sm"
                variant="outline"
                className="border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10 bg-transparent"
              >
                <Github className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10 bg-transparent"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-[#00F0FF]/30 text-[#00F0FF] hover:bg-[#00F0FF]/10 bg-transparent"
              >
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Услуги</h3>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-[#00F0FF] transition-colors duration-300 text-sm">
                Мобильные приложения
              </a>
              <a href="#" className="block text-gray-400 hover:text-[#00F0FF] transition-colors duration-300 text-sm">
                SaaS-платформы
              </a>
              <a href="#" className="block text-gray-400 hover:text-[#00F0FF] transition-colors duration-300 text-sm">
                AI-интеграция
              </a>
              <a href="#" className="block text-gray-400 hover:text-[#00F0FF] transition-colors duration-300 text-sm">
                API-разработка
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Контакты</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <Mail className="w-4 h-4 text-[#00F0FF]" />
                <span>hello@devcore.solutions</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[#00F0FF]" />
                <span>+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[#00F0FF]" />
                <span>Москва, Россия</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-lg">Подписка</h3>
            <p className="text-gray-400 text-sm">Получайте новости о технологиях и наших проектах</p>
            <div className="space-y-2">
              <Input
                placeholder="Ваш email"
                className="bg-[#1A1A2E]/50 border-[#00F0FF]/20 text-white placeholder:text-gray-500 focus:border-[#00F0FF]"
              />
              <Button
                size="sm"
                className="w-full bg-gradient-to-r from-[#00F0FF] to-[#A020F0] hover:from-[#00F0FF]/80 hover:to-[#A020F0]/80 text-black font-semibold"
              >
                Подписаться
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#00F0FF]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">© 2024 WebTechSolution. Все права защищены.</p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-[#00F0FF] transition-colors duration-300">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00F0FF] transition-colors duration-300">
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
