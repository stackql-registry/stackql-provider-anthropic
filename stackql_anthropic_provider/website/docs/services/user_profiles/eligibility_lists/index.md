---
title: eligibility_lists
hide_title: false
hide_table_of_contents: false
keywords:
  - eligibility_lists
  - user_profiles
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the eligibility_lists resource in the anthropic user_profiles service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists an <code>eligibility_lists</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="eligibility_lists" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.user_profiles.eligibility_lists" /></td></tr>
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
    "description": "Unique identifier for this version, prefixed `elst_`. Each version of a list has a new one."
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When Anthropic published this version, in RFC 3339 format."
  },
  {
    "name": "file",
    "type": "object",
    "description": "The length and hash of this version's file, for checking a downloaded copy.",
    "children": [
      {
        "name": "size_bytes",
        "type": "integer (int32)",
        "description": "The file's length in bytes."
      },
      {
        "name": "sha256",
        "type": "string",
        "description": "The SHA-256 of the file's bytes, as 64 lowercase hexadecimal characters."
      }
    ]
  },
  {
    "name": "policy",
    "type": "string",
    "description": "The policy attestation key that names this version's list."
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type. Always `eligibility_list`. (eligibility_list)"
  }
]} />
</TabItem>
<TabItem value="list">

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "Unique identifier for this version, prefixed `elst_`. Each version of a list has a new one."
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When Anthropic published this version, in RFC 3339 format."
  },
  {
    "name": "file",
    "type": "object",
    "description": "The length and hash of this version's file, for checking a downloaded copy.",
    "children": [
      {
        "name": "size_bytes",
        "type": "integer (int32)",
        "description": "The file's length in bytes."
      },
      {
        "name": "sha256",
        "type": "string",
        "description": "The SHA-256 of the file's bytes, as 64 lowercase hexadecimal characters."
      }
    ]
  },
  {
    "name": "policy",
    "type": "string",
    "description": "The policy attestation key that names this version's list."
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type. Always `eligibility_list`. (eligibility_list)"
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
    <td><a href="#parameter-eligibility_list_id"><code>eligibility_list_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Read one version of an eligibility list. Only platforms that Anthropic has approved for this can call it.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-policy"><code>policy</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>List the versions of the eligibility list that `policy` names, newest first. To learn whether the newest version has changed from the one you hold, send `limit=1` and compare the `id`. Only platforms that Anthropic has approved for this can call it.</td>
</tr>
<tr>
    <td><a href="#download"><CopyableCode code="download" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-eligibility_list_id"><code>eligibility_list_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Download the file of one version of an eligibility list. Compare the copy's length and SHA-256 with the version's `file.size_bytes` and `file.sha256`, and download again if either differs. Only platforms that Anthropic has approved for this can call it.</td>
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
<tr id="parameter-eligibility_list_id">
    <td><CopyableCode code="eligibility_list_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the version whose file to download (`elst_...`). (example: elst_011CZkZEw1jJdr7oATSiWoB2)</td>
</tr>
<tr id="parameter-policy">
    <td><CopyableCode code="policy" /></td>
    <td><code>string</code></td>
    <td>The policy attestation key that names the list. A value that names no list returns no versions. (example: efs_edc_20261119)</td>
</tr>
<tr id="parameter-anthropic-workspace-id">
    <td><CopyableCode code="anthropic-workspace-id" /></td>
    <td><code>string</code></td>
    <td>Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)</td>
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

Read one version of an eligibility list. Only platforms that Anthropic has approved for this can call it.

```sql
SELECT
id,
created_at,
file,
policy,
type
FROM anthropic.user_profiles.eligibility_lists
WHERE eligibility_list_id = '{{ eligibility_list_id }}' -- required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
<TabItem value="list">

List the versions of the eligibility list that `policy` names, newest first. To learn whether the newest version has changed from the one you hold, send `limit=1` and compare the `id`. Only platforms that Anthropic has approved for this can call it.

```sql
SELECT
id,
created_at,
file,
policy,
type
FROM anthropic.user_profiles.eligibility_lists
WHERE policy = '{{ policy }}' -- required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

<Tabs
    defaultValue="download"
    values={[
        { label: 'download', value: 'download' }
    ]}
>
<TabItem value="download">

Download the file of one version of an eligibility list. Compare the copy's length and SHA-256 with the version's `file.size_bytes` and `file.sha256`, and download again if either differs. Only platforms that Anthropic has approved for this can call it.

```sql
EXEC anthropic.user_profiles.eligibility_lists.download 
@eligibility_list_id='{{ eligibility_list_id }}' --required, 
@anthropic-workspace-id='{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>
