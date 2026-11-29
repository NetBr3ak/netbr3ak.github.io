Przejdź do treści
# Szymon Jędryczko
AI Engineer w Krakowie: projekty AI w Emitel S.A. od kwietnia 2025
Tworzę aplikacje AI i mierzę, czy działają.
Moje aplikacje działają produkcyjnie w firmie: asystent zgłoszeń IT, aplikacja, która z głosu lub tekstu tworzy szkic wydatku, i aplikacja do analizy ryzyka. Utrzymuję też wewnętrzny czat AI, który odpowiada na podstawie dokumentów. Zbudowałem system, który w obrazie z kamer wykrywa obiekty i odczytuje tablice rejestracyjne. Liczby podaję razem z metodą pomiaru.
Zakres techniczny: aplikacje LLM i RAG z wyszukiwaniem hybrydowym, serwery MCP (usługi, które dają asystentom AI dostęp do danych firmy tylko do odczytu), lokalna inferencja w llama.cpp i wizja komputerowa na RF-DETR. W pracach R&D wybieram modele i ustawienia według wyników benchmarków i pomiarów, a odpowiedzi modeli sprawdzam w kodzie. Piszę w Pythonie i Ruście.
- [80–120 ms na klatkę 2560 × 1440: segmentacja RF-DETR Seg-Large na jednej karcie graficznej](#experience)
- 2 zmiany przyjęte do open source: [Astro #18660](https://github.com/withastro/astro/pull/18660) (16.11.2026) i [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) (27.11.2026), obie z testami
- [97–122 tokenów/s zamiast 63–75: dekodowanie spekulatywne w llama.cpp, otwarty model językowy na jednej karcie graficznej, pomiar przed zmianą i po niej](#build)
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
## Jak pracuję
- Najpierw mierzę, potem wybieram: model embeddingów według wyników benchmarku PIRB dla języka polskiego, ustawienia serwowania modeli według zmierzonej szybkości i zajętości pamięci GPU.
- Odpowiedź modelu sprawdzam w kodzie (dozwolone kategorie, reguły priorytetu, kompletność), a zgłoszenie idzie dalej dopiero po potwierdzeniu przez użytkownika.
- Przepisany kod porównuję z oryginałem: w testach różnicowych serwery MCP w Ruście zwracają te same odpowiedzi co wersje w Pythonie, bajt w bajt.
- Każde wydanie ma drogę powrotu: punkt wycofania, kopię bazy danych i test po wdrożeniu z ustawieniami produkcji.

## Co buduję
### Wyszukiwanie w dokumentach (RAG)
W [moim demo](https://tenzanlogic.com/desk/ask/) asystent odpowiada na pytanie na podstawie dokumentów, cytuje zdanie i podaje stronę PDF, z której pochodzi. Gdy dowodów jest za mało, mówi to wprost. W pracy łączę wyszukiwanie po znaczeniu z wyszukiwaniem po słowach kluczowych (BM25), a reranker ustala ostateczną kolejność wyników.
Schemat wyszukiwania hybrydowego: zapytanie trafia do wyszukiwania po znaczeniu i do BM25, RRF scala wyniki, reranker ustala kolejność, a odpowiedź podaje stronę źródła. umowa serwisowa: termin znaczenie BM25 RRF rerank s. 12
### Systemy wizyjne na RF-DETR
Zbudowałem na RF-DETR system, który analizuje obraz z kamer: wykrywa obiekty, śledzi każdy z nich pod stałym identyfikatorem, klasyfikuje je i odczytuje tablice rejestracyjne.
Scena wygenerowana komputerowo: dwa pojazdy na drodze są wykrywane, śledzone pod stałym numerem, klasyfikowane, a tablica jednego z nich zostaje odczytana. 0.94 #07 0.91 #12 osobowy dostawczy #07 XX 2026A XX 2026A wykrycie śledzenie klasyfikacja tablica Ilustracja: scena wygenerowana komputerowo.
### Modele na lokalnym sprzęcie
Uruchamiam otwarty model językowy lokalnie, na jednej karcie graficznej, bez wysyłania danych do chmury. Dekodowanie spekulatywne w llama.cpp, w którym model proponuje kilka kolejnych tokenów i sprawdza je w jednym przebiegu, podniosło szybkość generowania z 63–75 do 97–122 tokenów na sekundę (pomiar przed zmianą i po niej). Mój program Voxmill zamienia mowę na tekst bez internetu.
Szybkość generowania tekstu przez otwarty model językowy w llama.cpp: zwykłe dekodowanie daje 63–75 tokenów na sekundę, dekodowanie spekulatywne 97–122. llama.cpp, otwarty model językowy zwykłe dekodowanie dekodowanie spekulatywne Mod ele dzia łają na jednym G PU 63–75 tok/s Mod ele dzia łają na jednym G PC PU 97–122 tok/s
### Serwery MCP w Ruście
Serwery MCP dają asystentom AI dostęp do danych firmy tylko do odczytu. Większość z nich przepisałem z Pythona na Rusta, a każda z 97 odpowiedzi referencyjnych zgadza się bajt w bajt z wersją w Pythonie. Po strojeniu jeden z serwerów obsługuje 427 żądań na sekundę z pamięcią podręczną wyników i 283 bez niej (test obciążeniowy: 2 rdzenie, 64 równoczesne połączenia).
Odpowiedzi serwerów w Pythonie i w Ruście zgadzają się w 97 z 97 przypadków, a pamięć podręczna podnosi przepustowość z 283 do 427 żądań na sekundę. Python Rust bez cache z cache 9f3a…c1 9f3a…c1 4be0…7d 4be0…7d d71c…2a d71c…2a 08ae…f5 08ae…f5 c3b9…06 c3b9…06 97 / 97 283 req/s 427 req/s Test obciążeniowy: 2 rdzenie, 64 równoczesne połączenia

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
### ML i computer vision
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
### Bezpieczeństwo
- obrona przed prompt injection
- OpenID Connect
- utwardzanie kontenerów
- testy penetracyjne (Burp Suite, Metasploit, Nmap)

## Doświadczenie
### Enterprise IT System Analyst
Emitel S.A.
od kwietnia 2025
- Prowadzę projekty AI od pomysłu do wdrożenia: aplikacje LLM, RAG, serwery MCP, lokalną inferencję, wizję komputerową i prace R&D. Produkcyjnie działają zbudowane przeze mnie asystent zgłoszeń IT, mobilna aplikacja, która z głosu lub tekstu tworzy szkic wydatku do zatwierdzenia, oraz aplikacja do analizy ryzyka.
- Zbudowałem system wizyjny na RF-DETR dla strumieni z kamer (RTSP): wykrywa, śledzi i klasyfikuje obiekty oraz odczytuje tablice rejestracyjne. Model RF-DETR Seg-Large segmentuje klatkę 2560 × 1440 w 80–120 ms na jednej karcie graficznej. Osobny detektor RF-DETR Large, dostrojony na 1439 zdjęciach, osiąga 77,2% mAP@50 na 147 osobnych zdjęciach testowych.
- Prowadzę szkolenia z AI i występuję na wewnętrznych konferencjach firmy.
- Zbudowałem serwery MCP z dostępem tylko do odczytu i większość z nich przepisałem z Pythona na Rusta (tokio, hyper). Każda z 97 odpowiedzi referencyjnych zgadza się bajt w bajt z wersją w Pythonie. Strojenie i pamięć podręczna wyników podniosły przepustowość jednego serwera w Ruście ze 198 do 427 żądań na sekundę, a bez pamięci podręcznej do 283 (test obciążeniowy: 2 rdzenie, 64 równoczesne połączenia, 1751 przypadków). Narzędzia korzystające z baz mają ograniczone generowanie SQL, filtr prompt injection i limit długości odpowiedzi.
- Napisałem w czystym Pythonie atrapę serwera bazy danych, która obsługuje protokół sieciowy tej bazy i wstrzykuje wybrane awarie, np. błąd logowania, brak kolumny lub zawieszenie. Dzięki niej testuję pełne odświeżanie danych w serwerze MCP w Ruście bez prawdziwej bazy.
- Dzięki dekodowaniu spekulatywnemu w llama.cpp przyspieszyłem otwarty model językowy na jednej karcie graficznej z 63–75 do 97–122 tokenów na sekundę (pomiar przed zmianą i po niej). Każde ustawienie wybierałem według zmierzonej szybkości i zajętości pamięci GPU.
- Zbudowałem produkcyjnego asystenta zgłoszeń IT: z opisu po polsku tworzy szkic zgłoszenia (LLM, function calling). Kontrole w kodzie sprawdzają odpowiedź modelu: dozwolone kategorie, reguły wysokiego priorytetu i kompletność. Zgłoszenie trafia do systemu dopiero po potwierdzeniu przez użytkownika.
- Zbudowałem agenta LLM, który opiera podsumowania na wynikach narzędzi i sprawdza wygenerowane zdania względem danych wejściowych. W generatorze dokumentów model wypełnia schemat JSON (pydantic), a deterministyczny renderer tworzy z niego PDF, DOCX, XLSX lub PPTX i nie wykonuje kodu napisanego przez model.
- Zbudowałem i utrzymuję wewnętrzny czat AI z wyszukiwaniem w dokumentach (RAG) i narzędziami MCP. Korzysta z modelu w chmurze i z modelu uruchamianego lokalnie, a każdą aktualizację mogę wycofać według przetestowanej procedury.
- Zbudowałem lokalne wyszukiwanie hybrydowe: wektory gęste i BM25 scalam metodą RRF w Qdrant, a reranker ustala ostateczną kolejność. Gdy 74,6% zmierzonych fragmentów przekraczało limit 512 tokenów, przeszedłem na dzielenie tekstu według tokenów modelu. Model embeddingów wybrałem według wyników polskiego benchmarku PIRB i licencji.
- W 2025 roku uruchamiałem produkcyjnie otwarte modele językowe w TensorRT-LLM oraz modele wizyjne (YOLO, RT-DETR) jako silniki TensorRT na CUDA. Przyspieszałem je kompilacją w PyTorch, eksportem do ONNX i kwantyzacją FP16 oraz INT8.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
styczeń–kwiecień 2025
- Utrzymywałem infrastrukturę IoT i Smart City, w tym sieci LoRaWAN, stroiłem klastry RabbitMQ i budowałem potoki logów i metryk w ELK i Grafanie.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
czerwiec–październik 2024
- Pisałem skrypty VBA do przetwarzania danych. W Excelu tworzyłem prognozy przychodów i pulpity KPI.
### Software Engineer
Eminus Systems
lipiec 2023 – czerwiec 2024, freelance
- Budowałem usługi backendowe. Dodałem do CI/CD kontrole bezpieczeństwa i analizę statyczną kodu oraz ustaliłem zasady code review.
### Penetration Tester
Eminus Systems
styczeń–lipiec 2023, freelance
- Testowałem bezpieczeństwo aplikacji internetowych, API i infrastruktury (Burp Suite, Metasploit, Nmap).
- Sprawdzałem kod pod kątem bezpieczeństwa. W testach dynamicznych korzystałem z listy OWASP Top 10.

## Projekty i open source
Poza pracą buduję własne programy i poprawiam narzędzia open source, z których korzystam. Projekty Astro i sherpa-onnx przyjęły moje poprawki razem z testami, które do nich napisałem.
### Voxmill: transkrypcja offline na komputerach Apple
Program
Napisałem program w Ruście i TypeScripcie, używając Tauri 2 i whisper.cpp. Program zamienia mowę na tekst bez połączenia z internetem.
Dystrybucja
Podpisuję kod i aktualizacje. Program przechodzi notaryzację Apple.
Pomiar
We wrześniu 2026 roku zmierzyłem wskaźnik błędów słów (WER) modelu Pro na czytanej mowie ze zbioru FLEURS: 7,7% dla 758 nagrań po polsku i 6,7% dla 647 po angielsku. WER to liczba błędów na 100 słów tekstu wzorcowego. Spotkań ani wywiadów nie mierzyłem. [Metoda i wyniki](https://tenzanlogic.com/voxmill/pomoc/#pliki).
Dostępność
Program wydałem we wrześniu 2026 roku.
[Voxmill na tenzanlogic.com](https://tenzanlogic.com/voxmill/)
### Wkład w open source i inne projekty
- [Astro #18660](https://github.com/withastro/astro/pull/18660) przyjęte 16.11.2026
  Odtworzyłem błąd ładowania fontu zmiennego dla zakresu grubości. Projekt Astro przyjął moją poprawkę i test, który wykrywa powrót błędu.
- [sherpa-onnx #4171](https://github.com/k2-fsa/sherpa-onnx/pull/4171) przyjęte 27.11.2026
  Dodałem do API w Ruście informację o postępie przy oznaczaniu mówców (kto mówił kiedy). Wcześniej przy godzinnym nagraniu mój program do końca analizy nie pokazywał postępu. Projekt przyjął zmianę razem z testem.
- [num2words #697](https://github.com/savoirfairelinux/num2words/pull/697) otwarte, czeka na przegląd
  W bibliotece, która zamienia liczby na słowa, polskie liczebniki porządkowe, takie jak 110 000, kończyły się błędem, a dla 121 000 powstawała zła forma. Poprawka buduje poprawną formę złożoną i dodaje testy regresji.
- [pyhdf #89](https://github.com/fhs/pyhdf/pull/89) otwarte, czeka na przegląd
  Biblioteka pyhdf do plików HDF4 odrzucała odczyt i zapis liczbowych zbiorów danych SDS, gdy ich typ miał flagę little-endian. Poprawka pomija tę flagę przy wyborze typu bufora i dodaje testy.
- [OpenClaw #127562](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) komentarz w zgłoszeniu
  W zgłoszeniu o tym, dlaczego zapytania do Amazon Bedrock nie trafiały w pamięć podręczną promptów, opisałem, które zmiany w zapytaniu ją unieważniają i ile kosztuje każde chybienie. Poparłem sortowanie narzędzi po nazwie. Tę poprawkę napisał ktoś inny. Weszła do wydania 2026.10.5, a notatki wydania dziękują jej autorowi, mnie i jeszcze jednej osobie.
- [KSeF Guard](https://tenzanlogic.com/ksefguard/) 2026
  Rejestr faktur wystawionych poza KSeF. Liczy ustawowy termin dosłania każdej faktury w dniach roboczych, z uwzględnieniem świąt, i tworzy PDF z dowodem dotrzymania terminu. Dane faktur zostają w przeglądarce.
- [Ask](https://tenzanlogic.com/desk/ask/) 2026
  Odpowiada po polsku i angielsku na pytania o dokumenty fikcyjnej firmy. Cytuje zdanie, podaje stronę PDF, z której pochodzi, i odmawia, gdy dowodów jest za mało. Wyszukiwanie działa w przeglądarce.
- [TinyServe](https://tinyserve.tenzanlogic.com/tinyserve/) 2026
  Mały model językowy działa w przeglądarce na karcie graficznej (WebGPU), bez serwera. Siedem widoków pokazuje, co model robi przy każdym tokenie, w tym prefill i decode, pamięć podręczną KV i dekodowanie spekulatywne.
- [Paste Shield](https://tenzanlogic.com/paste-shield/) 2026
  Zamienia imiona, adresy e-mail, numery, klucze API i hasła na etykiety, zanim wkleisz tekst do czatbota, a potem wstawia prawdziwe wartości z powrotem do odpowiedzi. Model AI działa w przeglądarce i tekst nie opuszcza karty.
- [AstrOS](https://tenzanlogic.com/astros/) 2026
  Silnik w Ruście liczy orbity satelitów na karcie graficznej (WebGPU) i rysuje w przeglądarce do 50 000 obiektów naraz. Spośród nich 16 738 to prawdziwe obiekty z katalogu CelesTrak (październik 2026), a reszta jest wygenerowana.
- [hdfour](https://github.com/NetBr3ak/hdfour) 2026
  Napisałem w Ruście czytnik plików HDF4 i HDF-EOS2 z interfejsami dla Pythona i WebAssembly. W tych formatach NASA udostępnia część danych satelitarnych. Testy podają mu losowe i celowo uszkodzone pliki: ma wtedy zgłosić błąd, a nie ulec awarii. Prace trwają.
- [BETON](https://github.com/NetBr3ak/beton) 2026
  Napisałem wtyczkę do Claude Code. Po edycji uruchamia zainstalowane lintery, kontrolę typów i powiązane testy. W Pythonie śledzi lokalne importy, żeby znaleźć testy związane ze zmianą. Odrzuca też obejścia, np. komentarze noqa i pominięte testy.
- [Release Field Skills](https://github.com/NetBr3ak/release-field-skills) 2026
  Trzy umiejętności (skills) dla agentów AI na czas wydania. Sprawdzają, czy wydaną wersję da się zainstalować, czy opublikowana liczba opisuje wydany program i czy starsza wersja klienta oraz istniejące pliki nadal działają.
- [Millwright](https://tenzanlogic.com/millwright/) 2025
  Symulator hali produkcyjnej w przeglądarce. Osiem maszyn przyjmuje zlecenia, psuje się i wraca do pracy, a algorytm planowania przydziela kolejne zlecenia. Pulpity liczą OEE, czyli udział czasu pracy maszyn, który daje dobre wyroby.

## Badania
### HSPMN: hybrydowe modele językowe, 2026
Kod badawczy w PyTorch do nierecenzowanego szkicu artykułu o modelu, który kieruje tokeny do Gated DeltaNet lub Native Sparse Attention, z gęstymi modelami bazowymi do porównań i testami uruchamianymi na CPU.
[HSPMN na GitHubie](https://github.com/NetBr3ak/hspmn)

## Wykształcenie
- 10.2026, w trakcie
  Od października 2026 studiuję zarządzanie międzynarodowe na Uniwersytecie Ekonomicznym w Krakowie. To niestacjonarne studia magisterskie.
- 10.2021–02.2025
  W lutym 2025 ukończyłem informatykę i ekonometrię na Uniwersytecie Andrzeja Frycza Modrzewskiego w Krakowie. Uzyskałem tytuł inżyniera. Specjalizowałem się w bezpieczeństwie informacji.
- 11.2024
  W listopadzie 2024 zdobyłem certyfikat Cisco Ethical Hacker.
- 2024
  W 2024 roku w konkursie Proggy-Buggy firmy DataArt napisałem najkrótsze poprawne rozwiązanie na poziomie Superheroes.
- Polski to mój język ojczysty. Swój angielski oceniam na poziomie C1.

## Kontakt
Napisz do mnie w sprawie systemów AI, RAG, wizji komputerowej lub lokalnej inferencji.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [Napisz e-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/)
