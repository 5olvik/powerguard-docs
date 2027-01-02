# Charging paused – why isn’t my car charging?

<div class="pg-links">

[Look up a charger alert](./messages.md#charging)

</div>

<div class="pg-short">

1. [Read the waiting message on Home.](#what-does-the-waiting-message-mean)
2. [Check the deadline and car schedule.](#check-the-plan-and-connection)
3. [Compare allowed and measured current.](#how-much-current-is-the-car-drawing)

<ExampleShot name="detail-en" alt="The car is waiting for capacity. It needs another 1,225 W to start." />

</div>

Open **Home** and read the message on the correct charger card. If it says **Waiting for scheduled start**, check the time first. The car can be waiting even when price control is off.

## Check the plan and connection

1. Open **Charger → Charge plan**. Check the target and **Finish by**. Plans in hours or kWh end at the target or deadline.
2. Open **Charger → Settings** and check **Price control**. When it’s on, Power Guard may wait for [lower prices or new price data](./prices.md). With price control off, an hours plan counts back from the deadline. Four hours by 07:00 normally means a 03:00 start.
3. If you see **Confirm the plan under Charger**, review the times and price setting. Select **Confirm plan** in **Charge plan** to allow automatic charging again.
4. Check that the car is plugged in and authorised to charge. Check the car’s own schedule, battery limit and any card authorisation. Look for a manual pause in Homey or a Flow.

## What does the waiting message mean?

- **Paused – waiting for available power**. Open **More → Control overview** and select the charger. Compare *Needs* and *Available* when both appear. The [power limit](./power.md), water heater or another car may be limiting charging.
- **Temporary pause – waiting for fresh confirmation from the charger**. Wait for an update. If the message persists, check whether the charger is available in Homey and when it last reported readings.
- **Paused – charger power limit**. Check **Charger → Settings → Limit charging power**. A low limit can prevent a start even with **Charge now**.
- **Waiting for solar surplus** or **Paused – waiting for Equalizer**. Check your [solar readings](./solar.md) or [Easee Equalizer](./easee.md).
- **Stopped – the car is not drawing power**. Check whether the car stopped charging on its own. You can try **Charge now** on **Home** when the car is ready. A car drawing 0 W may still need charging.

## Why is the car still waiting after power becomes available?

After an early charging pause, there must be enough power for the full starting current for a continuous period, normally four minutes. If capacity drops too low, the wait starts again. See **More → Power Guard setup → Protection and control → Charging capacity → Stable capacity before restarting**. Check that the [household meter](./meter.md) is providing fresh readings too.

## How much current is the car drawing?

**PG allows** is the current limit Power Guard requested. **Measured** shows the actual current in amperes. If the card shows 12 A allowed and 8 A measured, the car is drawing 8 A. A dash means a reading is missing. **Charger limit** is the limit reported by the charger itself.

With [OCPP Bridge](./ocpp.md) you may also see **Charger offers** and **Last measured**. Check the age of an older reading. **Charging target reached** refers to the battery target, while **Charging complete** can come from the charger’s own completion signal.

## If the car is still waiting

Open **More → Event log** and note the time and message. See the guides for [Zaptec](./zaptec.md), [Futurehome](./futurehome.md) or [charging via Flow](./charging.md#charging-via-flow). For more help, [send a private support report](./support.md).

## How recent is the estimate? {#estimate}

Open **Charging data** on the correct charger. A connected car can keep the same percentage. Check when PG last observed a change. Reading the same value again cannot confirm that the car just sent an update. [See how often PG reads the battery percentage](./charging.md#battery-updates).

PG needs five minutes of stable readings to update the estimate with the charger’s rate. The estimate persists through pauses during the same connection. When cars share capacity, their rates can change during the plan. Check the [limits and delays](./charging-panel.md#orders) if charging still has not started.
