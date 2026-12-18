(() => {
  "use strict";

  const screenshots = [
    ["1-settings.jpg", "Setup — folders, saved access, offline-warning and notification controls", 3274, 1332],
    ["1.2-settings.jpg", "Setup — notifications, Automatic Library Index, saved index and diagnostics", 3286, 1352],
    ["2-library-dashboard.jpg", "Library Dashboard — scan depth, Library Index and technical categories", 3604, 2454],
    ["3-library-dashboard-result.jpg", "Library Dashboard — overview results and category filters", 3600, 2456],
    ["3.1-library-dashboard-result.jpg", "Library Dashboard — review a filtered result", 3600, 2454],
    ["3.2-library-dashboard-result.jpg", "Library Dashboard — Cloud / no local path result", 3600, 2452],
    ["3.3-library-dashboard-result.jpg", "Library Dashboard — Music.app info outdated and targeted refresh", 3600, 2458],
    ["3.4-library-dashboard-result.jpg", "Library Dashboard — Comments review and Clear Comments", 3598, 2452],
    ["3.5-library-dashboard-empty-artist.jpg", "Library Dashboard — Empty artist filter with the affected tracks isolated for review", 4352, 2456],
    ["3.6-library-dashboard-empty-artistfix.jpg", "Edit Music.app Tags — explicit metadata editor for a selected Dashboard result", 4354, 2458],
    ["4-library-map-result.jpg", "Library Map — repeated tracks and playlist relationships", 3598, 2454],
    ["5-playlist-duplicate-result.jpg", "Playlist Duplicates — repeated entries inside one playlist", 3606, 2452],
    ["6-playlist-duplicate-edit.jpg", "Playlist Duplicates — explicit cleanup confirmation", 3604, 2456],
    ["7-library-duplicates.jpg", "Library Duplicates — record groups, preferred keeper disk and playlist usage", 4544, 2668],
    ["7.1-library-duplicates.jpg", "Library Duplicates — KEEP/REMOVE records, guided merge and file actions", 4056, 1766],
    ["7.2-library-duplicates.jpg", "Library Duplicates — Batch Consolidate keeper review and confirmation", 1894, 1490],
    ["8-health-check.jpg", "Health Check — album completeness and numbering results", 4542, 2660],
    ["8.1-health-check.jpg", "Health Check — Choose Health Checks for the entire library", 4540, 2660],
    ["8.3-health-check.jpg", "Health Check — individual diagnostic options", 1946, 1482],
    ["8.6-health-check.jpg", "Health Check — selected playlist checks", 4546, 2662],
    ["8.5-health-check.jpg", "Health Check — physical folder checks", 4544, 2664],
    ["8.4-health-check.jpg", "Health Check — exact Artist — Album selection", 4542, 2660],
    ["8.2-health-check.jpg", "Health Check — explicit Track / Disc numbering cleanup", 696, 824],
    ["9-artwork-check.jpg", "Artwork Check — missing-cover workflow", 3602, 2458],
    ["10-repair-convert-format.jpg", "Repair / Convert — source and output options", 4432, 2480],
    ["11-repair-convert-format.jpg", "Repair / Convert — profiles, normalization and original handling", 3600, 2456],
    ["12-repair-convert-format.jpg", "Repair / Convert — queue and conversion status", 3596, 2456],
    ["12.1-repair-convert-gain.jpg", "Audio Gain — measured results and five calculation modes", 4380, 2660],
    ["12.2-repair-convert-gain.jpg", "Audio Gain — explicit original-file replacement confirmation", 4378, 2658],
    ["12.3-repair-convert-gain.jpg", "Audio Gain — verified batch results", 4380, 2656],
    ["13-playlist-compare.jpg", "Playlist Compare — compare two playlists", 3606, 2452],
    ["14-track-usage.jpg", "Track Usage — where a track is used", 3602, 2450],
    ["15-file-maintenance.jpg", "File Maintenance — current toolbar and scan controls", 4638, 2662],
    ["15.1-file-maintenance-result.jpg", "File Maintenance — hidden-tag results with exact field review", 4426, 2488],
    ["15.2-file-maintenance-process.jpg", "File Maintenance — dedicated M4A Encoded with (©too) review panel", 4638, 2662],
    ["16-repair-convert-vinyl-decklinker.jpg", "Repair / Convert — Vinyl De-click controls", 4380, 2660],
    ["17-quality-duplicates.jpg", "Quality Duplicates — unified matches, A/B Compare, Waveform Compare, Spectrogram Compare and Find Both", 4376, 2578],
    ["17.1-quality-duplicates.jpg", "A/B Duplicate Compare — overlaid line spectra for two physical versions", 3404, 2076],
    ["17.2-quality-duplicates.jpg", "A/B Duplicate Compare — paired spectrum bars for two physical versions", 3406, 2078],
    ["18-shuffle-builder.jpg", "Shuffle Builder — anti-repeat playlist rules", 3604, 2450],
    ["19.1-audio-inspector-more-info.jpg", "Audio Inspector — Single File, full-track measurements and frequency profile", 4380, 2662],
    ["19-audio-inspector-lossless.jpg", "Audio Inspector — Single File spectrogram and signal details", 4380, 2662],
    ["20.0.1.-audio-inspector-compare-ab.jpg", "Audio Inspector — Compare A/B: two recordings and spectrograms", 4380, 2658],
    ["19.1-audio-inspector-more-info2.jpg", "Audio Inspector — Compare A/B detailed measurements and frequency profile", 4378, 2662],
    ["20.0.2.-audio-inspector-compare-waveform.jpg", "Audio Inspector — Waveforms: shared-scale full-track A/B", 4380, 2656],
    ["20.1-audio-inspector-dr.jpg", "Audio Inspector — Album DR", 4378, 2578],
    ["20.0.3.-audio-inspector-balance.jpg", "Audio Inspector — Stereo Balance scan and correction", 4380, 2660],
    ["20.0.3.-audio-inspector-audiointegrity.jpg", "Audio Inspector — Audio Integrity and verified stream repair", 4380, 2660],
    ["21-file-search-result.jpg", "File Search — physical file results", 3600, 2454],
    ["22-Audio-Authenticity-Analyzer.jpg", "Audio Authenticity Analyzer — results with mini-spectra", 4380, 2662],
    ["24-live-spectrum-options.jpg", "ORIGINAL — Spectrum Appearance and waveform controls", 4308, 2262],
    ["24.1-live-spectrum-options.jpg", "ORIGINAL — Spectrum Colors customization", 4160, 2262],
    ["25-live-spectrum.jpg", "ORIGINAL — live spectrum and full-track waveform", 4002, 2256],
    ["26-live-spectrum-classic.jpg", "Live Spectrum Player — Classic skin with hardware-style analyzer controls", 4202, 2366],
    ["26-live-spectrum-classic-queue.jpg", "Classic Live Spectrum — Current Queue over the analyzer", 4200, 2360],
    ["27-live-spectrum-classic-artist.jpg", "Classic Live Spectrum — Track Card with artwork and playback metadata", 4196, 2366],
    ["28-live-spectrum-classic-playlist.jpg", "Classic Live Spectrum — Music.app playlist tree opened over the analyzer", 4198, 2372],
    ["29-mini-player.jpg", "Elektronika Mini Player — updated compact stereo meters and transport", 1740, 486],
    ["30-glass-plyer.jpg", "Glass Live Spectrum — LIVE field with Floor Glow and Glow Drop", 4736, 2668],
    ["30.1-glass-plyer.jpg", "Glass — alternate LIVE look", 4558, 2568],
    ["31-glass-plyer.jpg", "Glass Live Spectrum — LIVE field over the structural grid floor", 4552, 2568],
    ["32-glass-plyer.jpg", "Glass Live Spectrum — close LIVE view with a dense filled-prism field", 4732, 2674],
    ["33-glass-plyer.jpg", "Glass Live Spectrum — WAVE mode with recent spectrum history extending through depth", 4736, 2672],
    ["34-glass-plyer.jpg", "Glass Live Spectrum — WAVE mode from an oblique side view", 4742, 2666],
    ["35-glass-plyer.jpg", "Glass Live Spectrum — WAVE presentation with the separate Floor EQ enabled", 4552, 2568],
    ["36-glass-plyer.jpg", "Glass Live Spectrum — OUTLINE presentation on the structural grid", 4542, 2570],
    ["36.1-glass-plyer.jpg", "Glass — ROWS OUTLINE", 4742, 2664],
    ["37-glass-plyer.jpg", "Glass Live Spectrum — restrained LIVE presentation with transparent prism depth", 1416, 654],
    ["10.1-repair-convert-format.jpg", "Repair / Convert — Output Sample Rate and custom frequency", 1198, 1744],
    ["25.1-live-spectrum.full.jpg", "ORIGINAL — full-screen Spectrum Only with enlarged artwork", 5120, 2880],
    ["25.2-live-spectrum-full.jpg", "ORIGINAL — full-screen Spectrum Only, alternate spectrum view", 5118, 2880],
    ["38-audio-settings.jpg", "Audio Settings — Standard playback and device selection", 2104, 1638],
    ["39-audio-settings.jpg", "Audio Settings — Reference playback and hardware matching", 2104, 1388],
    ["40-audio-settings.jpg", "Audio Settings — Strict PCM and output device selection", 2112, 1396],
    ["41-player-open-files.jpg", "GLASS — shared Playlists browser and Open Audio Files", 3804, 2144]
  ].map(([file, title, width, height]) => ({ file, title, width, height }));

  const revision = "20261123duplicates";
  const updatedShots = new Set(["17-quality-duplicates.jpg", "24-live-spectrum-options.jpg", "24.1-live-spectrum-options.jpg", "25-live-spectrum.jpg"]);
  const release298Shots = new Set(["8-health-check.jpg", "8.1-health-check.jpg", "12.1-repair-convert-gain.jpg", "12.2-repair-convert-gain.jpg", "12.3-repair-convert-gain.jpg", "22-Audio-Authenticity-Analyzer.jpg"]);
  const audioWorkflowShots = new Set(["12.1-repair-convert-gain.jpg", "12.2-repair-convert-gain.jpg", "12.3-repair-convert-gain.jpg", "16-repair-convert-vinyl-decklinker.jpg", "17-quality-duplicates.jpg", "19-audio-inspector-lossless.jpg", "19.1-audio-inspector-more-info.jpg", "19.1-audio-inspector-more-info2.jpg", "20.0.1.-audio-inspector-compare-ab.jpg", "20.0.2.-audio-inspector-compare-waveform.jpg", "20.0.3.-audio-inspector-audiointegrity.jpg", "20.0.3.-audio-inspector-balance.jpg", "20.1-audio-inspector-dr.jpg", "22-Audio-Authenticity-Analyzer.jpg"]);
  const audiophileShots = new Set(["10.1-repair-convert-format.jpg", "25.1-live-spectrum.full.jpg", "25.2-live-spectrum-full.jpg", "29-mini-player.jpg", "38-audio-settings.jpg", "39-audio-settings.jpg", "40-audio-settings.jpg", "41-player-open-files.jpg"]);
  const assetSuffix = file => `?v=${audiophileShots.has(file) ? "20261218audiophile" : audioWorkflowShots.has(file) ? "20261210audio" : /^8(?:\.[1-6])?-health-check\.jpg$/.test(file) ? "20261206health" : file === "1.1-settings.jpg" ? "20261204audit" : release298Shots.has(file) ? "20261204r298" : updatedShots.has(file) ? "20261127r061" : revision}`;
  const previewSource = file => "screenshots/" + file + assetSuffix(file);
  const originalDimensions = {"1-settings.jpg":[3274,1332],"1.1-settings.jpg":[3450,2268],"1.2-settings.jpg":[3286,1352],"10-repair-convert-format.jpg":[4432,2480],"11-repair-convert-format.jpg":[3600,2456],"12-repair-convert-format.jpg":[3596,2456],"12.1-repair-convert-gain.jpg":[4380,2660],"12.2-repair-convert-gain.jpg":[4378,2658],"12.3-repair-convert-gain.jpg":[4380,2656],"13-playlist-compare.jpg":[3606,2452],"14-track-usage.jpg":[3602,2450],"15-file-maintenance.jpg":[4638,2662],"15.1-file-maintenance-result.jpg":[4426,2488],"15.2-file-maintenance-process.jpg":[4638,2662],"16-repair-convert-vinyl-decklinker.jpg":[4380,2660],"17-quality-duplicates.jpg":[4376,2578],"17.1-quality-duplicates.jpg":[3404,2076],"17.2-quality-duplicates.jpg":[3406,2078],"18-shuffle-builder.jpg":[3604,2450],"19-audio-inspector-lossless.jpg":[4380,2662],"19.1-audio-inspector-more-info.jpg":[4380,2662],"19.1-audio-inspector-more-info2.jpg":[4378,2662],"2-library-dashboard.jpg":[3604,2454],"20.0.1.-audio-inspector-compare-ab.jpg":[4380,2658],"20.0.2.-audio-inspector-compare-waveform.jpg":[4380,2656],"20.0.3.-audio-inspector-audiointegrity.jpg":[4380,2660],"20.0.3.-audio-inspector-balance.jpg":[4380,2660],"20.1-audio-inspector-dr.jpg":[4378,2578],"21-file-search-result.jpg":[3600,2454],"22-Audio-Authenticity-Analyzer.jpg":[4380,2662],"24-live-spectrum-options.jpg":[4308,2262],"24.1-live-spectrum-options.jpg":[4160,2262],"25-live-spectrum.jpg":[4002,2256],"26-live-spectrum-classic-queue.jpg":[4200,2360],"26-live-spectrum-classic.jpg":[4202,2366],"27-live-spectrum-classic-artist.jpg":[4196,2366],"28-live-spectrum-classic-playlist.jpg":[4198,2372],"29-mini-player.jpg":[1740,486],"3-library-dashboard-result.jpg":[3600,2456],"3.1-library-dashboard-result.jpg":[3600,2454],"3.2-library-dashboard-result.jpg":[3600,2452],"3.3-library-dashboard-result.jpg":[3600,2458],"3.4-library-dashboard-result.jpg":[3598,2452],"3.5-library-dashboard-empty-artist.jpg":[4352,2456],"3.6-library-dashboard-empty-artistfix.jpg":[4354,2458],"30-glass-plyer.jpg":[4736,2668],"30.1-glass-plyer.jpg":[4558,2568],"31-glass-plyer.jpg":[4552,2568],"32-glass-plyer.jpg":[4732,2674],"33-glass-plyer.jpg":[4736,2672],"34-glass-plyer.jpg":[4742,2666],"35-glass-plyer.jpg":[4552,2568],"36-glass-plyer.jpg":[4542,2570],"36.1-glass-plyer.jpg":[4742,2664],"37-glass-plyer.jpg":[1416,654],"4-library-map-result.jpg":[3598,2454],"5-playlist-duplicate-result.jpg":[3606,2452],"6-playlist-duplicate-edit.jpg":[3604,2456],"7-library-duplicates.jpg":[4544,2668],"7.1-library-duplicates.jpg":[4056,1766],"7.2-library-duplicates.jpg":[1894,1490],"8-health-check.jpg":[4542,2660],"8.1-health-check.jpg":[4540,2660],"8.2-health-check.jpg":[696,824],"8.3-health-check.jpg":[1946,1482],"8.4-health-check.jpg":[4542,2660],"8.5-health-check.jpg":[4544,2664],"8.6-health-check.jpg":[4546,2662],"9-artwork-check.jpg":[3602,2458],"quality-duplicates-christin-stark-match.jpg":[2048,238],"quality-duplicates-find-both-finder.jpg":[2048,189]};
  Object.assign(originalDimensions,{"10.1-repair-convert-format.jpg": [1198, 1744], "25.1-live-spectrum.full.jpg": [5120, 2880], "25.2-live-spectrum-full.jpg": [5118, 2880], "29-mini-player.jpg": [1740, 486], "38-audio-settings.jpg": [2104, 1638], "39-audio-settings.jpg": [2104, 1388], "40-audio-settings.jpg": [2112, 1396], "41-player-open-files.jpg": [3804, 2144]});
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
      button.setAttribute("aria-label", `Open full size: ${item.title}`);

      const image = document.createElement("img");
      image.alt = item.title;
      image.width = item.width;
      image.height = item.height;
      image.loading = index < 4 ? "eager" : "lazy";
      image.decoding = "async";
      image.src = audiophileShots.has(item.file) ? "screenshots/thumbs/" + item.file + assetSuffix(item.file) : previewSource(item.file);

      const zoomHint = document.createElement("span");
      zoomHint.className = "zoom-hint";
      zoomHint.setAttribute("aria-hidden", "true");
      zoomHint.textContent = "Open full size";

      button.append(image, zoomHint);
      button.addEventListener("click", () => openModal(index, button));

      const caption = document.createElement("figcaption");
      const title = document.createElement("strong");
      title.textContent = item.title;
      const note = document.createElement("span");
      note.textContent = "Open full size";
      caption.append(title, note);

      figure.append(button, caption);
      fragment.appendChild(figure);
    });

    gallery.replaceChildren(fragment);
    // A small, topic-filtered gallery replaces the long screenshot stream.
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
        ["All screenshots", range(0,screenshots.length-1)],
        ["Library & Setup", range(0,10)],
        ["Duplicates", [...range(11,15), ...range(36,38)]],
        ["Health & Artwork", range(16,23)],
        ["Convert & Maintenance", [...range(24,29), ...range(32,35),68]],
        ["Playlists & File Search", [30,31,39,48]],
        ["Audio Inspector", [...range(40,47),49]],
        ["Players", [...range(50,67),69,70,74]],
        ["Audiophile playback", range(71,74)]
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
      const dimensions = originalDimensions[file];
      if (dimensions) {
        previewImage.width = dimensions[0];
        previewImage.height = dimensions[1];
      }
      previewImage.loading = "eager";
      previewImage.removeAttribute("srcset");
      previewImage.removeAttribute("sizes");
      previewImage.src = previewSource(file);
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
