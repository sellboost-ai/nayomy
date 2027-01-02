---
name: "dbhub"
description: "Zero-dependency, token-efficient universal database MCP server for PostgreSQL, MySQL, SQL Server, MariaDB, and SQLite — one connection string, stdio and HTTP transports."
category: "Databases"
repo: "bytebase/dbhub"
stars: 4234
url: "https://github.com/bytebase/dbhub"
body_length: 9122
license: "MIT"
language: "TypeScript"
homepage: "https://dbhub.ai"
---

<p align="center">
<a href="https://code.claude.com/docs/en/mcp#example-query-your-postgresql-database"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/featured-by-claude-code-dark.svg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/featured-by-claude-code-light.svg" /></picture></a>
</p>

<p align="center">
<a href="https://dbhub.ai/" target="_blank">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/connectivity-dark.svg">
  
</picture>
</a>
</p>

DBHub is a minimal MCP server that connects agents and applications to multiple databases through one endpoint. By default, clients get two tools to explore schemas and run SQL.

Built by the team behind [Bytebase](https://www.bytebase.com/?utm_source=dbhub&utm_medium=referral&utm_campaign=readme).

- See [Supported Databases](https://dbhub.ai/docs/supported-databases) for connectors, tested versions, and example connection strings.
- Configure multiple sources, SSH tunnels, TLS, and query limits in [`dbhub.toml`](https://dbhub.ai/docs/config/toml).

<p align="center">
 
</p>

## DBHub vs. MCP Toolbox

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/comparison-tokens-dark.svg">
  
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/comparison-downloads-dark.svg">
  
</picture>
</p>

## Use Cases

- Explore schemas and debug queries from your editor.
- Expose a parameterized report as a [custom tool](https://dbhub.ai/docs/tools/custom-tools) without granting arbitrary SQL access.
- Troubleshoot production issues with read-only queries, row limits, and timeouts.
- Share one HTTP server with your team. Each person, AI agent, and service gets its own token and [only the tools you grant it](https://dbhub.ai/docs/config/access-control).

> For read-only access, use a least-privilege database account. [Read-only mode](https://dbhub.ai/docs/config/read-only-mode) adds a guardrail and cannot replace database permissions.

## MCP Tools

- **[execute_sql](https://dbhub.ai/docs/tools/execute-sql)**: Execute SQL queries with transaction support and safety controls
- **[execute_command](https://dbhub.ai/docs/tools/execute-command)**: Run database commands on [MongoDB](https://dbhub.ai/docs/supported-databases#mongodb) and read commands on [Redis](https://dbhub.ai/docs/supported-databases#redis), in place of `execute_sql`
- **[search_objects](https://dbhub.ai/docs/tools/search-objects)**: Search and explore database schemas, tables, columns, indexes, and procedures with progressive disclosure
- **[explain_sql](https://dbhub.ai/docs/tools/explain-sql)** (opt-in): Show a query's execution plan without running it
- **[health_check](https://dbhub.ai/docs/tools/health-check)** (opt-in): Report connection pool state and buffer cache hit ratio
- **[Custom Tools](https://dbhub.ai/docs/tools/custom-tools)**: Define reusable, parameterized SQL operations in your `dbhub.toml` configuration file

## Workbench

DBHub includes a [built-in web interface](https://dbhub.ai/docs/workbench/overview) for interacting with your database tools. It provides a visual way to execute queries, run custom tools, and view request traces without requiring an MCP client.

<table>
  <tr>
    <td colspan="2">
      <strong>Workbench overview</strong><br /><br />
      <a href="https://github.com/bytebase/dbhub/blob/HEAD/docs/images/workbench/workbench.webp"></a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Execute SQL</strong><br /><br />
      <a href="https://github.com/bytebase/dbhub/blob/HEAD/docs/images/workbench/execute-sql.webp"></a>
    </td>
    <td width="50%" valign="top">
      <strong>Request traces</strong><br /><br />
      <a href="https://github.com/bytebase/dbhub/blob/HEAD/docs/images/workbench/request-trace.webp"></a>
    </td>
  </tr>
</table>

## Installation

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/employee-demo.png">
  
</picture>

```bash
npx @bytebase/dbhub@latest --transport http --port 8080 --dsn "postgres://user:password@localhost:5432/dbname?sslmode=disable"
```

For Claude Code, install the [plugin](https://dbhub.ai/docs/claude-code-plugin):

```
/plugin marketplace add bytebase/dbhub
/plugin install dbhub@dbhub
```

For Codex, install the [plugin](https://dbhub.ai/docs/codex-plugin) (reads the connection string from `DBHUB_DSN`):

```bash
codex plugin marketplace add bytebase/dbhub
codex plugin add dbhub@dbhub
```

Also available as:

- [Docker image](https://dbhub.ai/docs/installation#docker)
- [MCP Bundle](https://dbhub.ai/docs/mcpb) (one-click install, read-only)

See the [Installation Guide](https://dbhub.ai/docs/installation) for client setup and [Command-Line Options](https://dbhub.ai/docs/config/command-line) for server flags.

## Replacing `@modelcontextprotocol/server-postgres`

The reference PostgreSQL MCP server, `@modelcontextprotocol/server-postgres`, is archived and marked deprecated on npm ("Archived and unmaintained; no security guarantees"). DBHub is a maintained replacement. Swap the package and pass the connection string with `--dsn`; an existing `postgresql://` URL works unchanged.

Before:

```json
{
  "mcpServers": {
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost/mydb"]
    }
  }
}
```

After:

```json
{
  "mcpServers": {
    "dbhub": {
      "command": "npx",
      "args": ["-y", "@bytebase/dbhub@latest", "--dsn", "postgresql://localhost/mydb"]
    }
  }
}
```

The old server only ran read-only queries. With `--dsn` alone, DBHub's `execute_sql` can also write. To keep it read-only, point `--config` at a TOML file that sets `readonly = true`. The [replacement guide](https://dbhub.ai/blog/modelcontextprotocol-server-postgres-alternative) has that config and the other differences.

## Development

Use Node.js >= 22.5.0 and pnpm. Unit tests can run without Go or Docker. On the first run without Go, DBHub downloads the [MySQL and MariaDB parser](https://github.com/bytebase/dbhub/blob/HEAD/omni/README.md) built by CI, verifies its checksum and caches it. Integration tests require Docker.

```bash
# Install dependencies
pnpm install

# Run unit tests
pnpm test:unit

# Include integration tests with Docker running
pnpm test

# Run in development mode
pnpm dev

# Build and run for production
pnpm build && pnpm start --transport stdio --dsn "postgres://user:password@localhost:5432/dbname"
```

If you start development with a MySQL or MariaDB source before running tests or a build, run `pnpm build:omni` once.

See [Testing](https://github.com/bytebase/dbhub/blob/HEAD/.claude/skills/testing/SKILL.md) and [Debug](https://dbhub.ai/docs/config/debug).

See the [branding guide](https://github.com/bytebase/dbhub/blob/HEAD/BRANDING.md) for logo assets, the Zinc color theme, and the asset sync workflow.

## Contributors

<a href="https://github.com/bytebase/dbhub/graphs/contributors">
  
</a>

<p align="left">
<a href="https://glama.ai/mcp/servers/bytebase/dbhub"></a>
</p>

## Star History

<a href="https://www.star-history.com/?repos=bytebase%2Fdbhub&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=bytebase/dbhub&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=bytebase/dbhub&type=date&legend=top-left" />
   
 </picture>
</a>
