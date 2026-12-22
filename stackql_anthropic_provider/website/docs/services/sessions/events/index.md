---
title: events
hide_title: false
hide_table_of_contents: false
keywords:
  - events
  - sessions
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the events resource in the anthropic sessions service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists an <code>events</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="events" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.sessions.events" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "Unique identifier for this event."
  },
  {
    "name": "name",
    "type": "string",
    "description": "Name of the custom tool being called."
  },
  {
    "name": "custom_tool_use_id",
    "type": "string",
    "description": "The id of the `agent.custom_tool_use` event this result corresponds to. A `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list#beta_managed_agents_session_requires_action.event_ids) `stop_reason.event_ids` field can also list the id, but that event can come much later, or never."
  },
  {
    "name": "from_session_thread_id",
    "type": "string",
    "description": "Public `sthr_` ID of the thread that sent the message."
  },
  {
    "name": "mcp_tool_use_id",
    "type": "string",
    "description": "The id of the `agent.mcp_tool_use` event this result corresponds to."
  },
  {
    "name": "model_request_start_id",
    "type": "string",
    "description": "The id of the corresponding `span.model_request_start` event."
  },
  {
    "name": "outcome_evaluation_start_id",
    "type": "string",
    "description": "The id of the corresponding `span.outcome_evaluation_start` event."
  },
  {
    "name": "outcome_id",
    "type": "string",
    "description": "The `outc_` ID of the outcome being evaluated."
  },
  {
    "name": "phase_started_id",
    "type": "string",
    "description": "Identifier of the `workflow_run.phase_started` event that opened the phase."
  },
  {
    "name": "session_thread_id",
    "type": "string",
    "description": "If absent, interrupts every non-archived thread in a multiagent session (or the primary alone in a single-agent session). If present, interrupts only the named thread."
  },
  {
    "name": "to_session_thread_id",
    "type": "string",
    "description": "Public `sthr_` ID of the thread the message was sent to."
  },
  {
    "name": "tool_use_id",
    "type": "string",
    "description": "The id of the `agent.tool_use`, `agent.mcp_tool_use` or `agent.custom_tool_use` event this confirmation answers. That event has `evaluated_permission` `ask`. A `session.status_idle` [event's](https://platform.claude.com/docs/en/api/beta/sessions/events/list#beta_managed_agents_session_requires_action.event_ids) `stop_reason.event_ids` field can also list the id, but that event can come much later, or never."
  },
  {
    "name": "workflow_run_id",
    "type": "string",
    "description": "Identifier of the workflow run that created the thread, or `null` for any other thread."
  },
  {
    "name": "workflow_run_phase_id",
    "type": "string",
    "description": "Identifier of the phase, as in `phases` on the run's `workflow_run.created` event."
  },
  {
    "name": "agent_name",
    "type": "string",
    "description": "Name of the callable agent the thread runs."
  },
  {
    "name": "from_agent_name",
    "type": "string",
    "description": "Name of the callable agent this message came from. Absent when received from the primary agent."
  },
  {
    "name": "mcp_server_name",
    "type": "string",
    "description": "Name of the MCP server providing the tool."
  },
  {
    "name": "to_agent_name",
    "type": "string",
    "description": "Name of the callable agent this message was sent to. Absent when sent to the primary agent."
  },
  {
    "name": "agent",
    "type": "object",
    "description": "The session's effective agent configuration after the update. Present only when the update changed `agent` (tools or mcp_servers); when present it is the full materialised snapshot, not a diff.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (agent)"
      },
      {
        "name": "id",
        "type": "string",
        "description": ""
      },
      {
        "name": "version",
        "type": "integer (int32)",
        "description": ""
      },
      {
        "name": "name",
        "type": "string",
        "description": ""
      },
      {
        "name": "description",
        "type": "string",
        "description": ""
      },
      {
        "name": "model",
        "type": "object",
        "description": "Model identifier and configuration.",
        "children": [
          {
            "name": "id",
            "type": "string",
            "description": "The model that will power your agent.<br /><br />See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options. (claude-opus-5-6)"
          },
          {
            "name": "speed",
            "type": "string",
            "description": "Inference speed mode. `fast` provides significantly faster output token generation at premium pricing. Defaults to `standard`. Not all models support `fast`; invalid combinations are rejected at create time. (standard, fast)"
          },
          {
            "name": "effort",
            "type": "object",
            "description": "How hard Claude works on each inference call. One of `low`, `medium`, `high`, `xhigh`, `max`. Always present; resolved to the per-model default at save time when not supplied.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (low)"
              }
            ]
          },
          {
            "name": "inference_geo",
            "type": "string",
            "description": "Geographic region for model inference. When unset, requests fall through to the workspace's default_inference_geo."
          }
        ]
      },
      {
        "name": "system",
        "type": "string",
        "description": ""
      },
      {
        "name": "tools",
        "type": "array",
        "description": "",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (agent_toolset_20260401)"
          },
          {
            "name": "default_config",
            "type": "object",
            "description": "Resolved default configuration for agent tools.",
            "children": [
              {
                "name": "enabled",
                "type": "boolean",
                "description": ""
              },
              {
                "name": "permission_policy",
                "type": "object",
                "description": "Permission policy for tool execution."
              }
            ]
          },
          {
            "name": "configs",
            "type": "array",
            "description": "",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (bash)"
              },
              {
                "name": "name",
                "type": "string",
                "description": " (bash)"
              },
              {
                "name": "enabled",
                "type": "boolean",
                "description": ""
              },
              {
                "name": "permission_policy",
                "type": "object",
                "description": "Permission policy for tool execution."
              },
              {
                "name": "allowed_domains",
                "type": "array",
                "description": ""
              },
              {
                "name": "blocked_domains",
                "type": "array",
                "description": ""
              },
              {
                "name": "max_content_tokens",
                "type": "integer (int32)",
                "description": ""
              },
              {
                "name": "url_sources",
                "type": "object",
                "description": "Which sources contribute URLs the tool may fetch, always in the object form. Null when not set, which allows every source."
              },
              {
                "name": "user_location",
                "type": "object",
                "description": "Approximate user location for search result localization."
              }
            ]
          },
          {
            "name": "mcp_server_name",
            "type": "string",
            "description": ""
          },
          {
            "name": "name",
            "type": "string",
            "description": ""
          },
          {
            "name": "description",
            "type": "string",
            "description": ""
          },
          {
            "name": "input_schema",
            "type": "object",
            "description": "JSON Schema for custom tool input parameters.",
            "children": [
              {
                "name": "properties",
                "type": "object",
                "description": ""
              },
              {
                "name": "required",
                "type": "array",
                "description": ""
              },
              {
                "name": "type",
                "type": "string",
                "description": " (object)"
              }
            ]
          },
          {
            "name": "permission_policy",
            "type": "object",
            "description": "Permission policy for this tool. Can be absent when none was set, which means always_allow.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (always_allow)"
              }
            ]
          }
        ]
      },
      {
        "name": "mcp_servers",
        "type": "array",
        "description": "",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (url)"
          },
          {
            "name": "name",
            "type": "string",
            "description": ""
          },
          {
            "name": "url",
            "type": "string",
            "description": ""
          }
        ]
      },
      {
        "name": "skills",
        "type": "array",
        "description": "",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (anthropic)"
          },
          {
            "name": "skill_id",
            "type": "string",
            "description": ""
          },
          {
            "name": "version",
            "type": "string",
            "description": ""
          }
        ]
      },
      {
        "name": "multiagent",
        "type": "object",
        "description": "Resolved multiagent orchestration configuration. Null when the agent is single-threaded.",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (coordinator)"
          },
          {
            "name": "agents",
            "type": "array",
            "description": "Full `agent` definitions the coordinator may spawn as session threads.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (agent)"
              },
              {
                "name": "id",
                "type": "string",
                "description": ""
              },
              {
                "name": "version",
                "type": "integer (int32)",
                "description": ""
              },
              {
                "name": "name",
                "type": "string",
                "description": ""
              },
              {
                "name": "description",
                "type": "string",
                "description": ""
              },
              {
                "name": "model",
                "type": "object",
                "description": "Model identifier and configuration."
              },
              {
                "name": "system",
                "type": "string",
                "description": ""
              },
              {
                "name": "tools",
                "type": "array",
                "description": ""
              },
              {
                "name": "mcp_servers",
                "type": "array",
                "description": ""
              },
              {
                "name": "skills",
                "type": "array",
                "description": ""
              },
              {
                "name": "execution_identity",
                "type": "object",
                "description": "Execution principal snapshotted from the agent at session creation. Always present; `&#123;\"type\": \"service_account\"&#125;` when runs carry no customer-named principal."
              }
            ]
          },
          {
            "name": "workflows",
            "type": "object",
            "description": "Whether the agent can start workflow runs.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (enabled)"
              },
              {
                "name": "inline_agents",
                "type": "object",
                "description": "Whether a run's plan can define inline agents, which are not saved."
              },
              {
                "name": "predefined_agents",
                "type": "array",
                "description": "Full `agent` definitions of the predefined agents, which are saved agents that a run's plan can use."
              }
            ]
          },
          {
            "name": "subagents",
            "type": "object",
            "description": "Whether the agent can spawn session threads.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (enabled)"
              },
              {
                "name": "inline_agents",
                "type": "object",
                "description": "Whether the agent can define inline agents, which are not saved, when it spawns session threads."
              },
              {
                "name": "predefined_agents",
                "type": "array",
                "description": "Full `agent` definitions of the predefined agents, which are saved agents that this agent can spawn as session threads."
              }
            ]
          },
          {
            "name": "advisor",
            "type": "object",
            "description": "Whether the session's primary thread can consult an advisor model.",
            "children": [
              {
                "name": "type",
                "type": "string",
                "description": " (enabled)"
              },
              {
                "name": "model",
                "type": "string",
                "description": "The advisor model id."
              }
            ]
          }
        ]
      },
      {
        "name": "execution_identity",
        "type": "object",
        "description": "Execution principal snapshotted from the agent at session creation. Always present; `&#123;\"type\": \"service_account\"&#125;` when runs carry no customer-named principal.",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (aws_role)"
          },
          {
            "name": "role_arn",
            "type": "string",
            "description": "The IAM role's ARN."
          }
        ]
      }
    ]
  },
  {
    "name": "budget",
    "type": "object",
    "description": "The session's budget after the update: the new budget when set or replaced, or null when the update removed it. Present only when the update changed the budget.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (limit)"
      },
      {
        "name": "max_list_cost",
        "type": "object",
        "description": "Maximum list cost the session may accrue. List price is used regardless of any negotiated discount, so the cap fires at or before the actual charge.",
        "children": [
          {
            "name": "currency",
            "type": "string",
            "description": "Uppercase ISO-4217 currency code. `USD` is the only currency currently supported; the accepted set is closed and grows only when a new currency is priced. (USD)"
          },
          {
            "name": "amount",
            "type": "string",
            "description": "Amount in minor units of the currency, as an integer decimal string with no leading zeros: \"2500\" is $25.00 and \"50\" is fifty cents. A string rather than a number so no float rounding is ever applied."
          }
        ]
      }
    ]
  },
  {
    "name": "content",
    "type": "array",
    "description": "Array of content blocks comprising the user message.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (text)"
      },
      {
        "name": "text",
        "type": "string",
        "description": "The text content."
      },
      {
        "name": "source",
        "type": "object",
        "description": "The source of the image data.",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (base64)"
          },
          {
            "name": "media_type",
            "type": "string",
            "description": "MIME type of the image (e.g., \"image/png\", \"image/jpeg\", \"image/gif\", \"image/webp\")."
          },
          {
            "name": "data",
            "type": "string",
            "description": "Base64-encoded image data."
          },
          {
            "name": "url",
            "type": "string",
            "description": "URL of the image to fetch."
          },
          {
            "name": "file_id",
            "type": "string",
            "description": "ID of a previously uploaded file."
          }
        ]
      },
      {
        "name": "title",
        "type": "string",
        "description": "The title of the document."
      },
      {
        "name": "context",
        "type": "string",
        "description": "Additional context about the document for the model."
      }
    ]
  },
  {
    "name": "deny_message",
    "type": "string",
    "description": "Optional message providing context for a 'deny' decision. Only allowed when result is 'deny'."
  },
  {
    "name": "description",
    "type": "string",
    "description": "What the agent should produce. Copied from the input event."
  },
  {
    "name": "error",
    "type": "object",
    "description": "An unknown or unexpected error occurred during session execution. A fallback variant; clients that don't recognize a new error code can match on `retry_status` and `message` alone.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (unknown_error)"
      },
      {
        "name": "message",
        "type": "string",
        "description": "Human-readable error description."
      },
      {
        "name": "retry_status",
        "type": "object",
        "description": "What the client should do next.",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (retrying)"
          }
        ]
      },
      {
        "name": "mcp_server_name",
        "type": "string",
        "description": "Name of the MCP server that failed to connect."
      },
      {
        "name": "vault_id",
        "type": "string",
        "description": "ID of the vault containing the affected credential."
      },
      {
        "name": "credential_id",
        "type": "string",
        "description": "ID of the affected credential."
      },
      {
        "name": "repository_url",
        "type": "string",
        "description": "URL of the repository that could not be cloned. Null when it could not be identified."
      },
      {
        "name": "event_id",
        "type": "string",
        "description": "The `id` of the event whose `content` holds the block. Null when the event is not known."
      },
      {
        "name": "content_index",
        "type": "integer (int32)",
        "description": "The block's zero-based position in that event's `content`. Null when the position is not known."
      }
    ]
  },
  {
    "name": "evaluated_permission",
    "type": "string",
    "description": "The server's permission decision for this call. allow: the call waits for the client to run the tool and send `user.custom_tool_result`. ask: the call waits for a `user.tool_confirmation` naming this event's id; if the client allows the call, it then runs the tool and sends `user.custom_tool_result` for the same id, and no new `agent.custom_tool_use` event comes for it. deny: the call is not for the client to run; the server closes it with an error result itself, and any result the client sends for this id has no effect. Can be absent, for example on events recorded before custom tools carried a permission policy. An absent value is not a decision, and the server may have refused the call: run such a call only once a `session.status_idle` lists its id in `stop_reason.event_ids`. If `evaluated_permission` is present, do not wait for an idle event. (allow, ask, deny)"
  },
  {
    "name": "evaluation",
    "type": "object",
    "description": "Which resolved permission_policy produced evaluated_permission: always_allow, always_ask, or auto (with the server's per-invocation judgement). Absent when evaluated_permission is absent, and when the server refused the call before any policy applied (for example, the tool was removed from the session); such a refusal has evaluated_permission deny.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (always_allow)"
      },
      {
        "name": "evaluated_permission",
        "type": "object",
        "description": "The server's judgement for this invocation.",
        "children": [
          {
            "name": "type",
            "type": "string",
            "description": " (allow)"
          },
          {
            "name": "reason_code",
            "type": "string",
            "description": "The judgement's grounds in registry-bound terms, for client branching and audit rather than end-user display. Open registry; currently \"indeterminate\" (no judgement was reached). Clients must tolerate values outside this set."
          }
        ]
      }
    ]
  },
  {
    "name": "explanation",
    "type": "string",
    "description": "Human-readable explanation of the verdict. For `needs_revision`, describes which criteria failed and why."
  },
  {
    "name": "input",
    "type": "object",
    "description": "Input parameters for the tool call."
  },
  {
    "name": "is_error",
    "type": "boolean",
    "description": "Whether the tool execution resulted in an error."
  },
  {
    "name": "iteration",
    "type": "integer (int32)",
    "description": "0-indexed revision cycle. 0 is the first evaluation; 1 is the re-evaluation after the first revision; etc."
  },
  {
    "name": "max_iterations",
    "type": "integer (int32)",
    "description": "Evaluate-then-revise cycles before giving up. Default 3, max 20."
  },
  {
    "name": "metadata",
    "type": "object",
    "description": "The session's full metadata bag after the update. Present when the update set non-empty metadata; absent when metadata was unchanged or cleared to empty."
  },
  {
    "name": "model_usage",
    "type": "object",
    "description": "Token usage for this model request.",
    "children": [
      {
        "name": "input_tokens",
        "type": "integer (int32)",
        "description": "Input tokens consumed by this request."
      },
      {
        "name": "output_tokens",
        "type": "integer (int32)",
        "description": "Output tokens generated by this request."
      },
      {
        "name": "cache_creation_input_tokens",
        "type": "integer (int32)",
        "description": "Tokens used to create prompt cache in this request."
      },
      {
        "name": "cache_read_input_tokens",
        "type": "integer (int32)",
        "description": "Tokens read from prompt cache in this request."
      },
      {
        "name": "speed",
        "type": "string",
        "description": "Inference speed tier this request actually ran at. Mirrors `usage.speed` on /v1/messages. Only present when the fast-mode beta is active. (standard, fast)"
      }
    ]
  },
  {
    "name": "phases",
    "type": "array",
    "description": "The phases that the run's plan declares, in the plan's order. Can be empty.",
    "children": [
      {
        "name": "id",
        "type": "string",
        "description": "Unique identifier for the phase."
      },
      {
        "name": "name",
        "type": "string",
        "description": "Name that the agent gave the phase, passed on as written."
      },
      {
        "name": "description",
        "type": "string",
        "description": "Description that the agent gave the phase, passed on as written, or `null` if it gave none."
      }
    ]
  },
  {
    "name": "processed_at",
    "type": "string (date-time)",
    "description": "Timestamp when the agent finished processing this message."
  },
  {
    "name": "result",
    "type": "string",
    "description": "The confirmation result: 'allow' or 'deny'. (allow, deny)"
  },
  {
    "name": "rubric",
    "type": "object",
    "description": "How to grade the outcome. File rubrics are currently resolved to their text content; clients should handle both variants.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (file)"
      },
      {
        "name": "file_id",
        "type": "string",
        "description": "ID of the rubric file."
      },
      {
        "name": "content",
        "type": "string",
        "description": "Rubric content. Plain text or markdown — the grader treats it as freeform text."
      }
    ]
  },
  {
    "name": "stop_details",
    "type": "object",
    "description": "Structured information about why the session stopped. `null` when there is nothing more to report.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (refusal)"
      },
      {
        "name": "category",
        "type": "string",
        "description": "The policy category that triggered the refusal, or `null` when there is no named category. New values can be added over time. (cyber, bio, frontier_llm, reasoning_extraction, general_harms, cryptanalysis)"
      },
      {
        "name": "explanation",
        "type": "string",
        "description": "Human-readable explanation of the refusal, or `null` when none is available. The wording can change, so do not parse it."
      }
    ]
  },
  {
    "name": "stop_reason",
    "type": "object",
    "description": "The agent completed its turn naturally and is ready for the next user message.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (end_turn)"
      },
      {
        "name": "event_ids",
        "type": "array",
        "description": "The ids of events the agent is blocked on. Resolving fewer than all re-emits `session.status_idle` with the remainder. If the session has `async_tools` enabled, it can go to `running` first, and the next idle event can list other ids. Several idle events can list the same id, so execute each call only once."
      }
    ]
  },
  {
    "name": "title",
    "type": "string",
    "description": "The session's new title. Present only when the update changed it."
  },
  {
    "name": "type",
    "type": "string",
    "description": " (user.message)"
  },
  {
    "name": "usage",
    "type": "object",
    "description": "Aggregate token usage for this evaluation cycle. Sums across all grader model requests within the cycle.",
    "children": [
      {
        "name": "input_tokens",
        "type": "integer (int32)",
        "description": "Input tokens consumed by this request."
      },
      {
        "name": "output_tokens",
        "type": "integer (int32)",
        "description": "Output tokens generated by this request."
      },
      {
        "name": "cache_creation_input_tokens",
        "type": "integer (int32)",
        "description": "Tokens used to create prompt cache in this request."
      },
      {
        "name": "cache_read_input_tokens",
        "type": "integer (int32)",
        "description": "Tokens read from prompt cache in this request."
      },
      {
        "name": "speed",
        "type": "string",
        "description": "Inference speed tier this request actually ran at. Mirrors `usage.speed` on /v1/messages. Only present when the fast-mode beta is active. (standard, fast)"
      }
    ]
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-session_id"><code>session_id</code></a></td>
    <td><a href="#parameter-order"><code>order</code></a>, <a href="#parameter-types[]"><code>types[]</code></a>, <a href="#parameter-created_at[gte]"><code>created_at[gte]</code></a>, <a href="#parameter-created_at[gt]"><code>created_at[gt]</code></a>, <a href="#parameter-created_at[lte]"><code>created_at[lte]</code></a>, <a href="#parameter-created_at[lt]"><code>created_at[lt]</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#send"><CopyableCode code="send" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-session_id"><code>session_id</code></a>, <a href="#parameter-events"><code>events</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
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
<tr id="parameter-session_id">
    <td><CopyableCode code="session_id" /></td>
    <td><code>string</code></td>
    <td> (example: sesn_011CZkZAtmR3yMPDzynEDxu7)</td>
</tr>
<tr id="parameter-anthropic-workspace-id">
    <td><CopyableCode code="anthropic-workspace-id" /></td>
    <td><code>string</code></td>
    <td>Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)</td>
</tr>
<tr id="parameter-created_at[gt]">
    <td><CopyableCode code="created_at[gt]" /></td>
    <td><code>string (date-time)</code></td>
    <td>Return events created after this time (exclusive). Compared against the event's `processed_at` value.</td>
</tr>
<tr id="parameter-created_at[gte]">
    <td><CopyableCode code="created_at[gte]" /></td>
    <td><code>string (date-time)</code></td>
    <td>Return events created at or after this time (inclusive). Compared against the event's `processed_at` value.</td>
</tr>
<tr id="parameter-created_at[lt]">
    <td><CopyableCode code="created_at[lt]" /></td>
    <td><code>string (date-time)</code></td>
    <td>Return events created before this time (exclusive). Compared against the event's `processed_at` value.</td>
</tr>
<tr id="parameter-created_at[lte]">
    <td><CopyableCode code="created_at[lte]" /></td>
    <td><code>string (date-time)</code></td>
    <td>Return events created at or before this time (inclusive). Compared against the event's `processed_at` value.</td>
</tr>
<tr id="parameter-order">
    <td><CopyableCode code="order" /></td>
    <td><code>string</code></td>
    <td>Sort direction for results, ordered by the event's `processed_at`. Defaults to `asc` (chronological).</td>
</tr>
<tr id="parameter-types[]">
    <td><CopyableCode code="types[]" /></td>
    <td><code>array</code></td>
    <td>Filter by event type. Values match the `type` field on returned events (for example, `user.message` or `agent.tool_use`). Omit to return all event types.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Successful response (OK)

```sql
SELECT
id,
name,
custom_tool_use_id,
from_session_thread_id,
mcp_tool_use_id,
model_request_start_id,
outcome_evaluation_start_id,
outcome_id,
phase_started_id,
session_thread_id,
to_session_thread_id,
tool_use_id,
workflow_run_id,
workflow_run_phase_id,
agent_name,
from_agent_name,
mcp_server_name,
to_agent_name,
agent,
budget,
content,
deny_message,
description,
error,
evaluated_permission,
evaluation,
explanation,
input,
is_error,
iteration,
max_iterations,
metadata,
model_usage,
phases,
processed_at,
result,
rubric,
stop_details,
stop_reason,
title,
type,
usage
FROM anthropic.sessions.events
WHERE session_id = '{{ session_id }}' -- required
AND order = '{{ order }}'
AND "types[]" = '{{ types[] }}'
AND "created_at[gte]" = '{{ created_at[gte] }}'
AND "created_at[gt]" = '{{ created_at[gt] }}'
AND "created_at[lte]" = '{{ created_at[lte] }}'
AND "created_at[lt]" = '{{ created_at[lt] }}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

<Tabs
    defaultValue="send"
    values={[
        { label: 'send', value: 'send' }
    ]}
>
<TabItem value="send">

Successful response (OK)

```sql
EXEC anthropic.sessions.events.send 
@session_id='{{ session_id }}' --required, 
@anthropic-workspace-id='{{ anthropic-workspace-id }}'
@@json=
'{
"events": "{{ events }}"
}'
;
```
</TabItem>
</Tabs>
