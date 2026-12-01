import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Internal links use client-side navigation; external ones open in a new tab. */
function Anchor({ href = "", children, ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Img({ alt = "", ...rest }: ComponentProps<"img">) {
  // Markdown images have unknown dimensions, so they can't use next/image.
  // Use <Figure> in MDX when you know the size and want optimisation.
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} loading="lazy" decoding="async" {...rest} />;
}

function Table(props: ComponentProps<"table">) {
  return (
    <div className="table-wrap">
      <table {...props} />
    </div>
  );
}

const calloutLabels = { note: "Note", tip: "Tip", warning: "Heads up" } as const;

/** <Callout type="tip" title="Optional title">Text</Callout> */
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof calloutLabels;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout" data-type={type}>
      <p className="callout-title">{title ?? calloutLabels[type]}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

/** <Figure src="/images/x.png" alt="…" width={1200} height={800} caption="…" /> */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 768px) 44rem, 100vw" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = {
  a: Anchor,
  img: Img,
  table: Table,
  Callout,
  Figure,
};
