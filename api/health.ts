export default function handler(_req: unknown, res: { status: (code: number) => { json: (body: unknown) => void } }) {
  return res.status(200).json({ ok: true, mode: 'live', provider: 'openrouter', model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b:free', missing: [], feedbackStorage: 'supabase', feedbackMissing: [] });
}
