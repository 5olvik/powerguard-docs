# Protection and control

<div class="pg-links">

[What does the alert mean?](./messages.md) · [Why is a device waiting?](./overview.md)

</div>

<div class="pg-short">

1. [Check the alert and shedding delays.](#power)
2. [Check the meter and phase readings.](#meter)
3. [Find out when a load can restart.](#restore)

</div>

Open **More → Power Guard setup → Protection and control**. If a device is waiting, select it under **More → Control overview**, then check **More → Event log**. A device can still be waiting for one check after another has cleared.

## Household power {#power}

<ExampleShot name="guide-protection-en" size="788x694" alt="Household power shows 300 seconds to alert and 600 seconds to full load shedding." marks="50,77" />

Power Guard starts regulating as needed. Two additional delays apply when readings confirm that the home stays above its limit.

| Setting | Default | Range |
| --- | --- | --- |
| Alert | 300 seconds | 0–600 seconds |
| Full load shedding | 600 seconds | 0–3,600 seconds |

Both delays start at the same confirmed excess. If it begins at 17:00 and continues, an alert can follow at 17:05 and full load shedding at 17:10. In these two fields **0 disables only the selected action**. Choose recipients under [Power alarm and protection](./notifications.md).

During full load shedding, PG tries to stop controllable loads. Exemptions, minimum run times, stepwise reductions and charger protections still apply. PG retries while fresh readings confirm the excess. Once the home is within its limit, loads can return gradually. Unreliable readings, switching meters or restarting interrupt the timer.

## Household meter and phase protection {#meter}

- **Watts** cover the whole home. The default maximum age is 60 seconds.
- **Amps** apply to each phase. The default maximum age is 250 seconds. Both age limits are adjustable from 5 to 600 seconds.
- Stale readings can block new starts and increases immediately. The meter outage delay for reductions is separate and normally lasts 300 seconds. See [Equalizer and backup meters](./meter.md).
- With phase protection enabled, PG can reduce loads when measured current exceeds 95% of a phase limit. A high load on one phase alone does not start the household excess timer.

**HAN does not report L2** is only for a confirmed 230 V IT three-wire supply where the meter omits L2. PG uses L1 + L3 as an upper estimate with the older timestamp. A real L2 reading takes precedence. The estimate can limit a start or increase. Only measured current can trigger phase protection.

::: details Waiting time with two meters
With two meters, fresh signs of activity from the main meter can delay a switch by up to 60 extra seconds at default settings if readings agree and consumption is within the limit. Increases wait in the meantime. Missing phase readings for 60 seconds can trigger a separate push notification even with fresh watts.
:::

## When does charging pause? {#charging}

**Charging capacity** normally allows 300 seconds before a regular capacity stop. PG can pause earlier when a charger has reached its minimum or can only be paused, and other reductions are exhausted. This requires at least three new readings confirming sustained excess over normally 90 seconds. The regular deadline may come first.

Setting **Early charging pause** to 0 leaves the regular deadline in place. Setting the regular capacity delay to 0 disables early pauses as well. Meter checks, other protections and checks before starting still apply.

After an early pause, the full starting current must fit continuously for 240 seconds by default. Missing evidence or insufficient capacity resets this timer. The normal restart pause runs in parallel. [See what the charger must confirm](./charging-panel.md#orders).

## When can other devices resume? {#restore}

Under **Restoring loads**, the regular queue has a minimum wait of 240 seconds by default, adjustable from 60 to 600 seconds. With the dynamic guard enabled, PG waits until both delays have passed. It then rechecks readings, capacity and other protections.

[Try sharing available power](./decisions.md#example) or [find the cause step by step](./troubleshooting.md#guide).
