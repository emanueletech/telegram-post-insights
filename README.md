<p align="center">
  <img src="docs/banner.svg" alt="Post insights: link clicks for Telegram channel posts, one tap away from every post" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Telegram-Web_A-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram Web A" />
  <img src="https://img.shields.io/badge/TypeScript-Teact-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript with Teact" />
  <img src="https://img.shields.io/badge/demo-no_account_needed-2EE66B?style=for-the-badge" alt="Live demo, no account needed" />
  <img src="https://img.shields.io/badge/license-GPL--3.0-555?style=for-the-badge" alt="GPL-3.0 license" />
</p>

<p align="center">
  <b>Did anyone open the link in your post? Now you know.</b><br />
  Every channel post with links shows its clicks right under it, for admins only.<br />
  One tap opens Post insights: clicks per link and per hour, click-through rate, where clicks come from, how the post ranks.
</p>

<p align="center">
  <a href="https://emanueletech.github.io/telegram-post-insights/"><img src="https://img.shields.io/badge/▶_TRY_THE_LIVE_DEMO-2EE66B?style=for-the-badge" alt="Try the live demo" /></a>
  <a href="./docs/demo.mp4"><img src="https://img.shields.io/badge/🎬_WATCH_THE_VIDEO-26A5E4?style=for-the-badge" alt="Watch the video" /></a>
  <a href="#-italiano"><img src="https://img.shields.io/badge/🇮🇹_ITALIANO-555?style=for-the-badge" alt="Italiano" /></a>
</p>

<p align="center">
  <img src="docs/demo.gif" alt="Click counts under the posts, the Post insights window, switching to another post from the ranking" width="100%" />
</p>

---

## 💡 The problem

Channel admins see views, reactions and shares for every post, but not whether anyone opened its links. So they hide links behind URL shorteners and UTM tags: readers no longer see where a link goes, and clicks on link previews and buttons are still missed.

## 📊 What it does

| | |
|---|---|
| 🔗 **Clicks under every post** | A small *🔗 1.1K clicks* chip under each post with links, visible only to admins who can view statistics. |
| 🪟 **Post insights** | One tap, or *Statistics* in the post menu, opens a window at the center of the screen with animated numbers. |
| 📈 **The numbers that matter** | Views, link clicks, click-through rate and how the post compares with the channel average. |
| 🧷 **Every link** | Clicks for each link of the post: in the text, the link preview and URL buttons. |
| 🕐 **By hour** | A graph with one line per link, with the same charts as Telegram's statistics. |
| 🔀 **Where clicks come from** | Readers in the channel or copies forwarded to other chats. |
| 🏆 **Top posts by clicks** | The channel's ranking; pick a post to switch to it and compare, without leaving the chat. |

Admins only see totals, never who clicked. Clicks are counted on links that Telegram already opens through its own handler, so nothing extra reaches the destination site. The full statistics in the right column also gain a *Link Clicks* section.

<p align="center">
  <img src="docs/screenshots/chat.png" width="49%" alt="Click counts under the channel posts" />
  <img src="docs/screenshots/insights.png" width="49%" alt="The Post insights window" />
</p>

## ▶ Try it

**Live demo, no account needed:** [emanueletech.github.io/telegram-post-insights](https://emanueletech.github.io/telegram-post-insights/). It's the real Telegram Web A with this change, running offline on a sample channel: open **Emanuele Tech** and tap the clicks under a post. The links in the sample posts don't open a page: tap one and its click is counted. Nothing you do leaves your browser.

**On your machine:**

```sh
git clone https://github.com/Ajaxy/telegram-tt.git
cd telegram-tt
git checkout f67802b
git apply /path/to/telegram-post-insights/changes.patch
npm ci
cp .env.example .env
echo "FEATURE_PREVIEW=1" >> .env
npm run dev
```

Then open <http://localhost:1234/?demo> for the offline demo, or <http://localhost:1234/> to sign in with your account (set your own `TELEGRAM_API_ID` and `TELEGRAM_API_HASH` from [my.telegram.org](https://my.telegram.org)): your channel posts show placeholder numbers, stable per post and proportional to its views, until the server reports real clicks.

## 🧩 The code

The change sits on top of Telegram Web A: [read the full diff on GitHub](https://github.com/emanueletech/telegram-tt/compare/f67802b...post-insights) or browse the [`post-insights` branch](https://github.com/emanueletech/telegram-tt/tree/post-insights). The same diff is in [`changes.patch`](./changes.patch).

| Part | Files |
|---|---|
| Post insights window | `src/components/modals/postInsights/` |
| Clicks under posts | `src/components/middle/message/PostInsightsChip.tsx`, `Message.tsx` |
| *Statistics* in the post menu | `MessageContextMenu.tsx`, `ContextMenuContainer.tsx`, `openPostInsights` |
| Link clicks in the full statistics | `src/components/right/statistics/StatisticsLinkClicks.tsx` |
| Placeholder numbers until the server reports clicks | `src/util/featurePreview/linkClicks.ts` |
| Offline demo | `src/util/featurePreview/demo.ts`, `src/global/featurePreviewDemo.ts` |

Everything is behind `FEATURE_PREVIEW`: without it the app behaves exactly as upstream. It follows the project's code style and passes its type check, ESLint and Stylelint.

## 🔌 Proposed API

`stats.messageStats` gains optional `link_clicks`, `link_unique_clicks`, `link_clicks_from_forwards`, `link_clicks_by_url` and a `link_clicks_graph` in the usual `StatsGraph` format. For the chip, the average and the ranking, `postInteractionCountersMessage` (in `stats.broadcastStats`) and `messageViews` (from `messages.getMessagesViews`, already polled for view counters) gain an optional `link_clicks` for admins.

Full schema: [`docs/proposal.md`](./docs/proposal.md).

## 👤 Credits

Made by **Emanuele Esposito** · [Emanuele Tech](https://github.com/emanueletech).

Built on [Telegram Web A](https://github.com/Ajaxy/telegram-tt) by Telegram, with its [Lovely Chart](https://github.com/Ajaxy/lovely-chart) graphs.

## Disclaimer

An independent feature proposal, not affiliated with or endorsed by Telegram. Telegram is a trademark of its owner. The numbers in the demo are made up.

## License

[GPL-3.0](./LICENSE), the same license as Telegram Web A, which this code changes.

---

## 🇮🇹 Italiano

Proposta di una nuova funzione per Telegram: **i clic sui link dei post dei canali**. Oggi gli admin vedono visualizzazioni, reazioni e condivisioni, ma non se qualcuno ha aperto i link, e per scoprirlo usano gli accorciatori di URL. Con questa modifica sotto ogni post compare il numero di clic, visibile solo agli admin. Toccandolo si apre **Post insights**, una finestra al centro dello schermo con visualizzazioni, clic, percentuale di clic, il **confronto con la media del canale**, i clic di **ogni link** e **per ora**, la **provenienza** (canale o inoltri) e la **classifica dei post**, da cui si passa da un post all'altro. Gli admin vedono solo i totali, mai chi ha cliccato.

**Provala subito, senza account:** [emanueletech.github.io/telegram-post-insights](https://emanueletech.github.io/telegram-post-insights/). È il vero Telegram Web A con questa modifica, in funzione offline su un canale di esempio: apri **Emanuele Tech** e tocca i clic sotto un post.

Il codice è una modifica a Telegram Web A ([diff](https://github.com/emanueletech/telegram-tt/compare/f67802b...post-insights), [`changes.patch`](./changes.patch)), attiva solo con `FEATURE_PREVIEW`. La proposta dei campi server è in [`docs/proposal.md`](./docs/proposal.md).

<p align="center"><sub>⭐ If you'd like to see this in Telegram, a star helps the proposal get noticed.</sub></p>
