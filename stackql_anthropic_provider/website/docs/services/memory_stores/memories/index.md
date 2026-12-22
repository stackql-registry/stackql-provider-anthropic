---
title: memories
hide_title: false
hide_table_of_contents: false
keywords:
  - memories
  - memory_stores
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the memories resource in the anthropic memory_stores service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists a <code>memories</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="memories" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.memory_stores.memories" /></td></tr>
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

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "The unique ID of the memory (`mem_...`). It stays the same when the memory's path changes.<br /><br />To retrieve, update, or delete the memory, pass this ID."
  },
  {
    "name": "memory_store_id",
    "type": "string",
    "description": "ID of the memory store this memory belongs to (a `memstore_...` value)."
  },
  {
    "name": "memory_version_id",
    "type": "string",
    "description": "The ID of the memory version that holds the memory's current content (`memver_...`).<br /><br />Memory versions don't have a flag that marks the latest one. Compare their IDs with this field instead.<br /><br />See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory#audit-memory-changes) to learn more about memory versions."
  },
  {
    "name": "content",
    "type": "string",
    "description": "The memory's UTF-8 text content, or `null` when the response uses `view=basic`.<br /><br />The maximum size is 100 kB (102,400 bytes)."
  },
  {
    "name": "content_sha256",
    "type": "string",
    "description": "Lowercase hex SHA-256 digest of the UTF-8 `content` bytes (64 characters). The server applies no normalization, so clients can compute the same hash locally for staleness checks and as the value for a `content_sha256` precondition on update. Always populated, regardless of `view`."
  },
  {
    "name": "content_size_bytes",
    "type": "integer (int32)",
    "description": "The size of the memory's `content` in UTF-8 bytes. It is set regardless of `view`."
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When this memory was created, in RFC 3339 format."
  },
  {
    "name": "path",
    "type": "string",
    "description": "Hierarchical path of the memory within the store, e.g. `/projects/foo/notes.md`. Always starts with `/`. Paths are case-sensitive and unique within a store. Maximum 1,024 bytes."
  },
  {
    "name": "type",
    "type": "string",
    "description": " (memory)"
  },
  {
    "name": "updated_at",
    "type": "string (date-time)",
    "description": "When the memory was last changed, in RFC 3339.<br /><br />To find out who made the change, look at `created_by` on the memory version that `memory_version_id` references."
  }
]} />
</TabItem>
<TabItem value="list">

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "The unique ID of the memory (`mem_...`). It stays the same when the memory's path changes.<br /><br />To retrieve, update, or delete the memory, pass this ID."
  },
  {
    "name": "memory_store_id",
    "type": "string",
    "description": "ID of the memory store this memory belongs to (a `memstore_...` value)."
  },
  {
    "name": "memory_version_id",
    "type": "string",
    "description": "The ID of the memory version that holds the memory's current content (`memver_...`).<br /><br />Memory versions don't have a flag that marks the latest one. Compare their IDs with this field instead.<br /><br />See the [memory guide](https://platform.claude.com/docs/en/managed-agents/memory#audit-memory-changes) to learn more about memory versions."
  },
  {
    "name": "content",
    "type": "string",
    "description": "The memory's UTF-8 text content, or `null` when the response uses `view=basic`.<br /><br />The maximum size is 100 kB (102,400 bytes)."
  },
  {
    "name": "content_sha256",
    "type": "string",
    "description": "Lowercase hex SHA-256 digest of the UTF-8 `content` bytes (64 characters). The server applies no normalization, so clients can compute the same hash locally for staleness checks and as the value for a `content_sha256` precondition on update. Always populated, regardless of `view`."
  },
  {
    "name": "content_size_bytes",
    "type": "integer (int32)",
    "description": "The size of the memory's `content` in UTF-8 bytes. It is set regardless of `view`."
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When this memory was created, in RFC 3339 format."
  },
  {
    "name": "path",
    "type": "string",
    "description": "Hierarchical path of the memory within the store, e.g. `/projects/foo/notes.md`. Always starts with `/`. Paths are case-sensitive and unique within a store. Maximum 1,024 bytes."
  },
  {
    "name": "type",
    "type": "string",
    "description": " (memory)"
  },
  {
    "name": "updated_at",
    "type": "string (date-time)",
    "description": "When the memory was last changed, in RFC 3339.<br /><br />To find out who made the change, look at `created_by` on the memory version that `memory_version_id` references."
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
    <td><a href="#parameter-memory_store_id"><code>memory_store_id</code></a>, <a href="#parameter-memory_id"><code>memory_id</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-memory_store_id"><code>memory_store_id</code></a></td>
    <td><a href="#parameter-path_prefix"><code>path_prefix</code></a>, <a href="#parameter-depth"><code>depth</code></a>, <a href="#parameter-view"><code>view</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-memory_store_id"><code>memory_store_id</code></a>, <a href="#parameter-path"><code>path</code></a>, <a href="#parameter-content"><code>content</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-memory_store_id"><code>memory_store_id</code></a>, <a href="#parameter-memory_id"><code>memory_id</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td></td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-memory_store_id"><code>memory_store_id</code></a>, <a href="#parameter-memory_id"><code>memory_id</code></a></td>
    <td><a href="#parameter-expected_content_sha256"><code>expected_content_sha256</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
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
<tr id="parameter-memory_id">
    <td><CopyableCode code="memory_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the memory to delete (`mem_...`).</td>
</tr>
<tr id="parameter-memory_store_id">
    <td><CopyableCode code="memory_store_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the memory store that holds the memory (`memstore_...`).</td>
</tr>
<tr id="parameter-anthropic-workspace-id">
    <td><CopyableCode code="anthropic-workspace-id" /></td>
    <td><code>string</code></td>
    <td>Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)</td>
</tr>
<tr id="parameter-depth">
    <td><CopyableCode code="depth" /></td>
    <td><code>integer (int32)</code></td>
    <td>How far below `path_prefix` to list. Defaults to `0`, which lists every memory below the prefix.  Pass `1` to list only the direct children. Deeper memories are then grouped into `memory_prefix` items.</td>
</tr>
<tr id="parameter-expected_content_sha256">
    <td><CopyableCode code="expected_content_sha256" /></td>
    <td><code>string</code></td>
    <td>Delete the memory only if its current `content_sha256` equals this value, given as 64 lowercase hexadecimal characters. Omit it to delete unconditionally.  If the hashes differ, the request fails with HTTP status 409 and nothing is deleted.</td>
</tr>
<tr id="parameter-path_prefix">
    <td><CopyableCode code="path_prefix" /></td>
    <td><code>string</code></td>
    <td>Return only memories whose path starts with this prefix, such as `/notes/`. This value appears in request URLs. Do not include secrets or personally identifiable information.  Omit it to list the whole store. The prefix must end with `/` and matches whole segments, so `/notes/` matches `/notes/todo.md` but not `/notes-archive/todo.md`.</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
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

Successful response (OK)

```sql
SELECT
id,
memory_store_id,
memory_version_id,
content,
content_sha256,
content_size_bytes,
created_at,
path,
type,
updated_at
FROM anthropic.memory_stores.memories
WHERE memory_store_id = '{{ memory_store_id }}' -- required
AND memory_id = '{{ memory_id }}' -- required
AND view = '{{ view }}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
<TabItem value="list">

Successful response (OK)

```sql
SELECT
id,
memory_store_id,
memory_version_id,
content,
content_sha256,
content_size_bytes,
created_at,
path,
type,
updated_at
FROM anthropic.memory_stores.memories
WHERE memory_store_id = '{{ memory_store_id }}' -- required
AND path_prefix = '{{ path_prefix }}'
AND depth = '{{ depth }}'
AND view = '{{ view }}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

No description available.

```sql
INSERT INTO anthropic.memory_stores.memories (
path,
content,
memory_store_id,
view,
"anthropic-workspace-id"
)
SELECT 
'{{ path }}' /* required */,
'{{ content }}' /* required */,
'{{ memory_store_id }}',
'{{ view }}',
'{{ anthropic-workspace-id }}'
RETURNING
id,
memory_store_id,
memory_version_id,
content,
content_sha256,
content_size_bytes,
created_at,
path,
type,
updated_at
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: memories
  props:
    - name: memory_store_id
      value: "{{ memory_store_id }}"
      description: Required parameter for the memories resource.
    - name: path
      value: "{{ path }}"
      description: |
        The path of the new memory, such as \`/projects/foo/notes.md\`. Paths are case-sensitive.
        A path starts with \`/\` and has 1 to 20 segments. A segment can't be empty and can't be \`.\` or \`..\`. A path can't contain control characters, format characters, or the line and paragraph separators U+2028 and U+2029. It must be in Unicode Normalization Form C and at most 1,024 bytes long.
    - name: content
      value: "{{ content }}"
      description: |
        The UTF-8 text content of the new memory. Pass \`""\` to create an empty memory.
        The maximum size is 100 kB (102,400 bytes).
    - name: view
      value: "{{ view }}"
    - name: anthropic-workspace-id
      value: "{{ anthropic-workspace-id }}"
      description: Optional header to select the Workspace for this request. The value is a Workspace ID (for example, \`wrkspc_011CZkZaBF1tNoB5wlCeusgy\`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)
      description: Optional header to select the Workspace for this request. The value is a Workspace ID (for example, \`wrkspc_011CZkZaBF1tNoB5wlCeusgy\`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

No description available.

```sql
UPDATE anthropic.memory_stores.memories
SET 
content = '{{ content }}',
path = '{{ path }}',
precondition = '{{ precondition }}'
WHERE 
memory_store_id = '{{ memory_store_id }}' --required
WHERE memory_id = '{{ memory_id }}' --required
AND view = '{{ view}}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id}}'
RETURNING
id,
memory_store_id,
memory_version_id,
content,
content_sha256,
content_size_bytes,
created_at,
path,
type,
updated_at;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

No description available.

```sql
DELETE FROM anthropic.memory_stores.memories
WHERE memory_store_id = '{{ memory_store_id }}' --required
AND memory_id = '{{ memory_id }}' --required
AND expected_content_sha256 = '{{ expected_content_sha256 }}'
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>
