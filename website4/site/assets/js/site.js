const branchCards = [
  {
    slug: "chadwell-heath",
    name: "Chadwell Heath",
    churchName: "London Pentecostal Church",
    wordmark: ["London", "Pentecostal", "Church"],
    subtitle: "Mother Church",
    tag: "Mother Church",
    logo: "./assets/images/brand/normalized/lpc-logo.png",
    color: "#8F0F14",
    dark: "#4F080B",
    mid: "#6F0C10",
    accent: "#f4bd3e",
    soft: "#fff0ec",
    summary: "327 High Road, Chadwell Heath, Romford, Essex RM6 6PP",
  },
  {
    slug: "chelmsford",
    name: "Chelmsford",
    churchName: "Chelmsford Pentecostal Church",
    wordmark: ["Chelmsford", "Pentecostal", "Church"],
    subtitle: "Pentecostal Church",
    logo: "./assets/images/brand/normalized/chelmsford-logo.png",
    color: "#1f59cb",
    dark: "#09225f",
    mid: "#1743a3",
    accent: "#f0bd39",
    soft: "#eef5ff",
    summary: "A growing branch family serving Essex with worship and discipleship.",
  },
  {
    slug: "harlow",
    name: "Harlow",
    churchName: "Harlow Pentecostal Church",
    wordmark: ["Harlow", "Pentecostal", "Church"],
    subtitle: "Pentecostal Church",
    logo: "./assets/images/brand/normalized/harlow-logo.png",
    color: "#9a7c08",
    dark: "#493704",
    mid: "#7c6306",
    accent: "#f1c84a",
    soft: "#fff7df",
    summary: "A welcoming branch community focused on prayer, family, and outreach.",
  },
  {
    slug: "basildon",
    name: "Basildon",
    churchName: "Basildon Pentecostal Church",
    wordmark: ["Basildon", "Pentecostal", "Church"],
    subtitle: "Pentecostal Church",
    logo: "./assets/images/brand/normalized/basildon-logo.png",
    color: "#98133b",
    dark: "#4a071c",
    mid: "#76102e",
    accent: "#f1b34b",
    soft: "#fff0f4",
    summary: "A branch family for worship, connection, and gospel-centered growth.",
  },
  {
    slug: "south-london",
    name: "South London",
    churchName: "South London Pentecostal Church",
    wordmark: ["South London", "Pentecostal", "Church"],
    subtitle: "Pentecostal Church",
    logo: "./assets/images/brand/normalized/south-london-logo.png",
    color: "#6e1ba7",
    dark: "#30094f",
    mid: "#53117f",
    accent: "#f0bf4a",
    soft: "#f8efff",
    summary: "A vibrant South London congregation connected to the LPC family.",
  },
];

const defaultTheme = {
  logo: "./assets/images/brand/normalized/lpc-logo.png",
  primary: "#8F0F14",
  mid: "#6F0C10",
  dark: "#4F080B",
  accent: "#f4bd3e",
  soft: "#fff0ec",
};

const defaultHomeHeroConfig = {
  video: "",
  poster: "./assets/images/derived/hero-crowd-plain.jpg",
  focal: "center 42%",
  mobileFocal: "center 38%",
  scale: "1",
  mobileScale: "1",
  fit: "cover",
  mobileFit: "cover",
  label: "Regular church events",
  title: "LPC worship, baptism, prayer, and fellowship",
};

const homeHeroStorageKey = "LPC_HOME_HERO_CONFIG";
let serverHomeHeroConfig = null;
let serverHeroImagesConfig = {};
let adminSession = { authenticated: false };
let pastorThoughtConfig = null;
let siteSettingsConfig = null;

const defaultSiteSettingsConfig = {
  topbarSlogan: "Celebrating 25 Years of God's Faithfulness",
};

const defaultPastorThoughtConfig = {
  kicker: "Pastor's Thought",
  title: "A word of encouragement for this week.",
  author: "LPC Pastoral Team",
  date: "",
  body:
    "Use this space to share a short pastoral reflection, Scripture encouragement, or thought connected to the messages and worship life of the church.",
  ctaText: "Watch Sermons",
  ctaHref: "#/watch",
};

const heroImageDefaults = {
  "plan-your-visit": { video: "", desktopImage: "./assets/images/derived/plan-visit-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  ministries: { video: "", desktopImage: "./assets/images/derived/branches-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  youth: { video: "", desktopImage: "./assets/images/derived/youth-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  branches: { video: "", desktopImage: "./assets/images/derived/branches-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  about: { video: "", desktopImage: "./assets/images/derived/branches-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  pastors: { video: "", desktopImage: "./assets/images/derived/pastors-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  watch: { video: "", desktopImage: "./assets/images/derived/watch-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  contact: { video: "", desktopImage: "./assets/images/derived/contact-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  chelmsford: { video: "", desktopImage: "./assets/images/derived/branch-chelmsford-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  harlow: { video: "", desktopImage: "./assets/images/derived/branch-harlow-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  basildon: { video: "", desktopImage: "./assets/images/derived/branch-basildon-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
  "south-london": { video: "", desktopImage: "./assets/images/derived/branch-south-london-hero.jpg", mobileImage: "", desktopFocal: "center", mobileFocal: "center", desktopScale: "1", mobileScale: "1", desktopFit: "cover", mobileFit: "cover" },
};

const mediaSources = {
  home: {
    title: "LPC Mother Church Media",
    watchTitle: "Watch LPC online",
    youtubeHandle: "@LondonPentecostalChurch",
    youtubeUrl: "https://www.youtube.com/c/londonpentecostalchurch",
    socials: [
      ["Facebook", "https://www.facebook.com/lpcchurchlondon/", "News, photos & events"],
      ["Instagram", "https://www.instagram.com/londonpentecostalchurch/", "Photos from church life"],
      ["YouTube", "https://www.youtube.com/c/londonpentecostalchurch", "Live streams & sermons"],
    ],
  },
  basildon: {
    title: "Basildon Media Collection",
    watchTitle: "Watch Basildon online",
    youtubeHandle: "@BasildonPentecostalChurch",
    youtubeUrl: "https://www.youtube.com/@BasildonPentecostalChurch/streams",
    socials: [
      ["Facebook", "https://www.facebook.com/basildonpentecostalchurch/", "News, photos & events"],
      ["YouTube", "https://www.youtube.com/@BasildonPentecostalChurch/streams", "Live streams & sermons"],
    ],
  },
  chelmsford: {
    title: "Chelmsford Media Collection",
    watchTitle: "Watch CPC online",
    youtubeHandle: "@ChelmsfordPentecostalChurch",
    youtubeUrl: "https://www.youtube.com/@ChelmsfordPentecostalChurch",
    socials: [
      ["Facebook", "https://www.facebook.com/cpcchurchlpc/?locale=en_GB", "News, photos & events"],
      ["Instagram", "https://www.instagram.com/cpcchurchuk/", "Photos from church life"],
      ["YouTube", "https://www.youtube.com/@ChelmsfordPentecostalChurch", "Live streams & sermons"],
    ],
  },
  harlow: {
    title: "Harlow Media Collection",
    watchTitle: "Harlow branch media",
    socials: [["Facebook", "https://www.facebook.com/hpcchurchlpc/?locale=en_GB", "News, photos & events"]],
  },
  "south-london": {
    title: "South London Media Collection",
    watchTitle: "Watch SLPC online",
    youtubeHandle: "@SouthLondonPentecostalChurch",
    youtubeUrl: "https://www.youtube.com/@SouthLondonPentecostalChurch",
    socials: [["YouTube", "https://www.youtube.com/@SouthLondonPentecostalChurch", "Live streams & sermons"]],
  },
};

const pastors = [
  {
    name: "Pr Sam John",
    role: "President & Senior Minister",
    image: "./assets/images/team/sam-john_upscayl_4x_upscayl-standard-4x.png",
  },
  {
    name: "Pr Binoy Jose",
    role: "Associate Pastor",
    image: "./assets/images/team/binoy-jose.jpg",
  },
  {
    name: "Pr Tiju Thomas",
    role: "Associate / Youth Pastor",
    image: "./assets/images/team/tiju-thomas.jpg",
  },
  {
    name: "Pr Joseph Varghese",
    role: "Associate Pastor",
    image: "./assets/images/team/joseph-varghese.jpg",
  },
  {
    name: "Pr Joji Babu George",
    role: "Associate Pastor",
    image: "./assets/images/team/joji-babu-george.jpg",
  },
  {
    name: "Pr Eugene Skaria",
    role: "Associate Pastor",
    image: "./assets/images/team/eugene-skaria.jpg",
  },
];

const routes = {
  "/home": renderHome,
  "/": renderHome,
  "/plan-your-visit": () =>
    renderSubPage({
      pageKey: "plan-your-visit",
      label: "Plan Your Visit",
      title: "Know what to expect when you visit LPC.",
      copy:
        "Join us for prayer, worship, the Word, and church family across our branches. Whether this is your first Sunday or you are returning, we want your visit to feel clear, warm, and welcoming.",
      image: "./assets/images/derived/plan-visit-hero.jpg",
      actions: [
        ["Find a Branch", "#/branches", "btn--gold"],
        ["Watch Online", "#/watch", "btn--outline"],
      ],
      body: `
        <section class="section section--tight section--swoosh">
          <div class="container grid-two">
            <article class="cards-banner">
              <p class="section-label">What To Expect</p>
              <h2 class="cards-banner__title">A Sunday centred on worship, prayer, and the Word.</h2>
              <p class="cards-banner__copy">Our Sunday services begin at 10:30 AM. Expect passionate worship, Bible teaching, family connection, and ministry for all ages.</p>
              <ul class="feature-list" style="margin-top:20px">
                <li>Friendly welcome team and clear arrival guidance</li>
                <li>Prayer and ministry time during the service</li>
                <li>Sunday School and youth connection across branches</li>
                <li>Online sermon access if you cannot attend in person</li>
              </ul>
            </article>
            <div class="content-stack">
              ${card("Service Times", "Sunday Worship - 10:30 AM<br>Wednesday Prayer - 7:30 PM<br>Youth Service - Friday 7:00 PM")}
              ${card("Need directions?", "Use the branch directory to choose the nearest LPC location and plan your route before Sunday.")}
              ${card("First time at LPC", "If it helps, come a few minutes early. Our team can help with seating, children, and any questions about the service.")}
            </div>
          </div>
        </section>
        ${renderBranchesSection(true)}
      `,
    }),
  "/ministries": () =>
    renderSubPage({
      pageKey: "ministries",
      label: "Ministries",
      title: "Helping every generation grow in faith.",
      copy:
        "LPC is built around worship, discipleship, community life, youth development, and service. Our ministries are designed to help people belong, grow, and serve with confidence.",
      image: "./assets/images/derived/branches-hero.jpg",
      actions: [["Explore Youth", "#/youth", "btn--gold"]],
      body: `
        <section class="section section--tight section--swoosh">
          <div class="container">
            <div class="cards-grid">
              ${infoCard("Worship", "Spirit-filled worship that draws people into the presence of God.", "music")}
              ${infoCard("Sunday School", "Biblical foundation for children and young families across our branches.", "book")}
              ${infoCard("Youth Ministry", "A Christ-centred ministry shaping the next generation.", "users")}
              ${infoCard("Media Ministry", "Using technology and communication to spread the gospel.", "play")}
            </div>
          </div>
        </section>
      `,
    }),
  "/youth": () =>
    renderSubPage({
      pageKey: "youth",
      label: "LPC Youth",
      title: "A generation built in faith, truth, and purpose.",
      copy:
        "LPC Youth creates space for teenagers and young adults to worship, learn Scripture, form friendships, and grow into bold disciples of Christ.",
      image: "./assets/images/derived/youth-hero.jpg",
      actions: [
        ["Join This Friday", "#/contact", "btn--gold"],
        ["Watch Sermons", "#/watch", "btn--outline"],
      ],
      body: `
        <section class="section section--tight section--swoosh">
          <div class="container grid-two">
            <div class="content-stack">
              ${card("Youth Service", "Friday - 7:00 PM<br>Worship, teaching, and prayer for young people")}
              ${card("Discipleship Focus", "Bible study, mentoring, fellowship, and leadership development")}
            </div>
            <article class="cards-banner">
              <p class="section-label">What Happens</p>
              <h2 class="cards-banner__title">A ministry designed for real faith and real community.</h2>
              <p class="cards-banner__copy">Young people need more than events. They need belonging, truth, and leaders who will walk with them. LPC Youth is built to do exactly that.</p>
              <ul class="feature-list" style="margin-top:20px">
                <li>Friday youth gatherings</li>
                <li>Worship and prayer culture</li>
                <li>Scripture-driven teaching</li>
                <li>Branch-wide connection and friendship</li>
              </ul>
            </article>
          </div>
        </section>
      `,
    }),
  "/branches": () =>
    renderSubPage({
      pageKey: "branches",
      label: "Branches",
      title: "A church family across London and Essex.",
      copy:
        "Every LPC branch shares the same worship heartbeat, biblical teaching, and family culture while serving its local community faithfully.",
      image: "./assets/images/derived/branches-hero.jpg",
      actions: [["Plan Your Visit", "#/plan-your-visit", "btn--gold"]],
      body: renderBranchesSection(true),
    }),
  "/about": () =>
    renderSubPage({
      pageKey: "about",
      label: "About Us",
      title: "Welcome to London Pentecostal Church.",
      copy:
        "Building a spiritual house for spiritual sacrifices across London and Essex.",
      image: "./assets/images/derived/branches-hero.jpg",
      actions: [["Meet Our Team", "#/pastors", "btn--gold"]],
      body: `
        <section class="section section--tight section--about">
          <div class="container about-layout">
            <div class="about-copy">
              <p class="section-label">About Us</p>
              <h2 class="section-title">Welcome to London Pentecostal Church</h2>
              <p>Thank you for taking time to find out more about who we are. As a church we are all about knowing Jesus Christ and making Him known. Our desire is to spread the Word of God, so that we can transform our city, this nation and even the world.</p>
              <p>We are a community of people who are from all walks of life and who are at different stages in their relationships with God. LPC is a blend of new believers and established Christians. Most importantly we are a people hungry for more of God in our lives.</p>
              <p>If you are looking for a place to connect with God and to connect with His people, this is the place for you. We are looking forward to meeting you.</p>
              <p><strong>With love and thanks,<br>Pr Sam John<br>Pastor and Founder</strong></p>
            </div>
          </div>
        </section>
        <section class="section section--tight">
          <div class="container vision-grid">
            <article class="vision-card vision-card--teal">
              <h3>Our Vision</h3>
              <p>Building a spiritual house for spiritual sacrifices.</p>
              <a href="#/pastors">Meet Our Team</a>
            </article>
            <article class="vision-card vision-card--gold">
              <h3>Our Mission</h3>
              <p>We are a community of people from all walks of life, growing together in relationship with God, welcoming new believers and established Christians, and seeking more of God in our lives.</p>
              <a href="#/contact">Contact Us</a>
            </article>
          </div>
        </section>
      `,
    }),
  "/pastors": () =>
    renderSubPage({
      pageKey: "pastors",
      label: "Meet Our Team",
      title: "Pastors and ministers serving LPC.",
      copy:
        "Meet the pastors and ministers serving the LPC family across every branch.",
      image: "./assets/images/derived/pastors-hero.jpg",
      actions: [
        ["About LPC", "#/about", "btn--gold"],
        ["Contact Us", "#/contact", "btn--outline"],
      ],
      body: `
        <section class="section section--tight section--team">
          <div class="container">
            <div class="section-heading">
              <p class="section-label">Our Leadership Team</p>
              <h2 class="section-title">Meet Our Team</h2>
            </div>
            <div class="team-grid">
            ${pastors
              .map(
                (pastor) => `
                  <article class="team-card">
                    <img src="${pastor.image}" alt="${pastor.name}">
                    <div>
                      <h3>${pastor.name}</h3>
                      <p>${pastor.role}</p>
                    </div>
                  </article>
                `,
              )
              .join("")}
            </div>
          </div>
        </section>
      `,
    }),
  "/watch": () =>
    renderSubPage({
      pageKey: "watch",
      label: getPastorThoughtConfig().kicker,
      title: getPastorThoughtConfig().title,
      copy: renderPastorThoughtCopy(),
      image: "./assets/images/derived/watch-hero.jpg",
      actions: [
        [getPastorThoughtConfig().ctaText, getPastorThoughtConfig().ctaHref, "btn--gold"],
        ["Plan Your Visit", "#/plan-your-visit", "btn--outline"],
      ],
      body: renderWatchHub(),
    }),
  "/admin": renderAdminPanel,
  "/admin/home-hero": renderAdminPanel,
  "/lpcadmin": renderAdminPanel,
  "/contact": () =>
    renderSubPage({
      pageKey: "contact",
      label: "Contact",
      title: "Reach out to the LPC family.",
      copy:
        "Whether you have a question, prayer request, or you're planning your first visit, we'd be glad to hear from you.",
      image: "./assets/images/derived/contact-hero.jpg",
      body: `
        <section class="section section--tight">
          <div class="container grid-two">
            <div class="content-stack">
              ${card("Phone", "020 8690 0701")}
              ${card("Email", "info@lpc.org.uk")}
              ${card("Main Address", "327 High Road, Chadwell Heath, Romford, Essex RM6 6PP")}
            </div>
            <article class="contact-card">
              <h3>Send a message</h3>
              <form class="contact-form">
                <label>Name<input type="text" placeholder="Your name"></label>
                <label>Email<input type="email" placeholder="Your email"></label>
                <label>Message<textarea placeholder="How can we help?"></textarea></label>
                <button class="btn btn--gold" type="button">Send Message</button>
              </form>
            </article>
          </div>
        </section>
      `,
    }),
  "/branches/chadwell-heath": renderHome,
  "/branches/chelmsford": () => renderBranchPage(branchCards[1], "./assets/images/derived/branch-chelmsford-hero.jpg"),
  "/branches/harlow": () => renderBranchPage(branchCards[2], "./assets/images/derived/branch-harlow-hero.jpg"),
  "/branches/basildon": () => renderBranchPage(branchCards[3], "./assets/images/derived/branch-basildon-hero.jpg"),
  "/branches/south-london": () => renderBranchPage(branchCards[4], "./assets/images/derived/branch-south-london-hero.jpg"),
};

function renderHome() {
  return `
    <article class="page">
      <section class="hero">
        <div class="container hero__inner">
          <div class="hero__content">
            <p class="eyebrow">Welcome to LPC</p>
            <h1 class="hero__title">A Place to Belong.<br><span class="accent">A Faith That Comes Alive.</span></h1>
            <p class="hero__quote">"Building a spiritual house for spiritual sacrifices"</p>
            <p class="hero__copy">A vibrant, multicultural church family gathering across London and Essex for worship, prayer, discipleship, and community.</p>
            <div class="hero__actions">
              <a class="btn btn--gold" href="#/plan-your-visit">Plan Your Visit</a>
              <a class="btn btn--outline" href="#/youth">Explore Youth</a>
            </div>
          </div>
          ${renderHomeHeroMedia()}
        </div>
        <div class="hero__curve"></div>
      </section>

      <section class="quick-strip">
        <div class="container">
          <div class="quick-strip__grid">
            ${quickItem("calendar", "This Sunday", "Worship at 10:30AM<br>All Branches")}
            ${quickItem("marker", "5 Branches", "Across London & Essex<br>A place near you")}
            ${quickItem("users", "LPC Youth", "Built for this generation<br>Christ-centred. Purpose-driven.")}
            ${quickItem("play", "Watch Online", "Sermons, worship & more<br>Anywhere, anytime")}
          </div>
        </div>
      </section>

      ${renderBranchesSection()}

      ${renderMediaSection(mediaSources.home)}
      ${renderSocialSection(mediaSources.home, "LPC")}

      <section class="section section--tight section--leadership">
        <div class="container">
          <div class="team-ribbon">
            <div class="team-ribbon__intro">
              <h3>Pastors & Ministers</h3>
              <p>Leadership serving the LPC family across every branch.</p>
            </div>
            <div class="team-ribbon__people">
              ${pastors
                .map(
                  ({ name, role }) => `
                    <div class="team-person">
                      <strong>${name}</strong>
                      <span>${role}</span>
                    </div>
                  `,
                )
                .join("")}
            </div>
            <a class="btn btn--outline" href="#/pastors">Meet the Team</a>
          </div>

          <div class="welcome-banner">
            <div class="welcome-banner__copy">
              <h3>We'd love to welcome you!</h3>
              <p>Wherever you are on your journey, there's a place for you at LPC. Visit a branch, meet the family, and grow in faith with us.</p>
            </div>
            <div class="welcome-banner__actions">
              <a class="btn btn--gold" href="#/branches">Find Your Nearest Branch</a>
              <a class="btn btn--light" href="#/plan-your-visit">Plan Your Visit</a>
            </div>
            <div class="welcome-banner__media">
              <img src="./assets/images/derived/welcome-crowd.jpg" alt="Church fellowship">
            </div>
          </div>
        </div>
      </section>

      ${renderFooter()}
    </article>
  `;
}

function renderHomeHeroMedia() {
  const config = getHomeHeroConfig();
  const video = config.video?.trim();
  const poster = config.poster || defaultHomeHeroConfig.poster;
  const focal = config.focal || defaultHomeHeroConfig.focal;
  const mobileFocal = config.mobileFocal || focal;
  const scale = config.scale || defaultHomeHeroConfig.scale;
  const mobileScale = config.mobileScale || scale;
  const fit = config.fit || defaultHomeHeroConfig.fit;
  const mobileFit = config.mobileFit || fit;
  const label = config.label || defaultHomeHeroConfig.label;
  const title = config.title || defaultHomeHeroConfig.title;

  return `
    <div class="hero__media hero__media--video" style="--hero-focal:${escapeAttribute(focal)}; --hero-mobile-focal:${escapeAttribute(mobileFocal)}; --hero-scale:${escapeAttribute(scale)}; --hero-mobile-scale:${escapeAttribute(mobileScale)}; --hero-fit:${escapeAttribute(fit)}; --hero-mobile-fit:${escapeAttribute(mobileFit)};">
      <div class="hero__video-frame">
        ${
          video
            ? `<video class="hero__video" autoplay muted loop playsinline preload="metadata" poster="${escapeAttribute(poster)}" aria-label="${escapeAttribute(title)}">
                <source src="${escapeAttribute(video)}" type="${videoType(video)}">
              </video>`
            : `<img class="hero__video-poster" src="${escapeAttribute(poster)}" alt="${escapeAttribute(title)}">`
        }
        <div class="hero__video-tag">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(title)}</strong>
        </div>
      </div>
    </div>
  `;
}

function getHomeHeroConfig() {
  const configured = window.LPC_HOME_HERO_CONFIG || serverHomeHeroConfig || localStorage.getItem(homeHeroStorageKey);
  if (!configured) return { ...defaultHomeHeroConfig };

  try {
    const parsed = typeof configured === "string" ? JSON.parse(configured) : configured;
    return { ...defaultHomeHeroConfig, ...parsed };
  } catch {
    return { ...defaultHomeHeroConfig };
  }
}

function getHeroImageConfig(key, fallbackImage) {
  const defaults = heroImageDefaults[key] || {
    desktopImage: fallbackImage,
    mobileImage: "",
    desktopFocal: "center",
    mobileFocal: "center",
    desktopScale: "1",
    mobileScale: "1",
    desktopFit: "cover",
    mobileFit: "cover",
  };
  const configured = serverHeroImagesConfig[key] || {};
  return {
    video: configured.video || defaults.video || "",
    desktopImage: configured.desktopImage || defaults.desktopImage || fallbackImage,
    mobileImage: configured.mobileImage || defaults.mobileImage || "",
    desktopFocal: configured.desktopFocal || defaults.desktopFocal || "center",
    mobileFocal: configured.mobileFocal || defaults.mobileFocal || configured.desktopFocal || "center",
    desktopScale: configured.desktopScale || defaults.desktopScale || "1",
    mobileScale: configured.mobileScale || defaults.mobileScale || configured.desktopScale || "1",
    desktopFit: configured.desktopFit || defaults.desktopFit || "cover",
    mobileFit: configured.mobileFit || defaults.mobileFit || configured.desktopFit || "cover",
  };
}

function getPastorThoughtConfig() {
  return { ...defaultPastorThoughtConfig, ...(pastorThoughtConfig || {}) };
}

function getSiteSettingsConfig() {
  return { ...defaultSiteSettingsConfig, ...(siteSettingsConfig || {}) };
}

function renderPastorThoughtCopy() {
  const thought = getPastorThoughtConfig();
  const meta = [thought.author, thought.date].filter(Boolean).join(" - ");
  return `
    <span class="pastor-thought__body">${escapeHtml(thought.body)}</span>
    ${meta ? `<span class="pastor-thought__meta">${escapeHtml(meta)}</span>` : ""}
  `;
}

function videoType(url) {
  const cleanUrl = url.split("?")[0].toLowerCase();
  if (cleanUrl.endsWith(".webm")) return "video/webm";
  if (cleanUrl.endsWith(".mov")) return "video/quicktime";
  return "video/mp4";
}

function renderAssetPickerInput({ name, value = "", placeholder = "", type = "image" }) {
  const label = type === "video" ? "Browse videos" : "Browse images";
  return `
    <div class="admin-asset-field">
      <input name="${escapeAttribute(name)}" type="text" value="${escapeAttribute(value)}" placeholder="${escapeAttribute(placeholder)}">
      <button class="btn btn--outline admin-asset-field__button" type="button" data-asset-picker="${escapeAttribute(type)}">${label}</button>
    </div>
  `;
}

function focusNumberToPosition(value) {
  const number = Math.min(9, Math.max(1, Number(value) || 5));
  return `center ${Math.round(((number - 1) / 8) * 100)}%`;
}

function focusPositionToNumber(value) {
  const text = String(value || "").toLowerCase().trim();
  if (!text || text === "center") return 5;
  if (text.includes("top")) return 1;
  if (text.includes("bottom")) return 9;
  const percentMatch = text.match(/(\d+(?:\.\d+)?)%/);
  if (!percentMatch) return 5;
  const percent = Math.min(100, Math.max(0, Number(percentMatch[1]) || 50));
  return Math.min(9, Math.max(1, Math.round(percent / 12.5) + 1));
}

function renderFocusSelector(name, value) {
  const selected = focusPositionToNumber(value);
  return `
    <div class="admin-focus-scale" role="radiogroup" aria-label="${escapeAttribute(name)} focus">
      ${Array.from({ length: 9 }, (_, index) => {
        const number = index + 1;
        return `
          <label class="admin-focus-scale__option">
            <input name="${escapeAttribute(name)}" type="radio" value="${number}" ${number === selected ? "checked" : ""}>
            <span>${number}</span>
          </label>
        `;
      }).join("")}
    </div>
    <span>Use 1 when the important part is near the top, 5 for centre framing, and 9 when the important part is near the bottom.</span>
  `;
}

function scaleNumberToValue(value) {
  const number = Math.min(9, Math.max(1, Number(value) || 5));
  return String(Number((0.8 + ((number - 1) / 8) * 0.45).toFixed(3)));
}

function scaleValueToNumber(value) {
  const scale = Math.min(1.25, Math.max(0.8, Number(value) || 1));
  return Math.min(9, Math.max(1, Math.round(((scale - 0.8) / 0.45) * 8) + 1));
}

function renderScaleSelector(name, value) {
  const selected = scaleValueToNumber(value);
  return `
    <div class="admin-focus-scale" role="radiogroup" aria-label="${escapeAttribute(name)} size">
      ${Array.from({ length: 9 }, (_, index) => {
        const number = index + 1;
        return `
          <label class="admin-focus-scale__option">
            <input name="${escapeAttribute(name)}" type="radio" value="${number}" ${number === selected ? "checked" : ""}>
            <span>${number}</span>
          </label>
        `;
      }).join("")}
    </div>
    <span>Use 1 to shrink and show more, 5 for normal size, and 9 to zoom in and crop more.</span>
  `;
}

function normalizeFitMode(value) {
  return ["cover", "contain", "fill"].includes(value) ? value : "cover";
}

function renderFitSelector(name, value) {
  const selected = normalizeFitMode(value);
  return `
    <select name="${escapeAttribute(name)}" class="admin-fit-select">
      <option value="cover" ${selected === "cover" ? "selected" : ""}>Fill frame - crop edges</option>
      <option value="contain" ${selected === "contain" ? "selected" : ""}>Fit whole image - no crop</option>
      <option value="fill" ${selected === "fill" ? "selected" : ""}>Stretch to frame</option>
    </select>
    <span>Use Fit whole image when the design is being cut off. Stretch fills the frame but can distort proportions.</span>
  `;
}

function renderHomeHeroAdminFields() {
  const config = getHomeHeroConfig();
  return `
          <form class="admin-form" id="home-hero-form">
            <label>Video URL
              ${renderAssetPickerInput({
                name: "video",
                value: config.video || "",
                placeholder: "./assets/videos/baptism-hero.mp4",
                type: "video",
              })}
              <span>Use a local site path like ./assets/videos/baptism-hero.mp4 or a direct online .mp4/.webm URL. Leave blank to use the poster image.</span>
            </label>
            <label>Poster Image URL
              ${renderAssetPickerInput({
                name: "poster",
                value: config.poster || "",
                placeholder: "./assets/images/derived/hero-crowd-plain.jpg",
                type: "image",
              })}
            </label>
            <label>Desktop Focus
              ${renderFocusSelector("focal", config.focal || defaultHomeHeroConfig.focal)}
            </label>
            <label>Mobile Focus
              ${renderFocusSelector("mobileFocal", config.mobileFocal || defaultHomeHeroConfig.mobileFocal)}
            </label>
            <div class="admin-hero-card__grid">
              <label>Desktop Size
                ${renderScaleSelector("scale", config.scale || defaultHomeHeroConfig.scale)}
              </label>
              <label>Mobile Size
                ${renderScaleSelector("mobileScale", config.mobileScale || defaultHomeHeroConfig.mobileScale)}
              </label>
            </div>
            <div class="admin-hero-card__grid">
              <label>Desktop Frame Fit
                ${renderFitSelector("fit", config.fit || defaultHomeHeroConfig.fit)}
              </label>
              <label>Mobile Frame Fit
                ${renderFitSelector("mobileFit", config.mobileFit || defaultHomeHeroConfig.mobileFit)}
              </label>
            </div>
            <label>Small Label
              <input name="label" type="text" value="${escapeAttribute(config.label || "")}" placeholder="Baptism Sunday">
            </label>
            <label>Hero Media Title
              <input name="title" type="text" value="${escapeAttribute(config.title || "")}" placeholder="Baptism, worship, prayer, and fellowship">
            </label>
            <div class="admin-form__actions">
              <button class="btn btn--gold" type="submit">Save Hero</button>
              <button class="btn btn--outline" type="button" data-reset-home-hero>Reset</button>
              <a class="btn btn--light" href="#/home">View Home</a>
            </div>
          </form>
  `;
}

function renderAdminPanel() {
  if (!adminSession.authenticated) return renderAdminLogin();
  return `
    <article class="page">
      <section class="section section--tight section--admin-hero">
        <div class="container admin-panel">
          <div class="admin-panel__header">
            <div>
              <p class="section-label">Admin Control Panel</p>
              <h1 class="section-title">Publish weekly updates and maintain page heroes</h1>
              <p class="section-copy">Pastor's Thought is first because it changes most often. Hero media is managed through preview tiles below.</p>
            </div>
            <button class="btn btn--outline" type="button" data-admin-logout>Logout</button>
          </div>
          <section class="admin-panel__section">
            <h2>Watch Page Pastor Thought</h2>
            ${renderPastorThoughtAdminFields()}
          </section>
          <section class="admin-panel__section">
            <h2>Site Header Message</h2>
            ${renderSiteSettingsAdminFields()}
          </section>
          <section class="admin-panel__section">
            <div class="admin-panel__section-heading">
              <h2>Hero Components</h2>
              <p>Open a tile to edit the active video/image, desktop crop, and mobile crop. After saving, you return here and the preview updates.</p>
            </div>
            <div class="admin-hero-tiles">
              ${renderHeroPreviewTiles()}
            </div>
          </section>
        </div>
      </section>
      ${renderFooter()}
    </article>
  `;
}

function renderAdminHeroEditor(key) {
  if (!adminSession.authenticated) return renderAdminLogin();
  if (key === "home") return renderAdminHomeHeroEditor();
  if (!heroImageDefaults[key]) {
    return `
      <article class="page">
        <section class="section section--tight section--admin-hero">
          <div class="container">
            <p class="section-label">Hero Editor</p>
            <h1 class="section-title">Hero component not found.</h1>
            <p style="margin-top:24px"><a class="btn btn--gold" href="#/lpcadmin">Back to admin</a></p>
          </div>
        </section>
        ${renderFooter()}
      </article>
    `;
  }

  return `
    <article class="page">
      <section class="section section--tight section--admin-hero">
        <div class="container admin-panel">
          <div class="admin-panel__header">
            <div>
              <p class="section-label">Hero Editor</p>
              <h1 class="section-title">${heroLabel(key)} hero</h1>
              <p class="section-copy">Update the video or image for this page. Leave video blank to use image mode.</p>
            </div>
            <a class="btn btn--outline" href="#/lpcadmin">Back to previews</a>
          </div>
          <div class="admin-editor-layout">
            ${renderHeroPreviewTile(key, true)}
            ${renderHeroImageEditorForm(key)}
          </div>
        </div>
      </section>
      ${renderFooter()}
    </article>
  `;
}

function renderAdminHomeHeroEditor() {
  return `
    <article class="page">
      <section class="section section--tight section--admin-hero">
        <div class="container admin-panel">
          <div class="admin-panel__header">
            <div>
              <p class="section-label">Hero Editor</p>
              <h1 class="section-title">Home page video hero</h1>
              <p class="section-copy">Use a controlled video for the main homepage hero, with poster and focal settings.</p>
            </div>
            <a class="btn btn--outline" href="#/lpcadmin">Back to previews</a>
          </div>
          <div class="admin-editor-layout">
            ${renderHomeHeroPreviewTile(true)}
            ${renderHomeHeroAdminFields()}
          </div>
        </div>
      </section>
      ${renderFooter()}
    </article>
  `;
}

function renderSiteSettingsAdminFields() {
  const settings = getSiteSettingsConfig();
  return `
    <form class="admin-form" id="site-settings-form">
      <label>Top bar slogan
        <input name="topbarSlogan" type="text" value="${escapeAttribute(settings.topbarSlogan)}" placeholder="Celebrating 25 Years of God's Faithfulness">
        <span>This controls the small message above the main navigation.</span>
      </label>
      <div class="admin-form__actions">
        <button class="btn btn--gold" type="submit">Save Header Message</button>
      </div>
    </form>
  `;
}

function renderPastorThoughtAdminFields() {
  const thought = getPastorThoughtConfig();
  return `
    <form class="admin-form" id="pastor-thought-form">
      <label>Kicker
        <input name="kicker" type="text" value="${escapeAttribute(thought.kicker)}" placeholder="Pastor's Thought">
      </label>
      <label>Title
        <input name="title" type="text" value="${escapeAttribute(thought.title)}" placeholder="A word of encouragement for this week">
      </label>
      <label>Thought / Encouragement
        <textarea name="body" rows="6" placeholder="Write the pastoral thought here...">${escapeHtml(thought.body)}</textarea>
      </label>
      <div class="admin-hero-card__grid">
        <label>Author
          <input name="author" type="text" value="${escapeAttribute(thought.author)}" placeholder="Pr Sam John">
        </label>
        <label>Date / Season
          <input name="date" type="text" value="${escapeAttribute(thought.date)}" placeholder="Sunday 16 June">
        </label>
      </div>
      <div class="admin-hero-card__grid">
        <label>Button Text
          <input name="ctaText" type="text" value="${escapeAttribute(thought.ctaText)}" placeholder="Watch Sermons">
        </label>
        <label>Button Link
          <input name="ctaHref" type="text" value="${escapeAttribute(thought.ctaHref)}" placeholder="#/watch">
        </label>
      </div>
      <div class="admin-form__actions">
        <button class="btn btn--gold" type="submit">Publish Thought</button>
        <a class="btn btn--light" href="#/watch">View Watch Page</a>
      </div>
    </form>
  `;
}

function renderAdminLogin() {
  return `
    <article class="page">
      <section class="section section--tight section--admin-hero">
        <div class="container admin-login">
          <div>
            <p class="section-label">Admin Login</p>
            <h1 class="section-title">Service Sign in</h1>
            <p class="section-copy">If you are having issues, Contact media@londonpentecostalchurch.org</p>
          </div>
          <form class="admin-form" id="admin-login-form">
            <label>Username
              <input name="username" type="text" autocomplete="username" required>
            </label>
            <label>Password
              <input name="password" type="password" autocomplete="current-password" required>
            </label>
            <p class="admin-form__message" data-admin-login-message></p>
            <div class="admin-form__actions">
              <button class="btn btn--gold" type="submit">Login</button>
            </div>
          </form>
        </div>
      </section>
      ${renderFooter()}
    </article>
  `;
}

function renderHeroImageControls() {
  return Object.entries(heroImageDefaults)
    .map(([key, defaults]) => {
      const config = getHeroImageConfig(key, defaults.desktopImage);
      return `
        <fieldset class="admin-hero-card" data-hero-key="${key}">
          <legend>${heroLabel(key)}</legend>
          <label>Hero video URL
            ${renderAssetPickerInput({
              name: `${key}__video`,
              value: config.video || "",
              placeholder: `./assets/videos/${key}-hero.mp4`,
              type: "video",
            })}
            <span>Optional. Use a local site path or direct online .mp4/.webm URL.</span>
          </label>
          <label>Desktop image URL
            ${renderAssetPickerInput({
              name: `${key}__desktopImage`,
              value: config.desktopImage,
              type: "image",
            })}
            <span>Used as the image hero, or as the video poster/fallback when a video URL is set.</span>
          </label>
          <label>Mobile image URL
            ${renderAssetPickerInput({
              name: `${key}__mobileImage`,
              value: config.mobileImage,
              placeholder: "Leave blank to reuse desktop image",
              type: "image",
            })}
            <span>Used only when no video URL is set.</span>
          </label>
          <div class="admin-hero-card__grid">
            <label>Desktop focus
              ${renderFocusSelector(`${key}__desktopFocal`, config.desktopFocal)}
            </label>
            <label>Mobile focus
              ${renderFocusSelector(`${key}__mobileFocal`, config.mobileFocal)}
            </label>
          </div>
          <div class="admin-hero-card__grid">
            <label>Desktop size
              ${renderScaleSelector(`${key}__desktopScale`, config.desktopScale)}
            </label>
            <label>Mobile size
              ${renderScaleSelector(`${key}__mobileScale`, config.mobileScale)}
            </label>
          </div>
          <div class="admin-hero-card__grid">
            <label>Desktop frame fit
              ${renderFitSelector(`${key}__desktopFit`, config.desktopFit)}
            </label>
            <label>Mobile frame fit
              ${renderFitSelector(`${key}__mobileFit`, config.mobileFit)}
            </label>
          </div>
        </fieldset>
      `;
    })
    .join("");
}

function renderHeroPreviewTiles() {
  return [
    renderHomeHeroPreviewTile(),
    ...Object.keys(heroImageDefaults).map((key) => renderHeroPreviewTile(key)),
  ].join("");
}

function renderHomeHeroPreviewTile(isLarge = false, previewConfig = null) {
  const config = previewConfig || getHomeHeroConfig();
  const media = config.video
    ? `<video autoplay muted loop playsinline preload="metadata" poster="${escapeAttribute(config.poster)}">
        <source src="${escapeAttribute(config.video)}" type="${videoType(config.video)}">
      </video>`
    : `<img src="${escapeAttribute(config.poster)}" alt="Home hero poster">`;
  return `
    <a class="admin-hero-tile ${isLarge ? "admin-hero-tile--large" : ""}" href="#/lpcadmin/hero/home" data-admin-preview="home">
      <span class="admin-hero-tile__media" style="--tile-scale:${escapeAttribute(config.scale || "1")}; --tile-fit:${escapeAttribute(config.fit || "cover")}">${media}</span>
      <span class="admin-hero-tile__body">
        <strong>Home</strong>
        <span>${config.video ? "Video hero" : "Image fallback"}</span>
      </span>
    </a>
  `;
}

function renderHeroPreviewTile(key, isLarge = false, previewConfig = null) {
  const config = previewConfig || getHeroImageConfig(key, heroImageDefaults[key]?.desktopImage);
  const media = config.video
    ? `<video autoplay muted loop playsinline preload="metadata" poster="${escapeAttribute(config.desktopImage)}">
        <source src="${escapeAttribute(config.video)}" type="${videoType(config.video)}">
      </video>`
    : `<picture>
        ${config.mobileImage ? `<source media="(max-width: 760px)" srcset="${escapeAttribute(config.mobileImage)}">` : ""}
        <img src="${escapeAttribute(config.desktopImage)}" alt="${escapeAttribute(heroLabel(key))} hero">
      </picture>`;
  return `
    <a class="admin-hero-tile ${isLarge ? "admin-hero-tile--large" : ""}" href="#/lpcadmin/hero/${key}" data-admin-preview="${escapeAttribute(key)}">
      <span class="admin-hero-tile__media" style="--tile-focal:${escapeAttribute(config.desktopFocal)}; --tile-scale:${escapeAttribute(config.desktopScale)}; --tile-fit:${escapeAttribute(config.desktopFit)}">${media}</span>
      <span class="admin-hero-tile__body">
        <strong>${heroLabel(key)}</strong>
        <span>${config.video ? "Video hero" : config.mobileImage ? "Desktop + mobile images" : "Image hero"}</span>
      </span>
    </a>
  `;
}

function renderHeroImageEditorForm(key) {
  const config = getHeroImageConfig(key, heroImageDefaults[key].desktopImage);
  return `
    <form class="admin-form" id="hero-image-editor-form" data-hero-key="${key}">
      <label>Hero video URL
        ${renderAssetPickerInput({
          name: "video",
          value: config.video || "",
          placeholder: `./assets/videos/${key}-hero.mp4`,
          type: "video",
        })}
        <span>Optional. Use a local site path or direct online .mp4/.webm URL.</span>
      </label>
      <label>Desktop image URL
        ${renderAssetPickerInput({
          name: "desktopImage",
          value: config.desktopImage,
          type: "image",
        })}
        <span>Used as the image hero, or as the video poster/fallback when a video URL is set.</span>
      </label>
      <label>Mobile image URL
        ${renderAssetPickerInput({
          name: "mobileImage",
          value: config.mobileImage,
          placeholder: "Leave blank to reuse desktop image",
          type: "image",
        })}
        <span>Used only when no video URL is set.</span>
      </label>
      <div class="admin-hero-card__grid">
        <label>Desktop focus
          ${renderFocusSelector("desktopFocal", config.desktopFocal)}
        </label>
        <label>Mobile focus
          ${renderFocusSelector("mobileFocal", config.mobileFocal)}
        </label>
      </div>
      <div class="admin-hero-card__grid">
        <label>Desktop size
          ${renderScaleSelector("desktopScale", config.desktopScale)}
        </label>
        <label>Mobile size
          ${renderScaleSelector("mobileScale", config.mobileScale)}
        </label>
      </div>
      <div class="admin-hero-card__grid">
        <label>Desktop frame fit
          ${renderFitSelector("desktopFit", config.desktopFit)}
        </label>
        <label>Mobile frame fit
          ${renderFitSelector("mobileFit", config.mobileFit)}
        </label>
      </div>
      <div class="admin-form__actions">
        <button class="btn btn--gold" type="submit">Save Hero</button>
        <a class="btn btn--light" href="#/lpcadmin">Cancel</a>
        <p class="admin-form__message" data-form-status role="status" aria-live="polite"></p>
      </div>
    </form>
  `;
}

function heroLabel(key) {
  return key
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function renderSubPage({ pageKey, label, title, copy, image, actions = [], body }) {
  const hero = getHeroImageConfig(pageKey, image);
  return `
    <article class="page">
      <section class="subhero">
        <div class="container subhero__inner">
          <div>
            <p class="eyebrow">${label}</p>
            <h1 class="subhero__title">${title}</h1>
            <p class="subhero__copy">${copy}</p>
            ${
              actions.length
                ? `<div class="subhero__actions">${actions
                    .map(([text, href, kind]) => `<a class="btn ${kind}" href="${href}">${text}</a>`)
                    .join("")}</div>`
                : ""
            }
          </div>
          <div class="subhero__media" style="--subhero-focal:${escapeAttribute(hero.desktopFocal)}; --subhero-mobile-focal:${escapeAttribute(hero.mobileFocal)}; --subhero-scale:${escapeAttribute(hero.desktopScale)}; --subhero-mobile-scale:${escapeAttribute(hero.mobileScale)}; --subhero-fit:${escapeAttribute(hero.desktopFit)}; --subhero-mobile-fit:${escapeAttribute(hero.mobileFit)};">
            ${
              hero.video
                ? `<video class="subhero__video" autoplay muted loop playsinline preload="metadata" poster="${escapeAttribute(hero.desktopImage)}" aria-label="${escapeAttribute(label)}">
                    <source src="${escapeAttribute(hero.video)}" type="${videoType(hero.video)}">
                  </video>`
                : `<picture>
                    ${hero.mobileImage ? `<source media="(max-width: 760px)" srcset="${escapeAttribute(hero.mobileImage)}">` : ""}
                    <img src="${escapeAttribute(hero.desktopImage)}" alt="${escapeAttribute(label)}">
                  </picture>`
            }
          </div>
        </div>
      </section>
      ${body}
      ${renderFooter()}
    </article>
  `;
}

function renderBranchPage(branch, image) {
  const source = mediaSources[branch.slug];
  return renderSubPage({
    pageKey: branch.slug,
    label: branch.churchName,
    title: branch.churchName,
    copy: branch.summary,
    image,
    actions: [
      ["Back to Branches", "#/branches", "btn--gold"],
      ["Contact LPC", "#/contact", "btn--outline"],
    ],
    theme: branch,
    body: `
      <section class="section section--tight section--swoosh">
        <div class="container branch-engagement">
          <article class="branch-engagement__media">
            ${renderBranchHeroMedia(branch, image, source)}
            <div class="branch-engagement__panel">
              <h3>We Are a Full Church Family</h3>
              <ul>
                <li>Sunday Worship</li>
                <li>Sunday School</li>
                <li>Youth Church</li>
                <li>Women in Christ</li>
                <li>Men in Christ</li>
                <li>Cell Prayer Meetings</li>
              </ul>
            </div>
          </article>

          <div class="branch-engagement__content">
            <article class="content-card content-card--feature">
              <p class="section-label">What To Expect</p>
              <h3>Warm welcome, worship, prayer, and branch family life.</h3>
              <p>${branch.summary}</p>
              <p style="margin-top:14px">Every LPC branch carries the same worship culture, biblical teaching, and family heart while serving its local community faithfully.</p>
            </article>
            <div class="branch-engagement__cards">
              ${card("Service Life", "Sunday Worship - 10:30 AM<br>Wednesday Prayer - 7:30 PM<br>Youth and discipleship connections throughout the week")}
              ${card("Local Connection", "A branch community for worship, friendship, pastoral care, and outreach.")}
            </div>
          </div>
        </div>
      </section>
      ${renderSocialSection(source, branch.churchName)}
    `,
  });
}

function renderBranchHeroMedia(branch, image, source) {
  if (source?.youtubeHandle) {
    return `
      <div class="youtube-preview youtube-preview--hero" data-youtube-handle="${source.youtubeHandle}" data-youtube-url="${source.youtubeUrl}" data-youtube-title="${source.title}" data-youtube-autoplay="silent">
        <div class="youtube-player__status">
          <span class="youtube-play-mark">${icon("play")}</span>
          <h3>Loading ${branch.churchName} media</h3>
          <p>Preparing the latest Live tab video.</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="branch-hero-social">
      <img src="${image}" alt="${branch.churchName} church family">
      <div>
        <span class="youtube-play-mark">${socialIcon("Facebook")}</span>
        <h3>${branch.churchName} video channel launching soon</h3>
        <p>Stay in touch through Facebook for service updates, photos, and branch announcements.</p>
      </div>
    </div>
  `;
}

function renderMediaSection(source) {
  if (!source) return "";
  const socialLinks = source.socials
    .map(([label, href]) => `<a class="media-link" href="${href}" target="_blank" rel="noopener">${label}</a>`)
    .join("");

  return `
    <section class="section section--tight section--media">
      <div class="container media-section">
        <div class="media-section__header">
          <p class="section-label">Media</p>
          <h2 class="section-title">${source.title}</h2>
          <p class="section-copy">Watch the latest available videos from this branch collection and follow the branch media channels.</p>
        </div>
        <div class="media-section__body">
          ${
            source.youtubeHandle
              ? `
                <div class="youtube-preview" data-youtube-handle="${source.youtubeHandle}" data-youtube-url="${source.youtubeUrl}" data-youtube-title="${source.title}">
                  <div class="youtube-player__status">
                    <span class="youtube-play-mark">${icon("play")}</span>
                    <h3>Loading latest media</h3>
                    <p>Checking for a live stream first, then the latest video from ${source.youtubeHandle}.</p>
                  </div>
                </div>
              `
              : `
                <article class="media-fallback">
                  <h3>Branch media source</h3>
                  <p>This branch does not have a YouTube channel listed yet. Use the social media link below for current branch updates.</p>
                </article>
              `
          }
          <aside class="media-socials">
            <p class="media-kicker"><span></span>Live on Sundays</p>
            <h3>${source.watchTitle || "Watch online"}</h3>
            <p>Join the service live when available, catch up on the latest message, or open the full channel collection.</p>
            <div>${socialLinks}</div>
            ${source.youtubeUrl ? `<a class="btn btn--gold" href="${source.youtubeUrl}" target="_blank" rel="noopener">Open the channel</a>` : ""}
          </aside>
        </div>
      </div>
    </section>
  `;
}

function mediaCollections() {
  const branchOrder = ["basildon", "chelmsford", "harlow", "south-london"];
  return [
    {
      key: "home",
      label: "LPC Mother Church",
      branchHref: "#/home",
      source: mediaSources.home,
    },
    ...branchOrder
      .map((slug) => branchCards.find((branch) => branch.slug === slug))
      .filter(Boolean)
      .map((branch) => ({
        key: branch.slug,
        label: branch.churchName,
        branchHref: `#/branches/${branch.slug}`,
        source: mediaSources[branch.slug],
      })),
  ].filter((item) => item.source);
}

function renderWatchHub() {
  const collections = mediaCollections();
  const collectionRows = collections
    .map(
      ({ key, label, branchHref, source }, index) => `
        <article class="watch-row ${index === 0 ? "is-featured" : ""}" style="${collectionThemeStyle(key)}">
          <div class="watch-collection">
            <div class="watch-collection__meta">
              <p class="section-label">${label}</p>
              <h3>${source.watchTitle || source.title}</h3>
              <p>${source.youtubeHandle ? `Latest from ${source.youtubeHandle} live collection.` : "YouTube channel launching soon. Stay in touch through the branch social media updates."}</p>
            </div>
            ${
              source.youtubeHandle
                ? `
                  <div class="youtube-preview youtube-preview--compact" data-youtube-handle="${source.youtubeHandle}" data-youtube-url="${source.youtubeUrl}" data-youtube-title="${source.title}">
                    <div class="youtube-player__status">
                      <span class="youtube-play-mark">${icon("play")}</span>
                      <h3>Loading latest media</h3>
                      <p>Checking the Live tab latest video.</p>
                    </div>
                  </div>
                `
                : `
                  <div class="watch-collection__empty watch-collection__empty--soon">
                    <span class="youtube-play-mark">${socialIcon("Facebook")}</span>
                    <h3>Harlow video channel launching soon</h3>
                    <p>Follow Harlow on Facebook for service updates, photos, and branch announcements.</p>
                  </div>
                `
            }
            <div class="watch-collection__actions">
              ${
                source.youtubeUrl
                  ? `<a class="btn btn--gold" href="${source.youtubeUrl}" target="_blank" rel="noopener">Open Collection</a>`
                  : `<a class="btn btn--gold" href="${source.socials[0]?.[1] || branchHref}" target="_blank" rel="noopener">Stay in Touch</a>`
              }
              <a class="btn btn--outline" href="${branchHref}">Branch Page</a>
            </div>
          </div>
          <aside class="watch-row__follow">
            <p class="media-kicker"><span></span>Stay Connected</p>
            <h3>Follow ${label}</h3>
            <div class="watch-follow-grid">
              ${source.socials
                .map(
                  ([name, href, description]) => `
                    <a class="social-card social-card--${name.toLowerCase()}" href="${href}" target="_blank" rel="noopener">
                      <span class="social-card__icon">${socialIcon(name)}</span>
                      <strong>${name}</strong>
                      <span>${description || "Stay connected with updates"}</span>
                    </a>
                  `,
                )
                .join("")}
            </div>
          </aside>
        </article>
      `,
    )
    .join("");

  return `
    <section class="section section--tight section--watch-hub">
      <div class="container watch-hub">
        <div class="watch-hub__intro">
          <p class="section-label">Video Collections</p>
          <h2 class="section-title">Choose a branch to watch</h2>
          <p class="section-copy">Each row keeps the video collection and follow links aligned to the same branch.</p>
        </div>
        <div class="watch-hub__rows">${collectionRows}</div>
      </div>
    </section>
  `;
}

function collectionColor(key) {
  const branch = branchCards.find((item) => item.slug === key);
  return branch?.color || defaultTheme.primary;
}

function collectionThemeStyle(key) {
  const branch = branchCards.find((item) => item.slug === key);
  const theme = branch
    ? {
        primary: branch.color,
        mid: branch.mid,
        dark: branch.dark,
        accent: branch.accent,
        soft: branch.soft,
      }
    : defaultTheme;

  return [
    `--collection-color:${theme.primary}`,
    `--collection-mid:${theme.mid}`,
    `--collection-dark:${theme.dark}`,
    `--collection-accent:${theme.accent}`,
    `--collection-soft:${theme.soft}`,
  ].join(";");
}

function renderSocialSection(source, label) {
  if (!source?.socials?.length) return "";
  const cards = source.socials
    .map(
      ([name, href, description]) => `
        <a class="social-card social-card--${name.toLowerCase()}" href="${href}" target="_blank" rel="noopener">
          <span class="social-card__icon">${socialIcon(name)}</span>
          <strong>${name}</strong>
          <span>${description || "Stay connected with branch updates"}</span>
        </a>
      `,
    )
    .join("");

  return `
    <section class="section section--tight section--social">
      <div class="container social-section">
        <div class="section-heading section-heading--left">
          <p class="section-label">Stay Connected</p>
          <h2 class="section-title">Follow ${label}</h2>
        </div>
        <div class="social-grid">${cards}</div>
      </div>
    </section>
  `;
}

function socialIcon(name) {
  const icons = {
    YouTube: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="4" fill="currentColor"/><path d="m11 9 5 3-5 3V9Z" fill="white"/></svg>`,
    Facebook: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 8.2h2V5h-2.4C10.8 5 9 6.8 9 9.6V12H7v3.2h2V21h3.5v-5.8H15l.6-3.2h-3.1V9.9c0-1 .5-1.7 1.5-1.7Z" fill="currentColor"/></svg>`,
    Instagram: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="8" r="1" fill="currentColor"/></svg>`,
  };
  return icons[name] || icons.YouTube;
}

function renderBranchesSection(includePadding = false) {
  return `
    <section class="section section--branches ${includePadding ? "section--tight" : ""}">
      <div class="container">
        <div class="section-heading">
          <p class="section-label">Our Branches</p>
          <h2 class="section-title">A Church Family Near You</h2>
          <p class="section-copy">Every branch offers Sunday worship, Sunday School, youth church, women in Christ, men in Christ, and cell prayer meetings.</p>
        </div>
        <div class="branch-grid">
          ${branchCards
            .map(
              (branch) => `
                <article class="branch-card branch-card--${branch.slug}" style="--branch-color:${branch.color}">
                  ${branch.tag ? `<span class="branch-card__tag">${branch.tag}</span>` : ""}
                  <img src="${branch.logo}" alt="${branch.churchName} logo">
                  <h3>${branch.churchName}</h3>
                  <p>${branch.slug === "chadwell-heath" ? "Mother Church" : "Branch Church"}</p>
                  <a class="btn" href="${branch.slug === "chadwell-heath" ? "#/home" : `#/branches/${branch.slug}`}">${branch.slug === "chadwell-heath" ? "Mother Church" : "View Branch"}</a>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer__inner">
          <section class="footer__brand">
            <div class="footer__brandmark">
              <img src="./assets/images/brand/normalized/lpc-logo.png" alt="LPC logo">
              <div>
                <strong>London Pentecostal Church</strong>
                <p style="margin:6px 0 0">Part of Alpha International Ministries</p>
              </div>
            </div>
            <p>A place to belong, a faith that comes alive, and a church family across London and Essex.</p>
            <div class="footer__socials">
              <span>ig</span><span>yt</span><span>fb</span><span>tt</span>
            </div>
          </section>

          <section class="footer__column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#/about">About Us</a></li>
              <li><a href="#/pastors">Pastors</a></li>
              <li><a href="#/ministries">Ministries</a></li>
              <li><a href="#/youth">Youth</a></li>
              <li><a href="#/branches">Branches</a></li>
              <li><a href="#/watch">Watch</a></li>
              <li><a href="#/contact">Contact</a></li>
            </ul>
          </section>

          <section class="footer__column">
            <h4>Contact Us</h4>
            <p>327 High Road, Chadwell Heath<br>Romford, Essex RM6 6PP</p>
            <p>020 8690 0701<br>info@lpc.org.uk</p>
          </section>

          <section class="footer__column">
            <h4>Service Times</h4>
            <ul>
              <li>Sunday Service - 10:30 AM</li>
              <li>Wednesday Prayer - 7:30 PM</li>
              <li>Sunday School - 10:30 AM</li>
              <li>Youth Service (Fri) - 7:00 PM</li>
            </ul>
          </section>
        </div>
        <div class="footer__bottom">
          &copy; 2026 London Pentecostal Church. All rights reserved.
        </div>
      </div>
    </footer>
  `;
}

function quickItem(iconName, title, text) {
  return `
    <div class="quick-item">
      <div class="quick-item__icon">${icon(iconName)}</div>
      <div>
        <h3 class="quick-item__title">${title}</h3>
        <p class="quick-item__text">${text}</p>
      </div>
    </div>
  `;
}

function infoCard(title, text, iconName) {
  return `
    <article class="info-card">
      <div class="info-card__icon">${icon(iconName)}</div>
      <h3>${title}</h3>
      <p>${text}</p>
    </article>
  `;
}

function card(title, html) {
  return `
    <article class="content-card">
      <h3>${title}</h3>
      <p>${html}</p>
    </article>
  `;
}

function icon(name) {
  const stroke = "currentColor";
  const map = {
    calendar: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" stroke="${stroke}" stroke-width="1.8"/><path d="M8 3v4M16 3v4M3 10h18" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    marker: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" stroke="${stroke}" stroke-width="1.8"/><circle cx="12" cy="10" r="2.6" stroke="${stroke}" stroke-width="1.8"/></svg>`,
    users: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M17 20v-1.2A3.8 3.8 0 0 0 13.2 15H10.8A3.8 3.8 0 0 0 7 18.8V20" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="8" r="3.2" stroke="${stroke}" stroke-width="1.8"/><path d="M4 19.5v-.8A3.2 3.2 0 0 1 7 15.5M20 19.5v-.8A3.2 3.2 0 0 0 17 15.5" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    play: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="${stroke}" stroke-width="1.8"/><path d="m10 8 6 4-6 4V8Z" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    music: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18V7l9-2v11" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" stroke="${stroke}" stroke-width="1.8"/><circle cx="15.5" cy="16" r="2.5" stroke="${stroke}" stroke-width="1.8"/></svg>`,
    book: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z" stroke="${stroke}" stroke-width="1.8"/><path d="M8 7h8M8 11h8" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  };
  return map[name] || map.play;
}

function normalizeRoute() {
  const hash = window.location.hash || "#/home";
  const route = hash.replace(/^#/, "");
  return route.startsWith("/") ? route : `/${route}`;
}

function renderRoute() {
  const route = normalizeRoute();
  const render = routes[route] || getDynamicRouteRenderer(route);
  const app = document.getElementById("app");
  applyRouteTheme(route);
  app.innerHTML = render
    ? render()
    : `
      <section class="page-not-found">
        <div class="container">
          <p class="eyebrow">Page Not Found</p>
          <h1 class="section-title">That route doesn't exist yet.</h1>
          <p class="section-copy">Use the navigation to return to the homepage or another page.</p>
          <p style="margin-top:24px"><a class="btn btn--gold" href="#/home">Back Home</a></p>
        </div>
      </section>
      ${renderFooter()}
    `;

  document.querySelectorAll(".primary-nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const active = route === href.replace(/^#/, "") || (href === "#/ministries" && route === "/ministries");
    link.classList.toggle("is-active", active);
  });

  document.getElementById("site-header").classList.remove("is-open");
  const toggle = document.getElementById("menu-toggle");
  toggle?.setAttribute("aria-expanded", "false");
  applySiteSettings();
  window.scrollTo({ top: 0, behavior: "instant" });
  initHomeHeroAdmin();
  hydrateYouTubePlayers();
}

function getDynamicRouteRenderer(route) {
  if (route.startsWith("/lpcadmin/hero/")) {
    const key = route.replace("/lpcadmin/hero/", "");
    return () => renderAdminHeroEditor(key);
  }
  return null;
}

function applySiteSettings() {
  const slogan = document.querySelector(".topbar__celebration");
  if (slogan) slogan.textContent = getSiteSettingsConfig().topbarSlogan;
}

function initHomeHeroAdmin() {
  const loginForm = document.getElementById("admin-login-form");
  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const message = loginForm.querySelector("[data-admin-login-message]");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          username: String(data.get("username") || ""),
          password: String(data.get("password") || ""),
        }),
      });
      if (!response.ok) throw new Error("Invalid username or password");
      adminSession = await response.json();
      await loadHeroImagesConfig();
      renderRoute();
    } catch (error) {
      if (message) message.textContent = error.message || "Login failed";
    }
  });

  document.querySelector("[data-admin-logout]")?.addEventListener("click", async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    adminSession = { authenticated: false };
    renderRoute();
  });

  initAssetPicker();
  initHeroEditorLivePreview();

  const form = document.getElementById("home-hero-form");
  if (!form) {
    initSiteSettingsAdmin();
    initPastorThoughtAdmin();
    initHeroImagesAdmin();
    initHeroImageEditorAdmin();
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const config = {
      video: String(data.get("video") || "").trim(),
      poster: String(data.get("poster") || "").trim() || defaultHomeHeroConfig.poster,
      focal: focusNumberToPosition(data.get("focal")),
      mobileFocal: focusNumberToPosition(data.get("mobileFocal")),
      scale: scaleNumberToValue(data.get("scale")),
      mobileScale: scaleNumberToValue(data.get("mobileScale")),
      fit: normalizeFitMode(String(data.get("fit") || "")),
      mobileFit: normalizeFitMode(String(data.get("mobileFit") || "")),
      label: String(data.get("label") || "").trim() || defaultHomeHeroConfig.label,
      title: String(data.get("title") || "").trim() || defaultHomeHeroConfig.title,
    };
    await saveHomeHeroConfig(config);
    refreshAfterAdminSave();
  });

  form.querySelector("[data-reset-home-hero]")?.addEventListener("click", () => {
    saveHomeHeroConfig({ ...defaultHomeHeroConfig }).then(refreshAfterAdminSave);
  });

  initHeroImagesAdmin();
  initHeroImageEditorAdmin();
  initPastorThoughtAdmin();
  initSiteSettingsAdmin();
}

function initHeroEditorLivePreview() {
  const homeForm = document.getElementById("home-hero-form");
  if (homeForm) {
    const updateHomePreview = () => {
      const data = new FormData(homeForm);
      const config = {
        video: String(data.get("video") || "").trim(),
        poster: String(data.get("poster") || "").trim() || defaultHomeHeroConfig.poster,
        focal: focusNumberToPosition(data.get("focal")),
        mobileFocal: focusNumberToPosition(data.get("mobileFocal")),
        scale: scaleNumberToValue(data.get("scale")),
        mobileScale: scaleNumberToValue(data.get("mobileScale")),
        fit: normalizeFitMode(String(data.get("fit") || "")),
        mobileFit: normalizeFitMode(String(data.get("mobileFit") || "")),
        label: String(data.get("label") || "").trim() || defaultHomeHeroConfig.label,
        title: String(data.get("title") || "").trim() || defaultHomeHeroConfig.title,
      };
      replaceAdminPreview("home", renderHomeHeroPreviewTile(true, config));
    };
    homeForm.addEventListener("input", updateHomePreview);
    homeForm.addEventListener("change", updateHomePreview);
  }

  const heroForm = document.getElementById("hero-image-editor-form");
  if (heroForm) {
    const key = heroForm.dataset.heroKey;
    const updateHeroPreview = () => {
      if (!key || !heroImageDefaults[key]) return;
      const data = new FormData(heroForm);
      const config = {
        video: String(data.get("video") || "").trim(),
        desktopImage: String(data.get("desktopImage") || "").trim() || heroImageDefaults[key].desktopImage,
        mobileImage: String(data.get("mobileImage") || "").trim(),
        desktopFocal: focusNumberToPosition(data.get("desktopFocal")),
        mobileFocal: focusNumberToPosition(data.get("mobileFocal")),
        desktopScale: scaleNumberToValue(data.get("desktopScale")),
        mobileScale: scaleNumberToValue(data.get("mobileScale")),
        desktopFit: normalizeFitMode(String(data.get("desktopFit") || "")),
        mobileFit: normalizeFitMode(String(data.get("mobileFit") || "")),
      };
      replaceAdminPreview(key, renderHeroPreviewTile(key, true, config));
    };
    heroForm.addEventListener("input", updateHeroPreview);
    heroForm.addEventListener("change", updateHeroPreview);
  }
}

function replaceAdminPreview(key, markup) {
  const current = document.querySelector(`[data-admin-preview="${CSS.escape(key)}"]`);
  if (!current) return;
  current.outerHTML = markup;
}

function initAssetPicker() {
  document.querySelectorAll("[data-asset-picker]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = button.closest(".admin-asset-field");
      const input = field?.querySelector("input");
      if (!input) return;
      openAssetPicker(button.dataset.assetPicker || "image", input);
    });
  });
}

async function openAssetPicker(type, input) {
  const pickerType = type === "video" ? "video" : "image";
  const overlay = document.createElement("div");
  overlay.className = "asset-picker";
  overlay.innerHTML = `
    <div class="asset-picker__dialog" role="dialog" aria-modal="true" aria-label="Select ${pickerType}">
      <div class="asset-picker__header">
        <div>
          <strong>Select ${pickerType === "video" ? "video" : "image"}</strong>
          <span>Choose an existing file. Files used by website JSON are Protected Asset by default and cannot be unprotected.</span>
        </div>
        <div class="asset-picker__actions">
          <label class="asset-picker__upload">
            Upload ${pickerType === "video" ? "video" : "image"}
            <input type="file" data-asset-upload accept="${pickerType === "video" ? ".mp4,.webm,.mov,.m4v,video/*" : ".jpg,.jpeg,.png,.webp,.svg,image/*"}">
          </label>
          <button class="asset-picker__refresh" type="button">Refresh</button>
          <button class="asset-picker__close" type="button" aria-label="Close asset picker">Close</button>
        </div>
      </div>
      <div class="asset-picker__content">
        <p class="asset-picker__status">Loading assets...</p>
      </div>
    </div>
  `;
  document.body.append(overlay);

  const closePicker = () => overlay.remove();
  overlay.querySelector(".asset-picker__close")?.addEventListener("click", closePicker);
  overlay.querySelector(".asset-picker__refresh")?.addEventListener("click", () => {
    renderAssetPickerItems(overlay, pickerType, input);
  });
  overlay.querySelector("[data-asset-upload]")?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await uploadAssetFile(overlay, pickerType, input, file);
  });
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closePicker();
  });

  renderAssetPickerItems(overlay, pickerType, input);
}

async function renderAssetPickerItems(overlay, pickerType, input) {
  const content = overlay.querySelector(".asset-picker__content");
  if (!content) return;
  const uploadsOnly = overlay.dataset.uploadsOnly === "true";
  content.innerHTML = `<p class="asset-picker__status">Loading latest assets...</p>`;

  try {
    const assets = await loadAdminAssets();
    const allItems = pickerType === "video" ? assets.videos || [] : assets.images || [];
    const editableCount = allItems.filter((item) => !item.protected).length;
    const items = uploadsOnly ? allItems.filter((item) => !item.protected) : allItems;
    if (!items.length) {
      content.innerHTML = `
        <div class="asset-picker__toolbar">
          <button class="asset-picker__toggle ${uploadsOnly ? "is-active" : ""}" type="button" data-uploads-toggle>
            ${uploadsOnly ? "Show all assets" : `Show unprotected only (${editableCount})`}
          </button>
          <p class="asset-picker__hint">Protected Asset means the file is used by website JSON and cannot be unprotected.</p>
        </div>
        <p class="asset-picker__status">No ${uploadsOnly ? "unprotected " : ""}${pickerType}s found.</p>
      `;
      content.querySelector("[data-uploads-toggle]")?.addEventListener("click", () => {
        overlay.dataset.uploadsOnly = uploadsOnly ? "false" : "true";
        renderAssetPickerItems(overlay, pickerType, input);
      });
      return;
    }

    content.innerHTML = `
      <div class="asset-picker__toolbar">
        <button class="asset-picker__toggle ${uploadsOnly ? "is-active" : ""}" type="button" data-uploads-toggle>
          ${uploadsOnly ? "Show all assets" : `Show unprotected only (${editableCount})`}
        </button>
        <p class="asset-picker__hint">Files used by JSON are Protected Asset. Other files can be user protected for future reuse, or unprotected and deleted.</p>
      </div>
      <div class="asset-picker__grid">
        ${items
          .map((item) => {
            const preview =
              pickerType === "video"
                ? `<video src="${escapeAttribute(item.path)}" muted preload="metadata"></video>`
                : `<img src="${escapeAttribute(item.path)}" alt="">`;
            return `
              <div class="asset-picker__item">
                <button class="asset-picker__select" type="button" data-asset-path="${escapeAttribute(item.path)}">
                  <span class="asset-picker__preview">${preview}</span>
                  <span class="asset-picker__name">${escapeHtml(item.name)}</span>
                  <span class="asset-picker__path">${escapeHtml(item.path)}</span>
                </button>
                ${renderAssetProtectionActions(item)}
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    content.querySelectorAll("[data-asset-path]").forEach((item) => {
      item.addEventListener("click", () => {
        input.value = item.dataset.assetPath || "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        closePicker();
      });
    });
    content.querySelector("[data-uploads-toggle]")?.addEventListener("click", () => {
      overlay.dataset.uploadsOnly = uploadsOnly ? "false" : "true";
      renderAssetPickerItems(overlay, pickerType, input);
    });
    content.querySelectorAll("[data-asset-delete]").forEach((item) => {
      item.addEventListener("click", async () => {
        await deleteAssetFile(overlay, pickerType, input, item.dataset.assetDelete || "");
      });
    });
    content.querySelectorAll("[data-asset-protect]").forEach((item) => {
      item.addEventListener("click", async () => {
        await updateAssetProtection(overlay, pickerType, input, item.dataset.assetProtect || "", true);
      });
    });
    content.querySelectorAll("[data-asset-unprotect]").forEach((item) => {
      item.addEventListener("click", async () => {
        await updateAssetProtection(overlay, pickerType, input, item.dataset.assetUnprotect || "", false);
      });
    });
  } catch (error) {
    content.innerHTML = `<p class="asset-picker__status">Could not load assets. ${escapeHtml(error.message || "")}</p>`;
  }
}

function renderAssetProtectionActions(item) {
  if (item.protection === "protected") {
    return `<span class="asset-picker__protected">Protected Asset</span>`;
  }
  if (item.protection === "user-protected") {
    return `
      <span class="asset-picker__protected">User protected</span>
      <button class="asset-picker__delete" type="button" data-asset-unprotect="${escapeAttribute(item.path)}">Unprotect</button>
    `;
  }
  return `
    <button class="asset-picker__delete" type="button" data-asset-protect="${escapeAttribute(item.path)}">Protect</button>
    <button class="asset-picker__delete" type="button" data-asset-delete="${escapeAttribute(item.path)}">Delete</button>
  `;
}

async function updateAssetProtection(overlay, pickerType, input, path, protectedValue) {
  if (!path) return;
  const response = await fetch("/api/assets/protection", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ path, protected: protectedValue }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const content = overlay.querySelector(".asset-picker__content");
    if (content) content.innerHTML = `<p class="asset-picker__status">Protection update failed. ${escapeHtml(payload.error || "")}</p>`;
    return;
  }
  renderAssetPickerItems(overlay, pickerType, input);
}

async function deleteAssetFile(overlay, pickerType, input, path) {
  if (!path) return;
  if (!window.confirm("Delete this media file? This cannot be undone.")) return;
  const response = await fetch("/api/assets/delete", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ path }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const content = overlay.querySelector(".asset-picker__content");
    if (content) content.innerHTML = `<p class="asset-picker__status">Delete failed. ${escapeHtml(payload.error || "")}</p>`;
    return;
  }
  if (input.value === path) {
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }
  renderAssetPickerItems(overlay, pickerType, input);
}

async function loadAdminAssets() {
  const response = await fetch(`/api/assets?ts=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Asset list unavailable");
  return response.json();
}

async function uploadAssetFile(overlay, pickerType, input, file) {
  const content = overlay.querySelector(".asset-picker__content");
  const uploadInput = overlay.querySelector("[data-asset-upload]");
  if (content) {
    content.innerHTML = `<p class="asset-picker__status">Uploading ${escapeHtml(file.name)}...</p>`;
  }

  try {
    const form = new FormData();
    form.append("file", file);
    form.append("type", pickerType);
    const response = await fetch("/api/assets/upload", {
      method: "POST",
      body: form,
    });
    const payload = await response.json().catch(() => ({}));
    if (response.status === 401) throw new Error("Please sign in again before uploading.");
    if (!response.ok) throw new Error(payload.error || "Upload failed");

    input.value = payload.path || "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    overlay.remove();
  } catch (error) {
    if (content) {
      content.innerHTML = `<p class="asset-picker__status">Upload failed. ${escapeHtml(error.message || "")}</p>`;
    }
    if (uploadInput) uploadInput.value = "";
  }
}

function initSiteSettingsAdmin() {
  const form = document.getElementById("site-settings-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const config = {
      topbarSlogan: String(data.get("topbarSlogan") || "").trim() || defaultSiteSettingsConfig.topbarSlogan,
    };
    await saveSiteSettingsConfig(config);
    renderRoute();
  });
}

function initPastorThoughtAdmin() {
  const form = document.getElementById("pastor-thought-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const config = {
      kicker: String(data.get("kicker") || "").trim() || defaultPastorThoughtConfig.kicker,
      title: String(data.get("title") || "").trim() || defaultPastorThoughtConfig.title,
      body: String(data.get("body") || "").trim() || defaultPastorThoughtConfig.body,
      author: String(data.get("author") || "").trim() || defaultPastorThoughtConfig.author,
      date: String(data.get("date") || "").trim(),
      ctaText: String(data.get("ctaText") || "").trim() || defaultPastorThoughtConfig.ctaText,
      ctaHref: String(data.get("ctaHref") || "").trim() || defaultPastorThoughtConfig.ctaHref,
    };
    await savePastorThoughtConfig(config);
    renderRoute();
  });
}

function initHeroImagesAdmin() {
  const form = document.getElementById("hero-images-form");
  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const config = {};
    Object.keys(heroImageDefaults).forEach((key) => {
      config[key] = {
        video: String(data.get(`${key}__video`) || "").trim(),
        desktopImage: String(data.get(`${key}__desktopImage`) || "").trim(),
        mobileImage: String(data.get(`${key}__mobileImage`) || "").trim(),
        desktopFocal: focusNumberToPosition(data.get(`${key}__desktopFocal`)),
        mobileFocal: focusNumberToPosition(data.get(`${key}__mobileFocal`)),
        desktopScale: scaleNumberToValue(data.get(`${key}__desktopScale`)),
        mobileScale: scaleNumberToValue(data.get(`${key}__mobileScale`)),
        desktopFit: normalizeFitMode(String(data.get(`${key}__desktopFit`) || "")),
        mobileFit: normalizeFitMode(String(data.get(`${key}__mobileFit`) || "")),
      };
    });
    await saveHeroImagesConfig(config);
    renderRoute();
  });
}

function initHeroImageEditorAdmin() {
  const form = document.getElementById("hero-image-editor-form");
  if (!form) return;
  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const key = form.dataset.heroKey;
    if (!key || !heroImageDefaults[key]) return;
    const data = new FormData(form);
    setAdminFormStatus(status, "saving", "Saving hero...");
    if (submitButton) submitButton.disabled = true;
    try {
      await saveHeroImagesConfig({
        [key]: {
          video: String(data.get("video") || "").trim(),
          desktopImage: String(data.get("desktopImage") || "").trim() || heroImageDefaults[key].desktopImage,
          mobileImage: String(data.get("mobileImage") || "").trim(),
          desktopFocal: focusNumberToPosition(data.get("desktopFocal")),
          mobileFocal: focusNumberToPosition(data.get("mobileFocal")),
          desktopScale: scaleNumberToValue(data.get("desktopScale")),
          mobileScale: scaleNumberToValue(data.get("mobileScale")),
          desktopFit: normalizeFitMode(String(data.get("desktopFit") || "")),
          mobileFit: normalizeFitMode(String(data.get("mobileFit") || "")),
        },
      });
      setAdminFormStatus(status, "success", `${heroLabel(key)} hero saved successfully. Returning to admin...`);
      window.setTimeout(() => {
        window.location.hash = "#/lpcadmin";
      }, 900);
    } catch (error) {
      setAdminFormStatus(status, "error", `Save failed: ${error.message || "Please try again."}`);
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

function setAdminFormStatus(element, state, message) {
  if (!element) return;
  element.textContent = message;
  element.dataset.state = state;
}

function goHomeAndRender() {
  if (window.location.hash === "#/home") {
    renderRoute();
    return;
  }
  window.location.hash = "#/home";
}

function refreshAfterAdminSave() {
  if (normalizeRoute().startsWith("/admin")) {
    renderRoute();
    return;
  }
  if (normalizeRoute().startsWith("/lpcadmin/hero/")) {
    window.location.hash = "#/lpcadmin";
    return;
  }
  if (normalizeRoute().startsWith("/lpcadmin")) {
    renderRoute();
    return;
  }
  goHomeAndRender();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

function applyRouteTheme(route) {
  const branch = branchCards.find((item) => route === `/branches/${item.slug}`);
  const theme = branch
    ? {
        logo: branch.logo,
        primary: branch.color,
        mid: branch.mid,
        dark: branch.dark,
        accent: branch.accent,
        soft: branch.soft,
      }
    : defaultTheme;

  const root = document.documentElement;
  root.style.setProperty("--theme-primary", theme.primary);
  root.style.setProperty("--theme-mid", theme.mid);
  root.style.setProperty("--theme-dark", theme.dark);
  root.style.setProperty("--theme-accent", theme.accent);
  root.style.setProperty("--theme-soft", theme.soft);

  const logo = document.querySelector(".brand__logo");
  if (logo) {
    logo.setAttribute("src", theme.logo);
    logo.setAttribute("alt", branch ? `${branch.churchName} logo` : "London Pentecostal Church logo");
  }

  const brand = document.querySelector(".brand");
  if (brand) {
    brand.setAttribute("aria-label", branch ? `${branch.churchName} home` : "London Pentecostal Church home");
  }

  const wordmark = document.querySelector(".brand__wordmark");
  if (wordmark) {
    const lines = branch?.wordmark || ["London", "Pentecostal", "Church"];
    wordmark.innerHTML = lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("");
  }
}

window.addEventListener("hashchange", renderRoute);
window.addEventListener("DOMContentLoaded", async () => {
  const toggle = document.getElementById("menu-toggle");
  const header = document.getElementById("site-header");
  toggle?.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  await loadHomeHeroConfig();
  await loadHeroImagesConfig();
  await loadPastorThoughtConfig();
  await loadSiteSettingsConfig();
  await loadAdminSession();
  renderRoute();
});

async function loadHomeHeroConfig() {
  try {
    const response = await fetch(`/api/home-hero?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    serverHomeHeroConfig = await response.json();
    localStorage.setItem(homeHeroStorageKey, JSON.stringify(serverHomeHeroConfig));
  } catch {
    serverHomeHeroConfig = null;
  }
}

async function loadHeroImagesConfig() {
  try {
    const response = await fetch(`/api/hero-images?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    serverHeroImagesConfig = await response.json();
  } catch {
    serverHeroImagesConfig = {};
  }
}

async function loadPastorThoughtConfig() {
  try {
    const response = await fetch(`/api/pastor-thought?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    pastorThoughtConfig = await response.json();
  } catch {
    pastorThoughtConfig = null;
  }
}

async function loadSiteSettingsConfig() {
  try {
    const response = await fetch(`/api/site-settings?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    siteSettingsConfig = await response.json();
  } catch {
    siteSettingsConfig = null;
  }
}

async function loadAdminSession() {
  try {
    const response = await fetch(`/api/admin/session?ts=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return;
    adminSession = await response.json();
  } catch {
    adminSession = { authenticated: false };
  }
}

async function saveHomeHeroConfig(config) {
  serverHomeHeroConfig = config;
  localStorage.setItem(homeHeroStorageKey, JSON.stringify(config));

  try {
    const response = await fetch("/api/home-hero", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(config),
    });
    if (response.ok) {
      serverHomeHeroConfig = await response.json();
      localStorage.setItem(homeHeroStorageKey, JSON.stringify(serverHomeHeroConfig));
    }
  } catch {
    // Local storage still updates the preview if the API is not available.
  }
}

async function saveHeroImagesConfig(config) {
  const response = await fetch("/api/hero-images", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(config),
  });
  if (!response.ok) throw new Error("Could not save hero images");
  serverHeroImagesConfig = await response.json();
}

async function savePastorThoughtConfig(config) {
  pastorThoughtConfig = config;
  const response = await fetch("/api/pastor-thought", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(config),
  });
  if (!response.ok) throw new Error("Could not publish pastor thought");
  pastorThoughtConfig = await response.json();
}

async function saveSiteSettingsConfig(config) {
  siteSettingsConfig = config;
  const response = await fetch("/api/site-settings", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(config),
  });
  if (!response.ok) throw new Error("Could not save site settings");
  siteSettingsConfig = await response.json();
  applySiteSettings();
}

async function hydrateYouTubePlayers() {
  const players = [...document.querySelectorAll(".youtube-preview[data-youtube-handle]")];
  if (!players.length) return;

  const apiKey =
    window.LPC_YOUTUBE_API_KEY ||
    localStorage.getItem("LPC_YOUTUBE_API_KEY") ||
    document.querySelector('meta[name="youtube-api-key"]')?.getAttribute("content");

  await Promise.all(
    players.map(async (player) => {
      const handle = player.dataset.youtubeHandle;
      const channelUrl = player.dataset.youtubeUrl;
      const title = player.dataset.youtubeTitle || "Branch media";

      const localVideo = await findLocalLatestVideo(handle, channelUrl);
      if (localVideo) {
        renderYouTubeVideoPreview(player, {
          title,
          channelUrl,
          video: localVideo,
          mode: localVideo.mode || "Latest video",
          autoplaySilent: player.dataset.youtubeAutoplay === "silent",
        });
        player.dataset.youtubeMode = localVideo.mode || "Latest video";
        return;
      }

      if (!apiKey) {
        renderYouTubeChannelPreview(player, {
          title,
          channelUrl,
          mode: "YouTube Channel",
          message:
            "Watch our services on YouTube",
          detail:
            "Dynamic latest/live playback needs a YouTube Data API key. This opens the exact channel supplied for this branch.",
        });
        return;
      }

      try {
        const channelId = await resolveYouTubeChannelId(handle, apiKey);
        const liveVideo = await findYouTubeVideo(channelId, apiKey, "live");
        const latestVideo = liveVideo || (await findYouTubeVideo(channelId, apiKey, "latest"));

        if (!latestVideo) {
          renderYouTubeChannelPreview(player, {
            title,
            channelUrl,
            mode: "YouTube Channel",
            message: "No public live stream or recent video was returned for this channel.",
            detail: "Open the branch channel to browse the full media collection.",
          });
          return;
        }

        const mode = liveVideo ? "Live now" : "Latest video";
        renderYouTubeVideoPreview(player, {
          title,
          channelUrl,
          video: latestVideo,
          mode,
          autoplaySilent: player.dataset.youtubeAutoplay === "silent",
        });
        player.dataset.youtubeMode = mode;
      } catch (error) {
        renderYouTubeChannelPreview(player, {
          title,
          channelUrl,
          mode: "YouTube Channel",
          message: "Could not load dynamic YouTube media.",
          detail: "Open the branch channel to watch the latest public media.",
        });
      }
    }),
  );
}

async function findLocalLatestVideo(handle, channelUrl) {
  try {
    const url = new URL("/api/youtube/latest", window.location.origin);
    url.search = new URLSearchParams({ handle, channelUrl });
    const response = await fetch(url);
    if (!response.ok) return null;
    const video = await response.json();
    return video?.id ? video : null;
  } catch (error) {
    return null;
  }
}

async function resolveYouTubeChannelId(handle, apiKey) {
  const cleanHandle = handle.replace(/^@/, "");
  const url = new URL("https://www.googleapis.com/youtube/v3/channels");
  url.search = new URLSearchParams({
    part: "id",
    forHandle: cleanHandle,
    key: apiKey,
  });

  const response = await fetch(url);
  if (!response.ok) throw new Error("Channel lookup failed");
  const data = await response.json();
  const channelId = data.items?.[0]?.id;
  if (!channelId) throw new Error("Channel not found");
  return channelId;
}

async function findYouTubeVideo(channelId, apiKey, mode) {
  const params = {
    part: "id,snippet",
    channelId,
    maxResults: "1",
    type: "video",
    key: apiKey,
  };

  if (mode === "live") {
    params.eventType = "live";
  } else {
    params.order = "date";
  }

  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.search = new URLSearchParams(params);

  const response = await fetch(url);
  if (!response.ok) throw new Error(`${mode} video lookup failed`);
  const data = await response.json();
  const item = data.items?.[0];
  if (!item?.id?.videoId) return null;
  return {
    id: item.id.videoId,
    title: item.snippet?.title || "Watch on YouTube",
    thumbnail: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.medium?.url || "",
  };
}

function renderYouTubeVideoPreview(player, { title, channelUrl, video, mode, autoplaySilent = false }) {
  if (autoplaySilent) {
    player.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${video.id}&controls=1&rel=0"
        title="${title} - ${mode}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>
      <div class="youtube-preview__hero-label">
        <span>${mode}</span>
      </div>
    `;
    return;
  }

  player.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${video.id}?controls=1&rel=0&playsinline=1"
      title="${title} - ${mode}"
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen></iframe>
  `;
}

function renderYouTubeChannelPreview(player, { channelUrl, mode, message, detail }) {
  player.innerHTML = `
    <a class="youtube-preview__button" href="${channelUrl}" target="_blank" rel="noopener" aria-label="Open YouTube channel">
      <span class="youtube-preview__shade"></span>
      <span class="youtube-play-mark">${icon("play")}</span>
      <span class="youtube-preview__text">
        <strong>${message}</strong>
        <span>${detail}</span>
      </span>
      <span class="youtube-preview__mode">${mode}</span>
    </a>
  `;
}
