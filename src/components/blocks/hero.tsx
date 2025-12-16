type HeroProps = {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
};

export function Hero({ title, subtitle, backgroundImage }: HeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
      {backgroundImage ? (
        <div className="absolute inset-0">
          {/* 使用 img 避免 Next/Image 远程域配置问题 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={backgroundImage}
            alt={title}
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      ) : null}

      <div className="relative mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center gap-4 px-4 py-20 text-center md:items-start md:text-left">
        <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        {subtitle ? (
          <p className="max-w-2xl text-sm text-emerald-50/90 md:text-base">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}


