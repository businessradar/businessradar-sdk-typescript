// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import BusinessRadar from '@businessradar/businessradar';

const client = new BusinessRadar({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource compliance', () => {
  // Mock server tests are disabled
  test.skip('create', async () => {
    const responsePromise = client.compliance.create();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.compliance.create(
        {
          adverse_media_monitoring_enabled: true,
          company_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          director_role_groups: ['BOARD'],
          directors_screening_enabled: true,
          entities: [
            {
              name: 'x',
              address_locality: 'address_locality',
              address_region: 'address_region',
              aliases: ['x'],
              country: 'AF',
              date_of_birth: 'date_of_birth',
              entity_type: 'individual',
              first_name: 'first_name',
              identifiers: [{ scheme: 'IMO', value: 'x' }],
              last_name: 'last_name',
              middle_name: 'middle_name',
              postal_code: 'postal_code',
              street_address: 'street_address',
            },
          ],
          name: 'name',
          ownership_screening_threshold: 0,
          sanction_monitoring_enabled: true,
          ubo_screening_enabled: true,
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(BusinessRadar.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('retrieve', async () => {
    const responsePromise = client.compliance.retrieve('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.compliance.list();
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
      client.compliance.list(
        {
          adverse_media_monitoring_enabled: true,
          compliance_score: 'high',
          created_at__gte: '2019-12-27T18:11:19.117Z',
          created_at__lte: '2019-12-27T18:11:19.117Z',
          next_key: 'next_key',
          order: 'asc',
          page_size: 0,
          results_changed_at__gte: '2019-12-27T18:11:19.117Z',
          results_changed_at__lte: '2019-12-27T18:11:19.117Z',
          sanction_monitoring_enabled: true,
          sorting: 'created_at',
          status: 'completed',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(BusinessRadar.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('listResults', async () => {
    const responsePromise = client.compliance.listResults('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listResults: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.compliance.listResults(
        '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
        {
          entity: 'entity',
          exclude_automated_false_positives: true,
          is_cluster_head: true,
          min_confidence: 0,
          next_key: 'next_key',
          order: 'asc',
          page_size: 0,
          result_type: 'adverse_media',
          sorting: 'confidence',
          source_type: 'enforcement',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(BusinessRadar.NotFoundError);
  });
});
