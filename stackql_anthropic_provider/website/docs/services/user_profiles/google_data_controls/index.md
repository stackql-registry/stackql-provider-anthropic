---
title: google_data_controls
hide_title: false
hide_table_of_contents: false
keywords:
  - google_data_controls
  - user_profiles
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the google_data_controls resource in the anthropic user_profiles service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists a <code>google_data_controls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="google_data_controls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.user_profiles.google_data_controls" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "user_profile_id",
    "type": "string",
    "description": "The ID of the user profile that these controls belong to (`uprof_...`)."
  },
  {
    "name": "bucket_label_value",
    "type": "string",
    "description": "The label value that every bucket set up for this profile must have. It never changes."
  },
  {
    "name": "cmek",
    "type": "object",
    "description": "The customer-managed encryption key control: the key in the end customer's Google Cloud KMS that is set for each region.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (disabled)"
      },
      {
        "name": "retired_keys",
        "type": "array",
        "description": "Keys that a region has retired, earliest `expires_at` first.",
        "children": [
          {
            "name": "external_key_id",
            "type": "string",
            "description": "The ID of the retired External Key (`ekey_...`)."
          },
          {
            "name": "region",
            "type": "string",
            "description": "The code of the region that retired the key."
          },
          {
            "name": "expires_at",
            "type": "string (date-time)",
            "description": "When this entry is removed, in RFC 3339 format."
          }
        ]
      },
      {
        "name": "external_key_ids",
        "type": "object",
        "description": "The ID of the External Key configured for each region (`ekey_...`), keyed by region code. A region with no key is left out."
      },
      {
        "name": "status",
        "type": "object",
        "description": "Each region's status for the control, keyed by region code. A region that your organization is not offered may have no entry, and Anthropic may add regions."
      }
    ]
  },
  {
    "name": "storage",
    "type": "object",
    "description": "The customer-owned storage control: the end customer's Cloud Storage bucket that is set for each region.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (disabled)"
      },
      {
        "name": "retired_buckets",
        "type": "array",
        "description": "Buckets that a region has retired, earliest `expires_at` first.",
        "children": [
          {
            "name": "project_number",
            "type": "string",
            "description": "The number of the Google Cloud project that holds the bucket, in decimal."
          },
          {
            "name": "bucket_name",
            "type": "string",
            "description": "The bucket's Cloud Storage name."
          },
          {
            "name": "region",
            "type": "string",
            "description": "The code of the region that retired the bucket."
          },
          {
            "name": "expires_at",
            "type": "string (date-time)",
            "description": "When this entry is removed, in RFC 3339 format."
          }
        ]
      },
      {
        "name": "buckets",
        "type": "object",
        "description": "The bucket configured for each region, keyed by region code. A region with no bucket is left out."
      },
      {
        "name": "status",
        "type": "object",
        "description": "Each region's status for the control, keyed by region code. A region that your organization is not offered may have no entry, and Anthropic may add regions."
      }
    ]
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type. Always `google_managed_data_controls`. (google_managed_data_controls)"
  },
  {
    "name": "updated_at",
    "type": "string (date-time)",
    "description": "When an update last changed a control, or a region's status last changed, in RFC 3339 format. A region that starts or stops reading `suspended`, a change to `last_checked_at` alone, and the removal of a retired entry do not count."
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
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Get the profile's encryption keys and storage buckets for Claude on Google Cloud's Agent Platform, with each region's status.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Turn a control on or off, or change the key or bucket set for a region. Controls and regions that you leave out stay as they are.</td>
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
<tr id="parameter-user_profile_id">
    <td><CopyableCode code="user_profile_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the user profile whose Google-managed data controls to update (`uprof_...`). (example: uprof_011CZkZCu8hGbp5mYRQgUmz9)</td>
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
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Get the profile's encryption keys and storage buckets for Claude on Google Cloud's Agent Platform, with each region's status.

```sql
SELECT
user_profile_id,
bucket_label_value,
cmek,
storage,
type,
updated_at
FROM anthropic.user_profiles.google_data_controls
WHERE user_profile_id = '{{ user_profile_id }}' -- required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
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

Turn a control on or off, or change the key or bucket set for a region. Controls and regions that you leave out stay as they are.

```sql
UPDATE anthropic.user_profiles.google_data_controls
SET 
cmek = '{{ cmek }}',
storage = '{{ storage }}'
WHERE 
user_profile_id = '{{ user_profile_id }}' --required
WHERE "anthropic-workspace-id" = '{{ anthropic-workspace-id}}'
RETURNING
user_profile_id,
bucket_label_value,
cmek,
storage,
type,
updated_at;
```
</TabItem>
</Tabs>
