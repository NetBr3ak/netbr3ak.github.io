Skip to content
- What I build
- Experience
- Projects
- Contact
# Szymon Jędryczko
AI Engineer
I build AI applications and measure whether they work.
I bring AI projects into production and run in-house AI training sessions.
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [80–120 ms to segment a 2560 × 1440 frame with RF-DETR Seg-Large](#experience)
- 2 changes merged into open-source projects: [Astro #18660](https://github.com/withastro/astro/pull/18660) and [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171)
I work on LLM and RAG applications with hybrid search, MCP servers, local inference in llama.cpp, computer vision with RF-DETR and R&D projects. I write Python and Rust.
## What I build
### RAG: document search
What is the deadline for complaints? meaning words p. 12 Complaints: within 14 days p. 7 Returns without a reason p. 31 The office handles complaints p. 44 Deliveries: Tuesday, Thursday 14 days after delivery supplier contract, page 12 Diagram: a question about the complaint deadline reaches four document passages. Each gets a score for meaning and for keywords, the best one moves to the top, and the answer names the file and page.
The model answers from your documents and names the source page. I combine search by meaning with BM25 keyword search, then a reranker puts the best match first.
### Computer vision with RF-DETR
12 07 number type confidence 07 car 94% 12 van 91% Diagram: a car and a van drive along a road seen from above. Each has a box with a fixed number, and the table below gives its type and the model’s confidence.
I build object detection and segmentation with RF-DETR. Tracking gives each object a stable ID, and classification says what it is.
### Models on local hardware
One piece at a time 5 passes Your data stays in house Several pieces at once 2 passes Your data stays in house home Diagram: the same sentence is written twice. Plain decoding adds one token at a time and needs five passes. Speculative decoding checks several drafted tokens at once, rejects a wrong one and finishes in two.
I run open language models on one graphics card, without sending data to the cloud. I speed them up with speculative decoding in llama.cpp: several tokens are drafted ahead, and the model checks them in one pass.

## Experience
### Enterprise IT System Analyst
Emitel S.A.
since 2025
- I take AI projects from idea to production: LLM applications, RAG, MCP servers and local inference. I also work on computer vision and R&D.
- I built an RF-DETR vision system for camera footage: it detects, tracks and classifies objects and reads licence plates. RF-DETR Seg-Large segments a 2560 × 1440 frame in 80–120 ms on one graphics card.
- I write MCP servers and LLM applications in Python and Rust, with function calling and structured output.
- I run in-house AI training sessions.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
2025
- I maintained IoT systems and collected their logs and metrics.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
2024
- I automated data processing with VBA and built revenue forecasts and KPI dashboards in Excel.
### Software Engineer
Eminus Systems
2023–2024, freelance
- I built backend services, added security checks and static analysis to CI/CD, and set the code review rules.
### Penetration Tester
Eminus Systems
2023, freelance
- I tested the security of web applications, APIs and infrastructure with Burp Suite, Metasploit and Nmap, and reviewed code against the OWASP Top 10.

## Projects and open source
In my own time I build products and contribute to open source.
### Voxmill: cloud transcription for meetings
Status
The service is in development. An earlier version for Apple computers, shown in the film, used Rust, TypeScript, Tauri 2 and whisper.cpp.
Distribution
I signed the code and the updates of the earlier version, and Apple notarised the app.
Accuracy
On the [FLEURS](https://huggingface.co/datasets/google/fleurs) test set of read speech, the Pro model of the earlier version made 7.7 errors per 100 words in Polish (758 recordings) and 6.7 in English (647 recordings). I measured this on a MacBook Air M2 in September 2026.
[Voxmill on tenzanlogic.com](https://tenzanlogic.com/en/voxmill/)
### Open-source contributions and other projects
- [Astro #18660](https://github.com/withastro/astro/pull/18660) merged
  I fixed preloading for variable fonts across a range of weights and added a regression test.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) merged
  I added progress reporting to the Rust API for speaker labelling (diarization), with a test.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  Replace names, email addresses and API keys with labels before sending text to a chatbot. Paste the reply to restore the original values. Detection runs in your browser and can miss some items, so check the text first.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  See how a breakdown on one of eight machines changes the production schedule. The simulator assigns orders and shows how downtime affects overall equipment effectiveness (OEE).
- [Helio](https://helio.tenzanlogic.com/helio/en/) 2026
  Which inverter went offline, and for how long? The report compares readings from a solar plant and estimates the value of the lost energy.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  Pick a satellite and follow its orbit. A Rust engine uses WebGPU to calculate the positions of about 29,400 objects from the CelesTrak catalogue.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  A Rust library that reads HDF4, an old format for NASA satellite data. It also runs in Python and in the browser, without the HDF4 C library. Tests compare its output with that library’s, byte for byte. Work in progress. The film shows MOD13A2 data from NASA LP DAAC.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  A Claude Code plugin. After every file change it runs the linter, the type checker and the affected tests, then sends errors back to the model. It also rejects common shortcuts, such as marking a test as skipped. The film is a drawing with the program’s real messages.
- [llm.wasm](https://github.com/NetBr3ak/llm.wasm) 2026
  A chat with a language model that runs in a browser tab, on your own computer. The wllama engine, which is llama.cpp in WebAssembly, does the computing. The film replays a recorded answer at its measured speed.

## What I work with
### LLM and RAG
- llama.cpp
- vLLM
- Qwen
- Gemini API
- Qdrant
- BM25
- RRF
- rerankers
- embeddings
- speculative decoding
- MCP
- pydantic
### Computer vision and ML
- PyTorch
- RF-DETR
- RT-DETR
- ONNX
- TensorRT
- TensorRT-LLM
- FP16 and INT8 quantization
- Triton kernels
- OpenCV
- whisper.cpp
- sherpa-onnx
### Code and data
- Python: FastAPI, pytest, uv
- Rust: tokio, hyper, Tauri
- TypeScript: React, Next.js
- WebAssembly
- SQL
- PostgreSQL
- DuckDB
- pandas
- Docker
- Linux
- CI/CD
- Playwright
### Security
- prompt-injection defence
- OpenID Connect
- container hardening
- penetration testing

## How I work
- I measure before I choose. I pick the embedding model by its results on PIRB, a Polish search benchmark, and the model-server settings by speed and GPU memory use.
- The model proposes, code checks the output, and a person approves it.
- When I port code from Python to Rust, differential tests check that both versions return the same output, byte for byte.
- Every release has a way back: a rollback point and a database backup. A smoke test runs after each deployment.

## Education
- since 2026
  Part-time master’s programme: International Management, Krakow University of Economics.
- 2021–2025
  Engineer’s degree: Computer Science and Econometrics, specialising in information security, Andrzej Frycz Modrzewski Krakow University.
- 2024
  Cisco Ethical Hacker certificate.
- 2024
  Shortest correct solution in the Superheroes tier of DataArt’s Proggy-Buggy contest.
- Polish is my first language. I rate my English at C1.

## Contact
Do you have a question about document search, computer vision or running models on your own hardware? Email me.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/en)
