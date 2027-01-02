# How do I set up Zaptec?

<div class="pg-short">

1. [Check access to the installation.](#connect-one-charger)
2. [Add the charger and verify permissions.](#connect-one-charger)
3. [Check shared limits for multiple chargers.](#multiple-chargers-on-one-installation)

</div>

Direct control requires version 1.12.0 or later of the Zaptec app in Homey. The charger must report charging status and let Homey change the installation current. Check that your Zaptec account has owner or service access to the installation.

## Connect one charger

1. Select standard charging in Zaptec. Check that Homey Energy or other automations aren’t controlling charging power at the same time.
2. In Power Guard, open **Devices → Add devices**. Select **+ Add** next to Zaptec, check **Dynamic charging** and tap **Add and enable**.
3. Open **Charger → Settings**. Look for **Direct control** and tap **Check access**. This check sends no charging commands.
4. Choose a [charge plan](./charging.md) and plug in a car that needs charging. Look for measured power on **Home**. Check that charging follows changes to the plan and resumes after a pause.

## Switch from your own Flows

If the card says **Own Flows**, your Flows carry out the commands. First check that your Zaptec app and account meet the requirements. Disable the old commands in Homey before choosing **Switch to direct control → Confirm and switch** under **Charger → Settings**. Then check access. Saving a key leaves the control method unchanged.

## If access is missing

Try Power Guard’s built-in access first. If you need a key, open **More → Power Guard setup → Shared Homey API key**. Use a key from the same Homey with permission to view apps, view all devices and control devices. Choose **Verify and save** or **Check saved key**, then check the charger again. Keep the key out of screenshots and support reports.

## Multiple chargers on one installation

**Shared Zaptec control may be unreliable. Use it at your own risk. Support is unavailable for this setup.**

Every charger with the same installation ID must be identified in Homey, added to Power Guard and set to direct dynamic control. One charger using its own Flows can block the whole group.

Power Guard sets one shared current limit per phase. Zaptec distributes the current and decides which car starts first. One car’s restrictions may hold back the group. You can’t start or stop individual group members independently with this method. It doesn’t provide Zaptec Sense control.

See [Charging paused](./charging-paused.md) for help reading current and waiting messages.

[Open the Zaptec app in the Homey App Store](https://homey.app/en-gb/app/com.zaptec/Zaptec/).
