# Registro delle decisioni

Ogni decisione ha una data e una breve motivazione. Le nuove vanno in fondo.

| Data | Decisione | Motivazione / note |
|---|---|---|
| 2026-09 | Progetto proposto come PTOF 2026/27, con IPSIA (elettronica) e Moda (giubbino) | Collaborazione con UICI |
| 2026-09 | Scheda del progetto: **Arduino UNO Q** (niente Raspberry Pi come scheda) | AI a bordo + microcontrollore in tempo reale; periferiche anche di altre marche |
| 2026-10 | Sensori e vibrazione su catena **Qwiic / Modulino** | Niente saldature, 3,3 V nativi, adatto alla demo |
| 2026-10 | Portata massima di interesse: **2 m** | Il volume da proteggere è 1 × 1,5 × 2 m; sensori a lunga portata (es. TF-Luna) non servono |
| 2026-10 | Divisione dei compiti: MCU = sensori + vibrazione; Linux = webcam, riconoscimento, audio | Tempi deterministici sul microcontrollore |
| 2026-10 | Acquisto del **Modulino Movement** | Adattare gli avvisi a fermo / cammina |
| 2026-10 | Per la demo al collegio si resta sulla versione 3 (Distance + Vibro + webcam) | La versione con Movement sarà una nuova app (test-cbh-4) |
| 2026-11-21 | Avviato questo repository con aggiornamento settimanale | Storico dello sviluppo e degli acquisti |
| 2026-11-21 | Simulazione software di fattibilità (vedi `simulazione/`) | Esito: con la camera di profondità il sistema può funzionare; con i soli ToF + TF-Luna no |
| 2026-11-21 | Camera di profondità **OAK-D Lite** montata **orizzontale** sul petto | A 1,3 m vede fino a 2,02 m di altezza (ostacoli alla testa); inclinata di 15° li perderebbe sotto 1,6–1,75 m |
| 2026-11-21 | **TF-Luna** rientra nel progetto, puntato a terra circa 1,5 m davanti ai piedi, in coppia con il Modulino Movement | Sostituisce la nota di ottobre: non serve per la portata, serve per i gradini in discesa (salto di 15 cm per un gradino da 10 cm); l'IMU corregge l'oscillazione del busto |
| 2026-11-21 | 4 **Modulino Distance** puntati in alto e in basso (circa +50° e −40/−60°), non in avanti | Coprono la zona vicina che la camera non inquadra: dal 52% al 69–74% |
| 2026-11-21 | Ritorno vocale via **Bluetooth** integrato nella UNO Q, senza modulo audio dedicato | La scheda ha già Wi-Fi 5 e Bluetooth 5.1; cuffie a conduzione ossea per lasciare libere le orecchie. Da verificare sul prototipo |
| 2026-11-21 | Cuffie Bluetooth a conduzione ossea di marca (Creative Outlier Free+, alt. Shokz OpenMove) nella lista materiali | Lasciano libere le orecchie; modelli senza marca scartati (nessuna recensione indipendente, venditore terzo) |
| 2026-11-22 | Tutti i sensori I²C collegati su **Qwiic** | Collegamenti senza saldature e uniformi; i 3 VL53L1X già disponibili si collegano con cavi Qwiic–jumper femmina (CAB-17261) dopo aver saldato la strip di pin |
| 2026-11-22 | Lista materiali anno 1 estesa: 3 VL53L1X Qwiic (SEN-14722), 3 cavi CAB-17261, Arduino USB Camera (TPX00246) come piano B, alimentatore USB-C 45 W | Piano di riserva senza camera di profondità (test simulato); la USB Camera è supportata ufficialmente in App Lab |
| 2026-12 (al 20/12) | Sviluppo del prototipo **una cosa alla volta** | Metodo di lavoro registrato negli appunti del prototipo |
| 2026-12 (al 20/12) | La distanza nell'app cbh-video viene **solo dal LiDAR TF-Luna**, nel punto del mirino | Il TF-Luna misura un punto solo: la distanza si assegna all'oggetto riconosciuto sotto il mirino |
| 2026-12 (al 20/12) | La scansione 3D sta **accanto** al video, non sotto | Impaginazione dell'app cbh-video dalla versione 7 (motivazione non registrata) |
| 2026-12 (al 20/12) | La voce esce dall'**auricolare Bluetooth a conduzione ossea** abbinato alla scheda (Shokz OpenRun); dal PC o dal telefono solo con «Voce PC» | La voce arriva all'auricolare da un'app App Lab, senza Internet e con la pagina chiusa. La sintesi vocale di App Lab non funziona sulla UNO Q: si usano frasi registrate sul PC |
| 2026-12 (al 20/12) | Per ora vibrazione spenta; Modulino Distance e Movement non usati nell'app principale | Scelta temporanea: l'app attuale usa solo LiDAR e videocamera |
