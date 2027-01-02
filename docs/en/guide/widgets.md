# Add widgets and check energy history

<div class="pg-short">

1. [Add a widget to your dashboard.](#add-a-widget-in-homey)
2. [Select devices for the house view.](#show-a-custom-group-in-house-overview)
3. [Compare energy use across days.](#history)

</div>

Choose **Power Guard** to see current household power or **Energy Overview** to track energy use in kWh. You need a Homey dashboard for widgets. You can also [check history directly in the app](#history).

## Add a widget in Homey

1. Open the Homey dashboard you want to use and start editing.
2. Choose to add a widget and find **Power Guard** in the list of apps.
3. Choose one of the six widgets below. Select a view if prompted and save the dashboard.

| Widget | What it shows |
| --- | --- |
| **Power Guard** | Household power, the current limit and charging status. |
| **House overview** | Power use by group. Tap a car to view and change charging options. |
| **Controlled devices** | The devices Power Guard manages and what it is doing with them. |
| **Electricity Price** | Current price and an optional chart for the next 12 hours or the full day. |
| **Energy Overview** | Energy use over time, with optional live watts by category. |
| **Capacity Tariff** | Remaining budget, daily peaks and the month’s TOP3. |

<ExampleShot shot="house" />

## Show a custom group in House overview

1. In Power Guard, open **More → House overview → Create new group**. Enter a name such as **Lights**.
2. Choose a location, icon and devices. Select **Create group**. You can have three custom groups. Saving moves a device out of its previous group.
3. Tap **Lights** in the widget to see current power and estimated energy use since midnight. Grouping only changes the display.

To show temperatures above the house, choose sensors for **Indoors** and **Outdoors** under **Widget temperatures** and select **Save changes**.

## Compare days and months {#history}

1. Open **More → Consumption and history → History**. Choose a period such as **7 days** or **This month**.
2. To change the period **Energy Overview** opens with, select it under **Dashboard**. You can group devices under **Categories**, then enable **Show categories live in widget** under **Dashboard**.
3. Open **Home → Capacity tariff → View months** to compare months. Use the arrows to switch years.

**Consumption this month** shows recorded kWh so far, including today. **Estimated month total** uses completed days with sufficient data. Homey Insights readings can fill gaps in the estimate without changing recorded consumption.

<ExampleShot shot="energy" />

## If readings are missing or differ

**Partial** means some readings are missing. **No data** means consumption is unknown. An empty month cannot be counted as 0 kWh. [Check the household meter](./meter.md) if readings are old.

The meter also covers equipment without individual readings. This can make the total differ from the sum of the devices. [Read about power and grid tariffs](./power.md).

## Readings and language in widgets

**House overview** shows up to three cars per page. The group view returns after ten seconds without interaction, except while editing or saving. **Indoor** and **Outdoor** show the last temperature for up to 18 hours. Check timestamps and availability in Homey if a reading is stale or missing.

If the title stays in an old language, reopen the view and check the Homey language. Some titles follow the language used when the widget was added. Keep a note of your settings if you decide to add the widget again.

## Virtual devices in Homey

- **Power Guard** shows app status and the main switch.
- **[Charging panel](./charging-panel.md)** provides shortcuts for a single charger.
- **EV Battery** lets you enter a percentage manually. It cannot read the car by itself.

These devices use data in PG. They cannot serve as a second household meter.

The **Reset statistics** Flow card clears the in-memory power buffer, counters and mitigation history. It preserves energy history.
