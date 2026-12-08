// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Look up the messages Courier has accepted, inspect their delivery history and rendered output, and cancel, resend, or archive them.
 */
export class Messages extends APIResource {
  /**
   * Returns a sent message's status, recipient, event, and per-provider delivery
   * detail, with timestamps for enqueued, sent, delivered, opened, and clicked. A
   * message held by `delay` returns 404 until it is sent. To stop one, pass the
   * `requestId` the send returned to the cancel endpoint.
   */
  retrieve(messageID: string, options?: RequestOptions): APIPromise<MessageRetrieveResponse> {
    return this._client.get(path`/messages/${messageID}`, options);
  }

  /**
   * Returns previously sent messages, most recent first, each carrying its status,
   * recipient, channel, and provider. Paged by cursor.
   */
  list(
    query: MessageListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageListResponse> {
    return this._client.get('/messages', { query, ...options });
  }

  /**
   * Cancels a message that is still in the delivery pipeline and returns the message
   * record with its resulting canceled or failed status.
   */
  cancel(messageID: string, options?: RequestOptions): APIPromise<MessageDetails> {
    return this._client.post(path`/messages/${messageID}/cancel`, options);
  }

  /**
   * Returns the rendered content Courier delivered for a message, broken out per
   * channel, to confirm what the recipient received.
   */
  content(messageID: string, options?: RequestOptions): APIPromise<MessageContentResponse> {
    return this._client.get(path`/messages/${messageID}/output`, options);
  }

  /**
   * Returns the ordered event history for a sent message, one entry per status
   * transition with its timestamp.
   */
  history(
    messageID: string,
    query: MessageHistoryParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MessageHistoryResponse> {
    return this._client.get(path`/messages/${messageID}/history`, { query, ...options });
  }

  /**
   * Resends a previously sent message to the same recipient and content, returning a
   * new messageId. The original send request is not modified.
   */
  resend(messageID: string, options?: RequestOptions): APIPromise<MessageResendResponse> {
    return this._client.post(path`/messages/${messageID}/resend`, options);
  }
}

export interface MessageDetails {
  /**
   * A unique identifier associated with the message you wish to retrieve (results
   * from a send).
   */
  id: string;

  /**
   * A UTC timestamp at which Courier received the message request. Stored as a
   * millisecond representation of the Unix epoch.
   */
  enqueued: number;

  /**
   * A unique identifier associated with the event of the delivered message.
   */
  event: string;

  /**
   * A unique identifier associated with the notification of the delivered message.
   */
  notification: string;

  /**
   * A unique identifier associated with the recipient of the delivered message.
   */
  recipient: string;

  /**
   * The current status of the message.
   */
  status:
    | 'CANCELED'
    | 'CLICKED'
    | 'DELAYED'
    | 'DELIVERED'
    | 'DIGESTED'
    | 'ENQUEUED'
    | 'FILTERED'
    | 'OPENED'
    | 'ROUTED'
    | 'SENT'
    | 'SIMULATED'
    | 'THROTTLED'
    | 'UNDELIVERABLE'
    | 'UNMAPPED'
    | 'UNROUTABLE';

  /**
   * A UTC timestamp at which the recipient clicked on a tracked link for the first
   * time. Stored as a millisecond representation of the Unix epoch.
   */
  clicked?: number;

  /**
   * A UTC timestamp at which the Integration provider delivered the message. Stored
   * as a millisecond representation of the Unix epoch.
   */
  delivered?: number;

  /**
   * A message describing the error that occurred.
   */
  error?: string | null;

  /**
   * A UTC timestamp at which the recipient opened a message for the first time.
   * Stored as a millisecond representation of the Unix epoch.
   */
  opened?: number;

  /**
   * The reason for the current status of the message.
   */
  reason?:
    | 'BOUNCED'
    | 'FAILED'
    | 'FILTERED'
    | 'NO_CHANNELS'
    | 'NO_PROVIDERS'
    | 'OPT_IN_REQUIRED'
    | 'PROVIDER_ERROR'
    | 'UNPUBLISHED'
    | 'UNSUBSCRIBED'
    | null;

  /**
   * A UTC timestamp at which Courier passed the message to the Integration provider.
   * Stored as a millisecond representation of the Unix epoch.
   */
  sent?: number;
}

export interface MessageRetrieveResponse extends MessageDetails {
  providers?: Array<{ [key: string]: unknown }> | null;
}

export interface MessageListResponse {
  /**
   * Paging information for the result set.
   */
  paging: Shared.Paging;

  /**
   * An array of messages with their details.
   */
  results: Array<MessageDetails>;
}

export interface MessageContentResponse {
  /**
   * An array of render output of a previously sent message.
   */
  results: Array<MessageContentResponse.Result>;
}

export namespace MessageContentResponse {
  export interface Result {
    /**
     * The channel used for rendering the message.
     */
    channel: string;

    /**
     * The ID of channel used for rendering the message.
     */
    channel_id: string;

    /**
     * Content details of the rendered message.
     */
    content: Result.Content;
  }

  export namespace Result {
    /**
     * Content details of the rendered message.
     */
    export interface Content {
      /**
       * The blocks of the rendered message.
       */
      blocks: Array<Content.Block>;

      /**
       * The body of the rendered message.
       */
      body: string;

      /**
       * The html content of the rendered message.
       */
      html: string;

      /**
       * The subject of the rendered message.
       */
      subject: string;

      /**
       * The text of the rendered message.
       */
      text: string;

      /**
       * The title of the rendered message.
       */
      title: string;
    }

    export namespace Content {
      export interface Block {
        /**
         * The block text of the rendered message block.
         */
        text: string;

        /**
         * The block type of the rendered message block.
         */
        type: string;
      }
    }
  }
}

export interface MessageHistoryResponse {
  results: Array<{ [key: string]: unknown }>;
}

export interface MessageResendResponse {
  /**
   * The new message id for the resent message. It is distinct from the id of the
   * original message that was resent.
   */
  messageId: string;
}

export interface MessageListParams {
  /**
   * Filters on archive state. `true` returns only archived messages, and `false`
   * returns only messages that are not archived. Leave it out to return both.
   */
  archived?: boolean | null;

  /**
   * A unique identifier that allows for fetching the next set of messages.
   */
  cursor?: string | null;

  /**
   * The enqueued datetime of a message to filter out messages received before.
   */
  enqueued_after?: string | null;

  /**
   * A unique identifier representing the event that was used to send the event.
   */
  event?: string | null;

  /**
   * A unique identifier representing the list the message was sent to.
   */
  list?: string | null;

  /**
   * A unique identifier representing the message_id returned from either /send or
   * /send/list.
   */
  messageId?: string | null;

  /**
   * A unique identifier representing the notification that was used to send the
   * event.
   */
  notification?: string | null;

  /**
   * The key assocated to the provider you want to filter on. E.g., sendgrid, inbox,
   * twilio, slack, msteams, etc. Allows multiple values to be set in query
   * parameters.
   */
  provider?: Array<string | null>;

  /**
   * The recipient's user id or email address. Matches either.
   */
  recipient?: string | null;

  /**
   * An indicator of the current status of the message. Allows multiple values to be
   * set in query parameters.
   */
  status?: Array<string | null>;

  /**
   * A tag placed in the metadata.tags during a notification send. Allows multiple
   * values to be set in query parameters.
   */
  tag?: Array<string | null>;

  /**
   * A comma delimited list of 'tags'. Messages will be returned if they match any of
   * the tags passed in.
   */
  tags?: string | null;

  /**
   * Messages sent with the context of a Tenant
   */
  tenant_id?: string | null;

  /**
   * The unique identifier used to trace the requests
   */
  traceId?: string | null;
}

export interface MessageHistoryParams {
  /**
   * A supported Message History type that will filter the events returned.
   */
  type?: string | null;
}

export declare namespace Messages {
  export {
    type MessageDetails as MessageDetails,
    type MessageRetrieveResponse as MessageRetrieveResponse,
    type MessageListResponse as MessageListResponse,
    type MessageContentResponse as MessageContentResponse,
    type MessageHistoryResponse as MessageHistoryResponse,
    type MessageResendResponse as MessageResendResponse,
    type MessageListParams as MessageListParams,
    type MessageHistoryParams as MessageHistoryParams,
  };
}
