# Dock and Dispatch Kit

Three small browser tools for everyday supply chain tasks.

| Tool | What it does |
| --- | --- |
| Receiving | Matches the purchase order, the counted quantity and the packing slip, converting cases to units |
| Appointments | Builds one confirmation with facility time in Eastern and Central |
| Load comparison | Shows what two loads leave after fuel, tolls and trip costs, plus the per-hour figure |

## Run it
Download the folder and open `index.html` in a browser. No install and no server. Entries are not saved or sent.

## Example
3 cases of 12 ordered is 36 units. Counting 33 is flagged as 3 short.

## Tests
`node test.js` checks the calculations in `logic.js`, the same file the page runs.

## Limits
A learning project. It is not a warehouse system, route planner or compliance tool.

## How it was made
