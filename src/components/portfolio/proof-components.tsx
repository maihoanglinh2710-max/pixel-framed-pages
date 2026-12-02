import { useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type GalleryImage = { src: string; alt: string; caption?: string; pending?: boolean };

export function ImageSlot({ image, className = "" }: { image: GalleryImage; className?: string }) {
  if (image.pending)
    return (
      <div
        className={`image-placeholder ${className}`}
        role="img"
        aria-label={`Image coming soon: ${image.alt}`}
      >
        <span>{image.src.split("/").pop()}</span>
      </div>
    );
  return (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      className={`h-auto w-full object-contain ${className}`}
    />
  );
}

export function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-section scroll-reveal" aria-label={title}>
      <h2>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="case-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Observation({ children }: { children: ReactNode }) {
  return <aside className="observation">{children}</aside>;
}

export function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="stat-card">
      <p className="stat-number">{number}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export function ToolChips({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tools.map((tool) => (
        <li key={tool} className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground">
          {tool}
        </li>
      ))}
    </ul>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-xs italic leading-relaxed text-muted-foreground">{children}</p>;
}

export function ProofCard({
  image,
  caption,
  metric,
  originalUrl,
}: {
  image: GalleryImage;
  caption: string;
  metric: string;
  originalUrl?: string | undefined;
}) {
  return (
    <figure className="work-card">
      <ImageSlot image={image} />
      <figcaption className="space-y-3 p-5">
        <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-primary">
          {metric}
        </span>
        <p className="text-sm leading-relaxed">{caption}</p>
        {originalUrl && (
          <Button variant="link" asChild>
            <a href={originalUrl} target="_blank" rel="noopener noreferrer">
              Watch original
              <ArrowUpRight />
            </a>
          </Button>
        )}
      </figcaption>
    </figure>
  );
}

export function Gallery({ images }: { images: readonly GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const image = active === null ? undefined : images[active];
  function move(direction: number) {
    setActive((previous) =>
      previous === null || images.length === 0
        ? null
        : (previous + direction + images.length) % images.length,
    );
  }
  if (images.length === 0) return null;
  return (
    <>
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        {images.map((item, index) => (
          <figure key={item.src}>
            <Button
              variant="ghost"
              className="h-auto w-full overflow-hidden rounded-lg border p-0"
              aria-label={`Open image: ${item.alt}`}
              onClick={() => setActive(index)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </Button>
            {item.caption && (
              <figcaption className="mt-3 text-xs text-muted-foreground">{item.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
      <Dialog.Root
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay" />
          <Dialog.Content
            className="fixed inset-4 z-50 flex flex-col items-center justify-center gap-4 rounded-lg bg-background p-4 md:inset-10 md:p-8"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") move(-1);
              if (event.key === "ArrowRight") move(1);
            }}
            onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              const end = event.changedTouches[0]?.clientX;
              if (touchStart !== null && end !== undefined && Math.abs(end - touchStart) > 50)
                move(end < touchStart ? 1 : -1);
              setTouchStart(null);
            }}
          >
            <Dialog.Title className="sr-only">{image?.alt ?? "Image gallery"}</Dialog.Title>
            <Dialog.Description className="sr-only">Full-size portfolio image</Dialog.Description>
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-3 top-3"
                aria-label="Close image"
              >
                <X />
              </Button>
            </Dialog.Close>
            {image && (
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="min-h-0 max-w-full flex-1 object-contain"
              />
            )}
            <div className="flex shrink-0 items-center gap-5">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous image"
                disabled={images.length < 2}
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </Button>
              <span className="text-xs text-muted-foreground">
                {active === null ? 0 : active + 1} / {images.length}
              </span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next image"
                disabled={images.length < 2}
                onClick={() => move(1)}
              >
                <ArrowRight />
              </Button>
            </div>
            {image?.caption && (
              <p className="shrink-0 text-center text-sm text-muted-foreground">{image.caption}</p>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
