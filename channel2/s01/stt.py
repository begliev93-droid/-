import sherpa_onnx as so,numpy as np
D=__import__('os').environ['ST3']+'/'
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=D+'duration_predictor.int8.onnx',text_encoder=D+'text_encoder.int8.onnx',vector_estimator=D+'vector_estimator.int8.onnx',vocoder=D+'vocoder.int8.onnx',tts_json=D+'tts.json',unicode_indexer=D+'unicode_indexer.bin',voice_style=D+'voice.bin'),num_threads=2,provider='cpu')))
def say(tx,sid,speed=1.05,steps=16):
    g=so.GenerationConfig();g.sid=sid;g.num_steps=steps;g.speed=speed;g.extra['lang']='ru';a=tts.generate(tx,g);return np.array(a.samples,np.float32),a.sample_rate
