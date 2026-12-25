---
name: "Figma-Context-MCP"
description: "Provide coding agents direct access to Figma data to help them one-shot design implementation."
description_tr: "Kodlama ajanlarına Figma verilerine doğrudan erişim sağlayarak tasarım implementasyonunu tek adımda tamamlamalarını sağlar."
category: "Developer Tools"
repo: "GLips/Figma-Context-MCP"
stars: 16488
url: "https://github.com/GLips/Figma-Context-MCP"
body_length: 4358
license: "MIT"
language: "TypeScript"
homepage: "https://www.framelink.ai/"
body_tr: |-
  <a href="https://www.framelink.ai/?utm_source=github&utm_medium=referral&utm_campaign=readme" target="_blank" rel="noopener">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://www.framelink.ai/github/HeaderDark.png" />
      
    </picture>
  </a>
  
  <div align="center">
    <h1>Framelink MCP for Figma</h1>
    <h3>Kodlama aracınıza Figma verilerinize erişim izni verin.<br/>Tasarımları herhangi bir framework'te tek seferde uygulayın.</h3>
    <a href="https://npmcharts.com/compare/figma-developer-mcp?interval=30">
      
    </a>
    <a href="https://github.com/GLips/Figma-Context-MCP/blob/main/LICENSE">
      
    </a>
    <a href="https://framelink.ai/discord">
      
    </a>
    <br />
    <a href="https://twitter.com/glipsman">
      
    </a>
  </div>
  
  <br/>
  
  [Cursor](https://cursor.sh/) ve diğer yapay zeka destekli kodlama araçlarına bu [Model Context Protocol](https://modelcontextprotocol.io/introduction) sunucusu ile Figma dosyalarınıza erişim izni verin.
  
  Cursor'un Figma tasarım verilerine erişimi olduğunda, ekran görüntüsü yapıştırmak gibi alternatif yöntemlere kıyasla tasarımları **çok daha iyi** bir şekilde tek seferde doğru uygulayabilir.
  
  <h3><a href="https://www.framelink.ai/docs/quickstart?utm_source=github&utm_medium=referral&utm_campaign=readme">Hızlı başlangıç talimatlarını görün →</a></h3>
  
  ## Demo
  
  [Cursor'da Figma tasarım verilerini kullanarak bir UI oluşturma demosunu izleyin](https://youtu.be/6G9yb-LrEqg)
  
  [![Watch the video](https://img.youtube.com/vi/6G9yb-LrEqg/maxresdefault.jpg)](https://youtu.be/6G9yb-LrEqg)
  
  ## Nasıl çalışır
  
  1. IDE'nizin chat penceresini açın (örneğin Cursor'da agent modu).
  2. Bir Figma dosyası, frame veya grup bağlantısını yapıştırın.
  3. Cursor'a Figma dosyası ile bir şey yapmasını söyleyin — örneğin tasarımı uygulayın.
  4. Cursor, Figma'dan ilgili metadata'yı alacak ve kodunuzu yazmak için kullanacaktır.
  
  Bu MCP sunucusu özellikle Cursor ile kullanım için tasarlanmıştır. [Figma API](https://www.figma.com/developers/api)'den yanıt vermeden önce, cevabı basitleştirir ve çevirir, böylece modele sadece en ilgili layout ve styling bilgileri sağlanır.
  
  Modele sağlanan bağlam miktarını azaltmak, yapay zekanın daha doğru olmasına ve yanıtların daha ilgili olmasına yardımcı olur.
  
  ## Başlarken
  
  Birçok kod editörü ve diğer yapay zeka istemcileri MCP sunucularını yönetmek için bir yapılandırma dosyası kullanır.
  
  `figma-developer-mcp` sunucusu, yapılandırma dosyanıza aşağıdakini ekleyerek yapılandırılabilir.
  
  > NOT: Bu sunucuyu kullanmak için bir Figma erişim token'ı oluşturmanız gerekir. Figma API erişim token'ı oluşturmaya ilişkin talimatlar [burada](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens) bulunabilir.
  
  ### MacOS / Linux
  
  ```json
  {
    "mcpServers": {
      "Framelink MCP for Figma": {
        "command": "npx",
        "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR-KEY", "--stdio"]
      }
    }
  }
  ```
  
  ### Windows
  
  ```json
  {
    "mcpServers": {
      "Framelink MCP for Figma": {
        "command": "cmd",
        "args": ["/c", "npx", "-y", "figma-developer-mcp", "--figma-api-key=YOUR-KEY", "--stdio"]
      }
    }
  }
  ```
  
  Veya `env` alanında `FIGMA_API_KEY` ve `PORT` değerlerini ayarlayabilirsiniz.
  
  Framelink MCP for Figma'yı yapılandırma hakkında daha fazla bilgiye ihtiyacınız varsa, [Framelink belgelerine](https://www.framelink.ai/docs/quickstart?utm_source=github&utm_medium=referral&utm_campaign=readme) bakın.
  
  ## Star History
  
  <a href="https://star-history.com/#GLips/Figma-Context-MCP"></a>
  
  ## Daha Fazlasını Öğrenin
  
  Framelink MCP for Figma basit ama güçlüdür. [Framelink](https://framelink.ai?utm_source=github&utm_medium=referral&utm_campaign=readme) sitesinde daha fazlasını öğrenerek en iyi şekilde yararlanın.
---

<a href="https://www.framelink.ai/?utm_source=github&utm_medium=referral&utm_campaign=readme" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://www.framelink.ai/github/HeaderDark.png" />
    
  </picture>
</a>

<div align="center">
  <h1>Framelink MCP for Figma</h1>
  <h3>Give your coding agent access to your Figma data.<br/>Implement designs in any framework in one-shot.</h3>
  <a href="https://npmcharts.com/compare/figma-developer-mcp?interval=30">
    
  </a>
  <a href="https://github.com/GLips/Figma-Context-MCP/blob/main/LICENSE">
    
  </a>
  <a href="https://framelink.ai/discord">
    
  </a>
  <br />
  <a href="https://twitter.com/glipsman">
    
  </a>
</div>

<br/>

Give [Cursor](https://cursor.sh/) and other AI-powered coding tools access to your Figma files with this [Model Context Protocol](https://modelcontextprotocol.io/introduction) server.

When Cursor has access to Figma design data, it's **way** better at one-shotting designs accurately than alternative approaches like pasting screenshots.

<h3><a href="https://www.framelink.ai/docs/quickstart?utm_source=github&utm_medium=referral&utm_campaign=readme">See quickstart instructions →</a></h3>

## Demo

[Watch a demo of building a UI in Cursor with Figma design data](https://youtu.be/6G9yb-LrEqg)

[![Watch the video](https://img.youtube.com/vi/6G9yb-LrEqg/maxresdefault.jpg)](https://youtu.be/6G9yb-LrEqg)

## How it works

1. Open your IDE's chat (e.g. agent mode in Cursor).
2. Paste a link to a Figma file, frame, or group.
3. Ask Cursor to do something with the Figma file—e.g. implement the design.
4. Cursor will fetch the relevant metadata from Figma and use it to write your code.

This MCP server is specifically designed for use with Cursor. Before responding with context from the [Figma API](https://www.figma.com/developers/api), it simplifies and translates the response so only the most relevant layout and styling information is provided to the model.

Reducing the amount of context provided to the model helps make the AI more accurate and the responses more relevant.

## Getting Started

Many code editors and other AI clients use a configuration file to manage MCP servers.

The `figma-developer-mcp` server can be configured by adding the following to your configuration file.

> NOTE: You will need to create a Figma access token to use this server. Instructions on how to create a Figma API access token can be found [here](https://help.figma.com/hc/en-us/articles/8085703771159-Manage-personal-access-tokens).

### MacOS / Linux

```json
{
  "mcpServers": {
    "Framelink MCP for Figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--stdio"],
      "env": {
        "FIGMA_API_KEY": "YOUR-KEY"
      }
    }
  }
}
```

### Windows

```json
{
  "mcpServers": {
    "Framelink MCP for Figma": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "figma-developer-mcp", "--stdio"],
      "env": {
        "FIGMA_API_KEY": "YOUR-KEY"
      }
    }
  }
}
```

The token goes in `env` rather than `args` so it doesn't show up in process listings. The server also reads `--figma-api-key` if your client can't set environment variables.

If you need more information on how to configure the Framelink MCP for Figma, see the [Framelink docs](https://www.framelink.ai/docs/quickstart?utm_source=github&utm_medium=referral&utm_campaign=readme).

## Star History

<a href="https://star-history.com/#GLips/Figma-Context-MCP"></a>

## Learn More

The Framelink MCP for Figma is simple but powerful. Get the most out of it by learning more at the [Framelink](https://framelink.ai?utm_source=github&utm_medium=referral&utm_campaign=readme) site.
