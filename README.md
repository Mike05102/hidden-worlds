# HIDDEN WORLDS｜新しい自分に出会う趣味図鑑

[本番サイト](https://hidden-worlds-91b.pages.dev/) · [48趣味の初回体験比較・無料データ](https://hidden-worlds-91b.pages.dev/start/#starter-data) · [学びの索引](https://hidden-worlds-91b.pages.dev/learn/) · [映像図鑑](https://hidden-worlds-91b.pages.dev/watch/)

132の趣味を日本語・英語で紹介する静的図鑑。個別展示264ページを含む1,112の公開URL。会員登録・データベース・有料API・ランタイム課金なし。

## 無料の趣味比較・チェックリスト / Free hobby resources

日本語・English。次の休日に試したい趣味を探したり、教材や記事を作るときの参考にできます。会員登録は不要です。  
Find a first hobby experience, compare practical constraints, or save a checklist for later. No account needed.

| 公開資料 / Resource | 日本語 | English | 内容 / Coverage |
|---|---|---|---|
| 132趣味チェックリスト / Hobby directory | [ウェブ](https://hidden-worlds-91b.pages.dev/learn/#hobby-checklist) · [PDF](https://hidden-worlds-91b.pages.dev/assets/hobby-discovery-checklist-ja.pdf) · [CSV](https://hidden-worlds-91b.pages.dev/assets/hobby-discovery-checklist-ja.csv) | [Web](https://hidden-worlds-91b.pages.dev/en/learn/#hobby-checklist) · [PDF](https://hidden-worlds-91b.pages.dev/assets/hobby-discovery-checklist-en.pdf) · [CSV](https://hidden-worlds-91b.pages.dev/assets/hobby-discovery-checklist-en.csv) | 趣味名・分類・目的・視点・各展示URL / 132 hobbies, categories, goals, perspectives and exhibit URLs |
| 初回体験の比較データ / First-experience comparison | [ウェブ](https://hidden-worlds-91b.pages.dev/start/#starter-data) · [CSV](https://hidden-worlds-91b.pages.dev/assets/hobby-first-experiences-ja.csv) · [JSON](https://hidden-worlds-91b.pages.dev/assets/hobby-first-experiences-ja.json) | [Web](https://hidden-worlds-91b.pages.dev/en/start/#starter-data) · [CSV](https://hidden-worlds-91b.pages.dev/assets/hobby-first-experiences-en.csv) · [JSON](https://hidden-worlds-91b.pages.dev/assets/hobby-first-experiences-en.json) | 48テーマの場所・費用方式・時間・人数・初回体験・準備・関連ガイド / 48 curated experiences, setting, spending route, time, company and preparation |

48件の比較表は編集版（2026-12-22）の体験提案です。料金・所要時間の実測値、利用者調査、人気ランキングではありません。地域・施設・個人の条件は提供元で確認してください。引用する場合は資料名、編集版、上記ウェブページを出典として記載してください。掲載写真等の素材利用条件は各展示に記載されています。  
The comparison is a 2026-12-22 editorial edition of proposed first experiences, not a survey, price quotation, measured duration or popularity ranking. Cite the resource title, edition and its Web page; check individual exhibit credits for media rights.

[全100テーマの展示監査](docs/exhibits.md) に各体験の内容と改修判定を記載。ビルド後に `python tools/mobile-check.py` で日英の全展示をスマホ相当の表示で検証できる。この追加検証のみ Python の Playwright と Chromium が必要。個別に調べる場合はスラッグを引数に渡す。

## ビルドと公開（Cloudflare Pages）

- Node.js 20以上。外部ライブラリのインストール不要。ビルド `npm run build`、検証 `npm test`。
- GitHubで `hidden-worlds` リポジトリの既定ブランチを使用。Cloudflare PagesのGit接続でこの新規リポジトリだけを選択し、Framework preset: None、Build command: `npm run build`、Build output directory: `dist`。既存プロジェクトの設定は変更しない。
- プロジェクトの実際のHTTPSオリジンを、Production変数 `SITE_URL` に設定する（既定値および本番試験の期待値は `https://hidden-worlds-91b.pages.dev`）。Preview環境に `PREVIEW=1` を設定すると検索対象外になる。
- 開通確認: ホーム、`/en/`、日英の `hobbies/moss-terrarium/`、`robots.txt`、`sitemap.xml` を開く。canonicalが実際の本番オリジンと一致すること、言語切替・画像・楽天リンクを確認。
- Google Search Consoleは実際のHTTPS URLプレフィックスを登録。HTMLタグ方式なら値のみを `GOOGLE_SITE_VERIFICATION` 変数に設定し、再公開して所有権確認。その後 `sitemap.xml` を送信し、まず主力3テーマをURL検査。検索掲載・順位は別途測定する。
- オーナー用プレビュービルド `npm run preview` は noindex と空のサイトマップ。公開には `npm run build` で作り直す。プレビュー用ホスティング設定を本番用リポジトリに持ち込まない。

## 収益化の開通

公開URLを [楽天アフィリエイトのサイト情報](https://affiliate.rakuten.co.jp/user/sites/) に追加し、[公式のリンク作成](https://affiliate.rakuten.co.jp/guides/link/) で「苔テラリウム」「青写真」「墨流し」用のテキストリンクを発行する。楽天側の計測IDはテーマ別に設定する。通常の楽天検索には成果報酬がない。

`src/affiliate.json` の例（値を実際に発行したURLに置き換える。パスワードやAPIキーは書かない）:

```json
{"siteVerified":"https://実際の本番オリジン","links":{"moss-terrarium":{"0":"楽天公式のリンクURL"}}}
```

公開オリジンが一致した場合のみ、道具欄の広告表示と `rel=sponsored` を有効化する。計測: Search Consoleで非ブランド検索の表示回数とサイト訪問、楽天のテーマ別レポートで計測済みクリックと確定注文。まず3テーマで合計100クリックを観察する。これは達成目標で、流入・収益の予測ではない。楽天のページから商品画像は転載しない。

## 編集と画像

- `src/collections.mjs` と `src/editorial.jsonl` が個別記事のデータ。 `src/pilot.mjs` は主力3テーマのキット・単品の比較。日英の読み物は `src/exhibit-stories.mjs`、観察のポイントは `src/exhibit-notes.mjs`、主力テーマの画像の代替テキストは `src/exhibit-visuals.mjs`。追加画像は `assets/<slug>-room.webp`、`assets/<slug>-making.webp`、種類別の写真は編集データ順に `assets/<slug>-variant-1.webp`、`-2.webp` などと保存すると自動で掲載される。新しいスラッグとカテゴリを追加したら、生成・公開試験で日英の追加記事と一覧を照合する。
- 展示には本サイト用の生成イメージと、出典・利用条件を記載した写真、図版、映像を使用。商品仕様と画像から推定した特徴を混同しない。
- 画像は解像度別WebPとして `assets/` に収録。 `src/prepare-art.sh` は元の画像シートからWebPを作ったときに使った再現用コマンドで、通常ビルドには不要。

## RCクローリングの3D展示
`assets/rc-rock.mjs` はRCクローリングの日英記事だけで、展示が画面に近づいてから読み込まれる。ローカル同梱の [Three.js r170](https://github.com/mrdoob/three.js/tree/r170)（MIT、ライセンス本文は `assets/vendor/three-r170.LICENSE.txt`）を使用。外部CDNや有料サービスは不要。WebGLが使えないときは展示写真と読み物を表示。走り方を伝えるための作例で、実車の物理計算や製品の性能試験ではない。

## 題材ごとの体験と検索の入口

既存の苔とRCを含む全35テーマに日本語・英語の体験を用意。各記事は読み物の内容をHTMLに保持し、新版の専用コード・スタイルは対象の展示にのみ配信する。墨流しの体験はブラウザ内で描画。分野別ガイドはホーム・関連展示から通常のHTMLリンクでたどれる。Googleでの登録・掲載順位は Search Console で別途確認する。

苔の検索用コラム（日英各3本）は `src/moss-columns.mjs`。仕組みと歴史・手入れ・容器選びを別の問いとして扱い、自然の展示室、はじめ方、苔の展示、コラム同士を通常のHTMLリンクでつなぐ。

青写真とブックヌックの各3本は `src/column-expansion.mjs`。記事群の設定は `src/field-columns.mjs`。テーマ別コラムは各展示・展示室・はじめ方に通常のHTMLリンクを配置。

全35テーマの各3本のコラムは `src/field-columns.mjs` と `src/field-notes/` などで管理。展示、分野別ガイド、関連記事からHTMLリンクで到達でき、本文CTAは該当展示に戻る。巻頭コラムは `src/opening-essay.mjs`。

### 写真で見比べる展示（35テーマ）

- ビスマス：CC BY-SA 4.0標本写真と同じ写真の接写、薄膜干渉の説明模型、室温のA7型データを使った立体格子・単位格子。写真・数値の出典は展示内。薄膜色は定性的。

- 活版：鏡文字の金属版と紙の対照。金継ぎ：同じ茶碗の立体の継ぎ目を拡大しながら追う。

- 苔、蛍光、RC、墨流しの既存体験には観察ポイントを追加。他28テーマは二枚の作例を並べた拡大比較とテーマ別の検証ポイントに変更。

- 出典のある実写真と編集イメージを区別。サイトのURL構造・楽天リンクは変更なし。

### 写真主役の展覧会（全35テーマ）

個別展示の冒頭を大きな主写真と見どころで統一しつつ、写真の順番・テーマ・言葉はテーマごとに編集。掲載データは src/atlas に分割。写真は各画像から拡大できる。図形だけの汎用操作は公開面から撤去。

ビスマスの膜は顕微鏡画像として偽装せず、表面の接写で虹色を観察する。原子は室温Bi-Iの公開パラメーターに基づく3方向の1800×1200 CG。Blenderでの再生成は tools/render-bismuth.py を参照。Web公開側は生成済みWebPのみで、Blenderはビルドには不要。

### Exhibit expansion
The 65 additions live in src/expansion/exhibits.json. Each exhibit ships with two locally served photographs, original-image and reuse links, a separate card thumbnail, a bilingual viewing note and first steps. The build refuses duplicate slugs, repeated source photos or absent rights data; test/check.mjs verifies original routes and expansion-specific image budgets, bilingual links, canonical URLs and discovery links. Per-photo credits identify the source and transformations; share-alike applies to the adapted photos.

## 身体・文化・知性の24テーマ追加

既存サイトにカテゴリー3件と総合手仕事タグを追加。新規24テーマの日英展示、各テーマ3本（計72本の日英144ページ）の独立したコラム、写真・実資料について出典、商用利用可能な条件を各ページに記載。テーマ固有の操作を用意し、数値や模型を実技指導や実測として扱いません。素材・編集データは src/potential/topics.json、専用アセットは assets/potential-* で管理。楽天リンクの既存202件を保ち、新規50件を公式生成・計測IDと実際のリンク先を確認して追加しました。npm run build / npm test に加えて tools/potential-mobile.py が48の新規日英展示を390pxのタッチ対応Chromiumで確認する。実機Safariは別途検証が必要。

### 2026-12-22: evidence-led exhibition and product review

- All 124 catalogue entries have a topic-specific quality and commerce audit in `docs/quality-audit-124.json`. Its statuses distinguish actual replacements from proposed next improvements.
- Eighteen documentary motion exhibits now use licensed real-world motion, three verified playback positions and visual frame previews, scrub and half-speed controls. Nine additional exhibits use real-image detail or historical comparison. The remaining 97 have a documented audit, not a claim of completed visual redesign.
- All 124 topics display five distinct product searches with bilingual selection labels. Only links returned by Rakuten's official generator (and verified for the account's tracking ID) are rendered as sponsored; other searches are ordinary until generated. The generation run received HTTP 429 and stopped. Do not manufacture affiliate destinations.
- `tools/real-review-mobile.py` exercises all 27 revised displays in both languages, and npm tests validate all 620 gear destinations and the existing 628-route sitemap.

### 2026-12-22: Discovery by purpose and five deeper experiences
- One catalogue, seven purpose-based entry points. 124 bilingual, individually written profiles connect each hobby to a concrete achievable discovery and another field via a shared perspective; no promised medical, social or career outcomes.
- Five additional interactive exhibits: actual historic stereo photography and anaglyph alignment; a real-photograph bird-finding loupe; cloud time-series comparison from one recorded scene; live zoom on an actual moving watch; drag, rotate, layer and export a collage using four Met Open Access artworks. The existing 27 revised exhibits are kept. Remaining theme-specific experience upgrades: 92 (not a claim that the site is finished).
- Data/source credit links are inside each exhibit. The discovery check validates 124 bilingual profile/gear/bridge sections, and mobile tests exercise seven collection filters and five interactive exhibits. Affiliate link counts and sitemap remain unchanged.

### WORLD MIX / seven discovery categories
The bilingual landing and starter pages separate fitness/body skills, martial arts/movement culture, craft, nature, science, vehicles/control, and mind/culture. Desired outcomes remain an independent filter. Incompatible goals reset only when a user explicitly switches to a category with no matching exhibits. The opening is a 16-second on-demand original edit and score, with credits for each reused clip/photo. The 1280×720 MP4 and WebP poster are packed and verified at build, with no external media request or autoplay. The home page retains all 124 static exhibit links and canonical URLs. See `tools/world-mix-mobile.py` for touch, actual video playback, mute, replay and category validation.

WORLD JUMP is an original CG fantasy animation and original score. The real-footage WORLD MIX remains selectable; the single inline player pauses the old source before changing it, and neither film automatically plays audio. See `tools/world-jump/` for reproducible source and `tools/world-mix-mobile.py` for both films' switching and replay tests.

### WORLD MIX / WORLD JUMP: people and musical build
The new 23-second live-action film foregrounds a real athlete, ink-brush artist and terrarium maker, then other hobbies. The 17-second fantasy film now has three animated, commercially licensed VRoid Studio characters, original environments and motion. Both use newly arranged original music with an intro, build, chorus and resolution. The prior two films remain accessible in opening credits. See `tools/world-mix-v2/` for source and licenses.

### 2026-12-22: 132 worlds, search discovery and purchase decisions
The live catalogue has grown to 132 exhibits. The eight outdoor/active additions use licensed real photographs, on-demand real video and five official gear links per exhibit. WORLD MIX is now a licensed-rock live-action opening with a kimono/calligraphy sequence. The earlier CG is not the replacement animation; the original new animation remains a separate production task.

This SEO release adds 24 subject clusters (72 original editorial guides, Japanese and English, 144 URLs) in `src/field-notes/next-seo-guides.json`. Each uses three distinct, credited photographic views and four substantive sections; each cluster includes a two-choice product shortlist derived from the same reviewed links on its exhibit. The 24 clusters are part of the 65 original expansion entries, leaving 41 of those without field-note clusters. Five practical bilingual calculators help compare binocular optics, telescope magnification, model railway shelf space, film cost and night exposure. The build also adds nine real-video watch pages per language, a watch library, a searchable learning index covering the entire collection, and a separate image/video sitemap containing only page-specific media. The canonical URL total is 860; image sitemap placements are 1,758 and video entries 18 (bilingual pages).
Run `npm run build && npm test`, `tools/watch-seo-mobile.py` and `tools/guide-calc-mobile.py`. The latter use a local server and `BROWSER_EXECUTABLE` for Chromium. The 30 mobile checks cover actual playback, scene seeks, guide math and both index languages. Search indexing and ranking are independently measured in Search Console; these implementations do not imply a ranking or traffic result.

All 660 gear selections across 132 topics now use official Rakuten-generated links. The 275 previously ordinary links were replaced after checking each actual destination and tracking ID. The shared keyword appears in two appropriately related selections; no links have been guessed. Revenue/traffic are measured separately in the Rakuten report.

### 2026-12-22: complete 132-theme field-note coverage
All 132 hobbies now have three substantive Japanese and English field notes: 396 original articles, 792 localized article routes. The final 41 clusters add 123 new articles/246 localized routes and 32 newly licensed photographs. All 195 articles in the 65 expansion clusters have different main photographs and source credits; start with mechanism/observation, deepen understanding by cultural or technical comparison, then help the reader make a useful first purchase decision. No ordinary shopping links remain; 660 original official Rakuten selections are retained. Seven additional calculators compare fabric dimensions (cross-stitch and quilting), model/paper scales, mosaic pieces, flipbook timing and zine sheets; total twelve practical bilingual calculators. Public sitemap now lists 1,106 canonical URLs; media sitemap has 2,008 image placements plus 18 existing video entries. Actual search indexing and ranking remain separately measured in Search Console. All 1,106 routes and 24 mobile calculator cases were verified locally.

### Exhibition quality sweep and WORLD JUMP redesign
The public audit `docs/quality-audit-132.json` covers all 132 exhibits, with specifically observed shortcomings and independent priorities, not a claim that all are approved. Four high-priority replacements are implemented: Bismuth genuine interactive WebGL 3D with iridescent hopper morphology and data-based A7 lattice; a Cleveland Museum CC0 Tanagra figure 3D scan; a loupe and rigging-discovery tasks on a real four-masted ship model; two authentic viewpoints of the same kusamono vessel with a free source-image loupe. The previous bead still switches and simulated figure turntables are no longer presented. Remaining audit P0/P1 items are a documented worklist.

WORLD JUMP uses four full-scene original video generations (six edited unique-frame sections, no source-frame reuse) and the rock edit. The older cel-composite cut is not presented. WORLD MIX uses a different natural-smiling adult model in kimono and keeps the separate calligrapher's actual brushwork and licensed music. No form-of-production labels in the opening; source credits remain inside their details. Run `tools/world-cel-mobile.py`, `tools/bismuth-three-mobile.py` and `tools/quality-sweep-mobile.py` on a locally served production build for real decode, WebGL and mobile tests.

### Highest-priority exhibition replacements
The four remaining P0 audit entries have been replaced with source-backed interactions: 30 days of official NASA LRO lunar-phase views at 1800px with true time and crater crops; mushroom photography using four 4000px images with a crop/composition studio and three-place in-memory gallery; hand balancing with two licensed moving performances; RC drift with observed vehicle movement plus a clearly identified opt-in official indoor event player. All eight original P0 audit entries have an implementation (not a claim that every one of the 132 experiences meets the user's editorial taste). The user rejected the full-scene WORLD JUMP on character/costume direction, so it is not promoted in the opening while the youthful pop redesign is prepared. WORLD MIX is preserved.

The coin exhibit now uses six individual CC0 collection objects, twelve high-resolution photographs, an authentic rotatable Roman bronze scan, freely movable photo magnification, and a personal collection shelf. All 132 exhibits were simplified to remove false controls, redundant same-page jumps, and generic marketing copy. The 264 mobile layouts were checked with no retired UI, horizontal overflow, broken local anchors, or adjacent short jumps; five gear selections remain on every exhibit. Original source credits and the complete field-note library are retained. See `docs/ui-audit-132.json` and `tools/all-exhibit-ui-mobile.py`. Separate actual touch tests for the coin and the two motion experiences passed in Chromium (iPhone hardware not tested).

### 2026-12-22: discovery and visitor measurement
Free Cloudflare Web Analytics is configured specifically for the public Hidden Worlds domain (production only). No cookie or account registration is added to the site. The two-language homepage now has a descriptive hobby H1 and separate starter, video and learning links; the above-fold opening poster is prioritized without autoplay/loading the MP4. Four activity exhibitions use seven distinct licensed moving examples with measured or observed results, replay and topic-specific touch interactions (bouldering, kettlebell sport, rings and slackline). Five existing high-intent guides were substantially expanded with source-backed decisions for RC crawlers, kintsugi, trail running and bismuth. Canonical URL count remains 1,106; all 660 official gear links are unchanged. Search Console indexing and actual visitor and affiliate outcomes are measured separately.

### Search discovery: maintaining the same-URL sitemap mirror

The production `robots.txt` keeps the normal XML sitemap and image/video
sitemap and also names `https://raw.githubusercontent.com/Mike05102/hidden-worlds/main/sitemaps/sitemap.xml`.
This is a second source for the **same canonical production URLs**, not a new
site, a redirect or a promise that a search engine will crawl or index the site.
Google documents this cross-host arrangement when the target site's own
robots.txt points to the sitemap:
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#sitemap-cross-submission-with-robotstxt

When routes are added, removed, reordered or otherwise change the primary
sitemap bytes, run `npm run sitemap:sync`, then commit the updated
`sitemaps/sitemap.xml` with those changes. The command regenerates the mirror
from the same source as `dist/sitemap.xml` and builds the production site.
Ordinary `npm run build` rejects a missing or stale mirror before rebuilding
the output; `npm test` validates exact bytes and both primary sitemap sets.
Content-only changes with the same URL list do not require mirror updates.
Preview builds cannot update the mirror and do not advertise production
sitemaps. The mirror contains only public canonical paths (no query parameters,
credentials, analytics tokens or verification identities); after publication,
check its stable raw-main URL returns HTTP 200 and compare its bytes/hash to
production `sitemap.xml`. Keep both site-hosted sitemap URLs available; no further Search
Console submission to another property's domain is required for robots-based discovery.

### 2026-12-22: purchasing decisions and sitemap recovery
Seven existing beginner guides (14 Japanese/English routes) and 35 gear explanations now compare purpose, compatibility, necessary items, optional upgrades and official manufacturer examples dated 2026-12-22, without changing any of the 660 existing official Rakuten destinations. Two interactive calculators compare complete starting costs for keyboard and RC drift equipment using user-entered prices. All 1,106 canonical routes remain; new mirror discovery is a redundant crawl hint, not evidence of search indexing.

### General-query SEO: real search intent, shareable resource and media search
The existing /start/ is a bilingual beginner-discovery hub: 24 authentic starter suggestions filtered by location, cost approach, time and companion preference, a directly crawlable list of all 132 topics, and specific links to existing exhibitions and guides. Homepage and 10 collection title/heading descriptions match the user's intent without adding doorway pages. The existing /learn/ includes a free interactive personal checklist, print-friendly JA/EN PDFs and CSV with all 132 canonical links and actual categories, so readers can save and share a useful resource. Media SEO uses actual visible source URLs, fixes intrinsic dimension and Article/OG primary-image alignment, enriches the existing video-first metadata, and includes meaningful nested images in the image sitemap; no fake photo views, keyword stuffing, or paid links. Existing 1,106 canonical URLs, all 660 official Rakuten destinations and sitemap mirror remain. Google rankings and backlinks are outcomes to be measured, not claims of implementation.

### Starter comparison (2026-12-22)
The existing bilingual /start/ finder compares 48 individually curated first experiences by setting, starting route, time and company; all 132 direct catalogue links remain. Up to three can be compared, removed, and shared as a fragment link in either language. No profile data is sent or stored. The canonical route count and affiliate URLs are unchanged. Comparison buttons are progressive enhancement; all starter descriptions and guides remain HTML-readable without JS.

### First-experience data and crawl-discovery guard
The bilingual comparison on `/start/#starter-data` derives its 48 editorial routes and free CSV/JSON from the same data as the interactive finder: setting, purchase route, time, company, first activity, preparation, and exact guide/exhibit URLs. Counts describe these suggested routes, not statistical market or survey results. A native expandable table and edition/citation information remain readable without JavaScript. Downloads use canonical headers pointing at the human-readable resource; no new sitemap pages were introduced.

The crawl-discovery test now walks real static HTML links for every canonical route, preventing isolated pages independently of sitemap submission. The current 1,106 routes have no orphan pages; each language's 553 pages are reachable from its own homepage within two link hops.

### Mobile media loading
The original high-resolution hero media remain available with the same canonical article and image metadata. Seventeen particularly large heroes have 24 same-photo, quality-checked responsive renditions (800px and selected 1200px candidates), with the original fallback. Seventy-four bilingual video placements retain the original video and poster, while initial metadata loads near the viewport. Dedicated video watch pages are unchanged. Expensive below-fold image labs initialize near the viewport with full-size source material. Automated tests guard responsive dimensions, meaningful byte savings, retained originals, deferred video setup and bilingual link discovery. Mobile touch regression checks include the deep-view and four sports exhibits.

### Search entrances for first activities
The bilingual `/start/at-home/` guide is a new canonical route for people looking for at-home hobbies. Twelve independently edited examples connect four distinct interests (room, making, thinking, personal objects) to space constraints, a real first activity and what to consider before buying. Group comparison links open the existing 3-choice tool, and each item links to its specific exhibit and gear guide. The existing body category includes a six-hobby beginner movement decision section instead of a duplicate sports landing page. The bilingual sitemap mirror is synced for the 2 added canonical URLs; no affiliate destinations or original media assets changed.

Nine existing purchase-related guides now include two relevant options each (36 bilingual placements) using the already reviewed Rakuten URLs for their respective themes. All 660 unique tracking destinations remain unchanged. Original photo sources and licenses are listed in a compact disclosure on the new and updated comparison pages.
