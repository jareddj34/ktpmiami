/**
 * WHERE WE WORK
 * ---------------------------------------------------------------------------
 * Two separate lists, so national accomplishments are never presented as
 * Sigma Chapter ones.
 *
 * sigmaCompanies — where Sigma members and alumni have interned or work.
 *   Add a company only once it is confirmed. It is empty for now; the
 *   section shows only the national list until something is added.
 *
 * nationalCompanies — where KTP members and alumni across all chapters work.
 *
 * Logos live in public/images/Icons_and_Logos/companies/. They were trimmed
 * and resized from the originals. To add one: drop the file in that folder
 * and add a line with its pixel width and height (used for the aspect ratio).
 * Logos are trademarks of their respective companies.
 */

export interface Company {
    name: string;
    logo: string;
    width: number;
    height: number;
}

/** REVIEW: add confirmed Sigma Chapter companies here. */
export const sigmaCompanies: Company[] = [];

/** REVIEW: confirm whether this list is Sigma-specific or KTP-wide (see WhereWeWork labels). */
export const nationalCompanies: Company[] = [
    { name: "Google", logo: "/images/Icons_and_Logos/companies/google.webp", width: 640, height: 198 },
    { name: "Apple", logo: "/images/Icons_and_Logos/companies/apple.svg", width: 814, height: 1000 },
    { name: "Microsoft", logo: "/images/Icons_and_Logos/companies/microsoft.webp", width: 640, height: 137 },
    { name: "Amazon", logo: "/images/Icons_and_Logos/companies/amazon.webp", width: 640, height: 193 },
    { name: "Meta", logo: "/images/Icons_and_Logos/companies/meta.webp", width: 320, height: 320 },
    { name: "NVIDIA", logo: "/images/Icons_and_Logos/companies/nvidia.webp", width: 435, height: 320 },
    { name: "Tesla", logo: "/images/Icons_and_Logos/companies/tesla.webp", width: 247, height: 320 },
    { name: "Spotify", logo: "/images/Icons_and_Logos/companies/spotify.webp", width: 640, height: 175 },
    { name: "TikTok", logo: "/images/Icons_and_Logos/companies/tiktok.webp", width: 283, height: 320 },
    { name: "Uber", logo: "/images/Icons_and_Logos/companies/uber.webp", width: 320, height: 320 },
    { name: "Lyft", logo: "/images/Icons_and_Logos/companies/lyft.webp", width: 452, height: 320 },
    { name: "DoorDash", logo: "/images/Icons_and_Logos/companies/doordash.webp", width: 376, height: 320 },
    { name: "Hulu", logo: "/images/Icons_and_Logos/companies/hulu.webp", width: 640, height: 211 },
    { name: "Nike", logo: "/images/Icons_and_Logos/companies/nike.webp", width: 640, height: 252 },
    { name: "Salesforce", logo: "/images/Icons_and_Logos/companies/salesforce.webp", width: 457, height: 320 },
    { name: "Stripe", logo: "/images/Icons_and_Logos/companies/stripe.webp", width: 640, height: 267 },
    { name: "IBM", logo: "/images/Icons_and_Logos/companies/ibm.webp", width: 640, height: 239 },
    { name: "Cisco", logo: "/images/Icons_and_Logos/companies/cisco.webp", width: 606, height: 320 },
    { name: "VMware", logo: "/images/Icons_and_Logos/companies/vmware.webp", width: 640, height: 98 },
    { name: "Arm", logo: "/images/Icons_and_Logos/companies/arm.svg", width: 4332, height: 1319 },
    { name: "Autodesk", logo: "/images/Icons_and_Logos/companies/autodesk.webp", width: 434, height: 320 },
    { name: "MongoDB", logo: "/images/Icons_and_Logos/companies/mongodb.webp", width: 640, height: 173 },
    { name: "Asana", logo: "/images/Icons_and_Logos/companies/asana.webp", width: 505, height: 320 },
    { name: "AT&T", logo: "/images/Icons_and_Logos/companies/atandt.webp", width: 640, height: 263 },
    { name: "Boeing", logo: "/images/Icons_and_Logos/companies/boeing.webp", width: 640, height: 149 },
    { name: "Legrand", logo: "/images/Icons_and_Logos/companies/legrand.webp", width: 640, height: 198 },
    { name: "Bloomberg", logo: "/images/Icons_and_Logos/companies/bloomberg.webp", width: 640, height: 129 },
    { name: "Citadel", logo: "/images/Icons_and_Logos/companies/citadel.webp", width: 640, height: 84 },
    { name: "IMC", logo: "/images/Icons_and_Logos/companies/imc.webp", width: 160, height: 60 },
    { name: "Belvedere Trading", logo: "/images/Icons_and_Logos/companies/belvedere-trading.webp", width: 510, height: 320 },
    { name: "Schonfeld", logo: "/images/Icons_and_Logos/companies/schonfeld.webp", width: 640, height: 72 },
    { name: "Capital One", logo: "/images/Icons_and_Logos/companies/capital-one.webp", width: 640, height: 230 },
    { name: "Bank of America", logo: "/images/Icons_and_Logos/companies/bank-of-america.webp", width: 588, height: 320 },
    { name: "Northern Trust", logo: "/images/Icons_and_Logos/companies/northern-trust.webp", width: 640, height: 198 },
    { name: "Deloitte", logo: "/images/Icons_and_Logos/companies/deloitte.webp", width: 640, height: 149 },
    { name: "Accenture", logo: "/images/Icons_and_Logos/companies/accenture.webp", width: 640, height: 169 },
    { name: "EY", logo: "/images/Icons_and_Logos/companies/ey.webp", width: 317, height: 320 },
    { name: "PwC", logo: "/images/Icons_and_Logos/companies/pwc.webp", width: 640, height: 310 },
    { name: "Protiviti", logo: "/images/Icons_and_Logos/companies/protiviti.webp", width: 640, height: 212 },
    { name: "Boston Consulting Group", logo: "/images/Icons_and_Logos/companies/boston-consulting-group.webp", width: 640, height: 165 },
    { name: "LLamasoft", logo: "/images/Icons_and_Logos/companies/llamasoft.webp", width: 597, height: 200 },
    { name: "Ocient", logo: "/images/Icons_and_Logos/companies/ocient.webp", width: 640, height: 165 },
    { name: "Primer", logo: "/images/Icons_and_Logos/companies/primer.webp", width: 600, height: 144 },
    { name: "Autonodyne", logo: "/images/Icons_and_Logos/companies/autonodyne.webp", width: 640, height: 157 },
    { name: "Ion", logo: "/images/Icons_and_Logos/companies/ion.webp", width: 543, height: 320 },
    { name: "A1R Water", logo: "/images/Icons_and_Logos/companies/a1r-water.webp", width: 157, height: 197 },
];
