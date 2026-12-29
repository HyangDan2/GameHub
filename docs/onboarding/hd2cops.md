# HD2Cops: onboarding evidence

- Repository: https://github.com/HyangDan2/CLDPilot0002
- Inspected revision: `e4201587731839b7344df8423ab6b4ef04d44d2a`
- Review date: 2026-12-29
- Play URL: https://hyangdan2.github.io/CLDPilot0002/
- Metadata source: README, source, and production page at the inspected revision. The game interface and voice are in Korean.
- Documented inputs: touch (drag to aim) and mouse (click to shoot). `R`, `E`, and `Esc` are shortcuts only; the game cannot be played with the keyboard alone, so `keyboard` is not listed.
- Mobile orientation: any. Portrait and landscape have their own layouts.
- Compatibility evidence: emulated touch in Chromium (390×700, 390×844, 844×390) and a WebKit view on macOS. No physical phone was tested.
- Storage: `localStorage` keys starting with `hd2cops` (records, volumes).
- Image source: the title screen of the game at the inspected revision, with its buttons hidden.
- Image usage: owner-requested promotion of their own game in their hub. This is not a general license grant.
- Processing: downscaled and encoded as WebP.
- Image category: artwork.
- Game-side return link: integrated (`https://hyangdan2.github.io/GameHub/`) on the title screen, the result card, and in the settings. During a running game it asks once more before leaving.
- Publication and hosted checks: see [QA](../QA.md).
