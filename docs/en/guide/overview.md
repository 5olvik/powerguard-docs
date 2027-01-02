# Why is my device waiting?

<div class="pg-short">

1. [Check Home for the current decision.](#follow-a-decision)
2. [Select the device in Control overview.](#follow-a-decision)
3. [Compare required and available power.](#capacity)

</div>

Start on **Home** for a quick explanation. Open **More → Control overview** to see which devices use power or have capacity reserved for them.

## Follow a decision

1. Read **What is happening now?** on Home. **Last**, **Now** and **Next** show the latest action, current priority and what PG is waiting for.
2. Open **More → Control overview** and turn on **Enable control overview** if needed. Read **What PG is doing now**.
3. Select a device. Compare what PG requests with the actual reading. Check how old the reading is and what needs to change before PG can try again.

## Example – charging waits for hot water {#capacity}

PG has set aside capacity for the water heater. That leaves less power for the car, even before the entire load appears on the household meter.

<ExampleShot name="power-en" alt="What PG is doing now shows limited charging capacity because power is reserved for the water heater." />

The charger **Needs 1,225 W more to start**. That is the extra power required. The current limit and measured current are both 0 A. PG has asked the charger to wait and the charger has confirmed the command.

<ExampleShot name="detail-en" alt="The charger has waited three minutes. Its limit and measured current are 0 A and it needs another 1,225 watts." />

[Try changing the power demand and reservation](./decisions.md#example) to see how they affect charging.

Open **Power demand and capacity** to see the calculation. PG reassesses when consumption or reservations change. Available power may need to stay stable for a while before charging resumes. Learn about [power limits](./power.md).

## Still paused?

If PG allows charging but the car draws 0 A, check [the plan, car and charger](./charging-paused.md). Open **More → Event log** to find the most recent change. An older alert can describe a limit that is no longer active. For other devices, see [troubleshooting](./troubleshooting.md).
