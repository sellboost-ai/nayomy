---
name: "jupyter-mcp-server"
description: "Model Context Protocol (MCP) Server for Jupyter."
description_tr: "Jupyter için Model Context Protocol (MCP) Sunucusu."
category: "Data Science Tools"
repo: "datalayer/jupyter-mcp-server"
stars: 1353
url: "https://github.com/datalayer/jupyter-mcp-server"
body_length: 26965
license: "BSD-3-Clause"
language: "Python"
homepage: "https://jupyter-mcp-server.datalayer.tech"
body_tr: |-
  <!--
    ~ Copyright (c) 2024- Datalayer, Inc.
    ~
    ~ BSD 3-Clause License
  -->
  
  [![Datalayer](https://images.datalayer.io/brand/logos/datalayer-horizontal.svg)](https://datalayer.io)
  
  [![Sponsor Olun](https://img.shields.io/static/v1?label=Sponsor%20Olun&message=%E2%9D%A4&logo=GitHub&style=flat&color=1ABC9C)](https://github.com/sponsors/datalayer)
  
  <div align="center">
  
  <!-- omit in toc -->
  
  # 🪐🔧 Jupyter MCP Server
  
  **AI'nin [Jupyter](https://jupyter.org) Notebook'larını gerçek zamanlı olarak bağlamak ve yönetmek için geliştirilmiş bir [MCP](https://modelcontextprotocol.io) sunucusu**
  
  *[Datalayer](https://github.com/datalayer) tarafından geliştirilmiştir*
  
  [![PyPI - Version](https://img.shields.io/pypi/v/jupyter-mcp-server?style=for-the-badge&logo=pypi&logoColor=white)](https://pypi.org/project/jupyter-mcp-server)
  [![Total PyPI downloads](https://img.shields.io/pepy/dt/jupyter-mcp-server?style=for-the-badge&logo=python&logoColor=white)](https://pepy.tech/project/jupyter-mcp-server)
  [![Docker Pulls](https://img.shields.io/docker/pulls/datalayer/jupyter-mcp-server?style=for-the-badge&logo=docker&logoColor=white&color=2496ED)](https://hub.docker.com/r/datalayer/jupyter-mcp-server)
  [![License](https://img.shields.io/badge/License-BSD_3--Clause-blue?style=for-the-badge&logo=open-source-initiative&logoColor=white)](https://opensource.org/licenses/BSD-3-Clause)
  
  
  ![Jupyter MCP Server Demo](https://images.datalayer.io/products/jupyter-mcp-server/mcp-demo-multimodal.gif)
  
  </div>
  
  > [!IMPORTANT]
  > **v1.0.0'da kırılan değişiklik:** MCP istemci kurulumunuzda `MCP_TOKEN` yapılandırmanız gerekir.
  > 
  > Kurulum ayrıntıları için: https://jupyter-mcp-server.datalayer.tech/providers/jupyter-streamable-http-standalone/#3-configure-your-mcp-client
  > 
  > **v1.0.2'deki güncelleme:** `pycrdt` artık desteklenmektedir, bu nedenle `datalayer_pycrdt` yüklemesi artık gerekli değildir.
  > 
  
  > [!NOTE]
  > **Geri Bildiriminize İhtiyacımız Var!**
  > 
  > **JupyterHub** ve **Google Colab** dağıtımları için aktif olarak destek geliştiriyoruz. Jupyter MCP Server'ı bu platformlarla kullanıyorsanız veya kullanmayı planlıyorsanız, sizi duyduğumuz için sevineceğiz!
  > 
  > - 🏢 **JupyterHub kullanıcıları**: Dağıtım kurulumunuzu ve gereksinimlerinizi paylaşın
  > - 🌐 **Google Colab kullanıcıları**: Kullanım durumlarınızı ve iş akışlarınızı anlamamıza yardımcı olun
  > 
  > [Topluluk sayfamızda](https://jupyter-mcp-server.datalayer.tech/community) konuşmaya katılın - geri bildiriminiz özellikleri önceliklendirmemize ve bu entegrasyonların ihtiyaçlarınız için sorunsuz bir şekilde çalışmasını sağlamaya yardımcı olacaktır.
  
  ## 📖 İçindekiler
  
  - [Temel Özellikler](#-temel-özellikler)
  - [MCP Genel Bakış](#-mcp-genel-bakış)
  - [Başlangıç](#-başlangıç)
  - [En İyi Uygulamalar](#-en-iyi-uygulamalar)
  - [Katkıda Bulunma](#-katkıda-bulunma)
  - [Kaynaklar](#-kaynaklar)
  
  ## 🚀 Temel Özellikler
  
  - ⚡ **Gerçek zamanlı kontrol:** Notebook değişikliklerini anında görüntüleyin.
  - 🔁 **Akıllı yürütme:** Hücre çıktısı geri bildirimi sayesinde çalıştırma başarısız olduğunda otomatik olarak ayarlanır.
  - 🧠 **Bağlama farkında:** Daha ilgili etkileşimler için tüm notebook bağlamını anlar.
  - 📊 **Çoklu mod desteği:** Görüntüler, grafikler ve metin dahil olmak üzere farklı çıktı türlerini destekler.
  - 📚 **Çok notebook desteği:** Birden fazla notebook arasında sorunsuz geçiş yapın.
  - 🎨 **JupyterLab entegrasyonu:** Otomatik notebook açma gibi geliştirilmiş UI entegrasyonu.
  - 🤝 **MCP uyumlu:** Claude Desktop, Cursor, Windsurf ve daha fazlası gibi herhangi bir MCP istemcisiyle çalışır.
  - 🔍 **Gözlemlenebilirlik:** Araç çağrılarını ve kernel yürütmelerini izlemek için OpenTelemetry entegrasyonu olan yerleşik hook sistemi.
  
  Herhangi bir Jupyter dağıtımı (yerel, JupyterHub, ...) ve [Datalayer](https://datalayer.ai) barındırılan Notebook'larla uyumludur.
  
  
  ## 🔧 MCP Genel Bakış
  
  ### 🔧 Araçlar Genel Bakışı
  
  Sunucu, Jupyter notebook'larıyla etkileşim kurmak için aşağıdaki şekilde kategorize edilen zengin bir araç seti sağlar. 
  Her araç, parametreleri ve dönüş değerleri hakkında daha fazla bilgi için lütfen [resmi Araçlar belgelerine](https://jupyter-mcp-server.datalayer.tech/tools) bakın.
  
  
  #### Sunucu Yönetimi Araçları
  
  | Ad               | Açıklama                                                                                   |
  | :--------------- | :----------------------------------------------------------------------------------------- |
  | `list_files`     | Jupyter sunucusunun dosya sistemindeki dosyaları ve dizinleri listeleyin.                  |
  | `list_kernels`   | Jupyter sunucusundaki tüm kullanılabilir ve çalışan kernel oturumlarını listeleyin.       |
  | `connect_to_jupyter` | MCP sunucusunu yeniden başlatmadan bir Jupyter sunucusuna dinamik olarak bağlanın. *Jupyter uzantısı olarak çalışırken mevcut değildir. Sunucuları dinamik olarak değiştirmek veya sabit kodlanmış yapılandırmayı önlemek için kullanışlıdır.* [Daha fazla bilgi](https://jupyter-mcp-server.datalayer.tech/reference/tools/#3-connect_to_jupyter) |
  
  #### Çok-Notebook Yönetimi Araçları
  
  | Ad                 | Açıklama                                                                                   |
  | :----------------- | :--------------------------------------------------------------------------------------- |
  | `use_notebook`     | Bir notebook dosyasına bağlanın, yeni bir tane oluşturun veya notebook'lar arasında geçiş yapın. |
  | `list_notebooks`   | Jupyter sunucusundaki tüm kullanılabilir notebook'ları ve durumlarını listeleyin          |
  | `restart_notebook` | Belirli bir yönetilen notebook için kernel'i yeniden başlatın.                            |
  | `unuse_notebook`   | Belirli bir notebook'tan bağlantıyı kesin ve kaynaklarını serbest bırakın.                |
  | `read_notebook`    | Notebook hücrelerinin kaynak içeriğini kısa veya ayrıntılı format seçenekleriyle okuyun. |
  
  #### Hücre İşlemleri ve Yürütme Araçları
  
  | Ad                         | Açıklama                                                                                   |
  | :------------------------- | :------------------------------------------------------------------------------- |
  | `read_cell`                | Tek bir hücrenin tam içeriğini (Meta veri, Kaynak ve Çıktılar) okuyun.           |
  | `insert_cell`              | Belirtilen konuma yeni bir kod veya markdown hücresi ekleyin.                     |
  | `delete_cell`              | Belirtilen indeksteki bir hücreyi silin.                                          |
  | `move_cell`                | Bir hücreyi notebook içinde bir konumdan diğerine taşıyın.                       |
  | `overwrite_cell_source`    | Mevcut bir hücrenin kaynak kodunu üzerine yazın.                                  |
  | `edit_cell_source`         | Tam yeniden yazma olmaksızın bir hücrenin kaynağına cerrahi bul ve değiştir düzenlemeleri uygulayın. |
  | `execute_cell`             | Zaman aşımı ile bir hücreyi yürütün, görüntüler dahil çoklu mod çıktısını destekler. |
  | `insert_execute_code_cell` | Yeni bir kod hücresi ekleyin ve tek adımda yürütün.                               |
  | `execute_code`             | Kernel'de doğrudan kod yürütün, magic komutları ve shell komutlarını destekler.   |
  
  #### JupyterLab Entegrasyonu
  
  *Yalnızca JupyterLab modu etkinleştirildiğinde kullanılabilir. Varsayılan olarak etkindir.*
  
  JupyterLab modunda çalışırken, Jupyter MCP Server, ek JupyterLab komutlarını MCP araçları olarak göstermek için [jupyter-mcp-tools](https://github.com/datalayer/jupyter-mcp-tools) ile entegre olur. Varsayılan olarak, aşağıdaki araçlar etkindir:
  
  | Ad                            | Açıklama                                                                           |
  | :---------------------------- | :--------------------------------------------------------------------------------- |
  | `notebook_run-all-cells`      | Geçerli notebook'taki tüm hücreleri sırayla yürütün                                |
  | `notebook_get-selected-cell`  | Şu anda seçili hücre hakkında bilgi alın                                           |
  
  <details>
  <summary><strong>📚 Ek araçları nasıl özelleştireceğinizi öğrenin</strong></summary>
  
  Artık `allowed_jupyter_mcp_tools` yapılandırma parametresini kullanarak `jupyter-mcp-tools`'tan hangi araçların kullanılabilir olduğunu özelleştirebilirsiniz. Bu, ek notebook işlemleri, konsol komutları, dosya yönetimi araçları ve daha fazlasını etkinleştirmenizi sağlar.
  
  ```bash
  # Örnek: Komut satırı aracılığıyla ek araçları etkinleştirin
  jupyter lab --port 4040 --IdentityProvider.token MY_TOKEN --JupyterMCPServerExtensionApp.allowed_jupyter_mcp_tools="notebook_run-all-cells,notebook_get-selected-cell,notebook_append-execute,console_create"
  ```
  
  Kullanılabilir araçların tam listesi ve ayrıntılı yapılandırma talimatları için lütfen [Ek Araçlar belgelerine](https://jupyter-mcp-server.datalayer.tech/reference/tools-additional) bakın.
  
  </details>
  
  ### 📝 İstem Genel Bakışı
  
  Sunucu, MCP'nin [istem özelliğini](https://modelcontextprotocol.io/specification/2025-06-18/server/prompts) de destekler ve kullanıcıların Jupyter notebook'larıyla etkileşim kurması için kolay bir yol sağlar.
  
  | Ad             | Açıklama                                                                           |
  | :------------- | :--------------------------------------------------------------------------------- |
  | `jupyter-cite` | Belirtilen notebook'tan belirli hücreleri alıntı yapın (Coding IDE veya CLI'da `@` gibi) |
  
  Her istem, giriş parametreleri ve dönüş içeriği hakkında daha fazla bilgi için lütfen [resmi İstem belgelerine](https://jupyter-mcp-server.datalayer.tech/reference/prompts) bakın.
  
  ## 🏁 Başlangıç
  
  `Streamable HTTP` taşıması, Jupyter Server uzantısı olarak çalıştırma ve gelişmiş yapılandırma dahil olmak üzere kapsamlı kurulum talimatları için [belgelerimizi](https://jupyter-mcp-server.datalayer.tech/) kontrol edin. Ya da `JupyterLab` ve `STDIO` taşıması ile burada hızlı bir şekilde başlayın.
  
  ### 1. Ortamınızı Kurun
  
  ```bash
  pip install jupyterlab==4.4.1 jupyter-collaboration==4.0.2 jupyter-mcp-tools>=0.1.4 ipykernel pycrdt
  ```
  
  > [!TIP]
  > Ortamınızın doğru şekilde yapılandırıldığını doğrulamak için:
  > 1. JupyterLab'de bir notebook açın
  > 2. Herhangi bir hücreye (kod veya markdown) bir miktar içerik yazın
  > 3. Sekme göstergesini gözlemleyin: notebook adının yanında bir "×" görünmelidir; bu kaydedilmemiş değişiklikleri gösterir
  > 4. Birkaç saniye bekleyin—"×", manuel olarak kaydetmeden otomatik olarak "●" olarak değişmelidir
  > 
  > Bu otomatik kaydetme davranışı, gerçek zamanlı işbirliği özelliklerinin düzgün çalıştığını doğrular; bu, MCP sunucusu entegrasyonu için gereklidir.
  
  ### 2. JupyterLab'i Başlatın
  
  ```bash
  # JupyterLab'i 8888 portunda başlatın, herhangi bir IP'den erişime izin verin ve bir token ayarlayın
  jupyter lab --port 8888 --IdentityProvider.token MY_TOKEN --ip 0.0.0.0
  ```
  
  > [!NOTE]
  > Yukarıdaki JupyterLab yerine JupyterHub aracılığıyla notebook'ları çalıştırıyorsanız, [JupyterHub kurulum kılavuzumuza](https://jupyter-mcp-server.datalayer.tech//providers/jupyterhub-streamable-http/) başvurun.
  
  ### 3. Tercih Ettiğiniz MCP İstemcisini Yapılandırın
  
  Daha sonra, MCP istemcinizi sunucuya bağlanacak şekilde yapılandırın. İhtiyaçlarınıza en uygun olanı seçmek için iki ana yöntem sunuyoruz:
  
  - **📦 `uvx` Kullanarak (Hızlı Başlangıç için Önerilir):** `uv` kullanan hafif ve hızlı bir yöntem. Yerel geliştirme ve ilk kez kullanıcılar için idealdir.
  - **🐳 `Docker` Kullanarak (Üretim için Önerilir):** Tutarlı ve izole bir ortamı sağlayan konteynerleştirilmiş bir yaklaşım; üretim veya karmaşık kurulumlar için mükemmeldir.
  
  <details>
  <summary><b>📦 uvx Kullanarak (Hızlı Başlangıç)</b></summary>
  
  Önce `uv` yükleyin:
  
  ```bash
  pip install uv
  uv --version
  # 0.6.14 veya daha yüksek olmalıdır
  ```
  
  [uv yüklemesi](https://docs.astral.sh/uv/getting-started/installation/) hakkında daha fazla ayrıntıya bakın.
  
  Sonra, istemcinizi yapılandırın:
  
  ```json
  {
    "mcpServers": {
      "jupyter": {
        "command": "uvx",
        "args": ["jupyter-mcp-server@latest"],
        "env": {
          "JUPYTER_URL": "http://localhost:8888",
          "JUPYTER_TOKEN": "MY_TOKEN",
          "ALLOW_IMG_OUTPUT": "true"
        }
      }
    }
  }
  ```
  
  </details>
  
  <details>
  <summary><b>🐳 Docker Kullanarak (Üretim)</b></summary>
  
  **macOS ve Windows'ta:**
  
  ```json
  {
    "mcpServers": {
      "jupyter": {
        "command": "docker",
        "args": [
          "run", "-i", "--rm",
          "-e", "JUPYTER_URL",
          "-e", "JUPYTER_TOKEN",
          "-e", "ALLOW_IMG_OUTPUT",
          "datalayer/jupyter-mcp-server:latest"
        ],
        "env": {
          "JUPYTER_URL": "http://host.docker.internal:8888",
          "JUPYTER_TOKEN": "MY_TOKEN",
          "ALLOW_IMG_OUTPUT": "true"
        }
      }
    }
  }
  ```
  
  **Linux'ta:**
  
  ```json
  {
    "mcpServers": {
      "jupyter": {
        "command": "docker",
        "args": [
          "run", "-i", "--rm",
          "-e", "JUPYTER_URL",
          "-e", "JUPYTER_TOKEN",
          "-e", "ALLOW_IMG_OUTPUT",
          "--network=host",
          "datalayer/jupyter-mcp-server:latest"
        ],
        "env": {
          "JUPYTER_URL": "http://localhost:8888",
          "JUPYTER_TOKEN": "MY_TOKEN",
          "ALLOW_IMG_OUTPUT": "true"
        }
      }
    }
  }
  ```
  
  </details>
  
  > [!TIP]
  >
  > 1. **Port Yapılandırması**: Jupyter URL'lerinizde `port`'un `jupyter lab` komutunda kullanılan ile eşleştiğinden emin olun. Basitleştirilmiş yapılandırma için bunu `JUPYTER_URL`'de ayarlayın.
  > 1. **Sunucu Ayrımı**: Her iki hizmet de aynı sunucudayken `JUPYTER_URL` kullanın, gelişmiş dağıtımlar için bireysel değişkenleri ayarlayın. Farklı URL değişkenleri, bazı dağıtımlar notebook depolamayı (`DOCUMENT_URL`) kernel yürütmesinden (`RUNTIME_URL`) ayırdığı için mevcuttur.
  > 1. **Kimlik Doğrulama:** Çoğu durumda belge ve çalışma zamanı hizmetleri aynı kimlik doğrulama belirtecini kullanır. Basitleştirilmiş yapılandırma için `JUPYTER_TOKEN` kullanın veya farklı kimlik bilgileri için `DOCUMENT_TOKEN` ve `RUNTIME_TOKEN`'ı bireysel olarak ayarlayın.
  > 1. **Notebook Yolu**: `DOCUMENT_ID` parametresi, MCP istemcisinin varsayılan olarak bağlanacağı notebook'a giden yolu belirtir. JupyterLab'in başlatıldığı dizine göre göreli olmalıdır. `DOCUMENT_ID`'yi atlarsanız, MCP istemcisi Jupyter sunucusundaki tüm kullanılabilir notebook'ları otomatik olarak listeleyebilir ve istemeriniz aracılığıyla etkileşimli olarak birini seçmenize izin verir.
  > 1. **Görüntü Çıktısı**: LLM'niz çoklu mod desteği desteklemiyorsa `ALLOW_IMG_OUTPUT`'u `false` olarak ayarlayın.
  
  Çeşitli MCP istemcilerini yapılandırma hakkında ayrıntılı talimatlar için—[Claude Desktop](https://jupyter-mcp-server.datalayer.tech/clients/claude_desktop), [VS Code](https://jupyter-mcp-server.datalayer.tech/clients/vscode), [Cursor](https://jupyter-mcp-server.datalayer.tech/clients/cursor), [Cline](https://jupyter-mcp-server.datalayer.tech/clients/cline) ve [Windsurf](https://jupyter-mcp-server.datalayer.tech/clients/windsurf) dahil—[İstemciler belgelerine](https://jupyter-mcp-server.datalayer.tech/clients) bakın.
  
  ## ✅ En İyi Uygulamalar
  
  - Gelişmiş çoklu mod anlayışı yeteneklerinden tam olarak yararlanmak için çoklu mod girişini destekleyen LLM'lerle (Gemini 2.5 Pro gibi) etkileşim kurun.
  - Görüntü verilerini döndürebilen ve ayrıştırabilen bir MCP istemcisi kullanın (Cursor, Gemini CLI, vb.), çünkü bazı istemciler bu özelliği desteklemeyebilir.
  - Karmaşık görevleri (tüm veri bilimi iş akışı gibi) birden fazla alt göreve (veri temizleme, özellik mühendisliği, model eğitimi, model değerlendirmesi, vb.) bölün ve bunları adım adım yürütün.
  - Net yapılandırılmış istekler ve kurallar sağlayın (👉 Başlamak için [İstem Şablonlarımızı](https://github.com/datalayer/jupyter-mcp-server/blob/HEAD/prompt/README.md) ziyaret edin)
  - Mümkün olduğunca çok bağlam sağlayın (halihazırda yüklü paketler, mevcut veri setleri için alan açıklamaları, geçerli çalışma dizini, ayrıntılı görev gereksinimleri, vb.).
  
  ## 🤝 Katkıda Bulunma
  
  Her türlü katkıyı memnuniyetle karşılarız! İşte bazı örnekler:
  
  - 🐛 Hata düzeltmeleri
  - 📝 Mevcut özelliklerdeki iyileştirmeler
  - 🔧 Yeni özellik geliştirme
  - 📚 Belgelendirme iyileştirmeleri ve istem şablonları
  
  Geliştirmeye nasıl başlayacağınız ve katkılarınızı nasıl sunacağınız hakkında ayrıntılı talimatlar için lütfen [**Katkı Kılavuzumuza**](https://github.com/datalayer/jupyter-mcp-server/blob/HEAD/CONTRIBUTING.md) bakın.
  
  ### Katkıcılarımız
  
  [![Contributors](https://contrib.rocks/image?repo=datalayer/jupyter-mcp-server)](https://github.com/datalayer/jupyter-mcp-server/graphs/contributors)
  
  ## 📚 Kaynaklar
  
  Jupyter MCP Server hakkında blog yazıları, videolar veya diğer materyalleri mi arıyorsunuz?
  
  👉 Daha fazla bilgi için belgelerimizde [**Kaynaklar bölümünü**](https://jupyter-mcp-server.datalayer.tech/resources) ziyaret edin!
  
  [![Star History Chart](https://api.star-history.com/svg?repos=datalayer/jupyter-mcp-server&type=Date)](https://star-history.com/#datalayer/jupyter-mcp-server&type=Date)
  
  ______________________________________________________________________
  
  <div align="center">
  
  **Bu proje sizin için yararlı ise, lütfen bize bir ⭐️ verin**
  
  [Datalayer](https://github.com/datalayer) tarafından ❤️ ile yapılmıştır
  
  </div>
  
  ## Barındırılan dağıtım
  
  Barındırılan bir dağıtım [Fronteir AI](https://fronteir.ai/mcp/datalayer-jupyter-mcp-server)'da mevcuttur.
---

<!--
  ~ Copyright (c) 2024- Datalayer, Inc.
  ~
  ~ BSD 3-Clause License
-->

<a href="https://datalayer.ai"></a>

[![Become a Sponsor](https://img.shields.io/static/v1?label=Become%20a%20Sponsor&message=%E2%9D%A4&logo=GitHub&style=flat&color=1ABC9C)](https://github.com/sponsors/datalayer)

<div align="center">

<!-- omit in toc -->

# 🪐🔧 Jupyter MCP Server

**An [MCP](https://modelcontextprotocol.io) server developed for AI to connect and manage [Jupyter](https://jupyter.org) Notebooks in real-time — and scale your [Code Sandbox](https://jupyter-mcp-server.datalayer.tech/code-sandboxes) from local to the cloud (Datalayer, Kaggle, Google Colab, Modal, Daytona, E2B, CoreWeave, Cloudflare...)**

*Developed by [Datalayer](https://datalayer.ai) - Join our [Discord](https://discord.gg/YQFwvmSSuR)*

[![PyPI - Version](https://img.shields.io/pypi/v/jupyter-mcp-server?style=for-the-badge&logo=pypi&logoColor=white)](https://pypi.org/project/jupyter-mcp-server) [![Total PyPI downloads](https://img.shields.io/pepy/dt/jupyter-mcp-server?style=for-the-badge&logo=python&logoColor=white)](https://pepy.tech/project/jupyter-mcp-server) [![Docker Pulls](https://img.shields.io/docker/pulls/datalayer/jupyter-mcp-server?style=for-the-badge&logo=docker&logoColor=white&color=2496ED)](https://hub.docker.com/r/datalayer/jupyter-mcp-server) [![License](https://img.shields.io/badge/License-BSD_3--Clause-blue?style=for-the-badge&logo=open-source-initiative&logoColor=white)](https://opensource.org/licenses/BSD-3-Clause)

[![Built and maintained by Datalayer](https://img.shields.io/badge/Built%20and%20maintained%20by-Datalayer%20%C2%B7%20datalayer.ai-1ABC9C?style=for-the-badge&logo=jupyter&logoColor=white&labelColor=0E7C6B)](https://datalayer.ai)

</div>

📖 [Documentation](https://jupyter-mcp-server.datalayer.tech) &nbsp;·&nbsp; 🔧 [Tools](https://jupyter-mcp-server.datalayer.tech/mcp) &nbsp;·&nbsp; 💬 [Community](https://jupyter-mcp-server.datalayer.tech/community)

[![HOT NEWS](https://img.shields.io/badge/%F0%9F%94%A5%20HOT%20NEWS-Hosted%20MCP%20is%20live-E74C3C?style=for-the-badge&labelColor=922B21)](https://datalayer.ai)

**No process to run.** Datalayer now hosts this server for you at
**`https://mcp.datalayer.run/mcp`** — one endpoint for every agent and every notebook.
Sign in from your browser, approve what the agent may do, and your work keeps running
on the server after the agent disconnects.

→ [**Hosted Jupyter MCP Server**](https://datalayer.ai)

[![Jupyter MCP Server 2](https://images.datalayer.io/products/jupyter-mcp-server/jupyter-mcp-server-2.png)](https://datalayer.ai)

[![Claude Code plugin](https://img.shields.io/badge/%F0%9F%A4%96%20Claude%20Code-plugin%20available-8E44AD?style=for-the-badge&labelColor=5B2C6F)](https://github.com/datalayer/jupyter-mcp-server/tree/main/extensions/claude-plugin)

**One command to connect Claude Code**, with `/datalayer:notebook`, `/datalayer:run` and
`/datalayer:status` on top:

```
/plugin marketplace add datalayer/jupyter-mcp-server
/plugin install datalayer
```

→ [**Datalayer plugin for Claude Code**](https://github.com/datalayer/jupyter-mcp-server/tree/main/extensions/claude-plugin)

---

**Free and open source, BSD 3-Clause** — point it at any Jupyter you already run, local or
JupyterHub, no account needed.

Built and maintained by [**Datalayer**](https://datalayer.ai), where the same server drives
always-on Notebooks with GPU Code Sandboxes and durable execution — so your agent keeps
working on your data when your laptop does not.

[![Discover Datalayer](https://img.shields.io/badge/%E2%86%92%20Discover%20Datalayer-datalayer.ai-1ABC9C?style=for-the-badge&labelColor=0E7C6B)](https://datalayer.ai)

---

[![New: OAuth 2.1](https://img.shields.io/badge/%F0%9F%94%90%20New-OAuth%202.1%20sign--in-2E86C1?style=for-the-badge&labelColor=1B4F72)](https://jupyter-mcp-server.datalayer.tech/security/oauth)

**No token to copy and paste.** An agent that meets this server unauthenticated is told
where to authenticate, opens your browser, and you sign in to Datalayer as yourself. The
agent never sees your password — it receives a token scoped to what you approved, and you
can disconnect one agent without touching the others.

What each agent may do is two separate decisions: the **scopes** you approve
(`notebooks:read`, `notebooks:write`, `code:execute`, `data:read`) say what kind of
operation it may perform, and your own Datalayer permissions still say which notebooks it
may touch. An agent can never reach a notebook you cannot.

Personal access tokens keep working, and remain the simpler path for a CLI or a script.
→ [**OAuth and identity**](https://jupyter-mcp-server.datalayer.tech/security/oauth)

[![Loro by default in v2.3.0](https://img.shields.io/badge/%F0%9F%94%80%20Loro%20by%20default%20in-v2.3.0-8E44AD?style=for-the-badge&labelColor=5B2C6F)](https://jupyter-mcp-server.datalayer.tech/releases)

**Jupyter Collaboration Is Broken. We Reproduced It. We Fixed It.** Duplicated cells and
lost edits, reported for years, are reproduced by a public test with as few as two
clients; on Loro the same tests end on the right notebook. The figures and the reasons
are in [the blog post](https://datalayer.ai/blog/2026/12/27/jupyter-notebooks-sync-on-loro).

**Since 2.3.0 notebooks are opened in [Loro](https://loro.dev) rooms.** The server joins
the room of a notebook once and stays in it: a tool call reads the notebook from memory
and sends what it writes as one update, instead of connecting for every call.

- **Your Jupyter Server needs `jupyter-server-nbmodel` 0.3.0 or later**, which hosts the
  rooms. `jupyter-collaboration` is no longer needed.
- **The toolset keeps its name, `notebooks`, and opens shared notebooks in Loro.** A
  client that asked for `notebooks` changes nothing. `notebooks-yjs` is the same tools
  on Yjs: a server offers one of the two, the one it is set to.
- **To stay on Yjs**, install the extra and pick `notebooks-yjs`:
  `pip install "jupyter-mcp-server[yjs]"`, then `--notebook-toolset notebooks-yjs`
  (or `JUPYTER_MCP_NOTEBOOK_TOOLSET=notebooks-yjs`). The Jupyter Server must run Yjs too
  (`jupyter-server-nbmodel`'s `--Extension.collaboration_backend=yjs` with
  `jupyter-collaboration`).
- **One backend holds a notebook at a time.** A notebook somebody has open on the other
  backend refuses the server with close code `4009` ("open elsewhere"); the tool call
  fails saying so. Close the notebook there, or run both sides on the same backend.

→ [**Release notes**](https://jupyter-mcp-server.datalayer.tech/releases) ·
[**Notebook toolset**](https://jupyter-mcp-server.datalayer.tech/operations/configuration#notebook-toolset)

---

[![1.x is deprecated](https://img.shields.io/badge/%E2%9A%A0%EF%B8%8F%20Deprecated-jupyter--mcp--server%201.x-C0392B?style=for-the-badge&labelColor=7B241C)](https://jupyter-mcp-server.datalayer.tech/releases)

**`jupyter-mcp-server` 1.x is deprecated and no longer supported.** It receives no
fixes, security fixes included: the advisories published for this project are fixed in
2.x only. Upgrade to the latest 2.x release:

```bash
pip install -U "jupyter-mcp-server>=2"
```

→ [**Release notes**](https://jupyter-mcp-server.datalayer.tech/releases)

---

[![Built on MCP 2 in v2.0.0](https://img.shields.io/badge/%F0%9F%9A%80%20Built%20on%20MCP%202%20in-v2.0.0-1ABC9C?style=for-the-badge&labelColor=0B6E4F)](https://github.com/datalayer/jupyter-mcp-server/releases#release-v2.0.0)

**Jupyter MCP Server 2 runs on the [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) 2**
(`mcp>=2,<3`), the SDK's first major release. Nothing changes in how you start or
configure the server, in the tools, or for the MCP clients connecting to it — the protocol
is negotiated with each client as before. What changes is the Python environment:

| Your `jupyter-mcp-server` | `mcp` SDK |
| ------------------------- | --------- |
| **>= 2.0.0**              | `mcp >= 2` |
| **< 2.0.0**               | `mcp < 2`  |

Both are pinned in the package, so `pip` sorts it out; an environment holding another
package that still pins `mcp<2` has to stay on `jupyter-mcp-server<2` until that package
moves. Writing an extension or a custom token verifier against the SDK? See the
[release notes](https://jupyter-mcp-server.datalayer.tech/releases) for the renamed
imports.

---

[![Renamed in v1.3.2](https://img.shields.io/badge/%F0%9F%94%84%20Renamed%20in-v1.3.2-D35400?style=for-the-badge&labelColor=7E3F14)](https://github.com/datalayer/jupyter-mcp-server/releases#release-v1.3.2)

**`--provider` is now `--document-provider`** (env var `PROVIDER` → `DOCUMENT_PROVIDER`).

It only ever chose where the notebook **documents** live — `jupyter` for the collaboration
API of a Jupyter Server, `datalayer` for the Datalayer spacer — while the old name and its
help text suggested it also chose where code runs. Execution is picked separately, with
`--sandbox-variant` (`jupyter-server`, `datalayer`, `daytona`, `e2b`, `coreweave`,
`cloudflare`, `kaggle`, `google-colab`, `monty`, `modal`).

Nothing breaks in v1.3.2: `--provider` is still accepted as an alias, `PROVIDER` is still
read, and a `/connect` payload carrying `"provider"` is still understood. Move to the new
names when convenient — the old ones are deprecated, not removed.

---

<div align="center">

![Jupyter MCP Server Demo](https://images.datalayer.io/products/jupyter-mcp-server/mcp-demo-multimodal.gif)

</div>

## 📖 Table of Contents

- [Key Features](#-key-features)
- [MCP Overview](#-mcp-overview)
- [Getting Started](#-getting-started)
- [Sandbox Variants](#-sandbox-variants)
- [Best Practices](#-best-practices)
- [What Counts as a CVE](#-what-counts-as-a-cve)
- [Contributing](#-contributing)
- [Resources](#-resources)

## 🚀 Key Features

- ⚡ **Real-time control:** Instantly view notebook changes as they happen.
- 🔁 **Smart execution:** Automatically adjusts when a cell run fails thanks to cell output feedback.
- 🧠 **Context-aware:** Understands the entire notebook context for more relevant interactions.
- 📊 **Multimodal support:** Support different output types, including images, plots, and text.
- 📚 **Multi-notebook support:** Seamlessly switch between multiple notebooks.
- 🎨 **JupyterLab integration:** Enhanced UI integration like automatic notebook opening.
- 🤝 **MCP-compatible:** Works with any MCP client, such as Claude Desktop, Cursor, Windsurf, and more.
- 🔍 **Observability:** Built-in hook system with OpenTelemetry integration for tracing tool calls and kernel executions.

Compatible with any Jupyter deployment (local, JupyterHub, ...) and with
[**Datalayer**](https://datalayer.ai) hosted Notebooks, where the Code Sandboxes
come with GPUs and the execution survives a disconnect.

## 🔧 MCP Overview

### 🔧 Tools Overview

Every tool, with its parameters, schema and return value, is generated from a live
snapshot of the running server and published at
[**jupyter-mcp-server.datalayer.tech/mcp**](https://jupyter-mcp-server.datalayer.tech/mcp) — so it is never out of step with the
code, which a table copied into this file would be.

They fall into four groups:

- **Server and code sandbox** — browse the Jupyter file system, list kernels, connect to
  a server at runtime, and launch, select and terminate code sandboxes.
- **Notebooks** — open, create and switch between notebooks, list them, read one, restart
  its kernel, release it.
- **Cells** — read, insert, delete, move, reorder and edit cells, surgically or wholesale,
  and clear their outputs.
- **Execution** — run a cell or arbitrary code on the active backend, with multimodal
  output and streaming where the sandbox supports it.

Sandbox tools need the optional `jupyter_mcp_sandboxes` extension; see
[Sandbox Variants](#-sandbox-variants).

#### JupyterLab Integration

*Available only when JupyterLab mode is enabled. It is enabled by default.*

In JupyterLab mode the server also exposes JupyterLab commands as MCP tools through
[jupyter-mcp-tools](https://github.com/datalayer/jupyter-mcp-tools) —
`notebook_run-all-cells` and `notebook_get-selected-cell` by default, with more
selectable through `allowed_jupyter_mcp_tools`. The full list and how to configure it are
in the [Additional Tools documentation](https://jupyter-mcp-server.datalayer.tech/operations/tools-jupyterlab).

### 📝 Prompt Overview

The server implements the MCP
[prompts feature](https://modelcontextprotocol.io/specification/2025-06-18/server/prompts).
`jupyter-cite` cites specific cells from a notebook, the way `@` does in a coding IDE or
CLI. Input parameters and returned content are in the
[Prompts documentation](https://jupyter-mcp-server.datalayer.tech/operations/prompts).

## 🏁 Getting Started

For comprehensive setup instructions—including `Streamable HTTP` transport, running as a Jupyter Server extension and advanced configuration—check out [our documentation](https://jupyter-mcp-server.datalayer.tech). Or, get started quickly with `JupyterLab` and `STDIO` transport here below.

### 1. Set Up Your Environment

```bash
pip install jupyterlab "jupyter-server-nbmodel>=0.3.0" jupyter-mcp-tools ipykernel
```

---

![Tip](https://img.shields.io/badge/%F0%9F%92%A1-Tip-1ABC9C?style=for-the-badge&labelColor=0E7C6B)

To confirm your environment is correctly configured:

1. Open a notebook in JupyterLab
1. Type some content in any cell (code or markdown)
1. Observe the tab indicator: you should see an "×" appear next to the notebook name, indicating unsaved changes
1. Wait a few seconds—the "×" should automatically change to a "●" without manually saving

This automatic saving behavior confirms that the real-time collaboration features are working properly, which is essential for MCP server integration.

---

### 2. Start JupyterLab

```bash
# Start JupyterLab on port 8888, allowing access from any IP and setting a token
jupyter lab --port 8888 --IdentityProvider.token MY_TOKEN --ip 0.0.0.0
```

---

![Note](https://img.shields.io/badge/%E2%84%B9%EF%B8%8F-Note-3498DB?style=for-the-badge&labelColor=1B5E8A)

If you are running notebooks through JupyterHub instead of JupyterLab as above, refer to our [JupyterHub setup guide](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/jupyterhub).

---

### 3. Configure Your Preferred MCP Client

Next, configure your MCP client to connect to the server. We offer two primary methods—choose the one that best fits your needs:

- **📦 Using `uvx` (Recommended for Quick Start):** A lightweight and fast method using `uv`. Ideal for local development and first-time users.
- **🐳 Using `Docker` (Recommended for Production):** A containerized approach that ensures a consistent and isolated environment, perfect for production or complex setups.

<details>
<summary><b>📦 Using uvx (Quick Start)</b></summary>

First, install `uv`:

```bash
pip install uv
uv --version
# should be 0.6.14 or higher
```

See more details on [uv installation](https://docs.astral.sh/uv/getting-started/installation/).

Then, configure your client:

```json
{
  "mcpServers": {
    "jupyter": {
      "command": "uvx",
      "args": ["jupyter-mcp-server@latest"],
      "env": {
        "JUPYTER_URL": "http://localhost:8888",
        "JUPYTER_TOKEN": "MY_TOKEN",
        "ALLOW_IMG_OUTPUT": "true"
      }
    }
  }
}
```

</details>

<details>
<summary><b>🐳 Using Docker (Production)</b></summary>

**On macOS and Windows:**

```json
{
  "mcpServers": {
    "jupyter": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "JUPYTER_URL",
        "-e", "JUPYTER_TOKEN",
        "-e", "ALLOW_IMG_OUTPUT",
        "datalayer/jupyter-mcp-server:latest"
      ],
      "env": {
        "JUPYTER_URL": "http://host.docker.internal:8888",
        "JUPYTER_TOKEN": "MY_TOKEN",
        "ALLOW_IMG_OUTPUT": "true"
      }
    }
  }
}
```

**On Linux:**

```json
{
  "mcpServers": {
    "jupyter": {
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "JUPYTER_URL",
        "-e", "JUPYTER_TOKEN",
        "-e", "ALLOW_IMG_OUTPUT",
        "--network=host",
        "datalayer/jupyter-mcp-server:latest"
      ],
      "env": {
        "JUPYTER_URL": "http://localhost:8888",
        "JUPYTER_TOKEN": "MY_TOKEN",
        "ALLOW_IMG_OUTPUT": "true"
      }
    }
  }
}
```

</details>

---

![Tip](https://img.shields.io/badge/%F0%9F%92%A1-Tip-1ABC9C?style=for-the-badge&labelColor=0E7C6B)

1. **Port Configuration**: Ensure the `port` in your Jupyter URLs matches the one used in the `jupyter lab` command. For simplified config, set this in `JUPYTER_URL`.
1. **Server Separation**: Use `JUPYTER_URL` when both services are on the same server, or set individual variables for advanced deployments. The different URL variables exist because some deployments separate notebook storage (`DOCUMENT_URL`) from kernel execution (`CODE_SANDBOX_URL`).
1. **Authentication**: In most cases, document and code sandbox services use the same authentication token. Use `JUPYTER_TOKEN` for simplified config or set `DOCUMENT_TOKEN` and `CODE_SANDBOX_TOKEN` individually for different credentials.
1. **Notebook Path**: The `DOCUMENT_ID` parameter specifies the path to the notebook the MCP client default to connect. It should be relative to the directory where JupyterLab was started. If you omit `DOCUMENT_ID`, the MCP client can automatically list all available notebooks on the Jupyter server, allowing you to select one interactively via your prompts.
1. **Image Output**: Set `ALLOW_IMG_OUTPUT` to `false` if your LLM does not support mutimodel understanding.

---

For detailed instructions on configuring various MCP clients—including [Claude Desktop](https://datalayer.ai/docs/mcp-clients/claude-desktop), [VS Code](https://datalayer.ai/docs/mcp-clients/vscode), [Cursor](https://datalayer.ai/docs/mcp-clients/cursor), [Cline](https://datalayer.ai/docs/mcp-clients/cline), and [Windsurf](https://datalayer.ai/docs/mcp-clients/windsurf) — see [MCP Client Configuration](https://jupyter-mcp-server.datalayer.tech/getting_started#mcp-client-configuration).

## 🧩 Sandbox Variants

By default, code executes through the `code-sandboxes` `jupyter-server` variant against
a Jupyter Server (`SANDBOX_VARIANT=jupyter-server`). Setting `SANDBOX_VARIANT` to any
other value uses another [code-sandboxes](https://github.com/datalayer/code-sandboxes)
engine via the sandbox's plain kernel client when the selected variant exposes
one, so the same notebook tools can run code on additional backends.

The spelling is not fussy: `google_colab`, `google-colab` and `GOOGLE-COLAB` all name the
same variant. The names below are the canonical ones.

Sandbox features are provided by the optional `jupyter_mcp_sandboxes` extension.
To expose sandbox lifecycle tools (`launch_sandbox`, `list_sandboxes`,
`use_sandbox`, `terminate_sandbox`) or run any non-`jupyter-server` sandbox variant,
install it with `pip install jupyter_mcp_sandboxes`.

| Engine | `SANDBOX_VARIANT` | Extra install | Key variables | Docs |
| ------ | ----------------- | ------------- | ------------- | ---- |
| Jupyter Server (default) | `jupyter-server` | — | `JUPYTER_URL`, `JUPYTER_TOKEN` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/jupyter-server) |
| JupyterHub | `jupyter-server` | — | `CODE_SANDBOX_URL`, `CODE_SANDBOX_TOKEN` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/jupyterhub) |
| Datalayer | `datalayer` | `jupyter-mcp-server[datalayer]` | `CODE_SANDBOX_URL`, `CODE_SANDBOX_TOKEN`, `SANDBOX_ENVIRONMENT` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/datalayer) |
| Kaggle | `kaggle` | `jupyter-mcp-server[kaggle]` | Kaggle credentials, or `CODE_SANDBOX_URL` for interactive mode | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/kaggle) |
| Google Colab | `google-colab` | `jupyter-mcp-server` | `CODE_SANDBOX_URL`, `CODE_SANDBOX_ID`, `CODE_SANDBOX_PROXY_TOKEN` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/google-colab) |
| Monty | `monty` | `jupyter-mcp-server[monty]` | — | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/monty) |
| Modal | `modal` | `jupyter-mcp-server[modal]` | Modal credentials | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/modal) |
| Daytona | `daytona` | `jupyter-mcp-server[daytona]` | `DAYTONA_API_KEY`, or `DAYTONA_JWT_TOKEN` + `DAYTONA_ORGANIZATION_ID` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/daytona) |
| E2B | `e2b` | `jupyter-mcp-server[e2b]` | `E2B_API_KEY` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/e2b) |
| CoreWeave | `coreweave` | `jupyter-mcp-server[coreweave]` | `CWSANDBOX_API_KEY` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/coreweave) |
| Cloudflare | `cloudflare` | `jupyter-mcp-server[cloudflare]` | `CLOUDFLARE_SANDBOX_API_URL`, `CLOUDFLARE_SANDBOX_API_KEY` | [Setup](https://jupyter-mcp-server.datalayer.tech/code-sandboxes/cloudflare) |

Each engine has its own page with the credentials it needs, the accelerator options it
accepts and a worked client configuration — start from
[**jupyter-mcp-server.datalayer.tech/code-sandboxes**](https://jupyter-mcp-server.datalayer.tech/code-sandboxes).

## 🧪 Testing

Run the test suite:

```bash
pytest tests/
```

Required environment variables for tests:

- None for the default local suite.

Optional environment variables:

- `TEST_MCP_SERVER`: `true`/`false` toggle for standalone MCP server mode tests (default `true`).
- `TEST_JUPYTER_SERVER`: `true`/`false` toggle for Jupyter extension mode tests (default `true`).
- `DATALAYER_API_KEY`: required only for Datalayer cloud smoke/integration tests.
- `DATALAYER_RUN_URL`: optional custom Datalayer code sandbox URL for datalayer engine tests.
- `SANDBOX_ENVIRONMENT`: optional cloud environment override (for example `ai-agents-env`).

## ✅ Best Practices

- Interact with LLMs that supports multimodal input (like Gemini 2.5 Pro) to fully utilize advanced multimodal understanding capabilities.
- Use a MCP client that supports returning image data and can parse it (like Cursor, Gemini CLI, etc.), as some clients may not support this feature.
- Break down complex task (like the whole data science workflow) into multiple sub-tasks (like data cleaning, feature engineering, model training, model evaluation, etc.) and execute them step-by-step.
- Provide clearly structured prompts and rules (👉 Visit our [Prompt Templates](https://github.com/datalayer/jupyter-mcp-server/blob/HEAD/extensions/prompt-templates/README.md) to get started)
- Provide as much context as possible (like already installed packages, field explanations for existing datasets, current working directory, detailed task requirements, etc.).

## 🔐 What Counts as a CVE

Security reports are welcome, and every one of them is read, reproduced and answered by a maintainer. That takes hours per report, so this section says what we expect before a report is opened or a CVE is requested.

**Report privately.** Open a [private security advisory](https://github.com/datalayer/jupyter-mcp-server/security/advisories/new) or write to **security@datalayer.io**. Do not open a public issue or pull request for a vulnerability.

**What we consider a vulnerability**

- It crosses a security boundary the project claims to hold: authentication or OAuth bypass, access to another user's notebooks, kernels or tokens, a secret disclosed, a request that escapes the configured server or sandbox.
- It works on a supported release, installed and configured as the documentation describes.
- The attacker needs no more access than the scenario gives them.

**What is not a vulnerability**

- Running code in a Jupyter kernel. This server exists so that an MCP client can execute code in a kernel: an authorized client doing so is the documented behaviour, not remote code execution.
- A setup the documentation warns against: authentication turned off where it is required, a token or password shared with untrusted parties, a server exposed to the internet without authentication. A documented setup that uses no token, such as password authentication or the STDIO transport, stays in scope.
- Prompt injection that only makes a model call tools its user already authorized it to call.
- A finding in a dependency with no demonstrated way to reach it through this project. Report it to that dependency.
- Missing hardening, best-practice advice or scanner output with no demonstrated impact. These are welcome as regular issues.

**What a report must contain**

1. The affected version, how it was installed, and the configuration used.
1. Step-by-step reproduction on a clean install, with the exact commands or a script.
1. Evidence that it ran: the output, logs or a recording of your own test. A description of what the code "could" do is not evidence.
1. The impact: who the attacker is, what they need, what they gain.
1. Optionally, a proposed fix, sent privately in the advisory.

**A human stands behind every report**

- Tools and AI agents may help you find and write up a flaw. A person must have reproduced it, checked each claim, and be available to answer our questions.
- Reports and pull requests opened by automated agents alone, without a human review and a real test, are closed.
- One flaw per report. The same root cause sent several times, or in several forms, counts as one.

**What you can expect from us**

- An acknowledgement, then an answer that says whether we reproduced it, also when the answer is no.
- For a confirmed vulnerability: a fix prepared in private, a release, a published advisory with a CVE requested through GitHub, and credit to the reporter.
- A report that does not reproduce, or that describes documented behaviour, is closed with the reason. A CVE is requested only once a vulnerability is confirmed.

## 🤝 Contributing

We welcome contributions of all kinds! Here are some examples:

- 🐛 Bug fixes
- 📝 Improvements to existing features
- 🔧 New feature development
- 📚 Documentation improvements and prompt templates

For detailed instructions on how to get started with development and submit your contributions, please see our [**Contributing Guide**](https://github.com/datalayer/jupyter-mcp-server/blob/HEAD/CONTRIBUTING.md).

### Our Contributors

[![Contributors](https://contrib.rocks/image?repo=datalayer/jupyter-mcp-server)](https://github.com/datalayer/jupyter-mcp-server/graphs/contributors)

## 📚 Resources

Looking for blog posts, videos, or other materials about Jupyter MCP Server?

👉 Visit the [**Resources section**](https://jupyter-mcp-server.datalayer.tech/resources) in our documentation for more!

---

<div align="center">

**If this project is helpful to you, please give us a ⭐️**

Made with ❤️ by [Datalayer](https://datalayer.ai)



</div>
