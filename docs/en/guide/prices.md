# Set up electricity prices and grid charges

<div class="pg-links">

[Empty price chart](#if-price-data-is-missing) · [Norgespris](#use-norgespris)

</div>

<div class="pg-short">

1. [Choose a price source.](#choose-a-price-source)
2. [Include grid charges once.](#include-grid-charges-once)
3. [Check the chart on Home.](#read-the-chart-and-choose-a-price-profile)

<ExampleShot shot="prices" />

</div>

Power Guard uses one price source for charging, heating and hot water. Have your electricity and grid contracts handy so you can check which charges and taxes your price already includes.

## Choose a price source

1. Go to **More → Prices and grid tariff → Price source**.
2. Choose the source that has your electricity contract.
   - **Homey Energy** – Check **Energy → Settings → Electricity → Import Price** in the Homey mobile app. For dynamic prices, check the price region and formula. For a fixed price, check the amount per kWh.
   - **Power by the Hour** – You need a price device in this app on the same Homey. Select **Find price devices** in Power Guard. Choose **Price device** and confirm the **Currency** if prompted.
3. Select **Save price source** if you changed the selection. Check that the contract and price are correct. If **Use current Homey contract** appears, review the contract before confirming.

The spot price is the market price for your region. The price Power Guard uses for control can also include supplier markups, taxes and grid charges. A fixed electricity price can still give different total prices by day and night.

## Include grid charges once

Under **More → Prices and grid tariff → Grid tariff**, choose a **Grid-price basis**.

- **Automatic from grid contract** – Choose **Grid operator**, **Grid contract** and **Tax basis**. If new tax rates are missing at the start of the year, Power Guard marks grid charges as estimates.
- **Manual rates** – Enter the variable grid price per kWh including taxes and any applicable VAT. Leave out the electricity price and [capacity charge](./power.md).
- **Disabled** – Choose this if the price source already includes grid charges.

Confirm the details if prompted and select **Save**. Open **Home → Electricity price → Price basis and details** to check what is included.

**Is Save greyed out?** Look for an orange notice above the button. PG needs a confirmed price region and currency, even for fixed prices. Follow the advice for [Homey Energy](./messages.md#grid-market-homey) or [Power by the Hour](./messages.md#grid-market-pbth). Once the notice clears, check your selections, confirm again if prompted and select **Save**.

**Can’t find your grid contract?** Power Guard lists only contracts valid today for a household or cabin. If your selected contract has expired, PG checks for new rates. If they are still missing, try again after 30 minutes. Check your contract with the grid operator before choosing a different one or entering manual rates.

## Use Norgespris

If you already have the Norwegian Norgespris agreement, use the wizard to configure Power Guard. Enrolment in the agreement takes place outside the app.

1. Check **Import Price → Fixed Price** in Homey Energy. In Power Guard, open **More → Prices and grid tariff → Set up Norgespris**.
2. Confirm that the agreement is active. Choose the tax treatment, enter any supplier markup and compare **Expected fixed price** with **Read from Homey Energy**.
3. Select **Next**. Confirm the grid tariff and optionally select chargers for price-controlled charging plans. Check each target and deadline before selecting **Apply setup**.

## Read the chart and choose a price profile

Tap a bar under **Home → Electricity price** for the price and time. **Cheap** (green), **Normal** (blue) and **Expensive** (orange) are relative to prices across the local day. A green bar does not guarantee that charging can start.

Open **Advanced price rules** under **More → Prices and grid tariff**. Use **Price levels and colours** to adjust the chart, widget and Flows. Choose **Comfort**, **Balanced** or **Maximum savings** for heating, each water heater and charging. Changes save automatically.

All price-controlled chargers share a price profile. Enable price control separately for each device. **Maximum savings** selects the cheapest available hours. With prices in NOK, **Balanced** may choose to charge now at 83 øre/kWh if waiting would save only 3 øre/kWh.

## If price data is missing

Select **Refresh** under **Home → Electricity price**. Check the price source if the warning persists. Power Guard can still use saved prices that remain valid. An **Unknown** price level can mean part of the day is missing. [Charging](./charging-paused.md) can use known intervals but may have to wait. [Heating](./heating.md) uses the base setpoint when a price adjustment is unavailable.

## Fine-tune price rules {#details}

Open **More → Prices and grid tariff → Advanced price rules**. Each row summarises the current settings. Open **Fine-tune** to change individual values. **Custom** means you have your own combination. Selecting a profile saves it immediately. Also check that price control is enabled on the device.

::: details How price levels and thresholds work
- **Price levels and colours** use the median for the full local day, weighted by the duration of each price. In NOK, the default distance on either side is 5% of the absolute median, with a minimum of 1 øre/kWh. A median of 80 øre gives a distance of 4 øre. Uniform total prices are Normal. Unknown has a neutral colour. The current time marker only shows the time.
- **Heating** follows deviations from the daily average with its own thresholds. Check **Thermostats and limits**. On a thermostat with half-degree steps, a 0.2°C increase from 21°C can give 21.5°C. PG assumes whole degrees if the step is unknown.
- **Hot water** has a strategy and minimum estimated saving per tank. The default is NOK 0.20 per regular price pause. **Save more** considers smaller differences too. PG accounts for the reserve, heating time and maximum off-time. [See Høiax and relays](./hot-water.md).
- **Charging** shares one price profile. In NOK, Balanced can favour charging earlier if waiting would save less than 5 øre/kWh. Comfort uses 10 øre/kWh. Maximum savings looks for the cheapest hours. After two of eight hours have been charged, PG schedules the remaining six before the deadline. With battery control, PG uses an updated battery reading.

A switch between **15 and 60 minutes** follows the confirmed price interval at the next full hour. The [power budget](./power.md) includes a buffer. At 10 kW, a typical budget can be 9.8 kWh per hour or 2.45 kWh per quarter-hour.
:::
