# HIDDEN WORLDS｜世界の知られざる趣味図鑑

124の趣味を日本語・英語で紹介する静的図鑑。個別展示248ページを含む628 URL。会員登録・データベース・有料API・ランタイム課金なし。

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
