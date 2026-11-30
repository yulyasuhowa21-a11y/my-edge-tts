const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

module.exports = async (req, res) => {
  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  const text = body.text || req.query.text;
  const voice = body.voice || req.query.voice;
  const rate = body.rate || req.query.rate || '+0%';

  if (!text || !voice) {
    return res.status(400).send('Missing params');
  }

  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(String(voice), OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = await tts.toStream(String(text), { rate: String(rate) });

    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-Used-Voice', String(voice));
    res.send(buffer);
  } catch (e) {
    res.status(500).send(String(e && (e.stack || e.message || JSON.stringify(e))));
  }
};
