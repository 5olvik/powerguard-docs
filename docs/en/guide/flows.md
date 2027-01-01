# Control one thermostat with two Flows

Looking for another action or trigger? [Search all Power Guard Flow cards](./flow-cards.md).

Set the bathroom thermostat to 22 °C for an hour when the house switches to **Home**. If you leave early, a second Flow can end the override when the profile changes to **Away**.

Use a [thermostat managed by Power Guard](./devices.md) that accepts temperature changes. Make sure heating control is on. Both examples work with price control off.

## 1. Set 22 °C for an hour

Create a Flow in Homey. Choose **Power Guard** as the source of each card.

1. **When** – select **Mode changed**.
2. **And** – select **Active temperature profile is** and choose **Home**.
3. **Then** – select **Set temporary heater temperature**. Choose the bathroom thermostat, enter **22 °C** and set the duration to **60 minutes**. Save the Flow.

The next time the profile changes to Home, **Heat → Temperatures** shows a temporary setpoint and an end time. The room may take time to warm up. After an hour, the thermostat follows whichever profile is active then.

## 2. End the override when the house switches to Away

Create a separate Flow with these **Power Guard** cards.

1. **When** – select **Mode changed**.
2. **And** – select **Active temperature profile is** and choose **Away**.
3. **Then** – select **Resume automatic control for heater**. Choose the same thermostat and save.

If the profile changes to Away after ten minutes, the temporary setpoint ends then. If you set 18 °C in the Away profile, that becomes the starting point for heating control again. This card also clears an indefinite temperature hold on the same thermostat.

## Update older Flow cards

See [older cards in saved Flows](./flow-cards.md#legacy) when editing an existing Flow.

- Use **Set temperature profile** and **Active temperature profile is** for built-in and custom profiles. If you deleted a profile, choose a replacement in the Flow.
- Use **Set Power Guard** or **Set Heat Plan** and select on or off in the card.
- Choose the same charger in **Charge now** and **Cancel Charge now**. Selecting **All chargers** when cancelling clears only the shared request. End requests started on **Home** from **Home**. [Read about charging](./charging.md).
- Choose price control for each thermostat under **Heat → Temperatures**. The old shared heating price card has been retired. For Høiax, use [hot water control](./hot-water.md) in place of the old program trigger.

## If nothing happens

Check **Home → Active mode**. **Mode changed** requires a profile change. Opening a profile for editing under **Heat** does not trigger the Flow. Check your [heating plan](./heating.md) and look under **More → Control overview** for power limits that could delay heating.

## Refresh the car battery reading {#battery}

Use **EV battery level is overdue for an update** under When. Select the charger and minutes. **When plugged in** checks age immediately. **During charging** requires actual draw for the chosen duration.

Under Then, select the car app’s refresh action. The trigger alone cannot read the car. With battery data via Flow, report the new percentage to the correct charger using the [battery reporting action](./flow-cards.md#then).

## Reserve capacity for an external load {#reserve}

1. Choose the external load reservation action and enter a name, watts and duration in minutes.
2. Wait for **Capacity for an external load is ready** with the same name. Use your own Flow to start the device. PG attempts to send the ready event once per reservation.
3. Have your Flow stop the device as well. Release the named reservation when finished.

Using the same name replaces a reservation. Different names add up. The entire margin is held until released or expired, even when the meter sees the load.
