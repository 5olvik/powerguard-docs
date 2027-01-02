# How do I set up Futurehome Charge?

<div class="pg-short">

1. [Find the charger in the Futurehome app.](#use-the-futurehome-app)
2. [Check Flows permission.](#if-access-is-denied)
3. [Using OCPP? Check the model.](#if-the-charger-came-from-ocpp-bridge)

</div>

First check which app added the charger to Homey. Follow the steps below if it came from the Futurehome app. If it came from OCPP Bridge, go to [OCPP Bridge setup](./ocpp.md).

## Use the Futurehome app

1. Open **Devices → Add devices** in Power Guard. Tap **+ Add** next to the Futurehome charger. Check that **Dynamic charging** is available and choose **Add and enable**.
2. Open **Charger → Settings → Futurehome**. Tap **Check access**. Power Guard checks for Flows permission and the Futurehome current-limit card. This check won’t start charging.
3. If you’re switching from [your own Flows](./charging.md#charging-via-flow), disable the old commands in Homey first. Then switch off **Flow-controlled charger** under **Settings**. With direct control, Power Guard uses Futurehome’s card itself.
4. Set a [charge plan](./charging.md) and plug in a car that needs charging. Follow the power reading on **Home** as charging starts, slows down, pauses and resumes.

## If access is denied

A 403 error means Power Guard needs a Homey API key with Flows permission, including permission to run actions.

1. Open **More → Power Guard setup → Shared Homey API key**. Follow the instructions for the same Homey as the charger.
2. Select **Verify and save** for a new key or **Check saved key** if you have one. Saving a key leaves the control method unchanged. Keep it out of screenshots and support reports.
3. Select **Check access** on the charger again. If the current-limit card is still missing, check that you chose a supported charger from the Futurehome app.

## If the charger came from OCPP Bridge

Select **Futurehome Charge** under **Charger → Settings → OCPP Bridge → Charger model**. Turn off **Pausing may end the session** in Bridge. Power Guard can then hold the session open at 0 A and resume after a confirmed pause.

Use only one controller for the physical charger. See [Charging paused](./charging-paused.md) if the car keeps waiting.

## Why does the current go up one step and then back down? {#current}

With **Futurehome Charge via OCPP Bridge**, PG can try an extra 1 A when the car draws up to 3 A less than the offer. On a single phase, fresh power and energy readings consistent with unchanged current can support this attempt. PG must measure a higher draw before taking another step.

If readings still confirm the same draw after at least one minute, PG can return to the previous limit. PG remembers it until the car is disconnected or the charger confirms a higher maximum.

To make room for heating and hot water, the charger must confirm both a lower limit and a lower offer. PG reserves the highest outstanding offer until fresh charger and household readings confirm spare capacity. [Read about command deadlines](./charging-panel.md#orders).
