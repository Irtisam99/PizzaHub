/** The one heading style used by every home and public page section. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as: Heading = "h2",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="inline-flex rounded-full border border-primary/20 bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
        {eyebrow}
      </p>
      <Heading id={id} className="mt-4 text-3xl font-extrabold tracking-tight text-balance text-foreground sm:text-5xl">
        {title}
      </Heading>
      <span aria-hidden="true" className="mx-auto mt-4 block h-1.5 w-16 rounded-full bg-gradient-to-r from-primary to-chart-2" />
      <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
