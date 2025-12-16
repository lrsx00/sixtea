import { Hero } from "./hero";

type Block =
  | {
      type: "hero";
      data: {
        title: string;
        subtitle?: string | null;
        backgroundImage?: string | null;
      };
    }
  | {
      type: string;
      data: unknown;
    };

type BlockRendererProps = {
  content?: Block[] | null;
};

export function BlockRenderer({ content }: BlockRendererProps) {
  if (!content || content.length === 0) {
    return null;
  }

  return (
    <div className="space-y-8">
      {content.map((block, index) => {
        if (!block || typeof block !== "object") {
          return (
            <div
              key={index}
              className="rounded-md border border-dashed border-amber-300 bg-amber-50 p-4 text-sm text-amber-800"
            >
              无效的区块数据
            </div>
          );
        }

        switch (block.type) {
          case "hero": {
            const data = block.data as Block["data"] & {
              title?: string;
              subtitle?: string | null;
              backgroundImage?: string | null;
            };
            if (!data?.title) {
              return null;
            }
            return (
              <Hero
                key={index}
                title={data.title}
                subtitle={data.subtitle ?? undefined}
                backgroundImage={data.backgroundImage ?? undefined}
              />
            );
          }
          default:
            return (
              <div
                key={index}
                className="rounded-md border border-dashed border-zinc-300 bg-zinc-50 p-4 text-sm text-zinc-600"
              >
                暂不支持的块类型：<span className="font-mono">{block.type}</span>
              </div>
            );
        }
      })}
    </div>
  );
}


