---
name: "stack-chan"
description: "A JavaScript-driven M5Stack-embedded super-kawaii robot with MCP server functionality for AI-controlled interactions and emotions."
description_tr: "JavaScript ile çalışan, MCP server işlevselliğine sahip M5Stack tabanlı süper kawaii robot - yapay zeka tarafından kontrol edilen etkileşimler ve duygular için."
category: "Embedded System"
repo: "stack-chan/stack-chan"
stars: 1990
url: "https://github.com/stack-chan/stack-chan"
body_length: 6335
license: "Apache-2.0"
language: "TypeScript"
body_tr: |-
  # Stack-chan
  
  [![Build Stack-chan Firmware](https://github.com/stack-chan/stack-chan/actions/workflows/build.yml/badge.svg)](https://github.com/stack-chan/stack-chan/actions/workflows/build.yml)
  [![Discord server invitation](https://img.shields.io/badge/Discord-Join%20server-5865F2?logo=discord&logoColor=white)](https://discord.gg/eGhd9adnBm)
  
  [日本語](https://github.com/stack-chan/stack-chan/blob/HEAD/README_ja.md)
  
  ![stackchan](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/stackchan.gif)
  
  Stack-chan, M5Stack'e entegre edilmiş JavaScript tarafından yönlendirilen süper-kawaii bir robot.
  
  * Video (İngilizce altyazılarla): https://youtu.be/fZb_mF08xV0
  * Resmi hashtag: [`#stackchan` | `#ｽﾀｯｸﾁｬﾝ` (JP)](https://twitter.com/search?q=%23stackchan%20OR%20%23%EF%BD%BD%EF%BE%80%EF%BD%AF%EF%BD%B8%EF%BE%81%EF%BD%AC%EF%BE%9D).
  
  ## Özellikler
  
  * :neutral_face:     Sevimli yüz göster
  * :smile:            İfade (Mutlu, Kızgın, Üzgün, vb.)
  * :smiley_cat:       Yüzü özelleştir
  * :eyes:             Bakış/Nazar/Göz teması
  * :speech_balloon:   Şeyler söyle
  * :bulb:             M5Units eklentileri
  * :cyclone:          Serial (TTL) / PWM servo kontrolü
  * :game_die:         Kendi uygulamalarını oluştur
  
  ## İçerik
  
  Bu repository robot'un tüm bileşenlerini içerir.
  
  * __firmware__ : Firmware'in kaynak kodları.
  * __case__ : Stereolitografi (STL) kasa dosyaları.
  * __schematics__ : Şematikler ve board layout verileri.
  
  ## Kurulum
  
  ### Board'u Birleştir
  
  * Bkz. [schematics/README.md](https://github.com/stack-chan/stack-chan/blob/HEAD/schematics/README.md) ve [case/README.md](https://github.com/stack-chan/stack-chan/blob/HEAD/case/README.md)
  * VEYA Önceden monte edilmiş bir modül alabilirsiniz (YAKINDA GELECEK)
  
  ### Firmware'i M5Stack'e Yükle
  
  * Bkz. [firmware/README.md](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/README.md)
  
  ## Geliştirme
  
  Katkıda bulunanlar için yapılandırma ve pull request beklentileri için [CONTRIBUTING.md](https://github.com/stack-chan/stack-chan/blob/HEAD/CONTRIBUTING.md) dosyasına bakın.
  
  Tipik firmware iş akışı:
  
  ```bash
  cd firmware
  npm run setup
  npm run doctor
  npm run test
  npm run build
  ```
  
  `web/flash` ve `web/schematics` altında oluşturulan web varlıkları, GitHub Actions tarafından `gh-pages` branch'ından yayınlanır. Bunları el ile bakımlanan kaynak dosyalar değil, deployment çıktıları olarak düşünün.
  
  ## Planlama
  
  * Geliştirme yol haritası: [docs/ROADMAP.md](https://github.com/stack-chan/stack-chan/blob/HEAD/docs/ROADMAP.md)
  
  ## Katkı
  
  __Özellik istekleri/Hata raporları__ son derece hoş karşılanır! Yayınlamak için [issues](https://github.com/stack-chan/stack-chan/issues) sayfasına bakın.
  
  __Sponsor olmak ister misin__? Benim için büyük bir onur olurdu. Lütfen [sponsor](https://github.com/sponsors/meganetaaan/) sayfamı ziyaret edin.
  
  ## Lisans
  
  Bu repository'nin kaynakları Apache sürüm 2.0 lisansı altında dağıtılır.
  Bkz. [LICENSE](https://github.com/stack-chan/stack-chan/tree/HEAD/LICENSE).
  
  ## BibTeX
  
  ```bibtex
  @misc{stackchan,
    author       = {Shinya Ishikawa and the Stack-chan community},
    title        = {Stack-chan: A JavaScript-driven Super-kawaii Robot},
    year         = {2021},
    howpublished = {\url{https://github.com/stack-chan/stack-chan}},
    note         = {Open-source hardware and software.},
  }
  ```
---

# Stack-chan

[![Build Stack-chan Firmware](https://github.com/stack-chan/stack-chan/actions/workflows/build.yml/badge.svg)](https://github.com/stack-chan/stack-chan/actions/workflows/build.yml)
[![Discord server invitation](https://img.shields.io/badge/Discord-Join%20server-5865F2?logo=discord&logoColor=white)](https://discord.gg/eGhd9adnBm)

[日本語](https://github.com/stack-chan/stack-chan/blob/HEAD/README_ja.md)

![stackchan](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/stackchan.gif)

Stack-chan is an open-source, JavaScript-driven, super-kawaii robot built with M5Stack.

This repository provides firmware with M5StackChan CoreS3 as its standard configuration, user applications called MODs, browser development tools, cases, and schematics.

- Video (with English subtitles): https://youtu.be/fZb_mF08xV0
- Official hashtag: [`#stackchan` | `#ｽﾀｯｸﾁｬﾝ` (JP)](https://twitter.com/search?q=%23stackchan%20OR%20%23%EF%BD%BD%EF%BE%80%EF%BD%AF%EF%BD%B8%EF%BE%81%EF%BD%AC%EF%BE%9D)

## Getting started

If this is your first Stack-chan, start with a preassembled M5StackChan and the browser tools.

<p align="center">
  
</p>

### 1. Get an M5StackChan

The standard M5StackChan AI Desktop Robot (K151) package is enough to get started.
The joystick remote controller is optional.

- Worldwide: [M5Stack Official Store](https://shop.m5stack.com/products/stackchan-kawaii-co-created-open-source-ai-desktop-robot)
- Japan: [M5StackChan](https://ssci.to/11129)
- Japan: [M5StackChan with joystick remote controller](https://ssci.to/11131)

### 2. Flash the firmware

Connect M5StackChan to a computer with a data-capable USB cable, then open the [Web firmware installer](https://stack-chan.github.io/stack-chan/web/flash/) in Chrome or Edge.
Select "M5StackChan CoreS3" as the device.
You do not need to install the Moddable SDK or ESP-IDF.

> [!IMPORTANT]
> Flashing this repository's firmware replaces the factory firmware supplied by M5Stack.
> To restore it, follow the restore procedure in the [M5Stack product documentation](https://docs.m5stack.com/en/StackChan) and use M5Burner.

[![Web firmware installer](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/web-tools/firmware-installer-en.png)](https://stack-chan.github.io/stack-chan/web/flash/)

### 3. Try a MOD

Find published MODs and mini apps in the [MOD Gallery](https://stack-chan.github.io/stack-chan/web/mod-gallery/).
Choose a MOD, then run it in the simulator or install it on a device.
Block-based samples can be opened directly in the block editor and changed.

[![MOD Gallery](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/web-tools/mod-gallery-en.png)](https://stack-chan.github.io/stack-chan/web/mod-gallery/)

## Browser tools

Use the [Stack-chan browser tools](https://stack-chan.github.io/stack-chan/web/) to set up a device, change its preferences, and create MODs in a browser.

[![Stack-chan browser tools home screen](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/web-tools/web-tools-en.png)](https://stack-chan.github.io/stack-chan/web/)

| Tool | Purpose |
| --- | --- |
| [Firmware installer](https://stack-chan.github.io/stack-chan/web/flash/) | Flash firmware to a supported M5Stack over USB |
| [Preferences](https://stack-chan.github.io/stack-chan/web/preference/) | Change Wi-Fi and device preferences over BLE |
| [MOD Gallery](https://stack-chan.github.io/stack-chan/web/mod-gallery/) | Find, try, and install published MODs |
| [Block editor](https://stack-chan.github.io/stack-chan/web/editor/) | Create MODs with Blockly and run them in the simulator or on a device |
| [Shape face editor](https://stack-chan.github.io/stack-chan/web/face-editor/) | Arrange eyes and a mouth to create a custom Face |
| [Simulator](https://stack-chan.github.io/stack-chan/web/simulator/) | Run MODs with the WebAssembly firmware and a 3D model |
| [MediaPipe BLE tracking](https://stack-chan.github.io/stack-chan/web/mediapipe/) | Send tracked face and hand movement over BLE |

[![Block editor](https://raw.githubusercontent.com/stack-chan/stack-chan/HEAD/docs/images/web-tools/block-editor-en.png)](https://stack-chan.github.io/stack-chan/web/editor/)

## Supported hardware

The distributed firmware supports M5Stack, M5Stack Core2, M5Stack CoreS3, and M5StackChan CoreS3.
M5StackChan CoreS3 is the standard configuration and the target used for physical-device release validation.

Firmware for Stack-chan RT and Takao Core2 + SG90 can be built from source.
See the [firmware guide](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/moddable/README.md) for target-specific commands and constraints.

To build the hardware yourself, see the [case guide](https://github.com/stack-chan/stack-chan/blob/HEAD/case/README.md) for parts and assembly instructions.
See the [schematics](https://github.com/stack-chan/stack-chan/blob/HEAD/schematics/README.md) for board information.

## Repository contents

- [firmware](https://github.com/stack-chan/stack-chan/tree/HEAD/firmware/): Host firmware, modules, MODs, and development scripts
- [web](https://github.com/stack-chan/stack-chan/tree/HEAD/web/): Firmware installer, preferences, editors, Gallery, and simulator
- [case](https://github.com/stack-chan/stack-chan/tree/HEAD/case/): Case models for 3D printing
- [schematics](https://github.com/stack-chan/stack-chan/tree/HEAD/schematics/): Schematics and board layouts
- [docs](https://github.com/stack-chan/stack-chan/tree/HEAD/docs/): Roadmap, specifications, operations guides, and release notes

## Development

- [Firmware development](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/moddable/README.md)
- [CoreS3 C++ host (experimental)](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/esp_idf/README.md)
- [MOD development](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/moddable/mods/README.md)
- [MOD implementation guide](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/moddable/docs/mod/implementation-guide.md)
- [Firmware API](https://github.com/stack-chan/stack-chan/blob/HEAD/firmware/ports/moddable/docs/mod/api.md)
- [Contribution guide](https://github.com/stack-chan/stack-chan/blob/HEAD/CONTRIBUTING.md)
- [Latest release](https://github.com/stack-chan/stack-chan/releases/latest)
- [Development roadmap](https://github.com/stack-chan/stack-chan/blob/HEAD/docs/ROADMAP.md)

## Contributing

Feature requests, bug reports, and pull requests are welcome.
Read the [contribution guide](https://github.com/stack-chan/stack-chan/blob/HEAD/CONTRIBUTING.md), or open an [issue](https://github.com/stack-chan/stack-chan/issues).

To support the project financially, visit the [GitHub Sponsors page](https://github.com/sponsors/meganetaaan/).

## License

The resources in this repository are distributed under the Apache License 2.0.
See [LICENSE](https://github.com/stack-chan/stack-chan/tree/HEAD/LICENSE).

## BibTeX

```bibtex
@misc{stackchan,
  author       = {Shinya Ishikawa and the Stack-chan community},
  title        = {Stack-chan: A JavaScript-driven Super-kawaii Robot},
  year         = {2021},
  howpublished = {\url{https://github.com/stack-chan/stack-chan}},
  note         = {Open-source hardware and software.},
}
```

<p align="center">
  
</p>
