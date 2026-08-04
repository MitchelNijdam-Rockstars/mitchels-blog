---
title: De afwegingen van Camunda
slug: camunda-afwegingen
publishDate: 2025-07-02
description: Welke afwegingen komen er kijken bij het gebruik van Camunda, een process engine, in backend-ontwikkeling?
tags: [ opinion, backend, spring-boot ]
---

> ⚠️ Disclaimer: mijn ervaring met Camunda zit vooral in versie 7, maar de meeste punten hier gelden nog steeds voor
> Camunda 8+.

![Zinkende boot met Camunda-logo](/assets/blog/4-camunda-tradeoffs/camunda-tradeoffs.webp)

[Camunda][1] is een tool die je helpt de status van een bedrijfsproces te beheren. Het integreert met Spring Boot als
java-library, waarbij het verbinding maakt met de process engine en alle [BPMN][2]-bestanden in de resources-map inlaadt.
Het beheert de status van ingewikkelde, langlopende workflows, geeft inzicht in het proces en biedt nog een hoop
kleinere features. Op papier klinkt dat prima, maar is de developer experience echt zo moeiteloos?

In deze post deel ik de belangrijkste dingen die ik heb geleerd in de 4 jaar dat ik een backend-applicatie met Camunda
heb ontwikkeld.

## Het begin

Mijn eerste ervaring met Camunda was best positief. Het nette dashboard dat in Camunda 7 standaard meekwam en de
werkbare Camunda Modeler om met drag and drop BPMN-bestanden te bouwen, maakten snel prototypen mogelijk. Binnen een
uur hadden we een simpele flow draaien.

We hoefden alleen een PostgreSQL-database op te zetten waar Camunda zijn status in kwijt kon, en voilà!

Er was wat overhead omdat de opstarttijd van onze Spring Boot-applicatie flink toenam, maar dat was op dat moment
geen groot probleem.

## Eigen code

Nu de basis stond, was het tijd voor de automatisering waar Camunda mee zou helpen. In de BPMN-modeler maak je service
tasks aan die een Spring Bean kunnen aanroepen. De naam van die bean moet je als string literal in de modeler
invullen. Dat riep bij mij meteen een vraag op: "wat als ik de bean hernoem en vergeet het BPMN-model bij te werken?"
Een terechte zorg, zo bleek later.

In de uitgevoerde code geeft Camunda je toegang tot het process instance ID (en businessProcessId) - heel handig als je
externe data wilt opslaan en aan een specifieke instance wilt koppelen.

## Retries

Camunda regelt ook out of the box retries, zelfs met incremental backoff. Dat is een fijne feature wanneer je code
externe systemen aanroept en tijdelijke fouten vanzelf verdwijnen met een goede retry-strategie.

Voor ons zat er één nadeel aan het feit dat retries buiten de code om worden afgehandeld: we wilden geen alerts op
`ERROR`-logs voordat de retries op waren. Wij alerten op elke `ERROR`-log en willen geen melding krijgen als een retry
het probleem alsnog oplost.

We hebben dat opgelost met een eigen error handler die kijkt hoeveel retries Camunda nog over heeft.

## Herbruikbare BPMN-modellen

![Camunda-subprocessen](/assets/blog/4-camunda-tradeoffs/camunda-subprocess.webp)

Hoe complexer het bedrijfsproces werd, hoe meer behoefte er ontstond aan herbruikbare processen. Voor gedeelde stukken
logica maakten we kleinere BPMN-processen die je in andere processen kunt opnemen. Dat scheelde duplicatie (DRY), maar
had ook nadelige bijeffecten:

1. Procesmigraties werden opeens een stuk lastiger. Zie de sectie _Procesmigraties_.
2. Subprocess-ception (een subprocess in een subprocess in een subprocess) leverde onoverzichtelijke procesdiagrammen op
3. De modeler ondersteunt geen doorklikken, waardoor navigeren een crime is

## Procesmigraties

In ons geval was het bedrijfsproces langlopend, maar veranderde het ook vaak. Omdat we in een agile team werken,
willen we snel meebewegen met nieuwe wensen van gebruikers of een veranderende werkelijkheid. Onze strategie was
daarom om alle draaiende process instances altijd naar de nieuwste versie van het proces te migreren. Het voordeel:
er is altijd maar één proces om te onderhouden en te begrijpen, en gebruikers konden nieuwe stappen direct gebruiken.

We kwamen er snel achter dat simpele migraties heel makkelijk waren, zoals het hernoemen van een taak. Maar alles wat
ook maar iets ingewikkelder was, werd een crime. We hebben ons eigen kleine migratieframework bovenop de Camunda-API
gebouwd, zodat we de migratie konden automatiseren bij het opstarten van onze applicatie.

### Parallelle gateways migreren

![Migratie van een parallelle gateway in Camunda](/assets/blog/4-camunda-tradeoffs/camunda-parallel-gateway.webp)

Een voorbeeld is het migreren van parallelle gateways. Eén tak van een gateway verwijderen is lastig, want zodra een
parallelle gateway is gestart met een bepaald aantal takken (4 in het voorbeeld), verwacht de _collect gateway_ ook dat
er 4 takken afgerond worden. Zelfs als je er één weghaalt, verwacht hij er nog steeds 4. Dat levert deze lastige
migratie op:

1. Pauzeer de process instance
2. Controleer of de instance actief is in de tak die je wilt verwijderen
3. Verwijder de token die bij een taak in de verwijderde tak staat te wachten
4. Voeg een token toe aan de parallelle gateway (ervoor)
5. Hervat het proces

Stel je nu voor dat deze tak ook nog subprocessen aanriep. Veel te complex!

Uiteindelijk kozen we voor een migratie in 2 stappen: eerst de user task vervangen door een lege service task die
direct afrondt, en daarna, als er geen draaiende processen meer op staan te wachten, de tak verwijderen.

## Procesvariabelen

Soms moesten we extra data aan een process instance hangen. Niet alleen om het proces te sturen, maar ook voor
functionele eisen. De ene stap verzamelt data, de andere stap doet er iets mee. Daar komen procesvariabelen goed van pas.

Je kunt complete POJO's als JSON opslaan met `org.camunda.spin:camunda-spin-dataformat-json-jackson`, maar dat heeft
zijn beperkingen. Als je de structuur van je POJO wijzigt, is het bijvoorbeeld niet zo eenvoudig om alle bestaande
procesvariabelen bij te werken. Ook daar is weer eigen migratiecode voor nodig. Het fijne is dat je het json-object in
de BPMN-bestanden kunt benaderen met expressies als `${customer.type == "NEW"}`.

Wat we hebben geleerd, is dat de eigen variabelen van Camunda niet altijd de beste optie zijn. We besloten daarom extra
data in een aparte database op te slaan, waarbij we het ID van de hoofdtabel als
[businessKey](https://camunda.com/blog/2018/10/business-key/) gebruikten.

## De REST API van Camunda

Camunda biedt een redelijk complete REST API om met processen, taken en variabelen te werken. Handig als externe
systemen process instances moeten starten of volgen, of als je eigen dashboards of adminschermen bouwt.

Dit is een van de features waar ik dol op ben. Zit er standaard in en werkt gewoon. Helaas zijn veel van die handige
REST API-operaties in Camunda 8 verdwenen.

## Van Camunda 7 naar Camunda 8

We hadden dus een behoorlijk grote applicatie gebouwd met Camunda 7, en net toen alles stabiel werd bereikte ons het
bericht dat er een nieuwe versie van Camunda is die fundamenteel anders werkt. We zouden zelf een Camunda-cluster
moeten beheren en onze code moeten aanpassen. Die versie ondersteunt (op dit moment) niet alle features die we
gebruiken, waardoor we opnieuw zouden moeten nadenken over hoe we het inzetten.

Een paar voorbeelden van features die er niet waren toen we naar C8 wilden migreren:

- Niet alle BPMN-elementen die we gebruikten waren beschikbaar
- Het migreren van process instances werd niet ondersteund
- De REST API waar we op leunden was geschrapt zonder fatsoenlijk alternatief

Sommige daarvan zijn inmiddels wel geïmplementeerd, maar de migratie is voor ons team daardoor uitgesteld.

Daarnaast leverde Camunda 8 zelf hosten met de helm-bestanden een hoop gedoe op. Camunda 7 loopt tussen 2027 en 2030
uit support, dus we kijken naar alternatieven.

## Is Enterprise het waard?

We hebben uiteindelijk Camunda Enterprise aangeschaft, in de hoop dat het een paar scherpe randjes zou wegnemen -
vooral rond monitoring, migraties en inzicht in de processen.

Dat leverde zeker iets op. De verbeterde Cockpit Pro-interface gaf ons beter zicht op draaiende processen, en de
migratietools scheelden wat handwerk. Maar de developer experience zelf werd er niet beter op. De meeste problemen
waar we tegenaan liepen - modellen en code die te strak aan elkaar vastzitten, fragiele procesmigraties en beperkte
navigatie in complexe modellen - bleven net zo hardnekkig. De supportsessies waren beperkt, omdat we de beperkingen
van Camunda toch zelf moesten omzeilen.

Achteraf voelde het alsof we voor een betere zaklamp hadden betaald, terwijl we nog steeds in dezelfde grot rondliepen.


![Zaklamp die een monster in het donker beschijnt](/assets/blog/4-camunda-tradeoffs/camunda-flashlight.webp)
## Conclusie

Camunda gaf ons een gestructureerde manier om complexe bedrijfsprocessen te modelleren en te automatiseren. Het hielp
ons in het begin snel te leveren en bood net genoeg gereedschap om het gevoel te hebben dat we in control waren. Maar
naarmate de applicatie - en de proceslogica - groeide, werden de afwegingen steeds duidelijker.

Doordat BPMN en code zo strak aan elkaar vastzaten, werd refactoren eng. De complexiteit van migraties maakte van elke
simpele proceswijziging een klein project. En hoewel Camunda je veel kracht geeft, voelt het vaak alsof je tegen de
stroom in werkt zodra je proces niet precies op het "happy path" past.

Camunda 8, met zijn andere architectuur en ontbrekende features, gaf ook niet bepaald vertrouwen. Zelfs met
Enterprise-support hadden we vaak het gevoel dat we meer tijd staken in het omzeilen van de tool dan dat we er iets aan
hadden.

Als je proces stabiel, lineair en langlopend is, kan Camunda prima passen. Maar bouw je een backend die snel meebeweegt
in een agile team, onderschat dan de verborgen kosten van procesmodellering niet. Soms is ouderwetse code de beste
process engine.

[1]: https://camunda.com/

[2]: https://nl.wikipedia.org/wiki/Business_Process_Model_and_Notation
