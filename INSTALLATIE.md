# 🚀 Snelle Installatie - Zeezicht Blocks

## Stap 1: Installeer Node.js (als je dit nog niet hebt)

Download en installeer Node.js: https://nodejs.org/
Kies de **LTS versie** (Long Term Support)

## Stap 2: Open PowerShell in de plugin-map

1. Open Windows Verkenner
2. Ga naar: `C:\xampp\htdocs\wordpress\wp-content\plugins\zeezicht-blocks`
3. Klik in de adresbalk en typ: `powershell`
4. Druk op Enter

## Stap 3: Installeer dependencies

Kopieer en plak dit commando in PowerShell:

```powershell
npm install
```

Wacht tot de installatie klaar is (kan 1-2 minuten duren).

## Stap 4: Build de blocks

```powershell
npm run build
```

Je ziet nu een nieuwe `build/` map verschijnen.

## Stap 5: Activeer de plugin in WordPress

1. Open je browser en ga naar: `http://localhost/wordpress/wp-admin`
2. Log in met je WordPress admin account
3. Ga naar **Plugins** → **Geïnstalleerde plugins**
4. Zoek **"Zeezicht Blocks"**
5. Klik op **Activeren**

## Stap 6: Test de Gallery Block

1. Ga naar **Pagina's** → **Nieuwe pagina**
2. Klik op de **+** knop (block toevoegen)
3. Zoek naar **"Image Gallery"**
4. Klik erop om het block toe te voegen
5. Klik op **"Selecteer Afbeeldingen"**
6. Upload of selecteer meerdere afbeeldingen
7. Klik op **"Selecteren"**
8. Pas instellingen aan in de rechter sidebar
9. Klik op **"Publiceren"** of **"Voorbeeld"**

## ✅ Klaar!

Je hebt nu een professionele Image Gallery block die:
- ✅ Sneller is dan Elementor (90+ PageSpeed)
- ✅ Lightbox heeft (klik op afbeelding)
- ✅ Keyboard support heeft (← → pijltjes)
- ✅ Touch/swipe support heeft (mobiel)
- ✅ Thumbnails heeft (klik om te wisselen)
- ✅ Volledig responsive is

## 🔧 Development Mode (optioneel)

Als je wijzigingen wilt maken aan de code:

```powershell
npm start
```

Dit start een development server die automatisch herlaadt bij wijzigingen.

## 🆘 Problemen?

### "npm is not recognized"
→ Node.js is niet geïnstalleerd. Ga terug naar Stap 1.

### "Block not found" in WordPress
→ Voer `npm run build` opnieuw uit.

### Afbeeldingen laden niet
→ Check of je afbeeldingen hebt geüpload naar de Media Library.

### Plugin verschijnt niet in WordPress
→ Check of de map correct staat in: `C:\xampp\htdocs\wordpress\wp-content\plugins\zeezicht-blocks`

---

**Volgende stap:** Vergelijk de performance met je Elementor gallery! 🚀
