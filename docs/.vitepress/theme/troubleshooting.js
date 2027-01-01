export const questions = {
  "root": {
    "no": {
      "title": "Hva trenger du hjelp med?",
      "options": [
        [
          "Lading kommer ikke i gang",
          "charging"
        ],
        [
          "Varmtvannet venter",
          "water"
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
          "Charging does not start",
          "charging"
        ],
        [
          "Hot water is waiting",
          "water"
        ],
        [
          "Understand electricity consumption",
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
      "title": "Hva vil du forstå?",
      "options": [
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
      "title": "What would you like to understand?",
      "options": [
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
        ]
      ]
    }
  }
}

export const answers = {
  "capacity": {
    "guide": "decisions#example",
    "no": {
      "title": "Kapasitet må vurderes før lading kan økes.",
      "text": "PG må ha plass til lading innen husets effekt- og eventuelle fasegrenser. Se Styringsoversikt for den aktuelle begrensningen. En lav pris betyr ikke automatisk ledig kapasitet.",
      "route": "Mer → Styringsoversikt"
    },
    "en": {
      "title": "Capacity must be checked before charging can increase.",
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
  }
}
