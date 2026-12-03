
interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent-text">
        {subtitle}
      </span>

      <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>

      <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-vista-blue" />

      {description && (
        <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
