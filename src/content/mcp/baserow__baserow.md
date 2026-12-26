---
name: "baserow"
description: "Baserow database integration with table search, list, and row create, read, update, and delete capabilities."
description_tr: "Baserow veritabanı entegrasyonu ile tablo arama, listeleme ve satır oluşturma, okuma, güncelleme ve silme işlemlerini gerçekleştirebilirsiniz."
category: "Databases"
repo: "baserow/baserow"
stars: 6603
url: "https://github.com/baserow/baserow"
body_length: 5407
license: "NOASSERTION"
language: "Python"
homepage: "https://baserow.io"
body_tr: |-
  ## Baserow: veritabanları, otomasyonlar, uygulamalar ve AI ajanları oluşturun — kod yazmadan
  
  Baserow, veritabanları, uygulamalar, otomasyonlar ve AI ajanları oluşturmak için güvenli,
  açık kaynaklı bir platformdur — tamamen kodsuz. 150.000'den fazla kullanıcı tarafından
  güvenilen Baserow, GDPR, HIPAA ve SOC 2 Type II uyumluluğu ile kurumsal düzey güvenlik
  sağlar ve bulut ile self-hosted dağıtımlar sunarak veri kontrolü sağlar. Doğal dil
  kullanarak veritabanları ve workflow'lar oluşturmanıza olanak tanıyan yerleşik AI
  Asistanı ile Baserow, takımları verileri yapılandırmaya, süreçleri otomatikleştirmeye,
  dahili araçlar oluşturmaya ve özel panolar oluşturmaya güçlendirir. Tam olarak
  genişletilebilir ve API-first yapısıyla Baserow, mevcut araçlarınızla sorunsuzca
  entegre olur ve herhangi bir ölçekte performans gösterir.
  
  * Kullanım kolaylığı ve güçlü veri organizasyonunu birleştiren bir e-tablo veritabanı
    hybrid'i.
  * Uygulamalar ve portallar oluşturun ve bunları kendi alan adınızda yayınlayın.
  * Otomasyonlar ile tekrarlayan workflow'ları otomatikleştirin.
  * Panolar ile verilerinizi görselleştirin.
  * Kuma, tam çözümler oluşturan güçlü AI asistanı.
  * GDPR, HIPAA ve SOC 2 Type II uyumlu.
  * Depolama kısıtlaması olmayan kolay self-hosted kurulum veya hemen başlamak için
    https://baserow.io adresine kaydolun.
  * Airtable'ın En İyi Alternatifi.
  * Ticari ve özel kullanıma izin veren [MIT Lisansı](https://choosealicense.com/licenses/mit/)
    altında tüm premium olmayan ve kurumsal olmayan özelliklerle açık çekirdek yapı.
  * Headless ve API first.
  * [Django](https://www.djangoproject.com/), [Vue.js](https://vuejs.org/) ve
    [PostgreSQL](https://www.postgresql.org/) gibi popüler framework'ler ve araçları
    kullanır.
  
  [![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://www.heroku.com/deploy/?template=https://github.com/baserow/baserow/tree/master)
  
  ```bash
  docker run -v baserow_data:/baserow/data -p 80:80 -p 443:443 baserow/baserow:2.2.2
  ```
  
  ![Baserow database screenshot](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot.png "Baserow database screenshot")
  
  ![Baserow form screenshot](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_kuma_form.png "Baserow form view and Kuma screenshot")
  
  ![Baserow kanban screenshot](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_kanban.png "Baserow kanban view screenshot")
  
  ![Baserow application builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_application_builder.png "Baserow application builder screenshot")
  
  ![Baserow application builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_automations.png "Baserow automations screenshot")
  
  ![Baserow application builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_dashboard.png "Baserow dashboard screenshot")
  
  ## 🚨 Depo Taşınması Bildirimi
  
  Baserow, GitLab'tan GitHub'a taşınmıştır. Tüm sorunlar başarıyla taşınmıştır, ancak
  birleştirilmiş ve kapatılmış merge istekleri (PR'ler) içe aktarılmamıştır. Eski depoyu
  ve geçmişini hala şu adreste inceleyebilirsiniz: https://gitlab.com/baserow/baserow.
  
  Lütfen tüm yeni sorunlar, tartışmalar ve katkılar için bu GitHub deposunu kullanın:
  https://github.com/baserow/baserow.
  
  ## Katılın
  
  Forumumuza https://community.baserow.io/ adresinde katılın. Katılımcı olmak hakkında
  [CONTRIBUTING.md](https://github.com/baserow/baserow/blob/HEAD/CONTRIBUTING.md) dosyasına bakın.
  
  ## Kurulum
  
  * [**Docker**](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-docker.md)
  * [**Helm**](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-helm.md)
  * [**Docker Compose** ](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-docker-compose.md)
  * [**Heroku**: Baserow'u Heroku'da kolayca kurun ve ölçekleyin.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-heroku.md)
  * [**Render**: Baserow'u Render'da kolayca kurun ve ölçekleyin.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-render.md)
  * [**Digital Ocean**: Baserow'u Digital Ocean'da kolayca kurun ve ölçekleyin.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-digital-ocean.md)
  * [**AWS**: AWS'de ölçeklenebilir şekilde kurun](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-aws.md)
  * [**Cloudron**: Baserow'u kendi Cloudron sunucunuzda kurun ve güncelleyin.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-cloudron.md)
  * [**Railway**: Railway aracılığıyla Baserow'u kurun.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-railway.md)
  * [**Elestio**: Elestio tarafından tamamen yönetilir.](https://elest.io/open-source/baserow)
  
  ## Resmi dokümantasyon
  
  Resmi dokümantasyon https://baserow.io/docs/index adresindeki web sitesinde veya
  [burada](https://github.com/baserow/baserow/blob/HEAD/docs/index.md) depo içinde bulunabilir. API dokümantasyonu
  https://api.baserow.io/api/redoc/ adresinde veya OpenAPI şemasını arıyorsanız
  https://api.baserow.io/api/schema.json adresinde bulunabilir.
  
  ## Geliştirme ortamı
  
  Baserow'a katkıda bulunmak istiyorsanız, geliştirme ortamını şu şekilde kurabilirsiniz:
  
  ```bash
  git clone https://github.com/baserow/baserow.git
  cd baserow
  
  just dc-dev build --parallel
  just dc-dev up -d
  ```
  
  Baserow geliştirme ortamı şimdi çalışıyor.
  Sıcak kod yeniden yükleme ve diğer geliştirici özellikleri etkinleştirilen geliştirme
  modunda çalışan bir sürümü görmek için tarayıcınızda
  [http://localhost:3000](http://localhost:3000) adresini ziyaret edin.
  
  Geliştirme ortamı hakkında daha ayrıntılı talimatlar ve daha fazla bilgi
  [https://baserow.io/docs/development/development-environment](https://github.com/baserow/baserow/blob/HEAD/docs/development/development-environment.md)
  adresinde bulunabilir.
  
  ## Neden Baserow?
  
  Airtable gibi tescilli araçların aksine, Baserow size **tam veri sahipliği**,
  **sonsuz ölçeklenebilirlik** ve **satıcı bağımlılığı olmama** — hepsi e-tablo
  arayüzünün basitliğini koruyarak sağlar.
  
  ## Meta
  
  Baserow B.V. tarafından oluşturuldu - bram@baserow.io.
  
  MIT lisansı altında dağıtılır. Daha fazla bilgi için `LICENSE` dosyasına bakın.
  
  Sürüm: 2.2.2
  
  Resmi depo https://github.com/baserow/baserow adresinde bulunabilir.
  
  Değişiklik günlüğü [burada](https://github.com/baserow/baserow/blob/HEAD/changelog.md) bulunabilir.
  
  GitHub Sponsor olun [burada](https://github.com/sponsors/bram2w).
---

## Baserow: the open-source no-code platform for your data, AI agents, and apps

Baserow is an open-source no-code platform where your team and AI agents work on the
same data. Organize your data in a shared database, then build AI agents,
automations, applications, and dashboards on top of it, all without writing code. Use
Baserow Cloud or self-host it on your own infrastructure to keep full control of your
data. Baserow is trusted by over 200,000 users and is GDPR, HIPAA, and SOC 2 Type II
compliant.

Baserow has five builders that work together:

* **Databases**: a spreadsheet-like database that combines ease of use with powerful
  data organization.
* **AI agents**: give agents tasks to carry out on your data, alongside your team.
* **Automations**: replace repetitive manual work with automated workflows.
* **Applications**: build apps and portals, and publish them on your own domain.
* **Dashboards**: visualize your data with charts and summaries.

Why teams choose Baserow:

* Easily self-hosted with no storage restrictions or sign-up on https://baserow.io to
  get started immediately.
* Kuma, the built-in AI assistant, builds complete solutions from a single prompt.
* Powerful MCP server that connects easily via OAuth. Everything Kuma can do, and most
  other actions, are available as MCP tools, with plugins for Claude, ChatGPT, and more.
* GDPR, HIPAA, and SOC 2 Type II compliant.
* An open-source alternative to Airtable.
* Open-core with all non-premium and non-enterprise features under
  the [MIT License](https://choosealicense.com/licenses/mit/) allowing commercial and
  private use.
* Headless and API first.
* Uses popular frameworks and tools like [Django](https://www.djangoproject.com/),
  [Vue.js](https://vuejs.org/) and [PostgreSQL](https://www.postgresql.org/).

[![Deploy to Heroku](https://www.herokucdn.com/deploy/button.svg)](https://www.heroku.com/deploy/?template=https://github.com/baserow/baserow/tree/master)

```bash
docker run -v baserow_data:/baserow/data -p 80:80 -p 443:443 baserow/baserow:3.0.2
```

![Baserow database builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot.png "Baserow database builder screenshot")

![Baserow Kuma AI assistant](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_kuma.png "Baserow Kuma AI assistant screenshot")

![Baserow agent builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_agent_builder.png "Baserow agent builder screenshot")

![Baserow automation builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_automation_builder.png "Baserow automation builder screenshot")

![Baserow application builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_application_builder.png "Baserow application builder screenshot")

![Baserow dashboard builder](https://raw.githubusercontent.com/baserow/baserow/HEAD/docs/assets/screenshot_dashboard_builder.png "Baserow dashboard builder screenshot")

## Get Involved

Join our forum at https://community.baserow.io/. See
[CONTRIBUTING.md](https://github.com/baserow/baserow/blob/HEAD/CONTRIBUTING.md) for how to get involved.

## Installation

* [**Docker**](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-docker.md)
* [**Helm**](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-helm.md)
* [**Docker Compose** ](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-with-docker-compose.md)
* [**Heroku**: Easily install and scale up Baserow on Heroku.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-heroku.md)
* [**Render**: Easily install and scale up Baserow on Render.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-render.md)
* [**Digital Ocean**: Easily install and scale up Baserow on Digital Ocean.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-digital-ocean.md)
* [**AWS**: Install in a scalable way on AWS](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-aws.md)
* [**Cloudron**: Install and update Baserow on your own Cloudron server.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-cloudron.md)
* [**Railway**: Install Baserow via Railway.](https://github.com/baserow/baserow/blob/HEAD/docs/installation/install-on-railway.md)
* [**Elestio**: Fully managed by Elestio.](https://elest.io/open-source/baserow)

## Official documentation

The official documentation can be found on the website at https://baserow.io/docs/index
or [here](https://github.com/baserow/baserow/blob/HEAD/docs/index.md) inside the repository. The API docs can be found here at
https://api.baserow.io/api/redoc/ or if you are looking for the OpenAPI schema here
https://api.baserow.io/api/schema.json.

## Development environment

If you want to contribute to Baserow you can setup a development environment like so:

```bash
git clone https://github.com/baserow/baserow.git
cd baserow

just dc-dev build --parallel
just dc-dev up -d
```

The Baserow development environment is now running.
Visit [http://localhost:3000](http://localhost:3000) in your browser to see a working
version in development mode with hot code reloading and other dev features enabled.

More detailed instructions and more information about the development environment can be
found at [https://baserow.io/docs/development/development-environment](https://github.com/baserow/baserow/blob/HEAD/docs/development/development-environment.md).

## Why Baserow?

Baserow is open source and can be self-hosted. That gives you **full data ownership**,
**no vendor lock-in**, and **room to scale**, which closed tools like Airtable can't
offer. Start with your data in a simple spreadsheet-like interface, and build your
AI agents, automations, apps, and dashboards from there.

## Meta

Created by Baserow B.V. - bram@baserow.io.

Distributes under the MIT license. See `LICENSE` for more information.

Version: 3.0.2

The official repository can be found at https://github.com/baserow/baserow.

The changelog can be found [here](https://github.com/baserow/baserow/blob/HEAD/changelog.md).

Become a GitHub Sponsor [here](https://github.com/sponsors/bram2w).
