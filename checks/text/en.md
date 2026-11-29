Skip to content
# Szymon Jędryczko
AI Engineer · LLM, RAG, MCP, computer vision
I build AI applications and measure whether they work.
I ship LLM applications to production: document search (RAG), MCP servers and locally hosted models. I also build computer vision systems on RF-DETR. I write Python and Rust, and I publish my numbers with the method used to measure them. The open-source projects Astro and sherpa-onnx merged my changes.
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [Email](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
## What I build
### Document search (RAG)
At work I combine search by meaning (dense vectors) with keyword search (BM25), fuse the results with RRF in Qdrant, and a reranker re-scores the top hits. In my demo, the answer quotes the sentence and links the PDF page it came from. When the evidence is too thin, the assistant says so.
Diagram of hybrid search: the query goes to search by meaning and to BM25, RRF fuses the results, a reranker sets the order and the answer cites its source page. service contract: deadline meaning BM25 RRF rerank p. 12
### Computer vision on RF-DETR
I built a vision system on RF-DETR that analyses camera streams: it detects objects, tracks each one under a stable ID, classifies it and reads licence plates. For another task I fine-tuned RF-DETR Large on 1,439 images: 77.2% mAP@50 (mean average precision of detection) on 147 test images the model never saw in training.
Illustration of a computer-generated scene: two vehicles on a road are detected, tracked under a stable ID, classified, and the licence plate of one is read. 0.94 #07 0.91 #12 car van #07 XX 2026A detect track class plate Illustration: a computer-generated scene.
### Models on local hardware
I run Qwen3.8-27B locally on llama.cpp. Speculative decoding, where the model drafts several tokens ahead and checks them in one pass, raised generation speed from 63–75 to 97–122 tokens per second on one graphics card. My app Voxmill turns speech into text with no internet connection.
Text generation speed of the Qwen3.8-27B model in llama.cpp: plain decoding gives 63–75 tokens per second, speculative decoding 97–122. llama.cpp · Qwen3.8-27B Mod els run on one G PU 63–75 tok/s speculative decoding Mod els run on one G PC PU 97–122 tok/s
### MCP servers in Rust
I ported 4 MCP servers from Python to Rust. AI assistants use them to read company data. Each of the 97 reference replies matches the Python version byte for byte. After tuning, one server handles 427 requests per second with a result cache and 283 without it (load test: 2 cores, 64 concurrent connections).
Python and Rust server replies match in 97 of 97 cases, and a result cache raises throughput from 283 to 427 requests per second. Python Rust 9f3a…c1 9f3a…c1 4be0…7d 4be0…7d d71c…2a d71c…2a 08ae…f5 08ae…f5 c3b9…06 c3b9…06 97 / 97 no cache 283 req/s with cache 427 req/s

## What I work with
### LLM and RAG
- llama.cpp
- vLLM
- Qwen
- Gemini API
- Open WebUI
- Qdrant
- BM25
- RRF
- rerankers
- MCP
- pydantic
### Computer vision and ML
- PyTorch
- RF-DETR
- RT-DETR
- YOLO
- ONNX
- TensorRT
- TensorRT-LLM
- FP16 and INT8 quantization
- whisper.cpp
- sherpa-onnx
### Code and data
- Python (FastAPI, pytest, uv)
- Rust (tokio, hyper, Tauri)
- TypeScript (React, Next.js)
- SQL
- PostgreSQL
- DuckDB
- pandas
- Docker
- Linux
- CI/CD
### Security
- prompt-injection defence
- OpenID Connect
- container hardening
- penetration testing (Burp Suite, Metasploit, Nmap)

## Experience
### Enterprise IT System Analyst
Emitel S.A.
since April 2025
- I am the company's only AI specialist and take AI projects from idea to production: LLM applications, RAG, MCP servers and local inference.
- I built and run the company AI chat: Open WebUI in Docker, Gemini in the cloud and a local Qwen on llama.cpp, RAG over company documents, MCP servers as tools and a tested rollback for every update.
- I built local hybrid search: I fuse dense and BM25 vectors with RRF in Qdrant, and a reranker sets the final order. When 74.6% of measured chunks exceeded the 512-token limit, I switched to chunking by model tokens.
- Speculative decoding in llama.cpp took Qwen3.8-27B on one graphics card from 63–75 to 97–122 tokens per second. I chose each setting by measured speed and GPU memory use.
- I built 5 read-only MCP servers and ported 4 of them from Python to Rust (tokio, hyper). Each of the 97 reference replies matches the Python version byte for byte. In a load test, one tuned server handles 427 requests per second with a result cache and 283 without it (2 cores, 64 concurrent connections). The database tools use constrained SQL generation, prompt-injection filtering and bounded replies.
- I built a production IT service desk assistant: it drafts tickets from Polish descriptions (Gemini function calling). Checks in code validate the model's output: allowed categories, high-priority rules and completeness. A ticket is submitted only after the user confirms it.
- I built an RF-DETR vision system for camera streams (RTSP): it detects, tracks and classifies objects and reads licence plates. RF-DETR Seg-Large segments a 2560 × 1440 frame in 80–120 ms on one graphics card. A separate RF-DETR Large detector, fine-tuned on 1,439 images, reaches 77.2% mAP@50 on 147 held-out test images.
- In 2025 I served open LLMs in production with TensorRT-LLM, and vision models (YOLO, RT-DETR) as TensorRT engines on CUDA. I sped them up with PyTorch compilation, ONNX export and FP16 and INT8 quantization.
- I run AI training sessions and give talks at the company's internal conferences.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
January to April 2025
- I maintained IoT and Smart City infrastructure with its LoRaWAN networks, tuned RabbitMQ clusters and built log and metric pipelines on ELK and Grafana.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
June to October 2024
- I wrote VBA scripts to process data. In Excel, I built revenue forecasts and KPI dashboards.
### Software Engineer
Eminus Systems
July 2023 to June 2024 · Freelance
- I built backend services and added security checks and static analysis to CI/CD.
### Penetration Tester
Eminus Systems
January to July 2023 · Freelance
- I tested the security of web applications, APIs and infrastructure (Burp Suite, Metasploit, Nmap).
- I reviewed code for security issues and used the OWASP Top 10 in dynamic tests.

## Research
### HSPMN: hybrid language models, 2026
In an unreviewed draft paper, I described a model that routes tokens to Gated DeltaNet or Native Sparse Attention.
When reviewing the results, I found incorrectly shifted training targets and access to future tokens. Version 5.1.0 fixes the reference code. I have not repeated training at the original scale.
Correction: I retracted the claimed 3.32x speedup. An earlier report listed 0.95x for HSPMN v3.0 against a compiled dense model. That comparison predates the fixes.
[HSPMN on GitHub](https://github.com/NetBr3ak/hspmn)

## After hours
Outside work, I build my own software and fix the open-source tools I use. My changes are part of Astro and sherpa-onnx, projects with 64,000 and 16,000 GitHub stars (November 2026).
### Voxmill: offline transcription on Apple computers
App
I wrote the app in Rust and TypeScript using Tauri 2 and whisper.cpp. It turns speech into text without an internet connection.
Distribution
I sign the code and updates. The app goes through Apple notarisation.
Measurement
In September 2026 I measured the Pro model on FLEURS read speech: a word error rate (WER) of 7.7% for 758 Polish recordings and 6.7% for 647 English recordings. WER counts errors per 100 reference words. I did not measure meetings or interviews. [Method and results](https://tenzanlogic.com/en/voxmill/help/#pliki).
Availability
I released the app in September 2026.
[Voxmill on tenzanlogic.com](https://tenzanlogic.com/en/voxmill/)
### Other projects and open-source contributions
- [Astro](https://github.com/withastro/astro/pull/18660) · 2026
  I reproduced a bug in how Astro preloads a variable font for a range of weights. Astro merged my fix and a regression test.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/pull/4171) · 2026
  I added progress reporting to the Rust API for speaker diarization (who spoke when). Before, my app showed no progress on an hour-long recording until the analysis ended. The project merged the change with a test.
- [OpenClaw](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) · 2026
  In an issue about Amazon Bedrock requests missing the prompt cache, I explained which request changes invalidate the cache and what each miss costs, and I backed sorting the tools by name. Another contributor wrote that fix. It shipped in release 2026.10.5, whose notes thank the author, me and one other person.
- [AstrOS](https://tenzanlogic.com/astros/) · 2026
  A Rust engine computes satellite orbits on the graphics card (WebGPU) and draws up to 50,000 objects at once in the browser. Of these, 16,738 are real objects from the CelesTrak catalogue (October 2026); the rest are generated.
- [hdfour](https://github.com/NetBr3ak/hdfour) · 2026
  I wrote a Rust reader for HDF4 and HDF-EOS2 files, with Python and WebAssembly bindings. NASA publishes some satellite data in these formats. Tests feed it random and deliberately corrupted files, and it must report an error instead of crashing. Work is ongoing.
- [BETON](https://github.com/NetBr3ak/beton) · 2026
  I wrote a Claude Code plugin that runs installed linters, type checks and related tests after an edit. It follows local Python imports to find tests affected by the change.

## Education
- I started a part-time master’s programme in International Management at Krakow University of Economics in October 2026.
- I graduated in Computer Science and Econometrics from Andrzej Frycz Modrzewski Krakow University in February 2025. I earned an engineering degree with a specialisation in information security.
- I earned the Cisco Ethical Hacker certificate in November 2024.
- In May 2024, I wrote the shortest correct solution in the Superheroes tier of DataArt’s Proggy-Buggy contest.
- Polish is my first language. I rate my English at C1.

## Contact
Write to me on LinkedIn or by email.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [GitHub](https://github.com/NetBr3ak)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/en)
