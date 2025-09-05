"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, FileText, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react"

interface DocumentsInfoProps {
  serviceId: string
  onContinue: () => void
  onBack: () => void
}

const serviceDocuments = {
  "1": {
    // Terapiya
    required: ["Şəxsiyyət vəsiqəsi", "Əvvəlki tibbi sənədlər (varsa)", "Dərman siyahısı (qəbul etdiyiniz dərmanlar)"],
    recommended: ["Sığorta kartı", "Əvvəlki analiz nəticələri"],
  },
  "2": {
    // Pediatriya
    required: [
      "Uşağın şəxsiyyət vəsiqəsi/doğum şəhadətnaməsi",
      "Valideyn şəxsiyyət vəsiqəsi",
      "Vaksinasiya kartı",
      "Əvvəlki tibbi sənədlər",
    ],
    recommended: ["Sığorta kartı", "Məktəb arayışı (məktəb yaşında uşaqlar üçün)"],
  },
  "3": {
    // Kardiologiya
    required: [
      "Şəxsiyyət vəsiqəsi",
      "Əvvəlki EKQ nəticələri",
      "Qan təzyiqi qeydləri",
      "Qəbul etdiyiniz dərmanların siyahısı",
    ],
    recommended: ["Exo-KQ nəticələri", "Laborator analizləri", "Digər həkimlərin rəyləri"],
  },
}

export function DocumentsInfo({ serviceId, onContinue, onBack }: DocumentsInfoProps) {
  const documents = serviceDocuments[serviceId as keyof typeof serviceDocuments] || {
    required: ["Şəxsiyyət vəsiqəsi"],
    recommended: [],
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tələb olunan sənədlər</h2>
        <p className="text-gray-600">Qəbula gələrkən aşağıdakı sənədləri gətirməyi unutmayın</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Required Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertCircle className="h-5 w-5" />
              Mütləq tələb olunan
            </CardTitle>
            <CardDescription>Bu sənədlər olmadan qəbul mümkün deyil</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {documents.required.map((doc, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                <span className="text-sm font-medium">{doc}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommended Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <FileText className="h-5 w-5" />
              Tövsiyə olunan
            </CardTitle>
            <CardDescription>Bu sənədlər diaqnostikaya kömək edər</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {documents.recommended.length > 0 ? (
              documents.recommended.map((doc, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm">{doc}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 italic">Əlavə sənəd tələb olunmur</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Important Notes */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-yellow-800">Vacib qeydlər</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-yellow-700">
          <ul className="space-y-1">
            <li>• Qəbuldan 15 dəqiqə əvvəl gəlməyiniz tövsiyə olunur</li>
            <li>• Sənədlərin əslini və surətini gətirin</li>
            <li>• Xarici dildə sənədlər tərcümə olunmalıdır</li>
            <li>• Uşaqlar üçün valideyn müşayiəti mütləqdir</li>
          </ul>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Geri
        </Button>
        <Button className="bg-green-600 hover:bg-green-700" onClick={onContinue}>
          Davam et
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
