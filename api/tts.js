const { EdgeTTS } = require('@andresaya/edge-tts');

module.exports = async (req, res) => {
  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  const text = body.text || req.query.text;
  const voice = body.voice || req.query.voice;
  const rate = body.rate || req.query.rate || '+0%';

  if (!text || !voice) {
    return res.status(400).send('Missing params: text=' + !!text + ', voice=' + voice);
  }

  try {
    const tts = new EdgeTTS();
    await tts.synthesize(String(text), String(voice), {
      rate: String(rate),
      outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
    });
    const buffer = tts.toBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-Used-Voice', String(voice));
    res.send(buffer);
  } catch (e) {
    res.status(500).send(String(e && (e.stack || e.message || JSON.stringify(e))));
  }
};
