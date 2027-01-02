# Choose which devices Power Guard controls

<div class="pg-short">

1. [Open Devices → Controlled devices.](#add-or-remove-a-device)
2. [Choose a room and select + Add.](#add-or-remove-a-device)
3. [Check power control for the device.](#change-power-control)

</div>

Start with a device already available in Homey. You can add one device at a time and later change how Power Guard can reduce its power use.

## Add or remove a device

1. Open **Devices → Controlled devices**. Find the room under **Add devices**.
2. Select **+ Add** next to the device. Review how Power Guard will control it. If the app is waiting for a supported control method, check which controls are available in Homey.
3. Review **Power control** if shown. Select **Add and enable**. Wait for the device to appear among your controlled devices.

To stop control, select **×** next to the device and confirm with **Remove**. The device stays in Homey.

## Which device gets power first?

The list is alphabetical. Power Guard sets priority based on demand, waiting time, charging deadlines and available power. A car in a scheduled charging period can take priority while heating and hot water can use spare capacity. Open **More → Control overview** to [see why a device is waiting](./overview.md).

## Change power control

Open **Power control** for the device and select **Save changes** when done. The options depend on what Homey can measure and control.

- **Normal power control** can lower a thermostat’s setpoint. For ordinary on/off devices, Power Guard usually skips devices reporting less than 50 W.
- **Exclude from power control** keeps applicable profiles and price rules while preventing reductions to free up power. Consumption still counts. Ordinary devices without their own power reading are normally excluded. A reading of 0 W counts as a measurement.
- **Switch off/on directly (not recommended)** appears for thermostats supporting both a setpoint and an on/off switch. The room may get colder because Power Guard can switch the heating off directly.
- **Allow switching off regardless of measured power** lets Power Guard turn off an ordinary on/off device even when it reports 0 W.

## Adjust a heat pump’s fan speed

1. Select heating or cooling on the pump. Under **Heat → Temperatures**, set the target in your [profile](./heating.md).
2. On supported models, open **Automatic fan speed** and tick **Use room sensors to adjust the fan**.
3. Select one or more **Room sensors** and choose **Save**.

Power Guard averages recent readings to adjust the fan level. The pump controls its own operating mode and on/off state. Its power use counts towards the household total, but the pump is exempt from price and power control.

## If heating does not resume

- **Adax** heaters can switch off completely during load reduction. When power becomes available, Power Guard switches the heater back on and applies the current temperature target.
- Check whether the thermostat reports **On** in Homey. After switching it off, Power Guard waits for the relay to confirm it is back on. The right setpoint alone is insufficient. A manual **Off** in Power Guard during this wait lasts until you choose **On** or change profiles.
- Check the age of the reading under **More → Control overview**. On Heatit Z-TRM3 and Z-TRM6, Power Guard uses the floor sensor in F, the internal room sensor in A/AF and the external room sensor in A2/A2F. The Homey tile can show a different sensor. Missing readings from the regulation sensor can pause learning and extra temperature adjustments.
- If the setpoint keeps changing, check the thermostat’s schedule, [Flows](./flows.md) and other apps. [See more troubleshooting steps](./troubleshooting.md).
