// ============================================================================
// VRAGENLIJSTEN PER NIVEAU & SHUFFLE-LOGICA (SECURITY)
// ============================================================================

// ============================================================================
// VRAGENLIJSTEN PER NIVEAU (SECURITY) & SHUFFLE-LOGICA
// ============================================================================

const vragenPerNiveau = {
    makkelijk: [
        // System Security (2)
        {
            cat: "System Security",
            q: "V1: Wat is een Covert Channel?",
            a: [
                "Een beveiligde verbinding met een VPN-server",
                "Een verborgen kanaal via normaal dataverkeer",
                "Een snelle verbinding met het werkgeheugen",
                "Een fysieke fout in een microchip of kabel"
            ],
            correct: 1
        },
        {
            cat: "System Security",
            q: "V2: Wat gebeurt er bij image steganografie?",
            a: [
                "Geheime data wordt in pixels verstopt",
                "Een foto wordt met een wachtwoord gelockt",
                "Een afbeelding wordt kleiner opgeslagen",
                "De kleuren worden voor drukwerk aangepast"
            ],
            correct: 0
        },

        // Software Security (2)
        {
            cat: "Software Security",
            q: "V3: Waarvoor gebruik je de tool Ghidra?",
            a: [
                "Voor het scannen van open netwerkpoorten",
                "Voor het versleutelen van een harde schijf",
                "Voor het reverse engineeren van programma's",
                "Voor het blokkeren van verdachte e-mails"
            ],
            correct: 2
        },
        {
            cat: "Software Security",
            q: "V4: Wanneer ontstaat een buffer overflow?",
            a: [
                "Als een website te veel bezoekers krijgt",
                "Als een wachtwoord te kort en simpel is",
                "Als een harde schijf helemaal vol raakt",
                "Als meer data binnenkomt dan in RAM past"
            ],
            correct: 3
        },

        // Internet Security (2)
        {
            cat: "Internet Security",
            q: "V5: Welk poortnummer hoort standaard bij HTTPS?",
            a: [
                "Poort 22",
                "Poort 25",
                "Poort 80",
                "Poort 443"
            ],
            correct: 3
        },
        {
            cat: "Internet Security",
            q: "V6: Waarvoor gebruik je het programma Nmap?",
            a: [
                "Om netwerken en open poorten te scannen",
                "Om bestanden op afstand te versleutelen",
                "Om websites sneller in beeld te brengen",
                "Om verloren wachtwoorden te herstellen"
            ],
            correct: 0
        },

        // Enterprise Security (2)
        {
            cat: "Enterprise Security",
            q: "V7: Waarvoor dient het raamwerk MITRE ATT&CK?",
            a: [
                "Het opslaan van gevoelige klantgegevens",
                "Het in kaart brengen van aanvalstechnieken",
                "Het automatisch updaten van webbrowsers",
                "Het berekenen van boetes bij een datalek"
            ],
            correct: 1
        },
        {
            cat: "Enterprise Security",
            q: "V8: Welke wet beschermt persoonsgegevens in Europa?",
            a: [
                "De AVG",
                "De NEN",
                "De ISO",
                "De SSH"
            ],
            correct: 0
        },

        // SQL-injectie (2)
        {
            cat: "SQL-injectie",
            q: "V9: Wat is een DBMS zoals MySQL?",
            a: [
                "Een taal voor het bouwen van websites",
                "Software om databases mee te beheren",
                "Een protocol voor veilig webverkeer",
                "Hardware voor het koelen van servers"
            ],
            correct: 1
        },
        {
            cat: "SQL-injectie",
            q: "V10: Met welk SQL-commando haal je gegevens op?",
            a: [
                "GET",
                "INSERT",
                "SELECT",
                "DELETE"
            ],
            correct: 2
        },

        // Cryptografie (3)
        {
            cat: "Cryptografie",
            q: "V11: Hoe noem je een bericht nadat het is versleuteld?",
            a: [
                "Plaintext",
                "Hypertext",
                "Checklist",
                "Ciphertext"
            ],
            correct: 3
        },
        {
            cat: "Cryptografie",
            q: "V12: Hoe werkt de Caesarversleuteling?",
            a: [
                "Letters schuiven plaatsen op in het alfabet",
                "Woorden worden van achter naar voren gezet",
                "Elke letter wordt door een cijfer vervangen",
                "Alle klinkers worden uit de tekst gehaald"
            ],
            correct: 0
        },
        {
            cat: "Cryptografie",
            q: "V13: Hoeveel sleutels gebruik je bij symmetrische encryptie?",
            a: [
                "Geen enkele digitale sleutel",
                "Twee verschillende sleutels",
                "Drie gekoppelde hoofdsleutels",
                "Eén gedeelde geheime sleutel"
            ],
            correct: 3
        },

        // Basis E2 (2)
        {
            cat: "Basis (E2)",
            q: "V14: Waar staat de afkorting CIA in cybersecurity voor?",
            a: [
                "Control, Identification, Authentication",
                "Cryptography, Inspection, Authorization",
                "Confidentiality, Integrity, Availability",
                "Cybersecurity, Internet, Authentication"
            ],
            correct: 2
        },
        {
            cat: "Basis (E2)",
            q: "V15: Wat doet ransomware op een besmette computer?",
            a: [
                "Het toont telkens ongewenste reclame",
                "Het versleutelt bestanden voor losgeld",
                "Het vertraagt alleen de internetrouter",
                "Het verwijdert verouderde programma's"
            ],
            correct: 1
        }
    ],

    gemiddeld: [
        // System Security (2)
        {
            cat: "System Security",
            q: "V1: Wat is het verschil tussen een Side Channel en een Covert Channel?",
            a: [
                "Side is onbedoeld lekken; Covert is bewust verstoppen",
                "Side gebeurt via internet; Covert alleen op een USB",
                "Side gebruikt software; Covert werkt alleen met RAM",
                "Side is altijd legaal; Covert is alleen voor beheer"
            ],
            correct: 0
        },
        {
            cat: "System Security",
            q: "V2: Wat doet een aanvaller bij fault injection?",
            a: [
                "Een extra chip plaatsen tijdens het fabricageproces",
                "Bewust spanning verstoren om beveiliging te omzeilen",
                "Het stroomverbruik meten om een sleutel af te lezen",
                "Een verborgen boodschap opslaan in de laatste pixels"
            ],
            correct: 1
        },

        // Software Security (2)
        {
            cat: "Software Security",
            q: "V3: Wat is het verschil tussen een dictionary attack en credential stuffing?",
            a: [
                "Dictionary kraakt één account; stuffing stuurt nepmails rond",
                "Dictionary gebruikt bots; stuffing gebeurt altijd handmatig",
                "Dictionary test woordenlijsten; stuffing test gelekte logins",
                "Dictionary werkt op apps; stuffing werkt alleen op databases"
            ],
            correct: 2
        },
        {
            cat: "Software Security",
            q: "V4: Hoe helpt rate limiting tegen een brute-force-aanval?",
            a: [
                "Het versleutelt het wachtwoord direct met een salt",
                "Het vertraagt of blokkeert na te veel foute pogingen",
                "Het dwingt gebruikers een langer wachtwoord te maken",
                "Het vervangt alle wachtwoorden door een vingerafdruk"
            ],
            correct: 1
        },

        // Internet Security (2)
        {
            cat: "Internet Security",
            q: "V5: Waarvoor dient SSH (Secure Shell) op poort 22?",
            a: [
                "Onversleutelde webpagina's ophalen van een server",
                "E-mailberichten versturen tussen twee mailservers",
                "Een systeem op afstand versleuteld beheren via CLI",
                "Het eigen IP-adres verbergen via meerdere landen"
            ],
            correct: 2
        },
        {
            cat: "Internet Security",
            q: "V6: Wat doet een VPN met jouw internetverkeer?",
            a: [
                "Het stuurt verkeer versleuteld via een VPN-server",
                "Het verwijdert automatisch alle malware op je pc",
                "Het vervangt het HTTPS-certificaat van elke site",
                "Het slaat al jouw wachtwoorden op in de browser"
            ],
            correct: 0
        },

        // Enterprise Security (2)
        {
            cat: "Enterprise Security",
            q: "V7: Wat is het verschil tussen wetten (AVG) en normen (ISO/NEN)?",
            a: [
                "Wetten gelden voor scholen; normen voor bedrijven",
                "Wetten gaan over hardware; normen over software",
                "Wetten zijn vrijwillig; normen zijn altijd verplicht",
                "Wetten zijn verplicht; normen tonen kwaliteit aan"
            ],
            correct: 3
        },
        {
            cat: "Enterprise Security",
            q: "V8: Wat is het verschil tussen logging en monitoren?",
            a: [
                "Logging blokkeert aanvallen; monitoren maakt een back-up",
                "Logging legt vast wat gebeurde; monitoren kijkt live mee",
                "Logging werkt in de cloud; monitoren werkt alleen lokaal",
                "Logging is voor gebruikers; monitoren is voor de politie"
            ],
            correct: 1
        },

        // SQL-injectie (2)
        {
            cat: "SQL-injectie",
            q: "V9: Wat is het effect van ' OR 1=1 -- in een kwetsbaar inlogveld?",
            a: [
                "De hele tabel met gebruikers wordt direct gewist",
                "Het wachtwoord wordt zichtbaar als platte tekst",
                "De database wordt tijdelijk onbereikbaar gemaakt",
                "De voorwaarde wordt altijd waar en omzeilt de login"
            ],
            correct: 3
        },
        {
            cat: "SQL-injectie",
            q: "V10: Hoe voorkomen prepared statements een SQL-injectie?",
            a: [
                "Door invoer van gebruikers automatisch te versleutelen",
                "Door alle leestekens uit de database te verwijderen",
                "Door de SQL-structuur en invoerdata strikt te scheiden",
                "Door het aantal inlogpogingen per minuut te beperken"
            ],
            correct: 2
        },

        // Cryptografie (3)
        {
            cat: "Cryptografie",
            q: "V11: Waarom is Caesarversleuteling makkelijk te kraken?",
            a: [
                "De sleutelruimte is maar 25 en frequentie verraadt letters",
                "De ontvanger moet de public key telkens openbaar versturen",
                "De tekst wordt zonder wachtwoord opgeslagen in de database",
                "De sleutel moet minstens even lang zijn als het hele woord"
            ],
            correct: 0
        },
        {
            cat: "Cryptografie",
            q: "V12: Waarom wordt een wachtwoord gehasht in plaats van versleuteld?",
            a: [
                "Een hash is korter en past makkelijker in een tabel",
                "Een hash werkt alleen samen met een SSL-certificaat",
                "Een hash kun je niet terugrekenen naar het wachtwoord",
                "Een hash verandert automatisch na elke inlogpoging"
            ],
            correct: 2
        },
        {
            cat: "Cryptografie",
            q: "V13: Wat is het belangrijkste voordeel van AES boven DES?",
            a: [
                "AES werkt met een public key en een private key",
                "AES hoeft de sleutel nooit met de ontvanger te delen",
                "AES maakt bestanden ook een stuk kleiner op schijf",
                "AES gebruikt veel langere sleutels en is moderner"
            ],
            correct: 3
        },

        // Basis E2 (2)
        {
            cat: "Basis (E2)",
            q: "V14: Wat is het verschil tussen authenticatie en autorisatie?",
            a: [
                "Authenticatie checkt wie je bent; autorisatie wat je mag",
                "Authenticatie checkt wat je mag; autorisatie wie je bent",
                "Authenticatie gebruikt 2FA; autorisatie gebruikt encryptie",
                "Authenticatie is voor apps; autorisatie is voor netwerken"
            ],
            correct: 0
        },
        {
            cat: "Basis (E2)",
            q: "V15: Wat betekent de 3-2-1-regel voor back-ups?",
            a: [
                "3 schijven, 2 wachtwoorden, 1 keer per week testen",
                "3 kopieën, 2 soorten opslag, 1 op een andere locatie",
                "3 apparaten, 2 cloudaccounts, 1 map met wachtwoorden",
                "3 beheerders, 2 firewalls, 1 kopie op een USB-stick"
            ],
            correct: 1
        }
    ],

    moeilijk: [
        // System Security (2)
        {
            cat: "System Security",
            q: "V1: Waarom past image steganografie de LSB aan in plaats van de MSB?",
            a: [
                "De MSB kan in een afbeelding niet worden overschreven",
                "De LSB maakt het bestand sneller op een netwerkkaart",
                "De LSB verandert de pixelkleur nauwelijks zichtbaar",
                "De MSB wordt al gebruikt voor de datum van de foto"
            ],
            correct: 2
        },
        {
            cat: "System Security",
            q: "V2: Waarom kan antivirussoftware een Hardware Trojan meestal niet vinden?",
            a: [
                "De manipulatie zit fysiek in de chip onder het OS",
                "De Trojan werkt alleen zolang het scherm uit staat",
                "Antivirus scant uitsluitend inkomend netwerkverkeer",
                "De Trojan verwijdert zichzelf direct na het starten"
            ],
            correct: 0
        },

        // Software Security (2)
        {
            cat: "Software Security",
            q: "V3: Waarom kan te veel invoer in C admin-rechten geven via buffer overflow?",
            a: [
                "De C-compiler schakelt bij fouten het inlogscherm uit",
                "Overtollige tekens overschrijven naastgelegen variabelen",
                "Te lange tekst wordt door C gezien als geldig wachtwoord",
                "Het werkgeheugen wist dan de opgeslagen wachtwoord-hash"
            ],
            correct: 1
        },
        {
            cat: "Software Security",
            q: "V4: Wat is het probleem als code `if invoer == \"Welkom123\"` gebruikt?",
            a: [
                "De gebruiker kan geen hoofdletters of cijfers gebruiken",
                "Het wachtwoord kan niet over HTTPS worden verstuurd",
                "De browser blokkeert deze code altijd via een firewall",
                "Het wachtwoord staat hardcoded als platte tekst in code"
            ],
            correct: 3
        },

        // Internet Security (2)
        {
            cat: "Internet Security",
            q: "V5: Waarom gebruikt TLS zowel asymmetrische als symmetrische encryptie?",
            a: [
                "Asymmetrisch versleutelt grote data; symmetrisch de headers",
                "Asymmetrisch wisselt de session key uit; symmetrisch is snel",
                "Asymmetrisch controleert het IP-adres; symmetrisch de poort",
                "Asymmetrisch werkt op mobiel; symmetrisch werkt op servers"
            ],
            correct: 1
        },
        {
            cat: "Internet Security",
            q: "V6: Welke aanval voorkomt een geldig CA-certificaat bij de TLS-handshake?",
            a: [
                "Een DDoS-aanval die de hele webserver overspoelt met data",
                "Een SQL-injectie die de klantgegevens uit een tabel haalt",
                "Een aanvaller die met een eigen public key een site nadoet",
                "Een brute-force-aanval die alle poorten van de server test"
            ],
            correct: 2
        },

        // Enterprise Security (2)
        {
            cat: "Enterprise Security",
            q: "V7: Een ziekenhuis verwerkt patiëntdata bij een spoedopname. Welke AVG-grondslag past?",
            a: [
                "Algemeen belang",
                "Vitaal belang",
                "Toestemming",
                "Overeenkomst"
            ],
            correct: 1
        },
        {
            cat: "Enterprise Security",
            q: "V8: Een ontevreden medewerker opent met eigen login geheime dossiers. Welke MITRE-techniek is dit?",
            a: [
                "Valid Accounts (T1078)",
                "Brute Force (T1110)",
                "Phishing (T1566)",
                "Network DoS (T1498)"
            ],
            correct: 0
        },

        // SQL-injectie (2)
        {
            cat: "SQL-injectie",
            q: "V9: Waarvoor gebruikt een aanvaller `UNION SELECT` bij een SQL-injectie?",
            a: [
                "Om het wachtwoord van een gebruiker direct te versleutelen",
                "Om twee verschillende databaseservers aan elkaar te linken",
                "Om de volledige login-pagina tijdelijk offline te schakelen",
                "Om data uit een andere tabel aan de uitvoer toe te voegen"
            ],
            correct: 3
        },
        {
            cat: "SQL-injectie",
            q: "V10: Waarom werkt `' OR 1=1 --` niet meer bij `WHERE user = ?`?",
            a: [
                "De invoer wordt puur als tekst gelezen, niet als SQL-code",
                "Het vraagteken weigert automatisch invoer met leestekens",
                "De database verwijdert streepjes voordat de query draait",
                "De server blokkeert direct elk account zonder beheerrecht"
            ],
            correct: 0
        },

        // Cryptografie (3)
        {
            cat: "Cryptografie",
            q: "V11: Welke drie eisen zijn nodig voor Perfect Secrecy bij een One-Time-Pad (OTP)?",
            a: [
                "Korte geheime sleutel, elke week vernieuwd, opgeslagen in CA",
                "Public en private key, gedeeld via HTTPS, met een lange salt",
                "Willekeurige sleutel, minstens zo lang als tekst, eenmalig",
                "Vaste verschuiving, geen klinkers gebruiken, en dubbele hash"
            ],
            correct: 2
        },
        {
            cat: "Cryptografie",
            q: "V12: Wat is het verschil tussen een salt en een pepper bij wachtwoord-hashes?",
            a: [
                "Salt versleutelt de verbinding; pepper versleutelt het bestand",
                "Salt zit per wachtwoord bij de hash; pepper staat buiten de DB",
                "Salt maakt wachtwoorden korter; pepper maakt hashes leesbaar",
                "Salt werkt alleen bij AES; pepper werkt alleen bij oudere DES"
            ],
            correct: 1
        },
        {
            cat: "Cryptografie",
            q: "V13: Welk CIA-onderdeel wordt bij cryptografie vaak vervangen door Authenticity?",
            a: [
                "Confidentiality",
                "Authorization",
                "Integrity",
                "Availability"
            ],
            correct: 3
        },

        // Basis E2 (2)
        {
            cat: "Basis (E2)",
            q: "V14: Een besmette server wordt direct losgekoppeld om schade te stoppen. Welke maatregel is dit?",
            a: [
                "Preventie",
                "Detectie",
                "Repressie",
                "Correctie"
            ],
            correct: 2
        },
        {
            cat: "Basis (E2)",
            q: "V15: Waarom kan de server bij end-to-end-encryptie een chatbericht niet meelezen?",
            a: [
                "Encryptie en decryptie gebeuren uitsluitend bij de eindpunten",
                "Het bericht wordt nooit via een centrale server doorgestuurd",
                "De server verwijdert het bericht al voordat het wordt verstuurd",
                "Het bericht wordt tijdens verzending omgezet naar een vaste hash"
            ],
            correct: 0
        }
    ]
};

// Schudt een kopie van een array in willekeurige volgorde (Fisher-Yates shuffle)
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Koppelt de willekeurig geschudde vragen aan de 15 vraagposities op het speelveld
function loadQuestionsForDifficulty(niveau) {
    const origineleLijst = vragenPerNiveau[niveau] || vragenPerNiveau.gemiddeld;
    const geschuddeLijst = shuffleArray(origineleLijst);

    questions = vraagPosities.map((pos, index) => {
        const vraagData = geschuddeLijst[index];
        const schoneVraagTekst = vraagData
            ? `V${index + 1}: ` + vraagData.q.replace(/^V\d+:\s*/, "")
            : "";

        return {
            index: index,
            x: pos.x,
            y: pos.y,
            w: pos.w,
            h: pos.h,
            active: Boolean(vraagData),
            hintUsed: false,
            cat: vraagData ? vraagData.cat : "",
            q: schoneVraagTekst,
            a: vraagData ? [...vraagData.a] : [],
            correct: vraagData ? vraagData.correct : 0
        };
    });
}

// Schudt een kopie van een array in willekeurige volgorde (Fisher-Yates shuffle)
function shuffleArray(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

// Koppelt de willekeurig geschudde vragen aan de 15 vraagposities op het speelveld
function loadQuestionsForDifficulty(niveau) {
    const origineleLijst = vragenPerNiveau[niveau] || vragenPerNiveau.gemiddeld;
    const geschuddeLijst = shuffleArray(origineleLijst);

    questions = vraagPosities.map((pos, index) => {
        const vraagData = geschuddeLijst[index];
        const schoneVraagTekst = vraagData
            ? `V${index + 1}: ` + vraagData.q.replace(/^V\d+:\s*/, "")
            : "";

        return {
            index: index,
            x: pos.x,
            y: pos.y,
            w: pos.w,
            h: pos.h,
            active: Boolean(vraagData),
            hintUsed: false,
            cat: vraagData ? vraagData.cat : "",
            q: schoneVraagTekst,
            a: vraagData ? [...vraagData.a] : [],
            correct: vraagData ? vraagData.correct : 0,
            answerHash: vraagData
                ? (vraagData.answerHash || hashAnswer(vraagData.q, vraagData.a[vraagData.correct]))
                : ""
        };
    });
}

// Maakt een onleesbare code van de vraag + het antwoord
function hashAnswer(vraagTekst, antwoordTekst) {
    const schoneVraag = vraagTekst.replace(/^V\d+:\s*/, "").trim();
    const input = "vwo4-geheim-93#" + schoneVraag + "|" + antwoordTekst.trim();
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < input.length; i++) {
        const ch = input.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

// Controleert of een gekozen antwoordknop overeenkomt met de opgeslagen hash
function isCorrectAnswer(qObj, ansText) {
    return hashAnswer(qObj.q, ansText) === qObj.answerHash;
}
