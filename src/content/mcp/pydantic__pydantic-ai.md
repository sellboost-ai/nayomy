---
name: "pydantic-ai"
description: "Run Python code in a secure sandbox via MCP tool calls."
description_tr: "Python kodunu MCP tool çağrıları aracılığıyla güvenli bir sandbox ortamında çalıştırın."
category: "Code Execution"
repo: "pydantic/pydantic-ai"
stars: 21942
url: "https://github.com/pydantic/pydantic-ai"
body_length: 26477
license: "MIT"
language: "Python"
homepage: "https://pydantic.dev/pydantic-ai"
body_tr: |-
  <div align="center">
    <a href="https://ai.pydantic.dev/">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="https://pydantic.dev/docs/ai/img/pydantic-ai-dark.svg">
        
      </picture>
    </a>
  </div>
  <div align="center">
    <h3>GenAI Agent Framework, Pydantic tarzında</h3>
  </div>
  <div align="center">
    <a href="https://github.com/pydantic/pydantic-ai/actions/workflows/ci.yml?query=branch%3Amain"></a>
    <a href="https://coverage-badge.samuelcolvin.workers.dev/redirect/pydantic/pydantic-ai"></a>
    <a href="https://pypi.python.org/pypi/pydantic-ai"></a>
    <a href="https://github.com/pydantic/pydantic-ai"></a>
    <a href="https://github.com/pydantic/pydantic-ai/blob/main/LICENSE"></a>
    <a href="https://logfire.pydantic.dev/docs/join-slack/"></a>
  </div>
  
  ---
  
  **Dokumentasyon**: [ai.pydantic.dev](https://ai.pydantic.dev/)
  
  ---
  
  ### <em>Pydantic AI, Generative AI ile üretim kalitesinde uygulamalar ve iş akışları hızlı, güvenli ve sorunsuz bir şekilde geliştirmenize yardımcı olmak için tasarlanmış bir Python agent framework'üdür.</em>
  
  
  FastAPI, [Pydantic Validation](https://docs.pydantic.dev) temelinde ve tür ipuçları gibi modern Python özellikleri üzerine inşa edilmiş, yenilikçi ve ergonomik tasarımıyla web geliştirmeyi devrim niteliğinde değiştirdi.
  
  Ancak neredeyse her Python agent framework'ü ve LLM kütüphanesi Pydantic Validation kullanmasına rağmen, [Pydantic Logfire](https://pydantic.dev/logfire)'da LLM'leri kullanmaya başladığımızda, aynı hissi veren bir şey bulamadık.
  
  Pydantic AI'ı bir basit amaçla geliştirdik: FastAPI hissiyatını GenAI uygulama ve agent geliştirmeye getirmek.
  
  ## Neden Pydantic AI kullanmalı
  
  1. **Pydantic Ekibi tarafından geliştirildi**:
  [Pydantic Validation](https://docs.pydantic.dev/latest/), OpenAI SDK'sının, Google ADK'nın, Anthropic SDK'sının, LangChain'in, LlamaIndex'in, AutoGPT'nin, Transformers'ın, CrewAI'nın, Instructor'ın ve birçok başka projenin validasyon katmanıdır. _Türevini kullanırken neden doğrudan kaynağa gitmeyesiniz?_ :smiley:
  
  2. **Model-agnostik**:
  Neredeyse her [modeli](https://ai.pydantic.dev/models/overview) ve sağlayıcıyı destekler: OpenAI, Anthropic, Gemini, DeepSeek, Grok, Cohere, Mistral ve Perplexity; Azure AI Foundry, Amazon Bedrock, Google Cloud, Ollama, LiteLLM, Groq, OpenRouter, Together AI, Fireworks AI, Cerebras, Hugging Face, GitHub, Heroku, Vercel, Nebius, OVHcloud, Alibaba Cloud ve SambaNova. Favori modeliniz veya sağlayıcınız listede yoksa, kolayca [özel bir model](https://ai.pydantic.dev/models/overview#custom-models) uygulayabilirsiniz.
  
  3. **Kusursuz Gözlemlenebilirlik**:
  [Pydantic Logfire](https://pydantic.dev/logfire) ile sıkı entegrasyon sağlar, bu, genel amaçlı OpenTelemetry gözlemlenebilirlik platformumuzda gerçek zamanlı hata ayıklama, evals tabanlı performans izleme ve davranış, tracing ve maliyet takibi için. OTel'i destekleyen bir gözlemlenebilirlik platformunuz varsa, [bunu da kullanabilirsiniz](https://ai.pydantic.dev/logfire#alternative-observability-backends).
  
  4. **Tamamen Tür Güvenli**:
  IDE'niz veya AI coding agent'ınıza otomatik tamamlama ve [tür kontrolü](https://ai.pydantic.dev/agents#static-type-checking) için mümkün olduğunca fazla bağlam sağlamak için tasarlanmış, tüm hata sınıflarını çalışma zamanından yazma zamanına taşıyarak biraz Rust "if it compiles, it works" hissi verir.
  
  5. **Güçlü Evals**:
  Oluşturduğunuz agentic sistemlerin performansını ve doğruluğunu sistematik olarak test etme ve [değerlendirme](https://ai.pydantic.dev/evals) yapmanızı sağlar ve performansı Pydantic Logfire'da zaman içinde izleyin.
  
  6. **Tasarımı Gereği Genişletilebilir**:
  Tools, hooks, instructions ve model ayarlarını yeniden kullanılabilir birimler halinde paketleyen composable [capabilities](https://ai.pydantic.dev/capabilities) den agent'ler oluşturun. [Web arama](https://ai.pydantic.dev/capabilities#provider-adaptive-tools), [thinking](https://ai.pydantic.dev/capabilities#thinking) ve [MCP](https://ai.pydantic.dev/capabilities#provider-adaptive-tools) için yerleşik capabilities'i kullanın, [Pydantic AI Harness](https://ai.pydantic.dev/harness/overview) capability kütüphanesinden seçin, kendi oluşturun veya [üçüncü taraf capability paketlerini](https://ai.pydantic.dev/extensibility) yükleyin. Agent'leri tamamen [YAML/JSON](https://ai.pydantic.dev/agent-spec)'de tanımlayın — kod gerekmez.
  
  7. **MCP, A2A ve UI**:
  [Model Context Protocol](https://ai.pydantic.dev/mcp/overview), [Agent2Agent](https://ai.pydantic.dev/a2a) ve çeşitli [UI event stream](https://ai.pydantic.dev/ui/overview) standartlarını entegre eder, agent'ınıza harici tools ve veriye erişim sağlayarak, diğer agent'lerle birlikte çalışmasını sağlayarak ve akış tabanlı iletişimle etkileşimli uygulamalar oluşturmanızı sağlar.
  
  8. **İnsan Müdahalesi Gerektiren Tool Onayı**:
  Belirli tool çağrılarının [devam etmeden önce onay gerektirdiğini](https://ai.pydantic.dev/deferred-tools#human-in-the-loop-tool-approval) kolayca belirtir, muhtemelen tool çağrısı argümanlarına, konuşma geçmişine veya kullanıcı tercihlerine bağlı olarak.
  
  9. **Dayanıklı Yürütme**:
  Geçici API hataları ve uygulama hataları veya yeniden başlatmalar arasında ilerlemeyi koruyabilen ve uzun çalışan, asynchronous ve insan müdahalesi gerektiren iş akışlarını üretim sınıfı güvenilirlikle yapabilen [dayanıklı agent'ler](https://ai.pydantic.dev/durable_execution/overview/) oluşturmanızı sağlar.
  
  10. **Akışlı Çıktılar**:
  Yapılandırılmış çıktıyı sürekli [akışlama](https://ai.pydantic.dev/output#streamed-results) yeteneği sağlar, anında validasyon ile, üretilen veriye gerçek zamanlı erişim sağlar.
  
  11. **Graph Desteği**:
  Tür ipuçlarını kullanarak [graph'ları](https://ai.pydantic.dev/graph) tanımlamanın güçlü bir yolunu sağlar, standart kontrol akışının spagetti koduna dönüşebileceği karmaşık uygulamalar için.
  
  Gerçekçi olarak, hiçbir liste [deneyen](#next-steps) ve size nasıl hissettirdiğini gören kadar ikna edici olmayacaktır!
  
  ## Hello World Örneği
  
  İşte Pydantic AI'ın minimal bir örneği:
  
  ```python
  from pydantic_ai import Agent
  
  # Kullanılacak modeli de içeren çok basit bir agent tanımlayın, agent'i çalıştırırken modeli de ayarlayabilirsiniz.
  agent = Agent(
      'anthropic:claude-sonnet-4-6',
      # Agent'e bir keyword argümanı kullanarak statik instructions kaydedin.
      # Daha karmaşık dinamik olarak üretilen instructions için aşağıdaki örneğe bakın.
      instructions='Be concise, reply with one sentence.',
  )
  
  # Agent'i senkron olarak çalıştırın, LLM ile konuşma yapın.
  result = agent.run_sync('Where does "hello world" come from?')
  print(result.output)
  """
  The first known use of "hello, world" was in a 1974 textbook about the C programming language.
  """
  ```
  
  _(Bu örnek tamamlanmıştır, "olduğu gibi" çalıştırılabilir, [`pydantic_ai` paketini yüklediğinizi](https://ai.pydantic.dev/install) varsayarak)_
  
  Değişim çok kısa olacaktır: Pydantic AI instructions ve user prompt'u LLM'e gönderecek ve model bir metin response döndürecek.
  
  Henüz çok ilginç değil, ancak [tools](https://ai.pydantic.dev/tools), [dynamic instructions](https://ai.pydantic.dev/agents#instructions), [structured outputs](https://ai.pydantic.dev/output) veya composable [capabilities](https://ai.pydantic.dev/capabilities) ekleyerek kolayca daha güçlü agent'ler oluşturabiliriz.
  
  İşte aynı agent [thinking](https://ai.pydantic.dev/capabilities#thinking) ve [web search](https://ai.pydantic.dev/capabilities#provider-adaptive-tools) capabilities'i ile:
  
  ```python
  from pydantic_ai import Agent
  from pydantic_ai.capabilities import Thinking, WebSearch
  
  agent = Agent(
      'anthropic:claude-sonnet-4-6',
      instructions='Be concise, reply with one sentence.',
      capabilities=[Thinking(), WebSearch()],
  )
  
  result = agent.run_sync('What was the mass of the largest meteorite found this year?')
  print(result.output)
  ```
  
  ## Tools & Dependency Injection Örneği
  
  İşte bir banka için destek agent'i oluşturmak için Pydantic AI'ı kullanarak kısa bir örnek:
  
  **(Daha iyi belgelendirilmiş örnek [docs'da](https://ai.pydantic.dev/#tools-dependency-injection-example))**
  
  ```python
  from dataclasses import dataclass
  
  from pydantic import BaseModel, Field
  from pydantic_ai import Agent, RunContext
  
  from bank_database import DatabaseConn
  
  
  # SupportDependencies, çalıştırırken gereken veriler, bağlantılar ve mantığı modele iletmek için kullanılır
  # instructions ve tool fonksiyonları. Dependency injection, agent'lerinizin davranışını tür güvenli bir şekilde özelleştirmenin bir yoludur.
  @dataclass
  class SupportDependencies:
      customer_id: int
      db: DatabaseConn
  
  
  # Bu Pydantic modeli, agent tarafından döndürülen çıktının yapısını tanımlar.
  class SupportOutput(BaseModel):
      support_advice: str = Field(description='Advice returned to the customer')
      block_card: bool = Field(description="Whether to block the customer's card")
      risk: int = Field(description='Risk level of query', ge=0, le=10)
  
  
  # Bu agent bir bankada birinci seviye destek olarak hareket edecektir.
  # Agent'ler, kabul ettikleri dependencies türü ve döndürdükleri çıktı türü için geneldir.
  # Bu durumda, destek agent'ı `Agent[SupportDependencies, SupportOutput]` türündedir.
  support_agent = Agent(
      'openai:gpt-5.2',
      deps_type=SupportDependencies,
      # Agent'den gelen response, SupportOutput olması garantilidir,
      # validasyon başarısız olursa agent tekrar denemeye istenir.
      output_type=SupportOutput,
      instructions=(
          'You are a support agent in our bank, give the '
          'customer support and judge the risk level of their query.'
      ),
  )
  
  
  # Dinamik instructions, dependency injection'ı kullanabilir.
  # Dependencies, yukarıdaki `deps_type`'la parametreleştirilen `RunContext` argümanı aracılığıyla taşınır.
  # Buradaki tür ek açıklaması yanlışsa, statik tür denetleyicileri bunu yakalayacaktır.
  @support_agent.instructions
  async def add_customer_name(ctx: RunContext[SupportDependencies]) -> str:
      customer_name = await ctx.deps.db.customer_name(id=ctx.deps.customer_id)
      return f"The customer's name is {customer_name!r}"
  
  
  # `tool` dekoratörü, LLM'in bir kullanıcıya yanıt verirken çağırabileceği fonksiyonları kaydetmeyi sağlar.
  # Yine, dependencies `RunContext` aracılığıyla taşınır, diğer argümanlar LLM'e iletilen tool schema'sı olur.
  # Pydantic bu argümanları validate etmek için kullanılır ve hatalar LLM'e geri iletilir, böylece yeniden deneyebilir.
  @support_agent.tool
  async def customer_balance(
          ctx: RunContext[SupportDependencies], include_pending: bool
  ) -> float:
      """Returns the customer's current account balance."""
      # Bir tool'un docstring'i, LLM'e tool'un açıklaması olarak da iletilir.
      # Parametre açıklamaları docstring'den çıkarılır ve LLM'e gönderilen parametre schema'sına eklenir.
      balance = await ctx.deps.db.customer_balance(
          id=ctx.deps.customer_id,
          include_pending=include_pending,
      )
      return balance
  
  
  ...  # Gerçek bir kullanım durumunda, daha fazla tool ve daha uzun bir sistem prompt eklerdiniz
  
  
  async def main():
      deps = SupportDependencies(customer_id=123, db=DatabaseConn())
      # Agent'i asenkron olarak çalıştırın, final response'a ulaşılıncaya kadar LLM ile konuşma yapın.
      # Bu oldukça basit durumda bile, agent bir output almak için tools çağrılırken LLM ile birçok mesaj değiştirecektir.
      result = await support_agent.run('What is my balance?', deps=deps)
      # `result.output`, `SupportOutput` olduğunu garantilemek için Pydantic ile validate edilecektir. Agent genellik içinde olduğundan,
      # statik tür kontrolüne yardımcı olmak için `SupportOutput` olarak da türlenecektir.
      print(result.output)
      """
      support_advice='Hello John, your current account balance, including pending transactions, is $123.45.' block_card=False risk=1
      """
  
      result = await support_agent.run('I just lost my card!', deps=deps)
      print(result.output)
      """
      support_advice="I'm sorry to hear that, John. We are temporarily blocking your card to prevent unauthorized transactions." block_card=True risk=8
      """
  ```
  
  ## Sonraki Adımlar
  
  Pydantic AI'ı kendiniz denemek için, [kurun](https://ai.pydantic.dev/install) ve [örneklerdeki](https://ai.pydantic.dev/examples/setup) talimatları izleyin.
  
  Pydantic AI ile uygulama oluştturma hakkında daha fazla bilgi edinmek için [docs'u](https://ai.pydantic.dev/agents/) okuyun.
  
  Pydantic AI'ın arayüzünü anlamak için [API Reference](https://ai.pydantic.dev/api/agent/)'ı okuyun.
  
  Herhangi bir sorunuz varsa [Slack](https://logfire.pydantic.dev/docs/join-slack/)'a katılın veya [GitHub](https://github.com/pydantic/pydantic-ai/issues)'da bir issue açın.
---

<div align="center">
  <a href="https://pydantic.dev/docs/ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://pydantic.dev/docs/ai/img/pydantic-ai-dark.svg">
      
    </picture>
  </a>
</div>
<div align="center">
  <h3>How Python does AI</h3>
</div>
<div align="center">
  <a href="https://github.com/pydantic/pydantic-ai/actions/workflows/ci.yml?query=branch%3Amain"></a>
  
  <a href="https://pypi.python.org/pypi/pydantic-ai"></a>
  <a href="https://github.com/pydantic/pydantic-ai"></a>
  <a href="https://github.com/pydantic/pydantic-ai/blob/main/LICENSE"></a>
  <a href="https://logfire.pydantic.dev/docs/join-slack/"></a>
</div>
<p align="center">
  Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end.
</p>

---

**Pydantic AI** is the Python AI SDK: a typed, [extensible](https://pydantic.dev/docs/ai/guides/extensibility/) agent loop with [every model](https://pydantic.dev/docs/ai/models/overview/) a string swap away, and [another one to fall back to](https://pydantic.dev/docs/ai/capabilities/model-fallback/) when a provider fails. The same agent [runs everywhere you need it](https://pydantic.dev/docs/ai/overview/interfaces/): behind a [web frontend](https://pydantic.dev/docs/ai/integrations/ui/overview/), in the [terminal](https://pydantic.dev/docs/ai/pax/), on a [voice call](https://pydantic.dev/docs/ai/realtime/overview/), on a [durable background queue](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/), in [GitHub Actions](https://pydantic.dev/docs/ai/harness/gh-aw/), or as a plain object you call [`run()`](https://pydantic.dev/docs/ai/core-concepts/agent/#running-agents) on. [Image generation](https://pydantic.dev/docs/ai/guides/image-generation/) and [embeddings](https://pydantic.dev/docs/ai/guides/embeddings/) come in the same box.

**[Pydantic AI Harness](https://pydantic.dev/docs/ai/harness/)** has everything an agent needs for complex, long-running work, snapped on as [capabilities](https://pydantic.dev/docs/ai/capabilities/overview/), from [memory](https://pydantic.dev/docs/ai/harness/memory/), [guardrails](https://pydantic.dev/docs/ai/harness/guardrails/), and [sub-agents](https://pydantic.dev/docs/ai/harness/subagents/) to [planning](https://pydantic.dev/docs/ai/harness/planning/), [context management](https://pydantic.dev/docs/ai/harness/compaction/), and [persistence](https://pydantic.dev/docs/ai/core-concepts/persistence/), up to a complete [coding agent](https://pydantic.dev/docs/ai/harness/coder/).

[Pydantic Evals](https://pydantic.dev/docs/ai/evals/evals/) grades an agent's final outputs and [tool-call trajectories](https://pydantic.dev/docs/ai/evals/evaluators/agentic/), on datasets or [live production traffic](https://pydantic.dev/docs/ai/evals/online-evaluation/), and [Pydantic Graph](https://pydantic.dev/docs/ai/graph/graph/) gives you typed control flow when one agent loop is not enough. Both are separate open-source packages, and so are [genai-prices](https://github.com/pydantic/genai-prices), which keeps model pricing current, and [Monty](https://github.com/pydantic/monty), the sandboxed Python interpreter that runs model-written code.

[Pydantic Logfire](https://pydantic.dev/logfire?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai) is the AI engineering platform that sees your whole app, not just the LLM calls, and the [Pydantic AI Gateway](https://pydantic.dev/ai-gateway?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai) is one key for every model with real-time cost monitoring and budget control; our [instrumentation](https://pydantic.dev/docs/ai/integrations/logfire/) is plain OpenTelemetry, so any backend you already run works.

View the complete documentation at [pydantic.dev/docs/ai](https://pydantic.dev/docs/ai/).

## What are you building?

From simple typed data extraction to complex, long-running multi-agent collaboration, Pydantic AI and [Pydantic AI Harness](https://pydantic.dev/docs/ai/harness/) have got you covered.

### Coding agent

A complete coding agent in your terminal: workspace-rooted [file access](https://pydantic.dev/docs/ai/harness/filesystem/), allowlisted [shell](https://pydantic.dev/docs/ai/harness/shell/), [repo orientation](https://pydantic.dev/docs/ai/harness/repo-context/), [planning](https://pydantic.dev/docs/ai/harness/planning/), and [context management](https://pydantic.dev/docs/ai/harness/compaction/) that survives long sessions. Here with [web search](https://pydantic.dev/docs/ai/capabilities/web-search/) and a second-opinion [advisor](https://pydantic.dev/docs/ai/harness/advisor/) snapped on alongside:

```bash
uv add pydantic-ai "pydantic-ai-harness[coder]"
```

```python
from pydantic_ai import Agent
from pydantic_ai.capabilities import LocalWorkspace, WebSearch
from pydantic_ai_harness import Advisor, Coder

agent = Agent(
    'anthropic:claude-fable-5-2',
    capabilities=[
        LocalWorkspace('.'),  # or a sandbox: DockerContainer(), E2BSandbox(), ModalSandbox(), ...
        Coder(),  # files, shell, repo context, sub-agents, context management
        WebSearch(),  # look up docs and error messages on the web
        Advisor('openai:gpt-6.1-sol'),  # a second opinion from another model when stuck
    ],
)
agent.to_cli_sync()
```

The agent needs a workspace: without one a run fails at its start. `LocalWorkspace` works in a directory on this
machine; swap it for any of the [supported workspaces](https://pydantic.dev/docs/ai/core-concepts/workspace/#supported-workspaces),
from a local Docker container or micro-VM to a Modal, E2B, Daytona or Render sandbox, and the agent's commands run
there instead.

[`Coder`](https://pydantic.dev/docs/ai/harness/coder/) is a regular [combined capability](https://pydantic.dev/docs/ai/capabilities/custom/#composition-and-middleware-semantics), not a black box: use it whole, or use the blocks it bundles directly; the two are equivalent:

```python
capabilities = [
    LocalWorkspace('.'),
    FileSystem(), Shell(), RepoContext(), SubAgents(...),
    ClearToolResults(), ToolOutputLimits(), RepairToolArguments(),
]
```

Run the file and you're chatting with the agent in your terminal. To use a coding agent rather than build one, run [Pax](https://pydantic.dev/docs/ai/pax/), the coding-agent TUI built on the Harness. It runs `Coder` by default, and your own agent with `--agent`:

```bash
uv tool install pydantic-ai-pax
pax
```

**Build this →** [Coder](https://pydantic.dev/docs/ai/harness/coder/), from the [Harness](https://pydantic.dev/docs/ai/harness/)

**Run it on GitHub →** [GitHub Agentic Workflows](https://pydantic.dev/docs/ai/harness/gh-aw/), on issues, pull requests or a schedule

### Data extraction

Give the agent an [output type](https://pydantic.dev/docs/ai/core-concepts/output/) and [tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/), and every run comes back validated and typed:

```bash
uv add pydantic-ai
```

```python
from typing import Literal

from pydantic import BaseModel, Field

from pydantic_ai import Agent, RunContext


class Sentiment(BaseModel):
    label: Literal['positive', 'negative', 'neutral']
    score: float = Field(ge=-1, le=1)


agent = Agent('openai:gpt-6.1-sol', output_type=Sentiment)


@agent.tool
def recent_reviews(ctx: RunContext, product: str) -> list[str]:
    """Fetch recent review snippets for a product."""
    return ['The new release fixed everything I complained about!']


result = agent.run_sync('How are people feeling about the Extract app?')
print(result.output)
#> label='positive' score=0.9
```

The [`@agent.tool`](https://pydantic.dev/docs/ai/tools-toolsets/tools/) function receives a [`RunContext`](https://pydantic.dev/docs/ai/core-concepts/dependencies/) that carries your dependencies in; the rest of its signature and its docstring become the tool schema, arguments are validated before your code runs, and the run is guaranteed to return a `Sentiment`, so your IDE, type checker, and the LLM all agree on the returned type.

**Build this →** [Agents](https://pydantic.dev/docs/ai/core-concepts/agent/), [Function Tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/), and [Structured Output](https://pydantic.dev/docs/ai/core-concepts/output/)

### Durable workflow

Attach [`TemporalDurability`](https://pydantic.dev/docs/ai/harness/temporal/) and the same agent runs inside a [Temporal](https://pydantic.dev/docs/ai/harness/temporal/) workflow under [durable execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/): every model and tool call becomes a durable activity, so a run working through a background queue survives restarts, failures, and long waits:

```bash
uv add "pydantic-ai[temporal]"
```

```python
from temporalio import workflow

from pydantic_ai import Agent
from pydantic_ai.capabilities import WebFetch, WebSearch
from pydantic_ai.durable_exec.temporal import PydanticAIWorkflow, TemporalDurability

agent = Agent(
    'openai:gpt-6.1-sol',
    instructions='Research the topic and write a structured brief.',
    name='researcher',
    capabilities=[WebSearch(), WebFetch(), TemporalDurability()],
)


@workflow.defn
class ResearchWorkflow(PydanticAIWorkflow):
    __pydantic_ai_agents__ = [agent]

    @workflow.run
    async def run(self, topic: str) -> str:
        result = await agent.run(f'Write a brief on: {topic}')
        return result.output
```

[DBOS](https://pydantic.dev/docs/ai/harness/dbos/) and [Prefect](https://pydantic.dev/docs/ai/harness/prefect/) attach the same way, first-party and co-maintained, with [Restate, AWS Lambda, Airflow, Absurd, pgtask, and Azure Durable Task](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/) integrations besides.

Saving, resuming, and forking a run need no engine: [`StepPersistence`](https://pydantic.dev/docs/ai/harness/step-persistence/) from Pydantic AI Harness snapshots every settled step to a store you choose, the way a checkpointer does (see [Persistence](https://pydantic.dev/docs/ai/core-concepts/persistence/)). The engine is for recovering a run that crashes partway through a step.

**Build this →** [Durable Execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/)

### Realtime voice

Put the same agent on a live voice session, [tools](https://pydantic.dev/docs/ai/realtime/tools/) and [capabilities](https://pydantic.dev/docs/ai/realtime/capabilities/) included:

```bash
uv add "pydantic-ai[openai-realtime]"
```

```python
import asyncio

from pydantic_ai import Agent
from pydantic_ai.capabilities import MCP

agent = Agent(
    instructions='You are a helpful voice assistant.',
    capabilities=[MCP('https://internal.example.com/mcp')],  # capabilities work in voice too
)

@agent.tool_plain
def order_status(order_id: str) -> str:
    """Look up the status of an order."""
    return f'Order {order_id}: shipped, arriving Thursday.'

async with agent.realtime('openai:gpt-realtime-2.1').session() as session:
    microphone = asyncio.create_task(session.send_audio(microphone_chunks()))  # your microphone → the model
    speaker = asyncio.create_task(play_audio(session.stream_audio()))  # model audio → your speaker
    async for part in session.stream_transcripts():
        print(f'{part.speaker}: {part.transcript}')
```

The model calls your tools mid-conversation while it keeps talking, and every session is [instrumented](https://pydantic.dev/docs/ai/integrations/logfire/); voice is just another frontend, on OpenAI Realtime, Gemini Live, Azure, and xAI Grok Voice.

**Build this →** [Realtime Voice](https://pydantic.dev/docs/ai/realtime/overview/)

### Image generation

Generate an image with a dedicated image model, no agent run required:

```bash
uv add pydantic-ai
```

```python
from pathlib import Path

from pydantic_ai import ImageGenerator

generator = ImageGenerator('openai:gpt-image-2.5-flare')
result = generator.generate_sync('A minimalist logo for a coffee shop called Extract.')
Path('logo.png').write_bytes(result.image.data)
```

That [standalone image API](https://pydantic.dev/docs/ai/guides/image-generation/) is for when your application decides; when an agent run decides, there is [provider-native generation](https://pydantic.dev/docs/ai/tools-toolsets/native-tools/#image-generation-tool) with `output_type=BinaryImage` for a typed image [output](https://pydantic.dev/docs/ai/core-concepts/output/#image-output), and the [`ImageGeneration` capability](https://pydantic.dev/docs/ai/capabilities/image-generation/) with its fallbacks for models that generate no images of their own.

**Build this →** [Image Generation](https://pydantic.dev/docs/ai/guides/image-generation/)

### See your first run in Logfire

> **Tip:** Run `uvx logfire-cli wizard --task pydantic-ai` once from your project, and every model call and tool call shows up in [Pydantic Logfire](https://pydantic.dev/logfire?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai): it signs you in, picks or creates a project, and has your coding agent add these two lines. Logfire has a [free tier](https://pydantic.dev/pricing/) that needs no credit card, and you can sign up with just a GitHub account, so you can use it while you develop even if your team uses another tool in production. The [Logfire guide](https://pydantic.dev/docs/ai/integrations/logfire/#using-logfire) has the details, and [any OpenTelemetry backend](https://pydantic.dev/docs/ai/integrations/logfire/#using-opentelemetry) works instead.
>
> ```python
> import logfire
>
> logfire.configure()
> logfire.instrument_pydantic_ai()
> ```

## Why Pydantic AI

- **Any model, one Python API.** [Virtually every model and provider](https://pydantic.dev/docs/ai/models/overview/) (OpenAI, Anthropic, Google, Bedrock, Azure AI Foundry, Groq, Mistral, xAI, Ollama, and dozens more), swappable with a string, or through the [Pydantic AI Gateway](https://pydantic.dev/docs/ai/overview/gateway/): one key for all of them, with failover and cost monitoring built in. No flagship feature is locked to one vendor. Choose a model with the [Pydantic AI Model Registry](https://pydantic.dev/models/), not your coding agent's memory, which is months out of date and leans towards its own developer's models.

- **Typed end to end.** [Structured outputs](https://pydantic.dev/docs/ai/core-concepts/output/), typed [dependency injection](https://pydantic.dev/docs/ai/core-concepts/dependencies/), [typed tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/): your IDE, type checker, and coding agent all know what your agent returns, moving whole classes of errors from runtime to write-time. When plain control flow isn't enough, [Pydantic Graph](https://pydantic.dev/docs/ai/graph/graph/) brings the same typing to graph-based workflows.

- **Measured, not vibes.** OpenTelemetry-native [instrumentation](https://pydantic.dev/docs/ai/integrations/logfire/#using-logfire) works with any OTel backend; run `uvx logfire-cli wizard --task pydantic-ai` once to light up [Pydantic Logfire](https://pydantic.dev/logfire/llm-observability?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai) for real-time debugging, tracing, and cost tracking backed by [genai-prices](https://github.com/pydantic/genai-prices). [Pydantic Evals](https://pydantic.dev/docs/ai/evals/evals/) grades final outputs and [tool-call trajectories](https://pydantic.dev/docs/ai/evals/evaluators/agentic/), against datasets in code or, with [online evaluation](https://pydantic.dev/docs/ai/evals/online-evaluation/), a sample of live production traffic.

- **Batteries, composably.** One primitive, the [capability](https://pydantic.dev/docs/ai/capabilities/overview/), bundles [tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/), [instructions](https://pydantic.dev/docs/ai/core-concepts/agent/#instructions), [hooks](https://pydantic.dev/docs/ai/core-concepts/hooks/), and [model settings](https://pydantic.dev/docs/ai/core-concepts/agent/#model-run-settings) into reusable units. Core ships fundamentals like [MCP](https://pydantic.dev/docs/ai/capabilities/mcp/) and [web search](https://pydantic.dev/docs/ai/capabilities/web-search/), the [Harness](https://pydantic.dev/docs/ai/harness/) ships everything else, and complete agents like [Coder](https://pydantic.dev/docs/ai/harness/coder/) and [Researcher](https://pydantic.dev/docs/ai/harness/researcher/) are just capabilities composed: they come apart the way they went together. Or skip code entirely with [YAML/JSON agent specs](https://pydantic.dev/docs/ai/core-concepts/agent-spec/).

- **[Every interface](https://pydantic.dev/docs/ai/overview/interfaces/).** One agent definition runs in [Pax](https://pydantic.dev/docs/ai/pax/), the terminal TUI that also has a headless mode (`pax -p "..."`), a [built-in web chat](https://pydantic.dev/docs/ai/guides/web/), or [realtime speech](https://pydantic.dev/docs/ai/realtime/overview/) (OpenAI Realtime, Gemini Live, Azure, xAI Grok Voice); [UI event streams](https://pydantic.dev/docs/ai/integrations/ui/overview/) (AG-UI, Vercel AI) connect it to your own frontend or anything else; [ACP](https://pydantic.dev/docs/ai/harness/acp/) serves it as an editor agent; and [GitHub Agentic Workflows](https://pydantic.dev/docs/ai/harness/gh-aw/) runs it headless on issues, pull requests or a schedule.

- **Durable execution.** [Durable execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/) on ten engines: Temporal, DBOS, Prefect, Restate, AWS Lambda, Hatchet, Airflow, Absurd, pgtask, and Azure Durable Task, the first five co-maintained with the vendor teams. Agents survive restarts and run for days on the engine you already operate, with [human-in-the-loop approval](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/#human-in-the-loop-tool-approval) built in.

- **Coming from another framework?** The [comparisons](https://pydantic.dev/docs/ai/comparisons/overview/) show where Pydantic AI differs from LangChain, Google ADK, Microsoft Agent Framework, the Claude Agent SDK and the other frameworks people ask us about, and the [migration skills](https://pydantic.dev/docs/ai/comparisons/migrate-from-other-frameworks/) let your coding agent port an existing application over.

Built by the [Pydantic](https://docs.pydantic.dev) team: [Pydantic Validation](https://pydantic.dev/docs/) is the validation layer of the OpenAI SDK, the Anthropic SDK, the Google ADK, LangChain, and most of the AI ecosystem (and the foundation FastAPI was built on). Pydantic AI brings that same feeling to agents. [Built with Pydantic AI](https://pydantic.dev/docs/ai/overview/built-with/) lists open source projects and organizations that run on it.

## Putting it together: a bank support agent

A typed support agent showing several features working together: [dependency injection](https://pydantic.dev/docs/ai/core-concepts/dependencies/), [function tools](https://pydantic.dev/docs/ai/tools-toolsets/tools/), [structured output](https://pydantic.dev/docs/ai/core-concepts/output/), a reusable [capability](https://pydantic.dev/docs/ai/capabilities/overview/) bundling the customer context, and an [on-demand capability](https://pydantic.dev/docs/ai/capabilities/on-demand/) the model loads only when the conversation calls for it:

```python
from dataclasses import dataclass

from pydantic import BaseModel, Field

from pydantic_ai import Agent, Capability, RunContext

from bank_database import DatabaseConn


@dataclass
class SupportDependencies:  # inject any client: DB pools, HTTP APIs, user info
    customer_id: int
    db: DatabaseConn


class SupportOutput(BaseModel):
    support_advice: str = Field(description='Advice returned to the customer')
    block_card: bool = Field(description="Whether to block the customer's card")
    risk: int = Field(description='Risk level of query', ge=0, le=10)


customer_context = Capability[SupportDependencies](  # a reusable unit of tools + instructions
    id='customer-context',
    description="Who the customer is and what's on their account.",
)


@customer_context.instructions
async def add_customer_name(ctx: RunContext[SupportDependencies]) -> str:
    customer_name = await ctx.deps.db.customer_name(id=ctx.deps.customer_id)
    return f"The customer's name is {customer_name!r}"


@customer_context.tool  # signature and docstring become the tool schema the LLM sees
async def customer_balance(
    ctx: RunContext[SupportDependencies], include_pending: bool
) -> float:
    """Returns the customer's current account balance."""
    return await ctx.deps.db.customer_balance(
        id=ctx.deps.customer_id,
        include_pending=include_pending,
    )


refunds = Capability[SupportDependencies](  # deferred: loads on demand, like a skill
    id='refunds',
    description='Refund eligibility and refund status.',
    defer_loading=True,
)


@refunds.tool
async def refund_status(ctx: RunContext[SupportDependencies]) -> str:
    """Look up the refund status for the customer's most recent charge."""
    return await ctx.deps.db.refund_status(id=ctx.deps.customer_id)


support_agent = Agent(
    'openai:gpt-6.1-sol',
    deps_type=SupportDependencies,
    output_type=SupportOutput,  # the run returns a validated SupportOutput, typed as such
    instructions=(
        'You are a support agent in our bank, give the '
        'customer support and judge the risk level of their query.'
    ),
    capabilities=[customer_context, refunds],
)


...  # in a real use case: more tools, longer instructions


async def main():
    deps = SupportDependencies(customer_id=123, db=DatabaseConn())
    result = await support_agent.run('What is my balance?', deps=deps)
    print(result.output)
    """
    support_advice='Hello John, your current account balance, including pending transactions, is $123.45.' block_card=False risk=1
    """

    result = await support_agent.run('I just lost my card!', deps=deps)
    print(result.output)
    """
    support_advice="I'm sorry to hear that, John. We are temporarily blocking your card to prevent unauthorized transactions." block_card=True risk=8
    """

    result = await support_agent.run(  # the model loads `refunds` on demand, then answers
        'Was I refunded for the duplicate charge on my last statement?', deps=deps
    )
    print(result.output)
    """
    support_advice='Good news, John: the duplicate charge on your last statement was refunded on 2026-05-01.' block_card=False risk=1
    """
```

For the annotated walkthrough and Logfire tracing, see the [same example in the docs](https://pydantic.dev/docs/ai/overview/#putting-it-together-a-bank-support-agent).

## Next Steps

- [Install Pydantic AI](https://pydantic.dev/docs/ai/overview/install/) and put your own coding agent to work: install the [Pydantic AI skill](https://pydantic.dev/docs/ai/overview/coding-agent-skills/), point it at the [examples](https://pydantic.dev/docs/ai/examples/setup/) and the [Harness index](https://pydantic.dev/docs/ai/harness/), and tell it what you'd like to build. No API key needed to start (there's a built-in [`'test'` model](https://pydantic.dev/docs/ai/guides/testing/#unit-testing-with-testmodel)), and the [Pydantic AI Gateway](https://pydantic.dev/docs/ai/overview/gateway/) is one key for every model when you're ready.
- See what your agent did: run `uvx logfire-cli wizard --task pydantic-ai` once to [set up instrumentation](https://pydantic.dev/docs/ai/integrations/logfire/#using-logfire), and every model call and tool call shows up. It's standard OpenTelemetry: [Pydantic Logfire](https://pydantic.dev/logfire?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai), which has a [free tier](https://pydantic.dev/pricing/) (no credit card; sign up with just a GitHub account), is the easiest way to look, and any OTLP backend works.
- Ship it: [Going to Production](https://pydantic.dev/docs/ai/production/) answers what teams ask before shipping an agent, from crash recovery and human approval to cost limits, tracing and deployment.
- Read the [docs](https://pydantic.dev/docs/ai/core-concepts/agent/) and the [API reference](https://pydantic.dev/docs/ai/api/pydantic-ai/agent/).
- Give your agent its batteries: [Pydantic AI Harness](https://pydantic.dev/docs/ai/harness/).
- Join [Slack](https://logfire.pydantic.dev/docs/join-slack/) or file an issue on [GitHub](https://github.com/pydantic/pydantic-ai/issues).

## Part of the Pydantic Stack

Everything you need to ship production-grade AI agents:

- [Pydantic AI](https://pydantic.dev/pydantic-ai?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai): the type-safe AI SDK
- [Pydantic AI Harness](https://pydantic.dev/docs/ai/harness/): the Harness SDK of ready-made capabilities and complete agents
- [Pydantic Logfire](https://pydantic.dev/logfire?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai): AI-first, full-stack observability
- [Pydantic AI Gateway](https://pydantic.dev/ai-gateway?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai): one key for every model, with cost monitoring and spending limits
- [Pydantic Evals](https://pydantic.dev/docs/ai/evals/evals/): evaluate any Python function, agents included, from final outputs to [tool-call trajectories](https://pydantic.dev/docs/ai/evals/evaluators/agentic/), on datasets or [live traffic](https://pydantic.dev/docs/ai/evals/online-evaluation/) (with [production evals on Logfire](https://pydantic.dev/logfire/evals?utm_source=github&utm_medium=readme&utm_campaign=pydantic-ai))
- [Pydantic Graph](https://pydantic.dev/docs/ai/graph/graph/): typed graph control flow
- [genai-prices](https://github.com/pydantic/genai-prices): model pricing data, kept current
- [Monty](https://github.com/pydantic/monty): a sandboxed Python interpreter for model-written code
