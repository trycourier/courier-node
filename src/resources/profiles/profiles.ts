// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as ListsAPI from './lists';
import {
  ListDeleteResponse,
  ListRetrieveParams,
  ListRetrieveResponse,
  ListSubscribeParams,
  ListSubscribeResponse,
  Lists,
} from './lists';
import { APIPromise } from '../../core/api-promise';
import { buildHeaders } from '../../internal/headers';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Store the contact information Courier delivers to for each user — email, phone number, push tokens, and any custom data you send to.
 */
export class Profiles extends APIResource {
  lists: ListsAPI.Lists = new ListsAPI.Lists(this._client);

  /**
   * Merges the supplied values into a user's profile, creating it if absent and
   * leaving any key you omit untouched. Prefer this for everyday writes.
   *
   * @example
   * ```ts
   * const profile = await client.profiles.create('user_id', {
   *   profile: {
   *     email: 'jdoe@example.com',
   *     phone_number: '+15558675309',
   *   },
   * });
   * ```
   */
  create(
    userID: string,
    params: ProfileCreateParams,
    options?: RequestOptions,
  ): APIPromise<ProfileCreateResponse> {
    const {
      'Idempotency-Key': idempotencyKey,
      'x-idempotency-expiration': xIdempotencyExpiration,
      ...body
    } = params;
    return this._client.post(path`/profiles/${userID}`, {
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
   * Returns a user's stored profile, including the email address, phone number, and
   * push tokens Courier can reach them on. `preferences` holds the legacy
   * per-notification and per-category preferences, which sends still apply. For
   * subscription topic preferences, use `GET /users/{user_id}/preferences`.
   *
   * @example
   * ```ts
   * const profile = await client.profiles.retrieve('user_id');
   * ```
   */
  retrieve(userID: string, options?: RequestOptions): APIPromise<ProfileRetrieveResponse> {
    return this._client.get(path`/profiles/${userID}`, options);
  }

  /**
   * Applies a JSON Patch to a user profile, adding, removing, or replacing
   * individual fields without sending the whole object.
   *
   * @example
   * ```ts
   * await client.profiles.update('user_id', {
   *   patch: [
   *     {
   *       op: 'replace',
   *       path: '/email',
   *       value: 'jdoe@example.com',
   *     },
   *   ],
   * });
   * ```
   */
  update(userID: string, body: ProfileUpdateParams, options?: RequestOptions): APIPromise<void> {
    return this._client.patch(path`/profiles/${userID}`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Deletes a user's profile and stored contact details. List subscriptions and
   * preferences are separate resources, so remove those too if required.
   *
   * @example
   * ```ts
   * await client.profiles.delete('user_id');
   * ```
   */
  delete(userID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/profiles/${userID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Overwrites a user profile in full, removing any key absent from the request
   * body. Use the patch endpoint when changing a single field. The legacy
   * `preferences` are kept apart from `profile` on the user's record, so a replace
   * leaves them unchanged.
   *
   * @example
   * ```ts
   * const response = await client.profiles.replace('user_id', {
   *   profile: {
   *     email: 'jdoe@example.com',
   *     phone_number: '+15558675309',
   *     locale: 'en-US',
   *   },
   * });
   * ```
   */
  replace(
    userID: string,
    body: ProfileReplaceParams,
    options?: RequestOptions,
  ): APIPromise<ProfileReplaceResponse> {
    return this._client.put(path`/profiles/${userID}`, { body, ...options });
  }
}

export interface SubscribeToListsRequestItem {
  listId: string;

  preferences?: Shared.RecipientPreferences | null;
}

export interface ProfileCreateResponse {
  status: 'SUCCESS';
}

export interface ProfileRetrieveResponse {
  profile: { [key: string]: unknown };

  /**
   * The legacy per-notification and per-category preferences: an object with
   * `notifications` (keyed by notification template ID) and `categories` (keyed by
   * category ID), or `{}` when none are set. Sends still apply them, and replacing
   * the profile leaves them unchanged. Subscription topic preferences are at
   * `GET /users/{user_id}/preferences`.
   */
  preferences?: Shared.RecipientPreferences | null;
}

export interface ProfileReplaceResponse {
  status: 'SUCCESS';
}

export interface ProfileCreateParams {
  /**
   * Body param
   */
  profile: { [key: string]: unknown };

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

export interface ProfileUpdateParams {
  /**
   * List of patch operations to apply to the profile.
   */
  patch: Array<ProfileUpdateParams.Patch>;
}

export namespace ProfileUpdateParams {
  /**
   * One JSON Patch (RFC 6902) operation.
   */
  export interface Patch {
    /**
     * The operation to perform: `add`, `remove`, `replace`, `move`, `copy` or `test`.
     */
    op: string;

    /**
     * The JSON Pointer to the part of the profile to operate on, such as `/email`.
     */
    path: string;

    /**
     * The JSON Pointer to copy or move from, for `move` and `copy`.
     */
    from?: string;

    /**
     * The value for `add`, `replace` and `test`, as any JSON value: a string, number,
     * boolean, object, array or null. `remove`, `move` and `copy` take no value.
     */
    value?: unknown;
  }
}

export interface ProfileReplaceParams {
  profile: { [key: string]: unknown };
}

Profiles.Lists = Lists;

export declare namespace Profiles {
  export {
    type SubscribeToListsRequestItem as SubscribeToListsRequestItem,
    type ProfileCreateResponse as ProfileCreateResponse,
    type ProfileRetrieveResponse as ProfileRetrieveResponse,
    type ProfileReplaceResponse as ProfileReplaceResponse,
    type ProfileCreateParams as ProfileCreateParams,
    type ProfileUpdateParams as ProfileUpdateParams,
    type ProfileReplaceParams as ProfileReplaceParams,
  };

  export {
    Lists as Lists,
    type ListRetrieveResponse as ListRetrieveResponse,
    type ListDeleteResponse as ListDeleteResponse,
    type ListSubscribeResponse as ListSubscribeResponse,
    type ListRetrieveParams as ListRetrieveParams,
    type ListSubscribeParams as ListSubscribeParams,
  };
}
