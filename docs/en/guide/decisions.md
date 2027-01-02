# How Power Guard decides

<div class="pg-short">

1. [Find out which devices need power.](#who-gets-power-first)
2. [Try the reservation example.](#example)
3. [Check what is needed to restart.](#restart)

<ExampleShot shot="devices" />

</div>

The hob is on, the water heater wants to start and the car is plugged in. Why does the car have to wait when the home is still below the power limit? Open **More → Control overview** to see which devices need power at the same time.

## Who gets power first?

1. **Demand** – PG looks at active plans and which devices want to start. A cold room has a different need from one that has reached its target temperature.
2. **Priority** – Waiting time and charging deadlines can change the order. The car may take priority during a planned charging interval. Heating and hot water can still use spare capacity.
3. **Capacity** – PG checks how much power is available now. This depends on the [power budget](./power.md), meter readings and capacity already promised to other devices.

The **Devices** list is alphabetical. See **Home → What is happening now?** for the current priority.

<ExampleShot shot="devices" />

## Try it – what is a reservation? {#example}

PG has asked the water heater to start. The household meter has yet to register its power draw. PG reserves capacity so it cannot offer the same power to the car. In this simplified example the car needs 3 kW to start.

<PowerExample />

With measured use of 6.5 kW and 2 kW reserved, only 1.5 kW remains. Move the slider to 5 kW. Now there is just enough room for the car. The example changes nothing in Homey.

When the heater starts drawing power, its consumption normally appears on the household meter. Removing the reservation in the example while leaving the measured load unchanged means the heater no longer needs that power. See [how a reservation looks in the app](./overview.md#capacity).

## What else can prevent a start?

- **Household meter** – Missing or outdated [meter readings](./meter.md) can delay new starts.
- **Phase protection** – When enabled, it can block a start if one phase is already at its limit despite spare power overall.
- **Confirmation** – A command that has been sent may still be awaiting confirmation. Open the device in Control overview and compare the request with the measured value.

**Charge now** can override scheduled start times and price control. Manual pauses, current limits and safeguards still apply.

## Why doesn’t charging resume immediately? {#restart}

If the charger is at its minimum current or supports pausing only, and no other load can be reduced, PG can pause charging early. With capacity stops enabled and the default settings, demand must remain above the limit for 90 seconds with at least three new readings.

After this kind of pause, there must be enough room for the full starting current for **four continuous minutes** by default. A short rise in consumption can change the wait.

| Time | What happens? |
| --- | --- |
| 17:00 | The car has enough room. PG starts the timer. |
| 17:03 | The hob switches on. There is too little capacity and the timer resets. |
| 17:05 | Capacity returns. A new interval begins. |
| 17:09 | Four stable minutes have passed. Charging can resume if all other conditions are met. |

The normal restart pause runs in parallel. Check the times under **More → Power Guard setup → Protection and control → Charging capacity**. For other pauses, see [Charging paused](./charging-paused.md).
