# Charging panel and limits

<div class="pg-short">

1. [Add a charging panel in Homey.](#panel)
2. [Check the start current and limit.](#limits)
3. [See what happens after a request.](#orders)

</div>

Want a shortcut on a Homey tile? The **Charging panel** is a separate device linked to one charger you already manage in Power Guard.

## Add a panel {#panel}

1. [Add the charger in Power Guard](./charging.md). It must be active and support dynamic charging or charge pause.
2. In Homey, add a device. Choose **Power Guard → Charging panel** and select the panel with the right charger name.
3. Open the tile. Check the connection and **Charging power** in watts. You can select Charging power as the status indicator. Homey 13.5 or later highlights the tile on a confirmed connection.

**Charge now** is the quick action. **Ready by** offers whole hours and also shows an existing saved time such as 07:30. For minute precision, kWh or other percentage targets, open **Charger → Charge plan** in PG.

- With **Hours**, select charging time in half-hour steps.
- With confirmed battery control, **Charge to** shows the current target and 80%, 90% and 100% shortcuts.
- **Time charged** shows confirmed minutes of charging. It stays blank until the first measured interval. Pauses are excluded. After a restart, PG measures from the next observation.

## Check starting current and power limit {#limits}

For a directly controlled [Easee](./easee.md), open **Charger → Settings → Starting current** and **Minimum current while charging**. Both default to 7 A. Choose 6–12 A. The minimum cannot exceed the starting current. Some cars have trouble starting at 6 A.

When charging starts or resumes, PG uses the selected starting current before increasing gradually. A new Easee session can draw this current to confirm phases before an automatic schedule or price pause. There is no fixed learning period. An ordinary pause retains confirmed phases. A physical reconnection may require new readings.

The optional charging power limit is off by default. If the current is adjustable directly or via Flow, select 2–22 kW in 2 kW steps. This also applies to **Charge now**. At 400 V three-phase and 6 A, a car needs about 4.2 kW. Both 2 and 4 kW can prevent a start even with spare household capacity. Household and charger limits still apply.

## Charging commands and vehicle {#orders}

Open **More → Power Guard setup → Protection and control → Charging commands and vehicle**. Check what PG is waiting for before changing the delays.

| What is PG waiting for? | Default and meaning |
| --- | --- |
| Command confirmation | Normally 300 seconds. The charger can accept a command before the car draws power. |
| Maximum command age | Normally 600 seconds from the first attempt, including the confirmation wait. Both deadlines are adjustable from 60 to 600 seconds for new commands. |
| Measurement after a reduction | Readings up to 60 seconds old are normally accepted. |
| Restart after a pause | Normally 90 seconds, adjustable from 0 to 600 seconds. |
| Retry when the car draws no power | Normally 30 minutes, adjustable from 1 to 120 minutes. Choose 1–5 attempts. The initial start counts, so the default of 1 means no automatic retry in this case. |

Current limit confirmation can use Auto or a number of seconds. PG allows at least 60 seconds for an OCPP start, checking unchanged draw after a 1 A increase, or reducing current on Futurehome Charge via OCPP Bridge.

A command expiring alone does not release reserved power. PG checks the readings. See [early pauses and stable capacity](./protection.md#charging) and [why the car is waiting](./charging-paused.md).
