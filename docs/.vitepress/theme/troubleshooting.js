export const questions = {
  "root": {
    "no": {
      "title": "Hva trenger du hjelp med?",
      "options": [
        [
          "Bilen lader ikke",
          "charging"
        ],
        [
          "Det er kaldt i huset",
          "heat"
        ],
        [
          "Jeg har ikke varmtvann",
          "water"
        ],
        [
          "Jeg mangler strømpriser",
          "prices"
        ],
        [
          "Batteriprosenten er feil",
          "battery"
        ],
        [
          "Jeg vil forstå strømforbruket",
          "usage"
        ],
        [
          "Jeg vil sette opp en funksjon",
          "setup"
        ]
      ]
    },
    "en": {
      "title": "What do you need help with?",
      "options": [
        [
          "My car isn’t charging",
          "charging"
        ],
        [
          "My home is cold",
          "heat"
        ],
        [
          "I have no hot water",
          "water"
        ],
        [
          "Electricity prices are missing",
          "prices"
        ],
        [
          "The battery reading is wrong",
          "battery"
        ],
        [
          "Understand electricity use",
          "usage"
        ],
        [
          "Set up a feature",
          "setup"
        ]
      ]
    }
  },
  "charging": {
    "no": {
      "title": "Hva står på ladekortet?",
      "options": [
        [
          "Venter på ledig effekt",
          "capacity"
        ],
        [
          "Venter på ladeplan eller pris",
          "plan"
        ],
        [
          "Ferdig ladet",
          "finished"
        ],
        [
          "Jeg vet ikke / noe annet",
          "chargingOther"
        ]
      ]
    },
    "en": {
      "title": "What does the charger card say?",
      "options": [
        [
          "Waiting for available power",
          "capacity"
        ],
        [
          "Waiting for plan or price",
          "plan"
        ],
        [
          "Charging complete",
          "finished"
        ],
        [
          "Not sure / something else",
          "chargingOther"
        ]
      ]
    }
  },
  "water": {
    "no": {
      "title": "Hva ser du på berederkortet?",
      "options": [
        [
          "Berederen varmer ikke eller viser 0 W",
          "coldWater"
        ],
        [
          "Forskjellen på prisstrategiene",
          "savings"
        ],
        [
          "Gjenoppvarming og maksimal av-tid",
          "recovery"
        ],
        [
          "Reléet slår ikke inn igjen",
          "relay"
        ]
      ]
    },
    "en": {
      "title": "What do you see on the heater card?",
      "options": [
        [
          "The heater is off or shows 0 W",
          "coldWater"
        ],
        [
          "Difference between price strategies",
          "savings"
        ],
        [
          "Recovery and maximum off-time",
          "recovery"
        ],
        [
          "The relay is not switching back on",
          "relay"
        ]
      ]
    }
  },
  "usage": {
    "no": {
      "title": "Hva sammenligner du?",
      "options": [
        [
          "Husmåler og summen av enhetene",
          "meterSum"
        ],
        [
          "Tillatt effekt og faktisk forbruk",
          "measured"
        ],
        [
          "Effekttariff og budsjett",
          "budget"
        ]
      ]
    },
    "en": {
      "title": "What are you comparing?",
      "options": [
        [
          "Household meter and device sum",
          "meterSum"
        ],
        [
          "Allowed power and actual draw",
          "measured"
        ],
        [
          "Capacity tariff and budget",
          "budget"
        ]
      ]
    }
  },
  "setup": {
    "no": {
      "title": "Hva vil du sette opp?",
      "options": [
        [
          "Ladeplan for bilen",
          "plan"
        ],
        [
          "Norgespris og nettleie",
          "norgespris"
        ],
        [
          "Varmeplan for rommene",
          "heatPlan"
        ],
        [
          "Flow eller widget",
          "flowSetup"
        ],
        [
          "Homey API-nøkkel",
          "access"
        ]
      ]
    },
    "en": {
      "title": "What would you like to set up?",
      "options": [
        [
          "A charge plan for the car",
          "plan"
        ],
        [
          "Norgespris and grid tariff",
          "norgespris"
        ],
        [
          "Room heating plans",
          "heatPlan"
        ],
        [
          "A Flow or widget",
          "flowSetup"
        ],
        [
          "Homey API key",
          "access"
        ]
      ]
    }
  },
  "heat": {
    "no": {
      "title": "Hvor mangler du varme?",
      "options": [
        [
          "I ett rom, for eksempel på badet",
          "oneRoom"
        ],
        [
          "I flere rom samtidig",
          "manyRooms"
        ],
        [
          "Når jeg kommer hjem fra ferie",
          "afterHoliday"
        ]
      ]
    },
    "en": {
      "title": "Where is it cold?",
      "options": [
        [
          "In one room, such as the bathroom",
          "oneRoom"
        ],
        [
          "In several rooms",
          "manyRooms"
        ],
        [
          "When I return from holiday",
          "afterHoliday"
        ]
      ]
    }
  },
  "battery": {
    "no": {
      "title": "Hvor ser du feil prosent?",
      "options": [
        [
          "Homey viser mer enn ladeplanen",
          "pgBattery"
        ],
        [
          "Også i bilappen i Homey",
          "carBattery"
        ],
        [
          "Jeg sender prosenten via Flow",
          "viaFlow"
        ]
      ]
    },
    "en": {
      "title": "Where is the reading wrong?",
      "options": [
        [
          "Homey is more up to date than the plan",
          "pgBattery"
        ],
        [
          "In the car app in Homey too",
          "carBattery"
        ],
        [
          "I send the percentage through a Flow",
          "viaFlow"
        ]
      ]
    }
  },
  "prices": {
    "no": {
      "title": "Hva mangler?",
      "options": [
        [
          "Prisgrafen er tom",
          "chart"
        ],
        [
          "Nettleien eller totalprisen",
          "tariff"
        ],
        [
          "Jeg finner ikke prisenheten",
          "source"
        ]
      ]
    },
    "en": {
      "title": "What is missing?",
      "options": [
        [
          "The chart is empty",
          "chart"
        ],
        [
          "Grid charges or the total price",
          "tariff"
        ],
        [
          "I can’t find the price device",
          "source"
        ]
      ]
    }
  }
}

export const answers = {
  "capacity": {
    "guide": "overview#capacity",
    "no": {
      "title": "Sjekk hvor mye effekt bilen mangler.",
      "text": "PG må ha plass til lading innen husets effekt- og eventuelle fasegrenser. Se Styringsoversikt for den aktuelle begrensningen. En lav pris betyr ikke automatisk ledig kapasitet.",
      "route": "Mer → Styringsoversikt"
    },
    "en": {
      "title": "Check how much more power the car needs.",
      "text": "PG needs room within household power and any phase limits. Check Control overview for the current limitation. A low price does not automatically mean spare capacity.",
      "route": "More → Control overview"
    }
  },
  "plan": {
    "guide": "charging",
    "no": {
      "title": "Begynn med planen for denne bilen.",
      "text": "Kontroller ladebehov, frist og prisstyring. Ved valgt ladetid uten prisstyring venter PG til beregnet start.",
      "route": "Lader → Ladeplan"
    },
    "en": {
      "title": "Start with the plan for this car.",
      "text": "Check charging need, deadline and price control. With a duration and no price control, PG waits for the planned start.",
      "route": "Charger → Charge plan"
    }
  },
  "finished": {
    "guide": "charging-paused",
    "no": {
      "title": "Sjekk bilens egen ladegrense.",
      "text": "Laderen kan melde ferdig selv om bilen har stoppet på en lavere grense. Sammenlign målet i bilen med ladeplanen. Klokkeslettet på kortet viser når Power Guard registrerte meldingen.",
      "route": "Hjem → Ladekort"
    },
    "en": {
      "title": "Check the car’s own limit.",
      "text": "The charger can report a finished session even if the car stopped at a lower target. Compare the target in the car with the charge plan. The time on the card shows when Power Guard recorded the message.",
      "route": "Home → Charger card"
    }
  },
  "chargingOther": {
    "guide": "charging#kontroller-eller-test-oppsettet",
    "englishGuide": "charging#inspect-or-test-the-setup",
    "no": {
      "title": "Finn den registrerte årsaken først.",
      "text": "Styringsoversikt og Hendelseslogg kan vise hva PG venter på. Kontroll av ladeoppsett leser konfigurasjonen. Den separate aktive ladetesten sender kommandoer.",
      "route": "Mer → Styringsoversikt"
    },
    "en": {
      "title": "Find the recorded reason first.",
      "text": "Control overview and Event log can explain what PG is waiting for. Charger setup inspection reads configuration. The separate active test sends commands.",
      "route": "More → Control overview"
    }
  },
  "savings": {
    "guide": "prices#details",
    "no": {
      "title": "Du velger hvor bredt prisstyringen skal lete.",
      "text": "Under Avanserte prisregler → Varmtvann → Finjuster velger du Hopp over pristopper eller Spar mer. Spar mer er standard for nye Høiax-beredere via myUplink og vurderer også mindre prisforskjeller. Begge følger maksimal av-tid, forventet lønnsomhet og øvrige vern.",
      "route": "Varme → Varmtvann → Prisstyring"
    },
    "en": {
      "title": "Choose how widely price control should search.",
      "text": "Choose Skip price peaks or Save more under Advanced price rules → Hot water → Fine-tune. Save more is the default for new Høiax tanks via myUplink and considers smaller differences too. Both follow maximum off-time, estimated savings and other protections.",
      "route": "Heat → Hot water → Price control"
    }
  },
  "recovery": {
    "guide": "hot-water#velg-prisstyring-og-tider",
    "englishGuide": "hot-water#choose-price-control-and-timing",
    "no": {
      "title": "Gjenoppvarming er et eget valg.",
      "text": "Prispauser, sikker gjenoppvarming og planlagt oppvarming styres hver for seg. Null watt beviser ikke at vannet er varmt. Effekt- og fasegrensene gjelder fortsatt.",
      "route": "Varme → Varmtvann"
    },
    "en": {
      "title": "Recovery is an independent choice.",
      "text": "Price pauses, safe recovery and scheduled heating are separate controls. Zero watts do not prove hot water. Power and phase limits still apply.",
      "route": "Heat → Hot water"
    }
  },
  "relay": {
    "guide": "hot-water#bereder-via-rele",
    "englishGuide": "hot-water#water-heater-with-a-relay",
    "no": {
      "title": "Uavklart gjeninnkobling må kontrolleres.",
      "text": "Se rapportert På/Av og tilgjengelighet i Homey. PG følger opp gjeninnkoblingen og kan sperre nye automatiske utkoblinger til den er bekreftet.",
      "route": "Varme → Varmtvann"
    },
    "en": {
      "title": "Unconfirmed relay restoration needs checking.",
      "text": "Check reported On/Off and availability in Homey. PG follows up restoration and can block new automatic cuts until it is confirmed.",
      "route": "Heat → Hot water"
    }
  },
  "meterSum": {
    "guide": "widgets#history",
    "no": {
      "title": "Husmåleren får også med utstyr utenfor Power Guard.",
      "text": "Summen av enhetene kan avvike fra husmåleren. Enkelte verdier er anslag eller har en annen alder. Ukjent forbruk vises ikke som en bekreftet nullverdi.",
      "route": "Enheter → Forbruk"
    },
    "en": {
      "title": "The meter includes loads outside Power Guard.",
      "text": "The device sum can differ from the household meter. Some values are estimates or have a different age. Unknown consumption is not confirmed zero.",
      "route": "Devices → Consumption"
    }
  },
  "measured": {
    "guide": "overview",
    "no": {
      "title": "Tillatt effekt er en grense. Målt er faktisk forbruk.",
      "text": "En tillatt økning betyr ikke at bilen har begynt å bruke strømmen. Sammenlign verdier med samme kilde og tidspunkt.",
      "route": "Mer → Styringsoversikt"
    },
    "en": {
      "title": "Allowed power is a ceiling. Measured power is actual draw.",
      "text": "A permitted increase does not mean the car has started using it. Compare readings with the same source and timestamp.",
      "route": "More → Control overview"
    }
  },
  "budget": {
    "guide": "power",
    "no": {
      "title": "Sjekk hvilken periode du ser på.",
      "text": "Time- eller kvartersbudsjettet styrer tilgjengelig kapasitet. Historikk og TOP3 beskriver tidligere forbruk. Valgt styringsperiode endrer ikke automatisk nettleverandørens fakturering.",
      "route": "Mer → Power Guard-oppsett"
    },
    "en": {
      "title": "The current budget differs from historical peaks.",
      "text": "Hourly or quarter-hour budgets govern capacity. History and TOP3 describe earlier consumption. A control-period choice does not automatically change grid billing.",
      "route": "More → Power Guard setup"
    }
  },
  "norgespris": {
    "guide": "prices#bruk-norgespris",
    "englishGuide": "prices#use-norgespris",
    "no": {
      "title": "Bekreft avtalen og prisgrunnlaget.",
      "text": "Veiviseren sammenligner fastpris og nettleiegrunnlag. Norgespris for strøm betyr ikke nødvendigvis lik totalpris gjennom hele døgnet.",
      "route": "Mer → Priser og nettleie"
    },
    "en": {
      "title": "Confirm the agreement and price basis.",
      "text": "The wizard compares fixed electricity price and the grid-tariff basis. Norgespris does not necessarily mean an identical total price throughout the day.",
      "route": "More → Prices and grid tariff"
    }
  },
  "heatPlan": {
    "guide": "heating",
    "no": {
      "title": "Velg felles ukeplan eller romplaner.",
      "text": "Bare den valgte metoden kjører. Bytte av metode sletter ikke den andre planen. Tilstedeværelse, individuelle hold, prisvalg og effektvern kan påvirke resultatet.",
      "route": "Varme → Varmeplan"
    },
    "en": {
      "title": "Choose a shared weekly plan or room plans.",
      "text": "Only the selected method runs. Switching methods retains the other plan. Presence, individual holds, price choices and power protection can affect the result.",
      "route": "Heat → Heating plan"
    }
  },
  "flowSetup": {
    "guide": "flow-cards",
    "no": {
      "title": "Finn kortet ut fra det du vil oppnå.",
      "text": "Bruk kortlisten for å lage en automatikk. Vil du se effekt, pris eller forbruk på et dashbord, åpner du veiledningen for widgeter.",
      "route": "Homey → Flow"
    },
    "en": {
      "title": "Find the card for what you want to achieve.",
      "text": "Use the card list for automations. To see power, prices or consumption on a dashboard, open the widget guide.",
      "route": "Homey → Flow"
    }
  },
  "oneRoom": {
    "guide": "heating#resume",
    "no": {
      "title": "Sammenlign målt og valgt temperatur.",
      "text": "Sjekk temperaturen i aktiv profil og om rommet har en egen plan, rompause eller overstyring. Trykk på termostaten i Styringsoversikt hvis den venter.",
      "route": "Varme → Temperaturer"
    },
    "en": {
      "title": "Compare actual and target temperatures.",
      "text": "Check the active profile and look for a room schedule, pause or override. If the thermostat is waiting, select it in Control overview.",
      "route": "Heat → Temperatures"
    }
  },
  "manyRooms": {
    "guide": "troubleshooting#det-blir-ikke-varmt",
    "englishGuide": "troubleshooting#heating-doesn-t-come-on",
    "no": {
      "title": "Sjekk aktiv profil først.",
      "text": "Se om Ferie, Borte eller Natt gjelder. Åpne Styringsoversikt og sjekk om effektgrensen eller et vern holder igjen varmen.",
      "route": "Hjem → Aktiv modus"
    },
    "en": {
      "title": "Check the active profile first.",
      "text": "Look for Holiday, Away or Night. Open Control overview to check whether a power limit or protection is delaying heating.",
      "route": "Home → Active mode"
    }
  },
  "afterHoliday": {
    "guide": "holiday#hvis-varmen-uteblir",
    "englishGuide": "holiday#if-heating-does-not-start",
    "no": {
      "title": "Kontroller tidspunktet for hjemkomst.",
      "text": "Sjekk dato, klokkeslett og valgte rom. Se etter planlagt start og om Ferie fortsatt er aktiv.",
      "route": "Varme → Forvarming"
    },
    "en": {
      "title": "Check your planned arrival.",
      "text": "Verify the date, time and selected rooms. Check the planned start and whether Holiday is still active.",
      "route": "Heat → Preheating"
    }
  },
  "coldWater": {
    "guide": "hot-water#hvis-vvb-ikke-varmer",
    "englishGuide": "hot-water#if-the-water-stays-cold",
    "no": {
      "title": "Sjekk om berederen venter eller er avslått.",
      "text": "Se etter prispause eller effektbegrensning. Kontroller rapportert program for Høiax eller av/på-status for releet i Homey. Null watt alene forteller ikke om vannet er varmt.",
      "route": "Varme → Varmtvann"
    },
    "en": {
      "title": "Check whether the heater is waiting or off.",
      "text": "Look for a price pause or power limit. Check the reported Høiax program or the relay status in Homey. Zero watts alone cannot tell you if the water is hot.",
      "route": "Heat → Hot water"
    }
  },
  "pgBattery": {
    "guide": "charging#battery-updates",
    "no": {
      "title": "PG leser normalt hvert kvarter under lading.",
      "text": "Når bilen er batterikilde, kan verdien derfor ligge etter Homey. Sjekk alderen under Ladedata og at riktig bil er valgt i Ladeplan.",
      "route": "Lader → Ladedata"
    },
    "en": {
      "title": "PG normally checks every 15 minutes while charging.",
      "text": "With a car as the source, the plan can lag behind Homey. Check the reading age in Charging data and the selected car in Charge plan.",
      "route": "Charger → Charging data"
    }
  },
  "carBattery": {
    "guide": "flows#battery",
    "no": {
      "title": "Begynn med bilappen.",
      "text": "Hvis verdien er gammel i Homey, kan PG lese samme prosent igjen. Har bilappen en handling for å hente ny status, kan du bruke én Flow per bil.",
      "route": "Homey → Enheter → bilen"
    },
    "en": {
      "title": "Start with the car app.",
      "text": "If Homey has an old reading, PG may read the same value again. If the app offers a status refresh action, you can use one Flow per car.",
      "route": "Homey → Devices → car"
    }
  },
  "viaFlow": {
    "guide": "flows#battery-report",
    "no": {
      "title": "Kontroller taggen og laderen.",
      "text": "Velg Batteri via Flow i ladeplanen. Kontroller at Flowen rapporterer batteriprosenten til riktig lader. PG får verdien når Flowen kjører.",
      "route": "Lader → Ladeplan → Batterikilde"
    },
    "en": {
      "title": "Check the tag and charger.",
      "text": "Select Battery via Flow in the plan. Check that the Flow reports the percentage to the right charger. PG receives it when the Flow runs.",
      "route": "Charger → Charge plan → Battery source"
    }
  },
  "chart": {
    "guide": "prices#hvis-prisdata-mangler",
    "englishGuide": "prices#if-price-data-is-missing",
    "no": {
      "title": "Trykk Oppdater under Strømpris.",
      "text": "Se om priskilden i Homey har verdier for dagens timer eller kvarter. Sjekk deretter valgt kilde i PG.",
      "route": "Hjem → Strømpris"
    },
    "en": {
      "title": "Refresh the price chart.",
      "text": "Check whether the source in Homey has prices for today’s hours or quarters. Then check the selected source in PG.",
      "route": "Home → Electricity price"
    }
  },
  "tariff": {
    "guide": "prices#legg-til-nettleie-en-gang",
    "englishGuide": "prices#include-grid-charges-once",
    "no": {
      "title": "Sjekk hva priskilden inkluderer.",
      "text": "Kontroller nettavtale og avgifter. Legg bare til kostnader som mangler hos priskilden, og se etter en forespørsel om bekreftelse.",
      "route": "Mer → Priser og nettleie → Nettleie"
    },
    "en": {
      "title": "Check what the source includes.",
      "text": "Review the grid tariff and taxes. Only add costs missing from the source and look for a confirmation request.",
      "route": "More → Prices and grid tariff"
    }
  },
  "source": {
    "guide": "prices#velg-priskilde",
    "englishGuide": "prices#choose-a-price-source",
    "no": {
      "title": "Sjekk kilden i Homey.",
      "text": "Bruker du Power by the Hour, må prisenheten ligge på samme Homey. For Homey Energy, kontroller strømavtale og prisområde.",
      "route": "Mer → Priser og nettleie"
    },
    "en": {
      "title": "Check your source in Homey.",
      "text": "For Power by the Hour, the price device needs to be on the same Homey. For Homey Energy, check the contract and price area.",
      "route": "More → Prices and grid tariff"
    }
  },
  "access": {
    "guide": "notifications#api-key",
    "no": {
      "title": "Åpne my.homey.app og velg riktig Homey.",
      "text": "Velg Innstillinger → API-nøkler → Ny API-nøkkel. Gi bare nødvendig tilgang og lagre nøkkelen i PG. Del aldri nøkkelen med support.",
      "route": "Mer → Power Guard-oppsett → Felles Homey API-nøkkel"
    },
    "en": {
      "title": "Open my.homey.app and select your Homey.",
      "text": "Go to Settings → API Keys → New API Key. Grant only the permissions you need and save the key in PG. Never share the key with support.",
      "route": "More → Power Guard setup → Shared Homey API key"
    }
  }
}
