import jsPDF from "jspdf";

const generateMediaKit = (founderData = null) => {
  // Use real data if available
  const founderName = founderData?.name || "Anku Goyal";
  const founderTitle = founderData?.title || "Financial Journalist & Founder, IndiaPodcasts";
  const founderBio = founderData?.bio || "Anku Goyal is a Financial Journalist who founded IndiaPodcasts in 2020...";
  const milestones = founderData?.milestones || [];
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  // ─── Helper Functions ───────────────────────────────────────
  const centerText = (text, y, size = 12, style = "normal", color = [13, 13, 13]) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", style);
    doc.setTextColor(...color);
    doc.text(text, pageWidth / 2, y, { align: "center" });
  };

  const leftText = (text, x, y, size = 11, style = "normal", color = [60, 60, 60]) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", style);
    doc.setTextColor(...color);
    doc.text(text, x, y);
  };

  const drawRect = (x, y, w, h, color) => {
    doc.setFillColor(...color);
    doc.roundedRect(x, y, w, h, 3, 3, "F");
  };

  const drawLine = (x1, y1, x2, y2, color = [42, 42, 42], width = 0.3) => {
    doc.setDrawColor(...color);
    doc.setLineWidth(width);
    doc.line(x1, y1, x2, y2);
  };

  const bullet = (text, x, y, color = [245, 197, 24]) => {
    doc.setFillColor(...color);
    doc.circle(x, y - 1.5, 1, "F");
    leftText(text, x + 4, y, 10, "normal", [80, 80, 80]);
  };

  // ─── PAGE 1 — COVER ─────────────────────────────────────────

  // Background
  drawRect(0, 0, pageWidth, pageHeight, [13, 13, 13]);

  // Top accent bar
  drawRect(0, 0, pageWidth, 4, [245, 197, 24]);

  // Logo text
  doc.setFontSize(36);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("India ", pageWidth / 2 - 18, 60, { align: "center" });
  doc.setTextColor(245, 197, 24);
  doc.text("Podcasts", pageWidth / 2 + 22, 60, { align: "center" });

  // Tagline
  centerText('"We Hear What You Want To Say"', 75, 13, "italic", [180, 180, 180]);

  // Divider
  drawRect(pageWidth / 2 - 20, 82, 40, 1, [245, 197, 24]);

  // Media Kit title
  centerText("MEDIA KIT", 96, 22, "bold", [255, 255, 255]);
  centerText("2024", 106, 14, "normal", [245, 197, 24]);

  // Description box
  drawRect(margin, 118, contentWidth, 28, [26, 26, 26]);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 180);
  const desc =
    "IndiaPodcasts is India's National Audio-Video Podcast Channel, founded by Financial Journalist Anku Goyal in 2020. We bring voices that Influence & Inspire across Health, Finance, Politics, and Art & Entertainment.";
  const descLines = doc.splitTextToSize(desc, contentWidth - 10);
  doc.text(descLines, pageWidth / 2, 128, { align: "center" });

  // Stats row
  const stats = [
    { value: "100+", label: "Episodes" },
    { value: "50K+", label: "Listeners" },
    { value: "6", label: "Platforms" },
    { value: "4+", label: "Years" },
  ];
  const statWidth = contentWidth / 4;
  stats.forEach((stat, i) => {
    const x = margin + i * statWidth + statWidth / 2;
    drawRect(margin + i * statWidth + 2, 155, statWidth - 4, 28, [26, 26, 26]);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(245, 197, 24);
    doc.text(stat.value, x, 167, { align: "center" });
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(150, 150, 150);
    doc.text(stat.label, x, 175, { align: "center" });
  });

  // Featured on
  centerText("FEATURED ON", 200, 9, "bold", [150, 150, 150]);
  drawRect(pageWidth / 2 - 40, 205, 35, 10, [255, 255, 255]);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 0);
  doc.text("moneycontrol", pageWidth / 2 - 22.5, 212, { align: "center" });

  drawRect(pageWidth / 2 + 5, 205, 25, 10, [30, 30, 30]);
  doc.setTextColor(255, 255, 255);
  doc.text("Brut.", pageWidth / 2 + 17.5, 212, { align: "center" });

  // Bottom
  centerText("contact@indiapodcasts.in  |  indiapodcasts.in", 265, 9, "normal", [120, 120, 120]);
  drawRect(0, pageHeight - 4, pageWidth, 4, [245, 197, 24]);

  // ─── PAGE 2 — FOUNDER BIO ───────────────────────────────────
  doc.addPage();

  // Header bar
  drawRect(0, 0, pageWidth, 18, [245, 197, 24]);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("IndiaPodcasts — Media Kit 2024", margin, 12);
  doc.text("Founder", pageWidth - margin, 12, { align: "right" });

  // Section title
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("About the Founder", margin, 36);
  drawRect(margin, 39, 40, 1.5, [245, 197, 24]);

  // Founder name card
  drawRect(margin, 46, contentWidth, 22, [245, 197, 24]);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Anku Goyal", margin + 6, 56);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Financial Journalist & Founder, IndiaPodcasts", margin + 6, 63);

  // Bio paragraphs
  let y = 80;
  const bioParas = [
    "Anku Goyal is a Financial Journalist who founded IndiaPodcasts in 2020 with a single vision — to give every voice a platform. With a background in financial journalism and a passion for authentic storytelling, she has built India's premier independent podcast network from the ground up.",
    "Under her leadership, IndiaPodcasts has grown to host over 100 episodes featuring India's most prominent voices across Health & Lifestyle, Finance, Politics, and Art & Entertainment. The platform has attracted over 50,000 listeners across 6 major podcast platforms.",
    "Anku's journalism background brings credibility, depth and rigour to every conversation. Her ability to ask the right questions and draw out authentic insights has made IndiaPodcasts one of India's most respected independent podcast networks.",
    "She has been featured on Moneycontrol — one of India's leading financial news platforms — and Brut. India, a leading digital media platform, both recognising her contribution to independent media in India.",
  ];

  bioParas.forEach((para) => {
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 60);
    const lines = doc.splitTextToSize(para, contentWidth);
    doc.text(lines, margin, y);
    y += lines.length * 5.5 + 5;
  });

  // Journey title
  y += 4;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Key Milestones", margin, y);
  drawRect(margin, y + 2, 30, 1.5, [245, 197, 24]);
  y += 10;

  // const milestones = [
  //   { year: "2020", text: "Founded IndiaPodcasts as a National Audio-Video Podcast Channel" },
  //   { year: "2021", text: "Crossed 50 episodes with diverse guests across all categories" },
  //   { year: "2022", text: "Featured on Moneycontrol and Brut. India" },
  //   { year: "2023", text: "Surpassed 50,000 active listeners across all platforms" },
  //   { year: "2024", text: "Expanded to 6 major podcast platforms including Spotify and Apple Podcasts" },
  // ];

  milestones.forEach((m) => {
    drawRect(margin, y - 4, 16, 7, [245, 197, 24]);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(13, 13, 13);
    doc.text(m.year, margin + 8, y + 0.5, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(60, 60, 60);
    const lines = doc.splitTextToSize(m.text, contentWidth - 22);
    doc.text(lines, margin + 22, y);
    y += lines.length * 5.5 + 4;
  });

  // Footer
  drawLine(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15, [200, 200, 200]);
  leftText("© 2024 IndiaPodcasts. All rights reserved.", margin, pageHeight - 8, 8, "normal", [150, 150, 150]);
  leftText("indiapodcasts.in", pageWidth - margin, pageHeight - 8, 8, "normal", [245, 197, 24]);
  doc.setTextColor(245, 197, 24);
  doc.textWithLink("indiapodcasts.in", pageWidth - margin - doc.getTextWidth("indiapodcasts.in"), pageHeight - 8, { url: "https://indiapodcasts.in" });

  // ─── PAGE 3 — CONTENT & PLATFORMS ───────────────────────────
  doc.addPage();

  // Header bar
  drawRect(0, 0, pageWidth, 18, [245, 197, 24]);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("IndiaPodcasts — Media Kit 2024", margin, 12);
  doc.text("Content & Platforms", pageWidth - margin, 12, { align: "right" });

  // Content Categories
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Content Categories", margin, 36);
  drawRect(margin, 39, 50, 1.5, [245, 197, 24]);

  const categories = [
    {
      name: "Health & Lifestyle",
      color: [16, 185, 129],
      desc: "Wellness, fitness, mental health, nutrition and mindful living with India's top health professionals and wellness coaches.",
    },
    {
      name: "Finance",
      color: [245, 197, 24],
      desc: "Investment strategies, economic analysis, startup ecosystems and financial literacy with economists, investors and entrepreneurs.",
    },
    {
      name: "Politics",
      color: [239, 68, 68],
      desc: "Governance, policy analysis, current affairs and democracy with journalists, politicians and policy experts.",
    },
    {
      name: "Art & Entertainment",
      color: [139, 92, 246],
      desc: "Cinema, music, theatre, literature and culture with artists, actors, directors and creative professionals.",
    },
  ];

  let cy = 48;
  categories.forEach((cat) => {
    drawRect(margin, cy, 3, 16, cat.color);
    drawRect(margin + 3, cy, contentWidth - 3, 16, [245, 248, 250]);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(13, 13, 13);
    doc.text(cat.name, margin + 8, cy + 6);
    doc.setFontSize(8.5);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    const lines = doc.splitTextToSize(cat.desc, contentWidth - 12);
    doc.text(lines, margin + 8, cy + 12);
    cy += 22;
  });

  // Platforms section
  cy += 6;
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Available Platforms", margin, cy);
  drawRect(margin, cy + 3, 45, 1.5, [245, 197, 24]);
  cy += 12;

  const platforms = [
    { name: "YouTube", color: [255, 0, 0] },
    { name: "Spotify", color: [29, 185, 84] },
    { name: "JioSaavn", color: [43, 197, 180] },
    { name: "Apple Podcasts", color: [177, 80, 226] },
    { name: "Spreaker", color: [245, 166, 35] },
    { name: "Google Podcasts", color: [66, 133, 244] },
    { name: "Castbox", color: [248, 79, 57] },
  ];

  const platformCols = 3;
  const platformWidth = contentWidth / platformCols;
  platforms.forEach((p, i) => {
    const col = i % platformCols;
    const row = Math.floor(i / platformCols);
    const px = margin + col * platformWidth;
    const py = cy + row * 12;
    doc.setFillColor(...p.color);
    doc.circle(px + 4, py - 1, 2.5, "F");
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(40, 40, 40);
    doc.text(p.name, px + 10, py);
  });

  cy += Math.ceil(platforms.length / platformCols) * 12 + 10;

  // Audience section
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Our Audience", margin, cy);
  drawRect(margin, cy + 3, 35, 1.5, [245, 197, 24]);
  cy += 12;

  const audiencePoints = [
    "50,000+ active monthly listeners across all platforms",
    "Primary audience: Urban Indians aged 22–45",
    "Strong presence across Tier 1 and Tier 2 Indian cities",
    "Highly engaged audience with above-average episode completion rates",
    "Growing international Indian diaspora listener base",
    "Cross-platform presence on audio and video formats",
  ];

  audiencePoints.forEach((point) => {
    bullet(point, margin + 2, cy);
    cy += 7;
  });

  // Footer
  drawLine(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15, [200, 200, 200]);
  leftText("© 2024 IndiaPodcasts. All rights reserved.", margin, pageHeight - 8, 8, "normal", [150, 150, 150]);
  leftText("indiapodcasts.in", pageWidth - margin, pageHeight - 8, 8, "normal", [245, 197, 24]);

  // ─── PAGE 4 — COLLABORATION & CONTACT ───────────────────────
  doc.addPage();

  // Header bar
  drawRect(0, 0, pageWidth, 18, [245, 197, 24]);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("IndiaPodcasts — Media Kit 2024", margin, 12);
  doc.text("Collaboration & Contact", pageWidth - margin, 12, { align: "right" });

  // Collaboration opportunities
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Collaboration Opportunities", margin, 36);
  drawRect(margin, 39, 65, 1.5, [245, 197, 24]);

  const opportunities = [
    {
      title: "Guest Appearance",
      desc: "Share your expertise, story or insights with our growing audience of 50,000+ listeners. We welcome guests from all backgrounds — executives, experts, artists and changemakers.",
    },
    {
      title: "Brand Sponsorship",
      desc: "Partner with IndiaPodcasts to reach an engaged, educated urban Indian audience. Sponsorship packages include episode mentions, banner placements and social media promotions.",
    },
    {
      title: "Content Collaboration",
      desc: "Co-create podcast series, special episodes or content campaigns aligned with your brand values and target audience.",
    },
    {
      title: "Media & Press",
      desc: "For press interviews, media features or journalistic enquiries about IndiaPodcasts and its founder Anku Goyal.",
    },
    {
      title: "Event & Panel Appearances",
      desc: "Invite Anku Goyal as a speaker, moderator or panelist for industry events, conferences and summits.",
    },
  ];

  let oy = 48;
  opportunities.forEach((opp, i) => {
    drawRect(margin, oy, contentWidth, 20, i % 2 === 0 ? [248, 248, 248] : [252, 252, 252]);
    drawRect(margin, oy, 3, 20, [245, 197, 24]);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(13, 13, 13);
    doc.text(`${i + 1}. ${opp.title}`, margin + 8, oy + 7);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    const lines = doc.splitTextToSize(opp.desc, contentWidth - 12);
    doc.text(lines, margin + 8, oy + 13);
    oy += 26;
  });

  // What we offer box
  oy += 4;
  drawRect(margin, oy, contentWidth, 38, [13, 13, 13]);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(245, 197, 24);
  doc.text("What We Offer Partners", margin + 6, oy + 9);

  const offers = [
    "Dedicated episode or segment featuring your brand",
    "Social media promotion across all IndiaPodcasts channels",
    "Logo placement on website and episode thumbnails",
    "Custom content creation aligned with your brand",
    "Access to our engaged 50,000+ listener community",
  ];

  offers.forEach((offer, i) => {
    const col = i < 3 ? 0 : 1;
    const row = i < 3 ? i : i - 3;
    const ox = margin + 6 + col * (contentWidth / 2);
    const oy2 = oy + 16 + row * 7;
    doc.setFillColor(245, 197, 24);
    doc.circle(ox, oy2 - 1.5, 1, "F");
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(200, 200, 200);
    doc.text(offer, ox + 4, oy2);
  });

  oy += 46;

  // Contact section
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Get In Touch", margin, oy);
  drawRect(margin, oy + 3, 30, 1.5, [245, 197, 24]);
  oy += 12;

  drawRect(margin, oy, contentWidth, 42, [245, 197, 24]);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(13, 13, 13);
  doc.text("Anku Goyal — Founder, IndiaPodcasts", margin + 6, oy + 10);

  const contactDetails = [
    "Email:     contact@indiapodcasts.in",
    "Website:  indiapodcasts.in",
    "Twitter:   @indiapodcasts",
    "Instagram: @indiapodcasts",
  ];

  contactDetails.forEach((detail, i) => {
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(30, 30, 30);
    doc.text(detail, margin + 6, oy + 20 + i * 7);
  });

  // Final footer
  oy += 52;
  centerText("Thank you for your interest in IndiaPodcasts", oy, 12, "bold", [13, 13, 13]);
  centerText(
    "We look forward to creating meaningful conversations together.",
    oy + 8,
    10,
    "normal",
    [100, 100, 100]
  );

  drawRect(0, pageHeight - 4, pageWidth, 4, [245, 197, 24]);
  leftText("© 2024 IndiaPodcasts. All rights reserved.", margin, pageHeight - 8, 8, "normal", [150, 150, 150]);
  leftText("indiapodcasts.in", pageWidth - margin, pageHeight - 8, 8, "normal", [100, 100, 100]);

  // ─── SAVE ────────────────────────────────────────────────────
  doc.save("IndiaPodcasts_MediaKit_2024.pdf");
};

export default generateMediaKit;