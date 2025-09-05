import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowLeft, Share2, Facebook, Twitter, Linkedin } from "lucide-react"

// This would normally come from a database or API
const getNewsArticle = (slug: string) => {
  const articles = [
    {
      id: 1,
      title: "Yeni kardioloji şöbəsi açıldı",
      slug: "yeni-kardioloji-sobesi",
      excerpt: "Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi fəaliyyətə başladı",
      content: `
        <p>Hörmətli pasiyentlər və həmkarlar!</p>
        
        <p>Xəstəxanamızda müasir avadanlıqlarla təchiz olunmuş kardioloji şöbəsi rəsmi olaraq fəaliyyətə başladı. Yeni şöbəmiz ən son texnologiyalar və beynəlxalq standartlara uyğun avadanlıqlarla təchiz edilib.</p>
        
        <h3>Şöbənin imkanları:</h3>
        <ul>
          <li>Müasir EKQ və Holter monitoru sistemləri</li>
          <li>Yüksək keyfiyyətli Exo-KQ avadanlığı</li>
          <li>Stress test laboratoriyası</li>
          <li>24 saatlık kardioloji monitorinq</li>
        </ul>
        
        <p>Kardioloji şöbəmizin rəhbəri, 18 illik təcrübəsi olan Dr. Səbinə Əliyeva təyin edilib. Dr. Əliyeva Mayo Clinic və Charité Berlin kimi nüfuzlu tibbi mərkəzlərdə təcrübə keçib.</p>
        
        <h3>Xidmətlər:</h3>
        <p>Yeni şöbəmizdə aşağıdakı xidmətlər göstərilir:</p>
        <ul>
          <li>Ürək xəstəliklərinin diaqnostikası</li>
          <li>Preventiv kardiologiya</li>
          <li>İnvaziv kardiologiya prosedurları</li>
          <li>Kardioloji reabilitasiya</li>
        </ul>
        
        <p>Qəbul üçün əvvəlcədən yazılmaq tələb olunur. Əlaqə nömrəsi: +994 12 555-55-55</p>
      `,
      tags: ["kardioloji", "yenilik", "texnologiya"],
      publishedAt: "2024-01-15",
      readTime: "3 dəq",
      image: "/placeholder.svg?key=news1",
    },
    {
      id: 2,
      title: "Pediatriya şöbəsinin müvəqqəti köçürülməsi",
      slug: "pediatriya-kocurulmesi",
      excerpt: "Təmir işləri ilə əlaqədar pediatriya şöbəsi müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb",
      content: `
        <p><strong>Hörmətli pasiyentlər və valideynlər!</strong></p>
        
        <p>Sizə məlumat veririk ki, pediatriya şöbəmizdə aparılan təmir və yenidənqurma işləri ilə əlaqədar, şöbə müvəqqəti olaraq 2-ci mərtəbəyə köçürülüb.</p>
        
        <h3>Yeni yerləşmə məlumatları:</h3>
        <ul>
          <li><strong>Mərtəbə:</strong> 2-ci mərtəbə</li>
          <li><strong>Otaq nömrələri:</strong> 201-210</li>
          <li><strong>Qəbul saatları:</strong> Həmən qalır (09:00-18:00)</li>
        </ul>
        
        <p>Təmir işləri təxminən 3 həftə davam edəcək. Bu müddət ərzində bütün pediatrik xidmətlər yeni yerləşmədə davam etdiriləcək.</p>
        
        <h3>Dəyişikliklər:</h3>
        <ul>
          <li>Giriş: Əsas girişdən deyil, yan girişdən</li>
          <li>Lift: 2-ci mərtəbəyə birbaşa çıxış</li>
          <li>Gözləmə zalı: Genişləndirilmiş və yenilənmiş</li>
        </ul>
        
        <p>Yaranmış narahatlığa görə üzr istəyirik. Əlavə məlumat üçün: +994 12 444-44-44</p>
        
        <p><em>AzMedical İdarəsi</em></p>
      `,
      tags: ["pediatriya", "köçürmə", "xəbərdarlıq"],
      publishedAt: "2024-01-12",
      readTime: "2 dəq",
      image: "/placeholder.svg?key=news2",
    },
  ]

  return articles.find((article) => article.slug === slug)
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = getNewsArticle(params.slug)

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Xəbər tapılmadı</h1>
        <p className="text-gray-600 mb-8">Axtardığınız xəbər mövcud deyil və ya silinib.</p>
        <Button asChild>
          <Link href="/xeberler">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Xəbərlərə qayıt
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/xeberler">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Xəbərlərə qayıt
          </Link>
        </Button>
      </div>

      {/* Article Header */}
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(article.publishedAt).toLocaleDateString("az-AZ", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {article.readTime} oxunma
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-balance">{article.title}</h1>

          <p className="text-xl text-gray-600 mb-6 text-pretty">{article.excerpt}</p>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Paylaş:</span>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-8">
          <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
        </div>

        {/* Article Content */}
        <Card>
          <CardContent className="p-8">
            <div
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-li:text-gray-700 prose-strong:text-gray-900"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </CardContent>
        </Card>

        {/* Related Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Oxşar xəbərlər</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 rounded-t-lg">
                <img src="/placeholder.svg?key=related1" alt="Oxşar xəbər" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 hover:text-green-600 transition-colors">
                  <Link href="/xeberler/covid-vaksinasiya">COVID-19 vaksinasiyası davam edir</Link>
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Klinikamızda COVID-19 əleyhinə vaksinasiya proqramı davam etdirilir
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    vaksinasiya
                  </Badge>
                  <span className="text-xs text-gray-500">10 Yanvar 2024</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 rounded-t-lg">
                <img src="/placeholder.svg?key=related2" alt="Oxşar xəbər" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 hover:text-green-600 transition-colors">
                  <Link href="/xeberler/yeni-laborator-avadanliqlar">Yeni laborator avadanlıqları</Link>
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Laboratorumuzda yeni nəsil analiz avadanlıqları quraşdırıldı
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    texnologiya
                  </Badge>
                  <span className="text-xs text-gray-500">8 Yanvar 2024</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
