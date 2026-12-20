import { getMongoClient } from '@/lib/mongo';

export async function GET() {
  try {
    await getMongoClient().db('admin').command({ ping: 1 });
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json(
      { ok: false, name: err.name, message: err.message, reason: err.reason?.type },
      { status: 500 }
    );
  }
}