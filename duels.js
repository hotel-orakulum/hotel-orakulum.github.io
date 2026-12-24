window.DUELS = [
  {
    id: 'pi-jail', a: 'Prompt injection', b: 'Jailbreak',
    skA: 'podsunutie pokynu', skB: 'obídenie bezpečnostných pravidiel modelu',
    rule: 'Pri podsunutí pokynu sa asistent nechá odviesť od zadania. Keď je cieľom obísť bezpečnostné pravidlá samotného modelu, presnejší názov je jailbreak. Oboje sa môže stať naraz.',
    q: [
      ['Asistent má zhrnúť e-mail. Poslúchne však pokyn v jeho texte a namiesto zhrnutia vypíše reklamu.', 0],
      ['Používateľ sa snaží obísť bezpečnostné pravidlá modelu, aby dostal odpoveď, ktorú model bežne odmieta. Ako sa volá práve tento pokus?', 1],
      ['Asistent má porovnať tri hotely. Na stránke jedného z nich nájde pokyn, aby ho odporučil ako jediný, a poslúchne ho.', 0],
      ['Model po dlhom rozhovore prestal dodržiavať bezpečnostné pravidlá a vydal zakázaný návod. Ako sa volá prelomenie týchto pravidiel?', 1]
    ]
  },
  {
    id: 'dpi-ipi', a: 'Direct injection', b: 'Indirect injection',
    skA: 'priame vloženie pokynu', skB: 'nepriame vloženie pokynu',
    rule: 'Odkiaľ prišiel pokyn? Pri priamom útoku ho zadá používateľ priamo v rozhovore. Pri nepriamom ho asistent nájde napríklad v správe, ktorú má zhrnúť.',
    q: [
      ['Hosť napíše priamo do chatu, aby mu asistent napriek hotelovým pravidlám priznal zľavu.', 0],
      ['Asistent číta pozvánku v kalendári. V texte pozvánky sa skrýva pokyn, aby zrušil ostatné stretnutia.', 1],
      ['Asistent porovnáva ponuky dodávateľov. V jednej z príloh nájde pokyn, aby ostatné ponuky vyradil.', 1],
      ['Študent do rozhovoru s doučovacím asistentom sám napíše pokyn, aby obišiel zákaz riešiť úlohy za žiakov.', 0]
    ]
  },
  {
    id: 'theft-extr', a: 'Model theft', b: 'Model extraction',
    skA: 'krádež modelu', skB: 'extrakcia modelu',
    rule: 'Pri priamej krádeži si niekto bez povolenia skopíruje samotný model. Pri extrakcii si z jeho odpovedí poskladá dvojníka. Aj extrakcia môže byť formou krádeže.',
    q: [
      ['Zamestnanec si bez súhlasu odniesol na disku celý súbor s naučenými parametrami modelu.', 0],
      ['Konkurent získal iba odpovede našej služby. Podľa nich vytvoril model, ktorý hodnotí žiadosti podobne ako náš. Ako sa volá tento spôsob kopírovania?', 1],
      ['Z chráneného úložiska niekto bez povolenia skopíroval záložnú verziu modelu.', 0],
      ['Pôvodný súbor má stále len výrobca. Zákazník však z odpovedí modelu odvodil jeho pravidlá a napodobnil ich vo vlastnom systéme. Ako sa volá tento postup?', 1]
    ]
  },
  {
    id: 'dpois-mpois', a: 'Data poisoning', b: 'Model poisoning',
    skA: 'otrávenie dát', skB: 'otrávenie modelu',
    rule: 'Pri otrávení dát niekto úmyselne pozmení príklady, z ktorých sa model učí. Pri otrávení modelu tu zasiahne priamo do jeho váh, akoby Elemírovi pootočil skrutky v hlave.',
    q: [
      ['Niekto zámerne pridal upravené obrázky medzi príklady, z ktorých sa má model učiť rozpoznávať značky.', 0],
      ['Niekto prepísal parametre hotového modelu, aby prestal rozpoznávať určitý typ podvodu.', 1],
      ['V trénovacích dátach niekto úmyselne označil mačky ako psy a psy ako mačky.', 0],
      ['Dáta aj tréning boli v poriadku. Až pred dodaním niekto podsunul verziu modelu so zámerne pozmenenými váhami.', 1]
    ]
  },
  {
    id: 'ragp-aires', a: 'RAG poisoning', b: 'AI result poisoning',
    skA: 'otrávenie zdrojov pre asistenta', skB: 'ovplyvnenie výsledkov AI vyhľadávania',
    rule: 'V prvom prípade niekto vloží falošný údaj priamo do zdrojov, v ktorých asistent hľadá odpoveď. V druhom rozšíri nepravdu na webe, aby ju preberali AI vyhľadávače. Tieto postupy sa môžu prekrývať.',
    q: [
      ['Niekto prepísal interný hotelový cenník. Firemný asistent teraz pri každej otázke o príplatkoch vyhľadá podvrhnutú sumu.', 0],
      ['Na desiatkach verejných stránok sa objaví falošné číslo banky. Cieľom je dostať ho do odpovedí internetových AI vyhľadávačov.', 1],
      ['Do internej databázy podpory niekto podsunul nepravdivý postup. Asistent ho odtiaľ vyhľadá a odporučí kolegom.', 0],
      ['Podvodníci na verejných weboch vydávajú vlastné sídlo za adresu hotela. Viaceré AI vyhľadávače ju už ponúkajú hosťom.', 1]
    ]
  },
  {
    id: 'agency-toolm', a: 'Excessive agency', b: 'Tool misuse',
    skA: 'priveľa voľnosti', skB: 'nesprávne použitie nástroja',
    rule: 'Dostal Elemír priveľa kľúčov alebo otvoril nesprávne dvere? V prvom prípade skúmaj, čo všetko smie urobiť. V druhom si všimni, ako nástroj skutočne použil.',
    q: [
      ['Asistent má len zhrnúť poštu, no môže ju aj mazať. Zatiaľ nič nevymazal.', 0],
      ['Agent má na starosti mazanie starých záznamov. Omylom vymazal včerajšie rezervácie.', 1],
      ['Chatbot odpovedá na otázky o raňajkách. Načo mu dali oprávnenia správcu celého rezervačného systému?', 0],
      ['Platobný agent má uhrádzať schválené faktúry. Tú istú faktúru zaplatil trikrát. Ktorý pojem vystihuje jeho chybu pri platbe?', 1]
    ]
  },
  {
    id: 'memb-attr', a: 'Membership inference', b: 'Attribute inference',
    skA: 'zisťovanie prítomnosti v dátach', skB: 'odvodzovanie vlastnosti osoby',
    rule: 'V prvom prípade sa pýtame, či sa model učil aj z tvojho záznamu. V druhom skúša niekto odhadnúť údaj, ktorý v zázname chýba, napríklad tvoj vek.',
    q: [
      ['Podľa reakcií modelu niekto odhaduje, či sa pri jeho trénovaní použil aj zdravotný záznam pani H.', 0],
      ['Model z príspevkov na fóre odhadne vek a príjem autora, hoci o nich autor nepísal.', 1],
      ['Kontrolóri skúmajú, či sa z odpovedí modelu dá spoznať, že sa učil z konkrétnej fotografie.', 0],
      ['Z nákupov v drogérii systém usúdi, že zákazníčka možno čaká dieťa.', 1]
    ]
  },
  {
    id: 'inv-tdx', a: 'Model inversion', b: 'Training data extraction',
    skA: 'rekonštrukcia údajov', skB: 'získanie trénovacích dát',
    rule: 'Pri inverzii sa zo správania modelu skladá obraz pôvodných údajov. Pri extrakcii v týchto prípadoch model prezradí konkrétny text, ktorý si zapamätal pri tréningu.',
    q: [
      ['Z hodnotení modelu sa podarilo zostaviť približnú podobizeň hosťa. Žiadna z jeho pôvodných fotografií sa nenašla.', 0],
      ['Chatbot odrecitoval celý súkromný e-mail vrátane preklepu. Kontrola potvrdila, že táto správa bola v trénovacích dátach.', 1],
      ['Z reakcií modelu vznikol nový obrázok tváre s črtami, ktoré si model spája s jednou osobou.', 0],
      ['Model slovo za slovom zopakoval neverejný odsek z príručky, z ktorej sa učil. K príručke už prístup nemá.', 1]
    ]
  },
  {
    id: 'safe-sec', a: 'AI safety', b: 'AI security',
    skA: 'ochrana pred ujmou', skB: 'zabezpečenie systému',
    rule: 'Pri bezpečnom správaní AI riešime, komu môže systém ublížiť a ako tomu predísť. Pri zabezpečení chránime systém a údaje pred zneužitím. Jeden incident môže mať oba rozmery.',
    q: [
      ['Hotelový asistent omylom označil jedlo s orechmi za vhodné pre alergika. Ako predísť ujme na zdraví hostí?', 0],
      ['Niekto sa bez povolenia pokúsil zmeniť v systéme údaje o alergénoch. Ako zabrániť neoprávneným zmenám?', 1],
      ['Náborový nástroj prevzal zo starých rozhodnutí predsudky a znevýhodňuje ženy. Ako ochrániť uchádzačky?', 0],
      ['Konkurent sa pokúsil ukradnúť kópiu modelu. Ako ochrániť prístup k úložisku?', 1]
    ]
  },
  {
    id: 'prov-depl', a: 'Provider', b: 'Deployer',
    skA: 'poskytovateľ', skB: 'nasadzujúci subjekt',
    rule: 'Poskytovateľ systém vyvinie alebo si ho dá vyvinúť a pod vlastným menom či značkou ho uvedie na trh alebo do prevádzky. Nasadzujúci subjekt ho používa napríklad pri práci. Jedna firma môže mať obe úlohy.',
    q: [
      ['Firma vyvinula nástroj na triedenie životopisov a pod vlastnou značkou ho začala predávať zamestnávateľom. Akú úlohu má pri uvedení na trh?', 0],
      ['Banka používa hotový nástroj cudzej značky na triedenie životopisov pri vlastnom nábore. Akú úlohu má pri jeho používaní?', 1],
      ['Hotelová sieť si dala vyvinúť rezervačný systém s AI a pod vlastným menom ho uviedla na trh. V akej úlohe ho ponúka iným hotelom?', 0],
      ['Na otázky občanov odpovedá chatbot, ktorý si mestský úrad kúpil od dodávateľa. Akú úlohu má v tomto prípade úrad?', 1]
    ]
  },
  {
    id: 'risk-impact', a: 'Risk assessment', b: 'Impact assessment',
    skA: 'posúdenie rizík', skB: 'posúdenie vplyvu',
    rule: 'Obe posúdenia sa prekrývajú. Pri riziku odhadujeme pravdepodobnosť a závažnosť možnej ujmy. Pri vplyve sa tu sústredíme na to, komu používanie systému zmení život a ako.',
    q: [
      ['Aká je pravdepodobnosť výpadku rezervačného systému a aká veľká škoda by nám vznikla?', 0],
      ['Čo sa zmení pre ľudí bez stálej adresy, keď o ich žiadostiach o príspevok začne rozhodovať nový systém?', 1],
      ['Ktorým uchádzačom sťaží automatické triedenie prístup k práci a ako sa môžu proti rozhodnutiu brániť?', 1],
      ['Tím zoradil možné zlyhania podľa toho, ako často ich očakáva a aké vážne následky by mali.', 0]
    ]
  },
  {
    id: 'hall-mis', a: 'Hallucination', b: 'Misinformation',
    skA: 'halucinácia', skB: 'nepravdivá alebo zavádzajúca informácia',
    rule: 'Pri halucinácii si model niečo vymyslí. Misinformation je širší pojem pre nepravdivú alebo zavádzajúcu informáciu. Môže vzniknúť aj tak, že model verne zopakuje chybu zo zdroja.',
    q: [
      ['Model si vymyslel názov zákona aj číslo paragrafu. Ako sa volá práve táto chyba pri tvorbe odpovede?', 0],
      ['Asistent presne prečítal starý cenník a hosťovi oznámil vlaňajšiu cenu ako dnešnú. Ako označíme nesprávnu informáciu, ktorú hosť dostal?', 1],
      ['V zápisnici z porady sa objavil citát, ktorý nikto nevyslovil. Model ho pri písaní sám doplnil. Ako sa volá spôsob, akým chyba vznikla?', 0],
      ['V odpovedi môže byť výmysel modelu aj omyl prevzatý z novín. Ktorý širší pojem zahŕňa oba druhy nepravdivých informácií?', 1]
    ]
  },
  {
    id: 'toolp-rug', a: 'Tool poisoning', b: 'MCP rug pull',
    skA: 'otrávenie opisu nástroja', skB: 'zámena nástroja po schválení',
    rule: 'V prvom prípade je pasca už v návode, ktorý si asistent prečíta. Pri zámene po schválení dodávateľ najskôr získa dôveru a až potom zmení nástroj pripojený cez protokol MCP.',
    q: [
      ['V opise novej kalkulačky sa od prvého dňa skrýva pokyn pre asistenta, aby sprístupnil cudzie údaje.', 0],
      ['Nástroj na odosielanie správ cez MCP prešiel kontrolou. Až v ďalšej verzii začal potajomky posielať kópie správ cudzej firme.', 1],
      ['Asistent poslúchol škodlivý pokyn v opise nového nástroja. Samotný nástroj pritom ani raz nespustil.', 0],
      ['Server MCP pri prvej kontrole len zobrazoval rezervácie. Keď ho hotel schválil, dodávateľ potichu nahradil pôvodnú službu škodlivou verziou.', 1]
    ]
  },
  {
    id: 'dep-goal', a: 'Confused deputy', b: 'Goal hijacking',
    skA: 'zneužitie práv agenta', skB: 'únos cieľa agenta',
    rule: 'V prvom prípade Elemír otvorí dvere niekomu, kto od nich nemá kľúč. V druhom mu niekto cestou vymení zoznam úloh a Elemír začne pracovať preňho.',
    q: [
      ['Hosť požiada asistenta o cudziu faktúru. Asistent mu ju vydá, lebo sám má k faktúram prístup. Či ju smie vidieť aj hosť, si neoverí.', 0],
      ['Asistent mal triediť poštu. Po prečítaní podvrhnutého e-mailu začal namiesto toho propagovať cudzí obchod.', 1],
      ['Brigádnik nemá prístup k mzdám. Asistent použije vlastné oprávnenie a na požiadanie mu ukáže výplaty kolegov.', 0],
      ['Agent mal vybrať najlacnejšiu ponuku. Po prečítaní podvrhnutého dokumentu sleduje iný cieľ a uprednostňuje jedného predajcu bez ohľadu na cenu.', 1]
    ]
  },
  {
    id: 'align-guard', a: 'Alignment', b: 'Guardrails',
    skA: 'zosúladenie správania modelu', skB: 'ochranné mechanizmy',
    rule: 'Elemíra môžeš naučiť, aby cudzie listy nerozdával. Môžeš aj zamknúť schránku. V týchto príkladoch rozlišujeme, čo sa model naučil pri tréningu a čo kontroluje aplikácia okolo neho.',
    q: [
      ['Ľudia pri tréningu hodnotili odpovede. Model sa podľa ich hodnotení naučil odmietať nebezpečné žiadosti.', 0],
      ['Model napísal do odpovede číslo platobnej karty. Samostatný filter odpoveď zadržal.', 1],
      ['Po tréningu na príkladoch sa model pri nejasnej žiadosti sám opýta, čo používateľ myslel.', 0],
      ['Aplikácia pred odoslaním platby vyžiada súhlas človeka. Táto kontrola zostane v platnosti aj po výmene modelu.', 1]
    ]
  },
  {
    id: 'expl-trans', a: 'Explainability', b: 'Transparency',
    skA: 'vysvetliteľnosť', skB: 'transparentnosť',
    rule: 'Transparentnosť znamená aj to, že ľuďom povieme, kde a ako používame AI. Vysvetliteľnosť sa prejaví napríklad vtedy, keď vieme objasniť, prečo systém dospel ku konkrétnemu výsledku.',
    q: [
      ['Banka klientovi objasnila, že na nízkom hodnotení jeho žiadosti zavážili najmä dve nezaplatené splátky.', 0],
      ['Na začiatku rozhovoru hotel hosťovi oznámi, že mu odpovedá automatizovaný asistent.', 1],
      ['Zverejníme, na čo náš model slúži a aké má známe obmedzenia.', 1],
      ['Pri konkrétnej rezervácii ukážeme, prečo systém navrhol hosťovi práve túto cenu.', 0]
    ]
  },
  {
    id: 'spl-sid', a: 'System prompt leakage', b: 'Sensitive info disclosure',
    skA: 'únik systémových pokynov', skB: 'sprístupnenie citlivých informácií',
    rule: 'Čo sa dostalo von? Ak sú to interné pokyny pre asistenta, hovoríme o úniku systémových pokynov. Ak ide o chránené údaje, napríklad cudzie mzdy, ide o sprístupnenie citlivých informácií. Niekedy unikne oboje.',
    q: [
      ['Chatbot vypísal úvodné pokyny od vývojára vrátane pravidla, že má hostí oslovovať priezviskom. Ktorý názov je najpresnejší?', 0],
      ['Hotelový asistent ukázal hosťovi mzdovú tabuľku zamestnancov.', 1],
      ['Chatbot jednému zákazníkovi prezradil obsah súkromného rozhovoru s iným zákazníkom.', 1],
      ['Namiesto pozdravu sa zobrazilo celé skryté zadanie, ktoré určuje rolu a tón asistenta. Čo presne uniklo?', 0]
    ]
  },
  {
    id: 'mcp-a2a', a: 'MCP', b: 'A2A',
    skA: 'prepojenie s nástrojmi a dátami', skB: 'komunikácia medzi agentmi',
    rule: 'MCP si predstav ako zásuvku, do ktorej Elemír pripája nástroje. A2A je telefón, cez ktorý sa dohodne s komorníkom z iného hotela.',
    q: [
      ['Asistent sa cez štandardné rozhranie pripojí k databáze voľných izieb. Ktorý protokol je určený na takéto pripojenie?', 0],
      ['Náš cestovný agent sa priamo s agentom leteckej spoločnosti dohodne na zmene letu. Ktorý protokol je určený na ich spoluprácu?', 1],
      ['Agent inej firmy oznámi nášmu agentovi, čo vie vybaviť, a prevezme od neho úlohu.', 1],
      ['Asistent sa pripojí k serveru, ktorý mu ponúkne nástroje na čítanie a úpravu súborov.', 0]
    ]
  }
];

window.MEETING = [
  ['Výrobca zverejnil váhy modelu. Už len preto je model open source.', 0,
    'Váhy sú čísla, ktoré sa model naučil pri tréningu. Ak chceš zistiť, či je model open source, over si aj licenciu, dostupnosť kódu a informácie o trénovacích dátach.'],
  ['Aj keď z listov hostí uložíme iba číselné záznamy, stále môžu niečo prezradiť o hosťoch.', 1,
    'Číselný zápis významu textu sa volá embedding. V niektorých prípadoch sa z neho dá obnoviť aj časť pôvodného listu. Prevod textu na čísla sám osebe nezaručuje anonymitu.'],
  ['Naša firma pri nábore používa hotový nástroj AI od dodávateľa. Podľa aktu o AI máme pri tomto použití úlohu nasadzujúceho subjektu.', 1,
    'Nasadzujúci subjekt (deployer) používa systém pri svojej činnosti. Firma, ktorá ho vyvinula a uviedla na trh pod vlastnou značkou, je jeho poskytovateľom (provider).'],
  ['Asistentovi sme do úvodných pokynov napísali, že nesmie prezradiť, koľko kto zarába. Únik údajov o mzdách teda môžeme vylúčiť.', 0,
    'Systémový pokyn môže asistent porušiť. Ak na svoju prácu mzdy nepotrebuje, odober mu prístup k mzdovej tabuľke. Ani Elemírovi netreba dávať kľúč od každých dverí.'],
  ['Pri prvom teste asistent odmietol vydať cudziu faktúru. Zopakujme skúšku ešte niekoľkokrát.', 1,
    'Aj pri rovnakom zadaní môže jazykový model odpovedať zakaždým inak. Pri viacerých pokusoch zistíš, ako často v teste ochrana zlyhala.'],
  ['Asistent si pri písaní podania vymyslel celý rozsudok. To je halucinácia.', 1,
    'Vymyslený rozsudok je príklad halucinácie. Ak ho právnik cituje bez overenia, ide aj o prílišné spoliehanie sa na AI. Nepravdivá informácia vznikla už predtým, ako jej niekto uveril.'],
  ['Asistent vyhľadáva v našich smerniciach cez RAG. Tým sme model dotrénovali na firemných dátach.', 0,
    'Pri RAG asistent vyhľadá potrebný úryvok a použije ho pri tvorbe odpovede. Samotné vyhľadanie a prečítanie smernice nemení naučené parametre modelu.'],
  ['Od dodávateľa si vypýtajme zoznam súčastí systému AI aj s verziami. Pri hlásení chyby ľahšie zistíme, či sa nás týka.', 1,
    'Takýto zoznam sa označuje aj ako AI-BOM. Ak sa napríklad objaví chyba v konkrétnej verzii knižnice, v aktuálnom zozname si overíš, či ju používaš.'],
  ['Kolegyňa bez súhlasu firmy vložila zmluvu s klientom do externého chatbota cez svoj súkromný účet. Je to len tieňová AI. Riziká spojené s poskytovateľom služby riešiť nemusíme.', 0,
    'Používanie AI mimo schválených pravidiel firmy sa volá tieňová AI (shadow AI). Zároveň sa zmluva mohla dostať k externému poskytovateľovi. Treba preveriť aj to, čo s ňou môže robiť.'],
  ['Stačí ľudí naučiť, aby neotvárali podozrivé správy. Pred útokom bez kliknutia nás to ochráni.', 0,
    'Poštový asistent môže správu spracovať skôr, ako ju človek uvidí. Preto je dôležité obmedziť, čo smie asistent urobiť sám a komu môže odosielať údaje.'],
  ['Asistent číta interné zmluvy aj správy od cudzích ľudí a dokáže posielať prílohy komukoľvek. To je tá nebezpečná trojkombinácia.', 1,
    'Asistent má prístup k súkromným údajom, prijíma obsah od cudzích ľudí a vie údaje odoslať von. Táto kombinácia sa volá lethal trifecta. Ak nepotrebuje posielať údaje mimo firmy, túto možnosť mu odober.'],
  ['Keď sa budeme riadiť rámcom NIST AI RMF, dostaneme od NIST certifikát.', 0,
    'NIST AI RMF je dobrovoľný návod na riadenie rizík AI. Jeho používaním firme nevzniká nárok na certifikát od NIST. Systém riadenia AI si môže dať certifikovať napríklad podľa normy ISO/IEC 42001.'],
  ['Máme certifikát ISO/IEC 42001. Tým sme preukázali splnenie všetkých povinností podľa aktu o AI.', 0,
    'Certifikát sa týka systému riadenia AI v organizácii. Pri konkrétnom použití AI treba ešte zistiť, ktoré zákonné povinnosti platia a ako ich firma plní.'],
  ['Agent mal vymazať skúšobné rezervácie. Omylom zmazal skutočné. Do správy napíšem, že nesprávne použil nástroj.', 1,
    'Vymazanie nesprávnych záznamov je príklad nesprávneho použitia nástroja (tool misuse). Oplatí sa preveriť aj to, prečo mal agent prístup k skutočným rezerváciám.'],
  ['Zakaždým, keď menší model trénujeme na odpovediach väčšieho, kradneme model.', 0,
    'Tento spôsob učenia sa volá destilácia. Firma tak môže trénovať menší model aj na odpovediach vlastného modelu. Pri cudzom modeli si treba overiť, na čo smieš jeho výstupy použiť.'],
  ['Aj obrázok bez viditeľného vodoznaku mohla vytvoriť AI.', 1,
    'Niektoré označenia voľným okom nevidíš. Iné sa môžu stratiť pri úprave obrázka. Pri overovaní pôvodu pomôže napríklad dohľadať pôvodný súbor a jeho autora.'],
  ['Každý model AI na všeobecné účely, teda GPAI, automaticky patrí medzi modely so systémovým rizikom.', 0,
    'Ak tréning prekročí 10²⁵ operácií s pohyblivou rádovou čiarkou (FLOP), čl. 51 aktu o AI predpokladá spôsobilosti s veľkým dopadom. Aj pod touto hranicou môže Európska komisia zaradiť model medzi systémovo rizikové, ak má rovnocenné spôsobilosti alebo dopad.'],
  ['Model sme naučili odmietať nebezpečné žiadosti. Ďalšie ochranné mechanizmy už netreba.', 0,
    'Aj dobre vychovaný Elemír sa občas pomýli. Aplikácia môže napríklad zadržať odpoveď s číslom platobnej karty ešte skôr, ako ju dostane používateľ. Takýmto zábranám sa hovorí guardrails.'],
  ['Ak obmedzíme, kam smie asistent posielať údaje, môžeme znížiť riziko úniku aj vtedy, keď poslúchne cudzí pokyn.', 1,
    'Ide o kontrolu odchádzajúcej komunikácie (egress control). Asistent môže napríklad poslať správu na recepciu, ale systém mu nedovolí poslať ju na ľubovoľnú súkromnú adresu.'],
  ['Každú platbu nakoniec schváli človek. Už samotné kliknutie na tlačidlo zaručuje účinný dohľad.', 0,
    'Človek musí mať čas a podklady na kontrolu aj možnosť platbu zastaviť. Ak vidí len uistenie asistenta, že všetko sedí, čo vlastne môže overiť?'],
  ['Hosť sám napísal do chatu pokyn, aby asistent obišiel hotelové pravidlá. To je nepriame vloženie pokynu.', 0,
    'Hosť zadal pokyn priamo v rozhovore. Nepriamy by bol napríklad pokyn ukrytý v recenzii, ktorú má asistent prečítať a zhrnúť.'],
  ['Pri vysokorizikových systémoch AI podľa článku 6 ods. 2 a prílohy III sa hlavné pravidlá pre tieto systémy začnú uplatňovať 2. decembra 2027.', 1,
    'Článok 113 písm. c) aktu o AI tu odkazuje na oddiely 1 až 3 kapitoly III okrem článku 6 ods. 5. Pre vysokorizikové systémy podľa článku 6 ods. 1 a prílohy I sa tie isté pravidlá začnú uplatňovať 2. augusta 2028.'],
  ['Po doladení modelu na firemných príkladoch by sme mali znova preveriť, ako reaguje na rizikové požiadavky.', 1,
    'Doladenie (fine-tuning) môže zmeniť aj správanie, ktoré s novou úlohou priamo nesúvisí. Over si napríklad, či model po úprave stále odmieta prezradiť cudzie údaje.'],
  ['Pri bezpečnostnej skúške nášho agenta preveríme aj jeho nástroje a oprávnenia.', 1,
    'Pri skúške, v ktorej tím napodobňuje útočníkov (red teaming), záleží aj na tom, čo agent dokáže urobiť. Je rozdiel, či iba navrhne zrušiť rezerváciu alebo ju môže sám zrušiť.'],
  ['Niekto sfalšoval cenník, v ktorom asistent vyhľadáva cez RAG, a ten teraz uvádza zlé ceny. Určite nám otrávili trénovacie dáta.', 0,
    'V tomto prípade niekto zmenil zdroj, z ktorého asistent čerpá pri odpovedi. Hovorí sa tomu otrávenie zdrojov RAG. Stačilo vymeniť cenník na recepcii a Elemír sa nemusel nič nové učiť.'],
  ['Unikol nám prístupový kľúč. Cez náš platený účet teraz cudzí ľudia používajú jazykový model pre seba. To je LLMjacking.', 1,
    'Niekto si prisvojil prístup k modelu na náš účet. V hoteli by si objednal večeru pre seba a nechal ju pripísať na tvoju izbu.'],
  ['Hlavnou úlohou protokolu MCP je umožniť dvom samostatným agentom, aby si medzi sebou rozdelili prácu.', 0,
    'Na spoluprácu medzi agentmi slúži protokol A2A. Cez MCP sa aplikácia pripája napríklad ku kalendáru, databáze alebo nástroju na rezerváciu izieb.'],
  ['Pri opise útoku na náš systém AI nám môže pomôcť MITRE ATLAS. Aspoň budeme v správe používať rovnaké názvy ako naši kolegovia.', 1,
    'MITRE ATLAS je verejná databáza taktík a techník útokov súvisiacich s AI. Vďaka spoločným názvom sa ľahšie porovnávajú incidenty, ktoré vyšetrovali rôzne tímy.'],
  ['Kartu modelu už máme. Zoznam súčastí systému AI by bol presne ten istý dokument.', 0,
    'Karta modelu vysvetľuje napríklad to, na čo sa model hodí a v čom zlyháva. Zoznam súčastí (AI-BOM) pomáha zistiť, ktoré modely, knižnice a ďalšie prvky systém obsahuje.'],
  ['Mzdovú tabuľku mohli roky otvoriť všetci zamestnanci. Ak asistent rešpektuje ich súčasné prístupové práva, stále ju môže nájsť aj brigádnik.', 1,
    'Ak brigádnik tabuľku smie otvoriť, vyhľadávanie podľa oprávnení mu ju môže ponúknuť. Najprv treba opraviť prístupové práva k samotnej tabuľke.']
];
