import test from 'node:test';import assert from 'node:assert/strict';import {kde,homography,transform,validQuad} from '../src/math.js';
test('boundary corrected KDE preserves count',()=>{const a=kde([[0,0],[.5,.5],[1,1]],1,1,.05,100,true);assert.ok(Math.abs(a.mass-3)<1e-10);});
test('physical dimensions preserve mass',()=>{const a=kde([[.2,.1],[0,0]],.4,.2,.02,100,true);assert.ok(Math.abs(a.mass-2)<1e-10);});
test('uncorrected kernel loses mass at corner',()=>{const a=kde([[0,0]],1,1,.05,100,false);assert.ok(Math.abs(a.mass-.25)<.01);});
test('homography maps four corners',()=>{const a=[[0,0],[10,0],[10,10],[0,10]],b=[[1,2],[9,1],[8,8],[2,9]];assert.ok(validQuad(a));const h=homography(a,b);a.forEach((p,i)=>transform(h,...p).forEach((v,j)=>assert.ok(Math.abs(v-b[i][j])<1e-8)));});
