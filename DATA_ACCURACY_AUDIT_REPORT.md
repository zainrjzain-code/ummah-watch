# UMMAH WATCH — Comprehensive Data Accuracy & Live Freshness Audit Report

**Audit Date:** November 30, 2026  
**Audited Platform:** `https://ummah-watch.vercel.app` & Local Production Repository (`C:\Users\Hp\Documents\UMMAH-WATCH\`)  
**Methodology:** Independent line-by-line review of all 9 platform tabs against official free primary APIs (**World Bank WDI**, **OpenAlex**, **UNHCR Population API**, **International RSS Wires**) and primary institutional publications (**UN OCHA GHO 2025/2026**, **Pew Research Center**, **UNESCO Science Report**). Zero figures were invented or silently overwritten.

---

## Executive Summary of Audit Findings

| Status Category | Key Findings | Action Taken |
| :--- | :--- | :--- |
| **FIXED & NOW LIVE AUTO-UPDATED** | **World Bank GDP** for major nations was 5%–44% outdated (`TUR` $1.11T vs live 2025 **$1.60T**, `SAU` $1.07T vs **$1.28T**, `PAK` $338B vs **$407.3B**, `NGA` $363B vs **$290.8B**). | Built `GET /api/live/worldbank` (`mrnev=1`) + live UI hydration + `Verify World Bank ↗` links + explicit fallback status on failure. |
| **FIXED (`SOURCES DIFFER` DISCLOSED)** | **Contributions Today** displayed static `5.15M+` world papers (SCImago/UNESCO) while live **OpenAlex 2024 `type:article`** reports **`6,049,341` (`6.05M`)** and **`IDN: 592K`** (includes Garuda open portals vs Scopus ~71.8K). | Built `GET /api/live/openalex` (`publication_year:2024,type:article`) + live UI hydration + per-country `Verify ↗` OpenAlex links + explicit **`SOURCES DIFFER`** banner. |
| **FIXED (BROKEN FEED REPLACED)** | **ReliefWeb RSS** returned `ok: False, count: 0` on live Vercel. **Admin Panel** hardcoded `"news_articles": 60`. | Replaced dead ReliefWeb RSS with 3 verified working feeds (**BBC Asia**, **BBC Africa**, **France 24**); replaced hardcoded `60` with live computed count. |
| **UPGRADED LIVE API** | **UNHCR API** only returned top 15 raw rows without ISO3 mapping. | Upgraded `GET /api/live/unhcr` to aggregate `refugees`, `idps`, `asylum_seekers` by `coo_iso` with exact year (`2024`) and `Verify UNHCR ↗` links. |
| **EXPLICITLY LABELED CURATED / MANUAL** | **UN OCHA People in Need (PIN)**, **Funding Gaps**, **Jobs Needed**, **Food Need**, and **Pew Global Muslim Population** do not expose a single key-free real-time JSON API. | Labeled clearly as **`CURATED SNAPSHOT (2024–2025)`** / **`ESTIMATED`** in the UI with direct **`Verify OCHA ↗`**, **`Verify FTS ↗`**, and **`Verify UNHCR ↗`** links; never presented as live real-time. |

---

## Tab-by-Tab Verification Matrix (All 9 Sections)

### Tab 1: 3D Global Observatory (Macro KPIs, Globe Pins & Watchlist)
| Claim / Metric | Displayed Value | Verified Primary Source & Link | Source Date | Result | Update Path & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Global Muslim Population | `2.0B+` (~25%–26% of world) | [Pew Research Global Religious Futures](https://www.pewresearch.org/religion/) | 2020–2025 Projection | **VERIFIED (Curated)** | Pew publishes multi-year demographic reports (no live API). Manual annual review. |
| 57 Majority + 13 Tracked Minorities | `57` Majority / `70` Tracked | [World Bank Country List](https://data.worldbank.org/country) | Ongoing | **VERIFIED** | Static sovereign registry; conditions dynamically synced via `/api/live/conditions`. |
| Watchlist GDP Figures | Previously 2023 static (`TUR $1.11T`, `SAU $1.07T`) | [World Bank WDI `NY.GDP.MKTP.CD`](https://data.worldbank.org/indicator/NY.GDP.MKTP.CD) | **2025 Live API** | **UPDATED (LIVE)** | Auto-hydrated on load via `GET /api/live/worldbank`. |
| Country Condition Tiers (`CRITICAL`–`STABLE`) | Baseline + Live Overrides | `/api/live/conditions` + Admin RBAC | Real-Time (5 min poll) | **VERIFIED (Hybrid)** | Auto-tracks 24h RSS signals; official severity overrides require Admin verification to prevent false-positive red alerts. |

### Tab 2: Crises of the Muslim World (`By Issue (8)` & `By Country (14)`)
| Country / Claim | Displayed Value | Verified Primary Source & Link | Source Date | Result | Update Path & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Global Humanitarian Context (OCHA GHO) | 14 tracked Muslim-world crises | [UN OCHA Humanitarian Action](https://humanitarianaction.info/) / [FTS](https://fts.unocha.org/) | GHO 2025 (305M) / GHO 2026 (~240M) | **OUTDATED / CURATED SNAPSHOT** | Clearly labeled **`CURATED SNAPSHOT (2024–2025)`** with `Verify OCHA ↗` & `Verify FTS ↗`. OCHA PIN figures shift monthly and lack a simple key-free JSON feed. |
| Palestine (`PSE`) PIN & Displaced | `3.3M` PIN · `1.9M+` IDPs | [UN OCHA oPt](https://www.ochaopt.org/) / [UNRWA](https://www.unrwa.org/) | 2024–2025 Ref | **VERIFIED SNAPSHOT** | Manual update from OCHA oPt monthly situation reports. |
| Sudan (`SDN`) PIN & Displaced | `24.8M` PIN · `11.4M+` Displaced | [UNHCR Sudan](https://data.unhcr.org/) / [UN OCHA](https://humanitarianaction.info/) | 2024–2025 Ref | **SOURCES DIFFER / EVOLVING** | Displacement rose above 12M+ in 2025 updates; UNHCR live API provides official annual baselines (`api.unhcr.org`). |
| Afghanistan (`AFG`) Refugees & IDPs | `23.7M` PIN · `6.3M` Displaced | [UNHCR API](https://www.unhcr.org/refugee-statistics/) (`5.77M` ref + `3.20M` IDPs in 2024) | **2024 Live API** | **UPDATED / SOURCES DIFFER** | Live UNHCR API reports combined refugees + IDPs (~8.97M); OCHA PIN is curated snapshot. |
| Yemen, Syria, Somalia, Rohingya, Lebanon, Nigeria, Chad/Sahel, Pakistan, Bangladesh | 2024–2025 OCHA/UNHCR/WFP figures | [UNHCR](https://www.unhcr.org/refugee-statistics/) / [UN OCHA](https://humanitarianaction.info/) | 2024–2025 Ref | **CURATED SNAPSHOT** | Marked explicitly as Curated Snapshots with direct `Verify ↗` links; manual quarterly update workflow. |
| China (Xinjiang) & India (Kashmir/Minorities) | `~12M Affected Region` / `Monitoring Scope` | [UN OHCHR](https://www.ohchr.org/) | 2022–2024 Ref | **DISPUTED / QUALITATIVE** | Explicitly non-quantitative monitoring scope; no live API exists; manual human-rights audit only. |

### Tab 3: Global News & Live Wire
| Feed / Metric | Displayed Value | Verified Source | Source Date | Result | Update Path & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BBC World & BBC Middle East RSS | Live articles (`ok: True`) | [BBC News RSS](https://feeds.bbci.co.uk/news/world/rss.xml) | Real-Time | **VERIFIED LIVE** | Auto-fetched on visit + daily Vercel Cron; deduplicated by title+URL SHA-256. |
| The Guardian World RSS | Live articles (`ok: True`) | [The Guardian RSS](https://www.theguardian.com/world/rss) | Real-Time | **VERIFIED LIVE** | Auto-fetched on visit + daily Vercel Cron. |
| UN ReliefWeb RSS | Returned `ok: False, count: 0` | ReliefWeb XML (blocked/timeout) | Broken | **FIXED (REPLACED)** | Replaced with 3 verified working feeds: **BBC Asia (17)**, **BBC Africa (30)**, **France 24 (24)**. |
| Direct vs. Indirect Classification | Keyword-based impact classifier | Internal NLP/keyword rules | Real-Time | **VERIFIED (Automated)** | Rule-based classifier; noise sports/entertainment filtered out. |

### Tab 4: Global Data & Ummah Needs (70-Country Matrix)
| Column / Metric | Displayed Value (Before Audit) | Verified Live World Bank Value (2025) | Source Link | Result | Update Path & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| National GDP (`TUR`, `IDN`, `SAU`, `MYS`, `PAK`, `BGD`, `EGY`, `IRN`, `NGA`, `QAT`, `MAR`) | `TUR $1,108B`, `SAU $1,068B`, `PAK $338B`, `NGA $363B`, `MAR $141B` | **`TUR $1,597.3B`**, **`IDN $1,445.6B`**, **`SAU $1,276.9B`**, **`MYS $472.2B`**, **`BGD $456.3B`**, **`PAK $407.3B`**, **`EGY $365.3B`**, **`IRN $362.7B`**, **`NGA $290.8B`**, **`QAT $215.6B`**, **`MAR $182.4B`** | [World Bank WDI](https://data.worldbank.org/indicator/NY.GDP.MKTP.CD) | **UPDATED (LIVE API)** | `GET /api/live/worldbank` fetches `mrnev=1` live for 39+ tracked nations with `retrieved_at` + `Verify ↗`. |
| Adult Literacy (%) | Curated World Bank / UNESCO values | [World Bank `SE.ADT.LITR.ZS`](https://data.worldbank.org/indicator/SE.ADT.LITR.ZS) | 2021–2024 | **CURATED SNAPSHOT** | World Bank literacy surveys are published irregularly every 3–5 years; annual manual check recommended. |
| Jobs Needed, Food Need, Aid Needed | Curated estimates per country | ILO / WFP / UN OCHA composite estimates | 2024–2025 | **ESTIMATED / MANUAL** | Explicitly labeled `Jobs/Food/Aid: Curated 2024–2025 Estimates` in UI provenance bar; no single free real-time API. |

### Tab 5: Country Profiles & Ummah Synergy Matcher
| Section | Displayed Data | Verification Status | Update Path & Limitation |
| :--- | :--- | :--- | :--- |
| 70 Country Dossiers | GDP, Population, Condition, Heritage/Crisis Plates | **HYBRID (Live GDP + Conditions; Curated Prose)** | GDP & Condition tiers hydrate live from `/api/live/worldbank` and `/api/live/conditions`; editorial strengths/challenges are curated narratives. |
| 6-Domain Synergy Matcher (Food, Capital, Tech, Literacy, Water, Defense) | Capability pairings & Win-Win blueprints | **CURATED ANALYTICAL FRAMEWORK** | Strategic policy/economic capability directory; manual semi-annual review. |

### Tab 6: Solutions & Prophetic Action
| Section | Displayed Data | Verification Status | Update Path & Limitation |
| :--- | :--- | :--- | :--- |
| Quranic Verses & Sahih Hadith References | Surah:Ayah citations + Bukhari/Muslim refs | **VERIFIED PRIMARY TEXTS** | Immutable classical scholarship; verified via [AlQuran.cloud](https://alquran.cloud/) and [Sunnah.com](https://sunnah.com/). |
| Humanitarian Partner Links | Official relief organization URLs | **VERIFIED OFFICIAL LINKS** | Static verified URLs; periodic link-health check recommended. |

### Tab 7: Support & Contribute (KYB Exchange)
| Section | Displayed Data | Verification Status | Update Path & Limitation |
| :--- | :--- | :--- | :--- |
| Non-Custodial Matching Policy & KYB Checklist | Form intake + PDF/IMG magic-byte check | **VERIFIED LIVE SYSTEM** | Persists to Supabase PostgreSQL once `GRANT` SQL is run; instant Resend email alert active. |

### Tab 8: Contributions Today (Global Science, Research & Milestones)
| Claim / Metric | Displayed Value (Before Audit) | Verified Live OpenAlex 2024 (`type:article`) | Source Link | Result | Update Path & Limitation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Global Annual Peer-Reviewed Papers | `5.15M+` (SCImago/UNESCO baseline) | **`6,049,341` (`6.05M`)** peer-reviewed journal articles (`10.95M` all works) | [OpenAlex 2024 Articles](https://openalex.org/works?filter=publication_year:2024,type:article) | **UPDATED (LIVE API) & SOURCES DIFFER** | `GET /api/live/openalex` live-updates global & 16-country counts + displays explicit `SOURCES DIFFER` note explaining OpenAlex vs Scopus/SCImago. |
| Top 16 Country Annual Articles | Static SCImago (`IRN 78.5K`, `TUR 74.2K`, `IDN 71.8K`) | **Live OpenAlex 2024:** `IDN 592.1K`, `TUR 122.8K`, `SAU 74.4K`, `IRN 70.3K`, `EGY 68.1K`, `PAK 61.2K`, `MYS 57.9K`, `NGA 51.5K`, `IRQ 40.1K`, `BGD 20.5K`, `MAR 17.0K`, `ARE 15.7K`, `KAZ 15.4K`, `DZA 13.9K`, `TUN 9.7K`, `QAT 6.6K` | Direct per-country OpenAlex filter links | **UPDATED (LIVE API)** | 100% live via `/api/live/openalex`; each bar includes direct `OpenAlex ↗` verify link. |
| Growth Since 2005 (`3.8% → 11.0%`) | UNESCO Science Report trend | [UNESCO Science Report](https://www.unesco.org/reports/science/2021/en) | 2021 Report | **CURATED TREND** | Labeled `UNESCO Science Report (Curated Trend)` in UI. |
| 8 Modern Milestones & 6 Books | BioNTech, Nobel 2023/2015, MBZUAI, Türksat 6A, OpenLibrary | Official NobelPrize.org / BioNTech / MBZUAI / OpenLibrary links | 2009–2024 | **VERIFIED** | Direct official verification links on every card. |

### Tab 9: Admin Panel (Hidden RBAC Console)
| Metric | Displayed Value (Before Audit) | Audit Finding | Result |
| :--- | :--- | :--- | :--- |
| `INDEXED NEWS` KPI | Hardcoded `60` in `api/index.py` | Fabricated constant instead of live wire count | **FIXED** — now computes `len(live_arts)` dynamically. |
| `ACCOUNTS`, `TOTAL INTAKE`, `PENDING`, `VERIFIED` | Live DB queries | Accurate; requires Supabase SQL `GRANT` for permanent PostgreSQL persistence across cold starts | **VERIFIED (Requires 4-line SQL GRANT)**. |

---

## Practical API & Source Limitations
1. **World Bank API (`api.worldbank.org`):** 100% free, no key, reliable — however some nations lag 1–2 years behind (e.g., UAE 2025 GDP not yet published, solved via `mrnev=1`), and conflict zones (Syria, Yemen, Palestine) have sparse recent economic series.
2. **OpenAlex API (`api.openalex.org`):** 100% free, no key — indexes open global repositories & national journal portals (like Indonesia's Garuda), producing significantly higher counts than selective commercial databases (Scopus/Web of Science). Clearly disclosed in UI.
3. **UNHCR API (`api.unhcr.org`):** 100% free, no key — publishes authoritative annual/mid-year displacement totals (2024–2025), not hourly conflict casualties.
4. **UN OCHA GHO / IPC / Pew Research:** No single free unauthenticated real-time JSON API exists for monthly country PIN or religious demographic projections — these MUST remain transparently labeled **Curated Snapshots** with direct **`Verify ↗`** links and a manual quarterly update workflow.
5. **Vercel Hobby Free Serverless:** Free tier allows 1 daily Cron job (`0 6 * * *`) and 10s function execution limit; all live APIs include 6–8s timeouts and explicit **`FALLBACK SNAPSHOT`** banners on failure so stale data is never silently presented as live.
