// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ChecksAPI from './checks';
import {
  CheckDeleteParams,
  CheckListParams,
  CheckListResponse,
  CheckUpdateParams,
  CheckUpdateResponse,
  Checks,
} from './checks';
import * as PreviewsAPI from './previews/previews';
import { Previews } from './previews/previews';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Create, update, version, publish, and localize notification templates and their content.
 */
export class Notifications extends APIResource {
  checks: ChecksAPI.Checks = new ChecksAPI.Checks(this._client);
  previews: PreviewsAPI.Previews = new PreviewsAPI.Previews(this._client);

  /**
   * Create a notification template. Requires all fields in the notification object.
   * Templates are created in draft state by default.
   *
   * Content must place its elements inside a channel block —
   * `{ "type": "channel", "channel": "email", "elements": [...] }` — or the request
   * returns `400`. The template designer renders only the channel block matching the
   * tab it draws, so content stored without one cannot be opened. An empty
   * `elements` array is accepted, and the requirement applies to creation only:
   * `PUT /notifications/{id}` still accepts unwrapped content. Note this endpoint
   * takes versioned content only — the `{ title, body }` shorthand accepted by
   * `/send` is rejected here with an `invalid_request_error` on
   * `notification.content.version`.
   *
   * @example
   * ```ts
   * const notificationTemplateResponse = await client.notifications.create({
   *   notification: {
   *     name: 'Welcome Email',
   *     tags: ['onboarding', 'welcome'],
   *     brand: { ... },
   *     subscription: { ... },
   *     routing: { ... },
   *     content: { ... },
   *     alias: 'welcome',
   *   },
   *   state: 'DRAFT',
   * });
   * ```
   */
  create(
    params: NotificationCreateParams,
    options?: RequestOptions,
  ): APIPromise<NotificationTemplateResponse> {
    const {
      'Idempotency-Key': idempotencyKey,
      'x-idempotency-expiration': xIdempotencyExpiration,
      ...body
    } = params;
    return this._client.post('/notifications', {
      body,
      ...options,
      headers: buildHeaders([
        {
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xIdempotencyExpiration != null ?
            { 'x-idempotency-expiration': xIdempotencyExpiration }
          : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Retrieve a notification template by ID. Returns the published version by
   * default. Pass version=draft to retrieve an unpublished template.
   *
   * @example
   * ```ts
   * const notificationTemplateResponse =
   *   await client.notifications.retrieve('id');
   * ```
   */
  retrieve(
    id: string,
    query: NotificationRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NotificationTemplateResponse> {
    return this._client.get(path`/notifications/${id}`, { query, ...options });
  }

  /**
   * Lists the workspace's notification templates. Each carries a name, tags, brand,
   * routing, and its draft or published state.
   *
   * @example
   * ```ts
   * const notifications = await client.notifications.list();
   * ```
   */
  list(
    query: NotificationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NotificationListResponse> {
    return this._client.get('/notifications', { query, ...options });
  }

  /**
   * Archives a notification template, preventing new sends from referencing it. An
   * archived template can't be retrieved afterwards: `GET /notifications/{id}`
   * returns 404.
   *
   * @example
   * ```ts
   * await client.notifications.archive('id');
   * ```
   */
  archive(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/notifications/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Fetch the delivery funnel for one Notification Template as a time series — sent,
   * delivered, opened, clicked, errors, and undeliverable — broken out per provider
   * and channel inside each bucket. Sum the entries in a bucket for its totals;
   * there is no bucket-level total.
   *
   * Choose the window absolutely with `start` and `end`, or relatively with
   * `lookback` (an ISO 8601 duration), not both: a request carrying a `lookback` and
   * a `start`/`end` pair returns `400`. A request carrying neither uses the last 30
   * days (`lookback=P30D`). The window is snapped outwards onto the `granularity`
   * grid so every bucket it overlaps is returned whole, and the snapped boundaries
   * come back as `start` and `end` — align a chart on those rather than on what was
   * requested. Every boundary is UTC; there is no timezone support.
   *
   * Every bucket in the window is returned, including the quiet ones, whose `data`
   * array is empty, so a series is directly plottable with no gap filling
   * client-side. An unknown template id returns `200` with an all-empty series
   * rather than `404`, and messages sent without a Notification Template never
   * appear here.
   *
   * Available in the US region only.
   *
   * @example
   * ```ts
   * const notificationMetricsResponse =
   *   await client.notifications.getMetrics('x');
   * ```
   */
  getMetrics(
    id: string,
    query: NotificationGetMetricsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NotificationMetricsResponse> {
    return this._client.get(path`/notifications/${id}/metrics`, { query, ...options });
  }

  /**
   * Returns a notification template's published versions, most recent first, for
   * comparison or rollback. Paged.
   *
   * @example
   * ```ts
   * const notificationTemplateVersionListResponse =
   *   await client.notifications.listVersions('id');
   * ```
   */
  listVersions(
    id: string,
    query: NotificationListVersionsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NotificationTemplateVersionListResponse> {
    return this._client.get(path`/notifications/${id}/versions`, { query, ...options });
  }

  /**
   * Publish a notification template. Publishes the current draft by default. Pass a
   * version in the request body to publish a specific historical version. Publishing
   * a historical version restores that version's content to the draft and publishes
   * it as a new version, so unpublished content changes are lost. The template's
   * name and tags aren't versioned and stay as they are.
   *
   * @example
   * ```ts
   * await client.notifications.publish('id');
   * ```
   */
  publish(
    id: string,
    params: NotificationPublishParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<void> {
    const {
      'Idempotency-Key': idempotencyKey,
      'x-idempotency-expiration': xIdempotencyExpiration,
      ...body
    } = params ?? {};
    return this._client.post(path`/notifications/${id}/publish`, {
      body,
      ...options,
      headers: buildHeaders([
        {
          Accept: '*/*',
          ...(idempotencyKey != null ? { 'Idempotency-Key': idempotencyKey } : undefined),
          ...(xIdempotencyExpiration != null ?
            { 'x-idempotency-expiration': xIdempotencyExpiration }
          : undefined),
        },
        options?.headers,
      ]),
    });
  }

  /**
   * Replaces all Elemental content in a template, overwriting every existing
   * element. Supported for V2 templates only, not V1 blocks and channels. To edit,
   * start from the draft's content
   * (`GET /notifications/{id}/content?version=draft`), or unpublished changes are
   * lost.
   *
   * @example
   * ```ts
   * const notificationContentMutationResponse =
   *   await client.notifications.putContent('id', {
   *     content: {
   *       version: '2022-01-01',
   *       elements: [
   *         {
   *           type: 'channel',
   *           channel: 'email',
   *           elements: [
   *             { type: 'meta', title: 'Welcome!' },
   *             {
   *               type: 'text',
   *               content: 'Hello {{data.name}}.',
   *             },
   *           ],
   *         },
   *       ],
   *     },
   *     state: 'DRAFT',
   *   });
   * ```
   */
  putContent(
    id: string,
    body: NotificationPutContentParams,
    options?: RequestOptions,
  ): APIPromise<NotificationContentMutationResponse> {
    return this._client.put(path`/notifications/${id}/content`, { body, ...options });
  }

  /**
   * Replaces one Elemental element in a template, addressed by its element id.
   * Supported for V2 templates only, not V1 blocks and channels.
   *
   * @example
   * ```ts
   * const notificationContentMutationResponse =
   *   await client.notifications.putElement('elementId', {
   *     id: 'id',
   *     type: 'text',
   *     data: { content: 'Updated text content' },
   *     state: 'DRAFT',
   *   });
   * ```
   */
  putElement(
    elementID: string,
    params: NotificationPutElementParams,
    options?: RequestOptions,
  ): APIPromise<NotificationContentMutationResponse> {
    const { id, ...body } = params;
    return this._client.put(path`/notifications/${id}/elements/${elementID}`, { body, ...options });
  }

  /**
   * Sets locale-specific content overrides for a template. Each override must
   * reference an element that already exists in the default content.
   *
   * @example
   * ```ts
   * const notificationContentMutationResponse =
   *   await client.notifications.putLocale('localeId', {
   *     id: 'id',
   *     elements: [
   *       { id: 'elem_1', content: 'Hola {{data.name}}.' },
   *       { id: 'elem_2', title: 'Bienvenido!' },
   *     ],
   *     state: 'DRAFT',
   *   });
   * ```
   */
  putLocale(
    localeID: string,
    params: NotificationPutLocaleParams,
    options?: RequestOptions,
  ): APIPromise<NotificationContentMutationResponse> {
    const { id, ...body } = params;
    return this._client.put(path`/notifications/${id}/locales/${localeID}`, { body, ...options });
  }

  /**
   * Replaces a notification template in full, so send every field rather than only
   * the ones you want changed. The name and tags take effect right away, on the
   * published template too. Content changes stay on the draft until you publish. To
   * edit content, start from the draft (`GET /notifications/{id}?version=draft`),
   * not the published version, or unpublished content changes are lost.
   *
   * @example
   * ```ts
   * const notificationTemplateResponse =
   *   await client.notifications.replace('id', {
   *     notification: {
   *       name: 'Updated Name',
   *       tags: ['updated'],
   *       brand: null,
   *       subscription: null,
   *       routing: null,
   *       content: {
   *         version: '2022-01-01',
   *         elements: [
   *           {
   *             type: 'channel',
   *             channel: 'email',
   *             elements: [
   *               { type: 'meta', title: 'Updated' },
   *               { type: 'text', content: 'Updated content.' },
   *             ],
   *           },
   *         ],
   *       },
   *     },
   *     state: 'PUBLISHED',
   *   });
   * ```
   */
  replace(
    id: string,
    body: NotificationReplaceParams,
    options?: RequestOptions,
  ): APIPromise<NotificationTemplateResponse> {
    return this._client.put(path`/notifications/${id}`, { body, ...options });
  }

  /**
   * Returns a template's content and checksum. V2 templates return Elemental
   * elements, while V1 templates return blocks and channels instead.
   *
   * @example
   * ```ts
   * const response = await client.notifications.retrieveContent(
   *   'id',
   * );
   * ```
   */
  retrieveContent(
    id: string,
    query: NotificationRetrieveContentParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<NotificationRetrieveContentResponse> {
    return this._client.get(path`/notifications/${id}/content`, { query, ...options });
  }
}

export interface BaseCheck {
  id: string;

  status: 'RESOLVED' | 'FAILED' | 'PENDING';

  type: 'custom';
}

export interface Check extends BaseCheck {
  updated: number;
}

/**
 * An element with its content checksum and optional nested elements and locale
 * checksums.
 */
export interface ElementWithChecksums {
  /**
   * MD5 hash of translatable content.
   */
  checksum: string;

  /**
   * Element type (text, meta, action, etc.).
   */
  type: string;

  id?: string;

  /**
   * Nested child elements (for group-type elements).
   */
  elements?: Array<ElementWithChecksums>;

  /**
   * Locale-specific content with checksums.
   */
  locales?: { [key: string]: ElementWithChecksums.Locales };

  [k: string]: unknown;
}

export namespace ElementWithChecksums {
  export interface Locales {
    checksum: string;
  }
}

/**
 * Elemental content response for V2 templates. Contains versioned elements with
 * content checksums.
 */
export interface NotificationContentGetResponse {
  elements: Array<ElementWithChecksums>;

  /**
   * Content version identifier.
   */
  version: string;
}

/**
 * Shared mutation response for `PUT` content, `PUT` element, and `PUT` locale
 * operations. Contains the template ID, content version, per-element checksums,
 * and resulting state.
 */
export interface NotificationContentMutationResponse {
  /**
   * Template ID.
   */
  id: string;

  elements: Array<NotificationContentMutationResponse.Element>;

  /**
   * Template state. Defaults to `DRAFT`.
   */
  state: NotificationTemplateState;

  /**
   * Content version identifier.
   */
  version: string;
}

export namespace NotificationContentMutationResponse {
  export interface Element {
    id: string;

    checksum: string;
  }
}

/**
 * Request body for replacing the elemental content of a notification template.
 */
export interface NotificationContentPutRequest {
  /**
   * Elemental content payload. It replaces the template's draft content.
   */
  content: NotificationContentPutRequest.Content;

  /**
   * Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;
}

export namespace NotificationContentPutRequest {
  /**
   * Elemental content payload. It replaces the template's draft content.
   */
  export interface Content {
    elements: Array<Shared.ElementalNode>;

    /**
     * The Elemental content version. Use `2022-01-01`. A request without it is
     * rejected.
     */
    version: string;
  }
}

/**
 * Request body for updating a single element. Additional type-specific fields are
 * allowed.
 */
export interface NotificationElementPutRequest {
  /**
   * Element type (text, meta, action, image, etc.).
   */
  type: string;

  channels?: Array<string>;

  data?: { [key: string]: unknown };

  if?: string;

  loop?: string;

  ref?: string;

  /**
   * Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;

  [k: string]: unknown;
}

export interface NotificationGetContent {
  blocks?: Array<NotificationGetContent.Block> | null;

  channels?: Array<NotificationGetContent.Channel> | null;

  checksum?: string | null;
}

export namespace NotificationGetContent {
  export interface Block {
    id: string;

    type: 'action' | 'divider' | 'image' | 'jsonnet' | 'list' | 'markdown' | 'quote' | 'template' | 'text';

    alias?: string | null;

    checksum?: string | null;

    content?: string | Block.NotificationContentHierarchy | null;

    context?: string | null;

    locales?: { [key: string]: string | Block.NotificationContentHierarchy } | null;
  }

  export namespace Block {
    export interface NotificationContentHierarchy {
      children?: string | null;

      parent?: string | null;
    }

    export interface NotificationContentHierarchy {
      children?: string | null;

      parent?: string | null;
    }
  }

  export interface Channel {
    id: string;

    checksum?: string | null;

    content?: Channel.Content | null;

    locales?: { [key: string]: Channel.Locales } | null;

    type?: string | null;
  }

  export namespace Channel {
    export interface Content {
      subject?: string | null;

      title?: string | null;
    }

    export interface Locales {
      subject?: string | null;

      title?: string | null;
    }
  }
}

/**
 * Request body for setting locale-specific content overrides. Each element
 * override must include the target element ID.
 */
export interface NotificationLocalePutRequest {
  /**
   * Elements with locale-specific content overrides.
   */
  elements: Array<NotificationLocalePutRequest.Element>;

  /**
   * Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;
}

export namespace NotificationLocalePutRequest {
  /**
   * One element's translated fields. Send the element's `id` and only the fields its
   * type localizes, never `type` or other structural fields, which the default
   * content already sets. A text element localizes `content` and `elements`. An
   * action localizes `content` and `href`. An image localizes `href` and `src`. A
   * meta element localizes `title`. A channel localizes `elements` and `raw`. Quote
   * and html elements localize `content`. Columns, column and list elements localize
   * `elements`. A list item localizes `content` and `elements`. Group, divider,
   * jsonnet, partial and comment elements can't be localized.
   */
  export interface Element {
    /**
     * Target element ID.
     */
    id: string;

    /**
     * Localized text.
     */
    content?: string;

    /**
     * Localized child elements.
     */
    elements?: Array<{ [key: string]: unknown }>;

    /**
     * Localized link.
     */
    href?: string;

    /**
     * Localized raw channel content.
     */
    raw?: { [key: string]: unknown };

    /**
     * Localized image source.
     */
    src?: string;

    /**
     * Localized title, for a meta element.
     */
    title?: string;

    [k: string]: unknown;
  }
}

export interface NotificationMetricsResponse {
  /**
   * End of the window actually queried, ceiled onto the granularity grid.
   * Second-precision UTC.
   */
  end: string;

  /**
   * Bucket size the series was built at.
   */
  granularity: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

  /**
   * The template the series describes, echoed from the request.
   */
  notificationId: string;

  /**
   * One entry per bucket between `start` and `end`, oldest first, including buckets
   * with no activity.
   */
  series: Array<NotificationMetricsResponse.Series>;

  /**
   * Inclusive start of the window actually queried, floored onto the granularity
   * grid. Second-precision UTC.
   */
  start: string;
}

export namespace NotificationMetricsResponse {
  export interface Series {
    /**
     * One entry per provider and channel that handled a message in this bucket. Empty
     * when nothing was sent.
     */
    data: Array<Series.Data>;

    /**
     * Start of the bucket, second-precision UTC.
     */
    period: string;
  }

  export namespace Series {
    export interface Data {
      /**
       * Channel the provider delivered on, e.g. `email`.
       */
      channel: string;

      /**
       * Messages with at least one tracked link click.
       */
      clicked: number;

      /**
       * Messages the provider confirmed as delivered.
       */
      delivered: number;

      /**
       * Messages the provider rejected or failed on, including ones a later provider
       * then delivered.
       */
      errors: number;

      /**
       * Messages opened at least once. Always `0` on channels with no open tracking.
       */
      opened: number;

      /**
       * Provider that handled the messages, e.g. `sendgrid`.
       */
      provider: string;

      /**
       * Messages handed to the provider.
       */
      sent: number;

      /**
       * Messages Courier could not deliver on any provider for the channel.
       */
      undeliverable: number;
    }
  }
}

/**
 * A template's send-time alias as returned by a read, omitted entirely when it has
 * none. Usually a single string; an array for a template that resolves from
 * several aliases, which writes through this API can no longer produce — only
 * templates predating that restriction, or aliases attached outside this API, hold
 * more than one.
 */
export type NotificationTemplateAlias = string | Array<string>;

/**
 * Elemental content of a notification template. Template variables read the data
 * sent with the message through the `data.` prefix, as in `{{data.name}}`, and the
 * recipient's profile through `profile.`.
 */
export interface NotificationTemplateContent {
  elements: Array<Shared.ElementalNode>;

  /**
   * For example, "2022-01-01"
   */
  version: string;
}

/**
 * Request body for creating a notification template.
 */
export interface NotificationTemplateCreateRequest {
  /**
   * Template fields accepted in POST and PUT request bodies, nested under a
   * `notification` key.
   */
  notification: NotificationTemplateWritePayload;

  /**
   * Template state after creation. Case-insensitive input, normalized to uppercase
   * in the response. Defaults to "DRAFT".
   */
  state?: 'DRAFT' | 'PUBLISHED';
}

/**
 * Email header fields for the template's email channel: the From, Reply-to, CC and
 * BCC values set in the Studio email channel settings. Each value may use template
 * variables, such as `{{data.cc}}`, which are resolved at send time. Reads omit
 * `email` when no header is set, and omit each unset field. Writes treat it as
 * optional, with three meanings. Omit it to keep the stored headers. Send null to
 * clear all four. Send an object to replace all four: a field the object leaves
 * out is cleared. Other email channel settings, such as the subject, are kept
 * either way. Headers only apply while `content` has an email channel; with no
 * email channel they are not stored.
 */
export interface NotificationTemplateEmail {
  /**
   * BCC addresses.
   */
  bcc?: Array<string>;

  /**
   * CC addresses.
   */
  cc?: Array<string>;

  /**
   * The From address.
   */
  from?: string;

  /**
   * The Reply-to address.
   */
  reply_to?: string;
}

/**
 * Core template fields used in POST and PUT request bodies (nested under a
 * `notification` key) and returned at the top level in responses.
 */
export interface NotificationTemplatePayload {
  /**
   * Brand reference, or null for no brand.
   */
  brand: NotificationTemplatePayload.Brand | null;

  /**
   * Elemental content definition.
   */
  content: NotificationTemplateContent;

  /**
   * Display name for the template.
   */
  name: string;

  /**
   * Routing strategy reference, or null for none.
   */
  routing: NotificationTemplatePayload.Routing | null;

  /**
   * Subscription topic reference, or null for none.
   */
  subscription: NotificationTemplatePayload.Subscription | null;

  /**
   * Tags for categorization. Send empty array for none.
   */
  tags: Array<string>;

  /**
   * Email header fields for the template's email channel: the From, Reply-to, CC and
   * BCC values set in the Studio email channel settings. Each value may use template
   * variables, such as `{{data.cc}}`, which are resolved at send time. Reads omit
   * `email` when no header is set, and omit each unset field. Writes treat it as
   * optional, with three meanings. Omit it to keep the stored headers. Send null to
   * clear all four. Send an object to replace all four: a field the object leaves
   * out is cleared. Other email channel settings, such as the subject, are kept
   * either way. Headers only apply while `content` has an email channel; with no
   * email channel they are not stored.
   */
  email?: NotificationTemplateEmail | null;
}

export namespace NotificationTemplatePayload {
  /**
   * Brand reference, or null for no brand.
   */
  export interface Brand {
    id: string;
  }

  /**
   * Routing strategy reference, or null for none.
   */
  export interface Routing {
    strategy_id: string;
  }

  /**
   * Subscription topic reference, or null for none.
   */
  export interface Subscription {
    topic_id: string;
  }
}

/**
 * Optional request body for publishing a notification template. Omit or send an
 * empty object to publish the current draft.
 */
export interface NotificationTemplatePublishRequest {
  /**
   * Historical version to publish (e.g. "v001"). Omit to publish the current draft.
   */
  version?: string;
}

/**
 * Response for GET /notifications/{id}, POST /notifications, and PUT
 * /notifications/{id}. Returns all template fields at the top level.
 */
export interface NotificationTemplateResponse extends NotificationTemplatePayload {
  /**
   * The template ID.
   */
  id: string;

  /**
   * Epoch milliseconds when the template was created.
   */
  created: number;

  /**
   * User ID of the creator.
   */
  creator: string;

  /**
   * The template state. Always uppercase.
   */
  state: 'DRAFT' | 'PUBLISHED';

  /**
   * A template's send-time alias as returned by a read, omitted entirely when it has
   * none. Usually a single string; an array for a template that resolves from
   * several aliases, which writes through this API can no longer produce — only
   * templates predating that restriction, or aliases attached outside this API, hold
   * more than one.
   */
  alias?: NotificationTemplateAlias;

  /**
   * Epoch milliseconds of last update.
   */
  updated?: number;

  /**
   * User ID of the last updater.
   */
  updater?: string;
}

/**
 * Template state. Defaults to `DRAFT`.
 */
export type NotificationTemplateState = 'DRAFT' | 'PUBLISHED';

/**
 * V2 (CDS) template summary returned in list responses.
 */
export interface NotificationTemplateSummary {
  id: string;

  /**
   * Epoch milliseconds when the template was created.
   */
  created: number;

  /**
   * User ID of the creator.
   */
  creator: string;

  name: string;

  state: 'DRAFT' | 'PUBLISHED';

  tags: Array<string>;

  /**
   * The linked subscription (preference) topic of the published version. Omitted
   * when no topic is linked or the template has never been published.
   */
  subscription_topic_id?: string;

  /**
   * Alias of subscription_topic_id, provided under the same name V1 list items use
   * for the linked topic. Always carries the same value as subscription_topic_id.
   */
  topic_id?: string;

  /**
   * Epoch milliseconds of last update.
   */
  updated?: number;

  /**
   * User ID of the last updater.
   */
  updater?: string;
}

/**
 * Request body for replacing a notification template. All fields are required,
 * since `PUT` is a full replacement, except `alias`, whose omission leaves the
 * existing aliases in place. Unlike `NotificationTemplateCreateRequest`,
 * `notification.content` is not required to place its elements inside a channel
 * block: the requirement applies to creation only, so templates already stored
 * without one stay editable.
 */
export interface NotificationTemplateUpdateRequest {
  /**
   * Template fields accepted in POST and PUT request bodies, nested under a
   * `notification` key.
   */
  notification: NotificationTemplateWritePayload;

  /**
   * Template state after update. Case-insensitive input, normalized to uppercase in
   * the response. Defaults to "DRAFT".
   */
  state?: 'DRAFT' | 'PUBLISHED';
}

export interface NotificationTemplateVersionListResponse {
  paging: Shared.Paging;

  versions: Array<VersionNode>;
}

/**
 * Template fields accepted in POST and PUT request bodies, nested under a
 * `notification` key.
 */
export interface NotificationTemplateWritePayload extends NotificationTemplatePayload {
  /**
   * Send-time alias for this template — the value you pass as `event` to POST /send.
   * Writes accept a single alias only. Optional, with three distinct meanings. Omit
   * it to leave any existing aliases untouched. Send a string to make this the
   * template's only alias — a template that already resolved from several aliases
   * keeps just this one and the rest are detached. Send null to remove every alias
   * from the template. An alias may not be claimed by another template — doing so
   * returns 409 — and may not begin with "tenant/".
   */
  alias?: string | null;
}

/**
 * A version entry for a notification template.
 */
export interface VersionNode {
  /**
   * Epoch milliseconds when this version was created.
   */
  created: number;

  /**
   * User ID of the version creator.
   */
  creator: string;

  /**
   * Version identifier. One of "draft", "published:vNNN" (current published
   * version), or "vNNN" (historical version).
   */
  version: string;

  /**
   * Whether the draft has unpublished changes. Only present on the draft version.
   */
  has_changes?: boolean;
}

export interface NotificationListResponse {
  paging: Shared.Paging;

  /**
   * Notification templates in this workspace.
   */
  results: Array<NotificationListResponse.Notification | NotificationTemplateSummary>;
}

export namespace NotificationListResponse {
  export interface Notification {
    id: string;

    created_at: number;

    /**
     * Array of event IDs associated with this notification
     */
    event_ids: Array<string>;

    routing: Shared.MessageRouting;

    topic_id: string;

    updated_at: number;

    note?: string;

    tags?: Notification.Tags | null;

    title?: string | null;
  }

  export namespace Notification {
    export interface Tags {
      data: Array<Tags.Data>;
    }

    export namespace Tags {
      export interface Data {
        id: string;

        name: string;
      }
    }
  }
}

/**
 * Elemental content response for V2 templates. Contains versioned elements with
 * content checksums.
 */
export type NotificationRetrieveContentResponse = NotificationContentGetResponse | NotificationGetContent;

export interface NotificationCreateParams {
  /**
   * Body param: Template fields accepted in POST and PUT request bodies, nested
   * under a `notification` key.
   */
  notification: NotificationTemplateWritePayload;

  /**
   * Body param: Template state after creation. Case-insensitive input, normalized to
   * uppercase in the response. Defaults to "DRAFT".
   */
  state?: 'DRAFT' | 'PUBLISHED';

  /**
   * Header param: A unique key that makes this request idempotent. If Courier
   * receives another request with the same `Idempotency-Key`, it returns the stored
   * response from the first request without performing the operation again
   * (including the original status code and any error). Use it to safely retry
   * `POST` requests after network failures without risking duplicate sends. The key
   * is scoped to this endpoint.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: How long to keep the idempotency key, in seconds, such as `604800`
   * for one week. Send a number of seconds, not a timestamp or date: the API caps
   * any value at 1 year (`31536000`). Only applies when `Idempotency-Key` is
   * provided. If omitted, the key is retained for 25 hours.
   */
  'x-idempotency-expiration'?: string;
}

export interface NotificationRetrieveParams {
  /**
   * Version to retrieve. One of "draft", "published", or a version string like
   * "v001". Defaults to "published".
   */
  version?: string;
}

export interface NotificationListParams {
  /**
   * Opaque pagination cursor from a previous response. Omit for the first page.
   */
  cursor?: string | null;

  /**
   * Filter to templates linked to this event map ID.
   */
  event_id?: string;

  /**
   * The number of templates to return per page. Defaults to 25, with a maximum
   * of 100.
   */
  limit?: number;

  /**
   * Include template notes in the response. Only applies to legacy templates.
   */
  notes?: boolean | null;

  /**
   * Comma-delimited list of tag names. Only templates carrying all of the listed
   * tags are returned. Matching is case-insensitive. Filtering is applied before
   * pagination.
   */
  tags?: string;
}

export interface NotificationGetMetricsParams {
  /**
   * The end of the window, as an ISO 8601 timestamp with an offset. Must be supplied
   * together with `start`. An `end` in the future is accepted and not clamped — the
   * trailing buckets come back empty.
   */
  end?: string;

  /**
   * The size of each bucket in the series. Defaults to `DAY`. `WEEK` buckets start
   * on Sunday. A fine granularity caps the window it can cover: `HOUR` spans at most
   * 7 days and `DAY` at most 90 days, and a wider window returns `400` — request a
   * coarser granularity instead. `WEEK` and `MONTH` are uncapped, subject to the
   * 1000-bucket limit on a single response.
   */
  granularity?: 'HOUR' | 'DAY' | 'WEEK' | 'MONTH';

  /**
   * The length of the window, counted back from now, as an ISO 8601 duration
   * (`P30D`, `P12W`, `PT12H`). Leave it out when you send `start` and `end`:
   * combining them returns `400`. With none of the three, the window is the last 30
   * days. A malformed or non-positive duration returns `400`.
   */
  lookback?: string;

  /**
   * The inclusive start of the window, as an ISO 8601 timestamp with an offset
   * (`2026-04-01T00:00:00Z`). Must be supplied together with `end` and be earlier
   * than it; either one alone returns `400`.
   */
  start?: string;
}

export interface NotificationListVersionsParams {
  /**
   * Opaque pagination cursor from a previous response. Omit for the first page.
   */
  cursor?: string;

  /**
   * Maximum number of versions to return per page. Default 10, max 10.
   */
  limit?: number;
}

export interface NotificationPublishParams {
  /**
   * Body param: Historical version to publish (e.g. "v001"). Omit to publish the
   * current draft.
   */
  version?: string;

  /**
   * Header param: A unique key that makes this request idempotent. If Courier
   * receives another request with the same `Idempotency-Key`, it returns the stored
   * response from the first request without performing the operation again
   * (including the original status code and any error). Use it to safely retry
   * `POST` requests after network failures without risking duplicate sends. The key
   * is scoped to this endpoint.
   */
  'Idempotency-Key'?: string;

  /**
   * Header param: How long to keep the idempotency key, in seconds, such as `604800`
   * for one week. Send a number of seconds, not a timestamp or date: the API caps
   * any value at 1 year (`31536000`). Only applies when `Idempotency-Key` is
   * provided. If omitted, the key is retained for 25 hours.
   */
  'x-idempotency-expiration'?: string;
}

export interface NotificationPutContentParams {
  /**
   * Elemental content payload. It replaces the template's draft content.
   */
  content: NotificationPutContentParams.Content;

  /**
   * Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;
}

export namespace NotificationPutContentParams {
  /**
   * Elemental content payload. It replaces the template's draft content.
   */
  export interface Content {
    elements: Array<Shared.ElementalNode>;

    /**
     * The Elemental content version. Use `2022-01-01`. A request without it is
     * rejected.
     */
    version: string;
  }
}

export interface NotificationPutElementParams {
  /**
   * Path param: Notification template ID (`nt_` prefix).
   */
  id: string;

  /**
   * Body param: Element type (text, meta, action, image, etc.).
   */
  type: string;

  /**
   * Body param
   */
  channels?: Array<string>;

  /**
   * Body param
   */
  data?: { [key: string]: unknown };

  /**
   * Body param
   */
  if?: string;

  /**
   * Body param
   */
  loop?: string;

  /**
   * Body param
   */
  ref?: string;

  /**
   * Body param: Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;

  [k: string]: unknown;
}

export interface NotificationPutLocaleParams {
  /**
   * Path param: Notification template ID (`nt_` prefix).
   */
  id: string;

  /**
   * Body param: Elements with locale-specific content overrides.
   */
  elements: Array<NotificationPutLocaleParams.Element>;

  /**
   * Body param: Template state. Defaults to `DRAFT`.
   */
  state?: NotificationTemplateState;
}

export namespace NotificationPutLocaleParams {
  /**
   * One element's translated fields. Send the element's `id` and only the fields its
   * type localizes, never `type` or other structural fields, which the default
   * content already sets. A text element localizes `content` and `elements`. An
   * action localizes `content` and `href`. An image localizes `href` and `src`. A
   * meta element localizes `title`. A channel localizes `elements` and `raw`. Quote
   * and html elements localize `content`. Columns, column and list elements localize
   * `elements`. A list item localizes `content` and `elements`. Group, divider,
   * jsonnet, partial and comment elements can't be localized.
   */
  export interface Element {
    /**
     * Target element ID.
     */
    id: string;

    /**
     * Localized text.
     */
    content?: string;

    /**
     * Localized child elements.
     */
    elements?: Array<{ [key: string]: unknown }>;

    /**
     * Localized link.
     */
    href?: string;

    /**
     * Localized raw channel content.
     */
    raw?: { [key: string]: unknown };

    /**
     * Localized image source.
     */
    src?: string;

    /**
     * Localized title, for a meta element.
     */
    title?: string;

    [k: string]: unknown;
  }
}

export interface NotificationReplaceParams {
  /**
   * Template fields accepted in POST and PUT request bodies, nested under a
   * `notification` key.
   */
  notification: NotificationTemplateWritePayload;

  /**
   * Template state after update. Case-insensitive input, normalized to uppercase in
   * the response. Defaults to "DRAFT".
   */
  state?: 'DRAFT' | 'PUBLISHED';
}

export interface NotificationRetrieveContentParams {
  /**
   * Accepts `draft`, `published`, or a version string (e.g., `v001`). Defaults to
   * `published`.
   */
  version?: string;
}

Notifications.Checks = Checks;
Notifications.Previews = Previews;

export declare namespace Notifications {
  export {
    type BaseCheck as BaseCheck,
    type Check as Check,
    type ElementWithChecksums as ElementWithChecksums,
    type NotificationContentGetResponse as NotificationContentGetResponse,
    type NotificationContentMutationResponse as NotificationContentMutationResponse,
    type NotificationContentPutRequest as NotificationContentPutRequest,
    type NotificationElementPutRequest as NotificationElementPutRequest,
    type NotificationGetContent as NotificationGetContent,
    type NotificationLocalePutRequest as NotificationLocalePutRequest,
    type NotificationMetricsResponse as NotificationMetricsResponse,
    type NotificationTemplateAlias as NotificationTemplateAlias,
    type NotificationTemplateContent as NotificationTemplateContent,
    type NotificationTemplateCreateRequest as NotificationTemplateCreateRequest,
    type NotificationTemplateEmail as NotificationTemplateEmail,
    type NotificationTemplatePayload as NotificationTemplatePayload,
    type NotificationTemplatePublishRequest as NotificationTemplatePublishRequest,
    type NotificationTemplateResponse as NotificationTemplateResponse,
    type NotificationTemplateState as NotificationTemplateState,
    type NotificationTemplateSummary as NotificationTemplateSummary,
    type NotificationTemplateUpdateRequest as NotificationTemplateUpdateRequest,
    type NotificationTemplateVersionListResponse as NotificationTemplateVersionListResponse,
    type NotificationTemplateWritePayload as NotificationTemplateWritePayload,
    type VersionNode as VersionNode,
    type NotificationListResponse as NotificationListResponse,
    type NotificationRetrieveContentResponse as NotificationRetrieveContentResponse,
    type NotificationCreateParams as NotificationCreateParams,
    type NotificationRetrieveParams as NotificationRetrieveParams,
    type NotificationListParams as NotificationListParams,
    type NotificationGetMetricsParams as NotificationGetMetricsParams,
    type NotificationListVersionsParams as NotificationListVersionsParams,
    type NotificationPublishParams as NotificationPublishParams,
    type NotificationPutContentParams as NotificationPutContentParams,
    type NotificationPutElementParams as NotificationPutElementParams,
    type NotificationPutLocaleParams as NotificationPutLocaleParams,
    type NotificationReplaceParams as NotificationReplaceParams,
    type NotificationRetrieveContentParams as NotificationRetrieveContentParams,
  };

  export {
    Checks as Checks,
    type CheckUpdateResponse as CheckUpdateResponse,
    type CheckListResponse as CheckListResponse,
    type CheckUpdateParams as CheckUpdateParams,
    type CheckListParams as CheckListParams,
    type CheckDeleteParams as CheckDeleteParams,
  };

  export { Previews as Previews };
}
