Przejdź do treści
# Szymon Jędryczko
AI Engineer · LLM, RAG, MCP, computer vision
Tworzę aplikacje AI i mierzę, czy działają.
Buduję i utrzymuję produkcyjne aplikacje LLM: wyszukiwanie w dokumentach (RAG), serwery MCP i modele uruchamiane lokalnie. Tworzę też systemy wizyjne na RF-DETR. Piszę w Pythonie i Ruście, a liczby podaję razem z metodą pomiaru. Projekty open source Astro i sherpa-onnx przyjęły moje zmiany.
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [E-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
## Co buduję
### Wyszukiwanie w dokumentach (RAG)
W pracy łączę wyszukiwanie po znaczeniu (wektory gęste) z wyszukiwaniem po słowach kluczowych (BM25), scalam wyniki metodą RRF w Qdrant, a reranker ponownie ocenia najlepsze trafienia. W moim demo odpowiedź cytuje zdanie i podaje stronę PDF, z której pochodzi. Gdy dowodów jest za mało, asystent mówi to wprost.
Schemat wyszukiwania hybrydowego: zapytanie trafia do wyszukiwania po znaczeniu i do BM25, RRF scala wyniki, reranker ustala kolejność, a odpowiedź podaje stronę źródła. umowa serwisowa: termin znaczenie BM25 RRF rerank s. 12
### Systemy wizyjne na RF-DETR
Zbudowałem na RF-DETR system wizyjny, który analizuje obraz z kamer: wykrywa obiekty, śledzi każdy z nich pod stałym identyfikatorem, klasyfikuje je i odczytuje tablice rejestracyjne. Przy innym zadaniu dostroiłem RF-DETR Large na 1439 zdjęciach: 77,2% mAP@50 (średnia precyzja wykrywania) na 147 zdjęciach testowych, których model nie widział w treningu.
Schemat sceny wygenerowanej komputerowo: dwa pojazdy na drodze są wykrywane, śledzone pod stałym numerem, klasyfikowane, a tablica jednego z nich zostaje odczytana. 0.94 #07 0.91 #12 osobowy dostawczy #07 XX 2026A wykrycie śledzenie klasa tablica Ilustracja: scena wygenerowana komputerowo.
### Modele na lokalnym sprzęcie
Uruchamiam Qwen3.8-27B lokalnie w llama.cpp. Dekodowanie spekulatywne, w którym model proponuje kilka kolejnych tokenów i sprawdza je w jednym przebiegu, podniosło szybkość generowania z 63–75 do 97–122 tokenów na sekundę na jednej karcie graficznej. Mój program Voxmill zamienia mowę na tekst bez internetu.
Szybkość generowania tekstu przez model Qwen3.8-27B w llama.cpp: zwykłe dekodowanie daje 63–75 tokenów na sekundę, dekodowanie spekulatywne 97–122. llama.cpp · Qwen3.8-27B Mod ele dzia łają na jednym G PU 63–75 tok/s dekodowanie spekulatywne Mod ele dzia łają na jednym G PC PU 97–122 tok/s
### Serwery MCP w Ruście
Przepisałem z Pythona na Rusta 4 serwery MCP, przez które asystenci AI czytają dane firmy. Każda z 97 odpowiedzi referencyjnych zgadza się bajt w bajt z wersją w Pythonie. Po strojeniu jeden z serwerów obsługuje 427 żądań na sekundę z pamięcią podręczną wyników i 283 bez niej (test obciążeniowy: 2 rdzenie, 64 równoczesne połączenia).
Odpowiedzi serwerów w Pythonie i w Ruście zgadzają się w 97 z 97 przypadków, a pamięć podręczna podnosi przepustowość z 283 do 427 żądań na sekundę. Python Rust 9f3a…c1 9f3a…c1 4be0…7d 4be0…7d d71c…2a d71c…2a 08ae…f5 08ae…f5 c3b9…06 c3b9…06 97 / 97 bez cache 283 req/s z cache 427 req/s

## Czego używam
### LLM i RAG
- llama.cpp
- vLLM
- Qwen
- Gemini API
- Open WebUI
- Qdrant
- BM25
- RRF
- rerankery
- MCP
- pydantic
### ML i computer vision
- PyTorch
- RF-DETR
- RT-DETR
- YOLO
- ONNX
- TensorRT
- TensorRT-LLM
- kwantyzacja FP16 i INT8
- whisper.cpp
- sherpa-onnx
### Kod i dane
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
### Bezpieczeństwo
- obrona przed prompt injection
- OpenID Connect
- utwardzanie kontenerów
- testy penetracyjne (Burp Suite, Metasploit, Nmap)

## Doświadczenie
### Enterprise IT System Analyst
Emitel S.A.
od kwietnia 2025
- Jestem jedynym specjalistą AI w firmie i prowadzę projekty AI od pomysłu do wdrożenia: aplikacje LLM, RAG, serwery MCP i lokalną inferencję.
- Zbudowałem i utrzymuję firmowy czat AI: Open WebUI w Dockerze, Gemini w chmurze i lokalny Qwen w llama.cpp, RAG na dokumentach firmy, serwery MCP jako narzędzia i przetestowane wycofanie każdej aktualizacji.
- Zbudowałem lokalne wyszukiwanie hybrydowe: wektory gęste i BM25 scalam metodą RRF w Qdrant, a reranker ustala ostateczną kolejność. Gdy 74,6% zmierzonych fragmentów przekraczało limit 512 tokenów, przeszedłem na dzielenie tekstu według tokenów modelu.
- Dekodowanie spekulatywne w llama.cpp przyspieszyło Qwen3.8-27B na jednej karcie graficznej z 63–75 do 97–122 tokenów na sekundę. Każde ustawienie wybierałem według zmierzonej szybkości i zajętości pamięci GPU.
- Zbudowałem 5 serwerów MCP z dostępem tylko do odczytu i przepisałem 4 z nich z Pythona na Rusta (tokio, hyper). Każda z 97 odpowiedzi referencyjnych zgadza się bajt w bajt z wersją w Pythonie. W teście obciążeniowym jeden serwer po strojeniu obsługuje 427 żądań na sekundę z pamięcią podręczną wyników i 283 bez niej (2 rdzenie, 64 równoczesne połączenia). Narzędzia korzystające z baz mają ograniczone generowanie SQL, filtr prompt injection i limit długości odpowiedzi.
- Zbudowałem produkcyjnego asystenta wsparcia IT: z opisu po polsku tworzy szkic zgłoszenia (Gemini, function calling). Kontrole w kodzie sprawdzają odpowiedź modelu: dozwolone kategorie, reguły wysokiego priorytetu i kompletność. Zgłoszenie trafia do systemu dopiero po potwierdzeniu przez użytkownika.
- Zbudowałem system wizyjny na RF-DETR dla strumieni z kamer (RTSP): wykrywa, śledzi i klasyfikuje obiekty oraz odczytuje tablice rejestracyjne. Model RF-DETR Seg-Large segmentuje klatkę 2560 × 1440 w 80–120 ms na jednej karcie graficznej. Osobny detektor RF-DETR Large, dostrojony na 1439 zdjęciach, osiąga 77,2% mAP@50 na 147 osobnych zdjęciach testowych.
- W 2025 roku uruchamiałem produkcyjnie otwarte modele językowe w TensorRT-LLM oraz modele wizyjne (YOLO, RT-DETR) jako silniki TensorRT na CUDA. Przyspieszałem je kompilacją w PyTorch, eksportem do ONNX i kwantyzacją FP16 oraz INT8.
- Prowadzę szkolenia z AI i występuję na wewnętrznych konferencjach firmy.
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
lipiec 2023 – czerwiec 2024 · freelance
- Budowałem usługi backendowe. Dodałem do CI/CD kontrole bezpieczeństwa i analizę statyczną kodu.
### Penetration Tester
Eminus Systems
styczeń–lipiec 2023 · freelance
- Testowałem bezpieczeństwo aplikacji internetowych, API i infrastruktury (Burp Suite, Metasploit, Nmap).
- Sprawdzałem kod pod kątem bezpieczeństwa. W testach dynamicznych korzystałem z listy OWASP Top 10.

## Badania
### HSPMN: hybrydowe modele językowe, 2026
W nierecenzowanym szkicu artykułu opisałem model, który kieruje tokeny do Gated DeltaNet lub Native Sparse Attention.
Podczas sprawdzania wyników wykryłem błędne przesunięcie celu treningu i odczyt przyszłych tokenów. Wersja 5.1.0 poprawia kod referencyjny. Nie powtórzyłem jeszcze treningów w pierwotnej skali.
Korekta: wycofałem deklarowane przyspieszenie 3,32x. Dawny opis podawał 0,95x dla HSPMN v3.0 względem skompilowanego modelu gęstego. To nie jest wynik po poprawkach.
[HSPMN na GitHubie](https://github.com/NetBr3ak/hspmn)

## Po godzinach
Poza pracą rozwijam własne oprogramowanie i poprawiam narzędzia open source, z których korzystam. Moje zmiany są w Astro i sherpa-onnx, które mają na GitHubie 64 tysiące i 16 tysięcy gwiazdek (listopad 2026).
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
### Inne projekty i wkład w open source
- [Astro](https://github.com/withastro/astro/pull/18660) · 2026
  Odtworzyłem błąd ładowania fontu zmiennego dla zakresu grubości. Projekt Astro przyjął moją poprawkę i test, który wykrywa powrót błędu.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/pull/4171) · 2026
  Dodałem do API w Ruście informację o postępie przy oznaczaniu mówców (kto mówił kiedy). Wcześniej przy godzinnym nagraniu mój program do końca analizy nie pokazywał postępu. Projekt przyjął zmianę razem z testem.
- [OpenClaw](https://github.com/openclaw/openclaw/issues/127562#issuecomment-5382681337) · 2026
  W zgłoszeniu o tym, dlaczego zapytania do Amazon Bedrock nie trafiały w pamięć podręczną promptów, opisałem, które zmiany w zapytaniu ją unieważniają i ile kosztuje każde chybienie. Poparłem sortowanie narzędzi po nazwie. Tę poprawkę napisał ktoś inny. Weszła do wydania 2026.10.5, a notatki wydania dziękują jej autorowi, mnie i jeszcze jednej osobie.
- [AstrOS](https://tenzanlogic.com/astros/) · 2026
  Silnik w Ruście liczy orbity satelitów na karcie graficznej (WebGPU) i rysuje w przeglądarce do 50 000 obiektów naraz. Spośród nich 16 738 to prawdziwe obiekty z katalogu CelesTrak (październik 2026), a reszta jest wygenerowana.
- [hdfour](https://github.com/NetBr3ak/hdfour) · 2026
  Napisałem w Ruście czytnik plików HDF4 i HDF-EOS2 z interfejsami dla Pythona i WebAssembly. W tych formatach NASA udostępnia część danych satelitarnych. Testy podają mu losowe i celowo uszkodzone pliki: ma wtedy zgłosić błąd, a nie ulec awarii. Prace trwają.
- [BETON](https://github.com/NetBr3ak/beton) · 2026
  Napisałem wtyczkę do Claude Code. Po edycji uruchamia zainstalowane lintery, kontrolę typów i powiązane testy. W Pythonie śledzi lokalne importy, żeby znaleźć testy związane ze zmianą.

## Wykształcenie
- Od października 2026 studiuję zarządzanie międzynarodowe na Uniwersytecie Ekonomicznym w Krakowie. To niestacjonarne studia magisterskie.
- W lutym 2025 ukończyłem informatykę i ekonometrię na Uniwersytecie Andrzeja Frycza Modrzewskiego w Krakowie. Uzyskałem tytuł inżyniera. Specjalizowałem się w bezpieczeństwie informacji.
- W listopadzie 2024 zdobyłem certyfikat Cisco Ethical Hacker.
- W maju 2024 w konkursie Proggy-Buggy firmy DataArt napisałem najkrótsze poprawne rozwiązanie na poziomie Superheroes.
- Polski to mój język ojczysty. Swój angielski oceniam na poziomie C1.

## Kontakt
Napisz do mnie na LinkedInie lub e-mailem.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [GitHub](https://github.com/NetBr3ak)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/)
