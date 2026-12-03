// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as Shared from '../../shared';
import * as TenantsAPI from '../tenants';
import * as VersionsAPI from './versions';
import { VersionRetrieveParams, Versions } from './versions';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Manage the templates and template versions scoped to a single tenant, including the ones authored in the embedded designer.
 */
export class Templates extends APIResource {
  versions: VersionsAPI.Versions = new VersionsAPI.Versions(this._client);

  /**
   * Returns a tenant's notification template with its content, version, and created,
   * updated, and published timestamps.
   *
   * @example
   * ```ts
   * const baseTemplateTenantAssociation =
   *   await client.tenants.templates.retrieve('template_id', {
   *     tenant_id: 'tenant_id',
   *   });
   * ```
   */
  retrieve(
    templateID: string,
    params: TemplateRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<TenantsAPI.BaseTemplateTenantAssociation> {
    const { tenant_id } = params;
    return this._client.get(path`/tenants/${tenant_id}/templates/${templateID}`, options);
  }

  /**
   * Lists a tenant's notification templates, each carrying its version and published
   * timestamp. Paged.
   *
   * @example
   * ```ts
   * const templates = await client.tenants.templates.list(
   *   'tenant_id',
   * );
   * ```
   */
  list(
    tenantID: string,
    query: TemplateListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<TemplateListResponse> {
    return this._client.get(path`/tenants/${tenantID}/templates`, { query, ...options });
  }

  /**
   * Deletes a tenant's notification template by id. Sends for that tenant then use
   * the workspace template registered under the same id.
   *
   * @example
   * ```ts
   * await client.tenants.templates.delete('template_id', {
   *   tenant_id: 'tenant_id',
   * });
   * ```
   */
  delete(templateID: string, params: TemplateDeleteParams, options?: RequestOptions): APIPromise<void> {
    const { tenant_id } = params;
    return this._client.delete(path`/tenants/${tenant_id}/templates/${templateID}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Publishes a version of a tenant's notification template, making it the content
   * that tenant's sends render from until you publish another.
   *
   * @example
   * ```ts
   * const postTenantTemplatePublishResponse =
   *   await client.tenants.templates.publish('template_id', {
   *     tenant_id: 'tenant_id',
   *     version: 'latest',
   *   });
   * ```
   */
  publish(
    templateID: string,
    params: TemplatePublishParams,
    options?: RequestOptions,
  ): APIPromise<TenantsAPI.PostTenantTemplatePublishResponse> {
    const { tenant_id, ...body } = params;
    return this._client.post(path`/tenants/${tenant_id}/templates/${templateID}/publish`, {
      body,
      ...options,
    });
  }

  /**
   * Creates or updates a notification template scoped to one tenant, letting a
   * tenant override the content the workspace template would send.
   *
   * This is an upsert: it creates when the tenant has no template under
   * `template_id`, and updates when it does. On the create half, content must place
   * its elements inside a channel block —
   * `{ "type": "channel", "channel": "email", "elements": [...] }` — or the request
   * returns `400`. The template designer renders only the channel block matching the
   * tab it draws, so content stored without one cannot be opened. An empty
   * `elements` array is accepted, as is the `{ title, body }` shorthand, which has
   * no elements to wrap. Updates are not checked, so tenant templates already stored
   * without a wrapper stay editable.
   *
   * @example
   * ```ts
   * const putTenantTemplateResponse =
   *   await client.tenants.templates.replace('template_id', {
   *     tenant_id: 'tenant_id',
   *     template: {
   *       content: {
   *         version: '2022-01-01',
   *         elements: [
   *           {
   *             type: 'channel',
   *             channel: 'email',
   *             elements: [
   *               { type: 'text', content: 'Hello {{name}}' },
   *             ],
   *           },
   *         ],
   *       },
   *       routing: { method: 'single', channels: ['email'] },
   *     },
   *     published: true,
   *   });
   * ```
   */
  replace(
    templateID: string,
    params: TemplateReplaceParams,
    options?: RequestOptions,
  ): APIPromise<TenantsAPI.PutTenantTemplateResponse> {
    const { tenant_id, ...body } = params;
    return this._client.put(path`/tenants/${tenant_id}/templates/${templateID}`, { body, ...options });
  }
}

export interface TemplateListResponse {
  /**
   * Set to true when there are more pages that can be retrieved.
   */
  has_more: boolean;

  /**
   * Always set to `list`. Represents the type of this object.
   */
  type: 'list';

  /**
   * A url that may be used to generate these results.
   */
  url: string;

  /**
   * A pointer to the next page of results. Defined only when `has_more` is set to
   * true
   */
  cursor?: string | null;

  items?: Array<TemplateListResponse.Item> | null;

  /**
   * A url that may be used to generate fetch the next set of results. Defined only
   * when `has_more` is set to true
   */
  next_url?: string | null;
}

export namespace TemplateListResponse {
  export interface Item extends TenantsAPI.BaseTemplateTenantAssociation {
    /**
     * The template's data containing it's routing configs
     */
    data: Item.Data;
  }

  export namespace Item {
    /**
     * The template's data containing it's routing configs
     */
    export interface Data {
      routing: Shared.MessageRouting;
    }
  }
}

export interface TemplateRetrieveParams {
  /**
   * Id of the tenant for which to retrieve the template.
   */
  tenant_id: string;
}

export interface TemplateListParams {
  /**
   * Continue the pagination with the next cursor
   */
  cursor?: string | null;

  /**
   * The number of templates to return (defaults to 20, maximum value of 100)
   */
  limit?: number | null;
}

export interface TemplateDeleteParams {
  /**
   * Id of the tenant that owns the template.
   */
  tenant_id: string;
}

export interface TemplatePublishParams {
  /**
   * Path param: Id of the tenant that owns the template.
   */
  tenant_id: string;

  /**
   * Body param: The version of the template to publish: "latest", or a version
   * string, which is "v" followed by an ISO 8601 timestamp (e.g.,
   * "v2026-11-20T15:04:05.123Z"). If not provided, defaults to "latest".
   */
  version?: string;
}

export interface TemplateReplaceParams {
  /**
   * Path param: Id of the tenant for which to create or update the template.
   */
  tenant_id: string;

  /**
   * Body param: Template configuration for creating or updating a tenant
   * notification template
   */
  template: TenantsAPI.TenantTemplateInput;

  /**
   * Body param: Whether to publish the template immediately after saving. When true,
   * the template becomes the active/published version. When false (default), the
   * template is saved as a draft.
   */
  published?: boolean;
}

Templates.Versions = Versions;

export declare namespace Templates {
  export {
    type TemplateListResponse as TemplateListResponse,
    type TemplateRetrieveParams as TemplateRetrieveParams,
    type TemplateListParams as TemplateListParams,
    type TemplateDeleteParams as TemplateDeleteParams,
    type TemplatePublishParams as TemplatePublishParams,
    type TemplateReplaceParams as TemplateReplaceParams,
  };

  export { Versions as Versions, type VersionRetrieveParams as VersionRetrieveParams };
}
