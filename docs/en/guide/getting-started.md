# Get started with Power Guard

<div class="pg-links">

[Already using PG and need help?](./troubleshooting.md#guide)

</div>

<div class="pg-short">

1. [Install PG and open settings.](#install-and-open-the-wizard)
2. [Select a meter, agreement and devices.](#complete-the-four-steps)
3. [Check that the readings on Home change.](#check-that-it-works)

<ExampleShot shot="house" />

</div>

With a whole-home meter and one controllable device you can see how Power Guard (PG) shares the available power. Add the meter and equipment to Homey through their suppliers’ apps first.

Wondering if it will work in your home? Check [supported equipment](./equipment.md) and explore [a day with Power Guard](./a-day.md).

## Install and open the wizard

<ReleaseNote install />

1. Follow the Homey App Store link above, select your Homey and install **Power Guard**.
2. Find Power Guard under **Apps** in Homey and open its app settings. Select **Get started** when the startup wizard appears.
3. Returning to an existing setup? Open **More → Power Guard setup → Review setup again**. The wizard fills in saved choices. **Later** keeps a draft so you can resume.

## Complete the four steps

1. **Your home** – Choose the [whole-home meter](./meter.md). Check the watts and the age of the reading. Verify the supply and main fuse against the details for your home. Choose the [desired power limit](./power.md). Use **Resolve later** when unsure.
2. **Electricity agreement** – Select **Spot price**, **Norgespris** or **Other fixed price** to match your agreement. Check [prices and grid tariff](./prices.md) before enabling price control.
3. **Equipment** – Select the [devices](./devices.md) PG may control. Check the target and deadline for each car. Enter the water heater’s rated heating power if asked. You can create a [heating schedule](./heating.md) later.
4. **Review** – Open any items that need attention. Choose **Save and apply** and wait for **Setup saved**. **Keep draft** leaves new choices unapplied.

## Check that it works

Open **Home**. Look for current household consumption and fresh readings. Open [Control overview](./overview.md) and find the device you selected. A correctly configured device can still be waiting for capacity.

If readings are missing, check the meter in Homey and select **Refresh reading** in the wizard. If PG needs access for OCPP Bridge, push notifications or Høiax through myUplink, see [Shared Homey API key](./notifications.md#api-key).
