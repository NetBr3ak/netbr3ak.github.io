Przejdź do treści
- Co buduję
- Doświadczenie
- Projekty
- Kontakt
# Szymon Jędryczko
AI Engineer w Krakowie. Prawie 4 lata w IT, projekty AI w Emitel S.A. od 2025.
Tworzę aplikacje AI i mierzę, czy działają.
Doprowadzam projekty AI do wdrożenia i szkolę z AI w firmie.
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [80–120 ms na segmentację klatki 2560 × 1440 modelem RF-DETR Seg-Large](#experience)
- 2 zmiany przyjęte do projektów open source: [Astro #18660](https://github.com/withastro/astro/pull/18660) i [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171)
- [97–122 tokenów/s po dekodowaniu spekulatywnym, wcześniej 63–75](#build)
Zakres techniczny: aplikacje LLM i RAG z wyszukiwaniem hybrydowym, serwery MCP, lokalna inferencja w llama.cpp, wizja komputerowa na RF-DETR i prace R&D. Piszę w Pythonie i Ruście.
## Co buduję
### RAG: wyszukiwanie w dokumentach
Schemat wyszukiwania hybrydowego: zapytanie trafia do wyszukiwania po znaczeniu i do BM25, RRF scala wyniki, reranker ustala kolejność, a odpowiedź podaje stronę źródła. reklamacja: termin znaczenie BM25 RRF rerank s. 12
Model odpowiada na podstawie dokumentów. Wyszukiwanie po znaczeniu łączę z wyszukiwaniem BM25 po słowach kluczowych, a reranker ustala kolejność wyników. W [moim demo](https://tenzanlogic.com/desk/ask/) każdy cytat prowadzi do swojej strony w PDF.
### Wizja komputerowa na RF-DETR
Schemat: model wykrywa dwa pojazdy na drodze, śledzi każdy pod stałym numerem i określa jego typ. 0.94 #07 0.91 #12 osobowy dostawczy wykrycie śledzenie klasyfikacja
Na RF-DETR buduję wykrywanie i segmentację obiektów na obrazie. Śledzenie nadaje każdemu z nich stały numer, a klasyfikacja określa jego typ.
### Modele na lokalnym sprzęcie
Szybkość generowania tekstu przez otwarty model językowy w llama.cpp: zwykłe dekodowanie daje 63–75 tokenów na sekundę, dekodowanie spekulatywne 97–122. llama.cpp, otwarty model językowy zwykłe dekodowanie dekodowanie spekulatywne Mod ele dzia łają na jednym G PU 63–75 tok/s Mod ele dzia łają na jednym G PC odrzucony PU 97–122 tok/s
Uruchamiam otwarte modele językowe na jednej karcie graficznej, bez wysyłania danych do chmury. Przyspieszam je dekodowaniem spekulatywnym w llama.cpp: model proponuje kilka tokenów naprzód i sprawdza je w jednym przebiegu.

## Doświadczenie
### Enterprise IT System Analyst
Emitel S.A.
od 2025
- Prowadzę projekty AI od pomysłu do wdrożenia: aplikacje LLM, RAG, serwery MCP i lokalną inferencję. Zajmuję się też wizją komputerową i pracami R&D.
- Zbudowałem system wizyjny na RF-DETR dla strumieni z kamer (RTSP): wykrywa, śledzi i klasyfikuje obiekty oraz odczytuje tablice rejestracyjne. Model RF-DETR Seg-Large segmentuje klatkę 2560 × 1440 w 80–120 ms na jednej karcie graficznej. Osobny detektor RF-DETR Large, dostrojony na 1439 zdjęciach, osiąga 77,2% mAP@50 na 147 osobnych zdjęciach testowych.
- Piszę w Pythonie i Ruście serwery MCP oraz aplikacje LLM, w których model wywołuje narzędzia i zwraca JSON zgodny ze schematem.
- Prowadzę szkolenia z AI i występuję na wewnętrznych konferencjach firmy.
- W 2025 roku uruchamiałem produkcyjnie otwarte modele językowe w TensorRT-LLM oraz modele wizyjne (YOLO, RT-DETR) jako silniki TensorRT na CUDA. Przyspieszałem je kompilacją w PyTorch, eksportem do ONNX i kwantyzacją FP16 oraz INT8.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
2025
- Utrzymywałem systemy IoT w sieciach LoRaWAN, stroiłem RabbitMQ i budowałem potoki logów oraz metryk w ELK i Grafanie.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
2024
- Pisałem skrypty VBA do przetwarzania danych. W Excelu tworzyłem prognozy przychodów i pulpity KPI.
### Software Engineer
Eminus Systems
2023–2024, freelance
- Budowałem usługi backendowe. Dodałem do CI/CD kontrole bezpieczeństwa i analizę statyczną kodu oraz ustaliłem zasady code review.
### Penetration Tester
Eminus Systems
2023, freelance
- Testowałem bezpieczeństwo aplikacji internetowych, API i infrastruktury narzędziami Burp Suite, Metasploit i Nmap. Sprawdzałem kod według listy OWASP Top 10.

## Projekty i open source
Poza pracą buduję własne programy i poprawiam narzędzia open source, z których korzystam.
### Voxmill: transkrypcja offline na komputerach Apple
Program
Napisałem go w Ruście i TypeScripcie. Korzysta z Tauri 2 i whisper.cpp.
Dystrybucja
Podpisuję kod i aktualizacje. Program przechodzi notaryzację Apple.
Dokładność
W nagraniach czytanej mowy ze zbioru FLEURS model Pro popełnia 7,7 błędu na 100 słów po polsku i 6,7 po angielsku. [Metoda i wyniki](https://tenzanlogic.com/voxmill/pomoc/#pliki).
[Voxmill na tenzanlogic.com](https://tenzanlogic.com/voxmill/)
### Wkład w open source i inne projekty
- [Astro #18660](https://github.com/withastro/astro/pull/18660) przyjęte
  Poprawiłem wstępne ładowanie fontów zmiennych dla zakresu grubości i dodałem test regresji.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) przyjęte
  Dodałem do API w Ruście informację o postępie przy oznaczaniu mówców i test.
- [num2words #697](https://github.com/savoirfairelinux/num2words/pull/697) otwarte, czeka na przegląd
  Poprawka koryguje złożone polskie liczebniki porządkowe rzędu tysięcy i milionów w bibliotece, która zamienia liczby na słowa. Dodaje też testy regresji.
- [pyhdf #89](https://github.com/fhs/pyhdf/pull/89) otwarte, czeka na przegląd
  Poprawka pozwala bibliotece pyhdf czytać i zapisywać liczbowe zbiory danych HDF4 w kolejności bajtów little-endian. Dodaje też testy.
- [OpenClaw #127562](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) komentarz w zgłoszeniu
  Opisałem, które zmiany w zapytaniu unieważniają pamięć podręczną promptów w Amazon Bedrock, i poparłem sortowanie narzędzi po nazwie. Poprawkę napisał inny autor.
- [KSeF Guard](https://tenzanlogic.com/ksefguard/) 2026
  Rejestr faktur wystawionych poza KSeF. Liczy ustawowy termin dosłania każdej faktury w dniach roboczych i tworzy PDF z dowodem dotrzymania terminu. Dane faktur zostają w przeglądarce.
- [Ask](https://tenzanlogic.com/desk/ask/) 2026
  Odpowiada po polsku i angielsku na pytania o dokumenty fikcyjnej firmy. Cytuje zdanie, podaje jego stronę w PDF i odmawia, gdy dowodów jest za mało. Wyszukiwanie działa w przeglądarce.
- [TinyServe](https://tinyserve.tenzanlogic.com/tinyserve/) 2026
  Mały model językowy działa w przeglądarce na karcie graficznej przez WebGPU, bez serwera. Widoki pokazują pracę modelu przy każdym tokenie, w tym pamięć podręczną KV i dekodowanie spekulatywne.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  Zamienia imiona, adresy e-mail, numery, klucze API i hasła na etykiety, zanim wkleisz tekst do czatbota, a potem wstawia prawdziwe wartości z powrotem do odpowiedzi. Model AI działa w przeglądarce i tekst nie opuszcza karty.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  Silnik w Ruście liczy orbity satelitów na karcie graficznej przez WebGPU i rysuje w przeglądarce do 50 000 obiektów naraz. Około 17 000 z nich to prawdziwe obiekty z katalogu CelesTrak, reszta jest wygenerowana.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  Czytnik plików HDF4 i HDF-EOS2 napisany w Ruście, z interfejsami dla Pythona i WebAssembly. W tych formatach NASA udostępnia część danych satelitarnych. Testy porównują każdą wartość z wynikiem biblioteki HDF4 w C. Prace trwają.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  Wtyczka do Claude Code. Po każdej edycji uruchamia lintery, kontrolę typów i testy związane ze zmianą. Odrzuca obejścia, np. komentarze noqa i pominięte testy.
- [Release Field Skills](https://github.com/NetBr3ak/release-field-skills) 2026
  Trzy zestawy instrukcji dla agentów AI na czas wydania. Według nich agent sprawdza, czy wydana wersja się instaluje i czy opublikowana liczba opisuje wydany program. Sprawdza też, czy starszy klient oraz istniejące pliki nadal działają.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  Symulator hali produkcyjnej w przeglądarce. Osiem maszyn przyjmuje zlecenia, psuje się i wraca do pracy, a algorytm planowania przydziela kolejne zlecenia. Pulpity liczą wskaźnik OEE.

## Czego używam
### LLM i RAG
- llama.cpp
- vLLM
- Qwen
- Gemini API
- Qdrant
- BM25
- RRF
- rerankery
- embeddingi
- dekodowanie spekulatywne
- MCP
- pydantic
### Wizja komputerowa i ML
- PyTorch
- RF-DETR
- RT-DETR
- ONNX
- TensorRT
- TensorRT-LLM
- kwantyzacja FP16 i INT8
- kernele Triton
- OpenCV
- whisper.cpp
- sherpa-onnx
### Kod i dane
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
### Bezpieczeństwo
- obrona przed prompt injection
- OpenID Connect
- utwardzanie kontenerów
- testy penetracyjne

## Jak pracuję
- Najpierw mierzę, potem wybieram: model embeddingów według polskiego benchmarku PIRB, ustawienia serwera modeli według zmierzonej szybkości i zajętości pamięci GPU.
- Model proponuje, kod sprawdza odpowiedź, a człowiek ją zatwierdza.
- Gdy przepisuję kod z Pythona na Rusta, testy różnicowe sprawdzają, czy obie wersje zwracają to samo, bajt w bajt.
- Każde wydanie ma drogę powrotu: punkt wycofania i kopię bazy danych. Po wdrożeniu uruchamiam test.

## Badania
### HSPMN: hybrydowe modele językowe, 2026
Kod badawczy w PyTorchu do szkicu artykułu o modelu, który kieruje tokeny do Gated DeltaNet lub Native Sparse Attention. Repozytorium zawiera też gęste modele bazowe do porównań.
[HSPMN na GitHubie](https://github.com/NetBr3ak/hspmn)

## Wykształcenie
- od 2026
  Niestacjonarne studia magisterskie: zarządzanie międzynarodowe, Uniwersytet Ekonomiczny w Krakowie.
- 2021–2025
  Tytuł inżyniera: informatyka i ekonometria, specjalność bezpieczeństwo informacji, Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie.
- 2024
  Certyfikat Cisco Ethical Hacker.
- 2024
  Najkrótsze poprawne rozwiązanie na poziomie Superheroes w konkursie Proggy-Buggy firmy DataArt.
- Polski to mój język ojczysty. Swój angielski oceniam na poziomie C1.

## Kontakt
Napisz do mnie w sprawie systemów AI, RAG, wizji komputerowej lub lokalnej inferencji.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/)
