import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function Home() {
  const sites = await prisma.site.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-10">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
            站点索引
          </h1>
          <p className="text-sm text-zinc-500">
            这里列出了当前已配置的所有站点，你可以点击跳转到对应的前端展示页。
          </p>
        </header>

        {sites.length === 0 ? (
          <p className="text-sm text-zinc-500">暂无站点，请先在 Admin 后台创建。</p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {sites.map((site) => (
              <li key={site.id}>
                <Link
                  href={`/site/${site.slug}`}
                  className="block rounded-lg border bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
                >
                  <h2 className="text-base font-semibold text-zinc-900">
                    {site.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-zinc-500">
                    {site.description || "暂无描述"}
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    /site/{site.slug}
                    {site.domain ? ` · 域名：${site.domain}` : ""}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
