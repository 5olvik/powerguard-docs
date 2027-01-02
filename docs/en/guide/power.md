# Keep consumption within your power limit

<div class="pg-short">

1. [Check the power limit in kW.](#choose-a-power-limit)
2. [Check the current allowance.](#why-does-the-allowance-change)
3. [Find what is holding back the device.](#see-why-a-device-is-waiting)

</div>

Power Guard uses the [household meter](./meter.md) to decide how much power devices can use at the same time. Check that readings are updating and Power Guard can [control your devices](./devices.md).

**kW** measures power at a particular moment. **kWh** measures energy used over time. A charger drawing 4 kW for 15 minutes uses 1 kWh. Both figures help explain why charging power can change during an hour.

## Choose a power limit

1. Open **More → Power Guard setup → Power control**.
2. Choose your target under **Power limit (kW)**. Values above the confirmed installation limit are unavailable.
3. Look for **Use spare hourly capacity** or **Quarter-hour budget** in setup. With the budget enabled, **Home** shows the target and **Allowed power now** for the entire house.
4. Open **Home → Capacity tariff → How the figures are calculated**. Compare **Tariff target**, **Control budget** and **Used in control data**.

## Why does the allowance change?

For example, a 10 kW target with the usual buffer gives a budget of **9.8 kWh per hour** or **2.45 kWh per quarter-hour**. Other limits can reduce the power available.

- **60 minutes** – After low consumption early in the hour, Power Guard can temporarily allow more than the target. After high consumption, the allowance can fall below the target.
- **15 minutes** – The budget covers one quarter-hour. Low consumption gives no extra power above the fixed limit.

For example, a 10 kW target can allow up to 16 kW with sufficient unused capacity in an hourly budget and a confirmed meter and installation. Installation and phase limits still apply.

The period follows the confirmed interval from your [price source](./prices.md). A pending change takes effect at the top of the next hour. Power Guard never counts gaps in meter readings as energy saved.

## See why a device is waiting

1. Open **More → Control overview**. Choose **Enable control overview** if it is off.
2. Check **Household use** and **Margin after heat reservation**. Open **Power budget and reservations** to see how much power is held aside.
3. Select a device under **Waiting**. Look for **Why is it waiting?** and **Power demand and capacity**.

In the [control overview example](./overview.md#capacity), you see **Limited charging capacity**. Power Guard is holding capacity for the water heater. That leaves the car 1,225 W short of starting, even before the heater draws the full amount reserved for it.

## Check the capacity charge in your grid tariff

**Home → Capacity tariff → Monthly TOP3** shows the average of the three highest daily peaks on different dates. Each daily peak comes from the clock hour with the highest average power. With fewer than three days, you see a provisional average. A quarter-hour budget leaves hourly history unchanged.

For a supported grid contract, open **More → Prices and grid tariff → Grid tariff → Price basis and capacity**. Check **Calculated basis** and **Current tier**. Some contracts use only the highest hourly average in the month. Check the estimated charge against your grid operator’s figures.

## If the figures differ

The control budget and [recorded history](./widgets.md#history) may update at different times. Check for partial hours and old readings. If the house stays over the limit, check **More → Event log** and [power alarm notifications](./notifications.md).

## Adjusting delays

See [Protection and control](./protection.md) for the difference between an alert, load shedding and waiting for a restart. The [glossary](./glossary.md) explains watts, amps and kWh.
