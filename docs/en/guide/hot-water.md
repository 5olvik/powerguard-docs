# Set up hot water with Høiax or a relay

First add your water heater or its relay under [Devices → Controlled devices](./devices.md). Open **Heat → Hot water** and find the card for your domestic hot water (DHW) heater.

## Høiax Connected via myUplink

Use the heater from the official myUplink app in Homey. The old unofficial Høiax app is unsupported.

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

With a tank probe, **Temperature priority boost** is on by default. Below 40 °C, a price pause can end early if the minimum off time has elapsed and power is available. You can change the threshold. Normal control applies if the reading is missing or at least 90 minutes old.

## Choose price control and timing

1. Enable **Hot-water price control** on the heater card. Open **Price rules** and select **Fine-tune** for your heater. **Skip price peaks** targets price spikes. **Save more** also considers smaller price differences.
2. Check **Settings → Times and limits**. **Maximum time off** can trigger reheating even when price control is off. **Scheduled safety heating** has its own weekly time window.

## If the water stays cold

Open **Settings → Decisions and measurement details** on the heater card. Check **More → Control overview** for delays and available power. **On** confirms the switch position. A reading of 0 W can mean the thermostat has reached its target, but it cannot confirm water temperature.

If you see **The water heater may still be off**, check availability and reported on/off state in Homey. Power Guard follows up the restart and blocks further automatic switch-offs and price pauses until it confirms restoration. [Send a private support report](./support.md) if the warning persists.
