# How do I set up EV charging?

<div class="pg-links">

[Why isn’t my car charging?](./charging-paused.md) · [Wrong battery level](#battery-updates)

</div>

<div class="pg-short">

1. [Set a target and deadline in Charge plan.](#choose-the-charger-and-target)
2. [Select the car for a percentage target.](#battery-percentage)
3. [Check when the reading updates.](#battery-updates)

<ExampleShot shot="charging" marks="16,33,64" />

</div>

With a charger in Homey, you can plan in hours or kWh. To charge to a percentage, Power Guard also needs a battery reading.

## Choose the charger and target

1. [Add your charger](./devices.md) under **Devices**. See the guides for [Easee](./easee.md), [Zaptec](./zaptec.md), [Futurehome](./futurehome.md) or [OCPP Bridge](./ocpp.md).
2. Open **Charger → Charge plan** on the correct charger card. Choose one of the targets below.
3. Set **Finish by** in Homey’s local time. Wait for the save confirmation and check the target and deadline on the card. A tight deadline or limited household power can put the target out of reach.

### Hours or kWh

Set **Battery source** to **None — no battery control** to show the choices under **Plan using**.

- Select **Hours** and set **Charging time**. Three hours of charging and an hour on pause count as three hours.
- Select **kWh** and set an **Energy target** and a deadline. Power Guard counts energy measured at the charger, including charging losses. The car may stop before reaching the target.

Both plans stop at the target or deadline, whichever comes first.

### Battery percentage

1. Choose the car’s Homey battery sensor under **Battery source**. You can also use the manual **EV Battery** device or select **Battery via Flow** and send the percentage with **Report EV battery level**.
2. Confirm **Use this battery for charging** if prompted. If the plan still shows hours or kWh, select **Use battery source**.
3. Check that **Battery size** matches the car’s usable capacity in kWh. Set **Charge to**, for example to 80%. Check the car’s own charging limit too.

**Estimated charging time** depends on current limits, how many phases the car uses and charging losses. A lower actual charging rate can make it take longer.

### When does the battery percentage update? {#battery-updates}

With the car as the battery source, Power Guard normally reads the percentage from Homey **every 15 minutes while charging**. The charge plan may therefore show an older value than Homey. PG can also read the percentage when you plug in and when PG starts.

The reading also depends on how often the car app updates Homey. If Homey still shows an old value, PG may read the same percentage several times.

With **Battery via Flow**, PG receives the percentage when the Flow runs. You don't have to wait for the next 15-minute check.

On **Home**, **Battery now** shows the last known percentage. Check the age of the reading under **Charging data**. Without recent battery data, Power Guard may use saved fallback hours.

Does the reading go stale before overnight charging? [Set up one Flow per car](./flows.md#battery). When you select the car as the battery source on another charger, the Flow follows it. See also [reporting a percentage via a Flow tag](./flows.md#battery-report).

## When does charging start?

A plan with no battery source, saved choices or shared Flow settings defaults to eight hours by 07:30. **Price control** is on by default.

Open **Charger → Settings** for the right charger.

- **Price control on** uses lower-cost periods before the deadline. Charging can start earlier and run in several sessions. Check [electricity prices](./prices.md) if the plan is waiting for prices.
- **Price control off** gives you a calculated start time when you select **Hours** under **Charge plan**. Nine hours by 07:00 normally gives a **Planned start** of 22:00 the previous evening. If you plug in later, charging can start as soon as power is available.

With [solar charging](./solar.md), you can also let the car wait for surplus production.

See **Confirm plan**? Check the target, deadline and price control before confirming. Automatic charging may wait for confirmation.

## Two cars sharing available power

Open **Charger → See charging example**. Car 1 needs four hours by 07:00 and car 2 needs two hours by 06:00. Here, only one car can charge at a time. Tap a price bar to see how the cars, heating and hot water share power. The example controls no devices.

With enough power, both cars can charge at once. Sharing power can extend the time needed for a kWh or percentage target. Once one car finishes, the other can get more power.

## Charge now

On **Home**, tap **Charge now** for the right car and confirm. A connected car that needs charging gets temporary priority over other devices. The button overrides prices, the planned start and solar mode. Manual pauses, charger limits and household power and phase limits still apply.

Turn off **Charge now** to return to the plan. The button also switches off after 30 continuous minutes of confirmed disconnection.

## Charging via Flow

With direct control, Power Guard sends commands to the charger. Select **Charger → Settings → Flow-controlled charger** only if you need your own Flows and the option is available. You can report battery percentage by Flow with either control method.

::: details Control charging current with your own Flows
Create three [Flows](./flows.md) for dynamic charging. Filter each by the exact **Charger name**.

| Power Guard trigger | Action in the charger app |
| --- | --- |
| **Charger current should change** | Adjust the current using **Current (A)**. |
| **Charger should pause** | Pause charging. |
| **Charger should resume** | Start using **Starting current (A)**. |

For starts and current changes, check and pass on **Command ID** and **Command expiry (Unix milliseconds)** and reject expired commands.

Send fresh readings with **Report charging power in watts**, including 0 W when charging stops. For kWh plans, Power Guard needs a new reading about once a minute, even if the value stays the same.

Use **Report charging power and optional current** if you have amps and watts from the same observation. Use **Report EV connection status** for cable changes. Report actual readings, including zero at a stop. Never send the current limit or repeat a stale observation as a new measurement.
:::

### Inspect or test the setup

**Charger → Managed Chargers → Inspect charger setup (read-only)** sends no charging commands.

For dynamic Flow charging, you can also use **Settings → Test charging setup** with a connected car that needs charging. Once confirmed, the test can start, adjust and pause charging for up to 15 minutes. It temporarily overrides prices, planned starts and battery targets. Select **Cancel test** to stop it. Closing the window leaves the test running.

If the car keeps waiting, see [Charging paused](./charging-paused.md).

## Want a Homey shortcut?

[Add a Charging panel](./charging-panel.md) to change charging choices from a tile. The guide also covers starting current, power limits, confirmation and retries.
