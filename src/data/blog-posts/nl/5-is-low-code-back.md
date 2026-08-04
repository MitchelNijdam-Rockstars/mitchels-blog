---
title: Is low code terug... met AI?
slug: is-low-code-terug
publishDate: 2025-12-18
description: |
  Low code platforms bestaan al een tijdje, geliefd en gehaat. Met de opmars van generatieve AI is 
  low code terug - maar dan anders.
tags: [ AI ]
---

## ...of moet ik zeggen vibe coding?

Aan de naam "low code" hangt een bepaald sentiment en een bepaalde geschiedenis. Daarom bedacht
[Andrej Karpathy](https://x.com/karpathy/status/1886192184808149383) niet zo lang geleden de term "vibe coding" voor
de nieuwe golf van AI-ondersteunde softwareontwikkeling. Jij schrijft de prompt, het LLM genereert de code.

In deze blogpost leg ik uit waarom vibe coding langzaam het nieuwe low code wordt.

## Bestaat elk programma niet uit code?

In de begindagen van de computer kon je alleen applicaties bouwen door vanaf nul code te schrijven. Daar had je echte,
bekwame developers voor nodig. De vroegste programmeertalen zoals Fortran en COBOL waren complex en omslachtig;
programmeurs moesten het geheugen handmatig beheren en met abstracte syntax werken.

In de jaren daarna stak de industrie er veel energie in om maatwerksoftware makkelijker te maken, zonder dat je
schaarse en dure softwareontwikkelaars hoefde aan te nemen. Daar kwamen low code platforms om de hoek kijken. Low code
platforms bieden visuele interfaces, drag-and-drop-componenten en kant-en-klare templates waarmee gebruikers met
minimaal programmeerwerk applicaties kunnen bouwen. Denk aan Microsoft Power Apps, OutSystems en Mendix. Deze platforms
bestaan al een tijdje en riepen vaak gemengde reacties op, zeker bij professionele programmeurs.

![Het Mendix-platform](/assets/blog/5-is-low-code-back/mendix-studio.webp)

## Het nieuwe low code, met AI

LLM's zijn goed in het voorspellen van tekst op basis van wat je ze geeft (prompt en context). En code is uiteindelijk
gewoon heel gestructureerde tekst. Dat heeft geleid tot een golf van AI-gedreven coding assistants, IDE's en andere
tools die code genereren. Een app bouwen door je bedoeling in gewone taal in te typen? Klinkt als low code, wat mij
betreft.

Hoe beter deze modellen worden in het genereren van software, hoe meer ze de code zelf kunnen wegabstraheren. GitHub
Copilot was ooit gewoon een code completion-tool, maar kan nu met agent-mode hele codebases doorzoeken, fouten
begrijpen en complexe eisen implementeren in een nieuwe of bestaande codebase. Die vooruitgang maakt de "prompt-based"
low code-aanpak nog sterker: gebruikers beschrijven in gewone taal wat ze willen en krijgen werkende software terug.

Ik zie duidelijk een trend in hoe de tools eruitzien en aanvoelen. Minder aandacht voor code, meer aandacht voor
prompten en resultaat. De meeste recente tools hebben nu twee hoofdmodi: de prompt- en agent-modus (code is meer
verstopt) en de IDE-modus (code is zichtbaar en aanpasbaar).

![De interface van Gemini 3](/assets/blog/5-is-low-code-back/gemini-3-interface.webp)

Voorbeelden van recente low-code AI-codetools:

- [Cursor 2.0]: biedt een nieuwe agent-mode-interface die de code verbergt
- [Google Antigravity]: alweer een VS Code-fork, specifiek voor Google's AI-codeeragents
- [OpenAI Codex]: AI-codetool van OpenAI

## Een wereldbol in Gemini 3

Vorige week heb ik Gemini 3 Pro getest, het nieuwste large language model van Google, door het te vragen een kleine
maar complexe webapp te maken. Gemini genereerde [de webapplicatie] in een paar minuten en toonde het resultaat direct
in de webinterface. De site laat een 3D-kaart van de wereld zien en laat je verschillende 2D-projecties kiezen. De
kaart animeert dan van de 3D-bol naar de gekozen projectie.

De code die het genereerde was complex, maar werkte in één keer. De site zag er ook nog eens echt goed uit. Met een
paar extra prompts om de functionaliteit bij te schaven had ik binnen 10 minuten een werkende webapplicatie. Bij
eerdere tools sloopten vervolgvragen heel vaak de code die al werkte. Nu voelde het echt als samenwerken, waarbij ik
geen enkele keer naar de code hoefde te kijken. Low code, inderdaad.

![Webapp gegenereerd door Gemini 3](/assets/blog/5-is-low-code-back/gemini-3-webapp.webp)

## De toekomst: wegwerpapps

We gaan naar een toekomst waarin het zó makkelijk wordt om met AI een simpele applicatie te genereren, dat er voor
veel toepassingen wegwerpapps gemaakt gaan worden. Heb je een visualisatie nodig van de verkoopcijfers van je team?
Moet je je idee pitchen bij een klant? Vraag de AI even om een simpele webapp. Na gebruik gooi je hem weg.

Dat wordt voor iedereen bereikbaar, niet alleen voor developers, al zullen zij er waarschijnlijk wel het meeste uit
kunnen halen.

## De verborgen kosten: een sceptische blik

Hoewel ik onder de indruk was van wat Gemini 3 Pro kan, blijf ik sceptisch over de gevolgen op de lange termijn van
deze onvermijdelijke verschuiving naar gegenereerde code. Ik zet mijn zorgen even op een rij:

### 1. Kwaliteit

AI lijkt soms magie, maar we moeten niet vergeten dat hallucinaties nog steeds een groot probleem zijn in de huidige
LLM's. Code kan werkend lijken, maar zonder goed te kijken en fatsoenlijk te testen glippen bugs en
beveiligingsproblemen er zo doorheen.

### 2. Onderhoudbaarheid - mentaal model

Als mensen software schrijven in grote, complexe projecten, bouwen ze een mentaal model van het systeem op. Dat helpt
ze om ingewikkelde details, valkuilen en randgevallen te begrijpen. Het helpt ze om code van anderen te reviewen.
Hoe meer code er door AI wordt gegenereerd, hoe minder mensen het systeem als geheel doorhebben. Dat kan leiden tot
verborgen bugs, fouten in reviews en verkeerd geïmplementeerde eisen.

### 3. Onderhoudbaarheid - eigenaarschap

De beste code wordt geschreven als developers zich eigenaar voelen van het product. Als er problemen ontstaan (en dat
gebeurt), zijn ze gemotiveerd om ze op te lossen en in de toekomst te voorkomen. Voor mij geeft dat gevoel van
eigenaarschap trots en voldoening. Als AI de code schrijft, kan dat gevoel wegebben, met slechtere code en minder
motivatie om het product te verbeteren tot gevolg.

### 4. Plezier

Programmeren is leuk. Puzzelen op moeilijke problemen, vaak samen met anderen, is wat het vak van softwareontwikkelaar
voor mij de mooiste baan ter wereld maakt. Hoe meer we instructeur van een AI worden, hoe minder plezier ik in mijn
werk zou hebben.

### 5. Gebrek aan technische vaardigheden

Leren programmeren en alles wat daarbij hoort (command line, versiebeheer, teststrategieën, security best practices,
om er maar een paar te noemen) leert je een hoop waardevolle vaardigheden die je ook in andere domeinen kunt
gebruiken. Het helpt ons als developers om te snappen hoe computers werken. Als we het zware werk steeds meer aan AI
overlaten, kunnen die vaardigheden langzaam wegzakken. Daarmee wordt AI zowel een single point of failure als een
beveiligingsrisico, als we de code die het schrijft niet meer goed kunnen beoordelen.

## Conclusie

Low code is terug, maar dan anders. Het is onvermijdelijk dat de grote techbedrijven hun AI-tools blijven verbeteren.
Vibe coding wordt het nieuwe normaal, en developers zullen moeten meebewegen met deze nieuwe manier van werken.

Ik blijf kritisch kijken naar de nadelen, en ik raad je aan zelf een mening en oplossingen te vormen voor deze
uitdagingen. Ben jij bereid het eigenaarschap over je code op te geven, of is het risico te groot?

[Cursor 2.0]: https://cursor.com/blog/2-0

[Google Antigravity]: https://antigravity.google/

[OpenAI Codex]: https://openai.com/codex/

[de webapplicatie]: https://gemini.google.com/share/559ee29dc307
