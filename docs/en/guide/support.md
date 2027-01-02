<script setup>
import SupportActions from '../../.vitepress/theme/SupportActions.vue'
</script>

# Report a problem and follow up privately

<SupportActions />

<div class="pg-short">

1. [Describe the issue and when it happened.](#submit-a-support-case)
2. [Decide whether to include a report.](#include-a-homey-report)
3. [Use the case number to follow up.](#find-a-reply-or-add-information)

<ExampleShot name="guide-support-en" size="796x384" alt="Report a problem under Troubleshooting and support." />

</div>

**Contact support** opens the Power Guard form in NorthGuard Support. You'll get a reply by email. If you already have a case, you can also reply to the email with your case number.

## Submit a support case

Open **More → Troubleshooting and support** in Power Guard. Choose **Report a problem** to open a case. For a question that needs no logs, choose **I have a question**.

1. Check **More → Event log** for the time of the incident. Under **What happened?**, identify the device and describe what you saw. For example, “Charging stopped at 05:10 with the battery at 62%. My target was 80% by 07:00.”
2. Under **When did it happen?**, select **Now** or **Choose time**. Open **More details (optional)** to explain what you expected.
3. If you see **Reply email (required)**, enter an address where you can receive replies. If you see **Prepare text for support**, [use the contact form](#contact-form).
4. Choose **Send to support** to submit the case without logs. To include a report, follow the steps below before sending.

### Include a Homey report

<ExampleShot name="guide-report-en" size="796x564" alt="Optional Homey report with settings and status selected and the preview button." marks="10,36,85" />

Open **More → Troubleshooting and support → Report a problem** in Power Guard and fill in the form. If you already have a case, [add the report to it](#find-a-reply-or-add-information).

1. Select **Include a Homey report** if available. This requires a Homey App Store installation of Power Guard.
2. Decide whether to leave **Include settings and status** checked. It can include device names and readings.
3. Select **Preview report** and open **Report and technical details**. The log can show power use, charging and actions taken by Power Guard. Homey also attaches app logs. Details refresh when you send.
4. Choose **Send case and report** if you want to share the contents.

NorthGuard Support receives the description, time, email address, app version, PG reference and any report ID. Homey sends the diagnostic report separately to the developer. **Keep reports and case details private.** Leave out passwords and API keys.

### If you see “Prepare text for support” {#contact-form}

1. Select **Prepare text for support** and review the summary. Your case is still a draft.
2. Choose **Copy text**, then **Open contact form**. If Homey has already confirmed a report, you may see **Copy text and report ID**.
3. Choose **Power Guard** if prompted, paste the text and submit the form.

## Find a reply or add information

A **case number** confirms that your case was created. Reply to the email with that number to add information to the same case. You can also choose **I already have a case** in the app.

If support asks for a report later, choose **Create a report**, enter a description and select **Preview report**. Open the details, review them and select **Copy report**. Share it privately in your existing case. Previewing sends nothing.

**Automatic log reports** are off by default, require separate consent and never open a case.

## If confirmation is missing

Select **Check submission** if available. Check your email and existing cases before trying again. A **PG reference** identifies the draft. A **Homey report ID** confirms only the report. If the cause remains unclear, [troubleshoot in the app](./troubleshooting.md).

## Automatic log reporting {#automatic}

Check the saved choice under **More → Troubleshooting and support**. It requires an App Store installation and separate consent on that Homey. For selected serious or recurring faults, PG can send a report to the developer via Homey. Homey includes app logs. Ordinary waiting does not trigger a report.

::: details How often can PG send a report?
PG attempts at most three reports in 24 hours and only one per issue and device in that period. Uncertain delivery blocks new automatic attempts. Choose **Report a problem** separately if you want a support reply.

After an update, check the app version in Homey. Avoid uninstalling as a first troubleshooting step because it can erase app data.
:::
