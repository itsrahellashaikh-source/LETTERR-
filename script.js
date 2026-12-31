/* =====================================================================
   A LITTLE LETTER FOR BUDDY — 2027
   Interactive 3D Envelope Opening & Vintage Atmospheric Effects
   ===================================================================== */

(function () {
  "use strict";

  const body = document.body;
  const envelope = document.getElementById("envelope-wrapper");
  const hint = document.getElementById("envelope-hint");
  const overlay = document.getElementById("letter-overlay");
  const backdrop = document.getElementById("letter-backdrop");
  const closeBtn = document.getElementById("close-letter-btn");
  const letterPaper = document.getElementById("letter-paper");
  const letterScroll = document.getElementById("letter-scroll");
  const starsLayer = document.getElementById("stars-layer");
  const petalsLayer = document.getElementById("petals-layer");

  let isOpen = false;
  let isAnimating = false;
  const timers = [];

  function scheduleStep(fn, delay) {
    const id = window.setTimeout(fn, delay);
    timers.push(id);
    return id;
  }

  function clearScheduled() {
    while (timers.length) {
      window.clearTimeout(timers.pop());
    }
  }

  /* -------------------------------------------------------------------
     Open Envelope Choreography
     1. Fade hint & dissolve wax seal
     2. Rotate top triangular flap backwards (3D rotateX 180deg)
     3. Drop flap behind sliding letter, slide lace-edged letter upward
     4. Smoothly enlarge letter into full scrollable vintage reading view
     ------------------------------------------------------------------- */
  function openEnvelope() {
    if (isAnimating || isOpen) return;
    isAnimating = true;
    clearScheduled();

    body.classList.remove("state-closed");
    body.classList.add("state-opening");
    envelope.setAttribute("aria-expanded", "true");
    hint.classList.add("hidden");

    // Step 1: Wax seal gently lifts and fades away
    envelope.classList.add("seal-gone");

    // Step 2: Rotate top triangular flap backwards in 3D perspective
    scheduleStep(() => {
      envelope.classList.add("flap-open");
    }, 260);

    // Step 3: Put open flap behind the letter & slide the letter up
    scheduleStep(() => {
      envelope.classList.add("flap-behind");
      envelope.classList.add("letter-rising");
    }, 920);

    // Step 4: Bring the rising letter in front as it leaves the envelope pocket
    scheduleStep(() => {
      envelope.classList.add("letter-front");
    }, 1360);

    // Step 5: Smoothly enlarge into the complete readable vintage letter
    scheduleStep(() => {
      letterScroll.scrollTop = 0;
      overlay.classList.add("visible");
      overlay.setAttribute("aria-hidden", "false");
      body.classList.remove("state-opening");
      body.classList.add("state-open");
    }, 1580);

    // Unlock interaction once reveal transition settles
    scheduleStep(() => {
      isOpen = true;
      isAnimating = false;
      letterPaper.focus({ preventScroll: true });
    }, 2350);
  }

  /* -------------------------------------------------------------------
     Close Letter Choreography (reverses smoothly to sealed envelope)
     ------------------------------------------------------------------- */
  function closeLetter() {
    if (isAnimating || !isOpen) return;
    isAnimating = true;
    clearScheduled();

    // Step 1: Fold letter view back down toward the envelope
    overlay.classList.remove("visible");
    overlay.setAttribute("aria-hidden", "true");
    body.classList.remove("state-open");
    body.classList.add("state-opening");

    // Step 2: Slide letter back into the envelope pocket
    scheduleStep(() => {
      envelope.classList.remove("letter-front");
      envelope.classList.remove("letter-rising");
    }, 460);

    // Step 3: Bring flap forward and close it in 3D
    scheduleStep(() => {
      envelope.classList.remove("flap-behind");
      envelope.classList.remove("flap-open");
    }, 980);

    // Step 4: Re-stamp the wax seal and restore the prompt
    scheduleStep(() => {
      envelope.classList.remove("seal-gone");
      hint.classList.remove("hidden");
      envelope.setAttribute("aria-expanded", "false");
      body.classList.remove("state-opening");
      body.classList.add("state-closed");
    }, 1680);

    // Unlock interaction once closed
    scheduleStep(() => {
      isOpen = false;
      isAnimating = false;
      envelope.focus({ preventScroll: true });
    }, 2120);
  }

  // Click and keyboard interactions
  envelope.addEventListener("click", openEnvelope);
  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnvelope();
    }
  });

  closeBtn.addEventListener("click", closeLetter);
  backdrop.addEventListener("click", closeLetter);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen && !isAnimating) {
      closeLetter();
    }
  });

  /* -------------------------------------------------------------------
     Ambient Vintage Twinkling Stars
     ------------------------------------------------------------------- */
  function createStars() {
    if (!starsLayer) return;
    const starPositions = [
      { top: "9%", left: "14%", size: 14, dur: 4.2, delay: 0.2 },
      { top: "14%", left: "44%", size: 10, dur: 5.1, delay: 1.5 },
      { top: "12%", left: "72%", size: 16, dur: 4.7, delay: 0.8 },
      { top: "24%", left: "86%", size: 11, dur: 5.5, delay: 2.1 },
      { top: "30%", left: "26%", size: 12, dur: 4.9, delay: 1.1 },
      { top: "22%", left: "63%", size: 10, dur: 3.9, delay: 2.7 },
      { top: "54%", left: "31%", size: 11, dur: 5.3, delay: 0.5 },
      { top: "68%", left: "24%", size: 14, dur: 4.5, delay: 1.9 },
      { top: "74%", left: "66%", size: 13, dur: 4.8, delay: 0.4 },
      { top: "82%", left: "45%", size: 15, dur: 5.6, delay: 2.4 },
      { top: "88%", left: "18%", size: 10, dur: 4.3, delay: 1.3 },
      { top: "86%", left: "79%", size: 12, dur: 5.0, delay: 2.9 },
      { top: "42%", left: "92%", size: 11, dur: 4.4, delay: 0.9 },
      { top: "46%", left: "6%", size: 12, dur: 5.2, delay: 1.7 }
    ];

    const svgNS = "http://www.w3.org/2000/svg";
    starPositions.forEach((s) => {
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.classList.add("vintage-star");
      svg.style.top = s.top;
      svg.style.left = s.left;
      svg.style.width = `${s.size}px`;
      svg.style.height = `${s.size}px`;
      svg.style.setProperty("--twinkle-dur", `${s.dur}s`);
      svg.style.setProperty("--twinkle-delay", `${s.delay}s`);

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M12 1.5L13.7 9.6L21.8 12L13.7 14.4L12 22.5L10.3 14.4L2.2 12L10.3 9.6L12 1.5Z"
      );
      path.setAttribute("fill", "#FFF0D9");
      svg.appendChild(path);
      starsLayer.appendChild(svg);
    });
  }

  /* -------------------------------------------------------------------
     Gentle Floating Pink Tulip Petals
     ------------------------------------------------------------------- */
  function createPetals() {
    if (!petalsLayer) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const petalConfigs = [
      { left: "12%", size: 16, dur: 17, delay: -2, sway: 38, endX: -18, opacity: 0.72, fill: "#E7AAB6" },
      { left: "28%", size: 14, dur: 20, delay: -9, sway: -32, endX: 24, opacity: 0.65, fill: "#D98D9C" },
      { left: "48%", size: 18, dur: 18, delay: -5, sway: 46, endX: -22, opacity: 0.6, fill: "#F0C3CC" },
      { left: "64%", size: 15, dur: 21, delay: -14, sway: -40, endX: 20, opacity: 0.7, fill: "#E39DAA" },
      { left: "78%", size: 17, dur: 16, delay: -7, sway: 28, endX: -28, opacity: 0.76, fill: "#D98D9C" },
      { left: "90%", size: 13, dur: 19, delay: -12, sway: -26, endX: -12, opacity: 0.62, fill: "#EFC0CA" },
      { left: "36%", size: 15, dur: 22, delay: -17, sway: 34, endX: -14, opacity: 0.56, fill: "#E5A5B2" },
      { left: "8%", size: 14, dur: 23, delay: -11, sway: 44, endX: 16, opacity: 0.6, fill: "#F2CBD3" }
    ];

    const svgNS = "http://www.w3.org/2000/svg";
    petalConfigs.forEach((p) => {
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 28 36");
      svg.classList.add("floating-petal");
      svg.style.left = p.left;
      svg.style.setProperty("--petal-size", `${p.size}px`);
      svg.style.setProperty("--petal-dur", `${p.dur}s`);
      svg.style.setProperty("--petal-delay", `${p.delay}s`);
      svg.style.setProperty("--petal-sway", `${p.sway}px`);
      svg.style.setProperty("--petal-end-x", `${p.endX}px`);
      svg.style.setProperty("--petal-opacity", `${p.opacity}`);

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M14 2C21 7 26 16 23 25C20.5 31.5 14 34 14 34C14 34 7.5 31.5 5 25C2 16 7 7 14 2Z"
      );
      path.setAttribute("fill", p.fill);

      const vein = document.createElementNS(svgNS, "path");
      vein.setAttribute("d", "M14 6C13.5 15 13.8 24 14 31");
      vein.setAttribute("stroke", "rgba(255,244,246,0.52)");
      vein.setAttribute("stroke-width", "0.9");
      vein.setAttribute("stroke-linecap", "round");

      svg.appendChild(path);
      svg.appendChild(vein);
      petalsLayer.appendChild(svg);
    });
  }

  /* -------------------------------------------------------------------
     Interactive Flip Cards (tap/click toggle for mobile & keyboard)
     Hover flips automatically on desktop via CSS; never triggers envelope.
     ------------------------------------------------------------------- */
  function initFlipCards() {
    const cards = document.querySelectorAll(".flip-card");
    cards.forEach((card) => {
      function toggleCard(event) {
        event.stopPropagation();
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      }

      card.addEventListener("click", toggleCard);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleCard(event);
        }
      });
    });
  }

  /* -------------------------------------------------------------------
     Second Scrapbook Section: Six Reminder Flip Cards + Scroll Reveal
     (Completely isolated from envelope & letter animations)
     ------------------------------------------------------------------- */
  function initRemindersSection() {
    const remCards = document.querySelectorAll(".rem-flip-card");
    remCards.forEach((card) => {
      function toggleReminderCard(event) {
        event.stopPropagation();
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      }

      card.addEventListener("click", toggleReminderCard);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggleReminderCard(event);
        }
      });
    });

    // Jump button at the bottom of the letter closes the letter smoothly & scrolls to reminders
    const jumpBtn = document.getElementById("jump-to-reminders-btn");
    const remindersSection = document.getElementById("reminders-section");
    if (jumpBtn && remindersSection) {
      jumpBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (isOpen && !isAnimating) {
          closeLetter();
          window.setTimeout(() => {
            remindersSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 680);
        } else {
          remindersSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    // One-time gentle scroll reveal using IntersectionObserver
    const revealTargets = document.querySelectorAll(".rem-reveal");
    if (!revealTargets.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      revealTargets.forEach((el) => el.classList.add("rem-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delayIdx = el.classList.contains("rem-flip-card")
            ? Array.from(remCards).indexOf(el)
            : 0;
          el.style.transitionDelay = `${delayIdx * 95}ms`;
          el.classList.add("rem-visible");
          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  }

  initFlipCards();
  initRemindersSection();
  createStars();
  createPetals();
})();
