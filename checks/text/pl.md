Przejdź do treści
- Co buduję
- Doświadczenie
- Projekty
- Kontakt
# Szymon Jędryczko
AI Engineer
Tworzę aplikacje AI i sprawdzam pomiarami, jak działają.
Doprowadzam projekty AI do wdrożenia i prowadzę w firmie szkolenia z AI.
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [80–120 ms na segmentację klatki 2560 × 1440 modelem RF-DETR Seg-Large](#experience)
- 2 zmiany przyjęte do projektów open source: [Astro #18660](https://github.com/withastro/astro/pull/18660) i [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171)
Zajmuję się aplikacjami LLM i RAG z wyszukiwaniem hybrydowym, serwerami MCP, lokalnymi modelami w llama.cpp, wizją komputerową z użyciem RF-DETR i pracami R&D. Piszę w Pythonie i Ruście.
## Co buduję
### RAG: wyszukiwanie w dokumentach
Ile mamy dni na reklamację? znaczenie słowa s. 12 Reklamacja: 14 dni od odbioru s. 7 Zwrot bez podania przyczyny s. 31 Reklamacje przyjmuje biuro s. 44 Dostawy: wtorek i czwartek 14 dni od odbioru towaru umowa z dostawcą, strona 12 Schemat: program porównuje pytanie o termin reklamacji z czterema fragmentami dokumentów. Każdy dostaje ocenę za znaczenie i za słowa kluczowe, najlepszy trafia na górę listy, a odpowiedź podaje plik i stronę.
Model odpowiada na podstawie dokumentów. Wyszukiwanie po znaczeniu łączę z wyszukiwaniem po słowach kluczowych (BM25), a reranker ustala kolejność wyników.
### Wizja komputerowa z RF-DETR
12 07 numer typ pewność 07 osobowy 94% 12 dostawczy 91% Schemat: samochód osobowy i dostawczy jadą drogą widzianą z góry. Każdy ma ramkę ze stałym numerem, a tabela pod drogą podaje jego typ i pewność modelu.
Do wykrywania i segmentacji obiektów na obrazie używam RF-DETR. Śledzenie nadaje każdemu obiektowi stały numer, a klasyfikacja określa jego typ.
### Modele na własnym sprzęcie
Po jednym fragmencie 6 przebiegów Dane zosta ją w fir mie Kilka fragmentów naraz 2 przebiegi Dane zosta ją w fir mie my Schemat: to samo zdanie powstaje dwa razy. Zwykłe dekodowanie dodaje token po tokenie w sześciu przebiegach, spekulatywne sprawdza kilka proponowanych tokenów naraz, odrzuca błędny i kończy w dwóch.
Uruchamiam otwarte modele językowe na jednej karcie graficznej, bez wysyłania danych do chmury. Przyspieszam je dekodowaniem spekulatywnym w llama.cpp: program proponuje kilka tokenów naprzód, a model sprawdza je w jednym przebiegu.

## Doświadczenie
### Enterprise IT System Analyst
Emitel S.A.
od 2025
- Prowadzę projekty AI od pomysłu do wdrożenia: aplikacje LLM, RAG, serwery MCP i modele uruchamiane lokalnie. Zajmuję się też wizją komputerową i pracami R&D.
- Zbudowałem na RF-DETR system, który analizuje obraz z kamer: wykrywa, śledzi i klasyfikuje obiekty oraz odczytuje tablice rejestracyjne. Model RF-DETR Seg-Large segmentuje klatkę 2560 × 1440 w 80–120 ms na jednej karcie graficznej.
- Piszę w Pythonie i Ruście serwery MCP oraz aplikacje LLM, w których model wywołuje narzędzia i zwraca JSON zgodny ze schematem.
- Prowadzę w firmie szkolenia z AI.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
2025
- Utrzymywałem systemy IoT oraz zbierałem ich logi i metryki.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
2024
- Automatyzowałem przetwarzanie danych w VBA. W Excelu przygotowałem prognozy przychodów i panele ze wskaźnikami KPI.
### Software Engineer
Eminus Systems
2023–2024, freelance
- Budowałem usługi backendowe. Dodałem do CI/CD kontrole bezpieczeństwa i analizę statyczną kodu oraz ustaliłem zasady przeglądu kodu.
### Penetration Tester
Eminus Systems
2023, freelance
- Testowałem bezpieczeństwo aplikacji internetowych, API i infrastruktury narzędziami Burp Suite, Metasploit i Nmap. Sprawdzałem kod według listy OWASP Top 10.

## Projekty i open source
Po godzinach: własne produkty i wkład w open source.
### Voxmill: transkrypcja spotkań w chmurze
Stan
Usługa jest w przygotowaniu. Wcześniejsza wersja na komputery Apple, pokazana na filmie, powstała w Ruście i TypeScripcie, z Tauri 2 i whisper.cpp.
Dystrybucja
Podpisywałem cyfrowo wcześniejszą wersję i jej aktualizacje. Przed wydaniem program przechodził kontrolę Apple (notaryzację).
Dokładność
W nagraniach czytanej mowy ze zbioru testowego [FLEURS](https://huggingface.co/datasets/google/fleurs) model Pro wcześniejszej wersji popełniał 7,7 błędu na 100 słów po polsku (758 nagrań) i 6,7 po angielsku (647 nagrań). Mój pomiar na MacBooku Air M2, wrzesień 2026.
[Voxmill na tenzanlogic.com](https://tenzanlogic.com/voxmill/)
### Wkład w open source i inne projekty
- [Astro #18660](https://github.com/withastro/astro/pull/18660) przyjęte
  Poprawka wstępnego ładowania fontów zmiennych dla zakresu grubości, z testem regresji.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) przyjęte
  API w Ruście podaje teraz postęp podczas podziału nagrania na mówców. Dodałem też test.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  Zanim wyślesz tekst do czatbota, zamień w nim imiona i nazwiska, adresy e-mail i klucze API na etykiety. Potem wklej odpowiedź, żeby przywrócić prawdziwe dane. Wykrywanie działa w przeglądarce i może coś pominąć, więc sprawdź tekst.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  Zobacz, jak awaria jednej z ośmiu maszyn zmienia plan produkcji. Symulator przydziela zlecenia i pokazuje, jak przestoje wpływają na efektywność maszyn (OEE).
- [Helio](https://helio.tenzanlogic.com/helio/pl/) 2026
  Który falownik przestał działać i na jak długo? Raport porównuje odczyty z instalacji fotowoltaicznej i szacuje koszt utraconej energii.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  Wybierz satelitę i zobacz jego orbitę. Silnik w Ruście oblicza przez WebGPU położenie około 29 400 obiektów z katalogu CelesTrak.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  Biblioteka w Ruście, która czyta pliki HDF4, stary format danych satelitarnych NASA. Działa też w Pythonie i w przeglądarce, bez biblioteki HDF4 w C. Testy porównują jej odczyt z odczytem tamtej biblioteki bajt po bajcie. Prace trwają. Na filmie dane MOD13A2: NASA LP DAAC.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  Wtyczka do Claude Code. Po każdej zmianie pliku uruchamia linter, kontrolę typów i powiązane testy, a błędy odsyła do modelu. Odrzuca też typowe obejścia, na przykład oznaczenie testu jako pominiętego. Film to rysunek z prawdziwymi komunikatami programu.
- [llm.wasm](https://github.com/NetBr3ak/llm.wasm) 2026
  Czat z modelem językowym, który działa w karcie przeglądarki, na Twoim komputerze. Obliczenia wykonuje gotowy silnik wllama, czyli llama.cpp w WebAssembly. Film odtwarza zapisaną odpowiedź w zmierzonym tempie.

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
- zabezpieczanie kontenerów
- testy penetracyjne

## Jak pracuję
- Najpierw mierzę, potem wybieram: model embeddingów według polskiego benchmarku PIRB, ustawienia serwera modeli według zmierzonej szybkości i zajętości pamięci GPU.
- Model proponuje, kod sprawdza odpowiedź, a człowiek ją zatwierdza.
- Gdy przepisuję kod z Pythona na Rusta, testy różnicowe sprawdzają, czy obie wersje zwracają to samo, bajt w bajt.
- Każde wydanie można cofnąć: mam punkt przywracania i kopię bazy danych. Po wdrożeniu uruchamiam test.

## Wykształcenie
- od 2026
  Niestacjonarne studia magisterskie: zarządzanie międzynarodowe, Uniwersytet Ekonomiczny w Krakowie.
- 2021–2025
  Tytuł inżyniera: informatyka i ekonometria, specjalność bezpieczeństwo informacji, Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie.
- 2024
  Certyfikat Cisco Ethical Hacker.
- 2024
  Najkrótsze poprawne rozwiązanie na poziomie Superheroes w konkursie Proggy-Buggy firmy DataArt.
- Polski to mój język ojczysty. Angielski znam na poziomie C1 (własna ocena).

## Kontakt
Masz pytanie o wyszukiwanie w dokumentach, rozpoznawanie obrazu albo modele na własnym sprzęcie? Napisz do mnie.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/)
