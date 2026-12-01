// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import LlamaCloudAdmin from '@llamaindex/llama-cloud-admin';

const client = new LlamaCloudAdmin({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource users', () => {
  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.organizations.users.delete('member_user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('delete: required and optional params', async () => {
    const response = await client.organizations.users.delete('member_user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      body: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
    });
  });

  // Mock server tests are disabled
  test.skip('add: only required params', async () => {
    const responsePromise = client.organizations.users.add('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      body: [{ project_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'] }],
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
  test.skip('add: required and optional params', async () => {
    const response = await client.organizations.users.add('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      body: [
        {
          project_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
          email: 'dev@stainless.com',
          role: 'viewer_v2',
          role_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
          user_id: 'user_id',
        },
      ],
    });
  });

  // Mock server tests are disabled
  test.skip('addToProject: only required params', async () => {
    const responsePromise = client.organizations.users.addToProject('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('addToProject: required and optional params', async () => {
    const response = await client.organizations.users.addToProject('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      project_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('assignRole: only required params', async () => {
    const responsePromise = client.organizations.users.assignRole('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      role_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      user_id: 'user_id',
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
  test.skip('assignRole: required and optional params', async () => {
    const response = await client.organizations.users.assignRole('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      role_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      user_id: 'user_id',
      project_ids: ['182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e'],
    });
  });

  // Mock server tests are disabled
  test.skip('listMembers', async () => {
    const responsePromise = client.organizations.users.listMembers('182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('listProjects: only required params', async () => {
    const responsePromise = client.organizations.users.listProjects('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('listProjects: required and optional params', async () => {
    const response = await client.organizations.users.listProjects('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
    });
  });

  // Mock server tests are disabled
  test.skip('queryProjects: only required params', async () => {
    const responsePromise = client.organizations.users.queryProjects('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('queryProjects: required and optional params', async () => {
    const response = await client.organizations.users.queryProjects('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      include_total: true,
      name: 'name',
      page_size: 1,
      page_token: 'page_token',
    });
  });

  // Mock server tests are disabled
  test.skip('removeFromProject: only required params', async () => {
    const responsePromise = client.organizations.users.removeFromProject(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      { organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', user_id: 'user_id' },
    );
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('removeFromProject: required and optional params', async () => {
    const response = await client.organizations.users.removeFromProject(
      '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      { organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e', user_id: 'user_id' },
    );
  });

  // Mock server tests are disabled
  test.skip('setAccess: only required params', async () => {
    const responsePromise = client.organizations.users.setAccess('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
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
  test.skip('setAccess: required and optional params', async () => {
    const response = await client.organizations.users.setAccess('user_id', {
      organization_id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e',
      organization_role: 'viewer_v2',
      project_roles: [{ project_id: '9b1f2c3d-4e5f-4a6b-8c7d-0e1f2a3b4c5d', role: 'admin' }],
    });
  });
});
