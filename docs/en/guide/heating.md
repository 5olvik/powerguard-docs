<script setup>
import FlowExample from '../../.vitepress/theme/FlowExample.vue'
</script>

# Create and copy a heating plan

<div class="pg-links">

[My home is cold](./troubleshooting.md#heating-doesn-t-come-on) · [Wrong temperature](#why-does-the-thermostat-show-a-different-temperature)

</div>

<div class="pg-short">

1. [Set the temperature for each profile.](#set-your-temperature-profiles)
2. [Set up a shared weekly plan.](#set-up-a-shared-weekly-plan)
3. [Adjust individual rooms as needed.](#give-one-room-its-own-schedule)

<ExampleShot shot="heating" />

</div>

Want a warmer room in the morning and a cooler one at night? A profile sets a temperature for each thermostat. The weekly plan tells the house when to switch profiles. [Add your thermostats](./devices.md) first.

## Set your temperature profiles

1. Open **Heat → Temperatures** and select the **Home** profile.
2. Use **−** and **+** next to each thermostat to set its **Profile temperature**. Select **Night** and set the overnight temperatures.
3. Check **Home → Active mode** to see which profile is in use. You can edit **Home**, **Night**, **Away** and **Holiday** without activating them.

::: details Create or copy a profile
Under **Manage profiles** you can create up to six custom profiles. Choose a name, an icon, which temperatures to copy and how the profile should respond to electricity prices.

To copy temperatures into an existing profile, **select the destination profile first**. Open **Manage profiles**, choose the source under **Copy temperatures from** and select **Copy temperatures → Yes, copy**. This replaces the destination temperatures and keeps the weekly plan and price settings.
:::

## Set up a shared weekly plan

1. Open **Heat → Heating plan**. Under **Plan method**, choose **Shared weekly plan**. Select **Use this method** if you are switching methods.
2. Find Monday and select **Add time**. For example, choose **06:00** and **Home**. Add **22:30** and **Night** the same way. You can also edit existing times.
3. Wait for **Saved automatically**. Select **Copy to …** on Monday, tick Tuesday through Friday and confirm with **Copy**.
4. Check that each day shows the correct times and the **Heat Plan** switch is on.

::: warning Copying replaces the entire day
Copying an empty Monday clears all the days you select. A day with no entries makes no scheduled profile changes.
:::

In this example the profile switches to **Home** at 06:00 in Homey’s time zone. If you want the room warm by then, try [preheating before profile changes](./holiday.md).

Want to switch profiles until the next entry in the shared plan? With presence off, open the Power Guard device in Homey and choose **Temperature profile**.

## Give one room its own schedule

1. Under **Plan method**, choose **Room schedules** and select **Add room**.
2. Name the room, choose the thermostats and tick **Use this room schedule**.
3. Choose a day and select **Add time**. Enter the time and temperature in degrees. Repeat for other times and select **Save room**.
4. Select **Use this method** if you are switching methods. Check that **Heat Plan** is on.

Only one method runs at a time. Your shared plan stays saved. Thermostats without a room schedule follow the active profile. **Away** and **Holiday** take precedence over room schedules.

## Why does the thermostat show a different temperature?

- Under **Heat → Temperatures**, compare **Profile temperature** with **PG-controlled temperature**. The latter is the setpoint reported by the thermostat. **Measured temperature** is the sensor reading.
- **Price control** applies to one thermostat across all profiles. **Home** and **Night** can raise the temperature when power is cheap and lower it when expensive, each from its own base temperature. **Away** can lower it at high prices. **Holiday** keeps its base temperature.
- Select **Price rules** on the thermostat card to [check your settings](./prices.md). With reliable readings, Power Guard can also learn how quickly a room heats up and shift heating to cheaper hours.
- Check [presence and Holiday](./holiday.md), thermostat holds or room pauses from a [Flow](./flows.md) and any limits under **More → Control overview**.

## After a restart, room pause or manual change {#resume}

- **After a restart**, the shared schedule uses the most recent applicable entry if presence is off. With presence on, PG skips missed transitions. Holiday takes precedence over regular changes.
- **Pause room heating** applies to PG thermostats in the selected Homey room. Child rooms and hot water retain their own settings. [See the two window Flows](#window).
- On **Namron Simplify**, PG uses Manual mode for thermostat control. Check that the device is configured as a thermostat. A percentage regulator cannot accept temperature setpoints in degrees.

**Manage temperature profiles** lets you change the name and icon while retaining temperatures and schedule links. When copying, select the destination profile first. Only temperatures are copied. Switch away from an active profile and remove it from schedules before deleting it.

## Pause heating while a window is open {#window}

You need a window contact sensor and at least one thermostat managed by PG in the room. Create **two Flows** in Homey. Select the same sensor and Homey room in both. The names of the open and close triggers depend on the sensor.

1. **When the window opens**, choose **Power Guard → [Pause room heating](./flow-cards.md#then-27)** under **Then**.
2. **When the window closes**, choose **Power Guard → [Resume room heating](./flow-cards.md#then-28)** under **Then**.

<div class="flow-pair">
  <FlowExample name="open" />
  <FlowExample name="closed" />
</div>

**Several windows in one room?** Create a pair of Flows for each window. In each Flow that resumes heating, add an **And** condition for every other window. All must be closed. For a single window, leave **And** empty.

Try opening and closing the window. When the last window closes, PG reassesses heat demand and remembers individual temperature holds. The room may already be warm enough.

## Heat pump with a room sensor

Set the temperature in the profile. On supported pumps, choose **Automatic fan speed** under **Heat → Temperatures** and select room sensors. Fan speed follows the gap between the room and target temperatures in the selected heating or cooling mode. The pump controls its own power switch and mode. Its draw counts towards household consumption and is exempt from price and power control.
