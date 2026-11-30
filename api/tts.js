import { EdgeTTS } from 'edge-tts-universal';

export default async function handler(req, res) {
  const { text, voice, rate = '+0%' } = req.body || req.query;
  if (!text || !voice) return res.status(400).send('Missing params');
  try {
    const tts = new EdgeTTS(text, voice, { rate });
    const result = await tts.synthesize();
    const buffer = Buffer.from(await result.audio.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(buffer);
  } catch (e) {
    res.status(500).send(e.message);
  }
}
