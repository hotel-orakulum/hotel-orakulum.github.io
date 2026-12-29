# Hotel Orákulum

Pred úpravou si prečítaj docs/PRODUCT.md. Pri zásahu do rozhrania alebo formátu pozri docs/DESIGN.md, pri zmene prístupov, siete alebo úložiska aj docs/SECURITY.md a docs/PRIVACY.md.

Zdroj verejnej hry je main. Zachovaj CNAME a produkčné odkazy. Do tejto kópie neprenášaj konfiguráciu preview.

Pracuj v samostatnej vetve. Pred úpravou a po nej použi .agents/skills/verify/SKILL.md. Zaznamenaj vstupnú revíziu, výsledok testov a neoverené oblasti. Neprispôsobuj očakávania chybnému výsledku. Overenie nepovoľuje publikovanie.

## Vývoj a vydanie

Rozpracované zmeny ukladaj do súkromného vývojového repozitára v samostatnej vetve. Priebežne odosielaj commity na GitHub. Do verejného repozitára prenášaj iba schválené vydania. ZIP nepoužívaj na odovzdanie náhľadu. Daj vlastníkovi odkaz na súkromnú hrateľnú verziu a na pull request.

Postup pri vydaní je v docs/RELEASE.md. Priamy zápis na verejný main, vynútený push a vymazanie hráčovho úložiska do tohto postupu nepatria. Nikdy neprenášaj do hry kľúče služieb, pracovné nahrávky, údaje hráčov ani nastavenia súkromného náhľadu.
