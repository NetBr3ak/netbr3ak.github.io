Przejdź do treści
# Szymon Jędryczko
Enterprise IT System Analyst
Tworzę aplikacje AI dla pracowników i klientów.
Łączę modele językowe z systemami firmowymi. Buduję wyszukiwanie w dokumentach i asystentów, których propozycje zatwierdza człowiek. Część modeli uruchamiam lokalnie.
- [LinkedIn](https://www.linkedin.com/in/szymon-jedryczko)
- [E-mail](mailto:szymonjedryczko1@gmail.com)
- [GitHub](https://github.com/NetBr3ak)
## Co buduję
### Wyszukiwanie w dokumentach
Łączę wyszukiwanie po znaczeniu z dopasowaniem słów. Model dostaje tylko fragmenty, które przeszły ponowną ocenę trafności.
### Asystenci z zatwierdzeniem
Model proponuje, aplikacja sprawdza reguły, a człowiek zatwierdza. Bez tej zgody nic nie trafia do systemu.
### Modele lokalne i integracje
Uruchamiam modele na lokalnym sprzęcie i łączę je z systemami firmowymi. Usługi integracyjne piszę w Pythonie i Ruście.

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
Po godzinach rozwijam własne oprogramowanie i współtworzę projekty open source.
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
- [hdfour](https://github.com/NetBr3ak/hdfour) · 2026
  Napisałem w Ruście czytnik plików HDF4 i HDF-EOS2 z interfejsami dla Pythona i WebAssembly. W testach porównuję odczyt z wynikami biblioteki referencyjnej HDF4 w C. Prace trwają.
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
