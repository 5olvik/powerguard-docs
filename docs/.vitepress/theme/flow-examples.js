// [[value]] is a selected field. [[#value]] is a tag from the trigger.
const pg = (no, en) => ({ icon: 'pg', source: ['Power Guard', 'Power Guard'], text: [no, en] })
const car = ['Bilapp', 'Car app']
const windowSensor = ['Stuevindu', 'Living room window']
const light = ['Arbeidslys', 'Work light']
const modeChange = pg('Modus endret', 'Mode changed')

export const examples = {
  battery: {
    title: ['Batteri via Flow', 'Battery via Flow'],
    when: { icon: 'car', source: car, text: ['Batterinivået ble endret', 'Battery level changed'] },
    then: [pg('Rapporter [[#Batterinivå]]% batteri for [[Garasje]]', 'Report [[#Battery level]]% battery for [[Garage]]')]
  },
  home: {
    title: ['Varme på badet', 'Bathroom heating'],
    when: modeChange,
    and: pg('Aktiv temperaturprofil er [[Hjemme]]', 'Active temperature profile is [[Home]]'),
    then: [pg('Sett [[Bad]] til [[22]] °C i [[60]] minutter', 'Set [[Bathroom]] to [[22]] °C for [[60]] minutes')]
  },
  away: {
    title: ['Tilbake til profilen', 'Resume the profile'],
    when: modeChange,
    and: pg('Aktiv temperaturprofil er [[Borte]]', 'Active temperature profile is [[Away]]'),
    then: [pg('Gjenoppta automatisk styring av [[Bad]]', 'Resume automatic control for [[Bathroom]]')]
  },
  open: {
    title: ['Åpent vindu', 'Open window'],
    when: { icon: 'window', source: windowSensor, text: ['Vinduet ble åpnet', 'Window opened'] },
    then: [pg('Pause varmen i [[Stue]]', 'Pause heating in [[Living room]]')]
  },
  closed: {
    title: ['Lukket vindu', 'Closed window'],
    when: { icon: 'window', source: windowSensor, text: ['Vinduet ble lukket', 'Window closed'] },
    then: [pg('Gjenoppta varmen i [[Stue]]', 'Resume heating in [[Living room]]')]
  },
  reserve: {
    title: ['Reserver effekt', 'Reserve power'],
    when: { icon: 'switch', source: ['Veggknapp', 'Wall button'], text: ['Knappen ble trykket', 'Button pressed'] },
    then: [pg('Reserver [[300]] W til [[Arbeidslys]] i [[30]] minutter', 'Reserve [[300]] W for [[Work light]] for [[30]] minutes')]
  },
  ready: {
    title: ['Vent på klarsignal', 'Wait for capacity'],
    when: pg('Reservert kapasitet til [[Arbeidslys]] er klar', 'Reserved capacity for [[Work light]] is ready'),
    then: [
      { icon: 'light', source: light, text: ['Slå på', 'Turn on'] },
      { icon: 'light', source: light, text: ['Slå av', 'Turn off'], delay: ['Etter 10 min', 'After 10 min'] }
    ]
  },
  release: {
    title: ['Frigi effekt', 'Release power'],
    when: { icon: 'light', source: light, text: ['Ble slått av', 'Turned off'] },
    then: [pg('Frigi reservasjon [[Arbeidslys]]', 'Release reservation [[Work light]]')]
  }
}
