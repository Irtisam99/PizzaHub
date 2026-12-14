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
      <p className="inline-flex rounded-full bg-accent px-3.5 py-2 text-sm font-semibold text-accent-foreground">
        {eyebrow}
      </p>
      <Heading id={id} className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </Heading>
      <p className="mt-4 text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
