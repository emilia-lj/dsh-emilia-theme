# NOTICE · Third-party artwork

The Emilia artwork embedded in this plugin is **not** original hand-drawn CSS/SVG art and is
**not** covered by the MIT licence that applies to the plugin's source code. Most of it is official
anime/merchandise artwork; two portraits (Sections 3, `idol` and `wedding`) are fan-style artwork supplied by the user. All of it is used here for a non-commercial fan-made theme.

## Copyright

©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活1製作委員会
©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活2製作委員会
©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活3製作委員会
©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活4製作委員会

*Re:ゼロから始める異世界生活* / *Re:Zero − Starting Life in Another World* and its characters
belong to their respective rights holders. This plugin is not affiliated with or endorsed by them.

## Sources

Sections 1 and 2 below are official Re:Zero anime sources; Section 3 lists eight further portrait backdrops of mixed origin (user-supplied fan-style art, event scans with SAMPLE lettering, and one official merchandise page). The files are downloaded only during
development and are not shipped in the npm package; the derived crops are what ships, inlined
as `data:image/webp;base64,…` inside `src/client.js` and `src/boot-art.js`.

### 1. 2018 birthday illustration (birthday-dress Emilia hero, Puck, winter avatar)

Source pages: the official *Re:Zero* 2018 birthday campaign —
<https://jp.mercari.com/item/m11023462397> (B2 tapestry listing, the cleanest source of the
red-dress birthday illustration used for the hero cutout) and the campaign
booklet cover *Re:ゼロから始めるエミリアの誕生日生活 2018* (used as a colour and hair-detail
reference while matting). The character illustration shows Emilia in the red birthday dress
holding a bouquet of flowers.

| Shipped asset | Source | How it is used |
|---|---|---|
| `assets/art/emilia-hero.webp` (1500×2539) | 2018 birthday illustration, matted and 4× upscaled from the cleaned cutout | Default full-body illustration: standing on the **left** of the new-session / active-chat backdrop, of the boot screen and of the persistent page backdrop. The inlined `hero` entry points at this file. |
| `assets/art/emilia-sidebar.webp` (955×1500) | same illustration, separate softer crop for the sidebar | **Kept in the bundled assets only; no longer drawn.** Introduced in 3.1.0 as a watermark-style backdrop behind the sidebar lists, it was retired in 3.2.0 in favour of a picture-free mood wash (`ART.sidebar` remains as a data key in the bundled `src/client.js`, but no CSS rule or DOM node references it). |
| `assets/art/emilia-bday.webp` (320×320) and `assets/art/emilia-bday-avatar.webp` (320×320) | same illustration, circular face crops | `emilia-bday-avatar.webp` was the default circular avatar in 3.3.0–3.4.x. Since **3.5.0 it is kept on disk but no longer bundled or referenced** (the old crop is superseded by `emilia-default-avatar.webp`). `emilia-bday.webp` stays a bundled candidate only. |
| `assets/art/emilia-default-avatar.webp` (320×200 WebP, VP8X + VP8, 16,536 bytes, sha1 `9f93a278e4138829c726cfccd357ff556ec37fe0`) | **User-supplied image** (the portrait the user had uploaded and saved in 3.4.x as `user:legacy-face`; extracted read-only from the user's own browser storage and added to the repository by the project owner) | The **default built-in avatar since 3.5.0**: inlined byte-for-byte as `ART.avatar` in `src/client.js` and `src/boot-art.js`; used by the sidebar mark (28 px), dock mark (20 px), panel 「默认头像」 tile, built-in preset summary, and embedded in `icon.svg` as a rounded badge (since v3.6.0 the badge is a full-bleed 256×256 square-cropped, locally upscaled derivative — a 16,046-byte WebP derived from this picture, not the original bytes; see “Plugin icon” below) The picture shows Emilia resting her cheeks on both hands (not the old circular birthday crop). See “User-supplied default avatar” below for the rights note. |
| `assets/art/emilia-winter.webp` (256×256) | winter-outfit sheet from <https://re-zero-anime.jp/hyoketsu/> (`./images/character-fig.png`), square crop of her hooded face | Legacy winter-smile asset. Since 3.3.0 it is **no longer the default avatar** (replaced by `ART.avatar`, the birthday portrait); still bundled as `ART.winter` but not shown as an avatar. |
| `assets/art/puck.webp` (242×245) | same winter sheet, the small cat-like spirit (Puck) beside her | Puck resting at the bottom right of the backdrop, floating near the composer. |

The matting and upscaling were done locally in the `.research/` working folders (Real-ESRGAN
ONNX upscaler plus alpha shaping / colour decontamination). Neither the raw sources nor the
upscalers are part of the npm package — only the derived WebP files above are shipped
(inlined as data URIs in `src/client.js` and `src/boot-art.js`).

### 2. TV anime character page (mood portraits)

Source page: <https://re-zero-anime.jp/tv/character/>

| Shipped asset | Source file on the official portal | How it is used |
|---|---|---|
| `assets/art/emilia-idle.webp` (256×256) | `https://re-zero-anime.jp/tv/assets/character/f/2.webp` (832×416, centre expression) | Legacy mood portrait (`idle`); still bundled as `ART.idle` but the follow-mood avatar option was retired in 3.3.0. |
| `assets/art/emilia-work.webp` (256×256) | same `f/2.webp` (left expression) | Surprised portrait for the `working` mood. |
| `assets/art/emilia-done.webp` (256×256) | same `f/2.webp` (right expression) | Laughing portrait for the `done` mood. |
| `assets/art/emilia-wait.webp` (256×256) | `https://re-zero-anime.jp/tv/assets/character/n/2a.webp` (300×300) | Hooded chibi portrait for the `waiting` mood. |

Up to 3.2.0 these four were used when the avatar option was set to follow the mood (「随心情换表情」). In 3.3.0 that option was removed from the UI and old `mood` selections map to the birthday avatar; the four files remain in the bundle only as legacy `ART` keys. The transparent-background cleanup, the crops and the
white outline on these portraits were made locally from the official files.

### 3. Built-in character portrait backdrops (v3.6.0, eight additional backdrops)

The eight portraits below were supplied by the project owner as reference images (some are scans/photos of
event or magazine covers carrying "SAMPLE" watermarks and printed title lettering). They were cleaned up
locally in the `.research/pet/` working folders (watermark/lettering removal, inpainting, background removal and
where noted AI upscaling), cropped to the character and saved as transparent WebP files. They are **non-commercial
secondary works** of birthday/event illustrations and campaign art (some official key visuals or banners, some
fan-style); all rights remain with the original authors and production committees, and none of them is covered by
the MIT licence. Where a public source page could be confirmed it is listed; otherwise the entry is marked as
user-supplied with no confirmed public URL. Raw sources, model weights and helper scripts are not part of the npm
package.

**Year attribution and naming (v4).** Panel labels and the panel order now start with the work's year — ascending,
same-year entries in introduction order — and the default hero is「2018 生日贺图 · 爱蜜莉雅与帕克」. The years come from:
2018 default hero (2018 birthday illustration already listed in section 1); 2019 *エミリアの誕生日生活2019 in 渋谷マルイ*
art; 2021 *…2021 in 渋谷マルイ* booklet; 2022 *…2022* event art; 2023 *Two Witches' Eventful Journey*; 2024 Bushiroad
Creative birthday tapestry; 2026 birthday illustration (source year of the supplied image). The two 2020 entries were
resolved as follows: (a) **idol / 白花冠礼服** — the supplied 2415×1736 composite matches the key visual on Bushiroad
Creative's『Re:ゼロから始めるエミリアの誕生日生活2020 in 渋谷マルイ』event page
(<https://bushiroad-creative.com/pages/emilia_bd_2020/>, event 2020-09-11…09-23, 描き下ろしイラスト); the page's
4206×3024 image (`…/renew/05731daa-96e3-45e3-a3a1-796cae5da5d2.jpg`, kept at `.research/tmp/year-check/b2020_4.jpg`)
compared with the supplied art at matched scale gives greyscale correlation 0.9977 / MAE 0.0097. So this is a 2020
campaign illustration (not a fan work as earlier assumed). (b) **wedding / 花田婚礼** — the supplied 1920×1080
flower-field banner was matched through the SauceNAO index (Danbooru 7216963 / Gelbooru 9624781) to the X/Twitter
post by @ReZeroGacha,「Emilia Birthday Celebration Banner & Event Missions out!」,
<https://x.com/ReZeroGacha/status/1308429660297064449>, posted 2020-09-22 15:35 UTC = 2020-09-23 JST; its media
`Eih51mmWsAAxoEw.png` (847×476) has greyscale correlation 0.9749 / MAE 0.0235 against the supplied image. It is a
2020 birthday campaign banner from the *Re:Zero -Lost in Memories-* English news account (saved as
`.research/tmp/year-check/tweet_1308429660297064449.png` / `.json`).

| Shipped asset (`ART` key, `builtin:bg:<key>`) | Panel label | Final size | Source as known | Cleanup & known limitations |
|---|---|---|---|---|
| `assets/art/emilia-idol.webp` (`idol`, 70 KB) | 2020 生日生活 · 白花冠礼服 | 679×992 | User-supplied image (2415×1736); official key visual of the『エミリアの誕生日生活2020 in 渋谷マルイ』Bushiroad Creative event page <https://bushiroad-creative.com/pages/emilia_bd_2020/> — Emilia in a white flower-crown dress singing into a microphone (greyscale correlation 0.9977 with the page image; see year attribution above). | Matte done with a background-colour key + morphological removal of the stage line art + ISNet only as a shape prior for fine hair. Limitations: contour is slightly hard/anti-aliased at 1–2 px; the long loose strand on the right is cut hard at the thin parts; pale-blue tulle is kept opaque (no real translucency); the dress is cut by the source frame at the bottom/left/right; the area between the legs and microphone is opaque because the original has light fabric there, no visible stage. Native 1×, no upscaling. |
| `assets/art/emilia-wedding.webp` (`wedding`, 199 KB) | 2020 生日纪念 · 花田婚礼 | 900×1030 (from 932×1067) | User-supplied 1920×1080 image; flower-field wedding banner of Emilia with a bouquet (Puck in the same picture is excluded), published by @ReZeroGacha on 2020-09-23 JST as the *Re:Zero -Lost in Memories-* 「Emilia Birthday Celebration Banner & Event Missions out!」 (<https://x.com/ReZeroGacha/status/1308429660297064449>; greyscale correlation 0.9749 with its media). | Alpha reworked to remove red roses/green leaves showing between loose hair at the lower left and cuff flowers; bouquet, petals, ribbons and glints kept. Limitations: flower gaps between hair at the lower left were cleared to pure transparency instead of redrawing hair; a few low-alpha green/olive specks remain; the cyan-green fringe at the top of the head was attenuated; the ribbon on the right is cut where the previous alpha ended. Native 1× (then downscaled to 1030 px tall for the bundle), no AI upscaling. |
| `assets/art/emilia-bday26.webp` (`bday26`, 147 KB) | 2026 生日贺图 · 花冠长裙 | 782×1142 | User-supplied 2026 official-style birthday illustration (1280×1280) carrying a printed title band and a logo. Search did not confirm a public URL for this exact raster. | LaMa inpainting with glyph-tight masks for the title band across the bodice/skirt and the lower-right logo, then ISNet cutout and manual healing of a ~4×5 px dark speck in the lower-right hem. Limitations: the former title band (≈84 px tall) and logo area are LaMa-generated folds/stocking texture, not original pixels; 2–4 px bright soft fringe remains along the white tulle hem; a few thin strokes near former lettering are slightly faded. |
| `assets/art/emilia-bday21.webp` (`bday21`, 135 KB) | 2021 生日生活 · 红棕礼服 | 717×1354 (2×) | User-supplied 800×800 scan of the *Re:ゼロから始めるエミリアの誕生日生活 2021 in 渋谷マルイ* short-story booklet cover (*Happy Diary*), carrying a translucent grey SAMPLE watermark and black/white-outlined title lettering; the same cover appears in the search log for that booklet. | SAMPLE partially inverted by local gain (multiplicative darkening) and LaMa for ghost strokes on the skirt/stocking; title lettering over the left leg inpainted (≈180 px of the leg rebuilt by LaMa); ISNet cutout; Real-ESRGAN x2plus-fp16 2× RGB with Lanczos alpha. Limitations: source is low-res, result is AI-upscaled, not native HD; the left-leg section formerly under the title (knee to above ankle, ≈y500..675) is model-reconstructed (slightly softer than the right leg); a very faint pink-grey patch may be noticeable on the skirt's left-centre on dark backgrounds; some pale-purple hair strands have slightly grey-white semi-transparent edges. |
| `assets/art/emilia-bday19.webp` (`bday19`, 64 KB) | 2019 生日生活 · 白色水手服 | 478×1209 (from 248×614, 2×) | User-supplied 650×650 SAMPLE image of the *Re:ゼロから始めるエミリアの誕生日生活2019 in 渋谷マルイ* event art (white sailor-style outfit), from the official/PR announcement family listed in the search log (<https://prtimes.jp/main/html/rd/p/000002134.000014827.html>). | The old inpaint erased the shins, so the raw + original ISNet alpha were reused; the grey SAMPLE on the socks and the dark label over the ankles were handled by deterministic geometric rebuild of three leg bands (y412..462, y465..512, y529..560) resampled column-wise between clean rows; edge decontamination removed white fringe; final RGB was upscaled 2× with Real-ESRGAN x2plus-fp16 and alpha with Lanczos (bundle adds 10 px transparent margin). Limitations: rebuilt sock bands are smooth interpolated fills — interior fold/contour lines and the shoe-top/sock transition lines there are missing or softened, faint vertical streaks visible at high zoom; right-sock outline is straight-line interpolated; the hair/hip edges keep the original soft grey halo. |
| `assets/art/emilia-tea22.webp` (`tea22`, 187 KB) | 2022 茶会 · 紫衣抱玩偶 | 900×2242 (from 1312×3268, 2×) | User-supplied 1240×1747 SAMPLE image of the *Re:ゼロから始めるエミリアの誕生日生活 2022* event art (purple dress, holding a plush), from the campaign's official/PR image family. | Translucent SAMPLE ink was estimated (≈16.3 % opacity, ink ≈ RGB(112,107,100)) and inverted on the skirt to restore folds; the lettering occluding the left ankle (≈y1458..1525 in the 2× frame) was rebuilt by skin-tone profile interpolation; ISNet cutout on cleaned RGB; Real-ESRGAN x2plus-fp16 2×. Limitations: under very high contrast a ±2–3 level tonal ripple may show on the skirt; tulle/hair tips have soft pale edges; the ankle is synthetic. |
| `assets/art/emilia-journey23.webp` (`journey23`, 123 KB) | 2023 旅路 · 紫裙蛋糕 | 876×1688 (438×844 ×2) | User-supplied 638×900 image of the *Two Witches' Eventful Journey* (2023) cover art, purple-dress Emilia with a cake, with SAMPLE and title lettering baked in; the same frame exists clean at half size (319×450 cover, used only as reference) from an official X post; the account (<https://x.com/Rezero_official>) is confirmed, but the exact post could not be matched in the search log, so the precise tweet URL is unconfirmed (the 319×450 clean cover may instead come from the 2023 PR Times release <https://prtimes.jp/main/html/rd/p/000006958.000014827.html>, which carries a 318×450 official image — treat this as a probable, not confirmed, source). | Title glyphs on the left stocking, left ankle and right shoe removed with LaMa; faint SAMPLE on the dark skirt removed with a second median-deviation LaMa pass; ring remnant in the right shoe flattened with Telea; ISNet cutout; Real-ESRGAN x2plus-fp16 2× with Lanczos alpha. Limitations: AI upscale/smoothing, not original HD; text-covered areas are synthesised (right-shoe rosette ornament became a plain vamp); very faint watermark contrast left on pale twintails; all fine detail comes from the 638×900 raster. |
| `assets/art/emilia-star24.webp` (`star24`, 298 KB) | 2024 星夜 · 流星蓝衣 | 900×1872 (RGBA final 1180×2454, native crop 590×1227, ×2 AI) | Official merchandise art, not a scan: *Re:ゼロから始める異世界生活 ビッグタペストリー エミリアの誕生日生活2024ver. エミリア* (Bushiroad Creative event page <https://bushiroad-creative.com/events/emilia-bd-2024/>, full-size product image `.../2024/08/06101539/ビッグタペストリー_エミリアs.png` 1500×1500, ©TNK,K/Re:ZERO3P). The 917×1199 MF Bunko J 2024 birthday cover originally supplied (large black title across the lower half) was unusable for matting and was replaced by this clean official full-body tapestry art. | Tapestry carries two rows of large translucent grey "SAMPLE" outline letters (thin stroke outlines plus broad low-contrast diagonal bands) across the sheet. Thin outlines were detected on the character crop and reversed with `art = (obs − w·C)/(1 − w)` (C≈neutral grey 184, w≤0.8); the cutout is ISNet core + a colour prior (saturated gold / deep navy only belong to the character on this purple-lavender tapestry) + gap-closed gold-trim flood fill, interior forced opaque with a 1 px anti-aliased rim; x2 Real-ESRGAN x2plus-fp16 on RGB, Lanczos alpha. **Known limitations (please read):** (1) the broad translucent SAMPLE bands over the skirt centre, waist and navy tights were NOT removed — they remain as grey diagonal shading on the RGB (not an alpha hole; interior alpha is solid); the dark theme makes them more visible; (2) the right-hand cape lining panel (viewer's right, lower) is partly transparent (alpha 0 inside the gold hexagonal trim) while the left panel is solid; (3) silhouette is assembled, not hand-traced — slightly ragged edges at the right cape trim/hair tips and a few small detached navy blobs below the right cape remain; (4) the 900×1872 ship size is a downscale of the 1180×2454 AI-super-resolved file, itself from a 590×1227 native crop — not original HD art; (5) a few tapestry gold/navy decorations that fell inside the crop box were kept by the colour prior (obvious bottom-margin slivers and isolated specks were pruned). Scripts: `.research/pet/work/star24/tp_*.py`; full record in `.research/pet/final/star24.json`. |

Note on sources: the local search log records candidate pages and images; the URLs above
are the ones the earlier research could tie to those images. No other public URL is asserted here. If you
redistribute this plugin, review each artwork's rights first, or replace the files as described below.

### 4. Closed-eyelid overlay layers (v10, derived from the built-in artwork)

`assets/art/blink/<key>.webp` (hero, idol, wedding, bday26, bday21, bday19, tea22, star24, journey23, puck) are transparent RGBA WebP overlays on the same canvas as the corresponding built-in artwork. They were painted locally for this project (by in-project scripts under `.research/tmp/v10-eyes/`, not shipped in the npm package) over the existing artwork's own skin and line colours, and contain only the eye regions: an eyelid arc, lashes and the surrounding skin patch; everything else is fully transparent. Opaque pixels (alpha > 8) cover only about 0.2–1.2 % of each canvas (hero 0.20 %, idol 0.50 %, wedding 0.54 %, bday26 0.28 %, bday21 0.20 %, bday19 0.30 %, tea22 0.29 %, star24 0.27 %, journey23 0.20 %, puck 1.24 %), all within the head/eye area. On some portraits a few bangs/hair tips are repainted inside the overlay so the closed eye reads correctly. They are derivative works of the same third-party illustrations listed in sections 1–3 above, carry the same rights and the same non-commercial fan-use limitation, and are **not** covered by the MIT licence. When redistributing the plugin, replace or delete them together with the inlined artwork (they are generated into the `BLINK` table in `src/client.js`; removing an entry simply means that character never blinks). The source character eyes are unmodified; since v13 the overlays stay opaque and are revealed through `clip-path` as an upper eyelid wiping down over 95–135 ms, stay fully closed for 45–75 ms and retract over 115–170 ms (about 0.26–0.38 s per blink), then the layer is removed again.

## What is original

The aurora gradients, drifting snowflakes, steady frost-white stars (embers), crescent moon, glow rings, the ten warm yellow-green fireflies (pure CSS radial-gradient dots, no external art), the boot screen's 28 DOM snow crystals, ice
spinner, magic-factor motes, Puck's glow, the dress-up panel, layout CSS and all JavaScript in
`src/` is original work released under the MIT licence (see `LICENSE`).
`icon.svg` (since 3.5.0) is a self-contained rounded-square badge (viewBox 0 0 128 128, clip path `emTile` with rx = 28) built from the user-supplied default avatar. Since v3.6.0 (plugin icon fill fix) the picture fills the whole tile edge to edge — `<image x="0" y="0" width="128" height="128" preserveAspectRatio="xMidYMid slice">` — under a 2.5 px inner gradient ring (purple → blue → pink); the old 4 px side padding and the purple letterbox bands above and below the landscape picture are gone. The embedded bitmap is a **derived** 256×256 RGB WebP (16,046 bytes, plain VP8, sha1 `3ce372b632e3be589b3d51613cdb5cc4c8f63576`) produced locally from `assets/art/emilia-default-avatar.webp`: centre-square crop 200×200 (box 60,0–260,200, keeping the eyes, both hands on the cheeks and the hair bow) → Real-ESRGAN anime6b ×4 → Lanczos down to 256×256 → WebP quality 90. The source file `assets/art/emilia-default-avatar.webp` itself is unchanged. Until 3.4.x the icon embedded the 2018 birthday-illustration circular portrait (`emilia-bday-avatar.webp`).

### User-supplied artwork

- **Default avatar (`assets/art/emilia-default-avatar.webp`; the plugin icon `icon.svg` embeds a square-cropped, upscaled 256×256 derivative of the same picture since v3.6.0)** — supplied by the project owner, who had uploaded this picture as their own avatar in v3.4.x (browser IndexedDB record `user:legacy-face`) and asked for it to become the plugin's built-in default avatar. It is not part of the official 2018 birthday illustration set listed above; the project owner asserts the right to redistribute it. The MIT license of this repository does not, by itself, grant third-party rights to this picture or to the character depicted.
- The 320×200 picture is stored in the repository on purpose (it is the built-in default). It is not re-drawn, filtered or AI-generated by this project; only the container was verified (RIFF/WEBP, VP8X + VP8, 320×200, 16,536 bytes). The icon's embedded 256×256 bitmap is a locally made derivative thumbnail of this same picture (crop + Real-ESRGAN upscale, see `What is original`) and carries the same rights; it is not a separate artwork.

## Pictures you upload yourself

The dress-up panel can store **avatars** you upload yourself (backgrounds are built in only since v3.5.0 and cannot be uploaded). Uploaded pictures are
resized locally in your browser; the picture data is kept in this browser's IndexedDB (database `dsh-emilia-theme`, store `images`) with names/selections in `localStorage`; they are never
uploaded, never sent to a server and are not part of this package. They may carry their own
copyright, so only use pictures you have the right to use.

## If you redistribute

- Keep this NOTICE and the copyright lines above with the plugin.
- Official artwork is provided for fan, non-commercial use; for any other distribution, replace
  the inlined artwork data URIs in `src/client.js` and `src/boot-art.js` with artwork you are
  allowed to use, and delete or replace the screenshots under `docs/screenshots/` (they also
  show the official illustrations).
