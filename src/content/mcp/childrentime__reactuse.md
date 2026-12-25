---
name: "reactuse"
description: "Discover ReactUse React Hooks: signatures, demos and usage patterns from the library docs."
category: "Developer Tools"
repo: "childrentime/reactuse"
stars: 1074
url: "https://github.com/childrentime/reactuse"
body_length: 9880
license: "Unlicense"
language: "MDX"
homepage: "https://reactuse.com"
---

[![MCP Toplist](https://mcptoplist.com/badge/glama%2Fchildrentime%2Freactuse.svg)](https://mcptoplist.com/server/glama%2Fchildrentime%2Freactuse)

<p align="center">
<a href="https://github.com/childrentime/reactuse#gh-light-mode-only">
  
</a>
<a href="https://github.com/childrentime/reactuse#gh-dark-mode-only">
  
</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@reactuses/core"></a>
  <a href="https://www.npmjs.com/package/@reactuses/core"></a>
  
  
  
  <a href="https://github.com/sponsors/childrentime"></a>
</p>

<p align="center">
  <a href="https://context7.com/childrentime/reactuse"></a>
  <a href="https://deepwiki.com/childrentime/reactuse"></a>
  <a href="https://gitmcp.io/childrentime/reactuse"></a>
  <a href="https://glama.ai/mcp/servers/childrentime/reactuse"></a>
</p>

## Sponsors

Sponsoring ReactUse puts your product in front of the React developers who install `@reactuses/core` every month — your logo right here at the top of the README, and on [reactuse.com/sponsor](https://reactuse.com/sponsor/). Live reach:

<p align="center">
  <a href="https://www.npmjs.com/package/@reactuses/core"></a>
  <a href="https://github.com/childrentime/reactuse/stargazers"></a>
</p>

<p align="center"><sub>💎 &nbsp;Special Sponsors</sub></p>

<table align="center">
  <tr>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6760214754"></a><br>
      <a href="https://cenno.app/"><b>Cenno</b></a><br>
      <sub>Expense tracking for iPhone &amp; iPad — no account, no server, no ads. Free on the App Store.</sub>
    </td>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6803985536"></a><br>
      <a href="https://hintlib.com/"><b>Unscript</b></a><br>
      <sub>English speaking practice for iPhone — say one real dialogue four times, with less of the script each time. Speech stays on your phone. Free on the App Store.</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6812938877"></a><br>
      <a href="https://fogaway.pages.dev/"><b>FogAway</b></a><br>
      <sub>Uncover the places you explore, record your routes, and revisit each day. Tracks stay on your phone. Available on the App Store.</sub>
    </td>
    <td align="center" width="320">
      <a href="https://apps.apple.com/app/id6831279998"></a><br>
      <a href="https://wordloom-app.pages.dev/"><b>Wordloom</b></a><br>
      <sub>English vocabulary practice for iPhone &amp; Web — master words through sight spelling, audio dictation, and meaning recall with UK &amp; US audio. Available on the App Store.</sub>
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://github.com/sponsors/childrentime"></a>
  <a href="https://www.buymeacoffee.com/lianwenwu"></a>
</p>

<p align="center"><sub>🥇 Gold, 🥈 Silver and 🥉 Bronze slots are open — <a href="https://github.com/sponsors/childrentime">claim one</a> and your logo goes live here within 48 hours. Tiers, benefits and company invoicing: <a href="https://reactuse.com/sponsor/">reactuse.com/sponsor</a>.</sub></p>

## Introduction

**ReactUse** is a comprehensive collection of **100+ essential React Hooks** for building modern React applications. Inspired by [VueUse](https://vueuse.org/), it provides production-ready hooks for browser APIs, state management, sensors, animations, DOM elements, and more.

### Features

- 🎯 **100+ Hooks** — The most comprehensive React hooks collection
- 📦 **Tree-Shakable** — Import only what you need
- 🔷 **TypeScript** — Full type definitions for every hook
- 🖥️ **SSR Compatible** — Works with Next.js, Remix, and more
- 📚 **Well Documented** — Interactive demos for every hook
- 🤖 **MCP Support** — AI-powered hook discovery

### Installation

```bash
npm i @reactuses/core
```

### Quick Start

```tsx
import { useToggle } from "@reactuses/core";

const Demo = () => {
  const [on, toggle] = useToggle(true);
  return <button onClick={toggle}>{on ? "ON" : "OFF"}</button>;
};
```

---

## Hook Categories

<details>
<summary><strong>Browser (50 hooks)</strong></summary>

useClipboard, useColorMode, useCookie, useDarkMode, useDocumentVisibility, useEyeDropper, useFavicon, useFileDialog, useFullscreen, useMediaDevices, useMediaQuery, useOnline, usePermission, usePlatform, usePreferredColorScheme, usePreferredContrast, usePreferredDark, usePreferredLanguages, useScreenSafeArea, useScriptTag, useTextDirection, useTitle, useWebNotification, useBroadcastChannel, useEventSource, useFetchEventSource, useGeolocation, useIdle, useKeyModifier, useMobileLandscape, useNetwork, useOrientation, usePageLeave, useSpeechRecognition, useWindowFocus, useWindowScroll, useWindowSize, and more...

</details>

<details>
<summary><strong>State (24 hooks)</strong></summary>

useBoolean, useControlled, useCounter, useCycleList, useDebounce, useDebounceFn, useDisclosure, useLocalStorage, useMap, usePrevious, useSessionStorage, useSetState, useThrottle, useThrottleFn, useToggle, and more...

</details>

<details>
<summary><strong>Element (19 hooks)</strong></summary>

useClickOutside, useDraggable, useDropZone, useElementBounding, useElementByPoint, useElementSize, useElementVisibility, useFocus, useHover, useInfiniteScroll, useIntersectionObserver, useLongPress, useMeasure, useMouse, useMousePressed, useMutationObserver, useResizeObserver, useScroll, useScrollIntoView, and more...

</details>

<details>
<summary><strong>Effect (20 hooks)</strong></summary>

useAsyncEffect, useCustomCompareEffect, useDeepCompareEffect, useEventListener, useInterval, useMount, useRafFn, useTimeout, useTimeoutFn, useUnmount, useUpdate, and more...

</details>

<details>
<summary><strong>Integrations (1 hook)</strong></summary>

useQRCode

</details>

---

## MCP Support

If you want to use the MCP (Model Context Protocol) integration with reactuse, you can easily set it up with the following configuration. This allows you to run the `@reactuses/mcp` utility via `npx` for enhanced command-line support and automation.

Add the following to your configuration:

```json
"@reactuses/mcp": {
  "command": "npx",
  "args": ["-y", "@reactuses/mcp@latest"],
  "type": "stdio"
}
```

---

## Documentation

📖 [Full Documentation](https://reactuse.com) | 📖 [LLM-friendly Documentation](https://reactuse.com/llms.txt) | 💬 [Discord](https://discord.gg/VEMFdByJ) | 🐛 [Issues](https://github.com/childrentime/reactuse/issues)

---

## Contribute

See the [**Contributing Guide**](https://github.com/childrentime/reactuse/blob/main/CONTRIBUTING.md)

## ChangeLog

See the [**ChangeLog**](https://github.com/childrentime/reactuse/blob/main/packages/core/changelog.md)

---

## Thanks

This project is heavily inspired by the following awesome projects.

- [streamich/react-use](https://github.com/streamich/react-use)
- [ahooks](https://github.com/alibaba/hooks)
- [vueuse](https://github.com/vueuse/vueuse)

---

## Support ReactUse

ReactUse is free, released into the public domain under the Unlicense, and maintained in spare time. If it saved you a day of work, consider [becoming a sponsor](https://github.com/sponsors/childrentime) (from $5/month) or [buying me a coffee](https://www.buymeacoffee.com/lianwenwu) — it keeps the hooks maintained and the docs interactive. 🥰
