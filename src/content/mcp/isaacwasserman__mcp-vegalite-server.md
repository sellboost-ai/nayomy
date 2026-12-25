---
name: "isaacwasserman/mcp-vegalite-server"
description: "Generate visualizations from fetched data using the VegaLite format and renderer."
description_tr: "Getirilen verilerden VegaLite formatı ve renderer'ı kullanarak görselleştirmeler oluşturun."
category: "Other Tools and Integrations"
repo: "isaacwasserman/mcp-vegalite-server"
stars: 101
url: "https://github.com/isaacwasserman/mcp-vegalite-server"
body_length: 1727
language: "Python"
body_tr: |-
  [![MseeP.ai Security Assessment Badge](https://mseep.net/pr/isaacwasserman-mcp-vegalite-server-badge.png)](https://mseep.ai/app/isaacwasserman-mcp-vegalite-server)
  
  # Veri Görselleştirme MCP Sunucusu
  [![smithery badge](https://smithery.ai/badge/mcp-server-vegalite)](https://smithery.ai/server/mcp-server-vegalite)
  
  ## Genel Bakış
  Vega-Lite sözdizimini kullanarak veri görselleştirmek için LLM'ye bir arayüz sağlayan Model Context Protocol (MCP) sunucusu uygulaması.
  
  ## Bileşenler
  
  ### Tools
  Sunucu iki temel aracı sunmaktadır:
  
  - `save_data`
     - Bir veri agregasyonu tablosunu sunucuya kaydedin ve daha sonra görselleştirmek için kullanın
     - Giriş:
       - `name` (string): Kaydedilecek veri tablosunun adı
       - `data` (array): Veri tablosunu temsil eden nesneler dizisi
     - Döndürülen değer: başarı mesajı
  - `visualize_data`
     - Vega-Lite sözdizimini kullanarak bir veri tablosunu görselleştirin
     - Giriş:
       - `data_name` (string): Görselleştirilecek veri tablosunun adı
       - `vegalite_specification` (string): Vega-Lite spesifikasyonunu temsil eden JSON string
     - Döndürülen değer: `--output_type` değeri `text` olarak ayarlanmışsa, veriler içeren tam Vega-Lite spesifikasyonunu içeren ek bir `artifact` anahtarı ile birlikte başarı mesajı döndürür. `--output_type` değeri `png` olarak ayarlanmışsa, MPC `ImageContent` konteynerini kullanarak görselleştirmenin base64 kodlanmış PNG görüntüsünü döndürür.
  
  ## Claude Desktop ile Kullanım
  
  ```python
  # Sunucuyu claude_desktop_config.json dosyanıza ekleyin
  {
    "mcpServers": {
      "datavis": {
          "command": "uv",
          "args": [
              "--directory",
              "/absolute/path/to/mcp-datavis-server",
              "run",
              "mcp_server_datavis",
              "--output_type",
              "png" # veya "text"
          ]
      }
    }
  }
  ```
---

[![MseeP.ai Security Assessment Badge](https://mseep.net/pr/isaacwasserman-mcp-vegalite-server-badge.png)](https://mseep.ai/app/isaacwasserman-mcp-vegalite-server)

# Data Visualization MCP Server
[![smithery badge](https://smithery.ai/badge/mcp-server-vegalite)](https://smithery.ai/server/mcp-server-vegalite)

## Overview
A Model Context Protocol (MCP) server implementation that provides the LLM an interface for visualizing data using Vega-Lite syntax.

## Components

### Tools
The server offers two core tools:

- `save_data`
   - Save a table of data agregations to the server for later visualization
   - Input:
     - `name` (string): Name of the data table to be saved
     - `data` (array): Array of objects representing the data table
   - Returns: success message
- `visualize_data`
   - Visualize a table of data using Vega-Lite syntax
   - Input:
     - `data_name` (string): Name of the data table to be visualized
     - `vegalite_specification` (string): JSON string representing the Vega-Lite specification
   - Returns: If the `--output_type` is set to `text`, returns a success message with an additional `artifact` key containing the complete Vega-Lite specification with data. If the `--output_type` is set to `png`, returns a base64 encoded PNG image of the visualization using the MPC `ImageContent` container.

## Usage with Claude Desktop

```python
# Add the server to your claude_desktop_config.json
{
  "mcpServers": {
    "datavis": {
        "command": "uv",
        "args": [
            "--directory",
            "/absolute/path/to/mcp-datavis-server",
            "run",
            "mcp_server_datavis",
            "--output_type",
            "png" # or "text"
        ]
    }
  }
}
```
