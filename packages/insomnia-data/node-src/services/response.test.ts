import { services } from 'insomnia-data';
import { describe, expect, it } from 'vitest';

describe('response.create()', () => {
  it('keeps all responses when maxHistoryResponses is -1', async () => {
    const workspace = await services.workspace.create({
      name: 'Workspace',
    });
    const request = await services.request.create({
      name: 'Request',
      parentId: workspace._id,
      url: 'https://example.com',
    });

    for (let i = 0; i < 5; i++) {
      await services.response.create(
        {
          parentId: request._id,
          statusCode: 200,
        },
        -1,
      );
    }

    const responses = await services.response.findByParentId(request._id);
    expect(responses).toHaveLength(5);
  });

  it('prunes responses when maxHistoryResponses is limited', async () => {
    const workspace = await services.workspace.create({
      name: 'Workspace',
    });
    const request = await services.request.create({
      name: 'Request',
      parentId: workspace._id,
      url: 'https://example.com',
    });

    for (let i = 0; i < 5; i++) {
      await services.response.create(
        {
          parentId: request._id,
          statusCode: 200,
        },
        3,
      );
    }

    const responses = await services.response.findByParentId(request._id);
    expect(responses).toHaveLength(4);
  });
});
