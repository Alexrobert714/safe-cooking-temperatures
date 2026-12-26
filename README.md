# Safe cooking temperatures

Minimum internal temperatures for nine kinds of food as JSON, with a small Node.js checker for recipe apps, thermometer projects and kitchen dashboards. No dependencies.

```
$ node check.js "ground beef" 158F
Not yet: ground beef, veal and lamb needs 160F (71C), reading is 158F.

$ node check.js salmon 64C
Reached: fish with fins needs 145F (63C).
```

From code:

```js
const { check } = require("./check.js");
check("chicken thighs", "165F").reached; // true
```

`temperatures.json` has the food, the words that match it, the minimum in Fahrenheit and Celsius, and any rest time in minutes. Exit codes are 0 for reached, 3 for not yet and 2 for a food that is not listed.

## Where the numbers come from

They are the US government minimums, taken from the [safe internal temperature chart on RecipeFab](https://recipefab.com/kitchen-calculators/safe-internal-temperature-chart/), which I run. Celsius is rounded to the nearest degree, so the checker always compares in Fahrenheit.

## Before you rely on it

- Measure the thickest part, away from bone and fat.
- When a name fits more than one row, such as "turkey burger", the higher temperature is used.
- Other countries publish different figures. Use your own food agency's advice where it differs.
