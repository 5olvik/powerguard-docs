<script setup>
import MessageFinder from "../../.vitepress/theme/MessageFinder.vue"
</script>

# Alerts and errors

Find the wording from **Home** or **More → Event log**. Open the message to see what to check first.

<MessageFinder />

[Find the cause step by step](./troubleshooting.md#guide)

Does the message keep coming back? Note the time and device. [Contact support privately](./support.md).

## Charging {#charging}

<details class="pg-message" id="charger-confirmation-timeout"><summary>Charger limit unconfirmed</summary>

PG did not get confirmation of the new limit in time. Check that the charger is available in Homey. Compare **PG allows**, **Charger limit** and the latest reading time in **Charging data**. The car may draw less than it is offered. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-native-stop-failed"><summary>Power draw continues after a stop request</summary>

A fresh reading shows power draw after a stop request. Check the car and charger app now. Compare times and see if a new session has started. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-stop-failed"><summary>The charger still draws power after a pause request</summary>

PG requested a pause but still sees power draw. Check the charger and any stop Flow now. Use the charger app if you need to stop charging immediately. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-reduction-stale"><summary>Reading too old to confirm a reduction</summary>

PG needs a newer power reading after reducing the limit. Check when Homey last updated and what the charger draws now. An old value alone cannot confirm the result. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-retry-exhausted"><summary>The car did not start charging</summary>

PG tried to start but detected no charging. Check the cable, the car’s charge limit and schedule, and any authorisation needed in the charger app before retrying. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-capacity-expired"><summary>Charger protection period expired</summary>

Household demand is still too high after the waiting period. Open **More → Control overview** to see which loads use the available power and why charging may pause. [View instructions](./protection.md#charging)

</details>

<details class="pg-message" id="charger-easee-start-6a"><summary>The Easee charger did not start at 6 A</summary>

PG detected no charging at 6 A. Check the car and the charger’s own limits. Include starting current and time when contacting support if it recurs. [View instructions](./easee.md)

</details>

<details class="pg-message" id="charger-unavailable"><summary>The charger is unavailable in Homey</summary>

PG cannot reach the charger. Open its device in Homey, check the network and look for a recent status in the supplier’s app. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-stale"><summary>Charger readings are not up to date</summary>

Check when the charger last reported current and power in Homey. For Flow control, check that new readings reach PG through the Flow. [Check charging](./charging-paused.md)

</details>

<details class="pg-message" id="charger-command-expired"><summary>The charging request was not confirmed in time</summary>

The request timed out. Check whether the car is actually charging before retrying. If you use a Flow, check its feedback. [View instructions](./charging-panel.md#orders)

</details>

<details class="pg-message" id="charger-flow-failed"><summary>The charging request could not be sent through Flow</summary>

Homey could not deliver the charging request via Flow. Check that the Flow is enabled, targets the right charger and still has all its cards. [View instructions](./charging.md)

</details>

<details class="pg-message" id="retired-vehicle"><summary>Previous vehicle control awaits confirmation</summary>

An earlier request may still reserve power. Check the car and charging cable. Look for a fresh reading before assessing available capacity. [View instructions](./overview.md#capacity)

</details>

## Household meter and phase protection {#meter}

<details class="pg-message" id="han-frozen"><summary>Household reading is frozen</summary>

The household reading stayed fixed while device consumption changed. PG is limiting loads. Check for new readings in the meter app in Homey and see which meter PG is using. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="suspect"><summary>Household meter may be stuck</summary>

PG is checking whether readings have stopped. Compare the meter with **Power now** on Home and check whether both track changes over time. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="han-old"><summary>Outdated or uncertain HAN measurements</summary>

PG can show the last known power while new starts wait. Check the HAN reader and latest reading in Homey. If you use a backup, check the active meter. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="meter-unavailable"><summary>Fresh household power readings are missing</summary>

PG needs a recent whole-home reading. Open **More → Power Guard setup → Power meter** and check whether the value updates in Homey. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="meter-disagree"><summary>Meter readings disagree</summary>

The reported totals differ. Check that both meters cover the entire home and handle exported power the same way. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="meter-lost"><summary>No reliable household reading</summary>

PG lacks a reliable reading for control. Check both timestamps and any shared connection if both meters stopped reporting. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="han-backup"><summary>Switched to the backup meter</summary>

PG is using the backup. Check the primary meter in Homey and watch the active meter while PG checks when it can switch back. [Check the meters](./meter.md)

</details>

<details class="pg-message" id="phase-unavailable"><summary>Phase-protection readings are missing</summary>

PG may delay starting despite low total power. Check which phase currents the meter reports and when each was last updated. [View instructions](./protection.md#meter)

</details>

<details class="pg-message" id="phase-warning"><summary>Missing or uncertain phase measurements</summary>

Check the latest current on each phase in Homey and compare with the grid type selected in PG. Missing or old readings can delay restarts. [View instructions](./protection.md#meter)

</details>

<details class="pg-message" id="phase-still-high"><summary>A phase is still heavily loaded</summary>

Current remains high on at least one phase. Open **Control overview**, check phase currents and identify active loads. The home can still have watts to spare. [View instructions](./protection.md#meter)

</details>

## Power and control {#power}

<details class="pg-message" id="electric-low-safety"><summary>Full load shedding for sustained excess demand</summary>

Demand remained above the limit long enough for PG to try to stop eligible loads. Open **More → Control overview** and see what still draws power. Exclusions and device protections still apply. [See how protection works](./protection.md#power)

</details>

<details class="pg-message" id="power-still-high"><summary>Consumption is still above the limit</summary>

Repeated readings exceed the limit. Compare current power with the allowed power and check equipment outside PG’s control. [See how protection works](./protection.md#power)

</details>

<details class="pg-message" id="homey-unavailable"><summary>PG cannot reach the Homey devices</summary>

PG cannot reach the devices. Open one in Homey and see if others are also unavailable. Check the network if several devices are affected. [View instructions](./troubleshooting.md#guide)

</details>

<details class="pg-message" id="live-status"><summary>Live status unavailable</summary>

PG has no recent status. Check that PG is running in Homey, reopen Home and see if the time and readings update. [View instructions](./overview.md)

</details>

<details class="pg-message" id="device-command-failed"><summary>The device reported a control-command error</summary>

PG could not confirm the command. Check the actual device state and availability in its own Homey app before retrying. [View instructions](./devices.md)

</details>

## Heating and hot water {#heat}

<details class="pg-message" id="heat-relay-contest"><summary>Possible conflicting control</summary>

PG repeatedly corrected the same setting. Check the thermostat schedule, other apps and Flows that change the temperature or switch the relay. [View instructions](./heating.md#resume)

</details>

<details class="pg-message" id="thermal-start-unconfirmed"><summary>Start remains unconfirmed after two minutes</summary>

PG is waiting for confirmation after a start and may still reserve power. Check whether the device is heating and whether Homey has current readings. [View instructions](./overview.md)

</details>

<details class="pg-message" id="vvb-restore-failed"><summary>The water heater may still be off</summary>

Check the tank and relay in Homey now. PG cannot confirm heating resumed. Read the notice under **Heat → Hot water** and check for a manual switch-off. [Check the heater](./hot-water.md)

</details>

<details class="pg-message" id="vvb-reduction-blocked"><summary>Further automatic water-heater switch-off is blocked</summary>

PG needs confirmation that the heater is back on before the next automatic switch-off. Check that the relay is on and that Homey reports the correct state. [Check the heater](./hot-water.md)

</details>

<details class="pg-message" id="vvb-power-missing"><summary>The water heater’s heating power is missing</summary>

PG needs the heating power to see if the heater can start. Check the heater power in the hot water settings. Use rated power in watts. [Check the heater](./hot-water.md)

</details>

## API key and permissions {#access}

<details class="pg-message" id="key-missing"><summary>Homey API key missing</summary>

PG has no shared key. Check which features you use. If needed, create a key in my.homey.app and save it under **More → Power Guard setup**. [How to check the key](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-scope"><summary>The API key needs Flows permission</summary>

The key lacks permission to run Flow actions. Verify the saved key. Select **Flows** when creating a new key for these features. [How to check the key](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-denied"><summary>Homey rejected the API key</summary>

Check that the web app and PG use the same Homey. Check whether the key was revoked. Never share your key with support. [How to check the key](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-check"><summary>Could not verify the Homey API key</summary>

PG could not complete verification. Check the connection to Homey and verify the saved key again before replacing it. [How to check the key](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-zaptec"><summary>Check Zaptec access</summary>

Direct Zaptec control needs additional permissions. Check which permissions PG lists for reading apps and devices and controlling devices. [View instructions](./zaptec.md)

</details>

## Prices and grid charges {#prices}

<details class="pg-message" id="grid-market-homey"><summary>Check Homey Energy</summary>

PG cannot confirm the price region or currency. In the Homey app, open **Energy → Settings → Electricity → Import Price** and check your contract. In PG, open **More → Prices and grid tariff** and check whether **Price region** still reads **Unknown**. This can happen even when the fixed price is visible. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="grid-market-pbth"><summary>Check Power by the Hour</summary>

PG cannot confirm the price region or currency. Open **More → Prices and grid tariff → Price source** and check the selected price device. Check **Currency** and **Price region** if shown. Select **Save price source** if you changed a setting. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="grid-market-source"><summary>Check the price source</summary>

Open **More → Prices and grid tariff → Price source**. Select and save the source with the correct price region and currency for your contract. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-source-choice-required"><summary>Choose an electricity price source</summary>

The old price setup has been retired. Select the source under **More → Prices and grid tariff** and check the chart on Home. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-homey-region-unsupported"><summary>Choose Power by the Hour</summary>

Homey Energy in PG requires a Norwegian price area and NOK. For other areas, select a Power by the Hour price device. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-not-installed"><summary>Power by the Hour is missing</summary>

PG cannot find Power by the Hour. Check that it is installed on this Homey and has a price device for your area. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-version-unsupported"><summary>Price source was rejected</summary>

PG previously rejected this source. Check for prices in Power by the Hour and select the price device again in PG. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-device-missing"><summary>Price device is unavailable</summary>

PG cannot read the selected device. Open the device in Power by the Hour and select the correct price device again in PG. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-currency-unverified"><summary>Confirm the price currency</summary>

PG could not verify the currency. Check the currency in Power by the Hour before selecting the device again. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-no-confirmed-slots"><summary>Waiting for confirmed electricity prices</summary>

Check whether Power by the Hour has a price for the current hour or quarter. Refresh PG when the interval becomes available. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-invalid-data"><summary>Invalid Power by the Hour prices</summary>

PG could not verify the price series. Check periods and prices on the selected device and refresh PG. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-pbth-unavailable"><summary>Power by the Hour is unavailable</summary>

Check that Power by the Hour is running on this Homey. Open the price device and check for new data. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-unavailable"><summary>Electricity prices are unavailable</summary>

Check whether the selected source has prices in Homey. Refresh the electricity price on Home. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="prices-missing"><summary>Price data is unavailable</summary>

PG lacks prices for planning. Check today’s intervals in the price source and refresh the chart on Home. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-source-unavailable"><summary>New electricity prices could not be fetched</summary>

PG could not retrieve new data. Check the selected source in **More → Prices and grid tariff**, then refresh Home. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-data-stale"><summary>Saved electricity prices are too old</summary>

The saved prices are no longer usable. Check when the source last updated and whether it has prices for today. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-grid-confirmation"><summary>Confirm the grid-tariff setup again</summary>

Review what your source includes. Open the grid tariff under **More → Prices and grid tariff**, check the settings and save. Avoid adding any charge twice. [Check the price source](./prices.md)

</details>

<details class="pg-message" id="price-grid-unavailable"><summary>Grid charges are missing from the total price</summary>

The total lacks grid charges. Check your network tariff, taxes and status in the grid settings. [Check the price source](./prices.md)

</details>

## Electricity agreement and price area {#agreement}

<details class="pg-message" id="price-currency-unsupported"><summary>The price currency is not supported</summary>

PG cannot use the currency from Homey Energy. Check the currency and selected price source. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-currency-mismatch"><summary>The currency and price region do not match</summary>

Check that currency and price area match in Homey Energy, then refresh prices. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-currency-unknown"><summary>The price currency is unknown</summary>

PG is missing the currency for the amounts. Check the contract in Homey Energy and refresh prices. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-region-unknown"><summary>The price region could not be confirmed</summary>

PG lacks a supported price area. Check the area selected in Homey Energy and refresh prices. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-region-mismatch"><summary>The source returned a different price region</summary>

The prices cover a different area from your contract. Check the area in Homey Energy and confirm the agreement again if you changed areas. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-timezone-invalid"><summary>The price time zone is missing</summary>

PG cannot place prices on the correct day. Check Homey’s time zone and refresh prices. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-interval-unsupported"><summary>The price interval is not supported</summary>

Check whether the source provides 15 or 60 minute intervals. Include the interval when contacting support if the issue continues. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-coverage-invalid"><summary>Price data is incomplete or contradictory</summary>

Intervals may be missing or overlapping. Refresh prices and check for gaps at the source. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-costs-unknown"><summary>Contract fees and taxes are not confirmed</summary>

PG may have spot prices without a complete total. Check fees, taxes and any formula in Homey Energy. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-formula-unsupported"><summary>PG cannot use the price formula</summary>

PG cannot interpret the price formula. Check it in Homey Energy. Contact support if a valid formula is still rejected. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-formula-failed"><summary>The price formula produced an invalid result</summary>

Check that your Homey Energy formula also works when spot prices are zero or negative. Refresh prices afterwards. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-type-unsupported"><summary>The Homey Energy electricity agreement is missing</summary>

PG lacks a confirmed fixed or dynamic agreement. Check the contract type in Homey Energy and the source in PG. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-fixed-invalid"><summary>The fixed price could not be confirmed</summary>

Check the amount and currency in the fixed price contract. A missing value does not mean electricity is free. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-contract-unavailable"><summary>The electricity agreement could not be read</summary>

Check that Homey Energy shows your agreement. Refresh it under **More → Prices and grid tariff**. [Check price settings](./prices.md)

</details>

<details class="pg-message" id="price-contract-changed"><summary>The electricity agreement changed</summary>

The source reports a changed contract. Refresh prices and confirm your grid settings again if prompted. [Check price settings](./prices.md)

</details>
