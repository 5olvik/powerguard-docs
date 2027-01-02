# How do I charge my car with surplus solar power?

<div class="pg-short">

1. [Check production, import and export.](#confirm-your-readings)
2. [Select a solar mode for the charger.](#choose-a-solar-mode-for-each-charger)
3. [Find out why the car is waiting.](#why-is-the-car-waiting-in-bright-sunshine)

</div>

You need solar production readings in Homey, a main meter that measures both imports and exports, and a charger with adjustable current. A home battery can also export power. Power Guard uses separate production readings to work out the solar surplus.

## Confirm your readings

1. Open **Home → Solar → Measurement setup**. If the solar card is missing, check that Homey has detected solar production.
2. Under **Select production meters**, choose meters that count all production once. If you have a total meter and two submeters, choose the total alone or both submeters.
3. Confirm your meter selection and that the main meter shows net import as positive and export as negative. Select **Save measurement setup**.
4. Check that **Solar production now**, **Buying from the grid** and **Sending to the grid** match your system. If a value is unknown, check the readings before continuing.

## Choose a solar mode for each charger

Enable **More → Power Guard setup → Solar charging**. Open **Charger → Settings** on the correct card and find **Solar charging**.

- **Solar surplus only** waits for enough surplus to cover the starting current. Clouds and delayed readings may still lead to brief periods of grid use.
- **Solar + grid minimum** allows grid power for the starting current and the minimum needed to keep charging. Surplus solar power can increase charging above that level.
- **Off — ordinary charging** follows the usual [charge plan](./charging.md) without requiring solar surplus.

Turning off the main switch under **Power Guard setup** hides the solar choices and returns to ordinary charging. Power Guard remembers the mode for each charger.

## Why is the car waiting in bright sunshine?

Check how much power the house is using. Solar production alone tells you little about what’s left for the car. Before Power Guard increases charging using solar power, it needs two minutes of stable surplus. Readings must be no more than 30 seconds old, and Power Guard keeps a 200 W margin.

Stale readings hold back new increases. If the surplus falls, charging may slow down or pause. The price plan, battery target and [power limits](./power.md) still apply. **Charge now** on **Home** overrides solar mode and may draw power from the grid.

See [Charging paused](./charging-paused.md) if the surplus is stable but the car keeps waiting.
