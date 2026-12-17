# Changelog

All notable changes to the KSPAI website (kspai.org). Newest first.
Dates are commit dates (KST). Entries before 2026-10-29 were reconstructed from `git log` and project notes, so they are summaries, not a complete record.

**How to add an entry:** add a new dated section at the top. Group items under **Content** (officers, conferences, news, files), **Features** (templates, data fields), **Fixes**, and **Tooling / Docs**. One line per change, naming the file or page. Bump nothing; there are no version numbers.

> This file is excluded from the Jekyll build (`_config.yml` → `exclude`). Never write bare Liquid tag or output delimiters in it.

---

## 2026-12-17

### Content
- **학회지 → 학술지:** the society asked to stop calling the journal 학회지. Replaced all 11 uses (nav, footer, `lang.js`, about, join, privacy, the conference board page, an old news post, README). 학술지 matches the wording already on `/journal/` and `/resources/`. The officer title 논문지부회장 is unchanged.

### Features
- **논문 게시판 / Published Papers board** at `/journal/papers/` (`pages/journal-papers.md`), for the inaugural-issue papers. Data: `_data/journal_papers.yml` (one block per issue, papers listed under it). Each row shows number, type, title/authors, pages and a PDF button; clicking a row opens the abstract, keywords, citation and download button. Search filter and per-paper link anchors (`#jpai-1-1-01`) in `assets/js/journal-papers.js`. PDFs go in `assets/files/journal/<issue id>/` or can be Google Drive share links. Until `published: true`, the issue shows a "coming soon" note linking to the 창간호 board. Linked from the nav (학술활동), the footer and the `/journal/` jump nav. KO/EN/FR.

### Content
- **Conference board formats:** removed the online oral and online poster options from "Presentation format" (`paper_boards.yml`). Left: oral (on-site), poster (on-site), Padlet.

### Fixes
- **Blank dropdowns on both submission boards:** "Presentation format" (`/submit/conference/`) and "Article type" (`/submit/inaugural/`) listed only empty options, and because the field is required, the forms could not be submitted. `paper-board.html` read `title_ko`/`title_en`, the field names in `research.yml`, but `formats` and `types` in `paper_boards.yml` use `ko`/`en`. Broken since the 2026-12-13 track change.

## 2026-12-13

Society decisions sent to 학술교육원 (online submission system). The owner forwarded the answers; everything below applies them.

### Content
- **Journal renamed** 「피지컬인공지능 연구」 / *Journal of Physical AI Research* (was 「피지컬 AI 연구」 / *Physical AI Research*). Abbreviation **JPAI** (was JKPAI): the journal does not focus on "Korean". Changed on every page, in YAML, news posts, `fr-strings.json`, the HWP template and the 학술교육원 documents.
- **Research fields = submission tracks = conference tracks = 편집위원회 분과.** `_data/research.yml` now holds the 8 tracks: the 7 conference tracks (which are also the 7 editorial divisions) plus the new **피지컬AI 제조공정** (Physical AI Manufacturing Processes). The 11 old research areas were folded in: 체화지능, 자율 로보틱스 and 디지털 트윈 → 시스템; 센서 융합 and 영상처리 → 비전및인식; 산업 응용 → 제조공정. One list now drives the homepage cards, `/research/`, `/about/` scope tags, `/journal/` 제4조, the `/submit/` grid, both boards' track menus and the 2027-winter track table. `conferences.yml` 2027-winter `topics` repeats the titles. The homepage research grid is 4 columns (two rows of 4; 2 columns under 1100px).
- **Conference board is KSPAI-only:** removed the 삶의질정보학회 (KLife) track group and the 기타 (Other) option (`paper-board.html`, `paper_boards.yml`). Updated the wording on `/submit/conference/`, the call-for-papers news post and the 2027-winter page. The KLife column left the track table, replaced by a note to submit KLife papers to paper@klife.re.kr. Joint-event info (fees, accounts, contacts) is unchanged.
- **Review outcomes, now 4:** 게재 가 (Accept) / 수정 후 게재 (Minor Revision) / 수정 후 재심 (Major Revision) / 게재 불가 (Reject). Changed in /journal/ 심사규정 제2·3·5조, the review step on `/submit/` and the 심사평가서 (score bands 25–30 / 18–24 / 11–17 / ≤10). A minor revision counts as acceptance once confirmed.
- **Manuscript rules now follow the society's HWP template:** English abstract about 300 words (was 250), keywords 5–7 (was 5+), at least 15 references (new). Changed on `/journal/`, `/submit/` and the board's keyword label. The fee note now reads "2026년 기준".
- **Generative AI disclosure:** authors must state any use of generative AI or other AI tools and its scope, and AI tools cannot be authors. Added as item 8 of 연구윤리규정 제2조 (KO/EN/FR), to the ethics checkbox on both boards, and to the pledge form.
- **HWP template** (`kspai-journal-template.hwp`), edited with Hancom: JKPAI → JPAI in the DOI and reference examples; journal name (Korean and English, header, title line, reference example), extra-page fees now match the site (7–8쪽 ₩20,000, 9쪽+ ₩30,000), "참고문헌은 15개 이상", and "Write 5-7 keywords" in the English abstract text.
- **심사평가서 layout:** score-cell padding cut from 20pt to 6pt and criterion ⑥ shortened, so the scoring table fits on page 1 and the form fits on 2 pages. The table is kept together, with its header row repeating if it breaks.
- **Logos:** deleted 11 unused files whose English line read "Korean Society **of** Physical AI" (the four text SVGs, `logo-light-full`, `logo-light-vert-fade`, `-fade1`, `-vert0`, `logo-silicon*`). The owner's official file (`kspai-logo-official.ai`) says "for".

### Fixes
- **"Submit a Paper" on the homepage conference spotlight** went to the journal guide `/submit/`. It now uses the conference's `submit_link` (`/submit/conference/`). The conference page sidebar does the same while the CFP is open. `submit_link` was set in `conferences.yml` but never read.
- **Author forms:** `assets/files/kspai-copyright-ethics-forms.docx` said "Korean Society for Physical **Artificial Intelligence**". Now "for Physical AI", with the new journal name and the AI item.

### Tooling / Docs
- The package for (주)학술교육원 is outside the repo in `ANALYSIS/kspai-earticle-2026-12-13/` (심사평가서, 저작권이양동의서/윤리서약서, 투고분야및종류, official logo `.ai`). Its pledge file is byte-identical to `assets/files/kspai-copyright-ethics-forms.docx`. The `KSPAI_*.docx` drafts in the owner's Google Drive are outdated; don't send them or commit them. Stray copies and the superseded `ANALYSIS/kspai-docs-2026-11-24/` set were deleted.
- CLAUDE.md: the society's decisions, the single research/track list, JPAI, and how to script Hancom for HWP edits.

## 2026-12-09

### Features
- **French (FR), partial:** a third language next to KO/EN, asked for by a society officer. The nav KO/EN button is now a KO / EN / FR picker (a `select`, `_includes/nav.html`). French covers the home page, `/about/`, `/journal/`, `/submit/` (and both submission boards), `/contact/`, the site banner, the nav and footer, and the 2027 Winter Conference page. Every other page shows **English** when French is selected.
- How the fallback works: `style.scss` shows `data-lang="fr"` elements in French mode and hides an English element only when a French sibling follows it (CSS `:has()`). YAML-driven text uses a `*_fr` field that defaults to the `*_en` one. `lang.js` keys without `fr` fall back to `en`. `paper-board.js` messages (alerts, validation) are ko/en only, so French readers get English.
- French data: `title_fr`/`subtitle_fr` front matter on the core pages; `*_fr` fields in `banner.yml`, `nav.yml`, `paper_boards.yml`, `research.yml` and the `2027-winter` entry of `conferences.yml` (topics and awards take `fr:`).
- Layout titles (`page-hero.html`, `page.html`, `post.html`) take `title_fr` and fall back to `title_en`.

### Tooling / Docs
- `scripts/i18n/add_lang_spans.py` adds any language code next to the English spans from a JSON string table (`scripts/i18n/fr-strings.json` holds the 338 French strings). Use it for Spanish, German or Russian later; see its docstring for the CSS/nav/`lang.js` steps.
- `CLAUDE.md`: the bilingual section now describes the KO/EN/FR system and the English fallback.

---

## 2026-11-24

### Content
- **New journal template:** `assets/files/kspai-journal-template.hwp` now holds the November 2026 「KSPAI 논문양식」 (journal renamed 「피지컬AI 연구」 inside the template). The URL is unchanged; the download buttons on `/submit/`, `/resources/` and the boards save it as `KSPAI 논문양식.hwp` via the `download` attribute. The previous version is in git history.
- **2027 Winter Conference:** the society plans a second round (2차, 2027-01-07) but asked not to post it yet. Everything public shows only the Dec 31 deadline. The 2차 round is commented out in `_data/paper_boards.yml` and `Code.gs`, ready to switch on. `_conferences/2027-winter.md` has a "submit a paper" button. `submit_link` → `/submit/conference/`; `template_link` → the joint conference template.
- **News (공지사항):** `_posts/2026-11-24-call-for-papers-boards.md` at `/news/call-for-papers/` announces both boards. The site banner now points there.
- `/privacy/` Article 5: added what the submission boards collect, where it is stored (Google Drive/Sheets, servers outside Korea), who sees it, and the 3-year retention period.

### Features
- **Paper submission boards (논문 모집 게시판):** `/submit/inaugural/` (「피지컬 AI 연구」 창간호, temporary page open until 2027-01-31) and `/submit/conference/` (2027 동계 공동학술대회, KSPAI + KLife tracks). Each shows status, deadlines and D-day, the template, an upload form (paper info, submitter, all authors, files, consent + ethics pledge + copyright transfer for the journal), and a masked public list of submissions received. Config in `_data/paper_boards.yml`; markup `_includes/paper-board.html`; behaviour `assets/js/paper-board.js`; styles under "PAPER SUBMISSION BOARD" in `style.scss`.
- **Submission backend:** `scripts/submission-backend/` (Google Apps Script, $0). Saves files to the society's Google Drive, logs one row per paper in the 「KSPAI 논문투고 접수대장」 Sheet, and emails the submitter and editors. **Not live until someone deploys it and pastes its URL into `paper_boards.yml` → `endpoint`.** Until then the boards show an email-submission notice. Setup steps: that folder's `README.md`.
- Nav (학술활동): added 창간호 논문 모집 and 학술대회 논문 투고. `/submit/` now links to both boards.

- **Emails:** every `paper@physicalai.or.kr` / `contact@physicalai.or.kr` on the site and in the backend is now `paper@kspai.org` / `contact@kspai.org` (`/submit/`, `/seminars/`, boards, notice, README). Mail is Google Workspace on kspai.org: `admin@kspai.org` is the main account (it runs the submission Apps Script); `contact@` and `edu@` are aliases.
- **Author forms:** `assets/files/kspai-copyright-ethics-forms.docx` (저작권이양동의서 + 연구윤리 서약서, the society's own Nov 2026 forms) is a new download card on `/resources/`. The board consent checkboxes now link to it and summarise its pledge items.
- **창간호 article types** now match the list prepared for 학술교육원 (`KSPAI_투고분야및종류.docx`): 연구논문, 리뷰논문(종설), 단신논문, 기술노트, 사례연구.

- **Society names:** English stays **Korean Society for Physical AI** (the logo is designed around it). It was briefly changed site-wide to "Korean Society for Physical Artificial Intelligence" and reverted the same day as too long. Korean is 한국피지컬인공지능학회.
- **Journal name** on the site is 「피지컬 AI 연구」. The Nov 2026 HWP template writes 「피지컬AI 연구」; the society sent it and it is correct as is.
- **창간호 article types** reverted to the official 연구논문 / 종설논문 (from the `/journal/` intro). The site is the source of truth; the stand-in documents were corrected to match it, not the other way round.
- **Author forms** (`kspai-copyright-ethics-forms.docx`) corrected to match the site: official Korean name (the English title line is being finalised by the owner); journal 「피지컬 AI 연구」; footer `paper@kspai.org`; copyright clauses follow 투고규정 (copyright to the society, form signed on acceptance, no reproduction without approval); the ethics pledge is now exactly the 7 author duties of 연구윤리규정 (the generative-AI item, which isn't in the rules, was replaced by "cite sources", which was missing); sanctions follow the rules (retraction, submission ban). The board's ethics checkbox lists the same 7 duties.

### Tooling / Docs
- `_config.yml`: `scripts` added to `exclude`. Before this, `scripts/compress-images.mjs` was being published.
- **DNS facts recorded** (CLAUDE.md, ARCHITECTURE-OPTIONS.md): kspai.org DNS is at DreamHost; apex A → GitHub Pages, `www` CNAME → `aaron-kr.github.io`, MX → `smtp.google.com`. SPF and DKIM TXT records were added at DreamHost on 2026-11-24 (DreamHost has no SPF/DKIM record types; they are ordinary TXT records). Records: TXT (normal) with an empty name (the apex) `v=spf1 include:_spf.google.com ~all`; DKIM generated in Google Admin (Apps → Gmail → Authenticate email) as TXT `google._domainkey`; TXT `_dmarc` `v=DMARC1; p=none; rua=mailto:admin@kspai.org`.

---

## 2026-11-20

### Content
- **Retired the AMSTI partner conference:** moved `2026-amsti` from `upcoming:` to `past:` in `_data/conferences.yml` (status `closed`, registration closed, note changed to "this conference has concluded"). Its page `/conferences/2026-amsti/` stays as is. `past:` is now newest first.
- **Site banner** (`_data/banner.yml`) now announces the 2027 Winter Joint Conference call for papers and links to `/conferences/2027-winter/` (expires 2027-01-29).
- **2027 Winter Conference:** added the call-for-papers poster (v2.2) as the conference poster, which also shows in the homepage spotlight and on `/conferences/`. Updated the data from the poster: status `cfp-open`, submission Dec 1–31 2026, early registration deadline Jan 22 2027, formats (oral, poster, Padlet), KSPAI tracks as topics. `_conferences/2027-winter.md` now has a body: call-for-papers rules, both societies' tracks, fee table, bank accounts, the program image plus a bilingual program table, and inquiries. The draft program's uncertain congratulatory speakers are shown as "to be confirmed" in the text table.
- Images: `assets/images/conferences/2027-kspai/2027-winter-poster.jpg` (560 KB → 176 KB) and `2027-winter-schedule.jpg` (PNG 227 KB → JPEG 112 KB), sharp mozjpeg q82. Originals are in the git-ignored `scripts/image-originals/2027-kspai/`.
- **Officers:** new section **협력/특임부회장단** (`partner_vice_presidents` in `_data/officers.yml`): 특임부회장 송병진 (Korea Polytechnics, Wonju Campus); 협력부회장 유강수 (Jeonju University), 홍기천 (Jeonju National University of Education), 신좌철 (Hoseo University), 박시용 (Daejeon University), 박미경 (Baekseok Culture University). Only 홍기천's English spelling (Ki-Cheon Hong) comes from his publications; the others are Revised Romanization.
- **Officers:** the 피지컬AI 국방및무기시스템 division chair, previously vacant, is now 지수환 (Kangwon National University).

### Features
- `/officers/`: overview strip has a 6th item (협력/특임부회장) and the grid is 6 columns wide on desktop; section numbers shifted (02 PARTNERSHIP, 03 AUDIT, 04 JOURNAL, 05 CONFERENCES).

---

## 2026-10-29 (review & cleanup)

### Fixes
- **Accessibility — contrast:** the cyan accent (`#00c8c5`) used as *text* on light backgrounds was ~2:1 (WCAG AA needs 4.5:1). New `--accent-text` token (`#007a78` light / `#24fffc` dark) now colors 44 label/link/number styles; the bright cyan stays on always-dark surfaces (footer, nav over hero) and for borders/backgrounds.
- **Accessibility — headings:** footer column titles were `h4` directly after the page `h1`/`h2` (skipped levels on every page) → now `h2` with the same look.
- Removed the unused Genos web font (an extra third-party request on every page).

### Tooling / Docs
- Compressed the AMSTI images with sharp (mozjpeg q82, same settings as `scripts/compress-images.mjs`, applied to `assets/images/conferences/2026-amsti/` only so other images were not re-encoded): 2.7 MB → 0.67 MB total; poster 1.46 MB → 362 KB. The `compress-images` GitHub Action ran on push but did not commit results back to `main`.
- Stopped tracking the generated `_site/` folder (`git rm -r --cached _site`); it was already in `.gitignore`.
- **DRY:** new includes `conf-poster.html` (poster or "coming soon" placeholder, replacing two copies with inline styles), `conf-key-dates.html` (two copies), `conf-org-list.html` (주최/주관 sidebar lists), `monogram.html` (officer initials, two copies).
- **Dead CSS removed:** 80 rules (~330 lines) whose classes no template, data file or script uses — old officer cards, old post header, events strip, journal teaser, news list, past-conference list, unused button variants. `style.scss` now has 0 unused classes.
- Site-wide static audit (25 pages): no broken internal links, missing assets, images without `alt`, empty links, duplicate IDs, or `target="_blank"` without `rel="noopener"`. No secrets in the repo; JS `innerHTML` only uses fixed strings.
- Known, left as is: `http://klife.re.kr` links (that site has no working HTTPS); third-party font stylesheets load without SRI hashes (stylesheets can't run scripts; versions are pinned).

---

## 2026-10-29 (second pass)

### Content
- Renamed the partner conference abbreviation **AMSCT → AMSTI** (the institute's official abbreviation) in every file, folder and URL: `/conferences/2026-amsti/`, `assets/images/conferences/2026-amsti/amsti-*.jpg`, `_posts/2026-10-29-amsti-2026-conference.md`. Linked the institute website (https://amsti.kangwon.ac.kr/amsti/index.do) from the organizer list and the contact block.
- AMSTI news post: rewritten with Overview / How to attend sections, and the pre-registration form and conference page as buttons in a new sidebar with the poster.

### Features
- **Site banner is now part of the page flow** instead of an overlay: it pushes the page header down while showing and is removed from the DOM when closed. Visibility is decided before first paint (`head.html`), so a dismissed banner doesn't flash. New CSS variables `--nav-h` / `--nav-clear` replace the hard-coded 64px/120px nav clearances.
- **Page headers centered** vertically and horizontally (page hero, conference hero, post hero); Korean wraps between words (`word-break: keep-all`).
- **Conference detail page:** two-column layout — main column (info, then body sections) plus a sidebar with the poster (no longer sticky), hosts, organizers (주관) and contact. Mobile order is info → sidebar → body.
- **CFP guide** moved off `/conferences/` into `_includes/cfp-guide.html`, shown only on upcoming KSPAI-hosted conference pages. `/conferences/` now lists upcoming events first, then the paper template, then past events.
- **Officers page redesign** (no photos): overview strip with counts and jump links, featured president card on the hero gradient, monogram-avatar person cards (`_includes/person-card.html`), committee panels, and numbered division-chair rows (vacant posts dimmed).
- **News post layout:** hero header band like other pages, optional "at a glance" sidebar (`event`, `links`, `aside_image` front matter), and better prose styling (accent-bar headings, colored bullets, larger lead paragraph).

### Fixes
- Conference detail pages used the no-hero article padding (120px) under the hero; they now use the with-hero spacing.
- Banner `role="alert"` → `role="region"` (an alert on every page load is announced by screen readers).

---

## 2026-10-29

### Content
- **New partner conference:** *2026 첨단군사과학융합기술 학술대회 / 2026 Advanced Military Science & Convergence Technology Conference* (Nov 5–6, 2026, Gangwon Research Institute, Chuncheon). Hosted by the KNU Advanced Military Science & Technology Research Institute; KSPAI is one of the co-hosts (주최).
  - Data entry `2026-amsti` at the top of `upcoming:` in `_data/conferences.yml`
  - Detail page `_conferences/2026-amsti.md` → `/conferences/2026-amsti/`, with the four slide images (banner → invitation → program → directions), the A4 poster, and bilingual text versions of the invitation, program table and shuttle-bus schedule
  - News post `_posts/2026-10-29-amsti-2026-conference.md` with the pre-registration Google Form link (expires 2026-11-07)
  - Site banner (`_data/banner.yml`) points at the event until 2026-11-06; the commented-out 2027 Winter Conference banner is ready to restore
- **Officer roster update** (`_data/officers.yml`):
  - 에런스노버거 → 국내학술부회장, affiliation now 전북대학교 (Jeonbuk National University)
  - 문형진 → 국제학술부회장 (was 특임부회장)
  - New: 문채영 (우송정보대학), 산학협력부회장
  - 이선경 (우석대학교) → 부편집위원장, affiliation added
  - Editorial division chairs reorganized into 7 divisions: 윤리및인문학, 교육, 융합및창업, 비전및인식 (천양하, 용인대학교), 시스템 (에런스노버거), 국방및무기시스템 (vacant), 보건의료 (박미현, 백석문화대학교). The former 영상처리 and 국방피지컬AI divisions were renamed; 박상혁's entry was removed.
  - New 학술위원회 (Academic Committee): 국내학술위원장 에런스노버거, 국제학술위원장 문형진, 부학술위원장 이선경·박지현
  - Applied the 2026-09-04 "Bong Seok Jang" spelling to the editorial committee as well
- `_data/research.yml`: `editorial_division_ko/en` fields updated to the new division names

### Features
- `_data/officers.yml` restructured: `committee_chairs` + `editorial_board` replaced by `editorial_committee` (`leadership` + `divisions`) and `academic_committee`; `vacant: true` renders a dimmed card. `pages/officers.md` updated to match.
- Conference data supports **partner events** (`partner_event: true`): "협력 학술대회 / Partner Conference" label, pre-registration button instead of KSPAI paper-submission buttons, and an external contact block (`contact_*` fields).
- New optional conference fields: `banner_image`, `address_ko/en`, `organizers` (주관), `host_label_ko/en`, `contact_*`.
- `_layouts/conference.html` now renders the body of `_conferences/<id>.md` below the info/poster block, so one conference can have extra sections without changing the template.
- The homepage conference spotlight skips any `upcoming:` entry whose `date_to` has passed, as of the last build, and links to the conference's own page.
- `/conferences/` upcoming cards link to each conference's detail page.
- Banner: new `expires:` field (the banner hides itself in the browser after that date). "Close forever" now applies only to the banner that was closed, so a new banner shows again.
- New CSS: `.conf-figure`, `.conf-prose`, `.conf-program-table`, `.conf-partner-*`, `.officer-subsection-title`. `div[data-lang]` wrappers inside `.conf-prose` / `.post-body` now display as blocks.

### Fixes
- Empty-string links: Liquid treats `""` as true, so empty `cfp_link`, `proceedings_link`, `map_url` and organizer `url` values rendered buttons and links with empty `href`s. They are now checked with `!= ""`. This removes a dead "Proceedings →" button on the 2026 Summer Conference in Past Events and a dead "Submit Paper" link on the 2027 Winter page.
- `research.md`: an unquoted colon in `description` made the front matter invalid YAML, so Jekyll ignored the page's title and description. The value is now quoted.
- `_config.yml`: internal docs (`CHANGELOG.md`, `ARCHITECTURE-OPTIONS.md`, `KNOWN-ISSUES.md`, `ACCESSIBILITY_AUDIT.md`, `SEO_AUDIT.md`) are excluded from the build, so they are no longer published as public pages.

### Tooling / Docs
- Added `CHANGELOG.md` (this file) and `ARCHITECTURE-OPTIONS.md` (notes on CMS options for when non-developer admins join).
- Updated `README.md` and `CLAUDE.md` for all of the above.

---

## 2026-09-04 — Update BSJ
- Corrected 장봉석's English name to "Bong Seok Jang" in the vice-president list. The editorial-board copy kept "Bong-suk Jang" until 2026-10-29.

## 2026-09-01 — 2027 Winter Conference
- Added the 2027 Winter Conference (Jan 28–29, 2027, Jeonju National University of Education), a joint conference with the Korea Quality of Life Information Society: `_data/conferences.yml`, `_conferences/2027-winter.md`, announcement post, and the banner.
- Moved the 2026 Summer Conference to `past:`.
- Added the editorial board (division-based) and committee chairs to `_data/officers.yml` and `/officers/`.
- Membership dues/payment info updated in `join.md`.

## 2026-07-01 — News & files
- News posts for two lifelong-education project calls (`_posts/2026-07-01-project-call-*.md`) with contract/RFP files in `assets/files/2026/`.
- News board styling, file extension fixes, footer and favicon updates (light/dark SVG favicons).

## 2026-06-10 — President & officers
- President set to 이충호 (Hanbat National University); vice-president roster revised (several follow-up corrections the same day).

## 2026-05-29
- Joint Summer Conference paper template (`assets/files/2026 공동하계학술대회 논문양식.hwp`).

## 2026-05-16 → 05-19 — Data-driven rebuild
- Moved remaining hard-coded content into `_data/` (conferences, officers, banner, partners, seminars, bylaws, gallery) as the single source of truth.
- Added the `_conferences/` collection plus `_layouts/conference.html`, the site banner, the homepage conference spotlight, and the `/resources/` and `/gallery/` pages.
- 2026 Summer Conference poster; logos, favicons, and journal/conference templates.
- Society English name corrected; officers and styles cleaned up.

## 2026-05-01 — Audits & image optimization
- Accessibility audit (contrast, ARIA labels) and SEO audit, with fixes (see `ACCESSIBILITY_AUDIT.md`, `SEO_AUDIT.md`).
- Image optimization: `scripts/compress-images.mjs` (sharp; originals backed up to the gitignored `scripts/image-originals/`; writes to a temp file then renames, to avoid a Windows file-lock error) and the `.github/workflows/compress-images.yml` auto-compress action.

## 2026-04-19 — Code quality
- Stylelint (`stylelint-config-standard-scss`) with `.stylelintrc.json`, the `npm run lint:css` script, and the GitHub Actions lint workflow (`.github/workflows/lint.yml`). `package-lock.json` is committed because CI needs it.

## 2026-04-11 → 04-12
- Journal, submission and conference pages; logo variants; Genos font experiment; style refinements.

## 2026-03-27 → 03-29 — Jekyll conversion
- Converted the static HTML site to Jekyll: `_layouts/`, `_includes/`, data-driven nav (`_data/nav.yml`), research areas (`_data/research.yml`), and `_posts/` for news.
- Removed `.nojekyll`. Added the page hero, dropdown menus, mobile menu fixes (border-bottom bleed, transparent nav on inner pages), and light/dark logos.

## 2026-02-23 → 02-26 — Initial static site
- First single-page static site with theme toggle and Korean/English language switching; CNAME added. (Originally published as the `physical-ai-home` repository.)
