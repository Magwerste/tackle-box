interface PageHeaderProps {
  title: string
  subtitle?: string
  showLogo?: boolean
}

export default function PageHeader({ title, subtitle, showLogo }: PageHeaderProps) {
  return (
    <header className="mb-6 pt-4">
      <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight">
        {showLogo && <img src="/favicon.svg" alt="" width={40} height={40} className="size-10" />}
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-loch-600 dark:text-loch-200">{subtitle}</p>}
    </header>
  )
}
