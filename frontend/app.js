import { community, links, socialLinks, nextMeetup, organizers, faq } from "./data/community.js";

/**
 * Validate external/contact URLs.
 * Allows only https: and mailto: URLs; returns "" for anything else.
 */
export function sanitizeUrl(raw) {
  if (typeof raw !== "string") {
    return "";
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return "";
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "mailto:") {
      return parsed.toString();
    }
    return "";
  } catch {
    return "";
  }
}

function formatMeetupDate(dateIso) {
  if (typeof dateIso !== "string" || !dateIso.trim()) {
    return "Date to be announced";
  }
  const parsed = new Date(dateIso);
  if (Number.isNaN(parsed.getTime())) {
    return dateIso;
  }
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(parsed);
}

function applyLinkState(element, rawUrl) {
  if (!element) {
    return;
  }
  const baseLabel = element.dataset.baseLabel || element.textContent.replace(/\s*\(soon\)$/, "");
  element.dataset.baseLabel = baseLabel;

  const safeUrl = sanitizeUrl(rawUrl);
  if (!safeUrl) {
    element.removeAttribute("href");
    element.removeAttribute("target");
    element.removeAttribute("rel");
    element.setAttribute("aria-disabled", "true");
    element.setAttribute("tabindex", "-1");
    element.textContent = `${baseLabel} (soon)`;
    return;
  }

  element.setAttribute("href", safeUrl);
  element.removeAttribute("aria-disabled");
  element.removeAttribute("tabindex");
  element.textContent = baseLabel;

  if (safeUrl.startsWith("https:")) {
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener noreferrer");
  } else {
    element.removeAttribute("target");
    element.removeAttribute("rel");
  }
}

function hydrateCommunity() {
  document.querySelectorAll("[data-community-name]").forEach((el) => {
    el.textContent = community.name;
  });

  const locationEl = document.querySelector("[data-location]");
  if (locationEl) {
    locationEl.textContent = `${community.city}, ${community.region} · ${community.country}`;
  }

  const taglineEl = document.querySelector("[data-tagline]");
  if (taglineEl) {
    taglineEl.textContent = community.tagline;
  }

  const noticeEl = document.querySelector("[data-independent-notice]");
  if (noticeEl) {
    noticeEl.textContent = community.independentNotice;
  }
}

function hydrateLinks() {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (!key) {
      return;
    }
    applyLinkState(el, links[key]);
  });
}

function hydrateMeetup() {
  const container = document.querySelector("[data-meetup]");
  if (!container) {
    return;
  }

  const badgeEl = container.querySelector("[data-meetup-badge]");
  const dateEl = container.querySelector("[data-meetup-date]");
  const titleEl = container.querySelector("[data-meetup-title]");
  const venueEl = container.querySelector("[data-meetup-venue]");
  const summaryEl = container.querySelector("[data-meetup-summary]");
  const rsvpEl = container.querySelector("[data-meetup-rsvp]");

  const isScheduled = nextMeetup.status === "scheduled";

  if (badgeEl) {
    badgeEl.textContent = isScheduled ? "Status: Scheduled" : "Status: TBA";
  }
  if (dateEl) {
    dateEl.textContent = isScheduled
      ? formatMeetupDate(nextMeetup.dateIso)
      : "Date to be announced";
  }
  if (titleEl) {
    titleEl.textContent = nextMeetup.title;
  }
  if (venueEl) {
    venueEl.textContent = nextMeetup.venue;
  }
  if (summaryEl) {
    summaryEl.textContent = nextMeetup.summary;
  }
  if (rsvpEl) {
    applyLinkState(rsvpEl, isScheduled ? nextMeetup.rsvpUrl : "");
  }
}

const SOCIAL_PLATFORMS = [
  {
    key: "linkedin",
    label: "LinkedIn",
    path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
  },
  {
    key: "x",
    label: "X",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
  },
  {
    key: "googleDev",
    label: "Google Developer Profile",
    path: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.2a6.8 6.8 0 0 1 4.46 1.67l-1.82 1.82A4.25 4.25 0 0 0 7.75 12a4.25 4.25 0 0 0 7.72 2.46H12v-2.4h6.45a7.3 7.3 0 0 1 .15 1.44A6.8 6.8 0 1 1 12 5.2z"
  },
  {
    key: "email",
    label: "Email",
    path: "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"
  },
  {
    key: "instagram",
    label: "Instagram",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"
  }
];

function createSocialIcon(pathData) {
  const svgNs = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNs, "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "currentColor");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(svgNs, "path");
  path.setAttribute("d", pathData);
  svg.appendChild(path);
  return svg;
}

async function loadOrganizerLinks() {
  try {
    const mod = await import("./data/organizer-links.js");
    return mod.organizerLinks || {};
  } catch {
    return {};
  }
}

async function hydrateOrganizers() {
  const container = document.querySelector("[data-organizers]");
  if (!container) {
    return;
  }

  const extraLinks = await loadOrganizerLinks();
  container.replaceChildren();

  for (const person of organizers) {
    const card = document.createElement("article");
    card.className = "card organizer-card";

    const name = document.createElement("h3");
    name.textContent = person.name;

    const role = document.createElement("p");
    role.className = "organizer-role";
    role.textContent = person.role;

    const bio = document.createElement("p");
    bio.textContent = person.bio;

    card.append(name, role, bio);

    const personLinks = extraLinks[person.name] || {};
    const socialRow = document.createElement("div");
    socialRow.className = "organizer-social-row";

    for (const platform of SOCIAL_PLATFORMS) {
      const safeUrl = sanitizeUrl(personLinks[platform.key]);
      if (!safeUrl) {
        continue;
      }
      const link = document.createElement("a");
      link.className = "organizer-social-link";
      link.setAttribute("aria-label", `${person.name} — ${platform.label}`);
      link.setAttribute("title", platform.label);
      link.appendChild(createSocialIcon(platform.path));
      link.setAttribute("href", safeUrl);
      if (safeUrl.startsWith("https:")) {
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      }
      socialRow.appendChild(link);
    }

    if (socialRow.childElementCount > 0) {
      card.append(socialRow);
    } else {
      const safeProfile = sanitizeUrl(person.url);
      if (safeProfile) {
        const link = document.createElement("a");
        link.className = "btn-text organizer-link";
        link.textContent = "Profile";
        applyLinkState(link, safeProfile);
        card.append(link);
      }
    }

    container.append(card);
  }
}

function hydrateFaq() {
  const container = document.querySelector("[data-faq]");
  if (!container) {
    return;
  }
  container.replaceChildren();

  for (const item of faq) {
    const details = document.createElement("details");
    details.className = "faq-item";

    const summary = document.createElement("summary");
    summary.textContent = item.question;

    const answer = document.createElement("p");
    answer.textContent = item.answer;

    details.append(summary, answer);
    container.append(details);
  }
}

function setupMobileNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) {
    return;
  }

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.setAttribute("data-open", "false");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.setAttribute("data-open", String(!isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

function setupHeaderClickState() {
  const navOptions = document.querySelectorAll(".nav-list a, .nav-list .nav-option");
  if (!navOptions.length) {
    return;
  }

  navOptions.forEach((option) => {
    option.addEventListener("click", () => {
      navOptions.forEach((item) => item.removeAttribute("data-active"));
      option.setAttribute("data-active", "true");
    });
  });
}

function setupJoinModal() {
  const trigger = document.querySelector("[data-join-trigger]");
  const modal = document.querySelector("[data-join-modal]");
  const closeBtn = document.querySelector("[data-join-close]");
  const notice = document.querySelector("[data-working-notice]");
  const noticeClose = document.querySelector("[data-notice-close]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (!trigger || !modal) {
    return;
  }

  let hideTimer = null;

  const hideNotice = () => {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
    if (notice) {
      notice.hidden = true;
    }
  };

  const showNotice = () => {
    if (!notice) {
      return;
    }
    notice.hidden = false;
    if (hideTimer) {
      clearTimeout(hideTimer);
    }
    hideTimer = setTimeout(() => {
      notice.hidden = true;
      hideTimer = null;
    }, 4000);
  };

  trigger.addEventListener("click", () => {
    if (nav && navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      nav.setAttribute("data-open", "false");
    }
    hideNotice();
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      hideNotice();
      modal.close();
    });
  }

  if (noticeClose) {
    noticeClose.addEventListener("click", hideNotice);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      hideNotice();
      modal.close();
    }
  });

  modal.querySelectorAll("[data-social]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const platform = btn.getAttribute("data-social");
      const safeUrl = sanitizeUrl(platform ? socialLinks[platform] : "");
      if (safeUrl && safeUrl.startsWith("https:")) {
        window.open(safeUrl, "_blank", "noopener,noreferrer");
        return;
      }
      showNotice();
    });
  });
}

if (typeof document !== "undefined") {
  hydrateCommunity();
  hydrateLinks();
  hydrateMeetup();
  hydrateOrganizers();
  hydrateFaq();
  setupMobileNav();
  setupHeaderClickState();
  setupJoinModal();
}
