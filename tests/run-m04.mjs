import {readFileSync} from 'node:fs';
import {foundationTests} from './m04-foundation.test.mjs';
const root=new URL('../data/exhibitions/zhuhai-2026/',import.meta.url);
const names=["manifest.json","event.json","exhibitors.json","geography.json","taxonomy.json","programme.json","references.json","directory-source-rows.json","map-directory-crosscheck.json","directory-reconciliation.json","m01-reconciliation-summary.json"];
const input=Object.fromEntries(names.map(n=>[n,JSON.parse(readFileSync(new URL(n,root),'utf8'))]));
const results=await foundationTests(input);for(const r of results)console.log((r.passed?'PASS ':'FAIL ')+r.name+(r.error?' '+r.error:''));if(results.some(r=>!r.passed))process.exitCode=1;
