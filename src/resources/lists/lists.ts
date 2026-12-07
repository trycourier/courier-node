// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as SubscriptionsAPI from './subscriptions';
import {
  SubscriptionAddParams,
  SubscriptionListParams,
  SubscriptionListResponse,
  SubscriptionSubscribeParams,
  SubscriptionSubscribeUserParams,
  SubscriptionUnsubscribeUserParams,
  Subscriptions,
} from './subscriptions';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Manage static groups of users that you subscribe explicitly, and send to them by list id or list pattern.
 */
export class Lists extends APIResource {
  subscriptions: SubscriptionsAPI.Subscriptions = new SubscriptionsAPI.Subscriptions(this._client);

  /**
   * Returns one list by id with its name and created and updated timestamps. Fetch
   * its subscribers separately with the subscriptions endpoint.
   *
   * @example
   * ```ts
   * const subscriptionList = await client.lists.retrieve(
   *   'list_id',
   * );
   * ```
   */
  retrieve(listID: string, options?: RequestOptions): APIPromise<SubscriptionList> {
    return this._client.get(path`/lists/${listID}`, options);
  }

  /**
   * Creates or replaces a list from a name and preferences. Subscribers are managed
   * through the separate subscriptions endpoints.
   *
   * This replaces the list's name and preferences: a field left out of the body is
   * cleared. To change one field, retrieve the list first and send it back with your
   * change.
   *
   * @example
   * ```ts
   * await client.lists.update('list_id', {
   *   name: 'Product Updates',
   * });
   * ```
   */
  update(listID: string, body: ListUpdateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.put(path`/lists/${listID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Returns the workspace's lists, filterable by a pattern to fetch a subset such as
   * every regional list. Paged by cursor.
   *
   * @example
   * ```ts
   * const lists = await client.lists.list();
   * ```
   */
  list(
    query: ListListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ListListResponse> {
    return this._client.get('/lists', { query, ...options });
  }

  /**
   * Deletes a list, halting sends that target it. A previously deleted list can be
   * brought back with the companion restore endpoint.
   *
   * @example
   * ```ts
   * await client.lists.delete('list_id');
   * ```
   */
  delete(listID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/lists/${listID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Restores a previously deleted list along with its subscribers, so a list removed
   * by mistake can be brought back rather than rebuilt.
   *
   * @example
   * ```ts
   * await client.lists.restore('list_id');
   * ```
   */
  restore(listID: string, body: ListRestoreParams, options?: RequestOptions): APIPromise<void> {
    return this._client.put(path`/lists/${listID}/restore`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }
}

export interface PutSubscriptionsRecipient {
  recipientId: string;

  preferences?: Shared.RecipientPreferences | null;
}

export interface SubscriptionList {
  id: string;

  name: string;

  created?: string | null;

  updated?: string | null;
}

export interface ListListResponse {
  items: Array<SubscriptionList>;

  paging: Shared.Paging;
}

export interface ListUpdateParams {
  name: string;

  preferences?: Shared.RecipientPreferences | null;
}

export interface ListListParams {
  /**
   * A unique identifier that allows for fetching the next page of lists.
   */
  cursor?: string | null;

  /**
   * "A pattern used to filter the list items returned. Pattern types supported:
   * exact match on `list_id` or a pattern of one or more pattern parts. you may
   * replace a part with either: `*` to match all parts in that position, or `**` to
   * signify a wildcard `endsWith` pattern match."
   */
  pattern?: string | null;
}

export interface ListRestoreParams {}

Lists.Subscriptions = Subscriptions;

export declare namespace Lists {
  export {
    type PutSubscriptionsRecipient as PutSubscriptionsRecipient,
    type SubscriptionList as SubscriptionList,
    type ListListResponse as ListListResponse,
    type ListUpdateParams as ListUpdateParams,
    type ListListParams as ListListParams,
    type ListRestoreParams as ListRestoreParams,
  };

  export {
    Subscriptions as Subscriptions,
    type SubscriptionListResponse as SubscriptionListResponse,
    type SubscriptionListParams as SubscriptionListParams,
    type SubscriptionAddParams as SubscriptionAddParams,
    type SubscriptionSubscribeParams as SubscriptionSubscribeParams,
    type SubscriptionSubscribeUserParams as SubscriptionSubscribeUserParams,
    type SubscriptionUnsubscribeUserParams as SubscriptionUnsubscribeUserParams,
  };
}
