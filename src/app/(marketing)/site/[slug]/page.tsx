import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { BlockRenderer } from "@/components/blocks/block-renderer";

type SitePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SitePage({ params }: SitePageProps) {
  const { slug } = await params;

  const site = await prisma.site.findUnique({
    where: { slug },
  });

  if (!site) {
    notFound();
  }

  // TODO: 将来可改为读取 site.homePageContent（Json 字段）
  const mockContent = [
    {
      type: "hero",
      data: {
        title: site.name,
        subtitle: site.description ?? "六大茶山 · 品味茶之本真",
        backgroundImage:
          "https://images.pexels.com/photos/1601519/pexels-photo-1601519.jpeg?auto=compress&cs=tinysrgb&w=1600",
      },
    },
  ] as const;

  return (
    <div className="min-h-screen bg-zinc-50">
      <BlockRenderer content={mockContent as any} />
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            {site.name}
          </h1>
          {site.domain ? (
            <p className="text-sm text-zinc-500">
              绑定域名：<span className="font-mono">{site.domain}</span>
            </p>
          ) : null}
        </header>
      </main>
    </div>
  );
}


