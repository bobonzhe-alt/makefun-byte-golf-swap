import fs from "fs";
const [id] = fs.readdirSync("/input");
const done = fs.readFileSync("/input/"+id, "utf8").split("\n")
  .map(row => row.replace(/(.)(.)/gsu, "$2$1")).join("\n");
fs.writeFileSync("/output/"+id.slice(0,-3)+".out", done);
