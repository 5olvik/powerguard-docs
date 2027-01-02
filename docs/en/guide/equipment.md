# Which devices does Power Guard support?

<div class="pg-short">

1. [Find a meter for your whole home.](#meters)
2. [Check how to control your charger.](#chargers)
3. [Verify the devices in Homey.](#check)

</div>

To manage a [household power limit](./power.md), you need a whole-home meter and at least one device Power Guard can control. Already have a meter and a charger in Homey? Start with EV charging and add heating later.

The brands below are examples. The features available depend on your model and what its Homey app lets you measure and control.

## HAN and whole-home meters {#meters}

**Tibber Pulse**, **Futurehome HAN** and **Easee Equalizer** are examples of whole-home meters. Check that Homey receives fresh readings of the entire home’s power in watts. Phase protection also requires valid current readings for individual phases.

Choose a [primary meter and optional backup](./meter.md) under **More → Power Guard setup → Power Meter**. Both meters must cover the same consumption. Does your meter measure just the water heater? Select it under **Power source** in the [heater settings](./hot-water.md).

## EV chargers {#chargers}

First check which app added the charger to Homey. Use one control method per physical charger.

- **[Easee](./easee.md)** – The Easee app supports dynamic charging. Check whether the charger requires an RFID card or tag.
- **[Zaptec](./zaptec.md)** – Direct control requires Zaptec app version 1.12.0 or later, access to the installation and permission to change the installation current.
- **[Futurehome Charge](./futurehome.md)** – With the Futurehome app, Power Guard uses the supplier’s current-limit Flow card. Select **Charger → Settings → Futurehome → Check access**.
- **[OCPP Bridge](./ocpp.md)** – For compatible OCPP 1.6 JSON chargers with remote start, stop, current limits and readings of both current and power. Choose the correct **Charger model** in Power Guard. Easee and Futurehome Charge handle pauses differently.

Can you only control your charger through Flow cards? Check [the requirements for charging Flows](./charging.md#charging-via-flow). To [charge with surplus solar](./solar.md), you also need solar production readings and a household meter that measures both imports and exports.

## Do I need my car in Homey too? {#cars}

You can [plan charging](./charging.md) in hours or kWh without a car app. To charge to **80%**, for example, you need the battery level. Under **Charger → Charge plan → Battery source**, select a sensor from the car’s app, the manual **EV Battery** device or **Battery via Flow**. Changing the car picture on Home has no effect on these settings.

## Thermostats, panel heaters and heat pumps {#heating}

- **Thermostats** – To follow a [heating schedule](./heating.md), Homey must be able to change the target temperature. On **Heatit Z-TRM3** and **Z-TRM6**, the reading depends on which sensor the thermostat uses for regulation.
- **Panel heaters** – Power Guard can turn an **Adax** heater off during high demand and apply the current profile temperature when power is available again.
- **Heat pumps** – On supported models, PG can adjust the temperature and use room sensors to control the fan. Heat pumps are excluded from price and power control.

An ordinary on/off relay without a power meter is excluded from power control by default. See the [options for each device](./devices.md).

## Water heaters {#hot-water}

**Høiax Connected** uses the official myUplink app. Choose whether Power Guard controls the tank or just displays readings.

**Relay-controlled heaters** can switch on and off without a dedicated power meter. The heater’s thermostat regulates water temperature. If you use a **Fibaro Smart Implant** with an external probe, choose the input reporting the connected probe’s temperature. See [water heater and tank probe setup](./hot-water.md).

## Check your equipment in Homey {#check}

1. Open the device in Homey. Check the readings and which settings you can change.
2. For equipment PG should control, open **Devices → Controlled devices → Add devices**. Select **+ Add** and review the proposed control method before choosing **Add and enable**.
3. Look for the device in [Control overview](./overview.md). If an option is missing, [check access](./notifications.md#api-key) or [contact support](./support.md) with the model and the name of the Homey app.
