import { useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  pending?: boolean;
  width?: number;
  height?: number;
};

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
      width={image.width}
      height={image.height}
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

function ImageLightbox({
  images,
  active,
  onActiveChange,
}: {
  images: readonly GalleryImage[];
  active: number | null;
  onActiveChange: (active: number | null) => void;
}) {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const image = active === null ? undefined : images[active];
  function move(direction: number) {
    onActiveChange(
      active === null || images.length === 0
        ? null
        : (active + direction + images.length) % images.length,
    );
  }
  return (
    <Dialog.Root
      open={active !== null}
      onOpenChange={(open) => {
        if (!open) onActiveChange(null);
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
          {image?.pending ? (
            <ImageSlot image={image} className="lightbox-placeholder" />
          ) : image ? (
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="min-h-0 max-w-full flex-1 object-contain"
            />
          ) : null}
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
  );
}

export function Gallery({ images }: { images: readonly GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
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
              <ImageSlot image={item} />
            </Button>
            {item.caption && (
              <figcaption className="mt-3 text-xs text-muted-foreground">{item.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
      <ImageLightbox images={images} active={active} onActiveChange={setActive} />
    </>
  );
}

export function PageFlipGallery({
  images,
  label,
}: {
  images: readonly GalleryImage[];
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState<number | null>(null);

  function goTo(index: number) {
    const track = trackRef.current;
    const page = track?.children.item(index);
    if (!track || !(page instanceof HTMLElement)) return;
    track.scrollTo({
      left: page.offsetLeft - (track.clientWidth - page.clientWidth) / 2,
      behavior: "smooth",
    });
    setCurrent(index);
  }

  function updateCurrent(track: HTMLDivElement) {
    const visibleCenter = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((page, index) => {
      if (!(page instanceof HTMLElement)) return;
      const distance = Math.abs(page.offsetLeft + page.clientWidth / 2 - visibleCenter);
      if (distance < closestDistance) {
        closest = index;
        closestDistance = distance;
      }
    });
    setCurrent(closest);
  }

  if (images.length === 0) return null;
  return (
    <div className="page-flip-gallery">
      <div
        className="page-flip-track"
        ref={trackRef}
        role="group"
        aria-label={label}
        onScroll={(event) => updateCurrent(event.currentTarget)}
      >
        {images.map((image, index) => (
          <Button
            variant="ghost"
            className="page-flip-item"
            key={image.src}
            aria-label={`Open page ${index + 1}: ${image.alt}`}
            onClick={() => setActive(index)}
          >
            <ImageSlot image={image} className="page-flip-image" />
          </Button>
        ))}
      </div>
      <div className="page-flip-controls">
        <Button variant="editorial" onClick={() => goTo(current - 1)} disabled={current === 0}>
          <ArrowLeft />
          Previous
        </Button>
        <span aria-live="polite">
          Page {current + 1} of {images.length}
        </span>
        <Button
          variant="editorial"
          onClick={() => goTo(current + 1)}
          disabled={current === images.length - 1}
        >
          Next
          <ArrowRight />
        </Button>
      </div>
      <ImageLightbox images={images} active={active} onActiveChange={setActive} />
    </div>
  );
}
