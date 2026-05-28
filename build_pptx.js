/* =========================================================
   Compass Stoneworks of Ohio — Digital Strategy Proposal
   26-slide deck — built with pptxgenjs
   Title font: DM Sans   |   Body font: Halyard Display
   ========================================================= */

const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10" x 5.625"
pres.author = "Kilowott";
pres.company = "Kilowott";
pres.title = "Compass Stoneworks of Ohio — Digital Strategy Proposal";

/* ---------- design tokens ---------- */
const C = {
  bg:        "F4F1EB",   // warm off-white
  bg2:       "EBE6DE",   // slightly darker warm
  ink:       "1A1A18",   // near-black
  ink2:      "2A2724",
  muted:     "6D6862",
  line:      "D8D0C5",
  brass:     "B8895A",   // accent
  p1:        "2F3E46",   // Pillar 1 — Credibility (deep slate)
  p2:        "B45D3D",   // Pillar 2 — Lead Engine (burnt sienna)
  p3:        "5C6B3A",   // Pillar 3 — Findability (muted olive)
  p1tint:    "E0E4E6",
  p2tint:    "F0DDD3",
  p3tint:    "DDE2D1",
  dark:      "1F2A30",
  white:     "FFFFFF",
};
const TITLE_FONT = "DM Sans";
const BODY_FONT  = "Halyard Display";

const W = 10, H = 5.625;
const PAGE_PAD = 0.55;

/* ---------- helpers ---------- */

function bg(slide, color) { slide.background = { color }; }

function eyebrow(slide, text, x, y, opts = {}) {
  slide.addText(text.toUpperCase(), {
    x, y, w: opts.w || 8, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9.5, bold: true, charSpacing: 4,
    color: opts.color || C.brass, align: "left", margin: 0,
  });
}

function title(slide, text, x, y, opts = {}) {
  slide.addText(text, {
    x, y, w: opts.w || 9, h: opts.h || 0.9,
    fontFace: TITLE_FONT, fontSize: opts.size || 30, bold: true,
    color: opts.color || C.ink, align: "left",
    valign: "top", margin: 0,
  });
}

function subhead(slide, text, x, y, opts = {}) {
  slide.addText(text, {
    x, y, w: opts.w || 9, h: opts.h || 0.4,
    fontFace: TITLE_FONT, fontSize: opts.size || 13, bold: true,
    color: opts.color || C.ink, align: "left", margin: 0,
  });
}

function body(slide, text, x, y, opts = {}) {
  slide.addText(text, {
    x, y, w: opts.w || 9, h: opts.h || 1,
    fontFace: BODY_FONT, fontSize: opts.size || 11,
    color: opts.color || C.ink2, align: opts.align || "left",
    valign: opts.valign || "top",
    paraSpaceAfter: opts.paraSpaceAfter || 4,
    margin: opts.margin == null ? 0 : opts.margin,
    bold: opts.bold || false,
    italic: opts.italic || false,
  });
}

function bullets(slide, items, x, y, opts = {}) {
  const arr = items.map((t, i) => ({
    text: t,
    options: {
      bullet: { code: "25A0" },  // small square
      breakLine: i < items.length - 1
    }
  }));
  slide.addText(arr, {
    x, y, w: opts.w || 9, h: opts.h || 3,
    fontFace: BODY_FONT, fontSize: opts.size || 11,
    color: opts.color || C.ink2,
    paraSpaceAfter: opts.paraSpaceAfter || 6,
    margin: 0,
  });
}

function numlist(slide, items, x, y, opts = {}) {
  // simple numbered list using rich text
  const arr = [];
  items.forEach((t, i) => {
    arr.push({ text: String(i + 1).padStart(2, "0") + "   ",
               options: { bold: true, color: opts.numColor || C.brass } });
    arr.push({ text: t,
               options: { breakLine: i < items.length - 1, color: opts.color || C.ink2 } });
  });
  slide.addText(arr, {
    x, y, w: opts.w || 9, h: opts.h || 3,
    fontFace: BODY_FONT, fontSize: opts.size || 12,
    paraSpaceAfter: opts.paraSpaceAfter || 6,
    margin: 0,
  });
}

function pageNum(slide, n, total) {
  slide.addText(`${String(n).padStart(2, "0")} / ${total}`, {
    x: W - 1.0, y: H - 0.4, w: 0.7, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 3,
    color: C.muted, align: "right", margin: 0,
  });
}

function footer(slide, leftText) {
  slide.addText(leftText, {
    x: PAGE_PAD, y: H - 0.4, w: 6, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 3,
    color: C.muted, align: "left", margin: 0,
  });
}

function pillStripe(slide, color) {
  // small left-edge color stripe (NOT under title)
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 0, w: 0.18, h: H,
    fill: { color }, line: { color, width: 0 },
  });
}

function rect(slide, x, y, w, h, fill, lineColor) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: fill },
    line: lineColor ? { color: lineColor, width: 0.6 } : { color: fill, width: 0 },
  });
}

function divider(slide, x, y, w, color) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h: 0.012,
    fill: { color: color || C.line },
    line: { color: color || C.line, width: 0 },
  });
}

/* ---------- SLIDE 1 — Cover ---------- */
function slide1() {
  const s = pres.addSlide();
  bg(s, C.dark);
  // hero image background with veil
  s.addImage({ path: "images/stone-texture.jpg", x: 0, y: 0, w: W, h: H, sizing: { type: "cover", w: W, h: H }, transparency: 30 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: W, h: H, fill: { color: "0B0E10", transparency: 35 }, line: { color: "0B0E10", width: 0 } });
  // thin brass band top
  rect(s, 0, 0, W, 0.05, C.brass);
  // small all-caps brand mark top-left (logo PNG is dark-on-transparent and loses contrast on dark bg)
  s.addText("COMPASS  STONEWORKS", {
    x: PAGE_PAD, y: 0.5, w: 4, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 11, bold: true, charSpacing: 6,
    color: C.brass, margin: 0,
  });
  s.addText("OF  OHIO", {
    x: PAGE_PAD, y: 0.78, w: 4, h: 0.22,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 5,
    color: C.white, margin: 0,
  });
  // top-right meta
  s.addText("PROPOSAL — 01 / 26", {
    x: W - 2.5, y: 0.55, w: 1.9, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 4,
    color: C.brass, align: "right", margin: 0,
  });
  // main title block (bottom-left)
  eyebrow(s, "Digital Strategy & Web Development Proposal", PAGE_PAD, 3.0, { w: 8, color: C.brass });
  s.addText("Compass Stoneworks", {
    x: PAGE_PAD, y: 3.25, w: 9, h: 1.0,
    fontFace: TITLE_FONT, fontSize: 56, bold: true, color: C.white, margin: 0,
  });
  s.addText("of Ohio", {
    x: PAGE_PAD, y: 4.05, w: 9, h: 0.6,
    fontFace: TITLE_FONT, fontSize: 32, color: C.brass, italic: true, margin: 0,
  });
  // bottom rule + prepared lines
  rect(s, PAGE_PAD, H - 0.78, 1.2, 0.025, C.brass);
  s.addText("Prepared for", {
    x: PAGE_PAD, y: H - 0.68, w: 4, h: 0.22,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 3, color: C.brass, margin: 0,
  });
  s.addText("Risto Reinikainen · Co-Founder & Operations Lead", {
    x: PAGE_PAD, y: H - 0.48, w: 5, h: 0.25,
    fontFace: BODY_FONT, fontSize: 11, color: C.white, margin: 0,
  });
  s.addText("Prepared by", {
    x: W - 3, y: H - 0.68, w: 2.4, h: 0.22,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 3, color: C.brass, align: "right", margin: 0,
  });
  s.addText("Kilowott", {
    x: W - 3, y: H - 0.48, w: 2.4, h: 0.25,
    fontFace: BODY_FONT, fontSize: 11, color: C.white, align: "right", margin: 0,
  });
}

/* ---------- SLIDE 2 — What we heard ---------- */
function slide2() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "What you told us.", PAGE_PAD, 0.82, { size: 32 });
  body(s,
    "This proposal is built directly around what you shared after our last call. Before we recommend anything, here is what we are responding to.",
    PAGE_PAD, 1.65, { w: 8.2, h: 0.7, size: 12 });

  // two columns: left "Your five asks" / right "Reference sites"
  subhead(s, "Your five asks", PAGE_PAD, 2.55, { color: C.p1, size: 12 });
  numlist(s, [
    "A list of stone distributors and material partners (Cambria, Daltile, GFO, etc.) to signal access and credibility",
    "A gallery and portfolio of completed projects with photographs",
    "A list of clients and companies Compass has partnered with",
    "Reviews",
    "A proper contact form",
  ], PAGE_PAD, 2.85, { w: 4.6, h: 2.0, size: 10.5, paraSpaceAfter: 5 });

  subhead(s, "The reference sites you cited", PAGE_PAD + 5.0, 2.55, { color: C.p1, size: 12 });
  // card 1
  rect(s, PAGE_PAD + 5.0, 2.85, 4.45, 0.95, C.white, C.line);
  s.addText("Custom Fabricators Inc.", {
    x: PAGE_PAD + 5.12, y: 2.9, w: 4.2, h: 0.3,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.ink, margin: 0,
  });
  s.addText("Cleveland, OH · Lab equipment, millwork, casework. Est. 1956.", {
    x: PAGE_PAD + 5.12, y: 3.2, w: 4.2, h: 0.55,
    fontFace: BODY_FONT, fontSize: 9.5, color: C.muted, margin: 0,
  });
  // card 2
  rect(s, PAGE_PAD + 5.0, 3.92, 4.45, 0.95, C.white, C.line);
  s.addText("Rocksolid Surfaces", {
    x: PAGE_PAD + 5.12, y: 3.97, w: 4.2, h: 0.3,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.ink, margin: 0,
  });
  s.addText("Cleveland, OH · First NSI-accredited stone fabricator in OH. Est. 1979.", {
    x: PAGE_PAD + 5.12, y: 4.27, w: 4.2, h: 0.55,
    fontFace: BODY_FONT, fontSize: 9.5, color: C.muted, margin: 0,
  });

  // pull quote
  rect(s, PAGE_PAD, 4.95, 9.0, 0.0, C.brass);
  s.addText([
    { text: "“Not a whole lot of effort was put into the current Compass website. I think it was more than anything just to have a decent looking website out of the gate.”",
      options: { italic: true, color: C.ink2, breakLine: true } },
    { text: "— Risto Reinikainen",
      options: { color: C.brass, bold: true, fontSize: 9 } },
  ], {
    x: PAGE_PAD, y: 4.85, w: 9, h: 0.6,
    fontFace: BODY_FONT, fontSize: 10.5, margin: 0,
  });
  pageNum(s, 2, 26);
}

/* ---------- SLIDE 3 — Where Compass stands today ---------- */
function slide3() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "Where Compass stands today.", PAGE_PAD, 0.82, { size: 30 });
  body(s,
    "An honest snapshot. Before we recommend a path forward, here is what the current digital presence is and is not doing.",
    PAGE_PAD, 1.65, { w: 9, h: 0.5, size: 11 });

  // two columns
  const colW = 4.45, colH = 2.85, colY = 2.25;
  // LEFT column
  rect(s, PAGE_PAD, colY, colW, colH, C.white, C.line);
  rect(s, PAGE_PAD, colY, 0.08, colH, C.muted);
  s.addText("WHAT THE CURRENT SITE SHOWS", {
    x: PAGE_PAD + 0.25, y: colY + 0.15, w: colW - 0.35, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 3, color: C.muted, margin: 0,
  });
  bullets(s, [
    "4 total pages (Home, About, Gallery, Contact)",
    "Squarespace build, last updated August 2023",
    "Unlabeled gallery of 15 photos",
    "Empty Shopify-style cart with no products",
    "No service-area pages",
    "No project portfolio or attribution",
    "No client list, partner list, certifications or reviews",
    "Generic contact form, no qualification",
    "CT-only brand voice; Ohio is a single address line",
  ], PAGE_PAD + 0.25, colY + 0.5, { w: colW - 0.35, h: colH - 0.6, size: 9.5, paraSpaceAfter: 2 });

  // RIGHT column
  rect(s, PAGE_PAD + colW + 0.2, colY, colW, colH, C.white, C.line);
  rect(s, PAGE_PAD + colW + 0.2, colY, 0.08, colH, C.brass);
  s.addText("WHAT COMPASS ACTUALLY IS", {
    x: PAGE_PAD + colW + 0.45, y: colY + 0.15, w: colW - 0.35, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 3, color: C.brass, margin: 0,
  });
  bullets(s, [
    "Two-state operation: CT showroom + factory, OH satellite",
    "Listed in The Blue Book of Building & Construction since 2023",
    "Categorized under MasterFormat codes (Stone Countertops, Lab Countertops, Quartz, Solid Surfacing)",
    "Self-categorized for Hospital / Nursing Home / Commercial",
    "Operating as a dual-audience fabricator — residential + commercial",
  ], PAGE_PAD + colW + 0.45, colY + 0.5, { w: colW - 0.35, h: colH - 0.6, size: 9.5, paraSpaceAfter: 3 });

  // bottom callout
  rect(s, PAGE_PAD, 5.18, 9.0, 0.32, C.p1);
  s.addText("The gap between these two columns is the work.", {
    x: PAGE_PAD, y: 5.18, w: 9, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
  });
  pageNum(s, 3, 26);
}

/* ---------- SLIDE 4 — SWOT ---------- */
function slide4() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "SWOT — verified.", PAGE_PAD, 0.82, { size: 30 });

  const qW = 4.45, qH = 1.95, gap = 0.15;
  const qX1 = PAGE_PAD, qX2 = PAGE_PAD + qW + gap;
  const qY1 = 1.85, qY2 = 1.85 + qH + gap;

  function quadrant(x, y, label, items, color) {
    rect(s, x, y, qW, qH, C.white, C.line);
    rect(s, x, y, qW, 0.04, color);
    s.addText(label.toUpperCase(), {
      x: x + 0.22, y: y + 0.13, w: qW - 0.4, h: 0.25,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, charSpacing: 4, color, margin: 0,
    });
    bullets(s, items, x + 0.22, y + 0.45, { w: qW - 0.4, h: qH - 0.5, size: 8.7, paraSpaceAfter: 1 });
  }

  quadrant(qX1, qY1, "Strengths", [
    "Dual-state operation (CT + OH)",
    "Listed in The Blue Book since 2023",
    "Self-categorized under healthcare, lab, commercial CSI codes",
    "In-house Wolcott CT factory — owns fabrication capacity",
    "Defensible \"Handcrafted from CT\" brand story",
    "Trade-recognized brand in CT market",
  ], C.p3);

  quadrant(qX2, qY1, "Weaknesses", [
    "Website severely under-represents the business",
    "No commercial credibility signals public-facing",
    "Ohio location is functionally invisible online",
    "Generic contact intake — every lead treated the same",
    "No SEO infrastructure for OH trade area",
    "Residential-craft voice only; doesn't speak to commercial buyers",
  ], C.p2);

  quadrant(qX1, qY2, "Opportunities", [
    "Surface Blue Book commercial credential publicly",
    "Capture homeowner search across Columbus–Dayton–Springfield",
    "Pursue NSI, AWI, MIA, Artisan Group credentials",
    "Build commercial-audience pathway (builders, architects, GCs)",
    "Use CT heritage as differentiator, not constraint",
  ], C.p1);

  quadrant(qX2, qY2, "Threats", [
    "OH competitors 2–3 years ahead on digital infrastructure",
    "Distinctive M&G dominates Columbus residential search",
    "Commercial GCs source via Blue Book + referral — weak site hurts both",
    "Current site signals \"smaller / less serious\" to commercial buyers",
  ], C.brass);

  pageNum(s, 4, 26);
}

/* ---------- SLIDE 5 — Competitive landscape ---------- */
function slide5() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "Two competitive lanes — both relevant.", PAGE_PAD, 0.82, { size: 26 });
  body(s,
    "Compass competes in two lanes today, and the website needs to defend both. We've benchmarked the strongest players in each.",
    PAGE_PAD, 1.55, { w: 9, h: 0.4, size: 10.5 });

  // Row 1 — Residential
  rect(s, PAGE_PAD, 2.1, 9.0, 0.32, C.p2);
  s.addText("RESIDENTIAL LANE — the homeowner-shopping corridor", {
    x: PAGE_PAD + 0.2, y: 2.1, w: 8.6, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 10, bold: true, charSpacing: 3, color: C.white, valign: "middle", margin: 0,
  });
  const residential = [
    ["Distinctive Marble & Granite", "Plain City, OH · ~45 mi", "15,000 sq ft showroom, 1,000+ slabs, \"CBUS #1 Countertop Co.\" 2019–2024. Visualizers, strong trade channel."],
    ["Granite Empire of Dayton", "Dayton, OH · ~50 mi", "~25 city-level service-area pages (Springfield, Troy, Sidney, Vandalia). Packaged offers, slab product pages."],
    ["Creative Countertops", "Englewood + Troy, OH · ~50 mi", "Named slab gallery (~60 slabs), Cambria-certified, two showrooms, active social."],
  ];
  let ry = 2.5;
  residential.forEach((row) => {
    rect(s, PAGE_PAD, ry, 9, 0.42, C.white, C.line);
    s.addText(row[0], { x: PAGE_PAD + 0.2, y: ry + 0.04, w: 2.4, h: 0.35,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.ink, valign: "middle", margin: 0 });
    s.addText(row[1], { x: PAGE_PAD + 2.7, y: ry + 0.04, w: 1.9, h: 0.35,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.muted, valign: "middle", margin: 0 });
    s.addText(row[2], { x: PAGE_PAD + 4.7, y: ry + 0.04, w: 4.2, h: 0.35,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.ink2, valign: "middle", margin: 0 });
    ry += 0.44;
  });

  // Row 2 — Commercial
  rect(s, PAGE_PAD, ry + 0.15, 9.0, 0.32, C.p1);
  s.addText("COMMERCIAL CREDIBILITY LANE — the references Risto cited", {
    x: PAGE_PAD + 0.2, y: ry + 0.15, w: 8.6, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 10, bold: true, charSpacing: 3, color: C.white, valign: "middle", margin: 0,
  });
  const commercial = [
    ["Custom Fabricators Inc.", "Cleveland, OH · Est. 1956", "Lab equipment + millwork + casework. Akron Canton Airport, T. Marzetti, TCF Bank, UH Rainbow. Formal IA."],
    ["Rocksolid Surfaces", "Cleveland, OH · Est. 1979", "First NSI-accredited fabricator in OH. Artisan Group member. Cleveland Clinic, Browns, PlayhouseSquare. House quartz line."],
  ];
  ry += 0.55;
  commercial.forEach((row) => {
    rect(s, PAGE_PAD, ry, 9, 0.42, C.white, C.line);
    s.addText(row[0], { x: PAGE_PAD + 0.2, y: ry + 0.04, w: 2.4, h: 0.35,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.ink, valign: "middle", margin: 0 });
    s.addText(row[1], { x: PAGE_PAD + 2.7, y: ry + 0.04, w: 1.9, h: 0.35,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.muted, valign: "middle", margin: 0 });
    s.addText(row[2], { x: PAGE_PAD + 4.7, y: ry + 0.04, w: 4.2, h: 0.35,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.ink2, valign: "middle", margin: 0 });
    ry += 0.44;
  });

  pageNum(s, 5, 26);
}

/* ---------- SLIDE 6 — Reference teardown ---------- */
function slide6() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "Why these two sites feel \"legit.\"", PAGE_PAD, 0.82, { size: 26 });
  body(s,
    "You pointed at customfabricators.net and rocksolid-surfaces.com as the credibility benchmark. We looked at exactly what's making them feel that way. It's not the design — it's the substance signals.",
    PAGE_PAD, 1.55, { w: 9, h: 0.55, size: 10.5 });

  const items = [
    ["Year founded, prominently displayed.", "\"Since 1956\" / \"Since 1979\" — establishes longevity in three seconds."],
    ["Named accreditations.", "NSI, AWI Premium Grade, SEFA, Artisan Group. Third-party validators."],
    ["Marquee client names.", "Cleveland Clinic, Cleveland Browns, UH Rainbow, the VA — instantly recognized."],
    ["Specific operational numbers.", "\"20,000 sq ft woodwork facility.\" \"60+ years of experience.\""],
    ["Formal corporate IA.", "About / Our Team / Business Relationships / Resources / News."],
    ["Named industry verticals.", "Healthcare, Hospitality, Education, Government, Industrial."],
    ["Trade-press coverage.", "Stone World Magazine, press releases. Borrowed authority."],
    ["House brands or proprietary lines.", "Rocksolid Select Quartz Collection. Signals scale and commitment."],
  ];
  const colW = 4.4;
  items.forEach((it, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = PAGE_PAD + col * (colW + 0.2);
    const y = 2.25 + row * 0.66;
    // number circle
    s.addShape(pres.shapes.OVAL, {
      x: x, y: y + 0.05, w: 0.34, h: 0.34,
      fill: { color: C.p1 }, line: { color: C.p1, width: 0 },
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: x, y: y + 0.05, w: 0.34, h: 0.34,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
    });
    // text
    s.addText([
      { text: it[0], options: { bold: true, color: C.ink, breakLine: true } },
      { text: it[1], options: { color: C.muted } },
    ], {
      x: x + 0.5, y: y, w: colW - 0.55, h: 0.6,
      fontFace: BODY_FONT, fontSize: 9.5, margin: 0,
    });
  });

  // bottom callout
  rect(s, PAGE_PAD, 5.18, 9.0, 0.32, C.p1);
  s.addText("Most of what makes these sites feel legitimate is information Compass either has or can acquire — not design.", {
    x: PAGE_PAD, y: 5.18, w: 9, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 10.5, bold: true, color: C.white, align: "center", valign: "middle", italic: true, margin: 0,
  });
  pageNum(s, 6, 26);
}

/* ---------- SLIDE 7 — The opportunity ---------- */
function slide7() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 01 · Discovery", PAGE_PAD, 0.5);
  title(s, "The opportunity.", PAGE_PAD, 0.82, { size: 30 });
  body(s, "Here is the synthesis of everything we've seen.", PAGE_PAD, 1.5, { w: 9, h: 0.4, size: 11 });

  const stmts = [
    ["01", "Compass already operates as a dual-audience fabricator — residential in CT, commercial-capable in both states, Blue Book-listed since 2023.", C.p1],
    ["02", "The current website serves neither audience. Residential buyers can't find Compass via local search. Commercial buyers don't see the credibility signals they need.", C.p2],
    ["03", "The fix is not a repositioning. The fix is a website that finally reflects who Compass already is — and gives both audiences a reason to convert.", C.p3],
  ];
  stmts.forEach((st, i) => {
    const y = 2.05 + i * 0.85;
    s.addText(st[0], {
      x: PAGE_PAD, y, w: 0.7, h: 0.7,
      fontFace: TITLE_FONT, fontSize: 30, bold: true, color: st[2], margin: 0,
    });
    s.addText(st[1], {
      x: PAGE_PAD + 0.85, y: y + 0.05, w: 8.3, h: 0.7,
      fontFace: BODY_FONT, fontSize: 13, color: C.ink2, valign: "middle", margin: 0,
    });
  });

  // bottom stats strip
  rect(s, PAGE_PAD, 4.85, 9.0, 0.55, C.white, C.line);
  s.addText("QUANTIFIED UPSIDE — ILLUSTRATIVE", {
    x: PAGE_PAD + 0.2, y: 4.9, w: 9, h: 0.2,
    fontFace: TITLE_FONT, fontSize: 8, bold: true, charSpacing: 3, color: C.brass, margin: 0,
  });
  s.addText("Local OH homeowner search volume currently going to competitors: [XX,XXX/mo]   ·   Blue Book pipeline opportunities: [requires Risto input]   ·   Current Compass capture rate of either: ≈ 0", {
    x: PAGE_PAD + 0.2, y: 5.12, w: 8.6, h: 0.3,
    fontFace: BODY_FONT, fontSize: 9, color: C.ink2, margin: 0,
  });

  pageNum(s, 7, 26);
}

/* ---------- SLIDE 8 — Objectives ---------- */
function slide8() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 02 · Strategy", PAGE_PAD, 0.5);
  title(s, "What this engagement must achieve.", PAGE_PAD, 0.82, { size: 26 });
  body(s, "Four objectives, each tied directly to what we diagnosed.", PAGE_PAD, 1.5, { w: 9, h: 0.4, size: 10.5 });

  const objs = [
    ["01", "Reflect commercial-grade legitimacy",
      "Make the website match what Compass already is on paper — Blue Book commercial subcontractor, dual-state operation, CSI-coded capabilities.",
      "Traces to Risto's five asks; credibility gap (Slide 3).", C.p1],
    ["02", "Build dual-audience lead capture",
      "Stop treating every form fill the same. Differentiate residential, builder, designer, architect and commercial buyer paths from first click.",
      "Traces to the \"proper contact form\" ask; SWOT lead-intake weakness.", C.p2],
    ["03", "Own local search across the Ohio trade area",
      "Make Compass findable for \"granite countertops + [city] OH\" and commercial-equivalent searches across the Urbana corridor.",
      "Traces to SWOT threat — competitors 2–3 years ahead on local SEO.", C.p3],
    ["04", "Create a digital sales tool Ops can use",
      "The site should help Ops close jobs faster — qualify leads, send prospects to a polished portfolio mid-call, anchor pricing against real work.",
      "Traces to Risto being Ops-led; site must earn its keep operationally.", C.brass],
  ];

  const cardW = 4.45, cardH = 1.6;
  objs.forEach((o, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = PAGE_PAD + col * (cardW + 0.15);
    const y = 1.95 + row * (cardH + 0.12);
    rect(s, x, y, cardW, cardH, C.white, C.line);
    rect(s, x, y, 0.08, cardH, o[4]);
    s.addText(o[0], {
      x: x + 0.25, y: y + 0.12, w: 0.6, h: 0.4,
      fontFace: TITLE_FONT, fontSize: 16, bold: true, color: o[4], margin: 0,
    });
    s.addText(o[1], {
      x: x + 0.85, y: y + 0.12, w: cardW - 1.0, h: 0.4,
      fontFace: TITLE_FONT, fontSize: 11.5, bold: true, color: C.ink, margin: 0, valign: "middle",
    });
    s.addText(o[2], {
      x: x + 0.25, y: y + 0.6, w: cardW - 0.45, h: 0.7,
      fontFace: BODY_FONT, fontSize: 9.5, color: C.ink2, margin: 0,
    });
    s.addText("→ " + o[3], {
      x: x + 0.25, y: y + cardH - 0.32, w: cardW - 0.45, h: 0.25,
      fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: C.muted, margin: 0,
    });
  });

  pageNum(s, 8, 26);
}

/* ---------- SLIDE 9 — THE STRATEGY ANCHOR ---------- */
function slide9() {
  const s = pres.addSlide();
  bg(s, C.dark);
  rect(s, 0, 0, W, 0.05, C.brass);
  eyebrow(s, "Section 02 · Strategy — The Anchor", PAGE_PAD, 0.4, { color: C.brass });
  s.addText("Three pillars.", {
    x: PAGE_PAD, y: 0.65, w: 9, h: 0.7,
    fontFace: TITLE_FONT, fontSize: 32, bold: true, color: C.white, margin: 0,
  });

  // Top row — 4 objectives (small chips)
  const objs = [
    ["01 · Commercial legitimacy", C.p1tint],
    ["02 · Dual-audience capture", C.p2tint],
    ["03 · Local findability", C.p3tint],
    ["04 · Ops sales tool", "E8DDC8"],
  ];
  const oW = 2.06, oGap = 0.12, oY = 1.55;
  const totalW = oW * 4 + oGap * 3;
  const oXstart = (W - totalW) / 2;
  objs.forEach((o, i) => {
    const x = oXstart + i * (oW + oGap);
    rect(s, x, oY, oW, 0.45, "FFFFFF", "FFFFFF");
    s.addText(o[0], {
      x, y: oY, w: oW, h: 0.45,
      fontFace: TITLE_FONT, fontSize: 9.2, bold: true, color: C.ink, align: "center", valign: "middle", margin: 0,
    });
  });

  // connectors from objectives to pillars
  const pillarsY = 2.55, pillarH = 2.3, pillarW = 2.7;
  const pGap = 0.18;
  const pTotalW = pillarW * 3 + pGap * 2;
  const pXstart = (W - pTotalW) / 2;

  // draw thin lines from each objective to the relevant pillar
  // objective indexes: 0,1,2,3
  // O1 → P1 ; O2 → P2 ; O3 → P3 ; O4 → P1,P2,P3 (touches all)
  function objCenterX(i) { return oXstart + i * (oW + oGap) + oW / 2; }
  function pillarCenterX(i) { return pXstart + i * (pillarW + pGap) + pillarW / 2; }
  function connector(x1, y1, x2, y2) {
    s.addShape(pres.shapes.LINE, {
      x: Math.min(x1, x2), y: Math.min(y1, y2),
      w: Math.abs(x2 - x1) || 0.001,
      h: Math.abs(y2 - y1) || 0.001,
      flipV: y2 < y1,
      flipH: x2 < x1,
      line: { color: C.brass, width: 0.6, dashType: "dash", transparency: 40 },
    });
  }
  // O1 → P1
  connector(objCenterX(0), oY + 0.45, pillarCenterX(0), pillarsY);
  // O2 → P2
  connector(objCenterX(1), oY + 0.45, pillarCenterX(1), pillarsY);
  // O3 → P3
  connector(objCenterX(2), oY + 0.45, pillarCenterX(2), pillarsY);
  // O4 → all three
  connector(objCenterX(3), oY + 0.45, pillarCenterX(0), pillarsY);
  connector(objCenterX(3), oY + 0.45, pillarCenterX(1), pillarsY);
  connector(objCenterX(3), oY + 0.45, pillarCenterX(2), pillarsY);

  // Pillars
  const pillars = [
    ["PILLAR 01", "Credibility\nInfrastructure", "Make Compass look as serious as Compass already is.", C.p1],
    ["PILLAR 02", "Lead\nEngine",                "Turn the right visitors into qualified opportunities.",  C.p2],
    ["PILLAR 03", "Findability",                  "Get the right buyers to the site in the first place.",   C.p3],
  ];
  pillars.forEach((p, i) => {
    const x = pXstart + i * (pillarW + pGap);
    rect(s, x, pillarsY, pillarW, pillarH, p[3]);
    s.addText(p[0], {
      x: x + 0.2, y: pillarsY + 0.18, w: pillarW - 0.4, h: 0.25,
      fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 4, color: "FFFFFF", margin: 0,
    });
    s.addText(p[1], {
      x: x + 0.2, y: pillarsY + 0.55, w: pillarW - 0.4, h: 1.0,
      fontFace: TITLE_FONT, fontSize: 22, bold: true, color: C.white, margin: 0,
    });
    s.addText(p[2], {
      x: x + 0.2, y: pillarsY + pillarH - 0.85, w: pillarW - 0.4, h: 0.75,
      fontFace: BODY_FONT, fontSize: 10, color: "E8E5E0", italic: true, margin: 0,
    });
  });

  // Base layer
  const baseY = pillarsY + pillarH + 0.12;
  rect(s, pXstart, baseY, pTotalW, 0.45, C.brass);
  s.addText("A website that reflects who Compass already is.", {
    x: pXstart, y: baseY, w: pTotalW, h: 0.45,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
  });

  pageNum(s, 9, 26);
}

/* ---------- helpers for pillar pages ---------- */
function pillarHead(s, num, name, sub, color) {
  bg(s, C.bg);
  rect(s, 0, 0, W, 0.06, color);
  eyebrow(s, `Pillar 0${num} · ${name}`, PAGE_PAD, 0.5, { color });
}

/* ---------- SLIDE 10 — Pillar 1 overview ---------- */
function slide10() {
  const s = pres.addSlide();
  pillarHead(s, 1, "Credibility Infrastructure", "", C.p1);
  s.addText("Pillar 01", {
    x: PAGE_PAD, y: 0.78, w: 4, h: 0.4,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.p1, charSpacing: 3, margin: 0,
  });
  title(s, "Credibility Infrastructure", PAGE_PAD, 1.1, { size: 32, color: C.p1 });
  body(s, "Make Compass look as serious as Compass already is.",
       PAGE_PAD, 1.92, { size: 14, italic: true, color: C.muted, w: 9, h: 0.4 });

  subhead(s, "Our approach", PAGE_PAD, 2.55, { color: C.ink });
  body(s,
    "We address all five of Risto's asks here, layered with the substance signals we saw on customfabricators.net and rocksolid-surfaces.com. The goal is a website where a commercial buyer's first 10 seconds answer the question: \"Is this a real operator?\"",
    PAGE_PAD, 2.85, { w: 4.4, h: 2.2, size: 10.5 });

  subhead(s, "What this pillar contains", PAGE_PAD + 5.0, 2.55, { color: C.ink });
  bullets(s, [
    "Homepage credibility strip (year founded, two-state op, Blue Book, vendor partners)",
    "Material Partners section — vendor logo wall",
    "Capabilities page (fabrication floor, equipment, install crews, certifications)",
    "Project portfolio organized by industry vertical",
    "Clients & Partners page (institutional + trade)",
    "Reviews / Testimonials section, B2B-skewed",
    "About / Our Team page (faces, roles, experience)",
    "News / Press section",
  ], PAGE_PAD + 5.0, 2.85, { w: 4.45, h: 2.6, size: 9.5, paraSpaceAfter: 2 });

  pageNum(s, 10, 26);
}

/* ---------- SLIDE 11 — Pillar 1 deliverables & approach ---------- */
function slide11() {
  const s = pres.addSlide();
  pillarHead(s, 1, "Credibility Infrastructure", "", C.p1);
  title(s, "Approach & deliverables.", PAGE_PAD, 0.85, { size: 26, color: C.p1 });

  // Methodology — four-step
  subhead(s, "Our methodology", PAGE_PAD, 1.75, { color: C.ink });
  const steps = [
    ["Discovery & audit", "Joint working session with Risto. Surface what Compass already has and what we'll pursue."],
    ["Content architecture", "Credibility-first homepage and supporting pages built around substance signals, not stock copy."],
    ["Asset creation", "Where assets are missing (e.g., project photography), we identify the gap and recommend a path."],
    ["Build & QA", "Design, develop, populate, and stress-test the credibility layer before pillars 2 or 3 go live."],
  ];
  steps.forEach((st, i) => {
    const y = 2.1 + i * 0.75;
    s.addShape(pres.shapes.OVAL, {
      x: PAGE_PAD, y, w: 0.4, h: 0.4,
      fill: { color: C.p1 }, line: { color: C.p1, width: 0 },
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: PAGE_PAD, y, w: 0.4, h: 0.4,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
    });
    s.addText([
      { text: st[0], options: { bold: true, color: C.ink, breakLine: true } },
      { text: st[1], options: { color: C.muted } },
    ], {
      x: PAGE_PAD + 0.55, y, w: 4.3, h: 0.7,
      fontFace: BODY_FONT, fontSize: 9.7, margin: 0,
    });
  });

  // Deliverables column
  rect(s, PAGE_PAD + 5.2, 1.75, 4.25, 3.35, C.p1);
  s.addText("DELIVERABLES", {
    x: PAGE_PAD + 5.4, y: 1.92, w: 3.85, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9.5, bold: true, charSpacing: 4, color: "BDB8B0", margin: 0,
  });
  bullets(s, [
    "Credibility-led homepage design + build",
    "Material Partners section with vendor logo wall",
    "Capabilities page",
    "Industry-segmented project portfolio (CMS)",
    "Clients & Partners page",
    "Testimonials / Reviews module",
    "About + Team pages",
    "News / Press section template",
  ], PAGE_PAD + 5.4, 2.25, { w: 3.85, h: 2.8, size: 10, color: C.white, paraSpaceAfter: 3 });

  pageNum(s, 11, 26);
}

/* ---------- SLIDE 12 — Pillar 1 KPIs & timeline ---------- */
function slide12() {
  const s = pres.addSlide();
  pillarHead(s, 1, "Credibility Infrastructure", "", C.p1);
  title(s, "What success looks like.", PAGE_PAD, 0.85, { size: 26, color: C.p1 });

  subhead(s, "KPIs", PAGE_PAD, 1.75, { color: C.ink });
  const kpis = [
    ["Time on site (homepage)", "+60% within 60 days of launch"],
    ["Bounce rate (homepage)",  "−25% within 60 days"],
    ["Commercial-pathway page views", "[X] views/month by Day 60"],
    ["Inbound qualification quality", "50%+ leads self-identify buyer type by Day 30"],
    ["Brand search lift (GSC)", "+30% within 90 days"],
  ];
  kpis.forEach((k, i) => {
    const y = 2.1 + i * 0.43;
    rect(s, PAGE_PAD, y, 5.1, 0.36, C.white, C.line);
    s.addText(k[0], { x: PAGE_PAD + 0.15, y, w: 3, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.5, color: C.ink2, valign: "middle", margin: 0 });
    s.addText(k[1], { x: PAGE_PAD + 3.1, y, w: 1.95, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.p1, valign: "middle", align: "right", margin: 0 });
  });

  subhead(s, "Timeline", PAGE_PAD + 5.5, 1.75, { color: C.ink });
  const tl = [
    ["Weeks 1–2", "Discovery + content architecture"],
    ["Weeks 3–5", "Design + asset gathering"],
    ["Weeks 6–8", "Build + populate + QA"],
    ["Week 9",    "Soft launch"],
  ];
  tl.forEach((t, i) => {
    const y = 2.1 + i * 0.43;
    s.addText(t[0], { x: PAGE_PAD + 5.5, y, w: 1.3, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.p1, valign: "middle", margin: 0 });
    s.addText(t[1], { x: PAGE_PAD + 6.85, y, w: 2.7, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.5, color: C.ink2, valign: "middle", margin: 0 });
  });

  // bottom footnote
  s.addText("Runs in parallel with Pillars 02 and 03 — see roadmap, Slide 22.", {
    x: PAGE_PAD, y: 5.05, w: 9, h: 0.25,
    fontFace: BODY_FONT, fontSize: 9, italic: true, color: C.muted, margin: 0,
  });

  pageNum(s, 12, 26);
}

/* ---------- SLIDE 13 — Pillar 1 VIZ (homepage structure) ---------- */
function slide13() {
  const s = pres.addSlide();
  pillarHead(s, 1, "Credibility Infrastructure — Visualization", "", C.p1);
  title(s, "How Pillar 01 works on the page.", PAGE_PAD, 0.85, { size: 24, color: C.p1 });
  body(s, "A credibility-led homepage — section by section.",
       PAGE_PAD, 1.4, { w: 9, h: 0.3, size: 10.5, italic: true, color: C.muted });

  // mock device frame on right (subtle)
  const blocks = [
    ["01", "Hero",              "Brand statement + \"Two-state stone fabrication since [year].\" Single CTA."],
    ["02", "Credibility strip",  "Year founded · Blue Book listed · CSI codes · Certifications · Locations."],
    ["03", "Material Partners",  "Logo wall of vendors (Cambria, Daltile, Cosentino, MSI, Caesarstone, Silestone, Dekton)."],
    ["04", "Capabilities",       "Stone fabrication · Solid surface · Quartz · Millwork · Lab countertops · Commercial install."],
    ["05", "Featured Projects",  "3–6 marquee installs with client attribution, industry-tagged."],
    ["06", "Industries Served",  "Residential · Multifamily · Healthcare · Hospitality · Commercial · Education."],
    ["07", "Trusted by",         "Client logo wall."],
    ["08", "Testimonials",       "B2B-skewed pull quotes."],
    ["09", "Contact",            "\"I am a…\" pathing — bridge into Pillar 02."],
  ];
  const left = 1.05, blockW = 7.9, blockH = 0.35, gap = 0.08;
  const startY = 1.9;
  blocks.forEach((b, i) => {
    const y = startY + i * (blockH + gap);
    // index pill
    rect(s, left - 0.65, y, 0.5, blockH, C.p1);
    s.addText(b[0], {
      x: left - 0.65, y, w: 0.5, h: blockH,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
    });
    // block
    rect(s, left, y, blockW, blockH, C.white, C.line);
    rect(s, left, y, 0.06, blockH, C.p1);
    s.addText(b[1], { x: left + 0.18, y, w: 2.0, h: blockH,
      fontFace: TITLE_FONT, fontSize: 10.5, bold: true, color: C.ink, valign: "middle", margin: 0 });
    s.addText(b[2], { x: left + 2.25, y, w: blockW - 2.4, h: blockH,
      fontFace: BODY_FONT, fontSize: 9, color: C.muted, valign: "middle", margin: 0 });

    // connector line between blocks
    if (i < blocks.length - 1) {
      rect(s, left + 0.5, y + blockH, 0.012, gap, C.p1);
    }
  });

  pageNum(s, 13, 26);
}

/* ---------- SLIDE 14 — Pillar 2 overview ---------- */
function slide14() {
  const s = pres.addSlide();
  pillarHead(s, 2, "Lead Engine", "", C.p2);
  s.addText("Pillar 02", {
    x: PAGE_PAD, y: 0.78, w: 4, h: 0.4,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.p2, charSpacing: 3, margin: 0,
  });
  title(s, "Lead Engine", PAGE_PAD, 1.1, { size: 32, color: C.p2 });
  body(s, "Turn the right visitors into qualified opportunities.",
       PAGE_PAD, 1.92, { size: 14, italic: true, color: C.muted, w: 9, h: 0.4 });

  subhead(s, "Our approach", PAGE_PAD, 2.55, { color: C.ink });
  body(s,
    "Today, every Compass form submission is treated the same — a homeowner asking about a vanity top, a builder with a 40-unit multifamily job, and a hospital procurement lead all funnel into one inbox. The Lead Engine fixes that by introducing audience pathing at first click and feeding Ops a queue they can act on.",
    PAGE_PAD, 2.85, { w: 4.4, h: 2.4, size: 10.5 });

  subhead(s, "What this pillar contains", PAGE_PAD + 5.0, 2.55, { color: C.ink });
  bullets(s, [
    "Buyer-type pathing on the contact form (Homeowner / Builder / Designer / Architect / Contractor / Commercial)",
    "Conditional form fields per buyer type",
    "Slab inventory gallery with \"Request This Slab\" per slab",
    "Project portfolio with industry filtering + client attribution",
    "Optional: stone-industry visualizer integration (SlabCloud or equivalent)",
    "Lead routing — commercial to Ops, residential by ZIP",
  ], PAGE_PAD + 5.0, 2.85, { w: 4.45, h: 2.8, size: 9.5, paraSpaceAfter: 3 });

  pageNum(s, 14, 26);
}

/* ---------- SLIDE 15 — Pillar 2 deliverables ---------- */
function slide15() {
  const s = pres.addSlide();
  pillarHead(s, 2, "Lead Engine", "", C.p2);
  title(s, "Approach & deliverables.", PAGE_PAD, 0.85, { size: 26, color: C.p2 });

  subhead(s, "Our methodology", PAGE_PAD, 1.75, { color: C.ink });
  const steps = [
    ["Audience mapping", "Define the buyer types Compass serves today and the qualification criteria for each."],
    ["Form architecture", "Single intake form with conditional logic. One URL, six entry experiences."],
    ["Slab inventory build", "Catalog existing inventory with names, categories, per-slab CTAs."],
    ["Portfolio architecture", "Industry-tagged + city-tagged project entries — double duty as social proof + SEO."],
    ["Backend wiring", "Lead routing to the right person on Ops with email + dashboard notifications."],
  ];
  steps.forEach((st, i) => {
    const y = 2.1 + i * 0.6;
    s.addShape(pres.shapes.OVAL, {
      x: PAGE_PAD, y, w: 0.4, h: 0.4,
      fill: { color: C.p2 }, line: { color: C.p2, width: 0 },
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: PAGE_PAD, y, w: 0.4, h: 0.4,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
    });
    s.addText([
      { text: st[0], options: { bold: true, color: C.ink, breakLine: true } },
      { text: st[1], options: { color: C.muted } },
    ], {
      x: PAGE_PAD + 0.55, y, w: 4.3, h: 0.55,
      fontFace: BODY_FONT, fontSize: 9.5, margin: 0,
    });
  });

  rect(s, PAGE_PAD + 5.2, 1.75, 4.25, 3.35, C.p2);
  s.addText("DELIVERABLES", {
    x: PAGE_PAD + 5.4, y: 1.92, w: 3.85, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9.5, bold: true, charSpacing: 4, color: "BDB8B0", margin: 0,
  });
  bullets(s, [
    "Multi-path contact form with conditional logic",
    "Named slab gallery (40–80 slabs initial population)",
    "Project portfolio CMS (industry + city tags)",
    "Lead routing logic + Ops dashboard",
    "Optional: visualizer integration",
    "Quote-request workflow per slab",
  ], PAGE_PAD + 5.4, 2.25, { w: 3.85, h: 2.8, size: 10, color: C.white, paraSpaceAfter: 4 });

  pageNum(s, 15, 26);
}

/* ---------- SLIDE 16 — Pillar 2 KPIs & timeline ---------- */
function slide16() {
  const s = pres.addSlide();
  pillarHead(s, 2, "Lead Engine", "", C.p2);
  title(s, "What success looks like.", PAGE_PAD, 0.85, { size: 26, color: C.p2 });

  subhead(s, "KPIs", PAGE_PAD, 1.75, { color: C.ink });
  const kpis = [
    ["Form submission rate", "+40% within 60 days"],
    ["Lead qualification completeness", "80%+ within 30 days of launch"],
    ["Commercial-segment leads share", "Tracked monthly; baseline Month 1"],
    ["Slab gallery → form conversion", "[X]% within 60 days"],
    ["Ops response time", "< 4 business hours"],
  ];
  kpis.forEach((k, i) => {
    const y = 2.1 + i * 0.43;
    rect(s, PAGE_PAD, y, 5.1, 0.36, C.white, C.line);
    s.addText(k[0], { x: PAGE_PAD + 0.15, y, w: 3, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.5, color: C.ink2, valign: "middle", margin: 0 });
    s.addText(k[1], { x: PAGE_PAD + 3.1, y, w: 1.95, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.p2, valign: "middle", align: "right", margin: 0 });
  });

  subhead(s, "Timeline", PAGE_PAD + 5.5, 1.75, { color: C.ink });
  const tl = [
    ["Weeks 3–5",  "Audience mapping + form architecture"],
    ["Weeks 5–8",  "Slab gallery population (overlaps P1)"],
    ["Weeks 7–10", "Portfolio CMS + lead routing"],
    ["Weeks 10–11","Integration testing"],
    ["Week 12",    "Launch (paired with Pillar 1)"],
  ];
  tl.forEach((t, i) => {
    const y = 2.1 + i * 0.43;
    s.addText(t[0], { x: PAGE_PAD + 5.5, y, w: 1.3, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.p2, valign: "middle", margin: 0 });
    s.addText(t[1], { x: PAGE_PAD + 6.85, y, w: 2.7, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.5, color: C.ink2, valign: "middle", margin: 0 });
  });

  pageNum(s, 16, 26);
}

/* ---------- SLIDE 17 — Pillar 2 VIZ (lead funnel) ---------- */
function slide17() {
  const s = pres.addSlide();
  pillarHead(s, 2, "Lead Engine — Visualization", "", C.p2);
  title(s, "How a lead flows through the new site.", PAGE_PAD, 0.85, { size: 22, color: C.p2 });

  // 6 horizontal stages with arrows between
  const stages = [
    ["01", "VISITOR LANDS", "Organic · Referral · Direct · Ad"],
    ["02", "VISITOR BROWSES", "Slabs · Portfolio · Direct contact"],
    ["03", "AUDIENCE PATHING", "Homeowner · Builder · Designer · Architect · Contractor · Commercial"],
    ["04", "QUALIFICATION", "Conditional fields per buyer type"],
    ["05", "LEAD ROUTING", "Commercial → Ops · Residential → ZIP"],
    ["06", "OPS DASHBOARD", "Lead queue with full context"],
  ];
  const stageW = 1.42, stageGap = 0.06, stageH = 1.4;
  const totalStagesW = stageW * 6 + stageGap * 5;
  const sx = (W - totalStagesW) / 2;
  const sy = 1.85;
  stages.forEach((st, i) => {
    const x = sx + i * (stageW + stageGap);
    rect(s, x, sy, stageW, stageH, C.white, C.line);
    rect(s, x, sy, stageW, 0.05, C.p2);
    s.addText(st[0], { x, y: sy + 0.12, w: stageW, h: 0.25,
      fontFace: TITLE_FONT, fontSize: 11, bold: true, color: C.p2, align: "center", margin: 0 });
    s.addText(st[1], { x: x + 0.08, y: sy + 0.45, w: stageW - 0.16, h: 0.45,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.ink, align: "center", margin: 0 });
    s.addText(st[2], { x: x + 0.08, y: sy + 0.85, w: stageW - 0.16, h: 0.5,
      fontFace: BODY_FONT, fontSize: 7.8, color: C.muted, align: "center", margin: 0 });
    // arrow to next
    if (i < stages.length - 1) {
      s.addShape(pres.shapes.RIGHT_TRIANGLE, {
        x: x + stageW + 0.005, y: sy + stageH / 2 - 0.06, w: 0.05, h: 0.12,
        fill: { color: C.p2 }, line: { color: C.p2, width: 0 }, rotate: 90,
      });
    }
  });

  // Branch callouts below
  rect(s, PAGE_PAD, sy + stageH + 0.45, 9, 0.92, C.bg2);
  s.addText("BRANCHING EXAMPLES", {
    x: PAGE_PAD + 0.2, y: sy + stageH + 0.5, w: 8.6, h: 0.2,
    fontFace: TITLE_FONT, fontSize: 8.5, bold: true, charSpacing: 3, color: C.p2, margin: 0,
  });
  s.addText([
    { text: "Homeowner: ", options: { bold: true, color: C.ink } },
    { text: "ZIP · sqft · kitchen/bath · timeline", options: { color: C.ink2 } },
  ], { x: PAGE_PAD + 0.2, y: sy + stageH + 0.72, w: 4.3, h: 0.3,
       fontFace: BODY_FONT, fontSize: 9.5, margin: 0 });
  s.addText([
    { text: "Builder: ", options: { bold: true, color: C.ink } },
    { text: "Company · project size (units/sqft) · vertical · timeline", options: { color: C.ink2 } },
  ], { x: PAGE_PAD + 4.6, y: sy + stageH + 0.72, w: 4.6, h: 0.3,
       fontFace: BODY_FONT, fontSize: 9.5, margin: 0 });

  pageNum(s, 17, 26);
}

/* ---------- SLIDE 18 — Pillar 3 overview ---------- */
function slide18() {
  const s = pres.addSlide();
  pillarHead(s, 3, "Findability", "", C.p3);
  s.addText("Pillar 03", {
    x: PAGE_PAD, y: 0.78, w: 4, h: 0.4,
    fontFace: TITLE_FONT, fontSize: 12, bold: true, color: C.p3, charSpacing: 3, margin: 0,
  });
  title(s, "Findability", PAGE_PAD, 1.1, { size: 32, color: C.p3 });
  body(s, "Get the right buyers to the site in the first place.",
       PAGE_PAD, 1.92, { size: 14, italic: true, color: C.muted, w: 9, h: 0.4 });

  subhead(s, "Our approach", PAGE_PAD, 2.55, { color: C.ink });
  body(s,
    "Today, Compass effectively does not show up in Google for the queries its buyers run — \"granite countertops Urbana,\" \"commercial stone fabricator Ohio,\" \"quartz countertops Dublin OH.\" Granite Empire, Distinctive M&G and Creative Countertops have spent 2–3 years owning the local pack. We close that gap with infrastructure, not gimmicks.",
    PAGE_PAD, 2.85, { w: 4.4, h: 2.4, size: 10.5 });

  subhead(s, "What this pillar contains", PAGE_PAD + 5.0, 2.55, { color: C.ink });
  bullets(s, [
    "Service-area landing pages for 15–20 OH cities",
    "Google Business Profile build-out (both locations)",
    "Local-pack strategy: schema, citations, NAP consistency",
    "Industry-vertical content for commercial-buyer search",
    "Blog / Resources hub for ongoing content",
    "Review-generation flow (Google + Houzz + Blue Book)",
  ], PAGE_PAD + 5.0, 2.85, { w: 4.45, h: 2.8, size: 9.5, paraSpaceAfter: 4 });

  pageNum(s, 18, 26);
}

/* ---------- SLIDE 19 — Pillar 3 deliverables ---------- */
function slide19() {
  const s = pres.addSlide();
  pillarHead(s, 3, "Findability", "", C.p3);
  title(s, "Approach & deliverables.", PAGE_PAD, 0.85, { size: 26, color: C.p3 });

  subhead(s, "Our methodology", PAGE_PAD, 1.7, { color: C.ink });
  const steps = [
    ["Keyword + competitive mapping", "Identify the exact queries Compass should own across both lanes."],
    ["Service-area architecture", "Repeatable template per city — landmarks, neighborhoods, crew, reviews."],
    ["Vertical content build", "Dedicated pages for lab countertops, multifamily, hospitality, healthcare."],
    ["Technical SEO foundations", "Schema markup, sitemap, page speed, mobile, accessibility."],
    ["GBP + reviews", "Profile build-out (both locations), structured review-request flow."],
    ["Ongoing content cadence", "Optional retainer — monthly posts maintaining ranking velocity."],
  ];
  steps.forEach((st, i) => {
    const y = 2.0 + i * 0.51;
    s.addShape(pres.shapes.OVAL, {
      x: PAGE_PAD, y, w: 0.36, h: 0.36,
      fill: { color: C.p3 }, line: { color: C.p3, width: 0 },
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: PAGE_PAD, y, w: 0.36, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 9, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
    });
    s.addText([
      { text: st[0], options: { bold: true, color: C.ink, breakLine: true } },
      { text: st[1], options: { color: C.muted } },
    ], {
      x: PAGE_PAD + 0.5, y, w: 4.3, h: 0.5,
      fontFace: BODY_FONT, fontSize: 9.3, margin: 0,
    });
  });

  rect(s, PAGE_PAD + 5.2, 1.7, 4.25, 3.4, C.p3);
  s.addText("DELIVERABLES", {
    x: PAGE_PAD + 5.4, y: 1.87, w: 3.85, h: 0.25,
    fontFace: TITLE_FONT, fontSize: 9.5, bold: true, charSpacing: 4, color: "BDB8B0", margin: 0,
  });
  bullets(s, [
    "15–20 service-area landing pages",
    "4–6 commercial vertical content pages",
    "GBP optimization (both locations)",
    "Schema markup implementation",
    "Blog / Resources hub + 6–8 launch articles",
    "Review-request automation flow",
  ], PAGE_PAD + 5.4, 2.2, { w: 3.85, h: 2.9, size: 10, color: C.white, paraSpaceAfter: 4 });

  pageNum(s, 19, 26);
}

/* ---------- SLIDE 20 — Pillar 3 KPIs & timeline ---------- */
function slide20() {
  const s = pres.addSlide();
  pillarHead(s, 3, "Findability", "", C.p3);
  title(s, "What success looks like.", PAGE_PAD, 0.85, { size: 26, color: C.p3 });

  subhead(s, "KPIs", PAGE_PAD, 1.75, { color: C.ink });
  const kpis = [
    ["Local pack appearances",  "12 of 20 priority queries by Day 90"],
    ["Organic traffic to area pages", "[X,XXX] sessions/month by Day 90"],
    ["GBP actions (calls/directions/clicks)", "+200% within 90 days"],
    ["Organic-attributed leads share", "30%+ of new leads by Day 180"],
    ["Domain authority",         "Track + grow steadily"],
  ];
  kpis.forEach((k, i) => {
    const y = 2.1 + i * 0.43;
    rect(s, PAGE_PAD, y, 5.1, 0.36, C.white, C.line);
    s.addText(k[0], { x: PAGE_PAD + 0.15, y, w: 3, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.3, color: C.ink2, valign: "middle", margin: 0 });
    s.addText(k[1], { x: PAGE_PAD + 3.1, y, w: 1.95, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.p3, valign: "middle", align: "right", margin: 0 });
  });

  subhead(s, "Timeline", PAGE_PAD + 5.5, 1.75, { color: C.ink });
  const tl = [
    ["Weeks 4–6",  "Keyword + competitive mapping"],
    ["Weeks 6–10", "Service-area pages in batches"],
    ["Weeks 8–12", "Vertical content + schema"],
    ["Weeks 10–12","GBP + reviews flow"],
    ["Month 4+",   "Content cadence + maintenance"],
  ];
  tl.forEach((t, i) => {
    const y = 2.1 + i * 0.43;
    s.addText(t[0], { x: PAGE_PAD + 5.5, y, w: 1.3, h: 0.36,
      fontFace: TITLE_FONT, fontSize: 10, bold: true, color: C.p3, valign: "middle", margin: 0 });
    s.addText(t[1], { x: PAGE_PAD + 6.85, y, w: 2.7, h: 0.36,
      fontFace: BODY_FONT, fontSize: 9.3, color: C.ink2, valign: "middle", margin: 0 });
  });

  pageNum(s, 20, 26);
}

/* ---------- SLIDE 21 — Success metrics summary ---------- */
function slide21() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 03 · Measurement", PAGE_PAD, 0.5);
  title(s, "Defining success across all three pillars.", PAGE_PAD, 0.82, { size: 24 });
  body(s, "Targets are directional; baselines confirmed during Week 1 discovery.",
       PAGE_PAD, 1.45, { w: 9, h: 0.3, size: 10, italic: true, color: C.muted });

  // Build a 6-column table with row-coded color stripe
  const headers = ["Metric", "Pillar", "Day 30", "Day 60", "Day 90", "Day 180"];
  const rows = [
    ["Time on site (homepage)",                  "01", "+20%",    "+40%",    "+60%",    "sustained", C.p1],
    ["Bounce rate (homepage)",                   "01", "−10%",    "−20%",    "−25%",    "sustained", C.p1],
    ["Commercial-pathway page views",            "01", "tracked", "[X]/mo",  "+50%",    "+100%",     C.p1],
    ["Form submission rate",                     "02", "baseline","+20%",    "+40%",    "+60%",      C.p2],
    ["Lead qualification completeness",          "02", "50%",     "70%",     "80%",     "90%",       C.p2],
    ["Local pack (20 priority queries)",         "03", "3 / 20",  "8 / 20",  "12 / 20", "18 / 20",   C.p3],
    ["GBP actions (calls + directions + clicks)","03", "tracked", "+75%",    "+200%",   "+400%",     C.p3],
    ["Organic-attributed leads (% of total)",    "03", "5%",      "15%",     "25%",     "30%+",      C.p3],
  ];

  const colX = [PAGE_PAD, 4.6, 5.4, 6.3, 7.4, 8.45];
  const colW = [4.0, 0.7, 0.85, 1.1, 1.0, 0.95];
  const headY = 1.85;
  // header row
  rect(s, PAGE_PAD, headY, 9, 0.35, C.ink);
  headers.forEach((h, i) => {
    s.addText(h, {
      x: colX[i], y: headY, w: colW[i], h: 0.35,
      fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 2, color: C.white,
      align: i === 0 ? "left" : "center", valign: "middle", margin: i === 0 ? 0.08 : 0,
    });
  });
  // body rows
  rows.forEach((r, i) => {
    const y = headY + 0.35 + i * 0.34;
    const rowColor = i % 2 === 0 ? C.white : "FBF8F2";
    rect(s, PAGE_PAD, y, 9, 0.34, rowColor, C.line);
    // pillar color stripe on left
    rect(s, PAGE_PAD, y, 0.06, 0.34, r[6]);
    // metric
    s.addText(r[0], { x: PAGE_PAD + 0.15, y, w: colW[0] - 0.2, h: 0.34,
      fontFace: BODY_FONT, fontSize: 9, color: C.ink2, valign: "middle", margin: 0 });
    // pillar badge
    s.addText(r[1], { x: colX[1], y, w: colW[1], h: 0.34,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: r[6], align: "center", valign: "middle", margin: 0 });
    for (let j = 2; j <= 5; j++) {
      s.addText(r[j], { x: colX[j], y, w: colW[j], h: 0.34,
        fontFace: BODY_FONT, fontSize: 9, color: C.ink2, align: "center", valign: "middle", margin: 0 });
    }
  });

  pageNum(s, 21, 26);
}

/* ---------- SLIDE 22 — Roadmap (Gantt) ---------- */
function slide22() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 03 · Roadmap", PAGE_PAD, 0.5);
  title(s, "The 16-week build.", PAGE_PAD, 0.82, { size: 28 });

  const chartX = PAGE_PAD + 1.6, chartY = 1.75, chartW = 7.85;
  const weeks = 16, weekW = chartW / weeks;
  // Each pillar gets a row tall enough to stack 4 phase sub-bars (no overlap)
  const rowH = 0.95;
  const subBarH = 0.18;
  const subBarGap = 0.04;

  // axis labels
  for (let w = 1; w <= weeks; w++) {
    const x = chartX + (w - 1) * weekW;
    if (w === 1 || w % 2 === 0 || w === weeks) {
      s.addText("W" + w, {
        x, y: chartY - 0.3, w: weekW, h: 0.25,
        fontFace: TITLE_FONT, fontSize: 8, bold: true, color: C.muted, align: "left", margin: 0,
      });
    }
    rect(s, x, chartY, 0.008, rowH * 3, C.line);
  }

  // sub-bar drawer — phases stack vertically within a pillar row
  function subBar(pillarIdx, subRow, fromW, toW, color, label, textColor) {
    if (!textColor) textColor = "FFFFFF";
    const rowY = chartY + 0.08 + pillarIdx * rowH;
    const y = rowY + subRow * (subBarH + subBarGap);
    const x = chartX + (fromW - 1) * weekW;
    const w = (toW - fromW + 1) * weekW - 0.04;
    rect(s, x, y, w, subBarH, color);
    if (label) {
      s.addText(label, {
        x: x + 0.06, y, w: w - 0.1, h: subBarH,
        fontFace: TITLE_FONT, fontSize: 7.2, bold: true, color: textColor,
        valign: "middle", margin: 0,
      });
    }
  }

  // row labels (left of chart)
  const pillarMeta = [
    ["Pillar 01", "Credibility Infrastructure", C.p1],
    ["Pillar 02", "Lead Engine",                C.p2],
    ["Pillar 03", "Findability",                C.p3],
  ];
  pillarMeta.forEach((m, i) => {
    const rowY = chartY + 0.08 + i * rowH;
    s.addText(m[0], {
      x: PAGE_PAD, y: rowY + 0.1, w: 1.55, h: 0.3,
      fontFace: TITLE_FONT, fontSize: 11, bold: true, color: m[2],
      valign: "middle", margin: 0,
    });
    s.addText(m[1], {
      x: PAGE_PAD, y: rowY + 0.42, w: 1.55, h: 0.3,
      fontFace: BODY_FONT, fontSize: 7.8, color: C.muted, valign: "middle", margin: 0,
    });
  });

  // Pillar 1 — 4 phases stacked (W9 Launch unlabeled — too narrow; milestone card explains)
  subBar(0, 0, 1, 2,  C.p1tint, "Discovery",       C.p1);
  subBar(0, 1, 3, 5,  C.p1,     "Design + assets");
  subBar(0, 2, 6, 8,  C.p1,     "Build + populate");
  subBar(0, 3, 9, 9,  "555555", "");

  // Pillar 2 — 4 phases stacked
  subBar(1, 0, 3, 5,  C.p2tint, "Audience mapping", C.p2);
  subBar(1, 1, 5, 8,  C.p2,     "Slab gallery");
  subBar(1, 2, 7, 10, C.p2,     "Portfolio + lead routing");
  subBar(1, 3, 11, 12,"555555", "Launch");

  // Tiny milestone diamonds at the launch weeks for visual punctuation
  const launchY1 = chartY + 0.08 + 0 * rowH + 3 * (subBarH + subBarGap) + subBarH + 0.04;
  // (intentionally omit a diamond — keep the gray slim bar at W9 as the marker)

  // Pillar 3 — 4 phases stacked
  subBar(2, 0, 4, 6,  C.p3tint, "Keyword + competitive scope", C.p3);
  subBar(2, 1, 6, 10, C.p3,     "Service-area pages");
  subBar(2, 2, 8, 12, C.p3,     "Vertical content + schema");
  subBar(2, 3, 12, 14,"555555", "Launch / monitor");

  // Milestone markers below
  const mY = chartY + rowH * 3 + 0.2;
  const milestones = [
    ["Week 09", "Pillar 01 soft launch — credibility live",  C.p1],
    ["Week 12", "Full site launch — all three pillars live", C.brass],
    ["Week 16", "First reporting checkpoint + Phase 2 plan", C.p3],
  ];
  milestones.forEach((m, i) => {
    const x = PAGE_PAD + i * 3.05;
    rect(s, x, mY, 2.9, 0.65, C.white, C.line);
    rect(s, x, mY, 0.08, 0.65, m[2]);
    s.addText(m[0], { x: x + 0.2, y: mY + 0.07, w: 2.6, h: 0.22,
      fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: m[2], charSpacing: 2, margin: 0 });
    s.addText(m[1], { x: x + 0.2, y: mY + 0.3, w: 2.6, h: 0.32,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.ink2, margin: 0 });
  });

  pageNum(s, 22, 26);
}

/* ---------- SLIDE 23 — Investment ---------- */
function slide23() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 04 · Investment", PAGE_PAD, 0.5);
  title(s, "Investment.", PAGE_PAD, 0.82, { size: 30 });
  body(s, "Structured by pillar so you can see exactly what each part of the strategy costs — and adjust scope per pillar if needed.",
       PAGE_PAD, 1.5, { w: 9, h: 0.4, size: 10.5 });

  const cards = [
    ["PILLAR 01", "Credibility Infrastructure",
      "Homepage credibility layer · Material Partners · Capabilities · Industry-segmented portfolio · Clients & Partners · Reviews · About / Team · News",
      "$ X,XXX – $ Y,YYY", "9 weeks", C.p1],
    ["PILLAR 02", "Lead Engine",
      "Multi-path contact form · Slab gallery (40–80) · Portfolio CMS · Lead routing · Optional visualizer integration",
      "$ X,XXX – $ Y,YYY", "10 weeks (overlaps P1)", C.p2],
    ["PILLAR 03", "Findability",
      "15–20 service-area pages · 4–6 vertical content pages · GBP optimization · Schema · Blog hub · 6–8 launch articles · Review flow",
      "$ X,XXX – $ Y,YYY", "10 weeks (overlaps P1+P2)", C.p3],
    ["OPTIONAL", "Ongoing Retainer",
      "Monthly content cadence · Ranking monitoring · Technical SEO · Reporting · Lead-flow optimization",
      "$ X,XXX – $ Y,YYY / month", "Month 4+, 6-month min.", C.brass],
  ];
  const cardW = 2.2, cardH = 3.05, gap = 0.12;
  cards.forEach((c, i) => {
    const x = PAGE_PAD + i * (cardW + gap);
    rect(s, x, 2.05, cardW, cardH, C.white, C.line);
    rect(s, x, 2.05, cardW, 0.08, c[5]);
    s.addText(c[0], { x: x + 0.15, y: 2.2, w: cardW - 0.3, h: 0.25,
      fontFace: TITLE_FONT, fontSize: 8.5, bold: true, charSpacing: 3, color: c[5], margin: 0 });
    s.addText(c[1], { x: x + 0.15, y: 2.42, w: cardW - 0.3, h: 0.55,
      fontFace: TITLE_FONT, fontSize: 14, bold: true, color: C.ink, margin: 0 });
    s.addText(c[2], { x: x + 0.15, y: 3.0, w: cardW - 0.3, h: 1.4,
      fontFace: BODY_FONT, fontSize: 8.3, color: C.muted, margin: 0 });
    // bottom pricing strip
    rect(s, x + 0.1, 2.05 + cardH - 0.85, cardW - 0.2, 0.012, C.line);
    s.addText(c[3], { x: x + 0.15, y: 2.05 + cardH - 0.75, w: cardW - 0.3, h: 0.35,
      fontFace: TITLE_FONT, fontSize: 11, bold: true, color: c[5], margin: 0 });
    s.addText(c[4], { x: x + 0.15, y: 2.05 + cardH - 0.35, w: cardW - 0.3, h: 0.25,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.muted, italic: true, margin: 0 });
  });

  // totals strip
  rect(s, PAGE_PAD, 5.25, 9, 0.32, C.ink);
  s.addText("Total project investment (Pillars 1–3, build phase): $ XX,XXX – $ YY,YYY    ·    Recommended retainer (Months 4–12): $ XX,XXX – $ YY,YYY", {
    x: PAGE_PAD, y: 5.25, w: 9, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle", margin: 0,
  });

  pageNum(s, 23, 26);
}

/* ---------- SLIDE 24 — What we need from Compass ---------- */
function slide24() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 04 · Engagement", PAGE_PAD, 0.5);
  title(s, "What we need from Compass.", PAGE_PAD, 0.82, { size: 26 });
  body(s, "A significant portion of the credibility this proposal builds depends on information and assets that live inside Compass today. Surfacing them is part of the engagement — but we need your team's input.",
       PAGE_PAD, 1.45, { w: 9, h: 0.6, size: 10 });

  // two-column table
  const items = [
    ["Year Compass was founded (CT + OH)",          "Homepage credibility strip; About"],
    ["Full list of stone distributors & partners",  "Material Partners section"],
    ["Existing certifications (NSI, AWI, MIA, BBB)", "Credibility signals; SEO trust"],
    ["Certifications in pursuit",                   "Roadmap planning; trust gap"],
    ["Marquee commercial / institutional projects", "Featured Projects; Industries Served"],
    ["Builder / designer / GC partner list",        "Trusted By logo wall"],
    ["Existing project photography",                "Portfolio CMS population"],
    ["Equipment inventory (CNC, waterjet, etc.)",   "Capabilities page"],
    ["Install crew size, bonded/insured status",    "Capabilities + commercial trust"],
    ["Team bios + headshots",                       "About / Our Team page"],
    ["Existing customer testimonials",              "Reviews section"],
    ["Press coverage, trade pubs, awards",          "News / Press section"],
    ["Service area definition (OH cities)",         "Service-area page list"],
    ["Current lead volume + source mix",            "KPI baseline setting"],
  ];
  // header
  rect(s, PAGE_PAD, 2.2, 9, 0.32, C.ink);
  s.addText("INFORMATION / ASSET", { x: PAGE_PAD + 0.2, y: 2.2, w: 5, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 3, color: C.white, valign: "middle", margin: 0 });
  s.addText("WHAT IT POWERS", { x: PAGE_PAD + 5.4, y: 2.2, w: 3.6, h: 0.32,
    fontFace: TITLE_FONT, fontSize: 9, bold: true, charSpacing: 3, color: C.white, valign: "middle", margin: 0 });
  const rowH = 0.165;
  items.forEach((r, i) => {
    const y = 2.55 + i * rowH;
    const rowColor = i % 2 === 0 ? C.white : "FBF8F2";
    rect(s, PAGE_PAD, y, 9, rowH, rowColor, C.line);
    s.addText(r[0], { x: PAGE_PAD + 0.2, y, w: 5.0, h: rowH,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.ink2, valign: "middle", margin: 0 });
    s.addText(r[1], { x: PAGE_PAD + 5.4, y, w: 3.4, h: rowH,
      fontFace: BODY_FONT, fontSize: 8.5, color: C.brass, valign: "middle", margin: 0, bold: true });
  });

  pageNum(s, 24, 26);
}

/* ---------- SLIDE 25 — Why Kilowott ---------- */
function slide25() {
  const s = pres.addSlide();
  bg(s, C.bg);
  eyebrow(s, "Section 05 · Why us", PAGE_PAD, 0.5);
  title(s, "Why Kilowott.", PAGE_PAD, 0.82, { size: 32 });

  subhead(s, "What we do", PAGE_PAD, 1.85, { color: C.p1 });
  body(s,
    "Kilowott builds digital products for operators — websites, lead engines, and content systems for businesses where the website needs to earn its keep. We work best when there are two audiences to serve, not one.",
    PAGE_PAD, 2.15, { w: 9, h: 0.7, size: 11 });

  subhead(s, "Why this engagement fits us", PAGE_PAD, 3.05, { color: C.p1 });
  const reasons = [
    "We've built for businesses serving multiple buyer segments — we don't force one voice when two audiences need to be served well.",
    "Our diagnostic-first approach means we won't waste your time on things that don't trace back to a stated objective.",
    "We treat operations leaders like you as the primary buyer — strategy framed in revenue and throughput, not engagement metrics.",
  ];
  reasons.forEach((r, i) => {
    const y = 3.4 + i * 0.55;
    s.addShape(pres.shapes.OVAL, {
      x: PAGE_PAD, y: y + 0.05, w: 0.3, h: 0.3,
      fill: { color: C.brass }, line: { color: C.brass, width: 0 },
    });
    s.addText("✓", { x: PAGE_PAD, y: y + 0.05, w: 0.3, h: 0.3,
      fontFace: TITLE_FONT, fontSize: 11, bold: true, color: C.white, align: "center", valign: "middle", margin: 0 });
    s.addText(r, { x: PAGE_PAD + 0.45, y, w: 8.5, h: 0.45,
      fontFace: BODY_FONT, fontSize: 10.5, color: C.ink2, valign: "middle", margin: 0 });
  });

  s.addText("[ Recent comparable work — add 2–3 case study tiles or logos before send. ]", {
    x: PAGE_PAD, y: 5.15, w: 9, h: 0.25,
    fontFace: BODY_FONT, fontSize: 9, italic: true, color: C.muted, align: "center", margin: 0,
  });

  pageNum(s, 25, 26);
}

/* ---------- SLIDE 26 — Next steps ---------- */
function slide26() {
  const s = pres.addSlide();
  bg(s, C.dark);
  rect(s, 0, 0, W, 0.05, C.brass);
  eyebrow(s, "Section 06 · Next steps", PAGE_PAD, 0.45, { color: C.brass });
  s.addText("Next steps.", {
    x: PAGE_PAD, y: 0.7, w: 9, h: 0.65,
    fontFace: TITLE_FONT, fontSize: 32, bold: true, color: C.white, margin: 0,
  });
  body(s, "If this proposal aligns with where you want Compass to go, here is what happens next.",
       PAGE_PAD, 1.4, { w: 9, h: 0.4, size: 11, color: "D6D2CB" });

  const steps = [
    ["01", "Signoff (this week)",        "Risto approves direction, scope, investment range. Final pricing within ranges via a 30-min scoping call."],
    ["02", "Kickoff (Week 1, Day 1)",     "Joint working session — discovery questionnaire, asset gathering kickoff, KPI baseline, plan."],
    ["03", "Week 1–2 deliverables",       "Content architecture, audience mapping, keyword scope. First artifacts within 14 days of signoff."],
    ["04", "Weekly cadence",              "Standing 30-min check-in. Async Friday update. No surprises."],
    ["05", "Week 09",                     "Pillar 01 soft launch — credibility layer live."],
    ["06", "Week 12",                     "Full site launch. Reporting cadence begins."],
    ["07", "Month 04+",                   "Optional retainer — content, ranking maintenance, quarterly reviews."],
  ];
  const colW = 4.3, gap = 0.2;
  steps.forEach((st, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i < 4 ? i : i - 4;
    const x = PAGE_PAD + col * (colW + gap);
    const y = 2.0 + row * 0.62;
    s.addText(st[0], {
      x, y, w: 0.5, h: 0.55,
      fontFace: TITLE_FONT, fontSize: 20, bold: true, color: C.brass, valign: "top", margin: 0,
    });
    s.addText([
      { text: st[1], options: { bold: true, color: C.white, breakLine: true } },
      { text: st[2], options: { color: "A6A19A" } },
    ], {
      x: x + 0.55, y, w: colW - 0.6, h: 0.55,
      fontFace: BODY_FONT, fontSize: 9.5, margin: 0,
    });
  });

  // closing line
  rect(s, PAGE_PAD, H - 0.85, 1.0, 0.025, C.brass);
  s.addText([
    { text: "The current website was built to ", options: { color: "D6D2CB" } },
    { text: "“have a decent looking website out of the gate.”", options: { italic: true, color: "D6D2CB", breakLine: true } },
    { text: "The next one is built to do the work.", options: { bold: true, color: C.brass } },
  ], {
    x: PAGE_PAD, y: H - 0.7, w: 9, h: 0.55,
    fontFace: TITLE_FONT, fontSize: 13, margin: 0,
  });

  pageNum(s, 26, 26);
}

/* ---------- build ---------- */
[slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9,
 slide10, slide11, slide12, slide13, slide14, slide15, slide16, slide17,
 slide18, slide19, slide20, slide21, slide22, slide23, slide24, slide25, slide26]
  .forEach(fn => fn());

pres.writeFile({ fileName: "Compass_Stoneworks_Proposal.pptx" })
  .then(name => console.log("Wrote " + name));
