Skip to content
- What I build
- Experience
- Projects
- Contact
# Szymon Jędryczko
AI Engineer in Kraków. Almost 4 years in IT, AI projects at Emitel S.A. since 2025.
I build AI applications and measure whether they work.
I bring AI projects into production and run AI training sessions at the company.
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [80–120 ms to segment a 2560 × 1440 frame with RF-DETR Seg-Large](#experience)
- 2 changes merged into open-source projects: [Astro #18660](https://github.com/withastro/astro/pull/18660) and [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171)
- [97–122 tokens/s after speculative decoding, up from 63–75](#build)
Technical scope: LLM and RAG applications with hybrid search, MCP servers, local inference in llama.cpp, computer vision on RF-DETR and R&D work. I write Python and Rust.
## What I build
### RAG: document search
Diagram of hybrid search: the query goes to search by meaning and to BM25, RRF fuses the results, a reranker sets the order and the answer cites its source page. complaint: deadline meaning BM25 RRF rerank p. 12
The model answers from documents. I combine search by meaning with BM25 keyword search, and a reranker sets the order of results. In [my demo](https://tenzanlogic.com/desk/en/ask/), every quote links to its page in the PDF.
### Computer vision on RF-DETR
Diagram: the model detects two vehicles on a road, tracks each under a stable ID and classifies it. 0.94 #07 0.91 #12 car van detect track classify
I build detection and segmentation on RF-DETR. Tracking gives each object a stable ID, and classification names its class.
### Models on local hardware
Text generation speed of an open language model in llama.cpp: plain decoding gives 63–75 tokens per second, speculative decoding 97–122. llama.cpp, open language model plain decoding speculative decoding Mod els run on one G PU 63–75 tok/s Mod els run on one G PC rejected PU 97–122 tok/s
I run open language models on one graphics card, without sending data to the cloud. I speed them up with speculative decoding in llama.cpp: the model drafts several tokens ahead and checks them in one pass.

## Experience
### Enterprise IT System Analyst
Emitel S.A.
since 2025
- I take AI projects from idea to production: LLM applications, RAG, MCP servers and local inference. I also work on computer vision and R&D.
- I built an RF-DETR vision system for camera streams (RTSP): it detects, tracks and classifies objects and reads licence plates. RF-DETR Seg-Large segments a 2560 × 1440 frame in 80–120 ms on one graphics card. A separate RF-DETR Large detector, fine-tuned on 1,439 images, reaches 77.2% mAP@50 on 147 held-out test images.
- I write MCP servers and LLM applications in Python and Rust, with function calling and structured output.
- I run AI training sessions and give talks at the company's internal conferences.
- In 2025 I served open LLMs in production with TensorRT-LLM, and vision models (YOLO, RT-DETR) as TensorRT engines on CUDA. I sped them up with PyTorch compilation, ONNX export and FP16 and INT8 quantization.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
2025
- I maintained IoT systems on LoRaWAN networks, tuned RabbitMQ and built log and metric pipelines on ELK and Grafana.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
2024
- I wrote VBA scripts to process data. In Excel, I built revenue forecasts and KPI dashboards.
### Software Engineer
Eminus Systems
2023–2024, freelance
- I built backend services, added security checks and static analysis to CI/CD, and set the code review rules.
### Penetration Tester
Eminus Systems
2023, freelance
- I tested the security of web applications, APIs and infrastructure with Burp Suite, Metasploit and Nmap, and reviewed code against the OWASP Top 10.

## Projects and open source
Outside work, I build my own software and fix the open-source tools I use.
### Voxmill: offline transcription on Apple computers
App
I wrote it in Rust and TypeScript. It uses Tauri 2 and whisper.cpp.
Distribution
I sign the code and updates. The app goes through Apple notarisation.
Accuracy
On FLEURS read speech, the Pro model makes 7.7 errors per 100 words in Polish and 6.7 in English. [Method and results](https://tenzanlogic.com/en/voxmill/help/#pliki).
[Voxmill on tenzanlogic.com](https://tenzanlogic.com/en/voxmill/)
### Open-source contributions and other projects
- [Astro #18660](https://github.com/withastro/astro/pull/18660) merged
  I fixed how Astro preloads a variable font for a range of weights and added a regression test.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) merged
  I added progress reporting to the Rust API for speaker diarization, with a test.
- [num2words #697](https://github.com/savoirfairelinux/num2words/pull/697) open, awaiting review
  The fix corrects compound Polish ordinals in the thousands and millions in a library that turns numbers into words, and adds regression tests.
- [pyhdf #89](https://github.com/fhs/pyhdf/pull/89) open, awaiting review
  The fix lets pyhdf read and write little-endian numeric datasets in HDF4 files, and adds tests.
- [OpenClaw #127562](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) issue comment
  I explained which request changes invalidate the Amazon Bedrock prompt cache and backed sorting the tools by name. Another contributor wrote the fix.
- [KSeF Guard](https://tenzanlogic.com/ksefguard/) 2026
  A register of invoices issued outside KSeF, Poland's e-invoicing system. It counts the legal deadline for sending each invoice in business days and produces a PDF proof that the deadline was met. Invoice data stays in the browser.
- [Ask](https://tenzanlogic.com/desk/en/ask/) 2026
  Answers questions in Polish and English about a fictional company's documents. It quotes a sentence with its PDF page and refuses when the evidence is too thin. Search runs in the browser.
- [TinyServe](https://tinyserve.tenzanlogic.com/tinyserve/) 2026
  A small language model runs in the browser on the graphics card with WebGPU, without a server. The app's views show what the model does at each token, including the KV cache and speculative decoding.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  It replaces names, email addresses, numbers, API keys and passwords with labels before you paste a text into a chatbot, then puts the real values back into the reply. The AI model runs in the browser, and the text never leaves the tab.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  A Rust engine computes satellite orbits on the graphics card with WebGPU and draws up to 50,000 objects at once in the browser. About 17,000 of them are real objects from the CelesTrak catalogue; the rest are generated.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  A Rust reader for HDF4 and HDF-EOS2 files, the formats of some NASA satellite data. It has Python and WebAssembly bindings, and tests compare every value with the HDF4 C library. Work in progress.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  A Claude Code plugin. After each edit it runs linters, type checks and the tests related to the change. It rejects shortcuts such as noqa comments and skipped tests.
- [Release Field Skills](https://github.com/NetBr3ak/release-field-skills) 2026
  Three agent skills for release time. They check whether the shipped build installs, whether a published number describes the shipped program, and whether an older client or an existing file still works.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  A shop-floor simulator in the browser. Eight machines take orders, break down and recover, and a scheduler assigns each next order. Dashboards compute OEE.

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
- I measure before I choose: the embedding model by the Polish PIRB benchmark, model-server settings by measured speed and GPU memory use.
- The model proposes, code checks the output, and a person approves it.
- When I port code from Python to Rust, differential tests check that both versions return the same output, byte for byte.
- Every release has a way back: a rollback point and a database backup. A smoke test runs after each deployment.

## Research
### HSPMN: hybrid language models, 2026
Research code in PyTorch for a draft paper on a model that routes tokens to Gated DeltaNet or Native Sparse Attention. The repository also includes dense baselines for comparison.
[HSPMN on GitHub](https://github.com/NetBr3ak/hspmn)

## Education
- since 2026
  Part-time master’s programme: International Management, Krakow University of Economics.
- 2021–2025
  Engineer’s degree: Computer Science and Econometrics, specialisation in information security, Andrzej Frycz Modrzewski Krakow University.
- 2024
  Cisco Ethical Hacker certificate.
- 2024
  Shortest correct solution in the Superheroes tier of DataArt’s Proggy-Buggy contest.
- Polish is my first language. I rate my English at C1.

## Contact
Write to me about AI systems, RAG, computer vision or local inference.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/en)
