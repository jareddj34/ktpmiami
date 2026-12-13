/**
 * "Why we love KTP" section (server component).
 *
 * Checks which sprite PNGs exist in public/ so the client never requests a
 * missing file: members without a sprite get a placeholder. Adding the PNG
 * later needs no code change.
 */
import fs from "node:fs";
import path from "node:path";
import { SplitText } from "@/components/motion";
import { whyWeLoveKtp } from "@/data/whyWeLoveKtp";
import CharacterSelect from "./why-we-love/CharacterSelect";

function spriteAvailability() {
    return Object.fromEntries(
        whyWeLoveKtp.map((m) => [m.id, fs.existsSync(path.join(process.cwd(), "public", m.sprite.src))])
    );
}

export default function WhyWeLoveKTP() {
    return (
        <section aria-labelledby="wwl-title" className="relative bg-ktp-paper py-section">
            <div className="container">
                <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
                    <SplitText as="h2" id="wwl-title" text="Why we love KTP." className="display-lg text-ktp-ink" />
                    <p className="max-w-xs text-lg leading-relaxed text-ktp-muted">Pick a member to hear it from them.</p>
                </div>

                <CharacterSelect members={whyWeLoveKtp} available={spriteAvailability()} />
            </div>
        </section>
    );
}
