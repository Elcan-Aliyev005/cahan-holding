import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Calendar, Search, ArrowRight } from "lucide-react"

const news = [
  {
    id: 1,
    title: "Yeni kardioloji şöbəsi açıldı",
    slug: "yeni-kardioloji-sobesi",
    excerpt: "Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi fəaliyyətə başladı",
    content: "Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi fəaliyyətə başladı...",
    tags: ["kardioloji", "yenilik", "texnologiya"],
    publishedAt: "2024-01-15",
    isActive: true,
    image: "/placeholder.svg?key=news1",
  },
  {
    id: 2,
    title: "Pediatriya şöbəsinin müvəqqəti köçürülməsi",
    slug: "pediatriya-kocurulmesi",
    excerpt: "Təmir işləri ilə əlaqədar pediatriya şöbəsi müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb",
    content:
      "Hörmətli pasiyentlər! Təmir işləri ilə əlaqədar pediatriya şöbəsi müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb...",
    tags: ["pediatriya", "köçürmə", "xəbərdarlıq"],
    publishedAt: "2024-01-12",
    isActive: true,
    image: "/placeholder.svg?key=news2",
  },
  {
    id: 3,
    title: "COVID-19 vaksinasiyası davam edir",
    slug: "covid-vaksinasiya",
    excerpt: "Klinikamızda COVID-19 əleyhinə vaksinasiya proqramı davam etdirilir",
    content: "Klinikamızda COVID-19 əleyhinə vaksinasiya proqramı davam etdirilir...",
    tags: ["vaksinasiya", "covid-19", "sağlamlıq"],
    publishedAt: "2024-01-10",
    isActive: true,
    image: "/placeholder.svg?key=news3",
  },
  {
    id: 4,
    title: "Yeni laborator avadanlıqları",
    slug: "yeni-laborator-avadanliqlar",
    excerpt: "Laboratorumuzda yeni nəsil analiz avadanlıqları quraşdırıldı",
    content: "Laboratorumuzda yeni nəsil analiz avadanlıqları quraşdırıldı...",
    tags: ["laborator", "avadanlıq", "texnologiya"],
    publishedAt: "2024-01-08",
    isActive: true,
    image: "/placeholder.svg?key=news4",
  },
  {
    id: 5,
    title: "Həkim heyətində yeniliklər",
    slug: "hekim-heyeti-yenilik",
    excerpt: "Komandamıza yeni mütəxəssis həkimlər qoşuldu",
    content: "Komandamıza yeni mütəxəssis həkimlər qoşuldu...",
    tags: ["həkim", "komanda", "yenilik"],
    publishedAt: "2024-01-05",
    isActive: true,
    image: "/placeholder.svg?key=news5",
  },
  {
    id: 6,
    title: "Bayram günlərində iş rejimi",
    slug: "bayram-is-rejimi",
    excerpt: "Yeni il bayramları zamanı klinikamızın iş rejimi haqqında məlumat",
    content: "Yeni il bayramları zamanı klinikamızın iş rejimi haqqında məlumat...",
    tags: ["bayram", "iş rejimi", "məlumat"],
    publishedAt: "2023-12-28",
    isActive: true,
    image: "/placeholder.svg?key=news6",
  },
]

const categories = [
  { name: "Hamısı", count: news.length },
  { name: "Yeniliklər", count: 3 },
  { name: "Xəbərdarlıqlar", count: 2 },
  { name: "Sağlamlıq", count: 4 },
]

export default function NewsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Xəbərlər</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
          Klinikamızın fəaliyyəti, yeniliklər və vacib elanlar haqqında son xəbərlər
        </p>
      </div>

      {/* Search and Categories */}
      <div className="mb-8 space-y-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Xəbərlərdə axtarın..." className="pl-10" />
        </div>

        <div className="flex gap-2 flex-wrap">
          {categories.map((category, index) => (
            <Badge key={index} variant="outline" className="cursor-pointer hover:bg-green-50">
              {category.name} ({category.count})
            </Badge>
          ))}
        </div>
      </div>

      {/* Featured News */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Əsas xəbərlər</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {news.slice(0, 2).map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.publishedAt).toLocaleDateString("az-AZ")}
                </div>
                <CardTitle className="text-xl hover:text-green-600 transition-colors">
                  <Link href={`/xeberler/${article.slug}`}>{article.title}</Link>
                </CardTitle>
                <CardDescription className="text-base">{article.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 flex-wrap">
                    {article.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/xeberler/${article.slug}`}>
                      Oxu
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All News */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Bütün xəbərlər</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.slice(2).map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 overflow-hidden rounded-t-lg">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.publishedAt).toLocaleDateString("az-AZ")}
                </div>
                <CardTitle className="text-lg hover:text-green-600 transition-colors line-clamp-2">
                  <Link href={`/xeberler/${article.slug}`}>{article.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {article.tags.slice(0, 1).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/xeberler/${article.slug}`}>
                      Oxu
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Daha çox xəbər yüklə
        </Button>
      </div>
    </div>
  )
}
