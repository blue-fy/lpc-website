const branchCards = [
  {
    slug: "chadwell-heath",
    name: "Chadwell Heath",
    subtitle: "Mother Church",
    tag: "Mother Church",
    logo: "./assets/images/brand/normalized/lpc-logo.png",
    color: "#d71d1d",
    dark: "#5f0808",
    mid: "#a80f0f",
    accent: "#f4bd3e",
    soft: "#fff0ec",
    summary: "327 High Road, Chadwell Heath, Romford, Essex RM6 6PP",
  },
  {
    slug: "chelmsford",
    name: "Chelmsford",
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
  primary: "#d71d1d",
  mid: "#a80f0f",
  dark: "#5f0808",
  accent: "#f4bd3e",
  soft: "#fff0ec",
};

const defaultHomeHeroConfig = {
  video: "",
  poster: "./assets/images/derived/hero-crowd-plain.jpg",
  focal: "center 42%",
  mobileFocal: "center 38%",
  label: "Regular church events",
  title: "LPC worship, baptism, prayer, and fellowship",
};

const homeHeroStorageKey = "LPC_HOME_HERO_CONFIG";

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
    image: "./assets/images/team/sam-john.jpg",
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
      label: "Watch Sermons",
      title: "Watch every LPC branch collection in one place.",
      copy:
        "Choose a branch collection, watch the latest live-tab video, and follow the right church media channels from one page.",
      image: "./assets/images/derived/watch-hero.jpg",
      actions: [["Plan Your Visit", "#/plan-your-visit", "btn--outline"]],
      body: renderWatchHub(),
    }),
  "/admin/home-hero": renderHomeHeroAdmin,
  "/contact": () =>
    renderSubPage({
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
  const label = config.label || defaultHomeHeroConfig.label;
  const title = config.title || defaultHomeHeroConfig.title;

  return `
    <div class="hero__media hero__media--video" style="--hero-focal:${escapeAttribute(focal)}; --hero-mobile-focal:${escapeAttribute(mobileFocal)};">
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
  const configured = window.LPC_HOME_HERO_CONFIG || localStorage.getItem(homeHeroStorageKey);
  if (!configured) return { ...defaultHomeHeroConfig };

  try {
    const parsed = typeof configured === "string" ? JSON.parse(configured) : configured;
    return { ...defaultHomeHeroConfig, ...parsed };
  } catch {
    return { ...defaultHomeHeroConfig };
  }
}

function videoType(url) {
  const cleanUrl = url.split("?")[0].toLowerCase();
  if (cleanUrl.endsWith(".webm")) return "video/webm";
  if (cleanUrl.endsWith(".mov")) return "video/quicktime";
  return "video/mp4";
}

function renderHomeHeroAdmin() {
  const config = getHomeHeroConfig();
  return `
    <article class="page">
      <section class="section section--tight section--admin-hero">
        <div class="container admin-hero">
          <div class="admin-hero__intro">
            <p class="section-label">Home Hero Control</p>
            <h1 class="section-title">Update the looping church event hero</h1>
            <p class="section-copy">Use a short direct MP4 or WebM file for a clean Lifepoint-style repeating hero. Social posts should feed the media sections; this hero needs a controlled video file so baptism, worship, or prayer moments stay correctly framed.</p>
          </div>
          <form class="admin-form" id="home-hero-form">
            <label>Video URL
              <input name="video" type="url" value="${escapeAttribute(config.video || "")}" placeholder="https://.../baptism-hero.mp4">
              <span>Use a direct .mp4 or .webm file. Leave blank to use the poster image.</span>
            </label>
            <label>Poster Image URL
              <input name="poster" type="text" value="${escapeAttribute(config.poster || "")}" placeholder="./assets/images/derived/hero-crowd-plain.jpg">
            </label>
            <label>Desktop Focus
              <input name="focal" type="text" value="${escapeAttribute(config.focal || "")}" placeholder="center 42%">
              <span>Examples: center 42%, 58% center, left 35%.</span>
            </label>
            <label>Mobile Focus
              <input name="mobileFocal" type="text" value="${escapeAttribute(config.mobileFocal || "")}" placeholder="center 38%">
            </label>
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
        </div>
      </section>
      ${renderFooter()}
    </article>
  `;
}

function renderSubPage({ label, title, copy, image, actions = [], body }) {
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
          <div class="subhero__media">
            <img src="${image}" alt="${label}">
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
    label: branch.name,
    title: `${branch.name} branch`,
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
      ${renderSocialSection(source, branch.name)}
    `,
  });
}

function renderBranchHeroMedia(branch, image, source) {
  if (source?.youtubeHandle) {
    return `
      <div class="youtube-preview youtube-preview--hero" data-youtube-handle="${source.youtubeHandle}" data-youtube-url="${source.youtubeUrl}" data-youtube-title="${source.title}" data-youtube-autoplay="silent">
        <div class="youtube-player__status">
          <span class="youtube-play-mark">${icon("play")}</span>
          <h3>Loading ${branch.name} media</h3>
          <p>Preparing the latest Live tab video.</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="branch-hero-social">
      <img src="${image}" alt="${branch.name} church family">
      <div>
        <span class="youtube-play-mark">${socialIcon("Facebook")}</span>
        <h3>${branch.name} video channel launching soon</h3>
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
        label: branch.name,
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
                <article class="branch-card" style="--branch-color:${branch.color}">
                  ${branch.tag ? `<span class="branch-card__tag">${branch.tag}</span>` : ""}
                  <img src="${branch.logo}" alt="${branch.name} logo">
                  <h3>${branch.name}</h3>
                  <p>${branch.subtitle}</p>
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
  const render = routes[route];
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
  window.scrollTo({ top: 0, behavior: "instant" });
  initHomeHeroAdmin();
  hydrateYouTubePlayers();
}

function initHomeHeroAdmin() {
  const form = document.getElementById("home-hero-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const config = {
      video: String(data.get("video") || "").trim(),
      poster: String(data.get("poster") || "").trim() || defaultHomeHeroConfig.poster,
      focal: String(data.get("focal") || "").trim() || defaultHomeHeroConfig.focal,
      mobileFocal: String(data.get("mobileFocal") || "").trim() || defaultHomeHeroConfig.mobileFocal,
      label: String(data.get("label") || "").trim() || defaultHomeHeroConfig.label,
      title: String(data.get("title") || "").trim() || defaultHomeHeroConfig.title,
    };
    localStorage.setItem(homeHeroStorageKey, JSON.stringify(config));
    window.location.hash = "#/home";
  });

  form.querySelector("[data-reset-home-hero]")?.addEventListener("click", () => {
    localStorage.removeItem(homeHeroStorageKey);
    window.location.hash = "#/home";
  });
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
    logo.setAttribute("alt", branch ? `${branch.name} logo` : "London Pentecostal Church logo");
  }
}

window.addEventListener("hashchange", renderRoute);
window.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const header = document.getElementById("site-header");
  toggle?.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  renderRoute();
});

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
    <button class="youtube-preview__button" type="button" aria-label="Play ${video.title}">
      ${video.thumbnail ? `<img src="${video.thumbnail}" alt="">` : ""}
      <span class="youtube-preview__shade"></span>
      <span class="youtube-play-mark">${icon("play")}</span>
      <span class="youtube-preview__text">
        <strong>${mode}</strong>
        <span>${video.title}</span>
      </span>
    </button>
  `;

  player.querySelector("button")?.addEventListener("click", () => {
    player.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0"
        title="${title} - ${mode}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>
    `;
  });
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
