const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

module.exports = async (req, res) => {
  const { text, voice, rate = '+0%' } = req.body || req.query;
  if (!text || !voice) return res.status(400).send('Missing params');
  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate });
    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(Buffer.concat(chunks));
  } catch (e) {
    res.status(500).send(e.message);
  }
};
