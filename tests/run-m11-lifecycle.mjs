import assert from 'node:assert/strict';
import {installLocalLifecycle} from '../src/components/workspaces.mjs';
const l={},doc={visibilityState:'visible',addEventListener:(n,f)=>l[n]=f,removeEventListener:n=>delete l[n]},env={addEventListener:(n,f)=>l[n]=f,removeEventListener:n=>delete l[n]};
let hidden=0,shown=0;const stop=installLocalLifecycle(doc,env,()=>hidden++,()=>shown++);
assert.equal(hidden,0);doc.visibilityState='hidden';l.visibilitychange();l.pagehide();assert.equal(hidden,1);
doc.visibilityState='visible';l.visibilitychange();l.pageshow();assert.equal(shown,1);l.pagehide();l.pageshow();assert.equal(hidden,2);assert.equal(shown,2);
const late=l.pagehide;stop();late();assert.equal(hidden,2);assert.equal(Object.keys(l).length,0);
console.log('PASS: lifecycle signal handling');
