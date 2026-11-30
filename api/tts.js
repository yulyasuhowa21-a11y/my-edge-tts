const { EdgeTTS } = require('@andresaya/edge-tts');

module.exports = async (req, res) => {
  const { text, voice, rate = '+0%' } = req.body || req.query;
  if (!text || !voice) return res.status(400).send('Missing params');
  try {
    const tts = new EdgeTTS();
    await tts.synthesize(text, voice, {
      rate: rate,
      outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
    });
    const buffer = tts.toBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-Used-Voice', voice);
    res.send(buffer);
  } catch (e) {
    res.status(500).send(String(e && (e.stack || e.message || JSON.stringify(e))));
  }
};
