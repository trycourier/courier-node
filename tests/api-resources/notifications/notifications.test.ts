// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Courier from '@trycourier/courier';

const client = new Courier({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource notifications', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.notifications.create({
      notification: {
        brand: { id: 'bnd_01kx4mrd0pfzw8wt7pn7p2fzag' },
        content: { elements: [{ type: 'channel' }], version: '2022-01-01' },
        name: 'Welcome Email',
        routing: { strategy_id: 'rs_01kx4h2jdafq8bk9amzvy6hbv0' },
        subscription: { topic_id: 'pt_01kx4h2jdafq8bk9a26x0kvd1t' },
        tags: ['onboarding', 'welcome'],
      },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.notifications.create({
      notification: {
        brand: { id: 'bnd_01kx4mrd0pfzw8wt7pn7p2fzag' },
        content: {
          elements: [
            {
              channels: ['string'],
              if: 'if',
              loop: 'loop',
              ref: 'ref',
              channel: 'email',
              elements: [
                {
                  channels: ['string'],
                  loop: 'loop',
                  ref: 'ref',
                  title: 'Welcome!',
                  type: 'meta',
                },
                {
                  channels: ['string'],
                  if: 'if',
                  loop: 'loop',
                  ref: 'ref',
                  align: 'left',
                  background_color: 'background_color',
                  border_color: 'border_color',
                  border_size: 'border_size',
                  content: 'Hello {{data.name}}.',
                  elements: [
                    {
                      type: 'string',
                      alt_text: 'alt_text',
                      background_color: 'background_color',
                      bold: true,
                      color: 'color',
                      content: 'content',
                      disable_tracking: true,
                      font_size: 'font_size',
                      highlight: 'highlight',
                      href: 'href',
                      italic: true,
                      src: 'src',
                      strikethrough: true,
                      underline: true,
                      width: 'width',
                    },
                  ],
                  font_size: 'font_size',
                  format: 'markdown',
                  line_height: 'line_height',
                  locales: {
                    foo: {
                      content: 'content',
                      elements: [{ foo: 'bar' }],
                      href: 'href',
                      raw: { foo: 'bar' },
                      src: 'src',
                      title: 'title',
                    },
                  },
                  padding: 'padding',
                  text_style: 'text',
                  type: 'text',
                },
              ],
              font_family: 'font_family',
              font_size: 'font_size',
              line_height: 'line_height',
              locales: {
                foo: {
                  content: 'content',
                  elements: [{ foo: 'bar' }],
                  href: 'href',
                  raw: { foo: 'bar' },
                  src: 'src',
                  title: 'title',
                },
              },
              padding: 'padding',
              raw: { foo: 'bar' },
              type: 'channel',
            },
          ],
          version: '2022-01-01',
        },
        name: 'Welcome Email',
        routing: { strategy_id: 'rs_01kx4h2jdafq8bk9amzvy6hbv0' },
        subscription: { topic_id: 'pt_01kx4h2jdafq8bk9a26x0kvd1t' },
        tags: ['onboarding', 'welcome'],
        email: {
          bcc: ['string'],
          cc: ['string'],
          from: 'from',
          reply_to: 'reply_to',
        },
        alias: 'welcome',
      },
      state: 'DRAFT',
      'Idempotency-Key': 'order-ORD-456-user-123',
      'x-idempotency-expiration': '604800',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.notifications.retrieve('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.retrieve('id', { version: 'version' }, { path: '/_stainless_unknown_path' }),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.notifications.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.list(
        {
          cursor: 'cursor',
          event_id: 'event_id',
          limit: 1,
          notes: true,
          tags: 'tags',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('archive', async () => {
    const responsePromise = client.notifications.archive('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getMetrics', async () => {
    const responsePromise = client.notifications.getMetrics('x');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('getMetrics: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.getMetrics(
        'x',
        {
          end: '2019-12-27T18:11:19.117Z',
          granularity: 'HOUR',
          lookback: 'lookback',
          start: '2019-12-27T18:11:19.117Z',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('listVersions', async () => {
    const responsePromise = client.notifications.listVersions('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listVersions: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.listVersions(
        'id',
        { cursor: 'cursor', limit: 10 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('publish', async () => {
    const responsePromise = client.notifications.publish('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('publish: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.publish(
        'id',
        {
          version: 'v321669910225',
          'Idempotency-Key': 'order-ORD-456-user-123',
          'x-idempotency-expiration': '604800',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('putContent: only required params', async () => {
    const responsePromise = client.notifications.putContent('id', {
      content: { elements: [{ type: 'channel' }], version: '2022-01-01' },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('putContent: required and optional params', async () => {
    const response = await client.notifications.putContent('id', {
      content: {
        elements: [
          {
            channels: ['string'],
            if: 'if',
            loop: 'loop',
            ref: 'ref',
            channel: 'email',
            elements: [
              {
                channels: ['string'],
                loop: 'loop',
                ref: 'ref',
                title: 'Welcome!',
                type: 'meta',
              },
              {
                channels: ['string'],
                if: 'if',
                loop: 'loop',
                ref: 'ref',
                align: 'left',
                background_color: 'background_color',
                border_color: 'border_color',
                border_size: 'border_size',
                content: 'Hello {{data.name}}.',
                elements: [
                  {
                    type: 'string',
                    alt_text: 'alt_text',
                    background_color: 'background_color',
                    bold: true,
                    color: 'color',
                    content: 'content',
                    disable_tracking: true,
                    font_size: 'font_size',
                    highlight: 'highlight',
                    href: 'href',
                    italic: true,
                    src: 'src',
                    strikethrough: true,
                    underline: true,
                    width: 'width',
                  },
                ],
                font_size: 'font_size',
                format: 'markdown',
                line_height: 'line_height',
                locales: {
                  foo: {
                    content: 'content',
                    elements: [{ foo: 'bar' }],
                    href: 'href',
                    raw: { foo: 'bar' },
                    src: 'src',
                    title: 'title',
                  },
                },
                padding: 'padding',
                text_style: 'text',
                type: 'text',
              },
            ],
            font_family: 'font_family',
            font_size: 'font_size',
            line_height: 'line_height',
            locales: {
              foo: {
                content: 'content',
                elements: [{ foo: 'bar' }],
                href: 'href',
                raw: { foo: 'bar' },
                src: 'src',
                title: 'title',
              },
            },
            padding: 'padding',
            raw: { foo: 'bar' },
            type: 'channel',
          },
        ],
        version: '2022-01-01',
      },
      state: 'DRAFT',
    });
  });

  // Mock server tests are disabled
  test.skip('putElement: only required params', async () => {
    const responsePromise = client.notifications.putElement('elementId', { id: 'id', type: 'text' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('putElement: required and optional params', async () => {
    const response = await client.notifications.putElement('elementId', {
      id: 'id',
      type: 'text',
      channels: ['string'],
      data: { content: 'bar' },
      if: 'if',
      loop: 'loop',
      ref: 'ref',
      state: 'DRAFT',
    });
  });

  // Mock server tests are disabled
  test.skip('putLocale: only required params', async () => {
    const responsePromise = client.notifications.putLocale('localeId', {
      id: 'id',
      elements: [{ id: 'elem_1' }, { id: 'elem_2' }],
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('putLocale: required and optional params', async () => {
    const response = await client.notifications.putLocale('localeId', {
      id: 'id',
      elements: [
        {
          id: 'elem_1',
          content: 'Hola {{data.name}}.',
          elements: [{ foo: 'bar' }],
          href: 'href',
          raw: { foo: 'bar' },
          src: 'src',
          title: 'title',
        },
        {
          id: 'elem_2',
          content: 'content',
          elements: [{ foo: 'bar' }],
          href: 'href',
          raw: { foo: 'bar' },
          src: 'src',
          title: 'Bienvenido!',
        },
      ],
      state: 'DRAFT',
    });
  });

  // Mock server tests are disabled
  test.skip('replace: only required params', async () => {
    const responsePromise = client.notifications.replace('id', {
      notification: {
        brand: { id: 'id' },
        content: { elements: [{ type: 'channel' }], version: '2022-01-01' },
        name: 'Updated Name',
        routing: { strategy_id: 'strategy_id' },
        subscription: { topic_id: 'topic_id' },
        tags: ['updated'],
      },
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('replace: required and optional params', async () => {
    const response = await client.notifications.replace('id', {
      notification: {
        brand: { id: 'id' },
        content: {
          elements: [
            {
              channels: ['string'],
              if: 'if',
              loop: 'loop',
              ref: 'ref',
              channel: 'email',
              elements: [
                {
                  channels: ['string'],
                  loop: 'loop',
                  ref: 'ref',
                  title: 'Updated',
                  type: 'meta',
                },
                {
                  channels: ['string'],
                  if: 'if',
                  loop: 'loop',
                  ref: 'ref',
                  align: 'left',
                  background_color: 'background_color',
                  border_color: 'border_color',
                  border_size: 'border_size',
                  content: 'Updated content.',
                  elements: [
                    {
                      type: 'string',
                      alt_text: 'alt_text',
                      background_color: 'background_color',
                      bold: true,
                      color: 'color',
                      content: 'content',
                      disable_tracking: true,
                      font_size: 'font_size',
                      highlight: 'highlight',
                      href: 'href',
                      italic: true,
                      src: 'src',
                      strikethrough: true,
                      underline: true,
                      width: 'width',
                    },
                  ],
                  font_size: 'font_size',
                  format: 'markdown',
                  line_height: 'line_height',
                  locales: {
                    foo: {
                      content: 'content',
                      elements: [{ foo: 'bar' }],
                      href: 'href',
                      raw: { foo: 'bar' },
                      src: 'src',
                      title: 'title',
                    },
                  },
                  padding: 'padding',
                  text_style: 'text',
                  type: 'text',
                },
              ],
              font_family: 'font_family',
              font_size: 'font_size',
              line_height: 'line_height',
              locales: {
                foo: {
                  content: 'content',
                  elements: [{ foo: 'bar' }],
                  href: 'href',
                  raw: { foo: 'bar' },
                  src: 'src',
                  title: 'title',
                },
              },
              padding: 'padding',
              raw: { foo: 'bar' },
              type: 'channel',
            },
          ],
          version: '2022-01-01',
        },
        name: 'Updated Name',
        routing: { strategy_id: 'strategy_id' },
        subscription: { topic_id: 'topic_id' },
        tags: ['updated'],
        email: {
          bcc: ['string'],
          cc: ['string'],
          from: 'from',
          reply_to: 'reply_to',
        },
        alias: 'alias',
      },
      state: 'PUBLISHED',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveContent', async () => {
    const responsePromise = client.notifications.retrieveContent('id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveContent: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.notifications.retrieveContent(
        'id',
        { version: 'version' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });
});
