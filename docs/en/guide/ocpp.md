# How do I connect a charger through OCPP Bridge?

<div class="pg-short">

1. [Check the current limit in OCPP Bridge.](#add-the-charger)
2. [Choose the charger model in PG.](#choose-the-right-model)
3. [Look for measured current on Home.](#check-that-charging-starts)

</div>

Use OCPP Bridge on the same Homey as Power Guard. You need a compatible OCPP 1.6 JSON charger that supports remote start, stop and current limits and reports measured current and power.

## Add the charger

1. Open **Charger → Do you have an OCPP charger?** in Power Guard. Follow the link to the Homey App Store. Install OCPP Bridge and add the charger through Bridge.
2. In Homey, open **Devices → your OCPP Bridge charger → Settings → Advanced settings → Highest charging current**. Check that the charger’s maximum current per phase is recorded. Power Guard reads this value automatically.
3. In Power Guard, open **Devices → Add devices**. Select **+ Add** next to the Bridge charger and then **Add and enable**. If the charger also appears in another app, use just one app to control it.
4. Open **Charger → Settings**. Leave **Flow-controlled charger** off. Check **Maximum from OCPP Bridge** and **Charger model** under **OCPP Bridge**.

## Choose the right model

- **Easee** and **Standard control** end the session on stop. A new start may require card authorisation. You don’t need a separate Easee device. If Power Guard finds the same charger in the Easee app, the lowest confirmed limit can restrict charging even with **Charge now**.
- **Futurehome Charge** pauses at 0 A. Turn off **Pausing may end the session** in OCPP Bridge. Power Guard needs to confirm the setting and that the charger is holding the pause before it can resume the same session.

The pencil on the charger card on **Home** changes only the car or charger picture. Use **Charger model** to change how Power Guard controls the charger.

## Check that charging starts

1. Choose a [charge plan](./charging.md) and plug in a car that needs charging. If **Home** shows an access reminder, open **More → Power Guard setup → Shared Homey API key**. Bridge needs Flows permission to run actions directly. You don’t need to create charging Flows.
2. Watch the charger card on **Home**. Bridge has up to 60 seconds to respond to a start request. After it responds, Power Guard can reserve power while the car wakes up. The default deadline for the whole command is 300 seconds.
3. Look for measured power. If the card says the car draws 10 A of 12 A available, the car is using 10 A. **Last measured** shows the age of a previous current reading. **Charger offers** appears when the offer differs from the limit set by Power Guard.

If the maximum current is missing, Power Guard waits before starting or increasing the current. Check the setting in Bridge. If the car stopped drawing power on its own, check the car’s battery limit and schedule before trying **Charge now** again. See also [Charging paused](./charging-paused.md).

## Why can heating and hot water continue while charging? {#capacity}

Once PG has confirmed that the car is drawing its maximum, heating and hot water already running can continue for up to 70 seconds while PG waits for fresh charger readings. New loads still have to meet the usual [start conditions](./protection.md#restore). Power and phase protection remain active.
