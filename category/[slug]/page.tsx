"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, BookOpen, Play, FileText } from "lucide-react";
import { getCategoryBySlug, getToolsByCategory, getResourcesByCategory } from "@/lib/data";
import { ResourceCard } from "@/components/ResourceCard";
import { ToolCard } from "@/components/ToolCard";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold mb-4">分类未找到</h1>
          <Link href="/" className="text-primary-600 hover:underline">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const categoryTools = getToolsByCategory(slug);
  const categoryResources = getResourcesByCategory(slug);
  const videos = categoryResources.filter((r) => r.type === "video").slice(0, 8);
  const docs = categoryResources.filter((r) => r.type === "documentation");

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Header */}
      <header
        className="text-white py-8 sm:py-12"
        style={{ backgroundColor: category.color }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 sm:mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">返回首页</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="text-4xl sm:text-5xl">{category.icon}</span>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold truncate">{category.name}</h1>
              <p className="text-white/80 mt-1 sm:mt-2 text-sm sm:text-base line-clamp-2">{category.description}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Tools in this category */}
        {categoryTools.length > 0 && (
          <section className="mb-10 sm:mb-12">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
              相关工具
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {categoryTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </section>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <section className="mb-10 sm:mb-12">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
              视频教程
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {videos.map((video) => (
                <ResourceCard key={video.id} resource={video} />
              ))}
            </div>
          </section>
        )}

        {/* Documentation */}
        {docs.length > 0 && (
          <section className="mb-10 sm:mb-12">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
              文档资料
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {docs.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-xl p-4 border hover:shadow-lg transition-shadow flex items-center gap-3 sm:gap-4"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-sm sm:text-base truncate">{doc.title}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm line-clamp-2">{doc.description}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {categoryTools.length === 0 && videos.length === 0 && docs.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>该分类暂无资源，敬请期待</p>
          </div>
        )}
      </main>
    </div>
  );
}