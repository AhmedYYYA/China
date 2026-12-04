// M08 local regression runner. No network or deployment. Run from repository root.
import {spawnSync} from "node:child_process";
const suites=["tests/m02-data.test.mjs","prototype/smoke.mjs","tests/run-m04.mjs","tests/run-m05.mjs","tests/run-m06.mjs","tests/run-m06-ui.mjs","tests/run-m07.mjs","tests/run-m07-ui.mjs"];
let failures=0;
for(const file of suites){console.log("\n=== "+file+" ===");const r=spawnSync(process.execPath,[file],{stdio:"inherit"});if(r.error||r.status!==0){failures++;console.error("Suite failed:",file,r.error?.message??r.status);}}
console.log("\n"+(suites.length-failures)+"/"+suites.length+" suite wrappers passed.");
if(failures)process.exitCode=1;
