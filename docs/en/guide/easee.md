# How do I set up Easee?

<div class="pg-short">

1. [Add Easee with dynamic charging.](#enable-direct-control)
2. [Check who controls the charger.](#enable-direct-control)
3. [Check Equalizer if charging waits.](#waiting-for-equalizer)

</div>

Use this guide when you’ve added the charger to Homey through the Easee app. If you paired it through [OCPP Bridge](./ocpp.md), follow that guide instead. Use one controller per physical charger.

## Enable direct control

1. Open **Devices → Add devices** in Power Guard. Tap **+ Add** next to Easee, look for **Dynamic charging** and select **Add and enable**.
2. Open **Charger → Settings**. Leave **Flow-controlled charger** off. Use **Check charging Flows** if other Flows might control the same charger. The check reads your setup. You’ll need to disable any conflicting actions in Homey yourself.
3. If you use a charging card or tag, enable **RFID / card-authorized charger**. Follow the **RFID: Card swipe required** prompt if it appears.
4. Choose a [charge plan](./charging.md), plug in a car that needs charging and look for measured power on **Home** when the plan allows charging.

With direct Easee control, Power Guard can pause at 0 A to keep the card authorisation active. With the Easee model in OCPP Bridge, a stop ends the session. The next start may need fresh authorisation.

## Why does charging start briefly before a pause?

After you plug in, the car may start charging while Power Guard learns how many phases it uses. The price plan can then pause charging. **Starting current** applies when charging starts or resumes. **Minimum current while charging** is how far Power Guard can reduce the current during charging before it needs to pause.

## Waiting for Equalizer

Look for **Charger → Easee Equalizer cooperation** when the card is available. Check **Limiting phase** and **Last update**. Equalizer may limit current even when **PG allows** shows a higher value. Power Guard waits while Equalizer holds charging on pause.

If you see **No fresh data**, [check the meter in Homey](./meter.md). See also [Charging paused](./charging-paused.md).
