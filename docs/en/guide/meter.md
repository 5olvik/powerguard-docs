# How do I choose a primary and backup meter?

<div class="pg-links">

[Old meter readings](#if-the-readings-are-old) · [Meter alerts](./messages.md#meter)

</div>

<div class="pg-short">

1. [Select a specific primary meter.](#select-a-primary-meter)
2. [Optionally select a backup for the same home.](#add-a-backup)
3. [Confirm with Enable backup.](#add-a-backup)

<ExampleShot name="guide-meter-en" size="796x762" alt="Primary meter Tibber Pulse, backup meter Equalizer and the Enable backup button." marks="19,37,71" />

</div>

Power Guard uses a whole-home reading to determine how much power is available. Find the meter in Homey and check that it reports power in watts. A meter dedicated to a charger or water heater covers only part of your consumption.

## Select a primary meter

1. Open **More → Power Guard setup → Power Meter**.
2. Choose a device under **Primary meter**. **Auto-detect** finds one meter automatically. Select the meter by name if you want a specific meter or plan to add a backup.
3. Wait for the connection message. Open **Home** and compare **Power right now** with the reading in Homey. Watch both as consumption changes. Remember that 1,000 W equals 1 kW.

If you select a specific meter, Power Guard waits for it during an outage unless you’ve enabled a backup. A [Flow](./flows.md) using **Report current power consumption** can supply whole-home watts when no meter is selected or detected. This Flow won’t take over from a manually selected meter.

## Add a backup

1. Choose another device under **Backup meter**. If the field is disabled, first select a primary meter that supports this feature.
2. Check that both meters measure the entire home the same way, including any [exports to the grid](./solar.md). Two readers on the same HAN port can lose data together.
3. Select **Enable backup**. Under **Active meter**, check which meter Power Guard is using and the status of both meters.

Choose **None** to remove the backup. If you change the primary meter, select the backup again.

## When does Power Guard switch meters?

A working backup can take over when the primary stops reporting or Power Guard confirms a frozen reading. **Home** displays **Using backup meter**. Tap the message to open the setup.

While the backup is working, the primary must agree with it for at least five minutes, with at least three new observations, before switching back. Look for both switches under **More → Event log**.

A switch by itself won’t trigger a push notification. With two meters, [Power alarm and protection](./notifications.md) can alert you after 60 seconds without usable watt readings from either meter.

## If the readings are old

- **Last measured power** on Home may be an older value. Check the meter connection, the time of the last update and the meter app in Homey.
- **Household meter may be stuck** means the reading is unchanged while other devices report a change in consumption. Power Guard looks for updates before deciding whether the reading is frozen.
- **Meter readings disagree** means Power Guard is holding back power increases. Check both meters and make sure they cover the same consumption.
- **Missing or uncertain phase measurements** can appear even with recent watt readings. When phase protection is on, the active meter also needs to provide valid phase readings.

Go to **More → Power Guard setup → Protection and control → Household meter** to check the reading age and limits. The defaults are 60 seconds for power and 250 seconds for current on each phase. New starts may have to wait as soon as readings are too old. **Meter outage timeout** sets how long Power Guard waits before it can reduce consumption during an outage, normally 300 seconds.

### Easee Equalizer

An unchanged power reading can remain valid for up to 15 minutes after the last confirmed contact with Equalizer, whether it’s the primary or the backup. New readings such as current on one phase can confirm contact. Reading the same timestamp again won’t extend that period.

See [Easee and Equalizer](./easee.md) if the car is waiting, or [troubleshooting](./troubleshooting.md) if readings are still missing.
