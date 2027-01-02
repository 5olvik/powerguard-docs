# Use presence, Holiday and preheating

<div class="pg-short">

1. [Select whose presence counts.](#choose-whose-presence-counts)
2. [Start Holiday manually or automatically.](#start-and-end-holiday)
3. [Plan heating and hot water for your return.](#plan-your-return)

<ExampleShot name="guide-return-en" size="772x316" alt="Return scheduled for 10 January 2027 at 17:00 in Homey’s time zone." />

</div>

Let Homey choose a temperature profile when someone arrives, leaves or falls asleep. When you travel, you can plan to heat rooms and hot water before you get back. Both manual and automatic **Holiday** work without a weekly plan.

## Choose whose presence counts

1. Open **More → Presence and push notifications**.
2. Turn on **Use selected Homey users** and select the people to include.
3. Check **Home → Active mode** when their status in Homey changes.

**Home** applies when at least one selected person is home and awake. **Night** applies when all selected people at home are asleep. **Away** requires everyone selected to be confirmed away.

A [shared weekly plan](./heating.md) can still switch profiles while the house is empty. The switch lasts until the next scheduled change or a change in presence or sleep status. **Holiday** takes precedence.

## Start and end Holiday

- **Automatically.** On the same page, turn on **Automatic Holiday mode** and set **Away before Holiday (h)**. Only confirmed time away counts. Holiday ends when Homey detects that a selected person is home.
- **Manually.** With presence on and automatic Holiday off, select **Activate Holiday** on **Home**. Select **End Holiday** yourself when you get back. If presence is off, choose **Holiday** and later **Home** under **Active mode**.

## Plan your return

1. Open **Heat → Preheating**. Set **Expected arrival** to the date and time you expect to be home, in Homey’s time zone.
2. Enable **Smart room preheating**. Open **Rooms and timing**, choose thermostats and set how early heating can start. Power Guard uses **Fallback (min)** when it lacks recent data on how quickly a room warms up.
3. Choose **Preheat hot water** separately. [Power Guard must control your Høiax heater](./hot-water.md). **Prefer cheaper hours** can move the start earlier. If prices are missing, Power Guard uses timing alone.
4. Select **Save preheating**. During Holiday, you can also edit the time under **Home → Active mode → Expected arrival → Save arrival**.

Look for **Start**, **Expected ready** and **Target time** for the selected rooms. Other rooms get their **Home** targets at the expected arrival time. Set a new arrival for each trip. Previously saved start times keep their original meaning until edited.

## If heating does not start

- Missing a thermostat in **Rooms and timing**? Check [Controlled devices](./devices.md) and **Price control** on its card under **Heat → Temperatures**. Heat pumps do not appear in the room list.
- **Preheat before profile changes** appears only with an active shared weekly plan. Enable it under **Heat → Preheating** to start heating before the next higher scheduled setpoint.
- Check for temperature holds and look under **More → Control overview**. Limited available power can delay heating.
