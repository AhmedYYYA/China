import assert from 'node:assert/strict';
import {workspaceFocusIndex as step, workspaceFocusRestore as restore, focusWorkspaceElement as focus} from '../src/components/workspaces.mjs';
assert.equal(step('Tab',0,6),null);assert.equal(step('ArrowDown',5,6),0);assert.equal(step('ArrowUp',0,6),5);
assert.equal(step('Home',3,6),0);assert.equal(step('End',3,6),5);assert.equal(step('Enter',-1,6),0);assert.equal(step('Enter',2,6),null);
assert.equal(step('ArrowRight',1,6,true,true),0);assert.equal(step('ArrowLeft',1,6,true,true),2);assert.equal(step('ArrowRight',1,6),null);
const el=(region,visible=true,inert=false)=>({dataset:{action:'nav:knowledge'},disabled:false,getClientRects:()=>visible?[1]:[],closest:q=>q.includes('inert')?(inert?{}:null):{id:region},calls:0,focus(){this.calls++}});
const a=el('nav',false),m=el('mobile-nav');assert.equal(restore({getElementById:()=>a,querySelectorAll:()=>[a,m]},{id:'old',action:'nav:knowledge',region:'nav'}),true);assert.equal(m.calls,1);
assert.equal(focus(el('nav',true,true)),false);
console.log('PASS: M11 navigation focus compatibility');
