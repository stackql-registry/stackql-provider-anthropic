---
title: user_profiles
hide_title: false
hide_table_of_contents: false
keywords:
  - user_profiles
  - user_profiles
  - anthropic
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the user_profiles resource in the anthropic user_profiles service using SQL"
custom_edit_url: null
image: /img/stackql-anthropic-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import SchemaTable from '@site/src/components/SchemaTable/SchemaTable';

Creates, updates, deletes, gets or lists a <code>user_profiles</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="user_profiles" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="anthropic.user_profiles.user_profiles" /></td></tr>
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
    "description": "Unique identifier for this user profile, prefixed `uprof_`."
  },
  {
    "name": "name",
    "type": "string",
    "description": "Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one."
  },
  {
    "name": "access_type",
    "type": "string",
    "description": "How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header. (application, passthrough)"
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When this user profile was created, in RFC 3339 format."
  },
  {
    "name": "enforcement_actions",
    "type": "array",
    "description": "The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (restriction)"
      },
      {
        "name": "id",
        "type": "string",
        "description": "The action's ID (`enac_...`), stable while the action is open."
      },
      {
        "name": "reason",
        "type": "string",
        "description": "Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`. (unsupported_region, fraud_or_abuse, high_harm, usage_policy_violation, account_compromise, unspecified)"
      },
      {
        "name": "action",
        "type": "string",
        "description": "The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted. (verify)"
      },
      {
        "name": "opened_at",
        "type": "string (date-time)",
        "description": "When Anthropic opened the action, in RFC 3339 format."
      },
      {
        "name": "expires_at",
        "type": "string (date-time)",
        "description": "When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`."
      }
    ]
  },
  {
    "name": "enforcement_status",
    "type": "string",
    "description": "Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers. (unrestricted, pending, restricted, banned)"
  },
  {
    "name": "external_user_details",
    "type": "object",
    "description": "Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.",
    "children": [
      {
        "name": "reference_id",
        "type": "string",
        "description": "The platform's own reference for the entity. `null` until the platform supplies one."
      },
      {
        "name": "onboarded_at",
        "type": "string (date-time)",
        "description": "When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one."
      },
      {
        "name": "account_status",
        "type": "string",
        "description": "The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one. (active, suspended, blocked)"
      },
      {
        "name": "entity_type",
        "type": "string",
        "description": "What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one. (individual, business, non_profit, government)"
      },
      {
        "name": "country",
        "type": "string",
        "description": "The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one."
      },
      {
        "name": "name_hash",
        "type": "string",
        "description": "The platform-computed hash of the entity's name. `null` until the platform supplies one."
      },
      {
        "name": "email_hash",
        "type": "string",
        "description": "The platform-computed hash of the entity's email address. `null` until the platform supplies one."
      }
    ]
  },
  {
    "name": "metadata",
    "type": "object",
    "description": "Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars."
  },
  {
    "name": "programs",
    "type": "object",
    "description": "The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.",
    "children": [
      {
        "name": "cyber",
        "type": "object",
        "description": "The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.",
        "children": [
          {
            "name": "status",
            "type": "string",
            "description": "`active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `&#123;&#125;` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined. (active, pending, rejected)"
          },
          {
            "name": "tiers",
            "type": "object",
            "description": "The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `&#123;&#125;`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize."
          },
          {
            "name": "requirements",
            "type": "object",
            "description": "What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `&#123;&#125;`.",
            "children": [
              {
                "name": "data_retention",
                "type": "boolean",
                "description": "Whether Anthropic must be able to retain the request's inference data."
              },
              {
                "name": "human_review",
                "type": "boolean",
                "description": "Whether Anthropic personnel must be allowed to review the data retained from the request."
              }
            ]
          }
        ]
      },
      {
        "name": "efs",
        "type": "object",
        "description": "The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.",
        "children": [
          {
            "name": "status",
            "type": "string",
            "description": "Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`. (active, pending, rejected)"
          },
          {
            "name": "features",
            "type": "object",
            "description": "The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize."
          }
        ]
      }
    ]
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type. Always `user_profile`. (user_profile)"
  },
  {
    "name": "updated_at",
    "type": "string (date-time)",
    "description": "When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp."
  }
]} />
</TabItem>
<TabItem value="list">

Successful response (OK)

<SchemaTable fields={[
  {
    "name": "id",
    "type": "string",
    "description": "Unique identifier for this user profile, prefixed `uprof_`."
  },
  {
    "name": "name",
    "type": "string",
    "description": "Real-world name of the entity this profile represents (company or individual). For a company the platform resells Claude access to (`access_type` `passthrough`) this is that company's name. `null` until the platform supplies one."
  },
  {
    "name": "access_type",
    "type": "string",
    "description": "How the platform uses the API for this entity: `application` (default) or `passthrough`. Absent under the legacy `user-profiles-2026-03-24` beta header. (application, passthrough)"
  },
  {
    "name": "created_at",
    "type": "string (date-time)",
    "description": "When this user profile was created, in RFC 3339 format."
  },
  {
    "name": "enforcement_actions",
    "type": "array",
    "description": "The enforcement actions open on this profile; empty when none is open. Absent under the `user-profiles-2026-09-04` and earlier beta headers.",
    "children": [
      {
        "name": "type",
        "type": "string",
        "description": " (restriction)"
      },
      {
        "name": "id",
        "type": "string",
        "description": "The action's ID (`enac_...`), stable while the action is open."
      },
      {
        "name": "reason",
        "type": "string",
        "description": "Why Anthropic placed the limit: `unsupported_region`, `fraud_or_abuse`, `high_harm`, `usage_policy_violation`, `account_compromise` or `unspecified`. (unsupported_region, fraud_or_abuse, high_harm, usage_policy_violation, account_compromise, unspecified)"
      },
      {
        "name": "action",
        "type": "string",
        "description": "The next step on the action: `verify` or `null`. `verify`: the end user can clear it now by passing an identity check. `null`: there is nothing the end user can do now to clear it, including while Anthropic reviews an identity check the end user submitted. (verify)"
      },
      {
        "name": "opened_at",
        "type": "string (date-time)",
        "description": "When Anthropic opened the action, in RFC 3339 format."
      },
      {
        "name": "expires_at",
        "type": "string (date-time)",
        "description": "When the action ends on its own, in RFC 3339 format; it stops showing once this time has passed. `null` when it has no end date, and always `null` when `reason` is `account_compromise`."
      }
    ]
  },
  {
    "name": "enforcement_status",
    "type": "string",
    "description": "Anthropic's enforcement status of this profile, from its open enforcement actions and any identity check under review, by the first rule that applies: `banned` while any open action is a `ban`; `pending` while a restriction that an identity check can clear is open, the end user has submitted that check, Anthropic's review of it has not ended, and no open action's `reason` is `account_compromise`; `restricted` while any action is open; `unrestricted` while none is. Absent under the `user-profiles-2026-09-04` and earlier beta headers. (unrestricted, pending, restricted, banned)"
  },
  {
    "name": "external_user_details",
    "type": "object",
    "description": "Details about the entity this profile represents, as the platform states them; not verified by Anthropic. Every field is present, `null` until the platform supplies a value. Absent under the legacy `user-profiles-2026-03-24` and `user-profiles-2026-08-18` beta headers, which serve `reference_id` as the top-level `external_id` and, under `user-profiles-2026-08-18`, `onboarded_at` as `external_user_onboarded_at`.",
    "children": [
      {
        "name": "reference_id",
        "type": "string",
        "description": "The platform's own reference for the entity. `null` until the platform supplies one."
      },
      {
        "name": "onboarded_at",
        "type": "string (date-time)",
        "description": "When the entity opened its account with the platform, as stated by the platform, in RFC 3339 format (UTC). `null` until the platform supplies one."
      },
      {
        "name": "account_status",
        "type": "string",
        "description": "The status of the entity's account on the platform: `active`, `suspended` or `blocked`. `null` until the platform supplies one. (active, suspended, blocked)"
      },
      {
        "name": "entity_type",
        "type": "string",
        "description": "What kind of entity the profile represents: `individual`, `business`, `non_profit` or `government`. `null` until the platform supplies one. (individual, business, non_profit, government)"
      },
      {
        "name": "country",
        "type": "string",
        "description": "The country the platform associates with the entity, as an ISO 3166-1 alpha-2 code. `null` until the platform supplies one."
      },
      {
        "name": "name_hash",
        "type": "string",
        "description": "The platform-computed hash of the entity's name. `null` until the platform supplies one."
      },
      {
        "name": "email_hash",
        "type": "string",
        "description": "The platform-computed hash of the entity's email address. `null` until the platform supplies one."
      }
    ]
  },
  {
    "name": "metadata",
    "type": "object",
    "description": "Arbitrary key-value metadata. Maximum 16 pairs, keys up to 64 chars, values up to 512 chars."
  },
  {
    "name": "programs",
    "type": "object",
    "description": "The profile's standing in each Anthropic program, such as the Cyber Verification Program. Present when the request sends no user-profiles beta header; absent under the `user-profiles-2026-09-04` and earlier beta headers, which serve `trust_grants` instead.",
    "children": [
      {
        "name": "cyber",
        "type": "object",
        "description": "The profile's standing in the Cyber Verification Program. `null` when the profile has no status in it. Only retrieving the profile gives the full answer: a list or update response can show `null`, or a status other than `active`, for a profile that reads `active` when retrieved.",
        "children": [
          {
            "name": "status",
            "type": "string",
            "description": "`active` when at least one tier is `active`, or when the profile has the program's access to earlier models. That access is not a tier: a profile that has it alone reads `active` with every tier `inactive`, or with `tiers` `&#123;&#125;` on a response that does not report tiers. When nothing is `active`, `pending` means that an application or enrollment is under review, or that what Anthropic approved does not yet apply to this profile, and `rejected` means that the application or enrollment was declined. (active, pending, rejected)"
          },
          {
            "name": "tiers",
            "type": "object",
            "description": "The program's tiers, keyed by tier: `a` (Specialized Access), `b` (Red Team Access) and `c` (Defense Access). A response reports either every tier or none. When it reports them, as retrieving the profile normally does, every tier has a key, whether or not it applies to the profile. When it does not, as in the list of user profiles, `tiers` is `&#123;&#125;`, which does not mean that the tiers are inactive. No tier implies another, so read the tier you need. Anthropic may add tiers; ignore a key you do not recognize."
          },
          {
            "name": "requirements",
            "type": "object",
            "description": "What a request that names the profile must allow to get the relaxed safeguards of every `active` tier. `null` when no tier is `active`, and wherever `tiers` is `&#123;&#125;`.",
            "children": [
              {
                "name": "data_retention",
                "type": "boolean",
                "description": "Whether Anthropic must be able to retain the request's inference data."
              },
              {
                "name": "human_review",
                "type": "boolean",
                "description": "Whether Anthropic personnel must be allowed to review the data retained from the request."
              }
            ]
          }
        ]
      },
      {
        "name": "efs",
        "type": "object",
        "description": "The profile's standing in Enterprise Frontier Safeguards. `null` unless the platform's attestation for the program is in place on this profile, or the entity it represents has applied to the program. A list of user profiles does not report this program: there it reads `null` for every profile, so retrieve the profile to read it.",
        "children": [
          {
            "name": "status",
            "type": "string",
            "description": "Anthropic's decision on the entity the profile represents: `pending` while it is awaited, `active` once Anthropic has approved the entity for the program, or `rejected` once Anthropic has declined or has removed the entity from the program. `active` does not mean that any one feature is approved: read the feature you need in `features`. (active, pending, rejected)"
          },
          {
            "name": "features",
            "type": "object",
            "description": "The program's features, keyed by feature: `data_retention_exemption` (use of models that normally require data retention, without the data being retained), `cmek` (customer-managed encryption keys) and `storage` (customer-owned storage). Every feature that the caller's organization may read has a key, whether or not it is approved; a missing key does not mean that the feature is inactive. Anthropic may add features; ignore a key you do not recognize."
          }
        ]
      }
    ]
  },
  {
    "name": "type",
    "type": "string",
    "description": "Object type. Always `user_profile`. (user_profile)"
  },
  {
    "name": "updated_at",
    "type": "string (date-time)",
    "description": "When this user profile was last modified, in RFC 3339 format. It normally also updates shortly after Anthropic gives the profile an approval or withdraws one. Other changes to the statuses that Anthropic reports do not always update it, so read the status itself rather than watching this timestamp."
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
    <td>Get a user profile by ID to check the details stored for it.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles) for how to set up and manage profiles.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-order"><code>order</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-enforcement_status[]"><code>enforcement_status[]</code></a>, <a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>List the user profiles in your organization, newest first by default.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles) for how to set up and manage profiles.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Register one of your end customers and get the ID to send on the requests you make for them.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#create-a-profile-for-each-end-customer) for what to send.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Change the details of a user profile, leaving the fields that you don't send as they are.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#update-a-profile) for how each field is updated.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Delete a user profile, for example when the end customer closes their account.<br /><br />Stop sending the profile's ID first. See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#delete-a-profile) for what happens after a delete.</td>
</tr>
<tr>
    <td><a href="#create_action_url"><CopyableCode code="create_action_url" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a>, <a href="#parameter-action"><code>action</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Create a link that sends the profile's end customer to the Verification Portal.<br /><br />See [Send an end customer a link to the Verification Portal](https://platform.claude.com/docs/en/manage-claude/user-profiles-verification-portal) for when to create the link and what the end customer sees.</td>
</tr>
<tr>
    <td><a href="#create_enrollment_url"><CopyableCode code="create_enrollment_url" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-user_profile_id"><code>user_profile_id</code></a></td>
    <td><a href="#parameter-anthropic-workspace-id"><code>anthropic-workspace-id</code></a></td>
    <td>Create a link that sends the profile's end customer to the Verification Portal from Claude Platform on AWS.<br /><br />On the Claude API, create an action URL instead. See [Send an end customer a link to the Verification Portal](https://platform.claude.com/docs/en/manage-claude/user-profiles-verification-portal) for when to create the link and what the end customer sees.</td>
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
    <td>The ID of the user profile to create an enrollment URL for (`uprof_...`). (example: uprof_011CZkZCu8hGbp5mYRQgUmz9)</td>
</tr>
<tr id="parameter-anthropic-workspace-id">
    <td><CopyableCode code="anthropic-workspace-id" /></td>
    <td><code>string</code></td>
    <td>Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. (example: wrkspc_011CZkZaBF1tNoB5wlCeusgy)</td>
</tr>
<tr id="parameter-enforcement_status[]">
    <td><CopyableCode code="enforcement_status[]" /></td>
    <td><code>array</code></td>
    <td>Return only the user profiles whose `enforcement_status` is one of these values: `unrestricted`, `pending`, `restricted` or `banned`. Repeat the parameter to match any of several. With it set, a page may hold fewer than `limit` profiles, or none, and still carry a `next_page`: the service examines a bounded number of profiles per request, and only a null `next_page` means the listing is complete. Rejected with `invalid_request_error` under the `user-profiles-2026-09-04` and earlier beta headers. Fails with `overloaded_error` when a profile's enforcement actions cannot be read for the moment.</td>
</tr>
<tr id="parameter-order">
    <td><CopyableCode code="order" /></td>
    <td><code>string</code></td>
    <td>The sort direction, applied to the field that `order_by` selects. Defaults to `desc`.</td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td>The field to sort user profiles by, in the direction that `order` sets. Defaults to `created_at`.</td>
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

Get a user profile by ID to check the details stored for it.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles) for how to set up and manage profiles.

```sql
SELECT
id,
name,
access_type,
created_at,
enforcement_actions,
enforcement_status,
external_user_details,
metadata,
programs,
type,
updated_at
FROM anthropic.user_profiles.user_profiles
WHERE user_profile_id = '{{ user_profile_id }}' -- required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
<TabItem value="list">

List the user profiles in your organization, newest first by default.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles) for how to set up and manage profiles.

```sql
SELECT
id,
name,
access_type,
created_at,
enforcement_actions,
enforcement_status,
external_user_details,
metadata,
programs,
type,
updated_at
FROM anthropic.user_profiles.user_profiles
WHERE order = '{{ order }}'
AND order_by = '{{ order_by }}'
AND "enforcement_status[]" = '{{ enforcement_status[] }}'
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

Register one of your end customers and get the ID to send on the requests you make for them.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#create-a-profile-for-each-end-customer) for what to send.

```sql
INSERT INTO anthropic.user_profiles.user_profiles (
name,
access_type,
external_user_details,
metadata,
"anthropic-workspace-id"
)
SELECT 
'{{ name }}',
'{{ access_type }}',
'{{ external_user_details }}',
'{{ metadata }}',
'{{ anthropic-workspace-id }}'
RETURNING
id,
name,
access_type,
created_at,
enforcement_actions,
enforcement_status,
external_user_details,
metadata,
programs,
type,
updated_at
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: user_profiles
  props:
    - name: name
      value: "{{ name }}"
      description: |
        Optional for all profiles. Real-world name of the entity this profile represents (company or individual); for a company the platform resells Claude access to (\`access_type\` \`passthrough\`), that company's name where known. Maximum 255 characters.
    - name: access_type
      value: "{{ access_type }}"
      description: |
        How the platform uses the API for this entity. \`application\` (default): the profile represents an individual end-user of the platform's product. \`passthrough\`: the profile identifies a company the platform resells Claude access to.
      valid_values: ['application', 'passthrough']
    - name: external_user_details
      description: |
        Details about the entity this profile represents, as the platform states them. Every field is optional. Not accepted under the legacy \`user-profiles-2026-03-24\` and \`user-profiles-2026-08-18\` beta headers, which take the top-level \`external_id\` (and, under \`user-profiles-2026-08-18\`, \`external_user_onboarded_at\`) instead.
      value:
        reference_id: "{{ reference_id }}"
        onboarded_at: "{{ onboarded_at }}"
        account_status: "{{ account_status }}"
        entity_type: "{{ entity_type }}"
        country: "{{ country }}"
        name_hash: "{{ name_hash }}"
        email_hash: "{{ email_hash }}"
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Free-form key-value data to attach to this user profile. Maximum 16 keys, with keys up to 64 characters and values up to 512 characters. Values must be non-empty strings.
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

Change the details of a user profile, leaving the fields that you don't send as they are.<br /><br />See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#update-a-profile) for how each field is updated.

```sql
UPDATE anthropic.user_profiles.user_profiles
SET 
metadata = '{{ metadata }}',
name = '{{ name }}',
access_type = '{{ access_type }}',
external_user_details = '{{ external_user_details }}'
WHERE 
user_profile_id = '{{ user_profile_id }}' --required
WHERE "anthropic-workspace-id" = '{{ anthropic-workspace-id}}'
RETURNING
id,
name,
access_type,
created_at,
enforcement_actions,
enforcement_status,
external_user_details,
metadata,
programs,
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

Delete a user profile, for example when the end customer closes their account.<br /><br />Stop sending the profile's ID first. See the [User profiles guide](https://platform.claude.com/docs/en/manage-claude/user-profiles#delete-a-profile) for what happens after a delete.

```sql
DELETE FROM anthropic.user_profiles.user_profiles
WHERE user_profile_id = '{{ user_profile_id }}' --required
AND "anthropic-workspace-id" = '{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

<Tabs
    defaultValue="create_action_url"
    values={[
        { label: 'create_action_url', value: 'create_action_url' },
        { label: 'create_enrollment_url', value: 'create_enrollment_url' }
    ]}
>
<TabItem value="create_action_url">

Create a link that sends the profile's end customer to the Verification Portal.<br /><br />See [Send an end customer a link to the Verification Portal](https://platform.claude.com/docs/en/manage-claude/user-profiles-verification-portal) for when to create the link and what the end customer sees.

```sql
EXEC anthropic.user_profiles.user_profiles.create_action_url 
@user_profile_id='{{ user_profile_id }}' --required, 
@anthropic-workspace-id='{{ anthropic-workspace-id }}'
@@json=
'{
"action": "{{ action }}"
}'
;
```
</TabItem>
<TabItem value="create_enrollment_url">

Create a link that sends the profile's end customer to the Verification Portal from Claude Platform on AWS.<br /><br />On the Claude API, create an action URL instead. See [Send an end customer a link to the Verification Portal](https://platform.claude.com/docs/en/manage-claude/user-profiles-verification-portal) for when to create the link and what the end customer sees.

```sql
EXEC anthropic.user_profiles.user_profiles.create_enrollment_url 
@user_profile_id='{{ user_profile_id }}' --required, 
@anthropic-workspace-id='{{ anthropic-workspace-id }}'
;
```
</TabItem>
</Tabs>
