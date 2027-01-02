<script setup>
import ReferenceSearch from '../../.vitepress/theme/ReferenceSearch.vue'
</script>

# All Power Guard Flow cards

Find a card by name or purpose. **When** starts a Flow, **And** checks a condition and **Then** performs an action. The last group lists older cards you may see in saved Flows.

[Refresh the car battery reading](./flows.md#battery) · [Try two Flows for a thermostat](./flows.md#control-one-thermostat-with-two-flows) · [Control a charger](./charging.md#charging-via-flow)

<ReferenceSearch />

## WHEN – triggers {#when}

### Power limit exceeded {#when-1}

Signals consumption above the current power limit.

### Mitigation applied to a device {#when-2}

PG has reduced a device. Use its device tag for your notification.

### Mitigation cleared {#when-3}

PG has released a restriction. This does not prove measured consumption has resumed.

### Mode changed {#when-4}

Runs when the temperature profile changes. Use “Active temperature profile is” under AND to match a specific profile.

### Charger current should change {#when-5}

Send the Current (A) tag to the selected charger. Check Command ID and expiry in the bridge.

### Charger should pause {#when-6}

Apply supported pause to the charger identified by Charger name.

### Charger should resume {#when-7}

Apply supported start with Starting current (A). Reject an expired command.

### Power Guard requests a battery update {#when-8}

**1.4.27 preview.** Select a car and minutes (default 60). Choose the refresh action for the same car under **Then**. [One Flow per car](./flows.md#battery) follows the car when you change chargers in PG. See also [Battery via Flow](./flows.md#battery-report) and [the older card in 1.4.26](./flows.md#battery-legacy).

### Charging plan calculated {#when-9}

Use Planned hours and Next start in a notification or overview.

### Energy price level changed {#when-10}

React to a shared price-level change, including Unknown.

### Energy-controlled load changed {#when-11}

React to a change from price-controlled heat/DHW control.

### Hot-water recovery deferred {#when-12}

DHW recovery must wait. The card does not force heating on.

### All devices exhausted — still over limit {#when-13}

PG has no further eligible loads to reduce while consumption remains over the limit.

### Capacity for an external load is ready {#when-14}

Start the external load only after the ready signal for the same reservation name. [See the Flow that turns on the light](./flows.md#reserve-ready).

## AND – conditions {#and}

### Energy price level is {#and-1}

Test Cheap, Normal, Expensive or Unknown from current price evidence.

### Heat price control is enabled {#and-2}

Test whether heating price control is active. Select actual thermostats under Temperaturess.

### Hot-water price control is enabled {#and-3}

Test whether DHW price control is enabled.

### A hot-water price peak is active {#and-4}

Test whether at least one water heater has an active planned price pause under its selected strategy.

### Power Guard is enabled {#and-5}

Test PG’s main enable switch.

### Power is over limit {#and-6}

Test present consumption against the current power limit.

### Current hour is a planned charge hour {#and-7}

Test the shared manual charging plan for your own external charging Flows.

### Active temperature profile is {#and-8}

Search for a standard or custom temperature profile. Only the exact profile matches.

## THEN – actions {#then}

### Evaluate energy control now {#then-1}

Request another evaluation. Current settings and protections still apply.

### Set energy orchestrator {#then-2}

Enable/disable the energy coordinator’s heat/DHW automation. This is not PG’s main switch.

### Set hot-water price control {#then-3}

Enable/disable price control for configured water heaters. Heating choices are retained.

### Override price control for heater {#then-4}

Temporarily remove the price adjustment for one heater. Power protection applies.

### Set temporary heater temperature {#then-5}

Apply a chosen temperature to one thermostat for the selected minutes. [Set the bathroom to 22 °C for an hour](./flows.md#control-one-thermostat-with-two-flows).

### Hold thermostat temperature {#then-6}

Hold one thermostat at a chosen temperature until automatic control resumes.

### Resume automatic control for heater {#then-7}

Clear the temperature hold and let PG recalculate the setpoint. [End the override when you leave](./flows.md#control-one-thermostat-with-two-flows).

### Heat hot water now {#then-8}

Request heating of the chosen water heater for a duration. Capacity/protection can cause waiting.

### Set Power Guard {#then-9}

Turn main control on or off. Disabling PG does not stop all devices.

### Set temperature profile {#then-10}

Choose a standard profile or one saved under Heat. Renaming a profile preserves the selection. If you delete it, select a replacement in the Flow.

### Reset statistics {#then-11}

Clears the power buffer, over-limit counters and in-memory mitigation history. Does not delete energy history.

### Report current power consumption {#then-12}

Report a new actual household watt reading. Do not resubmit an old value as fresh.

### Suspend HAN missing-data protection {#then-13}

Temporarily suspend missing-HAN-data protection for 1–60 minutes. It does not bypass all other protections.

### Report charging power and optional current {#then-14}

Report actual watts and optionally simultaneously measured amperes, including zero when stopping.

### Report charging power in watts {#then-15}

Report actual watts without amperes. Use the charger’s Power tag and also report zero.

### Report EV connection status {#then-16}

Report actual cable state for a Flow-controlled charger.

### Report EV battery level {#then-17}

Send the actual percentage to a charger using **Battery via Flow**. [How to use the percentage tag](./flows.md#battery-report).

### Report remaining charging time {#then-18}

Send the car app’s estimate in whole minutes to the selected charger. Each report replaces the previous estimate. PG counts down while charging and keeps the deadline. Zero means no charging time remains. Unplugging restores the saved plan.

### Set active car for charger {#then-19}

Change usable capacity and target when cars share a charger. Supply a new percentage for the selected car.

### Set Heat Plan {#then-20}

Enable or disable your selected weekly schedule or room schedules. Your plans are preserved.

### Plan charging hours {#then-21}

Choose 1–24 hours and an HH:MM deadline for the shared manual plan. Use Charger → Charge plan for individual cars.

### Pause charging until {#then-22}

Set a manual pause for the selected charger until the chosen clock time.

### Charge now {#then-23}

Choose one charger or “All chargers”. “Until unplugged” lasts until disconnection or cancellation. “Until the next charging start” restores the plan when PG detects a new charging session. Charging protections still apply.

### Cancel Charge now {#then-24}

Choose the same charger or “All chargers” as at start. “All chargers” clears only the shared override. Turn off requests from Home on Home.

### Reserve power for an external load {#then-25}

Reserve capacity for a named load for a set time. Wait for the ready signal. [See all three Flows](./flows.md#reserve).

### Release an external load reservation {#then-26}

Release only the named reservation. PG does not stop the external load. [Release when the light is off](./flows.md#reserve-release).

### Pause room heating {#then-27}

Pause PG thermostats in the selected Homey room. [See the window Flows](./heating.md#window).

### Resume room heating {#then-28}

End the room pause and reassess heat demand. [Wait until all windows are closed](./heating.md#window).

## Older cards in saved Flows {#legacy}

### EV battery level is overdue for an update {#legacy-20}

Available in 1.4.26. Choose When plugged in or During charging. Saved Flows still work in 1.4.27. [Move from two Flows to one](./flows.md#battery-legacy).

### Power target changed {#legacy-1}

Retired power-target event. It is not a temperature-profile trigger and the fixed target does not emit it.

### Power Guard requests a Høiax program {#legacy-2}

Retired. Use “Control with Power Guard” in Hot water.

### Power target is {#legacy-3}

Compatibility: the fixed power target is 100%. This does not select a heating profile.

### Active mode is {#legacy-4}

Still checks standard profiles in saved Flows. Use “Active temperature profile is” for custom profiles.

### Retired: shared heating price control {#legacy-5}

Retired shared choice. The action returns an error directing you to per-thermostat price control. Replace it in existing Flows.

### Enable Power Guard {#legacy-6}

Enable PG’s main control.

### Disable Power Guard {#legacy-7}

Pause PG’s main control. It does not physically switch every load off.

### Set power target {#legacy-8}

Retired power target. The action changes no settings. Use “Set temperature profile” for heating.

### Set mode {#legacy-9}

Still selects standard profiles in saved Flows. Use “Set temperature profile” for custom profiles.

### Enable Heat Plan {#legacy-10}

Older card that still enables Heat Plan. Use “Set Heat Plan” in new Flows.

### Enable Heat Plan {#legacy-11}

Enable the selected heating-plan method. Room/shared plan contents are retained.

### Disable Heat Plan {#legacy-12}

Disable Heat Plan using a plan selection. It does not delete the plan.

### Disable Heat Plan {#legacy-13}

Disable Heat Plan without a plan argument. It does not delete the plan.

### Charge now regardless of price {#legacy-14}

Enable the global Flow Charge now override. It is a different source from the Home button.

### Cancel 'Charge now' {#legacy-15}

Cancel the global Flow Charge now override.

### Charge now — select charger {#legacy-16}

Enable a Flow override for one charger. It does not replace an active Home button.

### Cancel 'Charge now' — select charger {#legacy-17}

Cancel that charger’s Flow override. Turn an active Home button off on Home.

### Charge now for this session only {#legacy-18}

Global Flow override that reverts at the next charging session, without an ordinary timed expiry.

### Charge now on a selected charger for this session {#legacy-19}

Per-charger Flow override that reverts at the next charging session.
