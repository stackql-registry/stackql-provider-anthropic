---
title: models
hide_title: false
hide_table_of_contents: false
keywords:
  - models
  - models
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the models resource in the anthropic models service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists a <code>models</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="models" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.models.models" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "Unique model identifier."
  },
  {
    "name": "display_name",
    "type": "string",
    "description": "A human-readable name for the model."
  },
  {
    "name": "capabilities",
    "type": "object",
    "description": "Object mapping capability names to their support details. Keys are always present for all known capabilities.",
    "children": [
      {
        "name": "async_tools",
        "type": "object",
        "description": "Whether the model accepts async tools: the `wait_20261101` tool, a `tool_result` whose `status` is `running`, and later results for the same tool call. When `supported` is false, a request that uses any of them gets a 400 from this model.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "batch",
        "type": "object",
        "description": "Whether the model supports the Batch API.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "citations",
        "type": "object",
        "description": "Whether the model supports citation generation.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "code_execution",
        "type": "object",
        "description": "Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "context_management",
        "type": "object",
        "description": "Context management support and available strategies.",
        "children": [
          {
            "name": "clear_thinking_20251015",
            "type": "object",
            "description": "Whether the clear_thinking_20251015 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "clear_tool_uses_20250919",
            "type": "object",
            "description": "Whether the clear_tool_uses_20250919 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "compact_20260112",
            "type": "object",
            "description": "Whether the compact_20260112 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "effort",
        "type": "object",
        "description": "Effort (reasoning_effort) support and available levels.",
        "children": [
          {
            "name": "high",
            "type": "object",
            "description": "Whether the model supports high effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "low",
            "type": "object",
            "description": "Whether the model supports low effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "max",
            "type": "object",
            "description": "Whether the model supports max effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "medium",
            "type": "object",
            "description": "Whether the model supports medium effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "xhigh",
            "type": "object",
            "description": "Whether the model supports xhigh effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          }
        ]
      },
      {
        "name": "image_input",
        "type": "object",
        "description": "Whether the model accepts image content blocks.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "pdf_input",
        "type": "object",
        "description": "Whether the model accepts PDF content blocks.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "server_tools",
        "type": "object",
        "description": "Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.",
        "children": [
          {
            "name": "code_execution",
            "type": "object",
            "description": "Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "web_search",
            "type": "object",
            "description": "Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          }
        ]
      },
      {
        "name": "structured_outputs",
        "type": "object",
        "description": "Whether the model supports structured output / JSON mode / strict tool schemas.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "thinking",
        "type": "object",
        "description": "Thinking capability and supported type configurations.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "types",
            "type": "object",
            "description": "Supported thinking type configurations.",
            "children": [
              {
                "name": "adaptive",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think)."
              },
              {
                "name": "between_tools",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'between_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off."
              },
              {
                "name": "disabled",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off."
              },
              {
                "name": "enabled",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown."
  },
  {
    "name": "deprecated_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`."
  },
  {
    "name": "lifecycle",
    "type": "string",
    "description": "The model's current lifecycle stage.<br /><br />- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.<br />- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.<br />- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement. (active, deprecated, retired)"
  },
  {
    "name": "line",
    "type": "string",
    "description": "The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`. (haiku, sonnet, opus, fable, mythos)"
  },
  {
    "name": "max_input_tokens",
    "type": "integer",
    "description": "Maximum input context window size in tokens for this model."
  },
  {
    "name": "max_tokens",
    "type": "integer",
    "description": "Maximum value for the `max_tokens` parameter when using this model."
  },
  {
    "name": "retires_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal."
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type.<br /><br />For Models, this is always `\"model\"`. (model)"
  }
]} />
</TabItem>
<TabItem value="list">

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "Unique model identifier."
  },
  {
    "name": "display_name",
    "type": "string",
    "description": "A human-readable name for the model."
  },
  {
    "name": "capabilities",
    "type": "object",
    "description": "Object mapping capability names to their support details. Keys are always present for all known capabilities.",
    "children": [
      {
        "name": "async_tools",
        "type": "object",
        "description": "Whether the model accepts async tools: the `wait_20261101` tool, a `tool_result` whose `status` is `running`, and later results for the same tool call. When `supported` is false, a request that uses any of them gets a 400 from this model.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "batch",
        "type": "object",
        "description": "Whether the model supports the Batch API.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "citations",
        "type": "object",
        "description": "Whether the model supports citation generation.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "code_execution",
        "type": "object",
        "description": "Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "context_management",
        "type": "object",
        "description": "Context management support and available strategies.",
        "children": [
          {
            "name": "clear_thinking_20251015",
            "type": "object",
            "description": "Whether the clear_thinking_20251015 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "clear_tool_uses_20250919",
            "type": "object",
            "description": "Whether the clear_tool_uses_20250919 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "compact_20260112",
            "type": "object",
            "description": "Whether the compact_20260112 strategy is supported.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "effort",
        "type": "object",
        "description": "Effort (reasoning_effort) support and available levels.",
        "children": [
          {
            "name": "high",
            "type": "object",
            "description": "Whether the model supports high effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "low",
            "type": "object",
            "description": "Whether the model supports low effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "max",
            "type": "object",
            "description": "Whether the model supports max effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "medium",
            "type": "object",
            "description": "Whether the model supports medium effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "xhigh",
            "type": "object",
            "description": "Whether the model supports xhigh effort level.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          }
        ]
      },
      {
        "name": "image_input",
        "type": "object",
        "description": "Whether the model accepts image content blocks.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "pdf_input",
        "type": "object",
        "description": "Whether the model accepts PDF content blocks.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "server_tools",
        "type": "object",
        "description": "Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.",
        "children": [
          {
            "name": "code_execution",
            "type": "object",
            "description": "Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          },
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "web_search",
            "type": "object",
            "description": "Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.",
            "children": [
              {
                "name": "supported",
                "type": "boolean",
                "description": "Whether this capability is supported by the model."
              }
            ]
          }
        ]
      },
      {
        "name": "structured_outputs",
        "type": "object",
        "description": "Whether the model supports structured output / JSON mode / strict tool schemas.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          }
        ]
      },
      {
        "name": "thinking",
        "type": "object",
        "description": "Thinking capability and supported type configurations.",
        "children": [
          {
            "name": "supported",
            "type": "boolean",
            "description": "Whether this capability is supported by the model."
          },
          {
            "name": "types",
            "type": "object",
            "description": "Supported thinking type configurations.",
            "children": [
              {
                "name": "adaptive",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think)."
              },
              {
                "name": "between_tools",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'between_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off."
              },
              {
                "name": "disabled",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off."
              },
              {
                "name": "enabled",
                "type": "object",
                "description": "Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown."
  },
  {
    "name": "deprecated_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`."
  },
  {
    "name": "lifecycle",
    "type": "string",
    "description": "The model's current lifecycle stage.<br /><br />- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.<br />- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.<br />- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement. (active, deprecated, retired)"
  },
  {
    "name": "line",
    "type": "string",
    "description": "The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`. (haiku, sonnet, opus, fable, mythos)"
  },
  {
    "name": "max_input_tokens",
    "type": "integer",
    "description": "Maximum input context window size in tokens for this model."
  },
  {
    "name": "max_tokens",
    "type": "integer",
    "description": "Maximum value for the `max_tokens` parameter when using this model."
  },
  {
    "name": "retires_at",
    "type": "string (date-time)",
    "description": "RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal."
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type.<br /><br />For Models, this is always `\"model\"`. (model)"
  }
]} />
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-model_id"><code>model_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Get a specific model.<br /><br />The Models API response can be used to determine information about a specific model or resolve a model alias to a model ID.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-before_id"><code>before_id</code></a>, <a href="#parameter-after_id"><code>after_id</code></a>, <a href="#parameter-lifecycle[]"><code>lifecycle[]</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>List available models.<br /><br />The Models API response can be used to determine which models are available for use in the API. More recently released models are listed first.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-model_id">
    <td><CopyableCode code="model_id" /></td>
    <td><code>string</code></td>
    <td>Model identifier or alias.</td>
</tr>
<tr id="parameter-after_id">
    <td><CopyableCode code="after_id" /></td>
    <td><code>string</code></td>
    <td>ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.</td>
</tr>
<tr id="parameter-anthropic-workspace-id">
    <td><CopyableCode code="anthropic-workspace-id" /></td>
    <td><code>string</code></td>
    <td>Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)</td>
</tr>
<tr id="parameter-before_id">
    <td><CopyableCode code="before_id" /></td>
    <td><code>string</code></td>
    <td>ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.</td>
</tr>
<tr id="parameter-lifecycle[]">
    <td><CopyableCode code="lifecycle[]" /></td>
    <td><code>array</code></td>
    <td>Filter the list to models in any of the given lifecycle stages (`active`, `deprecated`, or `retired`). Up to 3 values. When omitted, the list contains the `active` and `deprecated` models; `retired` models appear only when `retired` is requested explicitly.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Get a specific model.<br /><br />The Models API response can be used to determine information about a specific model or resolve a model alias to a model ID.

```sql
SELECT
id,
display_name,
capabilities,
created_at,
deprecated_at,
lifecycle,
line,
max_input_tokens,
max_tokens,
retires_at,
type
FROM anthropic.models.models
WHERE model_id = '{{ model_id }}' -- required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
<TabItem value="list">

List available models.<br /><br />The Models API response can be used to determine which models are available for use in the API. More recently released models are listed first.

```sql
SELECT
id,
display_name,
capabilities,
created_at,
deprecated_at,
lifecycle,
line,
max_input_tokens,
max_tokens,
retires_at,
type
FROM anthropic.models.models
WHERE before_id = '{{ before_id }}'
AND after_id = '{{ after_id }}'
AND "lifecycle[]" = '{{ lifecycle[] }}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>
