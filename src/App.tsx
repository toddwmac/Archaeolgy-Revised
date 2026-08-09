import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Box,
  Check,
  ChevronRight,
  CircleAlert,
  Clock3,
  Database,
  Download,
  ExternalLink,
  FileText,
  Layers3,
  Menu,
  Microscope,
  Network,
  Radar,
  ScanLine,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";

type CapabilityId = "discover" | "read" | "classify" | "reconstruct" | "protect";

type CaseStudy = {
  id: string;
  place: string;
  region: string;
  year: string;
  title: string;
  metric: string;
  metricLabel: string;
  method: string;
  finding: string;
  caution: string;
  source: number;
  x: number;
  y: number;
};

type Reference = {
  id: number;
  category: "Research" | "Ireland" | "Ethics" | "Project";
  title: string;
  authors: string;
  publication: string;
  year: string;
  url: string;
};

const capabilities: Array<{
  id: CapabilityId;
  index: string;
  label: string;
  verb: string;
  title: string;
  description: string;
  inputs: string[];
  outputs: string[];
  reality: string;
  citation: number;
}> = [
  {
    id: "discover",
    index: "01",
    label: "Landscape",
    verb: "Discover",
    title: "Triage landscapes at a scale no field team can manually inspect.",
    description:
      "Computer-vision models search LiDAR, satellite and aerial imagery for shapes that resemble mounds, enclosures, roads or geoglyphs. Their value is prioritisation: turning millions of pixels into a shorter list for expert review.",
    inputs: ["LiDAR terrain models", "Multispectral imagery", "Known-site labels"],
    outputs: ["Candidate locations", "Probability maps", "Feature boundaries"],
    reality: "Detection is not discovery until field survey, archival checks or independent sensing confirms it.",
    citation: 2,
  },
  {
    id: "read",
    index: "02",
    label: "Texts",
    verb: "Read",
    title: "Recover letters, parallels and likely context from damaged writing.",
    description:
      "Language models can suggest restorations for missing text, probable dates and places of origin. Imaging models can reveal ink that is physically inaccessible, as with carbonised papyri.",
    inputs: ["Transcriptions", "CT volumes", "Text and object images"],
    outputs: ["Restoration hypotheses", "Date ranges", "Ink probability"],
    reality: "A ranked hypothesis is not a translation. Epigraphers and papyrologists still adjudicate language, genre and context.",
    citation: 1,
  },
  {
    id: "classify",
    index: "03",
    label: "Objects",
    verb: "Classify",
    title: "Compare sherds and artefacts against digitised typologies.",
    description:
      "Models learn diagnostic patterns in shape, decoration and texture. They can accelerate first-pass sorting and surface visually similar examples across large catalogues.",
    inputs: ["Object photographs", "3D geometry", "Curated typologies"],
    outputs: ["Candidate classes", "Similarity matches", "Catalogue metadata"],
    reality: "Performance drops when a find differs from the training collection, or when labels encode contested typologies.",
    citation: 8,
  },
  {
    id: "reconstruct",
    index: "04",
    label: "Fragments",
    verb: "Reconstruct",
    title: "Propose joins, missing geometry and alternative visualisations.",
    description:
      "Pattern matching can rank likely joins among fresco, pottery or architectural fragments. Generative methods can visualise multiple completions, provided conjecture is clearly separated from measured evidence.",
    inputs: ["Fragment scans", "Surface geometry", "Material constraints"],
    outputs: ["Ranked joins", "3D assemblies", "Scenario visualisations"],
    reality: "Plausibility can look like certainty. Every inferred surface needs explicit provenance and uncertainty labels.",
    citation: 11,
  },
  {
    id: "protect",
    index: "05",
    label: "Stewardship",
    verb: "Protect",
    title: "Monitor erosion, conflict damage and looting across time.",
    description:
      "Change-detection models compare repeated satellite or drone observations to flag new pits, structural movement, vegetation stress or coastal loss for heritage managers.",
    inputs: ["Time-series imagery", "Climate records", "Condition surveys"],
    outputs: ["Change alerts", "Risk forecasts", "Inspection priorities"],
    reality: "Publishing precise locations can expose vulnerable sites. Access control is part of the research design, not an afterthought.",
    citation: 9,
  },
];

const cases: CaseStudy[] = [
  {
    id: "nazca",
    place: "Nazca Pampa, Peru",
    region: "South America",
    year: "2024",
    title: "A machine narrows the desert; archaeologists read the ground.",
    metric: "303",
    metricLabel: "new figurative geoglyphs confirmed in a six-month field survey",
    method: "A deep-learning system ranked likely relief-type geoglyphs in high-resolution aerial imagery. Archaeologists then inspected candidates in the field and with drones.",
    finding: "The expanded sample showed that smaller relief-type figures cluster near trails and differ in motif and probable social use from giant line-type figures.",
    caution: "Not every confirmed figure was individually predicted by AI. The published result is explicitly AI-assisted and field-verified.",
    source: 2,
    x: 24,
    y: 64,
  },
  {
    id: "herculaneum",
    place: "Herculaneum, Italy",
    region: "Mediterranean",
    year: "2023-25",
    title: "Virtual unwrapping gives scholars a surface that cannot be touched.",
    metric: "2,000+",
    metricLabel: "Greek characters recovered in the 2023 Grand Prize result",
    method: "X-ray CT captures a rolled papyrus volume; segmentation traces its layers; machine learning detects subtle evidence of carbon ink; papyrologists transcribe the revealed letters.",
    finding: "The winning entry exposed 15 partial columns from a still-rolled scroll. In 2025, the inside of Oxford's PHerc. 172 was imaged for the first time in almost two millennia.",
    caution: "The bottleneck is not a single AI. Scanning, geometric segmentation, ink detection and philology are a linked research pipeline.",
    source: 3,
    x: 50,
    y: 36,
  },
  {
    id: "ithaca",
    place: "Ancient Mediterranean",
    region: "Mediterranean",
    year: "2022",
    title: "Ithaca demonstrates that expert plus model can outperform either alone.",
    metric: "72%",
    metricLabel: "historian restoration accuracy with Ithaca support, up from 25% unaided",
    method: "A deep neural network trained on Greek inscriptions proposes missing characters, geographic attribution and chronological ranges, with visual explanations.",
    finding: "Ithaca reached 62% restoration accuracy alone, 71% geographic attribution, and dated texts to within 30 years of ground-truth ranges.",
    caution: "The strongest result is collaborative. The interface offers ranked possibilities rather than replacing historical judgement.",
    source: 1,
    x: 54,
    y: 39,
  },
  {
    id: "mesopotamia",
    place: "Mesopotamian floodplain",
    region: "West Asia",
    year: "2025",
    title: "Cold War imagery becomes a time machine for vanishing landscapes.",
    metric: "4",
    metricLabel: "new candidate sites confirmed through field verification",
    method: "A retrained deep-learning model analysed declassified 1960s CORONA satellite imagery, where sites remained visible before later landscape transformation.",
    finding: "The study reported 90% general site-detection accuracy and image-segmentation IoU above 85% in its area of interest.",
    caution: "Accuracy is specific to a dataset and landscape. Transfer to another region can fail through model drift and different site morphologies.",
    source: 5,
    x: 59,
    y: 39,
  },
  {
    id: "maya",
    place: "Yucatan Peninsula",
    region: "Central America",
    year: "2023",
    title: "Open, labelled data makes archaeological computer vision reproducible.",
    metric: "10,000+",
    metricLabel: "annotated Maya buildings, platforms and aguadas in a reusable dataset",
    method: "Researchers combined airborne laser scanning visualisations, a canopy-height model, Sentinel-1 radar, Sentinel-2 imagery and expert-drawn masks.",
    finding: "The dataset lets research teams test object detection and segmentation on a shared benchmark rather than a private collection.",
    caution: "Exact geolocation was deliberately omitted to protect archaeological remains, demonstrating responsible openness by design.",
    source: 6,
    x: 18,
    y: 46,
  },
  {
    id: "ireland",
    place: "Ireland",
    region: "Europe",
    year: "2024-26",
    title: "Irish archaeology is already building its own machine-learning practice.",
    metric: "10,718",
    metricLabel: "recorded monuments digitised for the ADAF training dataset",
    method: "The Discovery Programme and partners trained models on over 200 airborne-laser-scanning datasets to recognise barrows, enclosures and ringforts.",
    finding: "Open-source Jupyter workflows support data preparation, model training and automatic recognition with minimal prior machine-learning knowledge.",
    caution: "The model detects morphological candidates, not monument significance. Irish landscape expertise and field validation remain essential.",
    source: 7,
    x: 44,
    y: 27,
  },
];

const references: Reference[] = [
  {
    id: 1,
    category: "Research",
    title: "Restoring and attributing ancient texts using deep neural networks",
    authors: "Assael, Y. et al.",
    publication: "Nature 603, 280-283",
    year: "2022",
    url: "https://www.nature.com/articles/s41586-022-04448-z",
  },
  {
    id: 2,
    category: "Research",
    title: "AI-accelerated Nazca survey nearly doubles the number of known figurative geoglyphs",
    authors: "Sakai, M. et al.",
    publication: "PNAS 121(40)",
    year: "2024",
    url: "https://www.pnas.org/doi/10.1073/pnas.2407652121",
  },
  {
    id: 3,
    category: "Project",
    title: "Vesuvius Challenge Grand Prize announced",
    authors: "The Herculaneum Society",
    publication: "University of Oxford",
    year: "2024",
    url: "https://www.herculaneum.ox.ac.uk/index.php/2024/02/05/vesuvius-challenge-grand-prize-announced/",
  },
  {
    id: 4,
    category: "Research",
    title: "Contextualizing ancient texts with generative neural networks",
    authors: "Assael, Y. et al.",
    publication: "Nature 645, 141-147",
    year: "2025",
    url: "https://www.nature.com/articles/s41586-025-09292-5",
  },
  {
    id: 5,
    category: "Research",
    title: "AI-ming backwards: Vanishing archaeological landscapes in Mesopotamia",
    authors: "Pistola, A. et al.",
    publication: "PLOS ONE 20(8)",
    year: "2025",
    url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0330419",
  },
  {
    id: 6,
    category: "Research",
    title: "Machine learning-ready remote sensing data for Maya archaeology",
    authors: "Kokalj, Z. et al.",
    publication: "Scientific Data 10, 558",
    year: "2023",
    url: "https://www.nature.com/articles/s41597-023-02455-x",
  },
  {
    id: 7,
    category: "Ireland",
    title: "Automatic detection of archaeological features from lidar data",
    authors: "The Discovery Programme and TII",
    publication: "ADAF machine-learning project",
    year: "2026",
    url: "https://discoveryprogramme.ie/projects/past-projects/tii-adaf-mlm-project/",
  },
  {
    id: 8,
    category: "Project",
    title: "Developing the ArchAIDE application",
    authors: "Anichini, F. et al.",
    publication: "Internet Archaeology 52",
    year: "2020",
    url: "https://doi.org/10.11141/ia.52.7",
  },
  {
    id: 9,
    category: "Ethics",
    title: "Ethical considerations for remote sensing and open data in archaeology",
    authors: "Cohen, A. et al.",
    publication: "Archaeological Prospection 28(4)",
    year: "2021",
    url: "https://onlinelibrary.wiley.com/doi/10.1002/arp.1816",
  },
  {
    id: 10,
    category: "Ethics",
    title: "AI, Cultural Heritage, and Bias: Some Key Queries",
    authors: "Foka, A. et al.",
    publication: "Heritage 7(11)",
    year: "2024",
    url: "https://www.mdpi.com/2571-9408/7/11/287",
  },
  {
    id: 11,
    category: "Ethics",
    title: "Artificial Intelligence in Archaeological Site Conservation: Trends and Challenges",
    authors: "Khalaf, R. et al.",
    publication: "Journal of Computer Applications in Archaeology",
    year: "2025",
    url: "https://journal.caa-international.org/articles/10.5334/jcaa.207",
  },
  {
    id: 12,
    category: "Project",
    title: "Managing Artificial Intelligence in Archaeology (MAIA)",
    authors: "COST Action CA23141",
    publication: "European research network",
    year: "2024-28",
    url: "https://maiacost.eu/",
  },
  {
    id: 13,
    category: "Ireland",
    title: "Developing Access to Digital Archaeology Data Resources in Ireland",
    authors: "Corns, A. et al.",
    publication: "Internet Archaeology 63",
    year: "2023",
    url: "https://intarch.ac.uk/journal/issue63/4/full-text.html",
  },
  {
    id: 14,
    category: "Project",
    title: "Inside of Herculaneum scroll seen for the first time in almost 2,000 years",
    authors: "Bodleian Libraries and Vesuvius Challenge",
    publication: "University of Oxford",
    year: "2025",
    url: "https://www.ox.ac.uk/news/2025-02-07-inside-herculaneum-scroll-seen-first-time-almost-2000-years",
  },
];

const resources = [
  {
    group: "Try",
    name: "Predicting the Past",
    description: "Explore Ithaca and Aeneas on Greek and Latin inscriptions.",
    url: "https://predictingthepast.com/",
  },
  {
    group: "Try",
    name: "Vesuvius Challenge",
    description: "Open scans, code, tutorials and progress on virtual unwrapping.",
    url: "https://scrollprize.org/",
  },
  {
    group: "Ireland",
    name: "Historic Environment Viewer",
    description: "Explore Ireland's Sites and Monuments Record and built heritage layers.",
    url: "https://maps.archaeology.ie/historicenvironment",
  },
  {
    group: "Ireland",
    name: "Irish archaeology open data",
    description: "Download the National Monuments Service Archaeological Survey dataset.",
    url: "https://data.gov.ie/dataset/national-monuments-service-archaeological-survey-of-ireland",
  },
  {
    group: "Ireland",
    name: "Discovery Programme",
    description: "Ireland's centre for archaeology and innovation, based in Dublin.",
    url: "https://discoveryprogramme.ie/",
  },
  {
    group: "Learn",
    name: "Archaeology and machine learning list",
    description: "A maintained bibliography of papers, datasets, code and teaching material.",
    url: "https://github.com/lakillo/archaeology-machine-learning",
  },
  {
    group: "Community",
    name: "CAA International",
    description: "The Computer Applications and Quantitative Methods in Archaeology community.",
    url: "https://caa-international.org/",
  },
  {
    group: "Community",
    name: "MAIA COST Action",
    description: "A European network for responsible and effective AI in archaeology.",
    url: "https://maiacost.eu/",
  },
];

const auditItems = [
  "Training data and labels are documented",
  "A holdout or external test set is reported",
  "Field or expert validation is independent",
  "Uncertainty and false positives are visible",
  "Sensitive locations and community rights are governed",
];

function Cite({ n }: { n: number }) {
  return (
    <a className="citation" href={`#ref-${n}`} aria-label={`Go to reference ${n}`}>
      {n}
    </a>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? "text-[#b9ff55]" : "text-[#31544b]"}`}>
      <span className={`h-px w-9 ${light ? "bg-[#b9ff55]" : "bg-[#31544b]"}`} />
      {children}
    </div>
  );
}

export default function App() {
  const [activeCapability, setActiveCapability] = useState<CapabilityId>("discover");
  const [selectedCaseId, setSelectedCaseId] = useState("nazca");
  const [resourceFilter, setResourceFilter] = useState("All");
  const [referenceFilter, setReferenceFilter] = useState("All");
  const [referenceSearch, setReferenceSearch] = useState("");
  const [audit, setAudit] = useState<boolean[]>(auditItems.map(() => false));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const capability = capabilities.find((item) => item.id === activeCapability)!;
  const selectedCase = cases.find((item) => item.id === selectedCaseId)!;
  const auditScore = audit.filter(Boolean).length;

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const visibleReferences = useMemo(() => {
    const needle = referenceSearch.toLowerCase();
    return references.filter((ref) => {
      const categoryMatch = referenceFilter === "All" || ref.category === referenceFilter;
      const searchMatch = `${ref.title} ${ref.authors} ${ref.publication}`.toLowerCase().includes(needle);
      return categoryMatch && searchMatch;
    });
  }, [referenceFilter, referenceSearch]);

  const visibleResources = resourceFilter === "All" ? resources : resources.filter((item) => item.group === resourceFilter);

  const bibliographyText = references
    .map((ref) => `[${ref.id}] ${ref.authors} (${ref.year}). ${ref.title}. ${ref.publication}. ${ref.url}`)
    .join("\n\n");

  const copyBibliography = async () => {
    await navigator.clipboard.writeText(bibliographyText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f1eee5] text-[#17211e] selection:bg-[#b9ff55] selection:text-[#10231d]">
      <div
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#b9ff55]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header className="fixed inset-x-0 top-0 z-[60] border-b border-white/10 bg-[#0c1512]/80 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" aria-label="Strata AI report home">
            <span className="grid h-8 w-8 place-items-center border border-[#b9ff55]/60 bg-[#b9ff55] text-[#0c1512]">
              <Layers3 size={17} strokeWidth={2.2} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">STRATA / AI</span>
          </a>
          <nav className="hidden items-center gap-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70 md:flex">
            <a className="nav-link" href="#field-notes">Field notes</a>
            <a className="nav-link" href="#atlas">Evidence atlas</a>
            <a className="nav-link" href="#dublin">Dublin lens</a>
            <a className="nav-link" href="#sources">Sources</a>
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <button className="icon-button" onClick={() => window.print()} aria-label="Print or save this report">
              <Download size={16} />
            </button>
            <a href="#sources" className="border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition hover:border-[#b9ff55] hover:text-[#b9ff55]">
              Open references
            </a>
          </div>
          <button className="icon-button md:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#0c1512] md:hidden"
            >
              <div className="grid px-5 py-5 text-sm uppercase tracking-[0.15em] text-white/75">
                {[
                  ["Field notes", "#field-notes"],
                  ["Evidence atlas", "#atlas"],
                  ["Dublin lens", "#dublin"],
                  ["Sources", "#sources"],
                ].map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-4">
                    {label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0b1511] text-white">
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(5,12,9,.12) 0%, rgba(5,12,9,.2) 40%, rgba(5,12,9,.95) 100%), linear-gradient(90deg, rgba(5,12,9,.45), transparent 70%), url('https://images.pexels.com/photos/25478733/pexels-photo-25478733.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2200')",
            }}
          />
          <div className="terrain-grid absolute inset-0 opacity-30" />
          <motion.div
            animate={{ y: ["-20vh", "120vh"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b9ff55]/70 to-transparent shadow-[0_0_20px_rgba(185,255,85,.5)]"
          />
          <div className="relative mx-auto w-full max-w-[1500px] px-5 pb-8 pt-32 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="max-w-5xl"
            >
              <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9ff55]">
                <span className="h-px w-10 bg-[#b9ff55]" />
                Interactive research report / Dublin / 2026
              </div>
              <h1 className="font-display text-[clamp(4.4rem,13vw,11.5rem)] font-medium leading-[0.72] tracking-[-0.065em] text-[#f3f0e7]">
                STRATA<span className="text-[#b9ff55]">/AI</span>
              </h1>
              <div className="mt-8 grid max-w-5xl gap-6 border-t border-white/30 pt-6 md:grid-cols-[1.2fr_.8fr] md:gap-14">
                <h2 className="max-w-2xl font-display text-[clamp(2rem,4.2vw,4.2rem)] leading-[0.96] tracking-[-0.035em]">
                  How machine intelligence is changing the study of ancient worlds.
                </h2>
                <div className="flex flex-col justify-between gap-7">
                  <p className="max-w-md text-base leading-7 text-white/72">
                    A field guide to discovery, decipherment and the limits of automation, written for archaeology students working from Ireland.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a href="#field-notes" className="primary-button">
                      Enter the report <ArrowDown size={16} />
                    </a>
                    <span className="flex items-center gap-2 text-xs text-white/55"><Clock3 size={14} /> 12 minute read</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="mt-8 flex items-end justify-between border-t border-white/15 pt-4 text-[10px] uppercase tracking-[0.14em] text-white/45">
              <span>Research synthesis, not excavation advice</span>
              <a
                href="https://www.pexels.com/photo/ruins-of-building-on-sand-25478733/"
                target="_blank"
                rel="noreferrer"
                className="hidden transition hover:text-white sm:inline"
              >
                Image: Marek Piwnicki / Pexels
              </a>
            </div>
          </div>
        </section>

        <section id="field-notes" className="border-b border-[#17211e]/15 bg-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7 }}
              className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"
            >
              <div>
                <SectionLabel>Central argument</SectionLabel>
                <p className="mt-7 max-w-sm text-sm leading-6 text-[#52605b]">
                  AI matters less as an autonomous "discoverer" than as a new layer in archaeological method: one that ranks, compares and makes vast digital evidence inspectable.
                </p>
              </div>
              <div>
                <h2 className="font-display text-[clamp(3.2rem,7vw,7.7rem)] leading-[0.87] tracking-[-0.055em]">
                  AI is a <span className="italic text-[#31544b]">signal amplifier,</span> not an oracle.
                </h2>
                <div className="mt-12 grid gap-8 border-t border-[#17211e]/20 pt-8 sm:grid-cols-3">
                  <div>
                    <div className="mb-3 text-3xl font-semibold tracking-tight">Scale</div>
                    <p className="text-sm leading-6 text-[#5b6763]">Survey imagery, catalogues and text corpora become searchable in hours rather than years.</p>
                  </div>
                  <div>
                    <div className="mb-3 text-3xl font-semibold tracking-tight">Pattern</div>
                    <p className="text-sm leading-6 text-[#5b6763]">Models detect visual or linguistic similarities too subtle or numerous for manual comparison.</p>
                  </div>
                  <div>
                    <div className="mb-3 text-3xl font-semibold tracking-tight">Uncertainty</div>
                    <p className="text-sm leading-6 text-[#5b6763]">Every output inherits gaps, labels and assumptions from its archaeological dataset.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#e7e1d4]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionLabel>Five lenses</SectionLabel>
                <h2 className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] tracking-[-0.04em] sm:text-7xl">Where AI enters the archaeological record</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#5b6763]">Select a lens. Each is a different technical task with a different burden of proof.</p>
            </div>

            <div className="border-y border-[#17211e]/20">
              <div className="flex overflow-x-auto border-b border-[#17211e]/20" role="tablist" aria-label="AI capabilities">
                {capabilities.map((item) => (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={activeCapability === item.id}
                    onClick={() => setActiveCapability(item.id)}
                    className={`relative min-w-[158px] flex-1 border-r border-[#17211e]/15 px-4 py-5 text-left transition last:border-r-0 sm:px-6 ${
                      activeCapability === item.id ? "bg-[#17211e] text-white" : "hover:bg-white/35"
                    }`}
                  >
                    <span className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${activeCapability === item.id ? "text-[#b9ff55]" : "text-[#63716c]"}`}>
                      {item.index} / {item.label}
                    </span>
                    <span className="mt-2 block font-display text-2xl">{item.verb}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={capability.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-10 py-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-24 lg:py-16"
                >
                  <div>
                    <h3 className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl">{capability.title}</h3>
                    <p className="mt-7 max-w-2xl text-base leading-7 text-[#52605b]">{capability.description} <Cite n={capability.citation} /></p>
                  </div>
                  <div className="grid content-start gap-7 sm:grid-cols-2">
                    <div>
                      <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#31544b]">Common inputs</div>
                      {capability.inputs.map((item) => <div key={item} className="border-t border-[#17211e]/20 py-3 text-sm">{item}</div>)}
                    </div>
                    <div>
                      <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#31544b]">Typical outputs</div>
                      {capability.outputs.map((item) => <div key={item} className="border-t border-[#17211e]/20 py-3 text-sm">{item}</div>)}
                    </div>
                    <div className="border-l-2 border-[#da5f37] pl-5 sm:col-span-2">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b64a2a]">Reality check</div>
                      <p className="mt-2 max-w-xl text-sm leading-6">{capability.reality}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="bg-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="grid gap-14 lg:grid-cols-[.76fr_1.24fr] lg:gap-24">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <SectionLabel>Method over magic</SectionLabel>
                <h2 className="mt-7 font-display text-5xl leading-[.96] tracking-[-0.04em] sm:text-6xl">The actual chain of evidence</h2>
                <p className="mt-7 max-w-md leading-7 text-[#5b6763]">
                  Headlines compress an interdisciplinary workflow into "AI found it". A defensible study keeps every transformation visible.
                </p>
              </div>
              <div className="relative">
                <div className="absolute bottom-0 left-[23px] top-0 w-px bg-[#17211e]/20 sm:left-[31px]" />
                {[
                  { number: "01", title: "Acquire", text: "Record pixels, point clouds, text or spectra with calibrated instruments and documented conditions.", Icon: Database },
                  { number: "02", title: "Curate", text: "Clean, georeference and label data. This is where inherited typologies and collection bias enter the pipeline.", Icon: Layers3 },
                  { number: "03", title: "Model", text: "Train or apply a classifier, detector or generative model; report uncertainty and error, not only best examples.", Icon: Network },
                  { number: "04", title: "Ground-truth", text: "Inspect candidates through fieldwork, specialist reading, comparative collections or independent measurements.", Icon: Microscope },
                  { number: "05", title: "Interpret", text: "Connect a verified pattern to formation processes, chronology, social practice and historical argument.", Icon: BookOpen },
                ].map(({ number, title, text, Icon }, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ delay: index * 0.07, duration: 0.45 }}
                    className="relative grid grid-cols-[48px_1fr] gap-6 border-t border-[#17211e]/20 py-8 sm:grid-cols-[64px_1fr] sm:gap-9"
                  >
                    <div className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-[#17211e]/30 bg-[#f1eee5] sm:h-16 sm:w-16">
                      <Icon size={19} />
                    </div>
                    <div className="sm:grid sm:grid-cols-[.42fr_1fr] sm:gap-10">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#31544b]">Step {number}</span>
                        <h3 className="mt-1 font-display text-3xl">{title}</h3>
                      </div>
                      <p className="mt-4 max-w-xl text-sm leading-6 text-[#5b6763] sm:mt-0">{text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="atlas" className="bg-[#0e1915] text-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_.55fr] lg:items-end">
              <div>
                <SectionLabel light>Evidence atlas</SectionLabel>
                <h2 className="mt-7 max-w-4xl font-display text-5xl leading-[.93] tracking-[-0.045em] sm:text-7xl">Six cases that show the field in motion</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-white/55">Select a location to inspect the model, finding and caution. The numbers report what the cited studies claim, not universal benchmarks.</p>
            </div>

            <div className="overflow-hidden border border-white/15 bg-[#111f1a]">
              <div className="relative min-h-[330px] overflow-hidden border-b border-white/15 lg:min-h-[390px]">
                <div className="atlas-grid absolute inset-0" />
                <div className="world-lines absolute inset-[8%_5%] opacity-55" aria-hidden="true">
                  <svg viewBox="0 0 1000 420" className="h-full w-full" fill="none">
                    <path d="M44 134C95 88 146 69 219 82c33 6 44 29 75 42 32 13 58 2 81 25 14 14 3 35-13 50-22 20-55 15-70 43-18 33 12 63-12 88-23 23-62 3-76-24-14-28 2-55-15-76-23-31-67-30-98-49-21-13-60-20-47-47Z" stroke="currentColor" />
                    <path d="M313 286c28-19 65-24 84-3 17 19 3 52 9 79 6 25 35 47 18 68-18 22-51 6-68-16-12-16-9-37-19-55-14-26-52-54-24-73Z" stroke="currentColor" />
                    <path d="M461 93c35-34 89-39 131-28 31 8 52 34 83 41 50 12 108-16 152 10 29 17 38 53 19 79-17 24-55 21-82 34-29 13-42 52-73 52-38 0-47-53-84-61-34-8-70 25-101 9-22-12-21-42-36-62-17-23-31-52-9-74Z" stroke="currentColor" />
                    <path d="M581 224c33-10 66 13 79 43 14 32 1 70-19 98-15 21-41 55-65 40-22-13-1-47-8-72-8-30-39-54-31-84 5-16 25-20 44-25Z" stroke="currentColor" />
                    <path d="M823 301c22-15 51-7 73 6 16 9 34 27 25 43-10 19-41 5-62 8-20 3-47 24-59 7-14-19 4-50 23-64Z" stroke="currentColor" />
                    <path d="M477 73c10-16 30-19 45-9 14 10 14 32 1 44-13 12-40 8-48-9-4-8-3-18 2-26Z" stroke="currentColor" />
                  </svg>
                </div>
                {cases.map((item) => (
                  <button
                    key={item.id}
                    aria-label={`Select ${item.place}`}
                    onClick={() => setSelectedCaseId(item.id)}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <span className={`absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border ${selectedCaseId === item.id ? "animate-ping border-[#b9ff55]/50" : "border-white/0"}`} />
                    <span className={`grid h-5 w-5 place-items-center rounded-full border-2 transition ${selectedCaseId === item.id ? "scale-125 border-[#b9ff55] bg-[#b9ff55] text-[#0e1915]" : "border-white/70 bg-[#0e1915] hover:border-[#b9ff55]"}`}>
                      <span className="h-1 w-1 rounded-full bg-current" />
                    </span>
                  </button>
                ))}
                <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40 sm:left-8 sm:top-7">
                  <Radar size={15} /> Select a field site
                </div>
                <div className="absolute bottom-5 right-5 text-right text-[10px] uppercase tracking-[0.15em] text-white/35 sm:bottom-7 sm:right-8">
                  Diagrammatic locations<br />not for navigation
                </div>
              </div>

              <div className="grid lg:grid-cols-[.38fr_1fr]">
                <div className="border-b border-white/15 lg:border-b-0 lg:border-r">
                  {cases.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedCaseId(item.id)}
                      className={`group flex w-full items-center justify-between border-b border-white/10 px-5 py-4 text-left transition last:border-b-0 sm:px-7 ${selectedCaseId === item.id ? "bg-[#b9ff55] text-[#0e1915]" : "text-white/65 hover:bg-white/5 hover:text-white"}`}
                    >
                      <span>
                        <span className="block text-[10px] uppercase tracking-[0.16em] opacity-55">{item.year}</span>
                        <span className="mt-0.5 block text-sm font-medium">{item.place}</span>
                      </span>
                      <ChevronRight size={16} className={`transition ${selectedCaseId === item.id ? "translate-x-0" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.article
                    key={selectedCase.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="grid gap-10 p-6 sm:p-10 xl:grid-cols-[.72fr_1.28fr] xl:p-14"
                  >
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b9ff55]">{selectedCase.region} / {selectedCase.year}</div>
                      <div className="mt-5 font-display text-7xl leading-none tracking-[-0.04em] text-[#b9ff55] sm:text-8xl">{selectedCase.metric}</div>
                      <p className="mt-3 max-w-xs text-sm leading-6 text-white/55">{selectedCase.metricLabel}</p>
                    </div>
                    <div>
                      <h3 className="max-w-3xl font-display text-3xl leading-[1.05] tracking-[-0.025em] sm:text-5xl">{selectedCase.title}</h3>
                      <div className="mt-8 grid gap-6 sm:grid-cols-2">
                        <div className="border-t border-white/20 pt-4">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b9ff55]">Method</div>
                          <p className="mt-3 text-sm leading-6 text-white/62">{selectedCase.method}</p>
                        </div>
                        <div className="border-t border-white/20 pt-4">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b9ff55]">Archaeological value</div>
                          <p className="mt-3 text-sm leading-6 text-white/62">{selectedCase.finding}</p>
                        </div>
                        <div className="border-l-2 border-[#df7653] pl-4 sm:col-span-2">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f19373]">Read carefully</div>
                          <p className="mt-2 max-w-3xl text-sm leading-6 text-white/68">{selectedCase.caution}</p>
                        </div>
                      </div>
                      <a href={`#ref-${selectedCase.source}`} className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#b9ff55] hover:underline">
                        Inspect source [{selectedCase.source}] <ArrowDown size={14} />
                      </a>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[#cbd2b7]">
          <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[.82fr_1.18fr] lg:px-12 lg:py-32">
            <div>
              <SectionLabel>Reading inscriptions</SectionLabel>
              <h2 className="mt-7 font-display text-5xl leading-[.94] tracking-[-0.045em] sm:text-7xl">From damaged letters to ranked historical hypotheses</h2>
              <p className="mt-7 max-w-xl leading-7 text-[#45534e]">
                Text models are strongest when they expose alternatives and evidence. Ithaca restored damaged Greek text with 62% accuracy alone, while historians using its suggestions reached 72%, compared with 25% unaided. <Cite n={1} />
              </p>
              <p className="mt-4 max-w-xl leading-7 text-[#45534e]">
                Aeneas extends the approach to Latin inscriptions, retrieving parallels, restoring gaps and combining text with images. Its point is not to settle a date, but to make a huge comparative corpus available to expert reasoning. <Cite n={4} />
              </p>
              <a href="https://predictingthepast.com/" target="_blank" rel="noreferrer" className="secondary-button mt-9">
                Try Predicting the Past <ArrowUpRight size={16} />
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, rotate: 1.5, y: 24 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="relative self-center border border-[#17211e]/25 bg-[#17211e] p-5 text-white shadow-[22px_22px_0_rgba(49,84,75,.22)] sm:p-9"
            >
              <div className="mb-7 flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b9ff55]"><ScanLine size={15} /> Restoration workspace</div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-white/35">Illustrative</div>
              </div>
              <div className="overflow-hidden font-mono text-[clamp(1.25rem,3vw,2.6rem)] leading-[1.7] tracking-[0.08em] text-[#e8e3d6]">
                <div>...THEOIS KAI <span className="text-[#b9ff55]">[AN]</span>THROPOIS...</div>
                <div className="text-white/38">...TOIS <span className="border-b border-dashed border-[#f19373] text-[#f19373]">[....]</span> TES POLEOS...</div>
                <div>...KATA TON <span className="text-[#b9ff55]">[NO]</span>MON...</div>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-px border border-white/15 bg-white/15">
                {[
                  ["Restoration", "62%", "model alone"],
                  ["Attribution", "71%", "location"],
                  ["Human + AI", "72%", "restoration"],
                ].map(([label, number, note]) => (
                  <div key={label} className="bg-[#17211e] p-3 sm:p-5">
                    <div className="text-[9px] uppercase tracking-[0.14em] text-white/40">{label}</div>
                    <div className="mt-2 text-2xl font-semibold text-[#b9ff55] sm:text-4xl">{number}</div>
                    <div className="mt-1 text-[10px] text-white/40">{note}</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[11px] leading-5 text-white/42">Example text is illustrative. Metrics are from the published Ithaca evaluation, not this sample.</p>
            </motion.div>
          </div>
        </section>

        <section id="dublin" className="bg-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="grid gap-14 lg:grid-cols-[.65fr_1.35fr] lg:gap-24">
              <div>
                <SectionLabel>Dublin lens</SectionLabel>
                <h2 className="mt-7 font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-6xl">This is not a distant future.</h2>
                <p className="mt-7 max-w-md leading-7 text-[#5b6763]">The Irish sector already offers a concrete route from classroom GIS to responsible machine-learning research.</p>
                <div className="mt-10 border-l-2 border-[#31544b] pl-5 text-sm leading-6 text-[#45534e]">
                  Best local starting point: reproduce a small, transparent classification experiment before attempting any predictive survey.
                </div>
              </div>
              <div>
                <div className="border-y border-[#17211e]/20 py-8">
                  <div className="flex flex-wrap items-start justify-between gap-8">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#31544b]">Irish case study</span>
                      <h3 className="mt-3 max-w-2xl font-display text-4xl leading-[1] tracking-[-0.035em] sm:text-6xl">ADAF: teaching models to see earthworks</h3>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-6xl leading-none text-[#31544b]">10,718</div>
                      <div className="mt-2 max-w-[180px] text-[10px] uppercase leading-4 tracking-[0.14em] text-[#64716d]">digitised monument labels</div>
                    </div>
                  </div>
                  <div className="mt-10 grid gap-8 sm:grid-cols-3">
                    <div className="border-t border-[#17211e]/20 pt-4">
                      <Box size={20} className="text-[#31544b]" />
                      <h4 className="mt-4 font-semibold">Classes</h4>
                      <p className="mt-2 text-sm leading-6 text-[#5b6763]">Barrows, enclosures and ringforts in airborne-laser-scanning terrain models.</p>
                    </div>
                    <div className="border-t border-[#17211e]/20 pt-4">
                      <Database size={20} className="text-[#31544b]" />
                      <h4 className="mt-4 font-semibold">Coverage</h4>
                      <p className="mt-2 text-sm leading-6 text-[#5b6763]">More than 200 ALS datasets processed and homogenised for model development.</p>
                    </div>
                    <div className="border-t border-[#17211e]/20 pt-4">
                      <FileText size={20} className="text-[#31544b]" />
                      <h4 className="mt-4 font-semibold">Access</h4>
                      <p className="mt-2 text-sm leading-6 text-[#5b6763]">Open-source Jupyter notebooks designed to reduce the barrier to retraining. <Cite n={7} /></p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <h3 className="font-display text-3xl">A viable student project in four moves</h3>
                  <div className="mt-6 grid gap-px border border-[#17211e]/20 bg-[#17211e]/20 sm:grid-cols-4">
                    {[
                      ["01", "Choose", "One county, one monument type, one clear question."],
                      ["02", "Assemble", "Open SMR records plus a small LiDAR or terrain sample."],
                      ["03", "Test", "A baseline classifier with held-out validation and error review."],
                      ["04", "Critique", "Map false positives and ask what landscape bias produced them."],
                    ].map(([number, title, text]) => (
                      <div key={number} className="bg-[#f1eee5] p-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#31544b]">{number}</span>
                        <h4 className="mt-7 font-display text-2xl">{title}</h4>
                        <p className="mt-3 text-xs leading-5 text-[#5b6763]">{text}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs leading-5 text-[#68736f]">Before publishing coordinates or training data, check monument-protection requirements, licence terms and whether location detail creates a stewardship risk.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#dfd8c9]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
              <div>
                <SectionLabel>Critical practice</SectionLabel>
                <h2 className="mt-7 font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">Faster evidence can also make faster mistakes.</h2>
                <div className="mt-10 divide-y divide-[#17211e]/20 border-y border-[#17211e]/20">
                  {[
                    ["Bias becomes pattern", "Digitised collections overrepresent what was excavated, preserved, classified and funded. A model can harden those historical choices into apparent objectivity."],
                    ["Accuracy travels badly", "A detector trained on one soil, vegetation regime or monument morphology may fail silently in another landscape."],
                    ["Openness can expose", "Precise geolocation supports research and management, but can also facilitate looting or bypass community authority."],
                    ["Reconstruction can persuade", "A fluent image or completed text can conceal how much is inferred. Paradata must distinguish measurement, interpretation and generation."],
                  ].map(([title, text], index) => (
                    <details key={title} className="group py-5" open={index === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl">
                        {title}
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#17211e]/30 text-sm transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="max-w-2xl pt-4 text-sm leading-6 text-[#52605b]">{text} {index === 0 ? <Cite n={10} /> : index === 2 ? <Cite n={9} /> : <Cite n={11} />}</p>
                    </details>
                  ))}
                </div>
              </div>

              <div className="self-start border border-[#17211e]/25 bg-[#f1eee5] p-6 sm:p-9 lg:sticky lg:top-28">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#31544b]"><ShieldAlert size={15} /> Evidence audit</div>
                    <h3 className="mt-4 font-display text-4xl tracking-[-0.03em]">Would you trust the claim?</h3>
                  </div>
                  <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 font-display text-2xl ${auditScore >= 4 ? "border-[#31544b] text-[#31544b]" : auditScore >= 2 ? "border-[#c56a43] text-[#a84a2a]" : "border-[#17211e]/25 text-[#6a746f]"}`}>
                    {auditScore}/5
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#5b6763]">Use this quick checklist while reading an AI-archaeology paper or press release.</p>
                <div className="mt-7 border-t border-[#17211e]/20">
                  {auditItems.map((item, index) => (
                    <button
                      key={item}
                      onClick={() => setAudit((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value))}
                      className="flex w-full items-center gap-4 border-b border-[#17211e]/15 py-4 text-left text-sm"
                    >
                      <span className={`grid h-6 w-6 shrink-0 place-items-center border transition ${audit[index] ? "border-[#31544b] bg-[#31544b] text-white" : "border-[#17211e]/30"}`}>
                        {audit[index] && <Check size={14} />}
                      </span>
                      {item}
                    </button>
                  ))}
                </div>
                <div className={`mt-6 flex items-start gap-3 p-4 text-sm leading-6 ${auditScore >= 4 ? "bg-[#dce5cc] text-[#26443c]" : "bg-[#e9dfcf] text-[#704b38]"}`}>
                  <CircleAlert size={18} className="mt-0.5 shrink-0" />
                  {auditScore === 5
                    ? "Strong reporting signals. Now inspect the data, error cases and archaeological argument."
                    : auditScore >= 3
                      ? "Promising, but unresolved checks could materially change the claim."
                      : "Treat the result as provisional. Too much of the evidential chain is still hidden."}
                </div>
                {auditScore > 0 && <button onClick={() => setAudit(auditItems.map(() => false))} className="mt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#68736f] hover:text-[#17211e]">Reset audit</button>}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <SectionLabel>Next steps</SectionLabel>
                <h2 className="mt-7 max-w-4xl font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-7xl">Open the data. Test the tools. Join the debate.</h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-[#5b6763]">A short, practical collection for a student in Dublin.</p>
            </div>
            <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter resources">
              {["All", "Ireland", "Try", "Learn", "Community"].map((filter) => (
                <button key={filter} onClick={() => setResourceFilter(filter)} className={`filter-button ${resourceFilter === filter ? "filter-button-active" : ""}`}>
                  {filter}
                </button>
              ))}
            </div>
            <div className="mt-7 grid gap-px border border-[#17211e]/20 bg-[#17211e]/20 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visibleResources.map((resource) => (
                  <motion.a
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-[150px] items-start justify-between gap-8 bg-[#f1eee5] p-6 transition hover:bg-[#e2ead2] sm:p-8"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#31544b]">{resource.group}</span>
                      <h3 className="mt-3 font-display text-3xl tracking-[-0.025em]">{resource.name}</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-[#5b6763]">{resource.description}</p>
                    </div>
                    <ArrowUpRight size={20} className="shrink-0 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="sources" className="bg-[#15231e] text-[#f1eee5]">
          <div className="mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="grid gap-10 lg:grid-cols-[.6fr_1.4fr] lg:gap-20">
              <div>
                <SectionLabel light>References</SectionLabel>
                <h2 className="mt-7 font-display text-5xl leading-[.95] tracking-[-0.04em] sm:text-6xl">Follow the evidence</h2>
                <p className="mt-6 max-w-md text-sm leading-6 text-white/55">Primary papers, project documentation and critical scholarship used in this report. Links open the publisher or project page.</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  <button onClick={copyBibliography} className="primary-button">
                    {copied ? <Check size={16} /> : <BookOpen size={16} />} {copied ? "Copied" : "Copy bibliography"}
                  </button>
                  <button onClick={() => window.print()} className="dark-button"><Download size={16} /> Save / print</button>
                </div>
              </div>
              <div>
                <div className="flex flex-col gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {["All", "Research", "Ireland", "Ethics", "Project"].map((filter) => (
                      <button key={filter} onClick={() => setReferenceFilter(filter)} className={`dark-filter ${referenceFilter === filter ? "dark-filter-active" : ""}`}>{filter}</button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 border-b border-white/25 pb-2 text-white/55 focus-within:border-[#b9ff55] focus-within:text-[#b9ff55]">
                    <Search size={15} />
                    <input value={referenceSearch} onChange={(event) => setReferenceSearch(event.target.value)} placeholder="Search sources" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35 sm:w-40" />
                  </label>
                </div>
                <div>
                  {visibleReferences.map((ref) => (
                    <a
                      id={`ref-${ref.id}`}
                      key={ref.id}
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid scroll-mt-28 grid-cols-[36px_1fr_20px] gap-4 border-b border-white/12 py-6 transition hover:bg-white/[0.025] sm:grid-cols-[45px_1fr_100px_20px]"
                    >
                      <span className="font-mono text-xs text-[#b9ff55]">[{ref.id.toString().padStart(2, "0")}]</span>
                      <span>
                        <span className="block font-display text-xl leading-tight sm:text-2xl">{ref.title}</span>
                        <span className="mt-2 block text-xs leading-5 text-white/45">{ref.authors} / {ref.publication}</span>
                      </span>
                      <span className="hidden text-right text-[10px] uppercase tracking-[0.15em] text-white/35 sm:block">{ref.category}<br />{ref.year}</span>
                      <ExternalLink size={15} className="text-white/35 transition group-hover:text-[#b9ff55]" />
                    </a>
                  ))}
                  {visibleReferences.length === 0 && <div className="py-12 text-sm text-white/50">No references match that search.</div>}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0b1511] text-white">
        <div className="mx-auto grid max-w-[1500px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-12">
          <div>
            <div className="font-display text-4xl tracking-[-0.04em]">STRATA<span className="text-[#b9ff55]">/AI</span></div>
            <p className="mt-3 max-w-xl text-xs leading-5 text-white/40">An independent educational synthesis for archaeology students. Last reviewed in 2026. Always verify model outputs against the cited research and applicable heritage guidance.</p>
          </div>
          <div className="flex items-center gap-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
            <a className="hover:text-[#b9ff55]" href="#top">Back to top</a>
            <a className="hover:text-[#b9ff55]" href="#sources">References</a>
          </div>
        </div>
      </footer>
    </div>
  );
}