/**
 * MEMBER DIRECTORY DATA
 * ---------------------------------------------------------------------------
 * This is the single source of truth for everyone shown on the Members page.
 * No UI code lives here — edit this file and the site updates.
 *
 * Common tasks
 *  • New pledge class:   add the class name to PLEDGE_CLASSES, put headshots in
 *                        public/images/headshots/<class>/ and add one entry per person.
 *  • Someone graduates:  change their `status` from "active" to "alumni".
 *  • Leadership change:  edit src/data/leadership.ts (titles are NOT stored here).
 *  • No headshot yet:    leave `image` out — a placeholder is shown automatically.
 *  • No LinkedIn/site:   leave the field out — empty links are never displayed.
 *
 * Image paths are case-sensitive on the live server (.jpg ≠ .JPG). Copy the
 * filename exactly as it appears in public/images/headshots/.
 */

export const PLEDGE_CLASSES = [
    "Founding",
    "Alpha",
    "Beta",
    "Gamma",
    "Delta",
    "Epsilon",
    "Zeta",
    "Eta",
] as const;

export type PledgeClass = (typeof PLEDGE_CLASSES)[number];
export type MemberStatus = "active" | "alumni";

export interface Member {
    name: string;
    pledgeClass: PledgeClass;
    status: MemberStatus;
    image?: string;
    linkedin?: string;
    website?: string;
    /**
     * true = listed in the "class roster" only, not in the photo directory.
     * Used for people the previous site listed by name but never showed a card for.
     */
    rosterOnly?: boolean;
}

const H = "/images/headshots";

const ALL_MEMBERS: Member[] = [
    // ── Founding ────────────────────────────────────────────────────────────
    { name: "Chris Eagar", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Chris.jpeg`, linkedin: "https://www.linkedin.com/in/chris-eagar/" },
    { name: "Ella Khrapko", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Ella.jpeg`, linkedin: "https://www.linkedin.com/in/ellakhrapko/" },
    { name: "Jared de Monteiro", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Jared.jpeg`, linkedin: "https://www.linkedin.com/in/jareddemonteiro/", website: "https://www.jareddemonteiro.me/" },
    { name: "Laura Amore", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Laura.JPG`, linkedin: "https://www.linkedin.com/in/laura-amore/" },
    { name: "Mia Uy", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Mia.jpeg`, linkedin: "https://www.linkedin.com/in/mia-uy-817a5827a/" },
    { name: "Sofia Papa", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Papa.jpeg`, linkedin: "https://www.linkedin.com/in/sofia-papa-16a4bb259/" },
    { name: "Sophia Knutson", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Sophia.jpeg`, linkedin: "https://www.linkedin.com/in/sophia-knutson/" },
    { name: "Yassid Martinez", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Sid.jpeg`, linkedin: "https://www.linkedin.com/in/yassid/" },
    { name: "Zoey Lee", pledgeClass: "Founding", status: "alumni", image: `${H}/founding/Zoey.jpeg`, linkedin: "https://www.linkedin.com/in/zoeylee123/" },
    // REVIEW: listed as a founder on the old roster; no headshot or card existed.
    { name: "Kavya Jain", pledgeClass: "Founding", status: "alumni", rosterOnly: true },

    // ── Alpha ───────────────────────────────────────────────────────────────
    { name: "Javier Carrillo", pledgeClass: "Alpha", status: "active", image: `${H}/alpha/Javier.jpeg`, linkedin: "https://www.linkedin.com/in/jcarrilloz/", website: "https://javiiicz.github.io" },
    { name: "Julian Estrada", pledgeClass: "Alpha", status: "active", image: `${H}/alpha/Julian.jpeg`, linkedin: "https://www.linkedin.com/in/julian-estrada/" },
    { name: "Kayleen Ramirez", pledgeClass: "Alpha", status: "active", image: `${H}/alpha/Kayleen.jpeg`, linkedin: "https://www.linkedin.com/in/pkramirez/", website: "https://pkramirez.me/" },
    // The old site linked the chapter's LinkedIn page here (removed). REVIEW: add a personal profile if there is one.
    { name: "Andaiye Gibson", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Andaiye.jpeg` },
    { name: "Carlos Rodriguez", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Carlos.jpeg`, linkedin: "https://www.linkedin.com/in/carlos-rodriguez-b23b58299/", website: "https://carlosrod.me" },
    { name: "Cole Foster", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Cole.jpeg`, linkedin: "https://www.linkedin.com/in/cole-michael-foster/" },
    { name: "Devon Mason", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Devon.jpeg`, linkedin: "https://www.linkedin.com/in/devonjmason/" },
    // REVIEW: on the old roster and has a headshot, but never had a card.
    { name: "John L'Amoreaux", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/John.jpeg`, rosterOnly: true },
    { name: "Kaitlyn Landrove", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Kaitlyn.jpeg`, linkedin: "https://www.linkedin.com/in/kaitlyn-landrove/" },
    { name: "Kali Ryder", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Kali.jpeg`, linkedin: "https://www.linkedin.com/in/kaliryder/" },
    { name: "Mason Muscarello", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Mason.jpeg`, linkedin: "https://www.linkedin.com/in/mason-muscarello/" },
    { name: "Miranda Bialek", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Miranda.jpeg`, linkedin: "https://www.linkedin.com/in/miranda-bialek-5a1a2025b/" },
    { name: "Nate Joseph", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Nate.jpeg`, linkedin: "https://www.linkedin.com/in/nathanieljoseph/", website: "https://natejoseph.me/" },
    { name: "Raquel Henao", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Raquel.jpeg`, linkedin: "https://www.linkedin.com/in/raquel-henao-1a268129a/" },
    // The old site linked a chapter placeholder URL here (removed). REVIEW: add a personal profile if there is one.
    { name: "Rick Howell", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Rick.jpeg` },
    { name: "Roni Kennedy", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Roni.jpeg`, linkedin: "https://www.linkedin.com/in/ronikennedy/" },
    { name: "Sean Sweeney", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Sean.jpeg`, linkedin: "https://www.linkedin.com/in/sean-sweeney-/" },
    { name: "Sebastian Gonzales-Portillo", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Sebastian.jpeg`, linkedin: "https://www.linkedin.com/in/sebastiangonzalesportillo/" },
    { name: "Sofia Perez-Baux", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/SofiaB.jpeg`, linkedin: "https://www.linkedin.com/in/sofiaperezbaux/" },
    { name: "Stone Sparkes", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Stone.jpeg`, linkedin: "https://www.linkedin.com/in/stone-sparkes-205596247/" },
    { name: "Taylor Shirk", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Taylor.jpeg`, linkedin: "https://www.linkedin.com/in/taylor-shirk-81b248277/" },
    { name: "Youssof Alwardany", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Youssof.jpeg`, linkedin: "https://www.linkedin.com/in/youssof-alwardany-b23161244/" },
    { name: "Zain Khalid", pledgeClass: "Alpha", status: "alumni", image: `${H}/alpha/Zain.jpeg`, linkedin: "https://www.linkedin.com/in/zain-khalid99/" },

    // ── Beta ────────────────────────────────────────────────────────────────
    { name: "Caitlin Raymond", pledgeClass: "Beta", status: "active", image: `${H}/beta/Caitlin_Raymond.JPG`, linkedin: "https://www.linkedin.com/in/caitlinaraymond/" },
    { name: "Daniel Li", pledgeClass: "Beta", status: "active", image: `${H}/beta/Daniel_L.jpeg`, linkedin: "https://www.linkedin.com/in/daniel-li-6856822b7/", website: "https://www.debugdaniel.com/" },
    { name: "Hannah Beatty", pledgeClass: "Beta", status: "active", image: `${H}/beta/Hannah_B.jpeg`, linkedin: "https://www.linkedin.com/in/hannah-beattyy/" },
    // Fixed: URL was missing "https://", which made it a broken relative link.
    { name: "Ivy Enyenihi", pledgeClass: "Beta", status: "active", image: `${H}/beta/Ivy_E.jpeg`, linkedin: "https://www.linkedin.com/in/ivy-enyenihi" },
    { name: "Sabrina Perron-Vega", pledgeClass: "Beta", status: "active", image: `${H}/beta/Sabrina_Perron-Vega.JPG`, linkedin: "https://www.linkedin.com/in/s-p-v-m09234/" },
    { name: "Thomas Sydnor", pledgeClass: "Beta", status: "active", image: `${H}/beta/Thomas_S.jpeg`, linkedin: "https://www.linkedin.com/in/thomas-sydnor-2119622b3/" },
    { name: "Anthony Santoro", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Anthony_S.jpeg`, linkedin: "https://www.linkedin.com/in/anthony-santoro-aa2914162/" },
    { name: "Emma Soupharath", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Emma_S.jpeg`, linkedin: "https://www.linkedin.com/in/emmalina-soupharath/" },
    { name: "Natalia Guardiola", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Natalia_G.jpeg`, linkedin: "https://www.linkedin.com/in/nataliaguardiola/" },
    { name: "Rachel Farinas", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Rachel_F.jpeg`, linkedin: "https://www.linkedin.com/in/rachel-farinas/" },
    { name: "Rachel Tomasetti", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Rachel_T.jpeg`, linkedin: "https://www.linkedin.com/in/racheltomasetti44/" },
    { name: "Rand Luthringer", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Rand_L.jpeg`, linkedin: "https://www.linkedin.com/in/rand-luthringer/" },
    { name: "Sean Andrews", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Sean_A.jpeg`, linkedin: "https://www.linkedin.com/in/seanja", website: "https://seanja.cargo.site/" },
    // Fixed: URL was missing "https://".
    { name: "Sidney Cocimano", pledgeClass: "Beta", status: "alumni", image: `${H}/beta/Sidney_Cocimano.JPG`, linkedin: "https://www.linkedin.com/in/sidneycocimano" },

    // ── Gamma ───────────────────────────────────────────────────────────────
    // The old site linked the chapter's posts page here (removed). REVIEW: add a personal profile if there is one.
    { name: "Alvin Lam", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Alvin_L.jpeg` },
    { name: "Benito Sandoval", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Benito_S.jpeg`, linkedin: "https://www.linkedin.com/in/benito-sandoval-836464309/" },
    { name: "Cedric Fine", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Cedric_Fine2.jpg`, linkedin: "https://www.linkedin.com/in/cedric-fine-b9a852325/" },
    { name: "Eden Pearson", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Eden_Pearson.jpeg`, linkedin: "https://www.linkedin.com/in/edenepearson/" },
    { name: "Eris Osborne", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Eris_Osborne.JPG`, linkedin: "https://www.linkedin.com/in/eris-osborne-727066337/" },
    { name: "Jason Hugh", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Jason_H.jpeg`, linkedin: "https://www.linkedin.com/in/jason-hugh-568449328/" },
    { name: "Lucas Velasquez", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Lucas_V.jpeg`, linkedin: "https://www.linkedin.com/in/um-lucas-velasquez/" },
    { name: "Matisohn Huynh", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Matisohn_H.jpeg`, linkedin: "https://www.linkedin.com/in/matisohn-huynh-41662228a/" },
    { name: "Meagan Ali", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Meagan_A.jpeg`, linkedin: "https://www.linkedin.com/in/meagan-ali/" },
    { name: "Nailah James", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Nailah_J.jpeg`, linkedin: "https://www.linkedin.com/in/nailahjames/" },
    { name: "Rex Fullerton", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Rex_F.jpeg`, linkedin: "https://www.linkedin.com/in/rex-fullerton-/" },
    { name: "Zakaria Djahed", pledgeClass: "Gamma", status: "active", image: `${H}/gamma/Zakaria_Djahed.JPG`, linkedin: "https://www.linkedin.com/in/zakaria-djahed/" },
    { name: "Dhilan Fye", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Dhilan_F.jpeg`, linkedin: "https://www.linkedin.com/in/dhilanfye/" },
    { name: "Gianna Scuteri", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Gianna_S.jpeg`, linkedin: "https://www.linkedin.com/in/gianna-scuteri/" },
    { name: "Grace Sousa", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Grace_S.jpeg`, linkedin: "https://www.linkedin.com/in/grace-sousa-057b452a7/" },
    { name: "Jacob Ahrens", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Jacob_A.jpeg`, linkedin: "https://www.linkedin.com/in/jacob-ahrens/" },
    { name: "Jake Riina", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Jake_R.jpeg`, linkedin: "https://www.linkedin.com/in/jake-riina-010aa5249/" },
    { name: "Olivia Haynes", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Olivia_H.jpeg`, linkedin: "https://www.linkedin.com/in/olivia-haynes2026/" },
    { name: "Pramiti Dubey", pledgeClass: "Gamma", status: "alumni", image: `${H}/gamma/Pramiti_D.jpeg`, linkedin: "https://www.linkedin.com/in/pramiti-dubey/" },

    // ── Delta ───────────────────────────────────────────────────────────────
    { name: "Amanda Simensky", pledgeClass: "Delta", status: "active", image: `${H}/delta/Amanda.jpeg`, linkedin: "https://www.linkedin.com/in/amanda-simensky-159211342/" },
    { name: "Avery Kingsepp", pledgeClass: "Delta", status: "active", image: `${H}/delta/Avery_Kingsepp.JPG`, linkedin: "https://www.linkedin.com/in/avery-kingsepp-89b3a8329/" },
    { name: "Christian Lawrence", pledgeClass: "Delta", status: "active", image: `${H}/delta/Christian.jpeg`, linkedin: "https://www.linkedin.com/in/christian-lawrence-20403b329/" },
    { name: "Georgia Furman", pledgeClass: "Delta", status: "active", image: `${H}/delta/Georgia.jpeg`, linkedin: "https://www.linkedin.com/in/georgiafurman/" },
    { name: "Iva Jacoby", pledgeClass: "Delta", status: "active", image: `${H}/delta/Iva.jpeg`, linkedin: "https://www.linkedin.com/in/iva-jacoby-1990682a8/" },
    { name: "Keyan Dunmore", pledgeClass: "Delta", status: "active", image: `${H}/delta/Keyan_Dunmore.jpeg`, linkedin: "https://www.linkedin.com/in/keyan-dunmore-1b76b2270/" },
    { name: "María José Jimenez", pledgeClass: "Delta", status: "active", image: `${H}/delta/Majo_Jiménez.JPG`, linkedin: "https://www.linkedin.com/in/mariajose-jimenez-valderrama/" },
    { name: "Messiah Majid", pledgeClass: "Delta", status: "active", image: `${H}/delta/Messiah.jpeg`, linkedin: "https://www.linkedin.com/in/messiahmajid/" },
    { name: "Nasir Grant", pledgeClass: "Delta", status: "active", image: `${H}/delta/Nasir.jpeg`, linkedin: "https://www.linkedin.com/in/nasir-grant/" },
    { name: "Norah Csaki", pledgeClass: "Delta", status: "active", image: `${H}/delta/Norah.jpeg`, linkedin: "https://www.linkedin.com/in/norah-csaki/" },
    { name: "Odin Andrews", pledgeClass: "Delta", status: "active", image: `${H}/delta/Odin_Andrews.JPG`, linkedin: "https://www.linkedin.com/in/odin-andrews-58808b353/" },
    { name: "Olaedo Umeh", pledgeClass: "Delta", status: "active", image: `${H}/delta/Ola.jpeg`, linkedin: "https://www.linkedin.com/in/olaedoumeh/" },
    { name: "Paige Swarthout", pledgeClass: "Delta", status: "active", image: `${H}/delta/Paige.jpeg`, linkedin: "https://www.linkedin.com/in/paige-swarthout-92138b30a/" },
    { name: "Andy Dietel", pledgeClass: "Delta", status: "alumni", image: `${H}/delta/Andy.jpeg`, linkedin: "https://www.linkedin.com/in/andrew-dietel/" },
    { name: "Reid Forst", pledgeClass: "Delta", status: "alumni", image: `${H}/delta/Reid.jpeg`, linkedin: "https://www.linkedin.com/in/reid-forst/" },
    { name: "Yu Ning Kao", pledgeClass: "Delta", status: "alumni", image: `${H}/delta/YN.jpeg`, linkedin: "https://www.linkedin.com/in/yu-ning-kao-136739292/" },

    // ── Epsilon ─────────────────────────────────────────────────────────────
    { name: "Adam Cannizzo", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Adam_Cannizzo.jpg`, linkedin: "https://www.linkedin.com/in/adam-cannizzo/" },
    // Fixed: extensions below now match the files on disk (.JPG), which broke on case-sensitive hosting.
    { name: "Ciara Escalante", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Ciara_Escalante.jpg`, linkedin: "https://www.linkedin.com/in/ciara-escalante-663750385/" },
    { name: "Elijah Corpuz", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Elijah_Corpuz.jpg`, linkedin: "https://www.linkedin.com/in/elijah-corpuz/" },
    // REVIEW: the old Directors list used https://ellahartsell.lovable.app/ instead.
    { name: "Ella Hartsell", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Ella_Hartsell.jpg`, linkedin: "https://www.linkedin.com/in/ella-hartsell/", website: "https://ellahartsell.com/" },
    { name: "Estuardo Alejandre Mar", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Estuardo_Alejandre-Mar.jpg`, linkedin: "https://www.linkedin.com/in/estuardoalejandremar/" },
    { name: "Everett Miller", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Everett_Miller.jpg`, linkedin: "https://www.linkedin.com/in/everettmiller/" },
    { name: "Gita Wagle", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Gita_Wagle.jpg`, linkedin: "https://www.linkedin.com/in/gita-wagle-b1866a184/" },
    { name: "Isabella Song", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Isabella_Song.jpg`, linkedin: "https://www.linkedin.com/in/isabellassong/" },
    { name: "Jt Moriarty", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Jt_Moriarty.jpg`, linkedin: "https://www.linkedin.com/in/jerald-moriarty-309176354/" },
    { name: "Orel Stein", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Orel_Stein.jpg`, linkedin: "https://www.linkedin.com/in/orel-stein/", website: "https://orelstein.com/" },
    { name: "Sebastian Rivas", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Sebastian_Rivas.jpg`, linkedin: "https://www.linkedin.com/in/sebastianjrivas/" },
    { name: "William Oliver", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/William_Oliver.png`, linkedin: "https://www.linkedin.com/in/william-oliver-506018377/" },
    { name: "Zara Bitonti-Rivero", pledgeClass: "Epsilon", status: "active", image: `${H}/epsilon/Zara_Bitonti_Rivero.JPG`, linkedin: "https://www.linkedin.com/in/zara-bitonti-rivero-337739360/" },

    // ── Zeta ────────────────────────────────────────────────────────────────
    { name: "Alissa Stepanova", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Alissa_Stepanova.JPG`, linkedin: "https://www.linkedin.com/in/alissa-stepanova/" },
    { name: "Angelika Melnik", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Angelika_Melnik.JPG`, linkedin: "https://www.linkedin.com/in/angelika-melnik-87b8ab319/" },
    { name: "Chandler Haney", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Chandler_Haney.JPG`, linkedin: "https://www.linkedin.com/in/chandler-haney-85bb16297/" },
    { name: "Dillan Varela Zelaya", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Dillan_Varela_Zelaya.JPG`, linkedin: "https://www.linkedin.com/in/dillanvarela/" },
    { name: "Hugo Camacho", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Hugo_Camacho.JPG`, linkedin: "https://www.linkedin.com/in/hugo-camacho-529214322/" },
    { name: "Israela Kriebel", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Israela_Kriebel.JPG`, linkedin: "https://www.linkedin.com/in/israela-kriebel-992610382/" },
    { name: "Jisela Newman", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Jisela_Newman.JPG`, linkedin: "https://www.linkedin.com/in/jisela-newman/" },
    { name: "Joseph Buckard", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Joseph_Buckard.JPG`, linkedin: "https://www.linkedin.com/in/josephbuckard/" },
    { name: "Maggie Pan", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Maggie_Pan.JPG`, linkedin: "https://www.linkedin.com/in/maggie-pan-23065a316/" },
    // Note: the headshot file is spelled "Mattew" on disk.
    { name: "Matthew Lopez", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Mattew_Lopez.JPG`, linkedin: "https://www.linkedin.com/in/matthew-lopez-miami/" },
    { name: "Michael Naas", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Michael_Naas2.JPG`, linkedin: "https://www.linkedin.com/in/michael-naas/" },
    { name: "Paloma Alonso", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Paloma_Alonso.JPG`, linkedin: "https://www.linkedin.com/in/palomaalonso17/" },
    { name: "Paola Leon", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Paola_Leon.JPG`, linkedin: "https://www.linkedin.com/in/paolaleon33/" },
    // Fixed: file on disk is .jpg (was referenced as .JPG).
    { name: "Veronica Alvarez", pledgeClass: "Zeta", status: "active", image: `${H}/zeta/Veronica_Alvarez.JPG`, linkedin: "https://www.linkedin.com/in/veronica-alvarez-/" },

    // ── Eta ─────────────────────────────────────────────────────────────────
    // Fixed: every Eta headshot on disk is .jpg (they were referenced as .JPG).
    { name: "Clarisse Coelho", pledgeClass: "Eta", status: "active", image: `${H}/eta/Clarisse_Coelho.jpg`, linkedin: "https://www.linkedin.com/in/clarisse-coelho/" },
    { name: "Danika Shepard", pledgeClass: "Eta", status: "active", image: `${H}/eta/Danika_Shepard.jpg`, linkedin: "https://www.linkedin.com/in/danika-shepard/" },
    { name: "Elisa Bonaparte-Wyse", pledgeClass: "Eta", status: "active", image: `${H}/eta/Elisa_Bonaparte-Wyse.jpg`, linkedin: "https://www.linkedin.com/in/elisa-bonaparte-wyse/" },
    { name: "Ella Pagano", pledgeClass: "Eta", status: "active", image: `${H}/eta/Ella_Pagano.jpg`, linkedin: "https://www.linkedin.com/in/ellapagano128/" },
    { name: "Emma Cannon", pledgeClass: "Eta", status: "active", image: `${H}/eta/Emma_Cannon.jpg`, linkedin: "https://www.linkedin.com/in/emma-cannon-0b6807341/" },
    { name: "Faith Ambaye", pledgeClass: "Eta", status: "active", image: `${H}/eta/Faith_Ambaye.jpg`, linkedin: "https://www.linkedin.com/in/faith-ambaye-55b4a2343/" },
    { name: "Gabrielle Stein-Plog", pledgeClass: "Eta", status: "active", image: `${H}/eta/Gabrielle_Stein-Plog.jpg`, linkedin: "https://www.linkedin.com/in/gabrielle-stein-plog-8396a543b/" },
    { name: "Gracen Halm", pledgeClass: "Eta", status: "active", image: `${H}/eta/Gracen_Halm.jpg`, linkedin: "https://www.linkedin.com/in/gracen-halm-644abb34b/" },
    // Jack Ryan was commented out on the previous site (no headshot or LinkedIn yet).
    // { name: "Jack Ryan", pledgeClass: "Eta", status: "active" },
    { name: "Lion Jang", pledgeClass: "Eta", status: "active", image: `${H}/eta/Lion_Jang.jpg`, linkedin: "https://www.linkedin.com/in/lion-jang-840aa73b9/" },
    { name: "Luke Arnold", pledgeClass: "Eta", status: "active", image: `${H}/eta/Luke_Arnold.jpg`, linkedin: "https://www.linkedin.com/in/arnoldluke169/" },
    { name: "Mandakhbayar (Matt) Manlaibaatar", pledgeClass: "Eta", status: "active", image: `${H}/eta/Mandakhbayar(Matt)_Manlaibaatar.jpg` },
    { name: "Michael White", pledgeClass: "Eta", status: "active", image: `${H}/eta/Michael_White.jpg`, linkedin: "https://www.linkedin.com/in/michael-white-992793377/" },
    { name: "Poojitha Palaniswamy", pledgeClass: "Eta", status: "active", image: `${H}/eta/Poojitha_Palaniswamy.jpg`, linkedin: "https://www.linkedin.com/in/poojitha-palaniswamy-9a03192b8/" },
    { name: "Rayan Arya", pledgeClass: "Eta", status: "active", image: `${H}/eta/Rayan_Arya.png`, linkedin: "https://www.linkedin.com/in/rayan-arya/", website: "https://rayanarya.com/" },
    { name: "Ryan Peck", pledgeClass: "Eta", status: "active", image: `${H}/eta/Ryan_Peck.jpg`, linkedin: "https://www.linkedin.com/in/ryan-peck-99567a279/" },
    { name: "Sofia Pereira", pledgeClass: "Eta", status: "active", image: `${H}/eta/Sofia_Pereira.jpg`, linkedin: "https://www.linkedin.com/in/sofia-pereira-84457b432/" },
];

/** Same rule as the previous site: alphabetical by the last word of the name. */
export function byLastName(a: { name: string }, b: { name: string }) {
    const last = (n: string) => n.split(" ").slice(-1)[0];
    return last(a.name).localeCompare(last(b.name));
}

export const members: Member[] = [...ALL_MEMBERS].sort(byLastName);

export const activeMembers = members.filter((m) => m.status === "active" && !m.rosterOnly);
export const alumni = members.filter((m) => m.status === "alumni" && !m.rosterOnly);

export function findMember(name: string): Member | undefined {
    return ALL_MEMBERS.find((m) => m.name === name);
}
