"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, BookOpen, Play, FileText } from "lucide-react";
import { getToolBySlug, getResourcesByTool } from "@/lib/data";
import { ResourceCard } from "@/components/ResourceCard";
import { VideoPlayer } from "@/components/VideoPlayer";
import { useState } from "react";

export default function ToolPage() {
  const params = useParams();
  const slug = params.slug as string;
  const tool = getToolBySlug(slug);
  const toolResources = getResourcesByTool(slug);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold mb-4">工具未找到</h1>
          <Link href="/" className="text-primary-600 hover:underline">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  const videos = toolResources.filter((r) => r.type === "video");
  const docs = toolResources.filter((r) => r.type === "documentation");

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      {/* Header */}
      <header
        className="text-white py-8 sm:py-12"
        style={{ backgroundColor: tool.color }}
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
            <span className="text-4xl sm:text-5xl">{tool.icon}</span>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold truncate">{tool.name}</h1>
              <p className="text-white/80 mt-1 sm:mt-2 text-sm sm:text-base line-clamp-2">{tool.description}</p>
            </div>
          </div>

          <div className="mt-4 sm:mt-6 flex gap-3 sm:gap-4">
            <a
              href={tool.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base"
            >
              <ExternalLink className="w-4 h-4" />
              官方文档
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Learning Path */}
        <section className="mb-10 sm:mb-12">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600" />
            学习路径
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {tool.learningPath.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-xl p-4 sm:p-6 border hover:shadow-lg transition-shadow"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold mb-3 sm:mb-4"
                  style={{ backgroundColor: tool.color }}
                >
                  {step.step}
                </div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">{step.title}</h3>
                <ul className="space-y-1.5 sm:space-y-2">
                  {step.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-600 text-xs sm:text-sm">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: tool.color }} />
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Videos */}
        {videos.length > 0 && (
          <section className="mb-10 sm:mb-12">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />
              视频教程
            </h2>

            {selectedVideo ? (
              <div className="mb-4 sm:mb-6">
                <VideoPlayer
                  resource={videos.find((v) => v.id === selectedVideo)!}
                  className="mb-4"
                />
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  返回列表
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                {videos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => setSelectedVideo(video.id)}
                    className="cursor-pointer"
                  >
                    <ResourceCard resource={video} />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Documentation */}
        {docs.length > 0 && (
          <section className="mb-10 sm:mb-12">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500" />
              官方文档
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
      </main>
    </div>
  );
}