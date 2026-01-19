import { Injectable } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';

@Injectable()
export class ElasticService {
  private client: Client;

  constructor() {
    this.client = new Client({
      node: 'http://localhost:9200',
    });
  }

  async indexItem(item: {
    id: string;
    userId: string;
    title: string;
    completed: boolean;
    createdAt: Date;
  }) {
    await this.client.index({
      index: 'items',
      id: item.id,
      document: item,
    });
  }

  async searchItems(params: {
    userId: string;
    query: string;
    limit: number;
    cursor?: any[];
  }) {
    const body: any = {
      size: params.limit,
      query: {
        bool: {
          must: [
            { match: { title: params.query } },
            { term: { userId: params.userId } },
          ],
        },
      },
      sort: [{ createdAt: 'desc' }, { _id: 'desc' }],
    };

    if (params.cursor) {
      body.search_after = params.cursor;
    }

    const result = await this.client.search({
      index: 'items',
      body,
    });

    const hits = result.hits.hits as any[];

    return {
      data: hits.map((hit) => hit._source),
      nextCursor: hits.length ? hits[hits.length - 1].sort : null,
    };
  }
}
