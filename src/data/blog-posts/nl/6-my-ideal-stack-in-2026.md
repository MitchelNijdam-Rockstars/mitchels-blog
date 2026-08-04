---
title: Mijn ideale (full)stack in 2026
slug: mijn-ideale-stack-2026
publishDate: 2026-01-24
description: |
  Dit is mijn ideale stack om applicaties mee te bouwen in 2026, gebaseerd op mijn ervaring en de 
  huidige stand van de techniek.
tags: [ programming, opinion, kotlin, spring-boot, angular ]
---


![Infographic van de tech stack](/assets/blog/6-my-ideal-stack-in-2026/my-ideal-stack-2026-header.webp)

Meteen ter zake. Dit is mijn ideale stack om applicaties mee te bouwen in 2026. En ja, hij is behoorlijk vol, als je
het mij vraagt :)

- **Backend**: Kotlin met Spring Boot
- **Frontend**: Angular
- **Database**: PostgreSQL
- **Event streaming**: Apache Kafka
- **Infrastructuur**: GitOps met ArgoCD op Kubernetes
- **CI/CD**: GitHub Actions
- **AI-ondersteuning**: GitHub Copilot & Claude Code

## Backend

Op mijn opleiding kreeg ik vooral Java 8 en C, en snoof ik een beetje aan PHP, JavaScript en Python.
Java bleef het meest hangen, vooral omdat de compiler aanvoelde als een hulpje dat fouten aanwees voordat ze de
draaiende code konden raken.

Toen ik na mijn studie als junior softwareontwikkelaar begon, werd ik op de backend van een grote Nederlandse webshop
gezet. Java met Spring Boot gebruikten ze daar, en wat heeft die Spring Boot-magie me het bloed onder de nagels vandaan
gehaald. Die steile leercurve als junior was niet de leukste ervaring, maar terugkijkend besef ik pas hoeveel kracht
het Spring Boot-framework je geeft.

Het bedrijf besloot Kotlin in de backend te gaan gebruiken, na positieve geluiden van de Android-developers. Opnieuw
snapte ik als junior niet waarom we die geweldige taal Java zouden inruilen. Terwijl ik Kotlin stap voor stap leerde,
drong het door dat het eigenlijk gewoon Java is, maar dan beter. De null safety, immutability,
[leesbare syntax](https://blog.mitchelnijdam.com/blog/syntactic-sugar/) en uitgebreide standard library maakten me
echt productiever en zorgden dat ik betere code schreef.

Ook al haalt Java Kotlin qua features langzaam in: elke keer dat ik terugga naar Java voelt het als terug in de tijd.
Nu Spring officieel Kotlin ondersteunt, is dit mijn keuze voor 2026!

> Wat maakt Kotlin & Spring goed in 2026?
> - De nieuwe K2-compiler is veel sneller
> - De ondersteuning in IntelliJ is uitstekend
> - [Next level Kotlin support in Spring Boot 4](https://spring.io/blog/2025/12/18/next-level-kotlin-support-in-spring-boot-4)

![Kotlin versus Java](/assets/blog/6-my-ideal-stack-in-2026/kotlin-vs-java.webp)

## Frontend

Als iemand die uit de pure backend komt, heb ik nooit een goede band gehad met de frontend-frameworks die ik
probeerde. Vue en React voelden te ingewikkeld, en zonder echte ervaring bij een bedrijf was het lastig leren.

Dat veranderde toen ik op een project kwam waar we een Angular-frontend moesten onderhouden. De keuze voor Angular was
al gemaakt, en gelukkig hadden twee van mijn senior collega's er ervaring mee. Op de een of andere manier klikte het
deze keer meteen, en zo werd de fullstack developer in mij geboren.

> Ik hoor de React-developers nu al schreeuwen; misschien sta ik ooit aan jullie kant! Tot die tijd... dit is waarom ik
> voor Angular koos

Met de `ng` command line en een projectopzet die out of the box klaarstaat, is Angular mijn keuze voor 2026!

> Wat maakt Angular juist in 2026 goed?
> - De nieuwe [signals](https://angular.dev/guide/signals) maken state management expressiever, zonder RxJS
> - De nieuwe control flow maakt templating sneller en beter leesbaar

## Database

Wat valt er nog toe te voegen? PostgreSQL is al jaren geweldig. Het wordt breed gebruikt en ondersteund, is open source
en heeft een sterke community.

> Waarom PostgreSQL in 2026?
> - De vector database-feature maakt het sterk voor AI-toepassingen zoals RAG
> - Ondersteuning voor SSO en OAuth 2.0
> - NoSQL kan ook, met het JSONB-kolomtype (geen MongoDB nodig!)

## Event streaming

Als je een gedistribueerd systeem bouwt met microservices en veel belasting, is realtime dataverwerking niet alleen
een goede businesscase, maar essentieel voor een schaalbaar systeem. Mijn keuze voor streamingplatform is Apache Kafka.
Er komt van alles kijken bij het configureren van een Kafka-cluster, maar het is zo rijk aan features, zo snel en zo
goed ondersteund dat andere platforms er bleekjes bij afsteken.

Waar RabbitMQ berichten aflevert en ze daarna weggooit, kunnen consumers bij Kafka bijvoorbeeld berichten opnieuw
afspelen zolang ze op de topic staan. Komen er later nieuwe consumers bij, dan kunnen ze oudere berichten lezen om hun
eigen state op te bouwen.

O ja, en ik raad je aan een training te volgen in zowel event-driven architecture als Apache Kafka - ik heb al heel wat
"interessante" oplossingen voorbij zien komen.

> Is Kafka in 2026 nog relevant?
> - [Tiered storage](https://kafka.apache.org/41/operations/tiered-storage/) drukt de cloudkosten
> - [Diskless topics](https://cwiki.apache.org/confluence/display/KAFKA/KIP-1150%3A+Diskless+Topics) zijn veelbelovend:
    lagere kosten en betere schaalbaarheid

## Infrastructuur

Kubernetes is de bewezen industriestandaard voor het hosten van microservices. In combinatie met infrastructure as code
volgens de GitOps-aanpak heb ik de afgelopen 4 jaar een prettige developer experience gehad. Met ArgoCD is het
synchroniseren van je yaml-definities naar k8s een fluitje van een cent. Geef teams de macht over hun eigen applicaties!

> Waarom GitOps in 2026?
> - Het stelt devops-teams in staat hun eigen applicaties te beheren
> - De historie wordt bijgehouden, wat rollbacks en change management makkelijk maakt

![gitops-workflow](/assets/blog/6-my-ideal-stack-in-2026/gitops-flow.webp)

## CI/CD

Tot nu toe heb ik met Jenkins, GitLab runners, Tekton en GitHub Actions gewerkt. Daarvan sprong GitHub Actions eruit:
goed geïntegreerd in GitHub, relatief simpel, en de pipelines draaien behoorlijk snel vergeleken met de rest.

> Waarom GitHub Actions in 2026?
> - Goede ondersteuning vanuit GitHub
> - Snel en betrouwbaar
> - Grote community met veel voorbeelden
> - Je kunt gedeelde workflows tussen teams delen, wat de samenwerking verbetert

## AI-ondersteuning

De AI-tooling is de afgelopen jaren enorm gegroeid en blijft zich ontwikkelen, dus ik verwacht dat deze keuze het minst
toekomstbestendig is. Eerst mijn goede oude vriend: GitHub Copilot. Het zit zo goed verweven in mijn manier van werken
dat het zonder Copilot... naakt voelt. GitHub Copilot zit als plugin in mijn IDEA (IntelliJ IDEA) en helpt me met het
volgende:

- Regels of functies afmaken op basis van de context
- Snel vragen stellen over het project
- De nieuwe agent-modus kan grotere taken implementeren
- Pull requests reviewen in GitHub web

Claude Code is relatief nieuw voor me, maar ik ben tot nu toe onder de indruk van wat het agentic kan. Zeker in grote
projecten is Claude een beest in agentic taken. Bestanden zoeken, commando's uitvoeren, code schrijven: het kan het
allemaal. In combinatie met [Claude Skills](https://code.claude.com/docs/en/skills), waarmee je sub-agents kunt maken
voor specifieke en terugkerende taken, is het een krachtige assistent.

> Een gave use case waar Claude Skills me bij helpt, is het opstellen van een testplan voor mijn wijziging. Het kijkt
> naar de gewijzigde code en snapt hoe de end-to-end flow wordt geraakt. Het stelt aanpassingen aan de e2e-test voor,
> of commando's om specifieke tests te draaien.

Alleen verstopt AI altijd beginnersfouten in zijn antwoorden, waardoor het net zo goed nuttig als riskant is.

> Waarom deze twee in 2026?
> - Claude Code heeft de wind mee en Anthropic is lekker bezig met hun nieuwe LLM-modellen
> - De command line is de nieuwe UX
> - GitHub Copilot is van hoge kwaliteit en goed geïntegreerd

## Conclusie

Dat was 'm! Ik ben benieuwd wat jouw favorieten zijn voor je ideale stack, en hoe mijn voorkeuren met de tijd zullen
veranderen. Welke platforms, technieken en frameworks moet ik dit jaar echt eens proberen?
