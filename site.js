(() => {
  "use strict";

  const screenshots = [
    ["1-settings.jpg", "Setup — folders, saved access, offline-warning and notification controls", 1200, 488],
    ["1.2-settings.jpg", "Setup — notifications, Automatic Library Index, saved index and diagnostics", 1200, 494],
    ["2-library-dashboard.jpg", "Library Dashboard — scan depth, Library Index and technical categories", 1200, 817],
    ["3-library-dashboard-result.jpg", "Library Dashboard — overview results and category filters", 1200, 819],
    ["3.1-library-dashboard-result.jpg", "Library Dashboard — review a filtered result", 1200, 818],
    ["3.2-library-dashboard-result.jpg", "Library Dashboard — Cloud / no local path result", 1200, 817],
    ["3.3-library-dashboard-result.jpg", "Library Dashboard — Music.app info outdated and targeted refresh", 1200, 819],
    ["3.4-library-dashboard-result.jpg", "Library Dashboard — Comments review and Clear Comments", 1200, 818],
    ["3.5-library-dashboard-empty-artist.jpg", "Library Dashboard — Empty artist filter with the affected tracks isolated for review", 1200, 677],
    ["3.6-library-dashboard-empty-artistfix.jpg", "Edit Music.app Tags — explicit metadata editor for a selected Dashboard result", 1200, 677],
    ["4-library-map-result.jpg", "Library Map — repeated tracks and playlist relationships", 1200, 818],
    ["5-playlist-duplicate-result.jpg", "Playlist Duplicates — repeated entries inside one playlist", 1200, 816],
    ["6-playlist-duplicate-edit.jpg", "Playlist Duplicates — explicit cleanup confirmation", 1200, 818],
    ["7-library-duplicates.jpg", "Library Duplicates — record groups, preferred keeper disk and playlist usage", 1200, 705],
    ["7.1-library-duplicates.jpg", "Library Duplicates — KEEP/REMOVE records, guided merge and file actions", 1200, 522],
    ["7.2-library-duplicates.jpg", "Library Duplicates — Batch Consolidate keeper review and confirmation", 1200, 944],
    ["8-health-check.jpg", "Health Check — album completeness and numbering results", 1200, 703],
    ["8.1-health-check.jpg", "Health Check — Choose Health Checks for the entire library", 1200, 703],
    ["8.3-health-check.jpg", "Health Check — individual diagnostic options", 1200, 914],
    ["8.6-health-check.jpg", "Health Check — selected playlist checks", 1200, 703],
    ["8.5-health-check.jpg", "Health Check — physical folder checks", 1200, 704],
    ["8.4-health-check.jpg", "Health Check — exact Artist — Album selection", 1200, 703],
    ["8.2-health-check.jpg", "Health Check — explicit Track / Disc numbering cleanup", 696, 824],
    ["9-artwork-check.jpg", "Artwork Check — missing-cover workflow", 1200, 819],
    ["10-repair-convert-format.jpg", "Repair / Convert — source and output options", 1200, 671],
    ["11-repair-convert-format.jpg", "Repair / Convert — profiles, normalization and original handling", 1200, 819],
    ["12-repair-convert-format.jpg", "Repair / Convert — queue and conversion status", 1200, 820],
    ["12.1-repair-convert-gain.jpg", "Audio Gain — measured results and five calculation modes", 1200, 729],
    ["12.2-repair-convert-gain.jpg", "Audio Gain — explicit original-file replacement confirmation", 1200, 729],
    ["12.3-repair-convert-gain.jpg", "Audio Gain — verified batch results", 1200, 728],
    ["13-playlist-compare.jpg", "Playlist Compare — compare two playlists", 1200, 816],
    ["14-track-usage.jpg", "Track Usage — where a track is used", 1200, 816],
    ["15-file-maintenance.jpg", "File Maintenance — current toolbar and scan controls", 1200, 689],
    ["15.1-file-maintenance-result.jpg", "File Maintenance — hidden-tag results with exact field review", 1200, 675],
    ["15.2-file-maintenance-process.jpg", "File Maintenance — dedicated M4A Encoded with (©too) review panel", 1200, 689],
    ["16-repair-convert-vinyl-decklinker.jpg", "Repair / Convert — Vinyl De-click controls", 1200, 729],
    ["17-quality-duplicates.jpg", "Quality Duplicates — unified matches, A/B Compare, Waveform Compare, Spectrogram Compare and Find Both", 1200, 707],
    ["17.1-quality-duplicates.jpg", "A/B Duplicate Compare — overlaid line spectra for two physical versions", 1200, 732],
    ["17.2-quality-duplicates.jpg", "A/B Duplicate Compare — paired spectrum bars for two physical versions", 1200, 732],
    ["18-shuffle-builder.jpg", "Shuffle Builder — anti-repeat playlist rules", 1200, 816],
    ["19.1-audio-inspector-more-info.jpg", "Audio Inspector — Single File, full-track measurements and frequency profile", 1200, 729],
    ["19-audio-inspector-lossless.jpg", "Audio Inspector — Single File spectrogram and signal details", 1200, 729],
    ["20.0.1.-audio-inspector-compare-ab.jpg", "Audio Inspector — Compare A/B: two recordings and spectrograms", 1200, 728],
    ["19.1-audio-inspector-more-info2.jpg", "Audio Inspector — Compare A/B detailed measurements and frequency profile", 1200, 730],
    ["20.0.2.-audio-inspector-compare-waveform.jpg", "Audio Inspector — Waveforms: shared-scale full-track A/B", 1200, 728],
    ["20.1-audio-inspector-dr.jpg", "Audio Inspector — Album DR", 1200, 707],
    ["20.0.3.-audio-inspector-balance.jpg", "Audio Inspector — Stereo Balance scan and correction", 1200, 729],
    ["20.0.3.-audio-inspector-audiointegrity.jpg", "Audio Inspector — Audio Integrity and verified stream repair", 1200, 729],
    ["21-file-search-result.jpg", "File Search — physical file results", 1200, 818],
    ["22-Audio-Authenticity-Analyzer.jpg", "Audio Authenticity Analyzer — results with mini-spectra", 1200, 729],
    ["24-live-spectrum-options.jpg", "ORIGINAL — Spectrum Appearance and waveform controls", 1200, 630],
    ["24.1-live-spectrum-options.jpg", "ORIGINAL — Spectrum Colors customization", 1200, 652],
    ["25-live-spectrum.jpg", "ORIGINAL — live spectrum and full-track waveform", 1200, 676],
    ["26-live-spectrum-classic.jpg", "Live Spectrum Player — Classic skin with hardware-style analyzer controls", 1200, 676],
    ["26-live-spectrum-classic-queue.jpg", "Classic Live Spectrum — Current Queue over the analyzer", 1200, 674],
    ["27-live-spectrum-classic-artist.jpg", "Classic Live Spectrum — Track Card with artwork and playback metadata", 1200, 677],
    ["28-live-spectrum-classic-playlist.jpg", "Classic Live Spectrum — Music.app playlist tree opened over the analyzer", 1200, 678],
    ["29-mini-player.jpg", "Elektronika Mini Player — compact stereo level meters and playback controls", 1200, 325],
    ["30-glass-plyer.jpg", "Glass Live Spectrum — LIVE field with Floor Glow and Glow Drop", 1200, 676],
    ["30.1-glass-plyer.jpg", "Glass — alternate LIVE look", 1200, 676],
    ["31-glass-plyer.jpg", "Glass Live Spectrum — LIVE field over the structural grid floor", 1200, 677],
    ["32-glass-plyer.jpg", "Glass Live Spectrum — close LIVE view with a dense filled-prism field", 1200, 678],
    ["33-glass-plyer.jpg", "Glass Live Spectrum — WAVE mode with recent spectrum history extending through depth", 1200, 677],
    ["34-glass-plyer.jpg", "Glass Live Spectrum — WAVE mode from an oblique side view", 1200, 675],
    ["35-glass-plyer.jpg", "Glass Live Spectrum — WAVE presentation with the separate Floor EQ enabled", 1200, 677],
    ["36-glass-plyer.jpg", "Glass Live Spectrum — OUTLINE presentation on the structural grid", 1200, 679],
    ["36.1-glass-plyer.jpg", "Glass — ROWS OUTLINE", 1200, 674],
    ["37-glass-plyer.jpg", "Glass Live Spectrum — restrained LIVE presentation with transparent prism depth", 1200, 554]
  ].map(([file, title, width, height]) => ({ file, title, width, height }));

  const revision = "20261123duplicates";
  const updatedShots = new Set(["17-quality-duplicates.jpg", "24-live-spectrum-options.jpg", "24.1-live-spectrum-options.jpg", "25-live-spectrum.jpg"]);
  const release298Shots = new Set(["8-health-check.jpg", "8.1-health-check.jpg", "12.1-repair-convert-gain.jpg", "12.2-repair-convert-gain.jpg", "12.3-repair-convert-gain.jpg", "22-Audio-Authenticity-Analyzer.jpg"]);
  const audioWorkflowShots = new Set(["12.1-repair-convert-gain.jpg", "12.2-repair-convert-gain.jpg", "12.3-repair-convert-gain.jpg", "16-repair-convert-vinyl-decklinker.jpg", "17-quality-duplicates.jpg", "19-audio-inspector-lossless.jpg", "19.1-audio-inspector-more-info.jpg", "19.1-audio-inspector-more-info2.jpg", "20.0.1.-audio-inspector-compare-ab.jpg", "20.0.2.-audio-inspector-compare-waveform.jpg", "20.0.3.-audio-inspector-audiointegrity.jpg", "20.0.3.-audio-inspector-balance.jpg", "20.1-audio-inspector-dr.jpg", "22-Audio-Authenticity-Analyzer.jpg"]);
  const assetSuffix = file => `?v=${audioWorkflowShots.has(file) ? "20261210audio" : /^8(?:\.[1-6])?-health-check\.jpg$/.test(file) ? "20261206health" : file === "1.1-settings.jpg" ? "20261204audit" : release298Shots.has(file) ? "20261204r298" : updatedShots.has(file) ? "20261127r061" : revision}`;
  // Actual pixel dimensions, not CSS display sizes. Keep small previews
  // inexpensive, but let high-DPI and large viewports select the full file.
  const imageWidths = {"1-settings.jpg":[1200,3274],"1.1-settings.jpg":[1200,3450],"1.2-settings.jpg":[1200,3286],"10-repair-convert-format.jpg":[1200,4432],"11-repair-convert-format.jpg":[1200,3600],"12-repair-convert-format.jpg":[1200,3596],"12.1-repair-convert-gain.jpg":[1200,4380],"12.2-repair-convert-gain.jpg":[1200,4378],"12.3-repair-convert-gain.jpg":[1200,4380],"13-playlist-compare.jpg":[1200,3606],"14-track-usage.jpg":[1200,3602],"15-file-maintenance.jpg":[1200,4638],"15.1-file-maintenance-result.jpg":[1200,4426],"15.2-file-maintenance-process.jpg":[1200,4638],"16-repair-convert-vinyl-decklinker.jpg":[1200,4380],"17-quality-duplicates.jpg":[1200,4376],"17.1-quality-duplicates.jpg":[1200,3404],"17.2-quality-duplicates.jpg":[1200,3406],"18-shuffle-builder.jpg":[1200,3604],"19-audio-inspector-lossless.jpg":[1200,4380],"19.1-audio-inspector-more-info.jpg":[1200,4380],"19.1-audio-inspector-more-info2.jpg":[1200,4378],"2-library-dashboard.jpg":[1200,3604],"20.0.1.-audio-inspector-compare-ab.jpg":[1200,4380],"20.0.2.-audio-inspector-compare-waveform.jpg":[1200,4380],"20.0.3.-audio-inspector-audiointegrity.jpg":[1200,4380],"20.0.3.-audio-inspector-balance.jpg":[1200,4380],"20.1-audio-inspector-dr.jpg":[1200,4378],"21-file-search-result.jpg":[1200,3600],"22-Audio-Authenticity-Analyzer.jpg":[1200,4380],"24-live-spectrum-options.jpg":[1200,4308],"24.1-live-spectrum-options.jpg":[1200,4160],"25-live-spectrum.jpg":[1200,4002],"26-live-spectrum-classic-queue.jpg":[1200,4200],"26-live-spectrum-classic.jpg":[1200,4202],"27-live-spectrum-classic-artist.jpg":[1200,4196],"28-live-spectrum-classic-playlist.jpg":[1200,4198],"29-mini-player.jpg":[1200,1728],"3-library-dashboard-result.jpg":[1200,3600],"3.1-library-dashboard-result.jpg":[1200,3600],"3.2-library-dashboard-result.jpg":[1200,3600],"3.3-library-dashboard-result.jpg":[1200,3600],"3.4-library-dashboard-result.jpg":[1200,3598],"3.5-library-dashboard-empty-artist.jpg":[1200,4352],"3.6-library-dashboard-empty-artistfix.jpg":[1200,4354],"30-glass-plyer.jpg":[1200,4736],"30.1-glass-plyer.jpg":[1200,4558],"31-glass-plyer.jpg":[1200,4552],"32-glass-plyer.jpg":[1200,4732],"33-glass-plyer.jpg":[1200,4736],"34-glass-plyer.jpg":[1200,4742],"35-glass-plyer.jpg":[1200,4552],"36-glass-plyer.jpg":[1200,4542],"36.1-glass-plyer.jpg":[1200,4742],"37-glass-plyer.jpg":[1200,1416],"4-library-map-result.jpg":[1200,3598],"5-playlist-duplicate-result.jpg":[1200,3606],"6-playlist-duplicate-edit.jpg":[1200,3604],"7-library-duplicates.jpg":[1200,4544],"7.1-library-duplicates.jpg":[1200,4056],"7.2-library-duplicates.jpg":[1200,1894],"8-health-check.jpg":[1200,4542],"8.1-health-check.jpg":[1200,4540],"8.2-health-check.jpg":[696,696],"8.3-health-check.jpg":[1200,1946],"8.4-health-check.jpg":[1200,4542],"8.5-health-check.jpg":[1200,4544],"8.6-health-check.jpg":[1200,4546],"9-artwork-check.jpg":[1200,3602],"quality-duplicates-christin-stark-match.jpg":[1200,2048],"quality-duplicates-find-both-finder.jpg":[1200,2048]};
  const fullSource = file => "screenshots/" + file + assetSuffix(file);
  const previewSource = file => "screenshots/thumbs/" + file + assetSuffix(file);
  function setResponsiveScreenshot(image, file, sizes) {
    const [thumbWidth, fullWidth] = imageWidths[file] || [0, 0];
    const full = fullSource(file);
    image.sizes = sizes;
    image.srcset = thumbWidth > 0 && fullWidth > thumbWidth
      ? previewSource(file) + " " + thumbWidth + "w, " + full + " " + fullWidth + "w"
      : "";
    image.src = full;
  }
  const gallery = document.getElementById("gallery");
  const modal = document.getElementById("modal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  const modalClose = document.getElementById("modalClose");
  const modalPrevious = document.getElementById("modalPrevious");
  const modalNext = document.getElementById("modalNext");
  let currentIndex = 0;
  let standaloneReference = false;
  let lastFocusedElement = null;

  if (gallery) {
    const fragment = document.createDocumentFragment();

    screenshots.forEach((item, index) => {
      const figure = document.createElement("figure");
      figure.className = "shot";

      const button = document.createElement("button");
      button.type = "button";
      button.className = "shot-button";
      button.setAttribute("aria-label", `Enlarge screenshot: ${item.title}`);

      const image = document.createElement("img");
      image.alt = item.title;
      image.width = item.width;
      image.height = item.height;
      image.loading = index < 4 ? "eager" : "lazy";
      image.decoding = "async";
      setResponsiveScreenshot(image, item.file, image.loading === "lazy"
        ? "auto, (max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw");
      image.addEventListener("error", () => {
        image.removeAttribute("srcset");
        image.src = fullSource(item.file);
      }, { once: true });

      const zoomHint = document.createElement("span");
      zoomHint.className = "zoom-hint";
      zoomHint.setAttribute("aria-hidden", "true");
      zoomHint.textContent = "Enlarge";

      button.append(image, zoomHint);
      button.addEventListener("click", () => openModal(index, button));

      const caption = document.createElement("figcaption");
      const title = document.createElement("strong");
      title.textContent = item.title;
      const note = document.createElement("span");
      note.textContent = "Click to view full size";
      caption.append(title, note);

      figure.append(button, caption);
      fragment.appendChild(figure);
    });

    gallery.replaceChildren(fragment);
    // A small, topic-filtered gallery replaces the long 68-card stream.
    // All cards retain their original DOM indices and full-resolution links.
    const controls = document.getElementById("gallery-controls");
    const filters = document.getElementById("gallery-filters");
    const previous = document.getElementById("gallery-prev");
    const next = document.getElementById("gallery-next");
    const status = document.getElementById("gallery-status");
    if (controls && filters && previous && next && status) {
      const cards = Array.from(gallery.children);
      const range = (a,b) => Array.from({length:b-a+1},(_,i)=>a+i);
      const groups = [
        ["All screenshots", range(0,67)],
        ["Library & Setup", range(0,10)],
        ["Duplicates", [...range(11,15), ...range(36,38)]],
        ["Health & Artwork", range(16,23)],
        ["Convert & Maintenance", [...range(24,29), ...range(32,35)]],
        ["Playlists & File Search", [30,31,39,48]],
        ["Audio Inspector", [...range(40,47),49]],
        ["Players", range(50,67)]
      ];
      const small = window.matchMedia("(max-width: 620px)");
      let pageSize = small.matches ? 3 : 6;
      let group = 0, page = 0;
      const bottom = document.getElementById("gallery-bottom");
      const bottomPrev = document.getElementById("gallery-bottom-prev");
      const bottomNext = document.getElementById("gallery-bottom-next");
      const bottomStatus = document.getElementById("gallery-bottom-status");
      const buttons = [];
      const render = () => {
        const indices = groups[group][1];
        const shown = new Set(indices.slice(page * pageSize, (page+1)*pageSize));
        cards.forEach((card,i) => { card.hidden = !shown.has(i); });
        buttons.forEach((button,i) => button.setAttribute("aria-pressed", String(i===group)));
        previous.disabled = page===0;
        next.disabled = (page+1)*pageSize>=indices.length;
        status.textContent = (page*pageSize+1)+"–"+Math.min((page+1)*pageSize,indices.length)+" of "+indices.length+" screenshots";
        if (bottomPrev && bottomNext && bottomStatus) {
          bottomPrev.disabled=previous.disabled; bottomNext.disabled=next.disabled;
          bottomStatus.textContent=status.textContent;
        }
      };
      groups.forEach(([label],i) => {
        const button = document.createElement("button");
        button.type = "button"; button.textContent = label;
        button.addEventListener("click", () => { group=i; page=0; render(); });
        buttons.push(button); filters.appendChild(button);
      });
      previous.addEventListener("click",()=>{if(page>0){page--;render();}});
      next.addEventListener("click",()=>{if((page+1)*pageSize<groups[group][1].length){page++;render();}});
      const pageFromBottom=direction=>{
        if(direction<0&&page>0)page--;
        else if(direction>0&&(page+1)*pageSize<groups[group][1].length)page++;
        else return;
        render(); controls.scrollIntoView({block:"start",behavior:"instant"});
      };
      bottomPrev?.addEventListener("click",()=>pageFromBottom(-1));
      bottomNext?.addEventListener("click",()=>pageFromBottom(1));
      small.addEventListener?.("change",()=>{
        const first=page*pageSize;pageSize=small.matches?3:6;page=Math.floor(first/pageSize);render();
      });
      controls.hidden=false; if(bottom)bottom.hidden=false; render();
    }




  }

  function showImage(index) {
    if (!modalImage || !modalCaption) return;
    standaloneReference = false;
    currentIndex = Math.max(0, Math.min(index, screenshots.length - 1));
    const item = screenshots[currentIndex];
    modalImage.src = `screenshots/${item.file}${assetSuffix(item.file)}`;
    modalImage.alt = item.title;
    modalCaption.textContent = `${currentIndex + 1} / ${screenshots.length} — ${item.title}`;
    if (modalPrevious) modalPrevious.disabled = currentIndex === 0;
    if (modalNext) modalNext.disabled = currentIndex === screenshots.length - 1;
  }

  function openModal(index, trigger) {
    if (!modal || !modalImage) return;
    lastFocusedElement = trigger || document.activeElement;
    showImage(index);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal || !modalImage) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalImage.removeAttribute("src");
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  // Inline feature showcases use the same full-resolution modal as the gallery.
  // The HTML keeps a real image link as a no-JavaScript fallback; JavaScript
  // upgrades the tabs and opens the selected screenshot in the existing viewer.
  document.querySelectorAll("[data-media-showcase]").forEach(showcase => {
    const tabs = Array.from(showcase.querySelectorAll("[data-shot-file]"));
    const previewLink = showcase.querySelector("[data-showcase-preview]");
    const previewImage = showcase.querySelector("[data-showcase-image]");
    const previewTitle = showcase.querySelector("[data-showcase-title]");
    const previewDescription = showcase.querySelector("[data-showcase-description]");

    if (!tabs.length || !previewLink || !previewImage) return;

    const activate = (tab, focusTab = false) => {
      const file = tab.dataset.shotFile;
      const title = tab.dataset.shotTitle || tab.textContent.trim();
      const description = tab.dataset.shotDescription || "";
      if (!file) return;

      tabs.forEach(item => {
        const selected = item === tab;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-selected", selected ? "true" : "false");
        item.tabIndex = selected ? 0 : -1;
      });

      previewLink.href = `screenshots/${file}${assetSuffix(file)}`;
      previewLink.dataset.activeShotFile = file;
      setResponsiveScreenshot(previewImage, file, previewImage.loading === "lazy" ? "auto, 100vw" : "100vw");
      previewImage.alt = title;
      if (previewTitle) previewTitle.textContent = title;
      if (previewDescription) previewDescription.textContent = description;
      if (focusTab) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + delta + tabs.length) % tabs.length];
        activate(next, true);
      });
    });

    previewLink.addEventListener("click", event => {
      const file = previewLink.dataset.activeShotFile;
      if (openReference(file, previewLink)) event.preventDefault();
    });

    activate(tabs.find(tab => tab.classList.contains("active")) || tabs[0]);
  });

  // Keep supplemental screenshots outside the regular gallery, but give
  // them the same viewer as the regular gallery and feature showcases.
  const supplementalTitles = new Map([
    ["1.1-settings.jpg", "Setup — Stored Databases and selective cache cleanup"],
    ["quality-duplicates-find-both-finder.jpg", "Find Both — the two matching physical files in Finder"]
  ]);
  function openReference(file, trigger) {
    if (!modal || !modalImage || !modalCaption) return false;
    const index = screenshots.findIndex(item => item.file === file);
    if (index >= 0) {
      openModal(index, trigger);
      return true;
    }
    const title = supplementalTitles.get(file);
    if (!title) return false;
    lastFocusedElement = trigger;
    standaloneReference = true;
    modalImage.src = `screenshots/${file}${assetSuffix(file)}`;
    modalImage.alt = title;
    modalCaption.textContent = title;
    if (modalPrevious) modalPrevious.disabled = true;
    if (modalNext) modalNext.disabled = true;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose?.focus();
    return true;
  }

  // Prose links open the exact screenshot, without changing scroll position.
  // The real href remains usable without JavaScript or with a modified click.
  document.addEventListener("click", event => {
    const link = event.target.closest?.("a[data-screenshot]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (openReference(link.dataset.screenshot, link)) event.preventDefault();
  });

  modalClose?.addEventListener("click", closeModal);
  modalPrevious?.addEventListener("click", () => showImage(currentIndex - 1));
  modalNext?.addEventListener("click", () => showImage(currentIndex + 1));
  modal?.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", event => {
    if (!modal?.classList.contains("open")) return;
    if (event.key === "Escape") { event.preventDefault(); closeModal(); return; }
    if (event.key === "Tab") {
      const controls = Array.from(modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
        .filter(element => element.getClientRects().length > 0);
      if (controls.length) {
        const first = controls[0], last = controls[controls.length - 1];
        if (!modal.contains(document.activeElement) || (event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
          event.preventDefault(); (event.shiftKey ? last : first).focus();
        }
      }
      return;
    }
    if (!standaloneReference && event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (!standaloneReference && event.key === "ArrowRight") showImage(currentIndex + 1);
  });
})();
