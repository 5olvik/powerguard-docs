<script setup>
import FlowExample from '../../.vitepress/theme/FlowExample.vue'
</script>

# Flows for cars, heating and other loads

[Refresh the car](#battery) · [Battery via Flow](#battery-report) · [Thermostat](#control-one-thermostat-with-two-flows) · [Open window](./heating.md#window) · [Reserve capacity](#reserve) · [All Flow cards](./flow-cards.md)

## Refresh the battery reading with one Flow per car {#battery}

::: info PG 1.4.27 preview
Only see **EV battery level is overdue for an update**? Follow the [instructions for the older card](#battery-legacy).
:::

Use this Flow if your car stays plugged in for hours before charging starts and Homey shows an old battery percentage. The car app must provide a status refresh action. If it already keeps the reading current, you usually don't need a Flow.

### Set up the Flow

1. In Power Guard, open **Charger → Charge plan**. Choose the car in Homey as the **Battery source** for the right charger. Keep your [usual charging controls](./charging.md). You can use this Flow without switching to a Flow-controlled charger.
2. Create a regular Flow in Homey. Under **When**, select **Power Guard → Power Guard requests a battery update**. Choose the vehicle in the **Car** field. Enter **60** minutes or leave the field empty for the same interval.
3. Leave **And** empty. Under **Then**, choose the **same car** in its app and the action that refreshes its status. For MyNissan, choose **Refresh vehicle status**. Avoid actions that start charging.
4. Save and enable the Flow. If two cars need updates, create one Flow for each car.

### MyNissan example {#battery-example}

<div class="flow-example">
  <ExampleShot class="leaf-flow" name="leaf-battery-flow.jpg" alt="Homey Flow in Norwegian. Power Guard requests a battery update for Leaf after 60 minutes without an update. And is empty. Then Leaf runs Refresh vehicle status." />
  <dl>
    <dt>When (Når)</dt>
    <dd>Power Guard requests a battery update for <strong>Leaf</strong> after <strong>60 min</strong> without an update.</dd>
    <dt>And (Og)</dt>
    <dd>Leave this empty. PG checks whether the car is plugged in or charging.</dd>
    <dt>Then (Så)</dt>
    <dd>Choose <strong>Leaf → Refresh vehicle status</strong>. Check that both cards refer to the same car.</dd>
  </dl>
</div>

### When you switch chargers {#battery-move}

If you move the Leaf from the garage to another charger, just change **Battery source** in the charge plans. Select **None** or the correct car on the old charger and **Leaf** on the new one. Keep the Flow as it is. PG uses your selection to identify the connected car. If you select the same car on two chargers, both can request updates and share the car's waiting interval.

Can't find the car under **When**? Check that you selected it as the battery source on an active charger in PG. If this card still shows a **charger name** from an earlier preview, edit it once, select the car and save. Check that **Then** still targets the same car.

### When does PG request an update?

- **At plug-in**, PG checks the age immediately, even at 0 W. A reading at least 60 minutes old can trigger the Flow.
- **At charging start**, PG checks again when the car actually draws power. If you plug in at 18:00 with a fresh reading and charging starts at 01:00, the Flow can run at 01:00 if the last reading is still from 18:00.
- **While charging**, PG can request another update if readings stop arriving. A 60-minute interval leaves at least 60 minutes between requests for the same car, even after a restart or a charger change. A new reading postpones the next request.
- **During a pause**, PG waits until the car draws power again. Unplugging ends monitoring.

### Check the result

First check the battery percentage on the car in Homey. Then check **Battery now** on Home and the reading time under **Charging data**.

**15 minutes** is the usual interval between [PG's readings from Homey](./charging.md#battery-updates) while charging. **60 minutes** in the Leaf example is how old the reading can get before the Flow asks the car app for an update. Changing that threshold in the Flow leaves PG's reading interval unchanged.

If the percentage stays the same, check that the car app can fetch a fresh status and that the Flow targets the right car. Some actions wake the car. Increase the interval if needed. A Flow run only confirms that an update was requested.

### If the percentage is only available as a Flow tag {#battery-report}

Skip this if you have selected the car as the battery source in PG. If your car app only offers a percentage tag, select **Battery via Flow** in the charge plan. PG receives the percentage when the Flow runs.

<FlowExample name="battery">

1. **When** – choose the car app's trigger for a new battery reading. Card and tag names vary by app.
2. **And** – leave empty.
3. **Then** – choose **Power Guard → [Report EV battery level](./flow-cards.md#then-17)** and the correct charger. Drag the numeric tag from **When** into the percentage field so the value updates with the car.

</FlowExample>

Check **Charging data** the next time the car reports. If the app also needs a request to fetch a new reading, create a separate [refresh Flow](#battery). In the **Car** field, select the **charger name (Flow)**.

A percentage alone cannot identify the car. If you switch chargers, update the selected charger in these Flows.

### Move from two Flows to one {#battery-legacy}

In PG 1.4.26, choose **EV battery level is overdue for an update** under **When**. For both checks, use two Flows with the same charger, minutes and refresh action. Select **When plugged in** in one and **During charging** in the other. The latter waits for actual power draw throughout the interval.

Saved Flows still work in the new version. When switching to the new card, disable the car's old refresh Flows to avoid duplicate requests.

<div class="flow-anchor" id="styr-en-termostat-med-to-flows"></div>

## Control one thermostat with two Flows {#control-one-thermostat-with-two-flows}

Set the bathroom thermostat to 22 °C for an hour when the house switches to **Home**. If you leave early, a second Flow can end the override when the profile changes to **Away**.

Use a [thermostat managed by Power Guard](./devices.md) that accepts temperature changes. Make sure heating control is on. Both examples work with price control off.

## 1. Set 22 °C for an hour

Create a Flow in Homey. Choose **Power Guard** as the source of each card.

<FlowExample name="home">

1. **When** – select **Mode changed**.
2. **And** – select **Active temperature profile is** and choose **Home**.
3. **Then** – select **Set temporary heater temperature**. Choose the bathroom thermostat, enter **22 °C** and set the duration to **60 minutes**. Save the Flow.

</FlowExample>

The next time the profile changes to Home, **Heat → Temperatures** shows a temporary setpoint and an end time. The room may take time to warm up. After an hour, the thermostat follows whichever profile is active then.

## 2. End the override when the house switches to Away

Create a separate Flow with these **Power Guard** cards.

<FlowExample name="away">

1. **When** – select **Mode changed**.
2. **And** – select **Active temperature profile is** and choose **Away**.
3. **Then** – select **Resume automatic control for heater**. Choose the same thermostat and save.

</FlowExample>

If the profile changes to Away after ten minutes, the temporary setpoint ends then. If you set 18 °C in the Away profile, that becomes the starting point for heating control again. This card also clears an indefinite temperature hold on the same thermostat.

## Update older Flow cards

See [older cards in saved Flows](./flow-cards.md#legacy) when editing an existing Flow.

- Use **Set temperature profile** and **Active temperature profile is** for built-in and custom profiles. If you deleted a profile, choose a replacement in the Flow.
- Use **Set Power Guard** or **Set Heat Plan** and select on or off in the card.
- Choose the same charger in **Charge now** and **Cancel Charge now**. Selecting **All chargers** when cancelling clears only the shared request. End requests started on **Home** from **Home**. [Read about charging](./charging.md).
- Choose price control for each thermostat under **Heat → Temperatures**. The old shared heating price card has been retired. For Høiax, use [hot water control](./hot-water.md) in place of the old program trigger.

## If nothing happens

Check **Home → Active mode**. **Mode changed** requires a profile change. Opening a profile for editing under **Heat** does not trigger the Flow. Check your [heating plan](./heating.md) and look under **More → Control overview** for power limits that could delay heating.

## Reserve capacity for an external load {#reserve}

Here a wall button requests power for a 300 W work light. The light should come on only when PG signals that capacity is available. Create three Homey Flows and use **Work light** as the reservation name in all three. Replace the button and light with your own devices.

### 1. Request power {#reserve-request}

<FlowExample name="reserve">

Choose the wall button under **When**. Under **Then**, select **Power Guard → [Reserve power for an external load](./flow-cards.md#then-25)**.

Enter **300 W** for **30 minutes**. The timer starts when you press the button. Leave the light off for now.

</FlowExample>

### 2. Turn on the light when capacity is available {#reserve-ready}

<FlowExample name="ready">

Under **When**, select **Power Guard → [Capacity for an external load is ready](./flow-cards.md#when-14)**. PG attempts to send this event once per reservation.

Add two actions for the light under **Then**. Turn it on immediately and apply a **10-minute delay** only to **Turn off**.

</FlowExample>

### 3. Release the reservation once the light is off {#reserve-release}

<FlowExample name="release">

Under **When**, use the light's own trigger for turning off. Under **Then**, choose **Power Guard → [Release an external load reservation](./flow-cards.md#then-26)**.

If you switch the light off early, the Flow releases the capacity as soon as the light reports that it is off.

</FlowExample>

**Include a separate way to turn the light off.** PG does not turn it off when the reservation expires or is released. Allow time for both waiting and use. If capacity becomes available after 25 minutes, only 5 minutes of the reservation remain.

Using the same name replaces a reservation. Different names add up. The entire margin is held until released or expired, even when the meter sees the load.
