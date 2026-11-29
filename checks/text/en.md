Skip to content
# Szymon Jędryczko
Enterprise IT System Analyst
I build AI applications and measure whether they work.
I connect language models to company systems: I build document search and assistants whose drafts a person approves, and I run some models on local hardware. I publish my numbers with the method used to measure them. The open source projects Astro and sherpa-onnx merged my changes.
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [Email](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
## What I build
### Search that does not guess
I combine search by meaning with keyword matching and check each passage's relevance a second time. The answer quotes the sentence and links the page it came from. When the evidence is too weak, the assistant says so. I test this on questions I never used for tuning.
### Models on the user's device
My app turns speech into text on Apple computers, without an internet connection. In my browser demo, a small language model answers on the graphics card, with no server. Another tool removes names, email addresses and API keys from text before it reaches an AI chat. Recordings and text stay on the device.
### Results you can check
In Helio, an analytics tool for solar farms, the language model never supplies its own numbers. Each number in a report cites a logged database query, and a check rejects the report when one differs from its query result. In tests, my reader for HDF4 satellite files must return the same bytes as the reference C library. In my research, I withdrew a speedup I had announced when a new measurement did not confirm it.

## Experience
### Enterprise IT System Analyst
Emitel S.A.
since April 2025
- I built a document search engine. It combines search by meaning with keyword matching and reranks the passages before the language model sees them.
- I deployed an assistant that drafts a ticket from a description. The application checks the required fields, and the ticket reaches the system only after the user approves it.
- I maintain an internal AI chat that uses cloud models and locally hosted models. Before each update, I check that I can roll it back.
- I rewrote integration services from Python to Rust. In regression tests, the new version returned the same responses as the reference.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
January to April 2025
- I maintained Internet of Things (IoT) systems and applications.
- I tuned message queues and built pipelines for logs and metrics.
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
Outside work, I build my own software and fix the open source tools I use. My changes are part of Astro and sherpa-onnx, projects with 64,000 and 16,000 GitHub stars (November 2026).
### Voxmill: offline transcription on Apple computers
App
I wrote the app in Rust and TypeScript using Tauri 2 and whisper.cpp. It turns speech into text without an internet connection.
Distribution
I sign the code and updates. The app goes through Apple notarisation.
Measurement
In September 2026 I measured Pro on FLEURS read speech: a word error rate (WER) of 7.7% for 758 Polish recordings and 6.7% for 647 English recordings. WER counts errors per 100 reference words. I did not measure meetings or interviews. [Method and results](https://tenzanlogic.com/en/voxmill/help/#pliki).
Availability
I released the app in September 2026.
[Voxmill on tenzanlogic.com](https://tenzanlogic.com/en/voxmill/)
### Other projects and open source contributions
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
