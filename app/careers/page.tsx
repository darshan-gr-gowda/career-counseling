import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fff9f1] to-[#fff3e8]">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-2 text-[#4B3621]">Career Explorer</h1>
          <p className="text-lg text-[#4B3621] text-center mb-8">
            Discover and learn about different career paths and opportunities
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-colors">
              <CardHeader>
                <div className="flex flex-col items-center">
                  <CardTitle className="text-[#4B3621] font-bold">Technology & Computing</CardTitle>
                  <CardDescription className="text-[#4B3621] font-medium">
                    Discover careers in software development, cybersecurity, data science, and more.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-colors">
              <CardHeader>
                <div className="flex flex-col items-center">
                  <CardTitle className="text-[#4B3621] font-bold">Healthcare & Medicine</CardTitle>
                  <CardDescription className="text-[#4B3621] font-medium">
                    Explore opportunities in medical practice, nursing, healthcare administration, and research.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="bg-white/20 backdrop-blur-sm border border-white/20 hover:bg-white/30 transition-colors">
              <CardHeader>
                <div className="flex flex-col items-center">
                  <CardTitle className="text-[#4B3621] font-bold">Science & Research</CardTitle>
                  <CardDescription className="text-[#4B3621] font-medium">
                    Careers in scientific discovery and innovation
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

