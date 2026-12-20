# webTimer

**[Open the timer](https://peterkuo.github.io/webTimer/)** · [Browse all apps](https://peterkuo.github.io/webApps/)

Browser tabs check for a newer release each time you open or reload the page. Installed apps keep a separate cached version. Use **? → Check for updates and install** inside the installed app to upgrade it. The new version takes effect on the next launch. Clearing site data removes the installed copy. Save the offline HTML first to keep this version. Saved files never update themselves.

A full-screen countdown timer and stopwatch designed for iPhone, iPad, Android phones and Android tablets. You can also use it in a desktop browser. No account is required. Timer state, sound and language preferences stay on your device.

The public GitHub Pages site uses [GoatCounter](https://www.goatcounter.com/help/privacy) for page views when online. The counter uses a fixed page title and path. Timer readings and button presses are excluded. Local previews, offline launches and the standalone file skip analytics.

## Save an offline copy

With the timer page focused, press **Ctrl+S** on Windows or Linux, or **⌘S** on Mac. You can also choose **? → Download offline HTML**. Use that link if your browser intercepts the shortcut.

Open `webTimer.html` by itself in a browser with JavaScript enabled. The timer, alarm, 18 languages and MIT license are in the file. No server, companion folder or previous visit is needed. The download contains no personal settings or active countdown. Download it again for newer versions. Some mobile file viewers disable JavaScript, so use the home screen option on those devices.

## Using the timer

- Enter **130** for 1 minute 30 seconds, then press **Start**. The last two digits represent seconds. Extra seconds carry over when you start, up to 99:59. To replace a time, enter all four digits, including leading zeros. A physical keyboard’s Backspace key still removes the last digit.
- Start from zero to count up. Pause to resume later, or enter a different time. Clear resets the display.
- At the end, the display turns orange and the alarm repeats for up to one minute. Press Stop to recall the original countdown.
- Tap **? → Test alarm** to check your device. The speaker button toggles sound. A test tone does not turn on a muted alarm.

**Keep the page visible.** Locking the screen or switching apps may delay or silence the alarm. The timer recalculates from the device clock, so changing the system time can affect accuracy. Browsers cannot verify the actual speaker volume. Use the system timer for critical reminders. See [WebKit on background suspension](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/) and [screen wake lock limitations](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API).

## Languages

**Automatic** uses the primary language reported by your browser. If it’s missing or unsupported, the timer opens in English even if another language on your device is supported. Use the globe menu to select a language or return to **Automatic**. A direct language link overrides your saved preference for that visit.

[English](https://peterkuo.github.io/webTimer/?lang=en) · [繁體中文](https://peterkuo.github.io/webTimer/?lang=zh-TW) · [简体中文](https://peterkuo.github.io/webTimer/?lang=zh-CN) · [日本語](https://peterkuo.github.io/webTimer/?lang=ja) · [한국어](https://peterkuo.github.io/webTimer/?lang=ko) · [Español](https://peterkuo.github.io/webTimer/?lang=es) · [Português](https://peterkuo.github.io/webTimer/?lang=pt) · [Français](https://peterkuo.github.io/webTimer/?lang=fr) · [Deutsch](https://peterkuo.github.io/webTimer/?lang=de) · [Italiano](https://peterkuo.github.io/webTimer/?lang=it) · [Русский](https://peterkuo.github.io/webTimer/?lang=ru) · [Türkçe](https://peterkuo.github.io/webTimer/?lang=tr) · [العربية](https://peterkuo.github.io/webTimer/?lang=ar) · [हिन्दी](https://peterkuo.github.io/webTimer/?lang=hi) · [বাংলা](https://peterkuo.github.io/webTimer/?lang=bn) · [Bahasa Indonesia](https://peterkuo.github.io/webTimer/?lang=id) · [Tiếng Việt](https://peterkuo.github.io/webTimer/?lang=vi) · [ไทย](https://peterkuo.github.io/webTimer/?lang=th)

## Add the timer to your home screen

Open [webTimer](https://peterkuo.github.io/webTimer/) in your browser. You can start timing immediately or add an icon for quick access.

- **iPhone and iPad** — In Safari, tap **Share** and choose **Add to Home Screen**. On iPad, you may need to tap **View More** first. Enable **Open as Web App** if available, then tap **Add**. See Apple’s guides for [iPhone](https://support.apple.com/guide/iphone/iphea86e5236/ios) and [iPad](https://support.apple.com/guide/ipad/ipad8f1f7a29/ipados).
- **Android phones and tablets** — In Chrome, open **⋮** and choose **Install and create shortcut → Install** or **Add to Home screen**, depending on your browser version. Follow the prompts. See [Chrome’s guide for Android](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en).

For offline use, open the timer from its home screen icon while online once so it can save the files. Keep the timer visible for the alarm, even when launched from the home screen.

## Local development

The suggested Home Screen name follows the current interface language. Run `node tools/offline.mjs` after editing `tools/directory-names.json` or the base manifest. Keep `home-names.js`, all 18 manifests and the offline HTML together.

The website runs directly from the repository. With Node.js 22+ and Git, run the following from the project root. Rebuild the standalone file after changes to the page, styles, scripts, translations, license or version. Keep the generated `webTimer.html` in Git for Pages.

```sh
node tools/offline.mjs
node --test
node tools/preview.mjs
```

Open [the local preview](http://127.0.0.1:4173/). Pass another port as the final argument to start with a fresh cache. The release test uses temporary, local-only Git repositories.

## Publishing

GitHub Pages serves the root of `main` with `.nojekyll`. For an authorized release, commit your changes and run `node tools/publish.mjs`. The tool fetches the remote branch, derives the next release from its `version.js`, rebuilds the standalone HTML, runs tests, commits changed release files, pushes and checks the remote commit. Plain `git push` bypasses numbering. Verify [Pages deployment](https://github.com/peterkuo/webTimer/actions) and the displayed version on the live site and in a fresh download.

The [sitemap](https://peterkuo.github.io/webTimer/sitemap.xml) lists the automatic entry and all 18 language URLs. Keep it in sync with the alternate links in `index.html` and the translations in `locales.js`.

See [AGENTS.md](AGENTS.md) and the [handoff notes](docs/HANDOFF.md) for the project workflow.

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

Copyright © 2026 TaiOne. Distributed under the [MIT License](LICENSE). Keep the license and copyright notice with copies and substantial portions of the software. See the [source and licensing notes](docs/RIGHTS.md).

## Version history

Open Help (?) and expand **Version history** while online to open a previous release in a new tab or download its standalone HTML. The three latest older releases appear first. Saved settings stay separate. Older builds are fixed and do not get updates. For a confirmed release, run `node tools/publish.mjs` on a clean main branch after verifying the previous deployment. The publisher archives that release before incrementing the version. See [handoff](docs/HISTORY.md).
