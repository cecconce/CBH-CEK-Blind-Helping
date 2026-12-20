# Lista materiali

Aggiornata il 20 dicembre 2026. I materiali del progetto sono acquistati dalla scuola.

Stato: ✅ disponibile · 📦 ordinato / in arrivo · 🛒 previsto · 🤔 da valutare

## Già disponibile

| Stato | Componente | Q.tà | Uso | Note |
|---|---|---|---|---|
| ✅ | Arduino UNO Q | 1 | Scheda principale | |
| ✅ | Hub USB-C | 1 | Monitor, tastiera, alimentazione | |
| ✅ | Modulino Distance (VL53L4CD) | 1 | Zona vicina | Portata ~1,2 m, cono 18° |
| ✅ | Modulino Vibro | 1 | Feedback tattile | |
| ✅ | Sensore ToF VL53L1X (modulo rosso «VL53LXX») | 3 | Piano di riserva senza camera: uno 22° in alto, uno dritto, uno 30° in basso | Portata nominale 4 m, cono 27°. Pin da saldare; stesso indirizzo I²C dei Modulino Distance (serve il Modulino Hub o il pin SHUT). Dic. 2026: uno provato sui pin SDA/SCL della UNO Q, riconosciuto, misura giusta a circa 31 cm (distanze maggiori non provate) |
| ✅ | Webcam Logitech C270 | 1 | Riconoscimento oggetti (prototipo versione 3) | Non misura la profondità |
| ✅ | Power bank UGREEN Nexode 20.000 mAh 130 W | 1 | Prove in laboratorio | |
| ✅ | LiDAR ToF TF-Luna | 1 | In uso sul prototipo (app cbh-video): unica fonte della distanza, nel punto del mirino | Collegato alla seriale D0/D1, alimentato a 5 V. |
| ✅ | Auricolare Bluetooth a conduzione ossea Shokz OpenRun | 1 | In uso sul prototipo: ritorno vocale dall'app cbh-video | Abbinato alla UNO Q; audio Bluetooth verificato a dicembre 2026. |
| 📦 | Modulino Movement (IMU) | 1 | Fermo / cammina; correzione dell'angolo del busto per il TF-Luna | |
| 📦 | Arduino UNO Q 4 GB, USB-C Hub 8 in 1, USB Camera, UNO Media Carrier | 1 cad. | Prove del prototipo |  |

## Materiali previsti, anno 1

Un prototipo completo.

| Stato | n. | Componente | Produttore | Codice | Q.tà | Fornitore previsto | Uso |
|---|---|---|---|---|---|---|---|
| 🛒 | 1 | Arduino UNO Q 4 GB RAM / 32 GB eMMC | Arduino | ABX00173 | 1 | Arduino Store | Scheda del prototipo |
| 🛒 | 2 | Camera di profondità con IA OAK-D Lite (fuoco fisso) | Luxonis | OAK-D-Lite-FF | 1 | Mouser / Robot-Italy | Sensore principale: ostacoli entro 2 m. Montata orizzontale sul petto |
| 🛒 | 3 | Modulino Distance (ToF 0–1,2 m) | Arduino | ABX00102 | 4 | Arduino Store | Zona vicina, puntati in alto e in basso |
| 🛒 | 4 | Modulino Hub (multiplexer I²C 8 canali) | Arduino | ABX00100 | 1 | Arduino Store | Più sensori con lo stesso indirizzo I²C |
| 🛒 | 5 | Modulino Movement (IMU 6 assi) | Arduino | ABX00101 | 1 | Arduino Store | Movimento della persona, angolo del busto |
| 🛒 | 6 | Modulino Vibro | Arduino | ABX00130 | 2 | Arduino Store | Vibrazione sinistra / destra |
| 🛒 | 7 | Modulino Buttons | Arduino | ABX00110 | 1 | Arduino Store | Comandi |
| 🛒 | 8 | Modulino Buzzer | Arduino | ABX00108 | 1 | Arduino Store | Avvisi sonori |
| 🛒 | 9 | Arduino USB-C Hub 8 in 1 (PD 65 W, USB-A 3.0, HDMI) | Arduino | TPX00241 | 1 | Arduino Store | Alimenta UNO Q e camera |
| 🛒 | 10 | Power bank 20.000 mAh USB-C PD 87 W | Anker | A1383011 | 1 | RS Components | Alimentazione indossabile |
| 🛒 | 11 | Cavo USB-C/USB-C 24 pin (dati + 3 A), 0,5 m | a scelta | — | 2 | RS Components | |
| 🛒 | 12 | Kit cavi Qwiic assortiti | SparkFun | KIT-15081 | 1 | Mouser | Catena Qwiic dei sensori |
| 🛒 | 13 | LiDAR ToF TF-Luna 0,2–8 m | Benewake | TF-Luna | 1 | Robot-Italy | Gradini in discesa: puntato a terra davanti ai piedi |
| 🛒 | 14 | Cuffie Bluetooth a conduzione ossea | Creative (alt. Shokz OpenMove) | Outlier Free+ | 1 | — | Ritorno vocale tramite il Bluetooth 5.1 della UNO Q |
| 🛒 | 15 | Sensore ToF 4 m VL53L1X (Qwiic) | SparkFun | SEN-14722 | 3 | Mouser | Piano di riserva / conferma (+22°, dritto, −30°) |
| 🛒 | 16 | Cavo Qwiic – jumper femmina 4 pin, flessibile | SparkFun | CAB-17261 | 3 | Mouser | Collegare su Qwiic i 3 VL53L1X già disponibili |
| 🛒 | 17 | Arduino USB Camera | Arduino | TPX00246 | 1 | Arduino Store | Piano B se la OAK-D Lite non funziona sulla UNO Q (supportata in App Lab) |
| 🛒 | 18 | Arduino USB-C Power Supply 45 W | Arduino | TPX00242 | 1 | Arduino Store | Alimentazione in laboratorio |

La prova di compatibilità dell'audio Bluetooth è stata fatta a dicembre 2026 con l'auricolare Shokz OpenRun: la voce arriva all'auricolare da un'app App Lab.

## Da valutare

| Stato | Componente | Q.tà | Uso | Note |
|---|---|---|---|---|
| 🤔 | Sensore ToF VL53L7CX 8×8 | 1 | Zona vicina a griglia, campo visivo largo | Non acquistato |
| 🤔 | Sensore a ultrasuoni puntato dritto | 1 | Solo per le superfici in vetro | Proposto dopo il test simulato del 22/11: nessun sensore attuale vede la vetrata in tempo. Non deciso |

## Giubbino (reparto Moda) — anno 2

| Stato | Componente | Q.tà | Note |
|---|---|---|---|
| 🤔 | Gilet base tipo alta visibilità | da definire | |
| 🤔 | Tasche / supporti per sensori e scheda | da definire | Cartamodello a cura del reparto Moda |
| 🤔 | Supporti stampati in 3D per i sensori | da definire | Devono fissare gli angoli di puntamento dei sensori |

## Non più previsti

- Sensori a ultrasuoni HC-SR04 e ToF VL53L5CX: tolti dal progetto.
- Telecamera di profondità Orbbec Astra: sostituita dalla OAK-D Lite.

## Storico acquisti

| Data | Cosa | Stato |
|---|---|---|
| 2026-10 | Kit UNO Q + hub + Modulino Distance + Vibro | Arrivato |
| 2026-10 | Modulino Movement | Ordinato |
