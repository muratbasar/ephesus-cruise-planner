# Ephesus Cruise Planner

Check how much time you have for Ephesus between docking and all aboard, including time to leave the ship and return to port.

[Open the interactive tool](https://muratbasar.github.io/ephesus-cruise-planner/) · [Download the project](https://github.com/muratbasar/ephesus-cruise-planner/archive/refs/heads/main.zip)

## Will the longer route fit?

For an 08:00 arrival and a 16:30 all-aboard deadline, reserve 60 minutes for disembarking and another 90 minutes for the return margin. That leaves 09:00 to 15:00 for the entire excursion, including transport. Move all aboard to 14:00 and the window shrinks to 3½ hours.

Use a single time convention and confirm the deadline on the ship. Scheduled sailing can be later than all aboard. This same-day calculation uses the longer duration of each itinerary. It cannot predict delays, opening hours or availability.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **ephesusancientcity.com** are part of the publisher’s travel portfolio.

- [Private Ephesus Tours](https://ephesusancientcity.com/ephesus-private-tour) — Check pickup options for your group.
- [Ephesus Shore Excursions](https://ephesusancientcity.com/ephesus-tours-for-cruise-passengers) — Review the 5–6 hour Ephesus and Artemis route and its return margin.
- [Ephesus Tours from Kusadasi](https://ephesusancientcity.com/tours/kusadasi) — Compare shorter and longer itineraries from the port.
