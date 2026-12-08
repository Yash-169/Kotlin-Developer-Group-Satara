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

function hydrateOrganizers() {
  const container = document.querySelector("[data-organizers]");
  if (!container) {
    return;
  }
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

    const safeProfile = sanitizeUrl(person.url);
    if (safeProfile) {
      const link = document.createElement("a");
      link.className = "btn-text organizer-link";
      link.textContent = "Profile";
      applyLinkState(link, safeProfile);
      card.append(link);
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
