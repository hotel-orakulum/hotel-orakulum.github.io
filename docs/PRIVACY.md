# Hotel Orákulum | Súkromie

Postup orakulum-v1 a voľba jazyka zostávajú v prehliadači. Pri zmene schémy over migráciu aj reset. Rešpektuj voľbu hráča pri lokálnom uložení audia. Neposielaj odpovede do telemetrie.

Kópia zadania zo sekcie Obhajoba môže obsahovať vlastnú odpoveď hráča. Zachovaj možnosť skontrolovať obsah pred jeho odovzdaním inej službe. V testoch používaj len fiktívne dáta.

Pri výslovnej aktualizácii si hra na čas opätovného načítania odloží stav obrazovky do aktuálneho záznamu histórie danej karty prehliadača. Môže obsahovať aj text vo vyhľadávaní, rozpracovanú odpoveď alebo meno na certifikáte. Po načítaní ho odstráni z history.state ešte pred pokusom o obnovenie aktivity. Pri nekompatibilnom stave alebo po viac ako dvoch minútach pokračuje z domovskej obrazovky. Stav obrazovky nepatrí do adresy URL, do orakulum-v1 ani do exportu. Obnova aktivity predpokladá, že obe verzie tento prenos podporujú.
