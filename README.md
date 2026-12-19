# Nested JSON Flattener to Dotted CSV

![make.fun competition](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)
![make.fun rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/captainhez666/json-flattener-csv/rank.svg)
![make.fun reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/captainhez666/json-flattener-csv/reward.svg)

`main.ts` (Node 22, no dependencies) reads one JSON object from stdin and
emits dotted-path CSV rows sorted lexicographically by full path. Empty
objects/arrays emit a `path,` row plus a `path.__empty__,` marker. Fields
containing commas, quotes or newlines are CSV-escaped; null is empty,
booleans are true/false, numbers use JSON formatting.

Competition: https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce
