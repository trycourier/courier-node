// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Courier from '@trycourier/courier';

const client = new Courier({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource templates', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.journeys.templates.create('x', {
      channel: 'email',
      notification: {
        brand: { id: 'id' },
        content: { elements: [{ type: 'channel' }], version: '2022-01-01' },
        name: 'Welcome email',
        subscription: { topic_id: 'topic_id' },
        tags: ['string'],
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
    const response = await client.journeys.templates.create('x', {
      channel: 'email',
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
                  if: 'if',
                  loop: 'loop',
                  ref: 'ref',
                  align: 'left',
                  background_color: 'background_color',
                  border_color: 'border_color',
                  border_size: 'border_size',
                  content: 'Welcome!',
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
        name: 'Welcome email',
        subscription: { topic_id: 'topic_id' },
        tags: ['string'],
      },
      providerKey: 'x',
      state: 'state',
      'Idempotency-Key': 'order-ORD-456-user-123',
      'x-idempotency-expiration': '604800',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.journeys.templates.retrieve('x', { templateId: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.journeys.templates.retrieve('x', { templateId: 'x', version: 'version' });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.journeys.templates.list('x');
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
      client.journeys.templates.list(
        'x',
        { cursor: 'cursor', limit: 1 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('archive: only required params', async () => {
    const responsePromise = client.journeys.templates.archive('x', { templateId: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('archive: required and optional params', async () => {
    const response = await client.journeys.templates.archive('x', { templateId: 'x' });
  });

  // Mock server tests are disabled
  test.skip('listVersions: only required params', async () => {
    const responsePromise = client.journeys.templates.listVersions('x', { templateId: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listVersions: required and optional params', async () => {
    const response = await client.journeys.templates.listVersions('x', { templateId: 'x' });
  });

  // Mock server tests are disabled
  test.skip('publish: only required params', async () => {
    const responsePromise = client.journeys.templates.publish('x', { templateId: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('publish: required and optional params', async () => {
    const response = await client.journeys.templates.publish('x', {
      templateId: 'x',
      version: 'v321669910225',
      'Idempotency-Key': 'order-ORD-456-user-123',
      'x-idempotency-expiration': '604800',
    });
  });

  // Mock server tests are disabled
  test.skip('putContent: only required params', async () => {
    const responsePromise = client.journeys.templates.putContent('x', {
      templateId: 'x',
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
    const response = await client.journeys.templates.putContent('x', {
      templateId: 'x',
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
  test.skip('putLocale: only required params', async () => {
    const responsePromise = client.journeys.templates.putLocale('x', {
      templateId: 'x',
      notificationId: 'x',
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
    const response = await client.journeys.templates.putLocale('x', {
      templateId: 'x',
      notificationId: 'x',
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
    const responsePromise = client.journeys.templates.replace('x', {
      templateId: 'x',
      notification: {
        brand: { id: 'id' },
        content: { elements: [{ type: 'text' }], version: '2022-01-01' },
        name: 'name',
        subscription: { topic_id: 'topic_id' },
        tags: ['string'],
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
    const response = await client.journeys.templates.replace('x', {
      templateId: 'x',
      notification: {
        brand: { id: 'id' },
        content: {
          elements: [
            {
              channels: ['string'],
              if: 'if',
              loop: 'loop',
              ref: 'ref',
              align: 'left',
              background_color: 'background_color',
              border_color: 'border_color',
              border_size: 'border_size',
              content: 'content',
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
          version: '2022-01-01',
        },
        name: 'name',
        subscription: { topic_id: 'topic_id' },
        tags: ['string'],
      },
      state: 'state',
    });
  });

  // Mock server tests are disabled
  test.skip('retrieveContent: only required params', async () => {
    const responsePromise = client.journeys.templates.retrieveContent('x', { templateId: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieveContent: required and optional params', async () => {
    const response = await client.journeys.templates.retrieveContent('x', {
      templateId: 'x',
      version: 'version',
    });
  });
});
