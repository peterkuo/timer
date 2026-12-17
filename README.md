# webTimer

**[Open the timer](https://peterkuo.github.io/webTimer/)**

A full-screen countdown timer and stopwatch for phones, tablets and desktops. The timer works without an account, a backend or a network connection after the first load. Timer state, sound and language preferences are saved on your device.

The public GitHub Pages site loads [GoatCounter](https://www.goatcounter.com/) for page views when online. The counter uses a fixed page title and path. Timer readings and button presses are excluded. Local previews and offline launches skip analytics.

## Using the timer

- Enter **130** for 1 minute 30 seconds, then press **Start**. The last two digits represent seconds. Extra seconds carry over when you start, up to 99:59. Use the backspace key on the display to correct a digit.
- Start from zero to count up. Pause to resume later, or enter a different time. Clear resets the display.
- At the end, the display turns orange and the alarm repeats for up to one minute. Press Stop to recall the original countdown.
- Tap **? → Test alarm** to check your device. The speaker button toggles sound. A test tone does not turn on a muted alarm.

**Keep the page visible.** Locking the screen or switching apps may delay or silence the alarm. The timer recalculates from the device clock, so changing the system time can affect accuracy. Browsers cannot verify the actual speaker volume. Use the system timer for critical reminders. See [WebKit on background suspension](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/) and [screen wake lock limitations](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API).

## Languages

The globe menu follows your device’s preferred languages unless you select a language manually. Choose **Automatic** to reset. Direct links override the saved preference for that visit. Unsupported languages fall back to English.

[English](https://peterkuo.github.io/webTimer/?lang=en) · [繁體中文](https://peterkuo.github.io/webTimer/?lang=zh-TW) · [简体中文](https://peterkuo.github.io/webTimer/?lang=zh-CN) · [日本語](https://peterkuo.github.io/webTimer/?lang=ja) · [한국어](https://peterkuo.github.io/webTimer/?lang=ko) · [Español](https://peterkuo.github.io/webTimer/?lang=es) · [Português](https://peterkuo.github.io/webTimer/?lang=pt) · [Français](https://peterkuo.github.io/webTimer/?lang=fr) · [Deutsch](https://peterkuo.github.io/webTimer/?lang=de) · [Italiano](https://peterkuo.github.io/webTimer/?lang=it) · [Русский](https://peterkuo.github.io/webTimer/?lang=ru) · [Türkçe](https://peterkuo.github.io/webTimer/?lang=tr) · [العربية](https://peterkuo.github.io/webTimer/?lang=ar) · [हिन्दी](https://peterkuo.github.io/webTimer/?lang=hi) · [বাংলা](https://peterkuo.github.io/webTimer/?lang=bn) · [Bahasa Indonesia](https://peterkuo.github.io/webTimer/?lang=id) · [Tiếng Việt](https://peterkuo.github.io/webTimer/?lang=vi) · [ไทย](https://peterkuo.github.io/webTimer/?lang=th)

## Add to iPhone

In Safari, open the [site](https://peterkuo.github.io/webTimer/), choose **Share → Add to Home Screen**, enable **Open as Web App** when available, then choose **Add**. Open the installed app once while online to cache the files. See [Apple’s guide](https://support.apple.com/guide/iphone/iphea86e5236/ios).

## Local development

No build step. With Node.js 22+ and Git, run these commands from the project root in separate terminals.

```sh
node tools/preview.mjs
node --test
```

Open [the local preview](http://127.0.0.1:4173/). Pass another port as the final argument to start with a fresh cache. The release test uses temporary, local-only Git repositories.

## Publishing

GitHub Pages serves the root of `main` with `.nojekyll`. For an authorized release, commit your changes and run `node tools/publish.mjs`. The tool fetches the remote branch, derives the next release from its `version.js`, runs tests, commits the version if needed, pushes and checks the remote commit. Plain `git push` bypasses numbering. Verify [Pages deployment](https://github.com/peterkuo/webTimer/actions) and the displayed version on the live site. If an older version is still open, reopen the app online after the timer stops.

The [sitemap](https://peterkuo.github.io/webTimer/sitemap.xml) lists the automatic entry and all 18 language URLs. Keep it in sync with the alternate links in `index.html` and the translations in `locales.js`.

See [AGENTS.md](AGENTS.md) and the [handoff notes](docs/HANDOFF.md) for the project workflow.
