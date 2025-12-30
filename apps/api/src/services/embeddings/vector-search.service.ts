import db from 'db';

import { DATABASE_DOCUMENTS } from 'app-constants';

interface SearchResult {
  text: string;
  fileId: string;
  score: number;
}

interface MongoDocument {
  text: string;
  fileId: string;
  score: number;
}

interface DatabaseWithCollection {
  db: {
    collection: (name: string) => {
      aggregate: (pipeline: unknown[]) => {
        toArray: () => Promise<MongoDocument[]>;
      };
    };
  };
}

export const vectorSearch = async (
  queryEmbedding: number[],
  fileIds: string[],
  limit: number = 10,
): Promise<SearchResult[]> => {
  const pipeline: unknown[] = [
    {
      $vectorSearch: {
        index: 'vector_index',
        path: 'embedding',
        queryVector: queryEmbedding,
        numCandidates: 100,
        limit,
      },
    },
    {
      $match: {
        fileId: { $in: fileIds },
      },
    },
    {
      $project: {
        text: 1,
        fileId: 1,
        score: { $meta: 'vectorSearchScore' },
      },
    },
  ];

  const collection = (db as unknown as DatabaseWithCollection).db.collection(DATABASE_DOCUMENTS.CHUNKS);
  const results = await collection.aggregate(pipeline).toArray();

  return results.map((doc: MongoDocument) => ({
    text: doc.text,
    fileId: doc.fileId,
    score: doc.score,
  }));
};
