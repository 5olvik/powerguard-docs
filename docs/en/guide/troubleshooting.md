<script setup>
import FindCause from '../../.vitepress/theme/FindCause.vue'
</script>

# Troubleshooting

## Find the cause step by step {#guide}

Got an alert? [Find the message from PG](./messages.md) or choose your problem below.

<FindCause />

The guide uses only your answers and has no connection to Homey.

## Check the event log

Open **More → Control overview**. Select the device and read what it is waiting for. Then match the time in **More → Event log** to a symptom below.

## The car isn’t charging

1. Open **Charger → Charge plan**. Check the target, deadline and any request to confirm the plan. Turning price control off does not guarantee an immediate start.
2. Compare the current limit and measured current. If PG offers 0 A, look for a pause or lack of capacity. If power is available but the car draws none, check its own limit, cable status and any authorisation required in the charger app.

See [Charging paused](./charging-paused.md) to tell a planned wait from a missing confirmation.

## A device is unavailable

1. Open the same device in Homey. Look for an updated status in the supplier’s app. If the device is unavailable there too, restore its connection first.
2. Find it under **Devices** in PG. Check the selected control method and any [access warning](./notifications.md#api-key). If the device was replaced, confirm that [the correct device is selected](./devices.md).

## Household readings are old or unknown

1. Under **More → Power Guard setup**, check that the selected meter covers your whole home. Look for fresh watts and, where applicable, phase currents in Homey.
2. If you use a backup, check the event log for the active meter. Large discrepancies or missing readings can delay new starts. See [HAN, Equalizer and backup meters](./meter.md).

## Heating doesn’t come on

1. In **Heat**, compare the active profile, room reading and target. Check for Holiday, presence, an override or an individual room schedule. See [what determines the temperature](./heating.md).
2. Look for a restriction in [Control overview](./overview.md). For [hot water](./hot-water.md), also check who controls the tank, any price pause and the selected temperature sensor.

## Missing prices or points?

Check [price sources and grid fees](./prices.md) if the chart is empty. If charging works but you see no points, check [PG Smart Score and PG Smart League](./smart-score.md). Participants qualify after three different charging days.

## Still need help?

Note the time, device, expected behaviour and what you saw. [Contact support privately](./support.md) from the app. Keep keys and logs out of public posts.

## Replaced or renamed a device?

After Homey confirms deletion, PG can retire obsolete control tasks and their reservations while retaining history. A temporary outage or a new name does not count as deletion. Check any charger name filters in your own Flows.
