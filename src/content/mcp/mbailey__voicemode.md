---
name: "voicemode"
description: "Complete voice interaction server supporting speech-to-text, text-to-speech, and real-time voice conversations through local microphone, OpenAI-compatible APIs, and LiveKit integration"
description_tr: "Konuşmayı metne, metni konuşmaya dönüştüren ve yerel mikrofon, OpenAI-compatible API'ler ile LiveKit entegrasyonu üzerinden gerçek zamanlı sesli sohbetleri destekleyen eksiksiz bir voice interaction sunucusu."
category: "Text-to-Speech"
repo: "mbailey/voicemode"
stars: 1546
url: "https://github.com/mbailey/voicemode"
body_length: 7362
license: "MIT"
language: "Python"
homepage: "https://voicemode.dev"
body_tr: |-
  # VoiceMode
  
  > Claude Code ile (ve diğer MCP özellikli ajanlarla) doğal sesli konuşmalar
  
  [![PyPI Downloads](https://static.pepy.tech/badge/voice-mode)](https://pepy.tech/project/voice-mode)
  [![PyPI Downloads](https://static.pepy.tech/badge/voice-mode/month)](https://pepy.tech/project/voice-mode)
  [![PyPI Downloads](https://static.pepy.tech/badge/voice-mode/week)](https://pepy.tech/project/voice-mode)
  
  VoiceMode, Claude Code ile doğal sesli konuşmalar yapmanızı sağlar. Ses, yazı yazmayı değiştirmekle ilgili değil - yazı yazmanın mümkün olmadığı durumlarda mevcut olmakla ilgili.
  
  **Mükemmel şu durumlar için:**
  
  - Bir sonraki toplantıya yürüyüş sırasında
  - Hata ayıklama yaparken yemek pişirirken
  - Saatlerce ekran karşısında geçirdikten sonra gözlerinize ara vermek için
  - Kahve tutarken (ya da bir köpek tutarken)
  - El ve gözleriniz meşgul olduğu her an
  
  ## İş Başında Görmek
  
  [![VoiceMode Demo](https://img.youtube.com/vi/cYdwOD_-dQc/maxresdefault.jpg)](https://www.youtube.com/watch?v=cYdwOD_-dQc)
  
  ## Hızlı Başlangıç
  
  **Gereksinimler:** Mikrofon ve hoparlörlü bilgisayar
  
  ### Seçenek 1: Claude Code Plugin (Önerilen)
  
  Claude Code kullanıcıları için en hızlı başlama yöntemi:
  
  ```bash
  # VoiceMode marketplace'ini ekleyin
  claude plugin marketplace add mbailey/voicemode
  
  # VoiceMode plugin'ini yükleyin
  claude plugin install voicemode@voicemode
  
  ## Bağımlılıkları yükleyin (CLI, Yerel Ses Hizmetleri)
  
  /voicemode:install
  
  # Konuşmaya başlayın!
  /voicemode:converse
  ```
  
  ### Seçenek 2: Python installer paketi
  
  Bağımlılıkları ve VoiceMode Python paketini yükler.
  
  ```bash
  # UV paket yöneticisini yükleyin (gerekirse)
  curl -LsSf https://astral.sh/uv/install.sh | sh
  
  # Installer'ı çalıştırın (bağımlılıkları ve yerel ses hizmetlerini kurar)
  uvx voice-mode-install
  
  # Claude Code'a ekleyin
  claude mcp add --scope user voicemode -- uvx --refresh --from voice-mode voicemode-mcp-launcher
  
  # İsteğe bağlı: Yerel hizmetler için fallback olarak OpenAI API anahtarını ekleyin
  export OPENAI_API_KEY=your-openai-key
  
  # Bir konuşma başlatın
  claude converse
  ```
  
  Manual kurulum için [Getting Started Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/getting-started.md) bölümüne bakınız.
  
  ## Özellikler
  
  - **Doğal konuşmalar** - doğal şekilde konuşun, yanıtları anında dinleyin
  - **Çevrimdışı çalışır** - isteğe bağlı yerel ses hizmetleri (Whisper STT, Kokoro TTS)
  - **Düşük gecikme süresi** - gerçek bir konuşma kadar hızlı
  - **Akıllı sessizlik algılaması** - konuşmayı bıraktığınızda kaydı durdurur
  - **Gizlilik seçenekleri** - tamamen yerel olarak veya bulut hizmetlerini kullanarak çalıştırın
  
  ## Uyumluluk
  
  **Platformlar:** Linux, macOS, Windows (WSL), NixOS
  **Python:** 3.10-3.14
  
  ## Yapılandırma
  
  VoiceMode kutusundan çalışır. Özelleştirmek için:
  
  ```bash
  # OpenAI API anahtarını ayarlayın (bulut hizmetlerini kullanıyorsanız)
  export OPENAI_API_KEY="your-key"
  
  # Veya dosyadan yapılandırın
  voicemode config edit
  ```
  
  Tüm seçenekler için [Configuration Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/configuration.md) bölümüne bakınız.
  
  ## İzinler Kurulumu (İsteğe Bağlı)
  
  VoiceMode'u izin istemeden kullanmak için `~/.claude/settings.json` dosyasına ekleyin:
  
  ```json
  {
    "permissions": {
      "allow": [
        "mcp__voicemode__converse",
        "mcp__voicemode__service"
      ]
    }
  }
  ```
  
  Daha fazla seçenek için [Permissions Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/permissions.md) bölümüne bakınız.
  
  ## Yerel Ses Hizmetleri
  
  Gizlilik veya çevrimdışı kullanım için yerel ses hizmetlerini yükleyin:
  
  - **[Whisper.cpp](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/whisper-setup.md)** - Yerel konuşmayı metne dönüştürme
  - **[Kokoro](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/kokoro-setup.md)** - Birden fazla sesli yerel metinden konuşmaya
  
  Bunlar OpenAI ile aynı API'yi sağladığından VoiceMode aralarında sorunsuzca geçiş yapar.
  
  ## Kurulum Detayları
  
  <details>
  <summary><strong>Platform'a Göre Sistem Bağımlılıkları</strong></summary>
  
  #### Ubuntu/Debian
  
  ```bash
  sudo apt update
  sudo apt install -y ffmpeg gcc libasound2-dev libasound2-plugins libportaudio2 portaudio19-dev pulseaudio pulseaudio-utils python3-dev
  ```
  
  **WSL2 kullanıcıları**: Mikrofon erişimi için yukarıdaki pulseaudio paketleri gereklidir.
  
  #### Fedora/RHEL
  
  ```bash
  sudo dnf install alsa-lib-devel ffmpeg gcc portaudio portaudio-devel python3-devel
  ```
  
  #### macOS
  
  ```bash
  brew install ffmpeg node portaudio
  ```
  
  #### NixOS
  
  ```bash
  # Geliştirme shell'ini kullanın
  nix develop github:mbailey/voicemode
  
  # Veya sistem genelinde yükleyin
  nix profile install github:mbailey/voicemode
  ```
  
  </details>
  
  <details>
  <summary><strong>Alternatif Kurulum Yöntemleri</strong></summary>
  
  #### Kaynaktan
  
  ```bash
  git clone https://github.com/mbailey/voicemode.git
  cd voicemode
  uv tool install -e .
  ```
  
  #### NixOS sistem genelinde
  
  ```nix
  # /etc/nixos/configuration.nix içinde
  environment.systemPackages = [
    (builtins.getFlake "github:mbailey/voicemode").packages.${pkgs.system}.default
  ];
  ```
  
  </details>
  
  ## Sorun Giderme
  
  | Sorun | Çözüm |
  |-------|-------|
  | Mikrofon erişimi yok | Terminal/uygulama izinlerini kontrol edin. WSL2 pulseaudio paketlerine ihtiyaç duyar. |
  | UV bulunamadı | `curl -LsSf https://astral.sh/uv/install.sh \| sh` komutunu çalıştırın |
  | OpenAI API hatası | `OPENAI_API_KEY` değerinin doğru şekilde ayarlandığını doğrulayın |
  | Ses çıkışı yok | Sistem ses ayarlarını ve mevcut cihazları kontrol edin |
  
  ### Hata Ayıklama için Sesi Kaydedin
  
  ```bash
  export VOICEMODE_SAVE_AUDIO=true
  # Dosyalar ~/.voicemode/audio/YYYY/MM/ dizinine kaydedilir
  ```
  
  ## Dokümantasyon
  
  - [Getting Started](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/getting-started.md) - Tam kurulum rehberi
  - [Configuration](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/configuration.md) - Tüm ortam değişkenleri
  - [Whisper Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/whisper-setup.md) - Yerel konuşmayı metne dönüştürme
  - [Kokoro Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/kokoro-setup.md) - Yerel metinden konuşmaya
  - [Development Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/development-setup.md) - Katkıda bulunma rehberi
  
  Tam dokümantasyon: [voice-mode.readthedocs.io](https://voice-mode.readthedocs.io)
  
  ## Bağlantılar
  
  - **Website**: [getvoicemode.com](https://getvoicemode.com)
  - **GitHub**: [github.com/mbailey/voicemode](https://github.com/mbailey/voicemode)
  - **PyPI**: [pypi.org/project/voice-mode](https://pypi.org/project/voice-mode/)
  - **YouTube**: [@getvoicemode](https://youtube.com/@getvoicemode)
  - **Twitter/X**: [@getvoicemode](https://twitter.com/getvoicemode)
  - **Newsletter**: [![Subscribe](https://img.shields.io/badge/Subscribe-Newsletter-orange?style=flat-square)](https://buttondown.com/voicemode)
  
  ## Lisans
  
  MIT - A [Failmode](https://failmode.com) Project
  
  ---
  mcp-name: com.failmode/voicemode
---

# VoiceMode

> Natural voice conversations with Claude Code (and other MCP capable agents)

**New, 9 Nov 2026: [Session Kit](https://github.com/sessionkit/sessionkit)**,
from the people who brought you VoiceMode. A voice, a phone line and mail for
your Claude Code sessions. Works on macOS; preliminary testing on Linux.

[![PyPI Downloads](https://static.pepy.tech/badge/voice-mode)](https://pepy.tech/project/voice-mode)
[![PyPI Downloads](https://static.pepy.tech/badge/voice-mode/month)](https://pepy.tech/project/voice-mode)
[![PyPI Downloads](https://static.pepy.tech/badge/voice-mode/week)](https://pepy.tech/project/voice-mode)

VoiceMode enables natural voice conversations with Claude Code. Voice isn't about replacing typing - it's about being available when typing isn't.

**Perfect for:**

- Walking to your next meeting
- Cooking while debugging
- Giving your eyes a break after hours of screen time
- Holding a coffee (or a dog)
- Any moment when your hands or eyes are busy

## See It In Action

[![VoiceMode Demo](https://img.youtube.com/vi/cYdwOD_-dQc/maxresdefault.jpg)](https://www.youtube.com/watch?v=cYdwOD_-dQc)

## Quick Start

**Requirements:** Computer with microphone and speakers

### Option 1: Claude Code Plugin (Recommended)

The fastest way for Claude Code users to get started:

```bash
# Add the VoiceMode marketplace
claude plugin marketplace add mbailey/voicemode

# Install VoiceMode plugin
claude plugin install voicemode@voicemode

## Install dependencies (CLI, Local Voice Services)

/voicemode:install

# Start talking!
/voicemode:converse
```

### Option 2: Python installer package

Installs dependencies and the VoiceMode Python package.

```bash
# Install UV package manager (if needed)
curl -LsSf https://astral.sh/uv/install.sh | sh

# Run the installer (sets up dependencies and local voice services)
uvx voice-mode-install

# Add to Claude Code
claude mcp add --scope user voicemode -- uvx --from voice-mode voicemode-mcp-launcher

# To update VoiceMode later, run this once (not on every launch: see #584)
uvx --refresh --from voice-mode voicemode --version

# Optional: Add an OpenAI API key as a fallback for local services.
# A Kokoro voice (af_sky, ...) is not swapped for an OpenAI one by default;
# set VOICEMODE_TTS_VOICE_SUBSTITUTION=true if you want that.
export OPENAI_API_KEY=your-openai-key

# Start a conversation
claude converse
```

For manual setup, see the [Getting Started Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/getting-started.md).

## Features

- **Natural conversations** - speak naturally, hear responses immediately
- **Works offline** - optional local voice services (Whisper STT, Kokoro TTS)
- **Low latency** - fast enough to feel like a real conversation
- **Smart silence detection** - stops recording when you stop speaking
- **Privacy options** - run entirely locally or use cloud services

## Compatibility

**Platforms:** Linux, macOS, Windows (native or WSL), NixOS
**Python:** 3.10-3.14

## Configuration

VoiceMode works out of the box. For customization:

```bash
# Set OpenAI API key (if using cloud services)
export OPENAI_API_KEY="your-key"

# Or configure via file
voicemode config edit
```

See the [Configuration Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/configuration.md) for all options.

## Permissions Setup (Optional)

To use VoiceMode without permission prompts, add to `~/.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "mcp__voicemode__converse",
      "mcp__voicemode__service"
    ]
  }
}
```

See the [Permissions Guide](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/permissions.md) for more options.

## Local Voice Services

For privacy or offline use, install local speech services:

- **[Whisper.cpp](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/whisper-setup.md)** - Local speech-to-text
- **[Kokoro](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/kokoro-setup.md)** - Local text-to-speech with multiple voices

These provide the same API as OpenAI, so VoiceMode switches seamlessly between them.

## Installation Details

<details>
<summary><strong>System Dependencies by Platform</strong></summary>

#### Ubuntu/Debian

```bash
sudo apt update
sudo apt install -y ffmpeg gcc libasound2-dev libasound2-plugins libportaudio2 portaudio19-dev pulseaudio pulseaudio-utils python3-dev
```

**WSL2 users**: The pulseaudio packages above are required for microphone access.

#### Fedora/RHEL

```bash
sudo dnf install alsa-lib-devel ffmpeg gcc portaudio portaudio-devel python3-devel
```

#### macOS

```bash
brew install ffmpeg node portaudio
```

#### NixOS

```bash
# Use development shell
nix develop github:mbailey/voicemode

# Or install system-wide
nix profile install github:mbailey/voicemode
```

</details>

<details>
<summary><strong>Alternative Installation Methods</strong></summary>

#### From source

```bash
git clone https://github.com/mbailey/voicemode.git
cd voicemode
uv tool install -e .
```

#### NixOS system-wide

```nix
# In /etc/nixos/configuration.nix
environment.systemPackages = [
  (builtins.getFlake "github:mbailey/voicemode").packages.${pkgs.system}.default
];
```

</details>

## Uninstall

```bash
voicemode uninstall --dry-run    # see what would be removed; nothing changes
voicemode uninstall              # print the plan, then ask before removing
```

This removes VoiceMode's services, Claude Code hooks and MCP registration, and the
`voice-mode` package. Models and your data are kept unless you add `--remove-models` or
`--remove-all-data`. Voice clones are never removed. Installed the Claude Code plugin?
Also run `claude plugin uninstall voicemode@voicemode`. Installed `voice-mode` with pipx or
from source? Remove the package the way you installed it.

See [Uninstalling VoiceMode](https://github.com/mbailey/voicemode/blob/HEAD/docs/reference/uninstall.md) for the full list of what it
removes, keeps and leaves for you, and for Windows.

## Troubleshooting


| Problem | Solution |
|---------|----------|
| No microphone access | Check terminal/app permissions. WSL2 needs pulseaudio packages. |
| UV not found | Run `curl -LsSf https://astral.sh/uv/install.sh \| sh` |
| OpenAI API error | Verify `OPENAI_API_KEY` is set correctly |
| No audio output | Check system audio settings and available devices |


### Save Audio for Debugging

```bash
export VOICEMODE_SAVE_AUDIO=true
# Files saved to ~/.voicemode/audio/YYYY/MM/
```

## Documentation

- [Getting Started](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/getting-started.md) - Full setup guide
- [Configuration](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/configuration.md) - All environment variables
- [Whisper Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/whisper-setup.md) - Local speech-to-text
- [Kokoro Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/guides/kokoro-setup.md) - Local text-to-speech
- [Uninstall](https://github.com/mbailey/voicemode/blob/HEAD/docs/reference/uninstall.md) - What `voicemode uninstall` removes and keeps
- [Development Setup](https://github.com/mbailey/voicemode/blob/HEAD/docs/tutorials/development-setup.md) - Contributing guide

Full documentation: [voicemode.dev](https://voicemode.dev)

## Links

- **Website**: [voicemode.dev](https://voicemode.dev)
- **GitHub**: [github.com/mbailey/voicemode](https://github.com/mbailey/voicemode)
- **PyPI**: [pypi.org/project/voice-mode](https://pypi.org/project/voice-mode/)
- **YouTube**: [@getvoicemode](https://youtube.com/@getvoicemode)
- **Twitter/X**: [@getvoicemode](https://twitter.com/getvoicemode)
- **Newsletter**: [![Subscribe](https://img.shields.io/badge/Subscribe-Newsletter-orange?style=flat-square)](https://buttondown.com/voicemode)

## License

MIT - A [Failmode](https://failmode.com) Project

---
mcp-name: dev.voicemode/voicemode
