// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as BulkAPI from './bulk';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

export class Bulk extends APIResource {
  /**
   * Ingest user data into a Bulk Job.
   *
   * **Important**: For email-based bulk jobs, each user must include `profile.email`
   * for provider routing to work correctly. The `to.email` field is not sufficient
   * for email provider routing.
   *
   * @example
   * ```ts
   * await client.bulk.addUsers('job_id', {
   *   users: [
   *     {
   *       recipient: 'user_abc',
   *       profile: { email: 'jdoe@example.com' },
   *       data: { name: 'Jane' },
   *     },
   *   ],
   * });
   * ```
   */
  addUsers(jobID: string, body: BulkAddUsersParams, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/bulk/${jobID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Creates a bulk job that sends one message to many users.
   * `{"message": {"event": "..."}}` sends the template an event maps to, to each
   * user's `recipient`. To send a send-style message to each user's `to` instead,
   * add `message.message` with a `template` or `content`: the job then ignores
   * `message.event`, which is still required. Add users with `POST /bulk/{job_id}`,
   * then start the job with `POST /bulk/{job_id}/run`.
   *
   * @example
   * ```ts
   * const response = await client.bulk.createJob({
   *   message: {
   *     event: 'welcome-series',
   *     brand: 'bnd_01kx4mrd0pfzw8wt7pn7p2fzag',
   *     data: { campaign: 'spring-2024' },
   *   },
   * });
   * ```
   */
  createJob(body: BulkCreateJobParams, options?: RequestOptions): APIPromise<BulkCreateJobResponse> {
    return this._client.post('/bulk', { body, ...options });
  }

  /**
   * Returns the users ingested into a bulk job with paging, each carrying the status
   * Courier recorded for it and the id of the message it produced.
   *
   * @example
   * ```ts
   * const response = await client.bulk.listUsers('job_id');
   * ```
   */
  listUsers(
    jobID: string,
    query: BulkListUsersParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<BulkListUsersResponse> {
    return this._client.get(path`/bulk/${jobID}/users`, { query, ...options });
  }

  /**
   * Returns a bulk job's message definition, its status — CREATED, PROCESSING,
   * COMPLETED, or ERROR — and running counts of users received, messages enqueued,
   * and failures. Poll it to follow a job through to completion.
   *
   * @example
   * ```ts
   * const response = await client.bulk.retrieveJob('job_id');
   * ```
   */
  retrieveJob(jobID: string, options?: RequestOptions): APIPromise<BulkRetrieveJobResponse> {
    return this._client.get(path`/bulk/${jobID}`, options);
  }

  /**
   * Starts processing a bulk job, sending to every user ingested into it. Returns
   * 202 Accepted at once. The job runs asynchronously, so poll the job to watch its
   * status and counts.
   *
   * @example
   * ```ts
   * await client.bulk.runJob('job_id');
   * ```
   */
  runJob(jobID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.post(path`/bulk/${jobID}/run`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

/**
 * The message every user in the job gets. By default the job sends the template
 * that `event` maps to, to each user's `recipient`. Set `message` instead to send
 * a send-style message (a `template` or `content`) to each user's `to`. `event` is
 * still required then, but ignored.
 */
export interface InboundBulkMessage {
  /**
   * An event ID mapped to a template (for example `welcome-email`), or a template
   * ID. Ignored when `message` is set.
   */
  event: string;

  brand?: string | null;

  /**
   * @deprecated Ignored. To send Elemental content, put it in `message.content`
   * instead of setting `event`.
   */
  content?: Shared.ElementalContentSugar | Shared.ElementalContent | null;

  data?: { [key: string]: unknown } | null;

  locale?: { [key: string]: { [key: string]: unknown } } | null;

  /**
   * A send-style message to send to each user's `to`. When set, the job sends this
   * and ignores `event`.
   */
  message?: InboundBulkMessage.Message;

  override?: { [key: string]: unknown } | null;

  /**
   * @deprecated Ignored. To send a template, put it in `message.template` instead of
   * setting `event`.
   */
  template?: string | null;
}

export namespace InboundBulkMessage {
  /**
   * A send-style message to send to each user's `to`. When set, the job sends this
   * and ignores `event`.
   */
  export interface Message {
    brand_id?: string;

    channels?: Shared.MessageChannels;

    /**
     * Elemental content to send instead of a template.
     */
    content?: Shared.ElementalContentSugar | Shared.ElementalContent;

    /**
     * Data for every user, merged with each user's own `data`.
     */
    data?: { [key: string]: unknown };

    metadata?: Message.Metadata;

    providers?: Shared.MessageProviders;

    routing?: Shared.MessageRouting;

    /**
     * Template ID or alias to send.
     */
    template?: string;
  }

  export namespace Message {
    export interface Metadata {
      event?: string | null;

      tags?: Array<string> | null;

      trace_id?: string | null;

      utm?: Shared.Utm | null;
    }
  }
}

export interface InboundBulkMessageUser {
  /**
   * User-specific data that will be merged with message.data
   */
  data?: unknown;

  preferences?: Shared.RecipientPreferences | null;

  /**
   * User profile information. For email-based bulk jobs, `profile.email` is required
   * for provider routing to determine if the message can be delivered. The email
   * address should be provided here rather than in `to.email`.
   */
  profile?: { [key: string]: unknown } | null;

  /**
   * The user's ID. With `message.event`, this is who the message goes to. With
   * `message.message`, the message goes to `to`.
   */
  recipient?: string | null;

  /**
   * Who the message goes to with `message.message`. For email routing, put the
   * address in `profile.email`, not `to.email`.
   */
  to?: Shared.UserRecipient | null;
}

export interface BulkCreateJobResponse {
  jobId: string;
}

export interface BulkListUsersResponse {
  items: Array<BulkListUsersResponse.Item>;

  paging: Shared.Paging;
}

export namespace BulkListUsersResponse {
  export interface Item extends BulkAPI.InboundBulkMessageUser {
    /**
     * Whether this user's message was handed to the send pipeline, not whether it was
     * delivered. PENDING: not processed yet. ENQUEUED: the message was created, and
     * this is final for the bulk record, so read delivery status from
     * `GET /messages/{message_id}` with the user's `messageId`. ERROR: the message
     * couldn't be created.
     */
    status: 'PENDING' | 'ENQUEUED' | 'ERROR';

    messageId?: string | null;
  }
}

export interface BulkRetrieveJobResponse {
  job: BulkRetrieveJobResponse.Job;
}

export namespace BulkRetrieveJobResponse {
  export interface Job {
    /**
     * The message every user in the job gets. By default the job sends the template
     * that `event` maps to, to each user's `recipient`. Set `message` instead to send
     * a send-style message (a `template` or `content`) to each user's `to`. `event` is
     * still required then, but ignored.
     */
    definition: BulkAPI.InboundBulkMessage;

    enqueued: number;

    failures: number;

    received: number;

    status: 'CREATED' | 'PROCESSING' | 'COMPLETED' | 'ERROR';
  }
}

export interface BulkAddUsersParams {
  users: Array<InboundBulkMessageUser>;
}

export interface BulkCreateJobParams {
  /**
   * The message every user in the job gets. By default the job sends the template
   * that `event` maps to, to each user's `recipient`. Set `message` instead to send
   * a send-style message (a `template` or `content`) to each user's `to`. `event` is
   * still required then, but ignored.
   */
  message: InboundBulkMessage;
}

export interface BulkListUsersParams {
  /**
   * A unique identifier that allows for fetching the next set of users added to the
   * bulk job
   */
  cursor?: string | null;
}

export declare namespace Bulk {
  export {
    type InboundBulkMessage as InboundBulkMessage,
    type InboundBulkMessageUser as InboundBulkMessageUser,
    type BulkCreateJobResponse as BulkCreateJobResponse,
    type BulkListUsersResponse as BulkListUsersResponse,
    type BulkRetrieveJobResponse as BulkRetrieveJobResponse,
    type BulkAddUsersParams as BulkAddUsersParams,
    type BulkCreateJobParams as BulkCreateJobParams,
    type BulkListUsersParams as BulkListUsersParams,
  };
}
