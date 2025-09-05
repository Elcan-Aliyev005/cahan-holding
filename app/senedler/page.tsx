import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { FileText, Download, Eye, Search, CheckCircle } from "lucide-react"

const documentCategories = [
  {
    id: 1,
    title: "Sağlamlıq arayışı",
    description: "İş yerində tələb olunan sağlamlıq vəziyyəti haqqında arayış",
    documents: [
      { name: "Ümumi sağlamlıq arayışı", type: "PDF", size: "245 KB", updated: "2024-01-15" },
      { name: "Psixoloji sağlamlıq arayışı", type: "PDF", size: "189 KB", updated: "2024-01-10" },
      { name: "Xüsusi şərtlər üçün arayış", type: "PDF", size: "312 KB", updated: "2024-01-08" },
    ],
    requirements: ["Şəxsiyyət vəsiqəsi", "Laborator analizləri", "Həkim müayinəsi"],
    price: "15 AZN",
    duration: "1-2 iş günü",
  },
  {
    id: 2,
    title: "İşə qəbul üçün sənədlər",
    description: "Yeni işə başlamaq üçün tələb olunan tibbi sənədlər",
    documents: [
      { name: "İşə qəbul tibbi arayışı", type: "PDF", size: "298 KB", updated: "2024-01-12" },
      { name: "Peşə xəstəlikləri müayinəsi", type: "PDF", size: "267 KB", updated: "2024-01-09" },
      { name: "Vaksinasiya vəsiqəsi", type: "PDF", size: "156 KB", updated: "2024-01-05" },
    ],
    requirements: ["Şəxsiyyət vəsiqəsi", "İş yerindən məktub", "Əvvəlki tibbi sənədlər"],
    price: "20 AZN",
    duration: "2-3 iş günü",
  },
  {
    id: 3,
    title: "Analiz nəticələri",
    description: "Laborator və instrumental müayinə nəticələri",
    documents: [
      { name: "Qan analizi nəticəsi", type: "PDF", size: "178 KB", updated: "2024-01-14" },
      { name: "Sidik analizi nəticəsi", type: "PDF", size: "134 KB", updated: "2024-01-13" },
      { name: "EKQ nəticəsi", type: "PDF", size: "223 KB", updated: "2024-01-11" },
    ],
    requirements: ["Həkim göndərişi", "Şəxsiyyət vəsiqəsi"],
    price: "5-25 AZN",
    duration: "1 iş günü",
  },
  {
    id: 4,
    title: "Evlilik müraciəti",
    description: "Nikah üçün tələb olunan tibbi arayış",
    documents: [
      { name: "Evlilik tibbi arayışı", type: "PDF", size: "201 KB", updated: "2024-01-07" },
      { name: "Genetik müşavirə", type: "PDF", size: "289 KB", updated: "2024-01-04" },
    ],
    requirements: ["Şəxsiyyət vəsiqəsi", "Laborator analizləri", "Həkim müayinəsi"],
    price: "18 AZN",
    duration: "1-2 iş günü",
  },
  {
    id: 5,
    title: "Sürücülük vəsiqəsi",
    description: "Sürücülük vəsiqəsi almaq üçün tibbi arayış",
    documents: [
      { name: "Sürücülük tibbi arayışı", type: "PDF", size: "234 KB", updated: "2024-01-06" },
      { name: "Görmə müayinəsi", type: "PDF", size: "167 KB", updated: "2024-01-03" },
    ],
    requirements: ["Şəxsiyyət vəsiqəsi", "Oftalmoloji müayinə", "Nevroloji müayinə"],
    price: "22 AZN",
    duration: "1 iş günü",
  },
  {
    id: 6,
    title: "Təhsil müəssisələri",
    description: "Məktəb, universitet və digər təhsil müəssisələri üçün",
    documents: [
      { name: "Məktəb arayışı", type: "PDF", size: "198 KB", updated: "2024-01-02" },
      { name: "Universitet arayışı", type: "PDF", size: "245 KB", updated: "2023-12-28" },
      { name: "İdman arayışı", type: "PDF", size: "176 KB", updated: "2023-12-25" },
    ],
    requirements: ["Şəxsiyyət vəsiqəsi", "Valideyn razılığı (18 yaşdan aşağı)", "Vaksinasiya kartı"],
    price: "12 AZN",
    duration: "1 iş günü",
  },
]

export default function DocumentsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Sənədlər</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Müxtəlif məqsədlər üçün tələb olunan tibbi sənədlər və arayışlar haqqında məlumat
        </p>
      </div>

      {/* Search */}
      <div className="mb-8 flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Sənəd növü axtarın..." className="pl-10" />
        </div>
        <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
          Hamısı
        </Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-green-50">
          Tez hazır
        </Badge>
      </div>

      {/* Document Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {documentCategories.map((category) => (
          <Card key={category.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <FileText className="h-8 w-8 text-green-600 mb-2" />
                <div className="text-right">
                  <div className="text-lg font-semibold text-green-600">{category.price}</div>
                  <div className="text-xs text-gray-500">{category.duration}</div>
                </div>
              </div>
              <CardTitle className="text-xl">{category.title}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Requirements */}
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Tələb olunan sənədlər:
                </h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  {category.requirements.map((req, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Available Documents */}
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  Mövcud sənədlər:
                </h4>
                <div className="space-y-2">
                  {category.documents.slice(0, 2).map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded text-sm">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-400" />
                        <span>{doc.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {doc.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {category.documents.length > 2 && (
                    <p className="text-xs text-gray-500 pl-2">+{category.documents.length - 2} daha çox sənəd</p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button className="flex-1 bg-green-600 hover:bg-green-700" asChild>
                  <Link href={`/qebul?document=${category.id}`}>Sifariş ver</Link>
                </Button>
                <Button variant="outline" size="sm">
                  Ətraflı
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Process Information */}
      <div className="bg-blue-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Sənəd alma prosesi</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              1
            </div>
            <h3 className="font-semibold mb-2">Qeydiyyat</h3>
            <p className="text-sm text-gray-600">Onlayn və ya telefon vasitəsilə qeydiyyatdan keçin</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              2
            </div>
            <h3 className="font-semibold mb-2">Müayinə</h3>
            <p className="text-sm text-gray-600">Həkim müayinəsi və lazımi analizlərin aparılması</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              3
            </div>
            <h3 className="font-semibold mb-2">Hazırlıq</h3>
            <p className="text-sm text-gray-600">Sənədlərin hazırlanması və rəsmiləşdirilməsi</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              4
            </div>
            <h3 className="font-semibold mb-2">Təhvil</h3>
            <p className="text-sm text-gray-600">Hazır sənədlərin təhvil verilməsi</p>
          </div>
        </div>
      </div>
    </div>
  )
}
