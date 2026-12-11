# Local Music Organizer for Mac

[Local Music Organizer](https://local-music-organizer-site.pages.dev/) is a native macOS application for examining, organizing, and maintaining large offline music libraries. It works alongside Apple's Music.app, not as a replacement for it. Music and diagnostic data are processed locally.

**Official website:** https://local-music-organizer-site.pages.dev/

**Mac App Store:** https://apps.apple.com/us/app/local-music-organizer/id6790746382

## What the app does

- **Music library indexing and diagnostics:** Inspect Music.app tracks, playlists, file locations, metadata, artwork, missing files, and broken references using a private local index with resumable initial indexing, verified recovery and optional XML-assisted reading.
- **Health Check:** Choose individual checks by scope, verify web-address candidates against current Music.app metadata, and distinguish informational rows from issues. Diagnose missing links and storage access, distinguish physical orphans from Music.app records, and independently check Track Number / Total and Disc Number / Total consistency without changing metadata.
- **Duplicate detection:** Find duplicate library records, repeated playlist entries, and different quality versions of the same recording.
- **Two complementary A/B workflows:** Compare recordings in Quality Duplicates with loop/alignment/loudness matching, or use Audio Inspector Compare A/B for separate technical inspections and Waveforms for two unnormalized full-track waveforms with relative RMS signal-power measurement. Waveform Compare and Spectrogram Compare open the same pair directly from a duplicate group; switch Inspector views while reusing valid measurements and graphs. Analysis is read-only; corrections require separate approval.
- **File search and maintenance:** Find audio on authorized local or external drives and review supported file and metadata maintenance tasks.
- **Audio inspection, Dynamic Range and conversion:** Inspect codecs, sample rates, bit depth, DR/LUFS/LRA, RMS, estimated true peak, stereo correlation, clipping indicators and full-track frequency profiles. Run track or album DR analysis; convert supported CUE and SACD/DSD sources.
- **Batch Audio Gain:** Analyze and adjust one or more tracks or albums using Auto Increase, Auto Per Track, Auto Balance, Auto Decrease or Manual modes, with original-folder permission checks, clipping warnings, artwork preservation and an optional consolidated log.
- **Stereo Balance and Audio Integrity:** Scan a library, playlist or folder for channel imbalance or decoding errors. Review shared failures, preview balance corrections and repair recognized MP3/ALAC terminal defects without re-encoding readable PCM, keeping a complete original backup.
- **Audio restoration:** De-click and approximate Declip restoration are separate from gain/headroom adjustment and verified stream repair.
- **Playlist tools and players:** Compare playlists, inspect track usage, build randomized playlists with adaptive Shuffle Builder and international Unicode search/input, and use original players including a customizable 3D Glass Player and ORIGINAL waveform and spectrum color settings.

LMO runs on **macOS 14 or later**, on both **Apple Silicon and Intel** Macs. The three-day trial, limited tool allowances, permanently free local players and one-time **US$29.99** unlock are explained in one place in the [Trial & Full Version section](https://local-music-organizer-site.pages.dev/#trial). No subscription or automatic charge.

## Practical guides

- [Find missing music files in Music.app on Mac](https://local-music-organizer-site.pages.dev/missing-music-files)
- [Find duplicate songs in Music.app on Mac](https://local-music-organizer-site.pages.dev/duplicate-songs-music-app)
- [Compare two audio recordings on Mac](https://local-music-organizer-site.pages.dev/compare-audio-recordings)

For screenshots, detailed instructions, support, and the illustrated user guide, visit the [official Local Music Organizer website](https://local-music-organizer-site.pages.dev/).

## About this repository

This repository contains the static website for Local Music Organizer. It does **not** contain the application's source code or a downloadable app build. Local Music Organizer is distributed exclusively through the Mac App Store.
