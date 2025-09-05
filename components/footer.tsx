import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-green-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">Az</span>
              </div>
              <span className="font-bold text-xl text-green-600">Medical</span>
            </div>
            <p className="text-sm text-gray-600">
              Sağlamlığınız bizim üçün önəmlidir. Peşəkar həkim heyəti və müasir avadanlıqlarla xidmətinizdəyik.
            </p>
          </div>

          {/* Klinikalar */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Klinikalarımız</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div>
                <p className="font-medium">Mərkəzi Klinika</p>
                <p className="flex items-start gap-1">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  Bakı şəhəri, Nəsimi rayonu, Azadlıq prospekti 123
                </p>
                <p className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  +994 12 555-55-55
                </p>
              </div>
              <div>
                <p className="font-medium">Yasamal Filialı</p>
                <p className="flex items-start gap-1">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  Bakı şəhəri, Yasamal rayonu, Şərifzadə küçəsi 45
                </p>
                <p className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  +994 12 444-44-44
                </p>
              </div>
            </div>
          </div>

          {/* Əlaqə */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Əlaqə</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@azmedical.az
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +994 12 555-55-55
              </p>
              <div className="flex gap-3 pt-2">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-green-600 cursor-pointer" />
                <Instagram className="h-5 w-5 text-gray-400 hover:text-green-600 cursor-pointer" />
                <Twitter className="h-5 w-5 text-gray-400 hover:text-green-600 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Qanuni məlumatlar */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Qanuni məlumatlar</h3>
            <div className="space-y-2 text-sm">
              <Link href="/qanunlar" className="block text-gray-600 hover:text-green-600">
                Qanunlar
              </Link>
              <Link href="/standartlar" className="block text-gray-600 hover:text-green-600">
                Standartlar
              </Link>
              <Link href="/mexfilik" className="block text-gray-600 hover:text-green-600">
                Məxfilik Siyasəti
              </Link>
              <Link href="/sertler" className="block text-gray-600 hover:text-green-600">
                İstifadə Şərtləri
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2024 AzMedical. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </footer>
  )
}
