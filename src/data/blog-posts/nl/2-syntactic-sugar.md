---
title: Waarom syntactic sugar goed is voor developers én AI
slug: syntactische-suiker
publishDate: 2025-05-05
description: Syntactic sugar in code moet code expressiever maken en complexiteit verbergen. Ik hoor weleens dat het slecht zou zijn - daar ben ik het niet mee eens.
tags: [ java, kotlin, AI, programming, opinion ]
---
> [Syntactic sugar](https://en.wikipedia.org/wiki/Syntactic_sugar) is syntax within a programming language that is designed to make things easier to read or to express. It makes the language "sweeter" for human use: things can be expressed more clearly, more concisely, or in an alternative style that some may prefer.

Toen ik begon met programmeren voor mijn bachelor Technische Informatica, waren Java en C de twee talen die ik leerde. Het begon met 100% "magie" en 0% begrip. Code kopiëren en plakken van Stack Overflow hielp me door de eerste opdrachten heen - AI-chatbots waren er toen nog niet.

Langzaam begon ik de code die ik schreef te begrijpen, en ook de principes onder programmeertalen. Het magie-percentage daalde, en ik kon uitleggen wat er achter de schermen gebeurde. Code lezen bleef alleen nog steeds lastig. Zeker als ik C-code voor me kreeg die iemand anders had geschreven. Dan moest ik regel voor regel lezen, vaak meerdere keren, voordat ik doorhad wat er gebeurde.

## Code begrijpen

Code begrijpen is een vaardigheid die tijd kost om te ontwikkelen. Ik zou het in twee delen splitsen.

### 1. Ken je feiten

Je moet de syntax van een taal kennen, bekend raken met de keywords, de libraries, datastructuren, best practices en design patterns. Dat is een mix van taalspecifieke en algemene programmeerkennis. Veel van die kennis kun je meenemen naar een andere taal, maar niet alles.

Ik zie dit als de basis om de flow van een stuk code te kunnen volgen. Er is minimum wat je zou moeten weten hiervan, maar hoe meer je weet, hoe beter je die flow kunt begrijpen.

### 2. Lees de flow als een boek

De flow van de code is de logica. De bedoeling. De algoritmes. De input en output. De context. De side effects. De bugs.

Dit is een vaardigheid die tijd kost, maar die essentieel is om *goede code te schrijven*. Goed betekent hier: het doet wat het moet doen, en is makkelijk te lezen en te begrijpen.

![Header van deze blog - een suikerklontje dat suiker over een computer strooit](/assets/blog/2-syntactic-sugar/syntactic-sugar.webp)

## Syntactic sugar

Verschillende programmeertalen hebben verschillende doelen en toepassingen, en dus logischerwijs verschillende syntax. Je wilt geen REST API schrijven in C (geloof me), en je bouwt geen UI in SQL.

Maar welke taal je ook gebruikt, wat altijd geldt is dat je logica moet uitdrukken op een manier die de volgende persoon die het leest kan begrijpen. En daar komt syntactic sugar om de hoek kijken. Door boilerplate weg te halen (code die wel wordt uitgevoerd, maar niets met de businesslogica te maken heeft) kun je je richten op het doel van de code. Dat helpt niet alleen bij het later teruglezen, maar ook bij het schrijven.

> Bugs vallen sneller op

Om uit te leggen waarom syntactic sugar belangrijk is, pak ik er wat voorbeelden uit de praktijk bij, in Java en Kotlin. De overstap van Java naar Kotlin was op dit vlak een eyeopener voor mij. Waar ik in Java veel moest nadenken over *hoe* ik de bedoelde code kon schrijven, dacht ik in Kotlin veel meer na over *wat* ik moest schrijven. Het voelde alsof Kotlin me de flow veel natuurlijker liet opschrijven, als een boek.

Stel bijvoorbeeld dat ik een methode moet schrijven die:

* voor premium-gebruikers

* haal het e-maildomein uit hun e-mailadres

* gebruikers groepeert op domein

* groepen eruit filtert waarvan het domein niet in een gegeven lijst staat

In Java zou ik zoiets schrijven:

```java
public Map<String, List<User>> getPremiumUserDomains(List<User> users, List<String> allowedDomains) {
  return users.stream()
      .filter(User::isPremium)
      .map(user -> {
        String email = user.getEmail();
        String domain = (email != null && email.contains("@"))
            ? email.substring(email.indexOf('@') + 1)
            : "unknown";
        return new User(user.getName(), email, user.isPremium(), domain);
      })
      .collect(Collectors.groupingBy(User::getDomain))
      .entrySet()
      .stream()
      .filter(entry -> allowedDomains.contains(entry.getKey()))
      .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
}
```

Dat is veel code voor een simpele taak. Ik moet nadenken over de datastructuren, de flow, de null checks. Er staan veel tekens die niets met de businesslogica te maken hebben, zoals `new`, `;`, `stream()` en `return`. Om de functie immutable te maken moet ik een nieuw `User`-object aanmaken, en dus nadenken over de constructor en alle properties van de `User`-class. Ik moet de api van `Collectors` onthouden, en hoe ik die gebruik.

In Kotlin zou ik zoiets schrijven:

```kotlin
fun getPremiumUserDomains(users: List<User>, allowedDomains: List<String>) =
    users
        .filter { it.isPremium }
        .map { it.copy(domain = it.email?.substringAfter('@') ?: "unknown") }
        .groupBy { it.domain }
        .filterKeys { it in allowedDomains }
```

Dit is een stuk expressiever. Het vertelt me stap voor stap wat de logica is, mits ik de Kotlin-syntax ken. De standard library biedt goed leesbare functies als `filter`, `map`, `copy`, `substringAfter` en `groupBy`. Kotlins copy()-functie maakt een nieuw object met aangepaste velden en laat de rest intact - handig voor immutability. Deze syntactic sugar laat me focussen op de businesslogica in plaats van op de implementatiedetails. Ik moet nog steeds nadenken over de datastructuren, null checks (al helpt de Kotlin-compiler me daarbij) en de flow, maar de boilerplate is weg. Ik kan me richten op het *wat* in plaats van het *hoe*.

## Met macht komt verantwoordelijkheid

Het voorbeeld hierboven laat zien hoe krachtig syntactic sugar is, maar juist daarom is het zo belangrijk om het goed te gebruiken. Je kunt syntax-features misbruiken, en dat heb ik vaak zien gebeuren. Ter illustratie een Kotlin-voorbeeld dat veel te complex is, ondanks (of dankzij) al die krachtige syntactic sugar:

```kotlin
fun Int.tmag(y: Int) = this * y
fun <T> List<T>.hmm(pred: T.() -> Boolean) = filter { it.pred() }
inline fun <A, B> ((A) -> B).thenDo(crossinline action: B.() -> Unit) =
    { a: A -> action(this(a)) }

fun twist(dsl: Twist.() -> Unit) = Twist().apply(dsl)
class Twist {
    fun doMagic(data: List<Int>) = data.hmm { this % 2 == 1 }
    fun combine(transform: (Int) -> Int, consumer: (Int) -> Unit) =
        transform.thenDo(consumer)
}

twist {
    combine({ it.tmag(3).dec() }, { println("result = $it") })
        .thenDo { print("!") }(
        doMagic(listOf(1, 2, 3, 4, 5)).sum()
    )
}
```

Uhhh... wat? Inderdaad, dit is niet te lezen. Zeker niet als je bedenkt dat het ook zo geschreven kan worden:

```kotlin
fun processNumbers(numbers: List<Int>) {
    val tripledOddsSum = numbers
        .filter(Int::isOdd)
        .sumOf { it * 3 }

    val result = tripledOddsSum - 1

    println("result = $result!")
}

fun Int.isOdd() = this % 2 != 0

// example usage
processNumbers(listOf(1, 2, 3, 4, 5))
```

## AI-chatbots en syntactic sugar

AI-onderzoekers hebben ontdekt dat LLM's complexe interne verbanden leggen tussen woorden en zinnen (zie [On the biology of a Large Language Model][1] of [deze uitleg][2]). Hoe deze modellen precies werken weten we nog niet helemaal, maar het lijkt me logisch dat hoe meer code op natuurlijke taal lijkt, hoe beter de AI hem zal begrijpen. Minder afleiding = betere output.

Met de opkomst van [vibe coding](https://en.wikipedia.org/wiki/Vibe_coding) en nieuwe tools die als paddenstoelen uit de grond schieten, worden goede prompts schrijven (door de dev) en prompts opvolgen (door de AI) steeds belangrijker. Ik zie een toekomst voor me waarin we meer reviewer dan schrijver van code zijn, en hoewel ik daar geen fan van ben: code van een AI lezen gaat een stuk makkelijker als die code natuurlijker is opgeschreven.

# Conclusie

We hebben geleerd dat syntactic sugar meer is dan een "leuke feature" van een programmeertaal. Het laat ons sneller code schrijven, makkelijker code lezen en de businesslogica beter begrijpen. Het is geen wondermiddel dat slechte code voorkomt, maar als je het verstandig gebruikt, maakt het een groot verschil.

> Kies je gereedschap zorgvuldig, en gebruik het nog zorgvuldiger.
