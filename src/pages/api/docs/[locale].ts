import type { NextApiRequest, NextApiResponse } from 'next';

import { readDoc } from '@/lib/docs';

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default function handler(request: NextApiRequest, response: NextApiResponse) {
  const page = one(request.query.page);
  response.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  response.status(200).send(readDoc(page || 'overview', one(request.query.locale)));
}
