// Prints the web generator's card for a profile JSON, so tests can compare it with the Python CLI.
const v = require("../docs/vcc-badges.js");
const p = JSON.parse(require("fs").readFileSync(process.argv[2], "utf8"));
process.stdout.write(v.card(p, process.argv[3], +process.argv[4], process.argv[5] === "1", null, process.argv[6] === "1"));
