Skip to content
# Szymon Jędryczko
AI Engineer in Kraków: AI projects at Emitel S.A. since April 2025
I build AI applications and measure whether they work.
Apps I built run in production at work: an IT service desk assistant, an app that drafts expenses from voice or text, and a risk analysis app. I also run an internal AI chat that answers from documents. I built a system that detects objects and reads licence plates in camera streams. I publish my numbers with the method used to measure them.
Technical scope: LLM and RAG applications with hybrid search, MCP servers (services that give AI assistants read-only access to company data), local inference in llama.cpp and computer vision on RF-DETR. In R&D work I pick models and settings by benchmark scores and measurements, and I check model output in code. I write Python and Rust.
- [80–120 ms per 2560 × 1440 frame: RF-DETR Seg-Large segmentation on one graphics card](#experience)
- 2 changes merged into open source: [Astro #18660](https://github.com/withastro/astro/pull/18660) (16 Nov 2026) and [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) (27 Nov 2026), both with tests
- [97–122 tokens/s instead of 63–75: speculative decoding in llama.cpp, an open language model on one graphics card, measured before and after the change](#build)
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
## How I work
- I measure before I choose: the embedding model by Polish PIRB benchmark scores, model-serving settings by measured speed and GPU memory use.
- I check model output in code (allowed categories, priority rules, completeness), and a ticket goes ahead only after the user confirms it.
- I test a rewrite against the original: in differential tests the Rust MCP servers return the same replies as the Python versions, byte for byte.
- Every release has a way back: a rollback point, a database backup and a smoke test with production settings.

## What I build
### Document search (RAG)
In [my demo](https://tenzanlogic.com/desk/en/ask/), the assistant answers a question from documents, quotes the sentence and links the PDF page it came from. When the evidence is too thin, it says so. At work I combine search by meaning with keyword search (BM25), and a reranker sets the final order of results.
Diagram of hybrid search: the query goes to search by meaning and to BM25, RRF fuses the results, a reranker sets the order and the answer cites its source page. service contract: deadline meaning BM25 RRF rerank p. 12
### Computer vision on RF-DETR
I built a system on RF-DETR that analyses camera streams: it detects objects, tracks each one under a stable ID, classifies it and reads licence plates.
Computer-generated scene: two vehicles on a road are detected, tracked under a stable ID, classified, and the licence plate of one is read. 0.94 #07 0.91 #12 car van #07 XX 2026A XX 2026A detect track classify plate Illustration: a computer-generated scene.
### Models on local hardware
I run an open language model locally on one graphics card, without sending data to the cloud. Speculative decoding in llama.cpp, where the model drafts several tokens ahead and checks them in one pass, raised generation speed from 63–75 to 97–122 tokens per second (measured before and after the change). My app Voxmill turns speech into text with no internet connection.
Text generation speed of an open language model in llama.cpp: plain decoding gives 63–75 tokens per second, speculative decoding 97–122. llama.cpp, open language model plain decoding speculative decoding Mod els run on one G PU 63–75 tok/s Mod els run on one G PC PU 97–122 tok/s
### MCP servers in Rust
MCP servers give AI assistants read-only access to company data. I ported most of them from Python to Rust, and each of the 97 reference replies matches the Python version byte for byte. After tuning, one server handles 427 requests per second with a result cache and 283 without it (load test: 2 cores, 64 concurrent connections).
Python and Rust server replies match in 97 of 97 cases, and a result cache raises throughput from 283 to 427 requests per second. Python Rust no cache with cache 9f3a…c1 9f3a…c1 4be0…7d 4be0…7d d71c…2a d71c…2a 08ae…f5 08ae…f5 c3b9…06 c3b9…06 97 / 97 283 req/s 427 req/s Load test: 2 cores, 64 concurrent connections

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
- Python (FastAPI, pytest, uv)
- Rust (tokio, hyper, Tauri)
- TypeScript (React, Next.js)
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
- penetration testing (Burp Suite, Metasploit, Nmap)

## Experience
### Enterprise IT System Analyst
Emitel S.A.
since April 2025
- I take AI projects from idea to production: LLM applications, RAG, MCP servers, local inference, computer vision and R&D. Apps I built run in production: an IT service desk assistant, a mobile app that drafts expenses from voice or text for approval, and a risk analysis app.
- I built an RF-DETR vision system for camera streams (RTSP): it detects, tracks and classifies objects and reads licence plates. RF-DETR Seg-Large segments a 2560 × 1440 frame in 80–120 ms on one graphics card. A separate RF-DETR Large detector, fine-tuned on 1,439 images, reaches 77.2% mAP@50 on 147 held-out test images.
- I run AI training sessions and give talks at the company's internal conferences.
- I built read-only MCP servers and ported most of them from Python to Rust (tokio, hyper). Each of the 97 reference replies matches the Python version byte for byte. Tuning and a result cache raised the throughput of one Rust server from 198 to 427 requests per second, and to 283 without the cache (load test: 2 cores, 64 concurrent connections, 1,751 cases). The database tools use constrained SQL generation, prompt-injection filtering and bounded replies.
- I wrote a mock database server in plain Python that speaks the database's network protocol and injects chosen faults, such as a failed login, a missing column or a hang. With it I test the full data refresh of the Rust MCP server without a real database.
- With speculative decoding in llama.cpp, I sped up an open language model on one graphics card from 63–75 to 97–122 tokens per second (measured before and after the change). I chose each setting by measured speed and GPU memory use.
- I built a production IT service desk assistant: it drafts tickets from Polish descriptions (LLM function calling). Checks in code validate the model's output: allowed categories, high-priority rules and completeness. A ticket is submitted only after the user confirms it.
- I built an LLM agent that grounds its summaries in tool results and checks the generated sentences against the input. In a document generator, the model fills a JSON schema (pydantic) and a deterministic renderer turns it into PDF, DOCX, XLSX or PPTX without running code the model wrote.
- I built and run an internal AI chat with document search (RAG) and MCP tools. It uses a cloud model and a locally hosted model, and every update can be rolled back with a tested procedure.
- I built local hybrid search: I fuse dense and BM25 vectors with RRF in Qdrant, and a reranker sets the final order. When 74.6% of measured chunks exceeded the 512-token limit, I switched to chunking by model tokens. I chose the embedding model by Polish PIRB benchmark scores and its licence.
- In 2025 I served open LLMs in production with TensorRT-LLM, and vision models (YOLO, RT-DETR) as TensorRT engines on CUDA. I sped them up with PyTorch compilation, ONNX export and FP16 and INT8 quantization.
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
July 2023 to June 2024, freelance
- I built backend services, added security checks and static analysis to CI/CD, and set the code review rules.
### Penetration Tester
Eminus Systems
January to July 2023, freelance
- I tested the security of web applications, APIs and infrastructure (Burp Suite, Metasploit, Nmap).
- I reviewed code for security issues and used the OWASP Top 10 in dynamic tests.

## Projects and open source
Outside work, I build my own software and fix the open-source tools I use. Astro and sherpa-onnx merged my fixes and the tests I wrote for them.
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
### Open-source contributions and other projects
- [Astro #18660](https://github.com/withastro/astro/pull/18660) merged 16 Nov 2026
  I reproduced a bug in how Astro preloads a variable font for a range of weights. Astro merged my fix and a regression test.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) merged 27 Nov 2026
  I added progress reporting to the Rust API for speaker diarization (who spoke when). Before, my app showed no progress on an hour-long recording until the analysis ended. The project merged the change with a test.
- [num2words #697](https://github.com/savoirfairelinux/num2words/pull/697) open, awaiting review
  In a library that turns numbers into words, Polish ordinals such as 110,000 raised an error and 121,000 came out in a wrong form. The fix builds the correct compound form and adds regression tests.
- [pyhdf #89](https://github.com/fhs/pyhdf/pull/89) open, awaiting review
  The pyhdf library for HDF4 files refused to read or write numeric SDS datasets when their type carried the little-endian flag. The fix clears that flag when it picks the buffer type, and adds tests.
- [OpenClaw #127562](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) issue comment
  In an issue about Amazon Bedrock requests missing the prompt cache, I explained which request changes invalidate the cache and what each miss costs, and I backed sorting the tools by name. Another contributor wrote that fix. It shipped in release 2026.10.5, whose notes thank the author, me and one other person.
- [KSeF Guard](https://tenzanlogic.com/ksefguard/) 2026
  A register of invoices issued outside KSeF, Poland's e-invoicing system. It counts the legal deadline for sending each invoice in business days, holidays included, and produces a PDF proof that the deadline was met. Invoice data stays in the browser.
- [Ask](https://tenzanlogic.com/desk/en/ask/) 2026
  Answers questions in Polish and English about a fictional company's documents. It quotes a sentence, links the PDF page it came from and refuses when the evidence is too thin. Search runs in the browser.
- [TinyServe](https://tinyserve.tenzanlogic.com/tinyserve/) 2026
  A small language model runs in the browser on the graphics card (WebGPU), with no server. Seven views show what the model does at each token, including prefill against decode, the KV cache and speculative decoding.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  It replaces names, email addresses, numbers, API keys and passwords with labels before you paste a text into a chatbot, then puts the real values back into the reply. The AI model runs in the browser, and the text never leaves the tab.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  A Rust engine computes satellite orbits on the graphics card (WebGPU) and draws up to 50,000 objects at once in the browser. Of these, 16,738 are real objects from the CelesTrak catalogue (October 2026); the rest are generated.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  I wrote a Rust reader for HDF4 and HDF-EOS2 files, with Python and WebAssembly bindings. NASA publishes some satellite data in these formats. Tests feed it random and deliberately corrupted files, and it must report an error instead of crashing. Work is ongoing.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  I wrote a Claude Code plugin that runs installed linters, type checks and related tests after an edit. It follows local Python imports to find tests affected by the change. It also rejects shortcuts such as noqa comments and skipped tests.
- [Release Field Skills](https://github.com/NetBr3ak/release-field-skills) 2026
  Three agent skills for release time. They check whether the shipped build installs, whether a published number describes the shipped program, and whether an older client or an existing file still works.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  A shop-floor simulator in the browser. Eight machines take orders, break down and recover, and a scheduler assigns each next order. Dashboards compute OEE, the share of machine time that turns into good parts.

## Research
### HSPMN: hybrid language models, 2026
Research code in PyTorch for an unreviewed draft paper on a model that routes tokens to Gated DeltaNet or Native Sparse Attention, with dense baselines for comparison and tests that run on a CPU.
[HSPMN on GitHub](https://github.com/NetBr3ak/hspmn)

## Education
- Oct 2026, in progress
  I started a part-time master’s programme in International Management at Krakow University of Economics in October 2026.
- Oct 2021–Feb 2025
  I graduated in Computer Science and Econometrics from Andrzej Frycz Modrzewski Krakow University in February 2025. I earned an engineering degree with a specialisation in information security.
- Nov 2024
  I earned the Cisco Ethical Hacker certificate in November 2024.
- 2024
  In 2024, I wrote the shortest correct solution in the Superheroes tier of DataArt’s Proggy-Buggy contest.
- Polish is my first language. I rate my English at C1.

## Contact
Write to me about AI systems, RAG, computer vision or local inference.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Email me](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/en)
