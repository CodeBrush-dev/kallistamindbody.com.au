// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.kallistamindbody.com.au",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.kallistamindbody.com.au/","title_tag":"Acupuncture & Somatic Therapy Dandenongs | Kallista Mind-Body","meta_description":"Holistic acupuncture, somatic therapy, trauma therapy and mind-body medicine in the Dandenongs. Support for stress, pain, women’s health and nervous system regulation."},{"page_url":"https://www.kallistamindbody.com.au/team-4","title_tag":"Acupuncture & Trauma Therapy Dandenongs | Kallista Mind-Body","meta_description":"Meet our acupuncture, somatic and trauma therapy team in the Dandenongs. Experienced TCM, spinal energetics, massage and nervous system regulation practitioners."},{"page_url":"https://www.kallistamindbody.com.au/aboutourservices","title_tag":"Mind-Body & Somatic Therapy Dandenongs | Kallista Mind-Body","meta_description":"Acupuncture, traditional Chinese medicine, somatic trauma therapy, women’s health, relaxation massage and spinal energetics services in the Dandenongs."},{"page_url":"https://www.kallistamindbody.com.au/about-7","title_tag":"Somatic & Trauma Therapy Dandenongs | Kallista Mind-Body","meta_description":"View pricing for acupuncture, somatic trauma therapy, spinal energetics and relaxation massage in the Dandenongs. Tailored mind-body medicine sessions and packages."},{"page_url":"https://www.kallistamindbody.com.au/events","title_tag":"Nervous System Regulation Dandenongs | Kallista Mind-Body","meta_description":"Events and programs in the Dandenongs focused on nervous system regulation, somatic practices and support for neurodivergent teen girls and their wellbeing."},{"page_url":"https://www.kallistamindbody.com.au/general-6","title_tag":"Child Safe Policy | Savvy & Sassy Kallista Mind-Body","meta_description":"Savvy & Sassy Child Safe Policy for neurodivergent teen support programs in the Dandenongs. Our commitment to safety, inclusion and wellbeing for young people."},{"page_url":"https://www.kallistamindbody.com.au/about-5","title_tag":"Nervous System Regulation Resources | Kallista Mind-Body","meta_description":"Free 3 Minds Meditation and HeartMath resources to support nervous system regulation, calm, improved sleep and mind-body wellbeing in the Dandenongs and beyond."},{"page_url":"https://www.kallistamindbody.com.au/art-of-touch-cards","title_tag":"Somatic Therapy for Couples Dandenongs | Kallista Mind-Body","meta_description":"Art of Touch somatic therapy cards for couples. Trauma-informed practices for intimacy, embodiment, safety and nervous system regulation at home."},{"page_url":"https://www.kallistamindbody.com.au/shop","title_tag":"Mind-Body Medicine Shop Dandenongs | Kallista Mind-Body","meta_description":"Shop Art of Touch cards, HeartMath sensors and online somatic trauma therapy and feminine embodiment sessions from Kallista Mind-Body Medicine."}],"keywords":["Acupuncture Dandenongs","Somatic Therapy Dandenongs","Traditional Chinese Medicine Dandenongs","Trauma Therapy Dandenongs","Mind-Body Medicine Dandenongs","Women's Health Dandenongs","TCM Herbal Medicine Dandenongs","Relaxation Massage Dandenongs","Nervous System Regulation Dandenongs","Spinal Energetics Dandenongs"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.kallistamindbody.com.au/#clinic",
  "name": "Kallista Mind-Body Medicine",
  "description": "Kallista Mind-Body Medicine is an acupuncture and somatic therapy clinic in the Dandenong Ranges, offering acupuncture, Traditional Chinese Medicine, somatic experiencing trauma therapy, TRE\u00ae, spinal energetics, Lomi Lomi massage, counseling, Reiki and embodiment coaching.",
  "url": "https://www.kallistamindbody.com.au/",
  "image": "https://static.wixstatic.com/media/81d9fd_8229cbfc2e824ff49cdebfb46fa4b542~mv2.png/v1/fill/w_202,h_130,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/81d9fd_8229cbfc2e824ff49cdebfb46fa4b542~mv2.png",
  "logo": "https://static.wixstatic.com/media/81d9fd_8229cbfc2e824ff49cdebfb46fa4b542%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/81d9fd_8229cbfc2e824ff49cdebfb46fa4b542%7Emv2.png",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "87 Monbulk Rd",
    "addressLocality": "Kallista",
    "addressRegion": "VIC",
    "postalCode": "3791",
    "addressCountry": "AU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -37.883,
    "longitude": 145.367
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Dandenong Ranges, Victoria, Australia"
  },
  "foundingDate": "2006",
  "medicalSpecialty": [
    "Acupuncture",
    "PainManagement",
    "MentalHealth",
    "WomenHealth"
  ],
  "priceRange": "$$",
  "sameAs": [
    "https://www.facebook.com",
    "https://www.instagram.com"
  ],
  "potentialAction": {
    "@type": "ReserveAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://www.kallistamindbody.com.au/",
      "inLanguage": "en-AU",
      "actionPlatform": [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform"
      ]
    },
    "result": {
      "@type": "Reservation",
      "name": "Book an appointment online at Kallista Mind-Body Medicine"
    }
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Acupuncture & Traditional Chinese Medicine",
      "description": "Comprehensive acupuncture and Traditional Chinese Medicine sessions including consultation, massage or cupping, acupuncture or needle-free laser, infra-red heat therapy, and touch-work for deep relaxation and healing.",
      "areaServed": "Dandenong Ranges, Victoria, Australia",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Somatic Experiencing\u00ae Trauma Therapy",
      "description": "Somatic Experiencing\u00ae trauma therapy with focus on nervous system regulation, body mindfulness, and trauma resolution. Available in-person at the clinic or online via Zoom.",
      "areaServed": "Victoria, Australia",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Spinal Energetics",
      "description": "Energy-based bodywork combining breath, touch, and energetic techniques to awaken and balance energy in the spine, chakras and nervous system, supporting release of chronic tension and trauma.",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Lomi Lomi Massage",
      "description": "Hawaiian Lomi Lomi massage using long, flowing strokes, gentle stretching and joint movement to relieve tension, promote circulation, and support emotional release and deep relaxation.",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Counseling",
      "description": "Holistic counseling sessions supporting physical, emotional and spiritual healing, offered as stand-alone sessions or combined with acupuncture for deeper integration.",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "TRE\u00ae Trauma Releasing Exercises",
      "description": "Guided TRE\u00ae sessions teaching neurogenic tremor exercises to release tension and stress from the body, supporting relaxation, sleep and improved nervous system regulation.",
      "availability": "https://schema.org/InStock"
    },
    {
      "@type": "Offer",
      "name": "Reiki & Energy Healing",
      "description": "Reiki energy healings, intuitive readings and holistic energy work to support relaxation, emotional release and spiritual wellbeing.",
      "availability": "https://schema.org/InStock"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
