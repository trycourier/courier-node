// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Courier from '@trycourier/courier';

const client = new Courier({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource templates', () => {
  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.tenants.templates.retrieve('template_id', { tenant_id: 'tenant_id' });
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
    const response = await client.tenants.templates.retrieve('template_id', { tenant_id: 'tenant_id' });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.tenants.templates.list('tenant_id');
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
      client.tenants.templates.list(
        'tenant_id',
        { cursor: 'cursor', limit: 0 },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Courier.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.tenants.templates.delete('template_id', { tenant_id: 'tenant_id' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: required and optional params', async () => {
    const response = await client.tenants.templates.delete('template_id', { tenant_id: 'tenant_id' });
  });

  // Mock server tests are disabled
  test.skip('publish: only required params', async () => {
    const responsePromise = client.tenants.templates.publish('template_id', { tenant_id: 'tenant_id' });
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
    const response = await client.tenants.templates.publish('template_id', {
      tenant_id: 'tenant_id',
      version: 'latest',
    });
  });

  // Mock server tests are disabled
  test.skip('replace: only required params', async () => {
    const responsePromise = client.tenants.templates.replace('template_id', {
      tenant_id: 'tenant_id',
      template: { content: { elements: [{ type: 'channel' }], version: '2022-01-01' } },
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
    const response = await client.tenants.templates.replace('template_id', {
      tenant_id: 'tenant_id',
      template: {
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
                  content: 'Hello {{name}}',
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
          scope: 'default',
        },
        channels: {
          foo: {
            brand_id: 'brand_id',
            if: 'if',
            metadata: {
              utm: {
                campaign: 'campaign',
                content: 'content',
                medium: 'medium',
                source: 'source',
                term: 'term',
              },
            },
            override: { foo: 'bar' },
            providers: ['string'],
            routing_method: 'all',
            timeouts: { channel: 0, provider: 0 },
          },
        },
        providers: {
          foo: {
            if: 'if',
            metadata: {
              utm: {
                campaign: 'campaign',
                content: 'content',
                medium: 'medium',
                source: 'source',
                term: 'term',
              },
            },
            override: { foo: 'bar' },
            timeouts: 0,
          },
        },
        routing: { channels: ['email'], method: 'single' },
      },
      published: true,
    });
  });
});
