/* London Pentecostal Church — shared site script.
   Volununteers: the only thing you normally need to edit here is the
   VIDEO IDs in the YT_CONFIG block below (see UPDATING-THE-SITE.md). */

/* ------------------------------------------------------------------
   YouTube configuration.
   "videoId" is the 11-character code in a YouTube link, e.g.
   https://www.youtube.com/watch?v=T5pvi10FWRY  ->  "T5pvi10FWRY"
   Paste the ID of the latest service/sermon for each church.
   If videoId is left empty (""), the page shows a "Watch on YouTube"
   panel linking to the channel instead of an embedded player.
------------------------------------------------------------------- */
var YT_CONFIG = {
  lpc: {
    channelUrl: "https://www.youtube.com/c/londonpentecostalchurch",
    videoId: "T5pvi10FWRY"
  },
  bpc: {
    channelUrl: "https://www.youtube.com/@BasildonPentecostalChurch/streams",
    videoId: ""
  },
  cpc: {
    channelUrl: "https://www.youtube.com/@ChelmsfordPentecostalChurch",
    videoId: ""
  },
  hpc: {
    channelUrl: "https://www.youtube.com/c/londonpentecostalchurch", // Harlow services stream on the main LPC channel
    videoId: ""
  },
  slpc: {
    channelUrl: "https://www.youtube.com/@SouthLondonPentecostalChurch",
    videoId: ""
  }
};

(function () {
  "use strict";

  /* Mobile navigation toggle */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector(".icon-menu").style.display = open ? "none" : "block";
      toggle.querySelector(".icon-close").style.display = open ? "block" : "none";
    });
    // Close the menu when a link is chosen (mobile)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("open")) toggle.click();
    });
  }

  /* Mark the current page in the nav */
  var here = location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    var path = a.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
    if (path === here) a.setAttribute("aria-current", "page");
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* YouTube embeds: any element like
       <div data-youtube="lpc"></div>
     becomes an embedded player (if a videoId is configured) or a
     branded "Watch on YouTube" link panel. Embeds are click-to-load
     so no YouTube cookies/scripts load until the visitor opts in. */
  document.querySelectorAll("[data-youtube]").forEach(function (slot) {
    var key = slot.getAttribute("data-youtube");
    var cfg = YT_CONFIG[key];
    if (!cfg) return;
    slot.classList.add("video-frame");

    if (cfg.videoId) {
      var poster = document.createElement("button");
      poster.type = "button";
      poster.setAttribute("aria-label", "Play video");
      poster.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;border:0;cursor:pointer;color:#fff;" +
        "display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.8rem;" +
        "background:radial-gradient(70% 60% at 50% 30%,rgba(18,59,122,.85),rgba(6,18,41,.97)),url('https://i.ytimg.com/vi/" +
        cfg.videoId + "/hqdefault.jpg') center/cover;font-family:inherit;";
      poster.innerHTML =
        '<span style="width:72px;height:72px;border-radius:50%;background:#D4AF37;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 30px rgba(0,0,0,.45)">' +
        '<svg width="28" height="28" viewBox="0 0 24 24" fill="#0A1D3A" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' +
        '<span style="font-weight:600">Play the latest service</span>';
      poster.addEventListener("click", function () {
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + cfg.videoId + "?autoplay=1&rel=0";
        iframe.title = "YouTube video player";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        slot.replaceChildren(iframe);
      });
      slot.replaceChildren(poster);
    } else {
      var panel = document.createElement("a");
      panel.href = cfg.channelUrl;
      panel.target = "_blank";
      panel.rel = "noopener";
      panel.style.cssText =
        "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;" +
        "gap:.8rem;color:#fff;text-decoration:none;text-align:center;padding:1rem;" +
        "background:radial-gradient(70% 60% at 50% 30%,rgba(18,59,122,.7),rgba(6,18,41,.97));";
      panel.innerHTML =
        '<span style="width:64px;height:64px;border-radius:50%;background:#FF0000;display:flex;align-items:center;justify-content:center">' +
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' +
        '<span style="font-weight:600">Watch our services on YouTube</span>' +
        '<span style="font-size:.85rem;opacity:.75">Opens our channel in a new tab</span>';
      slot.replaceChildren(panel);
    }
  });
})();
