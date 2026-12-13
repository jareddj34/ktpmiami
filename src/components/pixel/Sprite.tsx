/**
 * Pixel-art sprite renderer.
 *
 *  • Still PNG         → crisp, scaled with `image-rendering: pixelated`.
 *  • Sprite sheet      → frames side by side in one PNG; set `frames` (+ `fps`)
 *                        and it plays with a stepped CSS animation.
 *  • Missing asset     → a checkerboard "sprite pending" placeholder, so the
 *                        page never requests a file that does not exist.
 *
 * The box keeps the sprite's aspect ratio; size it with `className` (height).
 */
import type { CSSProperties } from "react";
import type { SpriteAsset } from "@/data/whyWeLoveKtp";
import { cn } from "@/lib/utils";

export function Sprite({
    sprite,
    available,
    label,
    initials,
    className,
}: {
    sprite: SpriteAsset;
    /** Whether the PNG exists. When false the placeholder is shown. */
    available: boolean;
    /** Accessible name; pass "" when the sprite is decorative. */
    label: string;
    initials: string;
    className?: string;
}) {
    const aspect = `${sprite.width} / ${sprite.height}`;

    if (!available) return <SpritePlaceholder initials={initials} label={label} className={className} aspect={aspect} />;

    const frames = sprite.frames ?? 1;
    const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

    if (frames > 1) {
        const style: CSSProperties & Record<string, string | number> = {
            aspectRatio: aspect,
            backgroundImage: `url(${sprite.src})`,
            backgroundSize: `${frames * 100}% 100%`,
            imageRendering: "pixelated",
            "--sprite-steps": frames,
            "--sprite-duration": `${frames / (sprite.fps ?? 8)}s`,
        };
        return <div {...a11y} className={cn("sprite-sheet bg-no-repeat", className)} style={style} />;
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element -- next/image resampling would blur the pixels
        <img
            src={sprite.src}
            alt={label}
            aria-hidden={label ? undefined : true}
            width={sprite.width}
            height={sprite.height}
            draggable={false}
            className={cn("block w-auto select-none object-contain", className)}
            style={{ aspectRatio: aspect, imageRendering: "pixelated" }}
        />
    );
}

/** Clearly temporary: transparent-canvas checkerboard, stepped frame, initials. */
function SpritePlaceholder({
    initials,
    label,
    aspect,
    className,
}: {
    initials: string;
    label: string;
    aspect: string;
    className?: string;
}) {
    return (
        <div
            role={label ? "img" : undefined}
            aria-label={label ? `${label} (sprite coming soon)` : undefined}
            aria-hidden={label ? undefined : true}
            className={cn("sprite-placeholder relative flex flex-col items-center justify-center text-ktp-ink", className)}
            style={{ aspectRatio: aspect }}
        >
            <span className="font-black leading-none tracking-tight" style={{ fontSize: "clamp(1rem, 30cqh, 6rem)" }}>
                {initials}
            </span>
            <span className="mt-[6cqh] font-mono text-[max(9px,4.5cqh)] font-bold uppercase tracking-widest text-ktp-ink/60">
                Sprite soon
            </span>
        </div>
    );
}
