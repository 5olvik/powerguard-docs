# Set up hot water with Høiax or a relay

<div class="pg-links">

[I have no hot water](#if-the-water-stays-cold) · [Water heater alerts](./messages.md#heat)

</div>

<div class="pg-short">

1. [Høiax? Check who controls the tank.](#høiax-connected-via-myuplink)
2. [Relay? Check power and optional probe.](#water-heater-with-a-relay)
3. [Check when PG can pause for prices.](#choose-price-control-and-timing)

</div>

First add your water heater or its relay under [Devices → Controlled devices](./devices.md). Open **Heat → Hot water** and find the card for your domestic hot water (DHW) heater.

## Høiax Connected via myUplink

Use the heater from the official myUplink app in Homey.

1. Enable **Control with Power Guard** on the heater card. Power Guard can then ask myUplink to switch from normal operation to **External control**. You do not need a separate Flow to change programs.
2. Look for **Reported program** under **Smart water heater** on the card. For access warnings, select **Settings → myUplink access → Check access**. See [Power Guard setup](./getting-started.md) if the app requests additional access.
3. Check **Minimum tank reserve (kWh)** under **Settings**. In External control, a recent reading below this threshold can give hot water priority. **Learn hot-water use** needs at least three comparable days per time slot.

Power Guard can adjust the power level to match demand and available capacity. On supported models, look for **Høiax Smart Connect** under **Settings → Heating power and connection**.

During [Holiday](./holiday.md), Power Guard can select the heater’s Holiday program and request External control again when preheating starts or Holiday ends. Holiday started on the heater itself, Boost and legionella protection take precedence.

To hand control back to myUplink, turn off **Control with Power Guard**, wait for the change to save and select your preferred program in myUplink. Power Guard lifts its restrictions and then only displays readings.

## Water heater with a relay

Power Guard switches the relay on and off. The heater’s own thermostat sets the water temperature.

1. Open **Settings → Heating power and connection**. If heating power is unknown, enter the full rated power under **Water heater power (W)**. A relay can work without a power meter.
2. If you have a meter dedicated to this heater, select it under **Power source**. Keep the meter out of **Controlled devices**.
3. If you have an external sensor, select the correct input under **Temperature source**. Choose **Sensor type → Tank probe** if it measures the water inside the tank. **Surface sensor** readings are for display only.

<ExampleShot name="guide-tank-en" size="800x666" alt="External temperature source, tank probe and 200 litre tank volume." />

With a tank probe, **Temperature priority boost** is on by default. Below 40 °C, a price pause can end early if the minimum off time has elapsed and power is available. You can change the threshold. Normal control applies if the reading is missing or at least 90 minutes old.

## Choose price control and timing

1. Enable **Hot-water price control** on the heater card. Open **Price rules** and select **Fine-tune** for your heater. **Skip price peaks** targets price spikes. **Save more** also considers smaller price differences.
2. Check **Settings → Times and limits**. **Maximum time off** can trigger reheating even when price control is off. **Scheduled safety heating** has its own weekly time window.

## If the water stays cold

Open **Settings → Decisions and measurement details** on the heater card. Check **More → Control overview** for delays and available power. **On** confirms the switch position. A reading of 0 W can mean the thermostat has reached its target, but it cannot confirm water temperature.

If you see **The water heater may still be off**, check availability and reported on/off state in Homey. Power Guard follows up the restart and blocks further automatic switch-offs and price pauses until it confirms restoration. [Send a private support report](./support.md) if the warning persists.

## How long will heating take? {#duration}

In **Settings** on the heater card, enter tank volume and check heating power. If PG has no target reading, enter the value set on the thermostat. With a fresh tank temperature, PG can estimate heating time and check whether it fits in a cheaper period. A surface sensor is for display only.

If you have a dedicated meter, select it as the power source. It must measure only this heater. PG counts that power once and can fall back to the heater’s own watts when the external reading is missing.

## How Høiax power steps work {#steps}

Learning in External control needs consistent tank energy and electricity readings. A fresh low reserve reading can prioritise heating. When the price plan allows, Power Guard selects a step by profile.

::: details Power steps, temperature and reserves by profile
- **Home** uses the highest step that fits.
- **Night** uses the lowest step that can finish heating before expected demand.
- **Away** maintains the minimum reserve and can wait for a lower price or preheat before a scheduled return Home.

While a priority car needs more power, the heater can use its lowest step. Once the car reaches its limit, the heater can use spare capacity again.

Leaving the **normal setpoint** empty uses the heater’s own setting. During a price peak with enough hot water, price control can temporarily lower the setpoint by up to 5°C, down to 60°C. PG restores the normal target when heating is needed or the peak ends.

For **extra heating at low prices**, choose a 1–3°C increase. PG needs enough data to predict a low reserve before the next equally cheap period. Savings must cover estimated heat loss. The heater’s own safety programs still take precedence.
:::
