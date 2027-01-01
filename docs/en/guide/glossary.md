<script setup>
import ReferenceSearch from '../../.vitepress/theme/ReferenceSearch.vue'
</script>

# Glossary

Look up a term and follow the link for an example or setting.

<ReferenceSearch />

## Allowed and measured current {#draw}

Allowed current is the ceiling PG gives the charger. Measured current is what the car actually draws. A sent or released limit does not prove the car has started.

[Charging paused – why isn’t my car charging?](./charging-paused.md)

## Ampere (A) {#amps}

Ampere measures current. The power it represents depends on voltage and phases, among other factors. PG’s allowed current is a ceiling. Measured current is what the device actually draws.

[How do I set up EV charging?](./charging.md)

## Charge now {#charge-now}

Charge now requests an override, while household limits and other charging protections still apply. Choose the same charger or “All chargers” when starting and cancelling in Flow. Turn off a Home request on Home.

[How do I set up EV charging?](./charging.md)

## Charge plan {#plan}

Choose a deadline and duration. PG counts back from the deadline when price control is off and selects the cheapest periods before it when on.

[How do I set up EV charging?](./charging.md)

## Charging complete {#finished}

A charger can confirm that a session has finished. If a time appears, it shows when Power Guard registered the message. Check the car for its actual battery level.

[Charging paused – why isn’t my car charging?](./charging-paused.md)

## Energy (kWh) {#energy}

Energy describes consumption over time. For example, 1 kW for one hour equals 1 kWh. A charging-energy target is different from a current limit.

[Add widgets and check energy history](./widgets.md)

## Hourly and quarter-hour budgets {#budget}

PG evaluates capacity for the selected control period. Available power now and a fixed power target can differ. This does not automatically change your grid operator’s billing model.

[Keep consumption within your power limit](./power.md)

## Norgespris {#norgespris}

The fixed electricity agreement must be considered with grid tariff and tax basis. PG’s wizard lets customers confirm the agreement and compare the price basis.

[Set up electricity prices and grid charges](./prices.md)

## Phases and phase learning {#phases}

Power Guard uses the confirmed phase count to calculate charging power. It also needs fresh readings to confirm current draw. The phase setting only affects the calculation.

[How do I set up Easee?](./easee.md)

## Power (W / kW) {#power}

Power shows the rate of electricity use right now. 1 kW equals 1,000 W.

[Keep consumption within your power limit](./power.md)

## Reserved capacity {#reserve}

Reserved capacity accounts for load that may arrive. An external reservation does not give PG direct control of the external device.

[How Power Guard decides](./decisions.md)

## Safe recovery {#recovery}

A separate hot-water feature after a long pause, with a selected maximum off-time and confirmation requirements. It does not guarantee a measured water temperature.

[Set up hot water with Høiax or a relay](./hot-water.md)

## Save more {#save}

An optional hot-water price strategy. It can consider smaller differences in published prices. Estimated savings, maximum off-time and other protections still apply.

[Set up hot water with Høiax or a relay](./hot-water.md)

## Temperature holds and room pauses {#hold}

A hold applies to one thermostat’s temperature. A room pause applies to PG-controlled heating in that exact Homey room. On resume, Power Guard checks whether heating is needed.

[Create and copy a heating plan](./heating.md)

## Temperature profile {#profile}

A set of desired temperatures, such as Home, Night, Away or Holiday. Opening or editing a profile does not activate it.

[Create and copy a heating plan](./heating.md)

## Unknown or old measurements {#readings}

Missing or stale observations are not confirmed zero. Check source and timestamp before comparing numbers or interpreting a device as off.

[How do I choose a primary and backup meter?](./meter.md)
