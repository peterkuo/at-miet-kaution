# AT Rent Kaution & MRG (`at-miet-kaution`)

An offline-first Austrian tenancy checklist and compliance calculator (`data-region="AT"`) covering **Kaution (§ 16b MRG & OGH 3–6 BMM ceiling)**, **Bestellerprinzip (§ 17a MakG & IMV § 20)**, **MRG Richtwertmiete (all 9 Bundesländer, 5. MILG 1% cap, and −25% fixed-term discount)**, and **§ 21 MRG operating cost (Betriebskosten) deadlines**.

- **100% local & offline**: No backend, no tracking on private inputs, no external runtime CDNs.
- **Exact integer-cent math**: All monetary amounts use integer Euro cents; statutory deadlines use `Date.UTC()`.
- **Print & Export**: Includes a clean A4 print sheet (`@media print`), UTF-8 BOM CSV export with formula-injection escaping, and a 6-point move-in checklist.
- **Bilingual Beta (`de` / `en`)**: Automatically follows your browser language (`de-*` → German, fallback `en`) with manual switch inside the **?** dialog.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/at-miet-kaution/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use Ctrl+S, ⌘S or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`).

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs .
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md) · [More apps by TaiOne](https://peterkuo.github.io/webApps/)
