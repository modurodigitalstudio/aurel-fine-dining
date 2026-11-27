# AUREL — Fine Dining

AUREL je fiktivni restoran i dvojezični portfolio projekat studija MODURO Digital Studio. Sajt radi kao običan HTML, CSS i JavaScript, bez instaliranja paketa, kompajliranja i serverske aplikacije.

## Lokalni pregled

Raspakujte ZIP i otvorite `index.html` u savremenom pregledaču. U paketu su i `style.css`, `script.js` i direktorijum `assets/`. Ostavite taj raspored datoteka kako bi slike, stilovi i interakcije radili i na adresi koja sadrži naziv repozitorijuma.

## Objava preko GitHub Pages

1. Na GitHub-u napravite javni repozitorijum, na primer `aurel-fine-dining`. Opcija **Add a README file** pri kreiranju daje vam početnu granu `main`.
2. U repozitorijumu izaberite **Add file → Upload files**. Otpremite **raspakovani sadržaj** ZIP-a. `index.html` treba da bude vidljiv odmah po otvaranju repozitorijuma, zajedno sa `style.css`, `script.js`, `README.md` i direktorijumom `assets/`. Prevucite ceo direktorijum `assets/` da mu sačuvate strukturu. Potvrdite preko **Commit changes**.
3. Otvorite **Settings → Pages**. Pod **Build and deployment** izaberite **Deploy from a branch**, granu **main** i direktorijum **/(root)**, pa pritisnite **Save**.
4. Po završetku objave kliknite **Visit site** na stranici **Settings → Pages**. Ako koristite pomenuti naziv repozitorijuma, adresa će obično biti oblika `https://KORISNICKO-IME.github.io/aurel-fine-dining/`.
5. Otvorite taj link na telefonu i probajte meni, galeriju i demo rezervaciju. Kopirajte adresu sajta iz pregledača za poruke restoranima.

[Zvanično GitHub uputstvo za podešavanje izvora objave](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Sadržaj i ograničenja

- Rezervacija proverava budući datum i vreme po lokalnom satu pregledača, dane od utorka do subote, termine od 18:00 do 22:00 i grupu od 1 do 6 gostiju. Provera radi u pregledaču. Nema slanja, čuvanja podataka, provere dostupnosti stola ni stvarne rezervacije.
- Kontakt na domenu `.example` služi isključivo za prikaz. Restoran, šef, cene i događaji pripadaju fiktivnom konceptu. Sajt nema analitiku ni spoljne resurse.
- Fotografije su generisane pomoću OpenAI alata za ovaj projekat. Kredit je naveden u podnožju. Monogram je izrađen za AUREL. Sajt koristi sistemske fontove.
- Početni jezik je srpski. Dugme EN/SR menja sadržaj u istoj stranici i ažurira jezik dokumenta. Engleska verzija nema posebnu adresu za indeksiranje.
- Za deljenje sa slikom nakon objave možete da dodate `og:image` u `index.html`, sa punim URL-om do `assets/hero.jpg`. Tek kada znate konačnu adresu, možete dodati i `og:url` i kanonski URL.
- Za interaktivne funkcije potreban je JavaScript. Izgled sistemskih kontrola, poput izbora datuma, zavisi od pregledača i uređaja.
- Pozadinske animacije možete pauzirati dugmetom u donjem desnom uglu uvodne sekcije. Sajt automatski isključuje kretanje kada je u sistemu uključeno smanjeno kretanje.
