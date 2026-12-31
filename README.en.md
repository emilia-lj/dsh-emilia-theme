<div align="center">
  <img src="./icon.svg" width="72" height="72" alt="Emilia Theme icon: the default avatar (Emilia resting her cheeks on both hands)" />
  <h1>Emilia Theme · dsh-emilia-theme</h1>
  <p><b>Dress the DeepSeek Harness web shell in Emilia's look — the Emilia from the 2018 birthday illustration — red dress, holding a bouquet — stands on the left among the aurora and snow, with Puck keeping you company at the bottom right; six built-in colour families plus always-visible palette swatches on the dock, an arbitrary-colour picker with automatic readability correction, up to 24 named custom palettes, optional per-mood colours, live per-session token usage on the dock, and a local avatar library you can grow with your own uploads (backgrounds are all built in: the default "2018 生日贺图 · 爱蜜莉雅与帕克", eight switchable birthday/event portrait backdrops ordered by year alongside one aurora card — "2019 生日生活 · 白色水手服", "2020 生日生活 · 白花冠礼服", "2020 生日纪念 · 花田婚礼", "2021 生日生活 · 红棕礼服", "2022 茶会 · 紫衣抱玩偶", "2023 旅路 · 紫裙蛋糕", "2024 星夜 · 流星蓝衣" and "2026 生日贺图 · 花冠长裙", then "极光 · 雪花", with no uploads; the default avatar is a user-supplied 320×200 portrait shown as a rounded square)</b></p>
  <p>
    <a href="https://www.npmjs.com/package/dsh-emilia-theme"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-emilia-theme" /></a>
    <a href="https://www.npmjs.com/package/dsh-emilia-theme"><img alt="npm downloads" src="https://img.shields.io/npm/dm/dsh-emilia-theme" /></a>
    <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg" /></a>
    <img alt="DSH 0.3.x - 0.4.x" src="https://img.shields.io/badge/DSH-0.3.x_--_0.4.x-4d6bfe" />
  </p>
  <p>🌏 <a href="./README.md">中文</a> · <b>English</b></p>
</div>

![Dark theme · new-session page with birthday-dress Emilia on the left and Puck at the bottom right](./docs/screenshots/hero-dark.jpg)

> Screenshots captured from the real plugin running in DSH (with sample session data).

## What it does

A mostly cosmetic DSH plugin: it modifies no installed module and goes through the public slot and theme APIs, covering both the **boot screen** and the **page UI**.

| Boot screen · light | Boot screen · dark |
|---|---|
| ![boot light](./docs/screenshots/boot-light.jpg) | ![boot dark](./docs/screenshots/boot-dark.jpg) |

## Dress-up panel

Click "与爱蜜莉雅一起" below the composer and the "爱蜜莉雅的主题装扮" panel opens above the button. Press `Esc`, click outside or hit the × to close it. The panel body scrolls on its own (header and footer stay fixed; below 400 px container width the swatches and tiles fall into two columns). From top to bottom:

- **配色 (colour family)** — six built-in clickable cards with name and a four-dot swatch, highlighted when it is the current base palette: Crystal Violet (冰晶紫), Cherry Rose (樱粉玫瑰), Mint Cyan (薄荷青蓝), Warm Amber (暖阳琥珀), Forest Green (森林绿), Midnight Crimson (星夜绯红). A click recolours the whole app at once, saves the choice and shows a note such as 「换成「樱粉玫瑰」配色啦 ✦」. The dock carries a `data-palette` colour tag.
- **Dock palette swatches** — a small capsule beside the dock carries the six built-in colours in a fixed order (click to switch without opening the panel), up to six saved custom colours (the active one always stays visible), the ad-hoc colour when the base is an unsaved `#rrggbb`, and a `+N` button that opens the panel when more are saved. Swatches are real sibling `<button>`s (never nested inside the dock button) with `aria-pressed`, keyboard focus and a selected ring. In follow mode a swatch click only clears the override of the current mood phase; fixed mode leaves the mood map alone.
- **Any-colour picker with auto-correction** — the colour section has a visible native `input[type=color]` for the base colour (a validated `#RRGGBB` text field where the browser lacks colour inputs). The colour is stored immediately as `#rrggbb`; when the current phase has no mood override of its own it is applied at once — if that mood was given its own palette (e.g. 「宁静」 set to another family), the base is still saved but the note says 「当前「X」心情仍在使用单独指定的颜色；在下方把它改回「跟随基础配色」后就会显示新的主色。」 and the override is kept (never wiped by a base pick); a note 「为了看清文字，已自动微调明暗与饱和度。」 appears when the automatic correction had to act (it mixes lightness and saturation; hue is not promised to stay exact), and a corrected mood row is tagged 「已自动校正」. Saving names the current base colour as a custom palette (trimmed, up to 24 code points, duplicates allowed).
- **Custom palettes** — listed under the six built-in cards with a four-swatch thumbnail, name and a 「自定义」 badge: click to use, rename inline (Enter saves, Esc cancels without closing the panel), or delete in two steps (Delete → confirm / cancel). Deleting the base palette in use falls back to violet and removes mood overrides that pointed at it. An unsaved ad-hoc base shows a non-deletable 「当前自定义色 · 未保存」 card. A saved palette- colour cannot be edited in place — pick a new colour and save it as a new palette instead.
- **随任务变化心情 (mood colours)** — on by default (follow): each of the five moods (宁静 / 努力中 / 等你决定 / 完成 / 出错) has its own row — colour dot, dropdown (six built-ins, plus a 「自定义色板」 group when custom palettes exist, plus the current custom colour) and a per-mood colour picker with a hex readout. A row with an explicit choice starts with 「跟随基础配色」 which clears that override; moods you leave alone use the base family. Turn the switch off (or press 「固定用我选的配色」) and task changes no longer recolour anything — the whole app keeps the calm look of the family you chose; 「随任务变化」 turns following back on and your per-mood choices are still remembered.
- **本对话的 token 用量** — a large total plus four rows (未缓存输入 / 缓存读取 / 缓存写入 / 输出), labelled "includes sub-agents and tool calls; for reference only, not a bill". It comes from the current DSH session's `tokenUsage` projection and updates live; with no data a waiting hint is shown and the dock shows no number.
- **背景 (backdrops) — built-in only, uploads removed** — **10 built-in cards** and no upload input: the default "2018 生日贺图 · 爱蜜莉雅与帕克" (its thumbnail uses the very same `ART.hero` artwork as the real backdrop, plus Puck), **eight character portrait backdrops added in v3.6.0**, listed **by ascending year with same-year entries in introduction order**: 2019 生日生活 · 白色水手服, 2020 生日生活 · 白花冠礼服, 2020 生日纪念 · 花田婚礼, 2021 生日生活 · 红棕礼服, 2022 茶会 · 紫衣抱玩偶, 2023 旅路 · 紫裙蛋糕, 2024 星夜 · 流星蓝衣, 2026 生日贺图 · 花冠长裙 (each an independent transparent WebP inlined as `ART.idol` / `ART.wedding` / `ART.bday26` / `ART.bday21` / `ART.bday19` / `ART.tea22` / `ART.star24` / `ART.journey23`, selected through the `bgId` `builtin:bg:<key>`, client script only — never inlined into the boot loader) — and "极光 · 雪花". With a portrait backdrop the aurora, embers, snow and fireflies stay; the left/centre `.em-stage` swaps to that transparent full-body portrait in the very same stage box as the default hero (same height, same left edge, same bottom edge; the width follows the artwork's aspect ratio, bottom-aligned, never stretched or cropped), Puck is hidden, and hovering the portrait still shows Emilia's lines (the silhouette is read from `ART.hero`'s alpha). With "极光 · 雪花" the stage and Puck are hidden. Unknown legacy `bgId`s and old presets still fall back to the default birthday backdrop. The background section has **no upload input and no user cards**. Any backdrop uploaded in an older version is **deleted for good since v3.5.0**: on load `bgLib`, inline `bg` and user-pointing `bgId` are scrubbed from the localStorage record (every other field survives) and a one-time sweep deletes **all `kind === "bg"` records** from the IndexedDB `images` store (including the old `user:legacy-bg`) — irreversible. Presets that pointed at an uploaded background keep their name and avatar and fall back to the built-in winter backdrop; the avatar library is untouched.
- **头像 (avatars)** — the single built-in 「默认头像」 is, since v3.5.0, **the user-supplied 320×200 portrait of Emilia resting her cheeks on both hands** (`ART.avatar`, source `assets/art/emilia-default-avatar.webp`, byte-identical in dock, sidebar, panel tile and built-in preset summary; since v3.6.0 the plugin icon `icon.svg` is a full-bleed rounded-square tile built from a square centre crop of that same picture, locally upscaled to 256×256 instead of the old letterboxed 320×200 banner, see NOTICE.md). The old 2018 birthday-illustration circular crop is no longer used (old data still maps to the default avatar). Marks switched from a circle to a **rounded square (30%)** with a face-band crop, and the built-in panel tile shows the full landscape composition instead of clipping both sides in a circle. Every avatar you uploaded is kept (rename/delete each); an earlier `user:legacy-face` upload stays in your library as a selectable avatar.
- **整套方案 (whole-look presets)** — save the current backdrop + avatar as a named preset (up to 24 characters) and apply it in one click; one built-in preset (「贺图背景 × 默认头像」) is apply-only; your own presets can be renamed and deleted after an inline confirmation. A preset that points at a picture which no longer exists falls back per slot and says so — never an empty backdrop.
- **恢复默认** only resets the **current pick** (birthday-illustration backdrop + default avatar); it **never deletes** saved avatars or presets (backgrounds are built-in only — there is no user backdrop left to delete).
- **Rename / delete** — renaming is an inline field (trimmed, at most 24 Unicode code points, empty names rejected, duplicates allowed). Deleting requires a second click on the 「确认删除」 button that appears on the card; `Esc` first cancels the pending rename/delete, a second press closes the panel. Deleting the avatar in use falls back to the built-in default avatar; if the IndexedDB cleanup fails the list and selection are still updated and a gentle 「图片稍后清理」 note appears.

### Where my pictures live

- Backgrounds can no longer be uploaded. For the avatar, choose 「上传头像……」 and pick a PNG / JPG / WebP / GIF image. It is shrunk proportionally on a canvas **in your browser only** (longest side 320 px) and re-encoded as WebP (JPEG fallback).
- The picture itself is stored in **IndexedDB** (database `dsh-emilia-theme`, object store `images`, records `{id, kind, name, data, createdAt}`); names, the current selection, presets and colours are stored in **localStorage** under `dsh-emilia-theme:prefs:v1` (`v: 2`). Nothing is uploaded to any server.
- A wrong file (not an image, cannot be decoded, above the 900 KB ceiling), a full browser storage, or private mode / disabled site storage each gets a clear message in the panel without harming existing data; if writing the metadata fails, the just-written IndexedDB record is rolled back so no orphan is left behind.
- **Automatic migration of old data**: v3.2 records `{backdrop, avatar, bg, face}` are lifted automatically — **only the avatar is migrated** (inline `face` → IndexedDB `user:legacy-face`, still shown as 「我自己的头像」; the inline copy is cleared only after a successful write; if IndexedDB is unavailable or out of quota the inline avatar keeps rendering, the panel explains why, and a later load in a normal environment retries automatically). Inline `bg` and the old background library `bgLib` are discarded and scrubbed from storage.
- Another computer or browser starts fresh; clearing site data removes the local picture library, presets and preferences (「恢复默认」 does not).

## Moods and states

Mood is driven by the public session status services (`sessions` and `uiSession.sessionStatus`), not by private DOM state:

| Mood | When | Dock text | Composer breathing (the outer `::after` halo breathes on opacity in all five phases — forced even while Deep PTC owns the composer — and the send button gets its own three-layer outer halo; `prefers-reduced-motion` stops at the static mid opacity) Composer edge and breathing (colours from the chosen family) |
|---|---|---|---|
| 宁静 `idle` | idle | 与爱蜜莉雅一起 | continuous gradient ring + slow breathing glow; outer halo breathes over 3.2 s (.58→.96), send-button outer halo on the same tempo |
| 努力中 `working` | a task is running | 我正认真想办法呢…… | bright streamer bands + fastest pulse; outer halo breathes over 1.6 s (.60→1), send-button outer halo on the same tempo |
| 等你决定 `waiting` | waiting for your confirmation | 那个……在等你确认哦 | warm long-dash ring + slow heartbeat; outer halo breathes over 2.0 s (.55→.95), send-button outer halo on the same tempo |
| 完成 `done` | a task just finished | 做完啦！辛苦你了 ✦ | wider double ring + two-layer glow; outer halo breathes over 1.4 s (.56→1), send-button outer halo on the same tempo |
| 出了一点状况 `error` | the last task ended with an error | 诶？好像出错了……没关系，再来一次 | broken striped ring + narrow red glow; outer halo static at .86, send-button halo static at .62 (no animation) |

The avatar is the same default portrait (or the user avatar you picked) in every mood; colours follow the mood in follow mode (within the family you chose) and stay put in fixed mode.

> A static walk-through of the new dress-up panel (sample data): six colour-family cards, mood colour settings, the four token buckets, the backdrop/avatar library and whole-look presets.
>
> ![Dress-up panel demo, light](./docs/screenshots/panel-light.png)

## Screenshots

| Chat · working | Chat · waiting |
|---|---|
| ![chat working](./docs/screenshots/chat-work.jpg) | ![chat waiting](./docs/screenshots/chat-wait.jpg) |
| **Chat · done** | **Chat · error** |
| ![chat done](./docs/screenshots/chat-done.jpg) | ![chat error](./docs/screenshots/chat-error.jpg) |

## Install

In the DSH web UI: **Plugins → Add plugin → type `dsh-emilia-theme` → Install → Enable now**, then press `F5`.

Command line (`dsh web`):

```sh
dsh plugin --profile web add dsh-emilia-theme
```

Or straight from GitHub (no build step):

```sh
dsh plugin --profile web add github:emilia-lj/dsh-emilia-theme
```

For local development you can also link the project directory (replace the placeholder with your own path):

```sh
dsh plugin --profile web add <path-to-your-project>
```

> If the page still shows cached assets, hard-refresh once (`Ctrl+Shift+R`). **When upgrading from an older version, the loading-screen (boot) styles are injected and cached by DSH at startup, so restart DSH once for them to apply;** all other client-side changes take effect on refresh. Disabling or uninstalling the plugin restores everything automatically.

## Compatibility

- DSH: `>=0.3.0-rc.1 <0.5.0` (verified on `0.4.0-rc.2`; the 0.3.x range from `0.3.0-rc.4` is unchanged)
- Node.js: `>=20` (verified on v26.2.0)
- Platform: web UI only (`dsh.client.platform = "web"`)
- Browser: a recent browser with canvas, `localStorage`, IndexedDB, WebP and CSS container queries (recent Chrome / Edge / Firefox / Safari); where `@property` is unsupported colour changes are instant, and nothing else changes

## Notes & disclaimer

- **Artwork copyright**: the default hero comes from the red-dress illustration of the 2018 *Emilia's Birthday Life* campaign (the default avatar `ART.avatar` is since v3.5.0 the user-supplied landscape portrait `assets/art/emilia-default-avatar.webp` — see NOTICE.md — no longer the circular birthday crop) (matted and 4× upscaled locally; `ART.sidebar` stays in the bundle but is no longer injected anywhere); Puck and the winter avatar (legacy assets still bundled but no longer used as the default) come from the character sheet of the official Re:Zero winter-outfit special site (*Ice Binding*). They remain the property of the author and production committees and are **not** covered by the MIT licence; see [NOTICE.md](./NOTICE.md) for all sources and how the files were derived. The eight character portrait backdrops added in v3.6.0 (2019 white sailor outfit, 2020 white flower-crown stage dress, 2020 flower-field wedding bouquet, 2021 birthday life red-brown gown, 2022 tea party purple dress with doll, 2023 journey purple dress with cake, 2024 starry-night blue outfit, 2026 birthday crown gown) are non-commercial reworks of the corresponding event/birthday illustrations and official merchandise art (local text removal, matting and, where needed, upscaling); per-image sources and known limitations are listed in section 3 of [NOTICE.md](./NOTICE.md). The 2024 starry-night portrait is taken from the official event merchandise art 「ビッグタペストリー エミリアの誕生日生活2024ver.」. Those illustrations are likewise **not** covered by the MIT licence. The aurora, snowflakes, stars, crescent moon, glow, magic-factor motes, spinner, dress-up panel and all code are original work under MIT.
- **Pictures you upload** are processed and kept only in your browser; nothing is uploaded to this plugin or any server. Only use pictures you have the right to use.
- With one of the six families selected, light / dark still follows DSH's setting automatically; `prefers-reduced-motion` disables all animation, hides the drifting snow and makes colour changes instant.
- This is a fan-made plugin; *Re:Zero − Starting Life in Another World* and its characters belong to their respective rights holders. This plugin is not affiliated with or endorsed by them.

## License

Code: [MIT](./LICENSE). Artwork: ©長月達平・株式会社KADOKAWA刊／Re:ゼロから始める異世界生活製作委員会, see [NOTICE.md](./NOTICE.md).
