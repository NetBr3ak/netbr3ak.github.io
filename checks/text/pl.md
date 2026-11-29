Przejdź do treści
# Szymon Jędryczko
Enterprise IT System Analyst
Tworzę aplikacje AI i mierzę, czy działają.
Łączę modele językowe z systemami firmowymi: wyszukiwanie w dokumentach, asystenci, których szkice zatwierdza człowiek, i modele na lokalnym sprzęcie. Każdą liczbę podaję z metodą pomiaru. Moje poprawki przyjęły projekty open source Astro i sherpa-onnx.
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [E-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
## Co buduję
### Wyszukiwanie, które nie zgaduje
Łączę wyszukiwanie po znaczeniu z dopasowaniem słów i drugi raz oceniam trafność fragmentów. Odpowiedź cytuje zdanie i podaje stronę dokumentu, z której pochodzi. Gdy dowód jest za słaby, asystent mówi to wprost. Sprawdzam to na pytaniach, których nie używałem do strojenia.
### Modele na urządzeniu użytkownika
Mój program zamienia mowę na tekst na komputerze Apple bez internetu. Mały model językowy odpowiada w przeglądarce, na karcie graficznej. Inne narzędzie usuwa z tekstu nazwiska, adresy e-mail i klucze, zanim tekst trafi do czatu AI. Nagrania i tekst zostają na urządzeniu.
### Wyniki, które da się sprawdzić
W Helio, analityce farm fotowoltaicznych, model językowy nie podaje własnych liczb: każda pochodzi z zapisanego zapytania, a kontrola odrzuca raport, gdy liczba się nie zgadza. Mój czytnik satelitarnych plików HDF4 musi zwrócić te same bajty co biblioteka referencyjna w C. Gdy znalazłem błąd we własnym kodzie badawczym, wycofałem ogłoszone przyspieszenie.

## Doświadczenie
### Enterprise IT System Analyst
Emitel S.A.
od kwietnia 2025
- Zbudowałem wyszukiwarkę dokumentów. Łączy wyszukiwanie po znaczeniu z dopasowaniem słów, a przed przekazaniem wyników modelowi ponownie ocenia trafność fragmentów.
- Wdrożyłem asystenta, który z opisu przygotowuje szkic zgłoszenia. Aplikacja sprawdza wymagane pola, a zgłoszenie trafia do systemu dopiero po zatwierdzeniu przez użytkownika.
- Utrzymuję wewnętrzny czat AI, który korzysta z modeli w chmurze i z modeli uruchamianych lokalnie. Przed każdą aktualizacją sprawdzam, czy mogę ją wycofać.
- Przepisałem usługi integracyjne z Pythona na Rusta. W testach regresji odpowiedzi nowej wersji były identyczne z referencyjnymi.
### Mid-Level IT Systems and Applications Maintenance Specialist
Emitel S.A.
styczeń–kwiecień 2025
- Utrzymywałem systemy i aplikacje internetu rzeczy (IoT).
- Stroiłem kolejki komunikatów i budowałem potoki logów i metryk.
### Financial Risk Specialist
Bank Polskiej Spółdzielczości S.A.
czerwiec–październik 2024
- Pisałem skrypty VBA do przetwarzania danych. W Excelu tworzyłem prognozy przychodów i pulpity KPI.
### Software Engineer
Eminus Systems
lipiec 2023 – czerwiec 2024 · freelance
- Budowałem usługi backendowe. Dodałem do CI/CD kontrole bezpieczeństwa i analizę statyczną kodu.
### Penetration Tester
Eminus Systems
styczeń–lipiec 2023 · freelance
- Testowałem bezpieczeństwo aplikacji internetowych, API i infrastruktury (Burp Suite, Metasploit, Nmap).
- Sprawdzałem kod pod kątem bezpieczeństwa. W testach dynamicznych korzystałem z listy OWASP Top 10.

## Badania
### HSPMN: hybrydowe modele językowe, 2026
W nierecenzowanym szkicu artykułu opisałem model, który kieruje tokeny do Gated DeltaNet lub Native Sparse Attention.
Podczas sprawdzania wyników wykryłem błędne przesunięcie celu treningu i odczyt przyszłych tokenów. Wersja 5.1.0 poprawia kod referencyjny. Nie powtórzyłem jeszcze treningów w pierwotnej skali.
Korekta: wycofałem deklarowane przyspieszenie 3,32x. Dawny opis podawał 0,95x dla HSPMN v3.0 względem skompilowanego modelu gęstego. To nie jest wynik po poprawkach.
[HSPMN na GitHubie](https://github.com/NetBr3ak/hspmn)

## Po godzinach
Po godzinach rozwijam własne oprogramowanie i poprawiam narzędzia open source, z których korzystam. Moje zmiany są w Astro i sherpa-onnx, projektach z 64 tysiącami i 16 tysiącami gwiazdek na GitHubie (listopad 2026).
### Voxmill: transkrypcja offline na komputerach Apple
Program
Napisałem program w Ruście i TypeScripcie, używając Tauri 2 i whisper.cpp. Program zamienia mowę na tekst bez połączenia z internetem.
Dystrybucja
Podpisuję kod i aktualizacje. Program przechodzi notaryzację Apple.
Pomiar
We wrześniu 2026 roku zmierzyłem wskaźnik błędów słów (WER) modelu Pro na czytanej mowie ze zbioru FLEURS: 7,7% dla 758 nagrań po polsku i 6,7% dla 647 po angielsku. WER to liczba błędów na 100 słów tekstu wzorcowego. Spotkań ani wywiadów nie mierzyłem. [Metoda i wyniki](https://tenzanlogic.com/voxmill/pomoc/#pliki).
Dostępność
Program wydałem we wrześniu 2026 roku.
[Voxmill na tenzanlogic.com](https://tenzanlogic.com/voxmill/)
### Inne projekty i wkład w open source
- [Astro](https://github.com/withastro/astro/pull/18660) · 2026
  Odtworzyłem błąd ładowania fontu zmiennego dla zakresu grubości. Projekt Astro przyjął moją poprawkę i test, który wykrywa powrót błędu.
- [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/pull/4171) · 2026
  Dodałem do API w Ruście informację o postępie przy rozpoznawaniu mówców (kto mówił kiedy). Wcześniej przy godzinnym nagraniu okno programu stało do końca analizy. Projekt przyjął zmianę razem z testem.
- [OpenClaw](https://docs.openclaw.ai/releases/2026.10.5) · 2026
  W zgłoszeniu o tym, dlaczego zapytania do Amazon Bedrock nie trafiały w pamięć podręczną promptów, opisałem, które zmiany w zapytaniu ją unieważniają i ile kosztuje każde nietrafienie. Poparłem sortowanie narzędzi po nazwie. Ta poprawka weszła do wydania 2026.10.5, a notatki wydania dziękują mi i dwóm innym osobom.
- [AstrOS](https://tenzanlogic.com/astros/) · 2026
  Silnik w Ruście liczy orbity satelitów na karcie graficznej (WebGPU) i rysuje w przeglądarce do 50 000 obiektów naraz, w tym 16 738 prawdziwych z katalogu CelesTrak (październik 2026).
- [hdfour](https://github.com/NetBr3ak/hdfour) · 2026
  Napisałem w Ruście czytnik plików HDF4 i HDF-EOS2, w których NASA udostępnia część danych satelitarnych, z interfejsami dla Pythona i WebAssembly. Testy obejmują pliki losowe i celowo uszkodzone. Prace trwają.
- [BETON](https://github.com/NetBr3ak/beton) · 2026
  Napisałem wtyczkę do Claude Code. Po edycji uruchamia zainstalowane lintery, kontrolę typów i powiązane testy. W Pythonie śledzi lokalne importy, żeby znaleźć testy związane ze zmianą.

## Wykształcenie
- Od października 2026 studiuję zarządzanie międzynarodowe na Uniwersytecie Ekonomicznym w Krakowie. To niestacjonarne studia magisterskie.
- W lutym 2025 ukończyłem informatykę i ekonometrię na Uniwersytecie Andrzeja Frycza Modrzewskiego w Krakowie. Uzyskałem tytuł inżyniera. Specjalizowałem się w bezpieczeństwie informacji.
- W listopadzie 2024 zdobyłem certyfikat Cisco Ethical Hacker.
- W maju 2024 w konkursie Proggy-Buggy firmy DataArt napisałem najkrótsze poprawne rozwiązanie na poziomie Superheroes.
- Polski to mój język ojczysty. Swój angielski oceniam na poziomie C1.

## Kontakt
Napisz do mnie na LinkedInie lub e-mailem.
[szymonjedryczko1@gmail.com](mailto:szymonjedryczko1@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [GitHub](https://github.com/NetBr3ak)
[szymonjedryczko.vercel.app](https://szymonjedryczko.vercel.app/)
