# Choose who gets notifications

[Look up an alert](./messages.md) · [Create an API key](#api-key)

You can get a push notification if charging may finish late while someone else receives only power alarms. Push is off by default. You choose recipients independently of the people used for [presence and Holiday](./holiday.md).

<div class="pg-short">

1. [Choose recipients and notification type.](#set-push-notifications-for-each-person)
2. [Check permissions and API key.](#api-key)
3. [Test on one phone.](#if-the-phone-stays-silent)

</div>

## Set push notifications for each person

1. Open **More → Presence and push notifications → Push notifications**.
2. Select a Homey user under **Recipients**. Choose **Off**, **Normal push** or **Critical push** for each event.
3. Select the next person and set their alerts. Choose **Save push settings** when done. **Turn all off** applies to the selected person.
4. Under **Access and testing**, choose **Check access**. Check the name next to **Test only for** and select **Test normal**. The test goes only to the selected, saved recipient.

**Accepted by Homey** means Homey accepted the request. Check the phone for delivery. **Test critical** can sound even in silent mode. Check **More → Permissions** in Homey before testing.

## Which alerts do you need?

- **Power alarm and protection** sends one alert per incident, such as a sustained overload or missing readings. Routine power reductions do not trigger this alarm.
- **Control failures** can alert you when Power Guard repeatedly has to correct the same heating setting.
- You can enable **Car plugged in** and **Charging may finish late** independently.
- **Holiday without planned preheating** can remind you once per automatic Holiday period. Choose **Off** or **Normal push**.

## Turn Homey Timeline messages on or off

Go to **More → Power Guard setup → Features** and change **Timeline notifications**. This leaves direct push, [Flows](./flows.md), the event log and power protection unchanged.

## If Power Guard lacks access {#api-key}

Try **Check access** under push notifications first. If you have saved a key, choose **More → Power Guard setup → Shared Homey API key → Check saved key**. If Power Guard still lacks **Flows** permission, you can create a key.

<ExampleShot name="guide-key-en" size="796x1056" alt="Shared Homey API key with Open my.homey.app, an empty key field and Verify and save." marks="63,78,89" />

1. Choose **Open my.homey.app** in the key settings and select the correct Homey.
2. Go to **Settings → API Keys → New API Key**. Name it **Power Guard**, select **Flows** for push and choose **Create**. Grant only the permissions you need.
3. Copy the key before closing the window. Homey shows it only once. Paste it into **New Homey API key** in Power Guard and choose **Verify and save**. Keep the key out of screenshots and support reports.
4. Return to **Access and testing** and try **Test normal**.

[Homey’s guide to API keys](https://support.homey.app/hc/en-us/articles/8178797067292-Create-and-use-API-Keys-on-Homey-Pro).

**Flows** permission also covers [Futurehome](./futurehome.md), [OCPP Bridge](./ocpp.md) and program changes for [Høiax](./hot-water.md). [Zaptec](./zaptec.md) requires different permissions.

The reminder on **Home** can appear even without push recipients. Selecting **Hide** dismisses it for everyone on this Homey. You can turn it back on in the key settings.

## If the phone stays silent

Check that at least one alert is enabled and saved for the right person. Select **Refresh** if the recipient is missing. Check **More → Event log** for the time and cause. Power Guard needs to be running to detect events and send alerts. [Get help with notifications](./support.md).
