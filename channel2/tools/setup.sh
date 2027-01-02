#!/bin/bash
# SCR=рабочая_папка bash setup.sh — окружение для новой сессии
python3 -m venv ${SCR:?укажи SCR}/v && . $SCR/v/bin/activate && pip install -q bpy==5.3.1 numpy pillow scipy soundfile sherpa-onnx faster-whisper
