(function(){var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=/* @__PURE__ */ o(((e,t)=>{t.exports={}})),u=(/* @__PURE__ */ o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?i(e):typeof r==`function`&&r.amd?r([`exports`],i):(n=typeof globalThis<`u`?globalThis:n||self,i(n.wasmoon={}))})(n,(function(e){"use strict";var t=typeof document<`u`?document.currentScript:null;e.LuaReturn=void 0,(function(e){e[e.Ok=0]=`Ok`,e[e.Yield=1]=`Yield`,e[e.ErrorRun=2]=`ErrorRun`,e[e.ErrorSyntax=3]=`ErrorSyntax`,e[e.ErrorMem=4]=`ErrorMem`,e[e.ErrorErr=5]=`ErrorErr`,e[e.ErrorFile=6]=`ErrorFile`})(e.LuaReturn||={});let n=-1001e3;e.LuaType=void 0,(function(e){e[e.None=-1]=`None`,e[e.Nil=0]=`Nil`,e[e.Boolean=1]=`Boolean`,e[e.LightUserdata=2]=`LightUserdata`,e[e.Number=3]=`Number`,e[e.String=4]=`String`,e[e.Table=5]=`Table`,e[e.Function=6]=`Function`,e[e.Userdata=7]=`Userdata`,e[e.Thread=8]=`Thread`})(e.LuaType||={}),e.LuaEventCodes=void 0,(function(e){e[e.Call=0]=`Call`,e[e.Ret=1]=`Ret`,e[e.Line=2]=`Line`,e[e.Count=3]=`Count`,e[e.TailCall=4]=`TailCall`})(e.LuaEventCodes||={}),e.LuaEventMasks=void 0,(function(e){e[e.Call=1]=`Call`,e[e.Ret=2]=`Ret`,e[e.Line=4]=`Line`,e[e.Count=8]=`Count`})(e.LuaEventMasks||={}),e.LuaLibraries=void 0,(function(e){e.Base=`_G`,e.Coroutine=`coroutine`,e.Table=`table`,e.IO=`io`,e.OS=`os`,e.String=`string`,e.UTF8=`utf8`,e.Math=`math`,e.Debug=`debug`,e.Package=`package`})(e.LuaLibraries||={});class r extends Error{}class i{constructor(e,t){this.target=e,this.options=t}}class a extends Number{}class o extends Array{}class s{constructor(e,t,n,r){this.closed=!1,this.lua=e,this.typeExtensions=t,this.address=n,this.parent=r}newThread(){let e=this.lua.lua_newthread(this.address);if(!e)throw Error(`lua_newthread returned a null pointer`);return new s(this.lua,this.typeExtensions,e,this.parent||this)}resetThread(){this.assertOk(this.lua.lua_resetthread(this.address))}loadString(e,t){let n=this.lua.module.lengthBytesUTF8(e),r=n+1,i=this.lua.module._malloc(r);try{this.lua.module.stringToUTF8(e,i,r),this.assertOk(this.lua.luaL_loadbufferx(this.address,i,n,t??i,null))}finally{this.lua.module._free(i)}}loadFile(e){this.assertOk(this.lua.luaL_loadfilex(this.address,e,null))}resume(e=0){let t=this.lua.module._malloc(4);try{return this.lua.module.setValue(t,0,`i32`),{result:this.lua.lua_resume(this.address,null,e,t),resultCount:this.lua.module.getValue(t,`i32`)}}finally{this.lua.module._free(t)}}getTop(){return this.lua.lua_gettop(this.address)}setTop(e){this.lua.lua_settop(this.address,e)}remove(e){return this.lua.lua_remove(this.address,e)}setField(e,t,n){e=this.lua.lua_absindex(this.address,e),this.pushValue(n),this.lua.lua_setfield(this.address,e,t)}async run(t=0,n){let i=this.timeout;try{n?.timeout!==void 0&&this.setTimeout(Date.now()+n.timeout);let i=this.resume(t);for(;i.result===e.LuaReturn.Yield;){if(this.timeout&&Date.now()>this.timeout)throw i.resultCount>0&&this.pop(i.resultCount),new r(`thread timeout exceeded`);if(i.resultCount>0){let e=this.getValue(-1);this.pop(i.resultCount),e===Promise.resolve(e)?await e:await new Promise(e=>setImmediate(e))}else await new Promise(e=>setImmediate(e));i=this.resume(0)}return this.assertOk(i.result),this.getStackValues()}finally{n?.timeout!==void 0&&this.setTimeout(i)}}runSync(e=0){let t=this.getTop()-e-1;return this.assertOk(this.lua.lua_pcallk(this.address,e,-1,0,0,null)),this.getStackValues(t)}pop(e=1){this.lua.lua_pop(this.address,e)}call(t,...n){let r=this.lua.lua_getglobal(this.address,t);if(r!==e.LuaType.Function)throw Error(`A function of type '${r}' was pushed, expected is ${e.LuaType.Function}`);for(let e of n)this.pushValue(e);let i=this.getTop()-n.length-1;return this.lua.lua_callk(this.address,n.length,-1,0,null),this.getStackValues(i)}getStackValues(e=0){let t=this.getTop()-e,n=new o(t);for(let r=0;r<t;r++)n[r]=this.getValue(e+r+1);return n}stateToThread(e){return e===this.parent?.address?this.parent:new s(this.lua,this.typeExtensions,e,this.parent||this)}pushValue(e,t){let n=this.getValueDecorations(e),r=n.target;if(r instanceof s){this.lua.lua_pushthread(r.address)!==1&&this.lua.lua_xmove(r.address,this.address,1);return}let i=this.getTop();switch(typeof r){case`undefined`:this.lua.lua_pushnil(this.address);break;case`number`:Number.isInteger(r)?this.lua.lua_pushinteger(this.address,BigInt(r)):this.lua.lua_pushnumber(this.address,r);break;case`string`:this.lua.lua_pushstring(this.address,r);break;case`boolean`:this.lua.lua_pushboolean(this.address,+!!r);break;default:if(!this.typeExtensions.find(e=>e.extension.pushValue(this,n,t)))throw Error(`The type '${typeof r}' is not supported by Lua`)}if(n.options.metatable&&this.setMetatable(-1,n.options.metatable),this.getTop()!==i+1)throw Error(`pushValue expected stack size ${i+1}, got ${this.getTop()}`)}setMetatable(e,t){if(e=this.lua.lua_absindex(this.address,e),this.lua.lua_getmetatable(this.address,e)){this.pop(1);let t=this.getMetatableName(e);throw Error(`data already has associated metatable: ${t||`unknown name`}`)}this.pushValue(t),this.lua.lua_setmetatable(this.address,e)}getMetatableName(t){let n=this.lua.luaL_getmetafield(this.address,t,`__name`);if(n===e.LuaType.Nil)return;if(n!==e.LuaType.String){this.pop(1);return}let r=this.lua.lua_tolstring(this.address,-1,null);return this.pop(1),r}getValue(t,n,r){t=this.lua.lua_absindex(this.address,t);let i=n??this.lua.lua_type(this.address,t);switch(i){case e.LuaType.None:return;case e.LuaType.Nil:return null;case e.LuaType.Number:return this.lua.lua_tonumberx(this.address,t,null);case e.LuaType.String:return this.lua.lua_tolstring(this.address,t,null);case e.LuaType.Boolean:return!!this.lua.lua_toboolean(this.address,t);case e.LuaType.Thread:return this.stateToThread(this.lua.lua_tothread(this.address,t));default:{let n;(i===e.LuaType.Table||i===e.LuaType.Userdata)&&(n=this.getMetatableName(t));let o=this.typeExtensions.find(e=>e.extension.isType(this,t,i,n));return o?o.extension.getValue(this,t,r):(console.warn(`The type '${this.lua.lua_typename(this.address,i)}' returned is not supported on JS`),new a(this.lua.lua_topointer(this.address,t)))}}}close(){this.isClosed()||(this.hookFunctionPointer&&this.lua.module.removeFunction(this.hookFunctionPointer),this.closed=!0)}setTimeout(t){t&&t>0?(this.hookFunctionPointer||=this.lua.module.addFunction(()=>{Date.now()>t&&(this.pushValue(new r(`thread timeout exceeded`)),this.lua.lua_error(this.address))},`vii`),this.lua.lua_sethook(this.address,this.hookFunctionPointer,e.LuaEventMasks.Count,1e3),this.timeout=t):this.hookFunctionPointer&&(this.hookFunctionPointer=void 0,this.timeout=void 0,this.lua.lua_sethook(this.address,null,0,0))}getTimeout(){return this.timeout}getPointer(e){return new a(this.lua.lua_topointer(this.address,e))}isClosed(){return!this.address||this.closed||!!this.parent?.isClosed()}indexToString(e){let t=this.lua.luaL_tolstring(this.address,e,null);return this.pop(),t}dumpStack(e=console.log){let t=this.getTop();for(let n=1;n<=t;n++){let t=this.lua.lua_type(this.address,n),r=this.lua.lua_typename(this.address,t),i=this.getPointer(n),a=this.indexToString(n),o=this.getValue(n,t);e(n,r,i,a,o)}}assertOk(t){if(t!==e.LuaReturn.Ok&&t!==e.LuaReturn.Yield){let n=e.LuaReturn[t],r=/* @__PURE__ */ Error(`Lua Error(${n}/${t})`);if(this.getTop()>0){if(t===e.LuaReturn.ErrorMem)r.message=this.lua.lua_tolstring(this.address,-1,null);else{let e=this.getValue(-1);e instanceof Error&&(r.stack=e.stack),r.message=this.indexToString(-1)}}if(t!==e.LuaReturn.ErrorMem)try{this.lua.luaL_traceback(this.address,this.address,null,1);let e=this.lua.lua_tolstring(this.address,-1,null);e.trim()!==`stack traceback:`&&(r.message=`${r.message}\n${e}`),this.pop(1)}catch(e){console.warn(`Failed to generate stack trace`,e)}throw r}}getValueDecorations(e){return e instanceof i?e:new i(e,{})}}class u extends s{constructor(e,t){if(t){let t={memoryUsed:0},n=e.module.addFunction((n,r,i,a)=>{if(a===0)return r&&(t.memoryUsed-=i,e.module._free(r)),0;let o=r?a-i:a,s=t.memoryUsed+o;if(a>i&&t.memoryMax&&s>t.memoryMax)return 0;let c=e.module._realloc(r,a);return c&&(t.memoryUsed=s),c},`iiiii`),r=e.lua_newstate(n,null);if(!r)throw e.module.removeFunction(n),Error(`lua_newstate returned a null pointer`);super(e,[],r),this.memoryStats=t,this.allocatorFunctionPointer=n}else super(e,[],e.luaL_newstate());if(this.isClosed())throw Error(`Global state could not be created (probably due to lack of memory)`)}close(){if(!this.isClosed()){super.close(),this.lua.lua_close(this.address),this.allocatorFunctionPointer&&this.lua.module.removeFunction(this.allocatorFunctionPointer);for(let e of this.typeExtensions)e.extension.close()}}registerTypeExtension(e,t){this.typeExtensions.push({extension:t,priority:e}),this.typeExtensions.sort((e,t)=>t.priority-e.priority)}loadLibrary(t){switch(t){case e.LuaLibraries.Base:this.lua.luaopen_base(this.address);break;case e.LuaLibraries.Coroutine:this.lua.luaopen_coroutine(this.address);break;case e.LuaLibraries.Table:this.lua.luaopen_table(this.address);break;case e.LuaLibraries.IO:this.lua.luaopen_io(this.address);break;case e.LuaLibraries.OS:this.lua.luaopen_os(this.address);break;case e.LuaLibraries.String:case e.LuaLibraries.UTF8:this.lua.luaopen_string(this.address);break;case e.LuaLibraries.Math:this.lua.luaopen_math(this.address);break;case e.LuaLibraries.Debug:this.lua.luaopen_debug(this.address);break;case e.LuaLibraries.Package:this.lua.luaopen_package(this.address)}this.lua.lua_setglobal(this.address,t)}get(e){let t=this.lua.lua_getglobal(this.address,e),n=this.getValue(-1,t);return this.pop(),n}set(e,t){this.pushValue(t),this.lua.lua_setglobal(this.address,e)}getTable(t,n){let r=this.getTop(),i=this.lua.lua_getglobal(this.address,t);try{if(i!==e.LuaType.Table)throw TypeError(`Unexpected type in ${t}. Expected ${e.LuaType[e.LuaType.Table]}. Got ${e.LuaType[i]}.`);n(r+1)}finally{this.getTop()!==r+1&&console.warn(`getTable: expected stack size ${r} got ${this.getTop()}`),this.setTop(r)}}getMemoryUsed(){return this.getMemoryStatsRef().memoryUsed}getMemoryMax(){return this.getMemoryStatsRef().memoryMax}setMemoryMax(e){this.getMemoryStatsRef().memoryMax=e}getMemoryStatsRef(){if(!this.memoryStats)throw Error(`Memory allocations is not being traced, please build engine with { traceAllocations: true }`);return this.memoryStats}}class d{constructor(e,t){this.thread=e,this.name=t}isType(t,n,r,i){return r===e.LuaType.Userdata&&i===this.name}getValue(e,t,n){let r=e.lua.luaL_testudata(e.address,t,this.name);if(!r)throw Error(`data does not have the expected metatable: ${this.name}`);let i=e.lua.module.getValue(r,`*`);return e.lua.getRef(i)}pushValue(t,n,r){let{target:i}=n,a=t.lua.ref(i),o=t.lua.lua_newuserdatauv(t.address,4,0);if(t.lua.module.setValue(o,a,`*`),e.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(2),Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),!0}}class f extends d{constructor(t,n){if(super(t,`js_error`),this.gcPointer=t.lua.module.addFunction(n=>{let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)){let e=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_setfield(t.address,e,`__metatable`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,e,`__gc`),t.pushValue((e,t)=>t===`message`?e.message:null),t.lua.lua_setfield(t.address,e,`__index`),t.pushValue(e=>e.message),t.lua.lua_setfield(t.address,e,`__tostring`)}t.lua.lua_pop(t.address,1),n&&t.set(`Error`,{create:e=>{if(e&&typeof e!=`string`)throw Error(`message must be a string`);return Error(e)}})}pushValue(e,t){return t.target instanceof Error&&super.pushValue(e,t)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function p(e,t){return new f(e,t)}class m{constructor(e){this.count=e}}function h(e,t){return new i(e,t)}class g extends d{constructor(t,r){super(t,`js_function`),this.functionRegistry=typeof FinalizationRegistry<`u`?new FinalizationRegistry(e=>{this.thread.isClosed()||this.thread.lua.luaL_unref(this.thread.address,n,e)}):void 0,this.options=r,this.callbackContext=t.newThread(),this.callbackContextIndex=this.thread.lua.luaL_ref(t.address,n),this.functionRegistry||console.warn(`FunctionTypeExtension: FinalizationRegistry not found. Memory leaks likely.`),this.gcPointer=t.lua.module.addFunction(n=>{t.lua.luaL_checkudata(n,1,this.name);let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)&&(t.lua.lua_pushstring(t.address,`__gc`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_settable(t.address,-3),t.lua.lua_pushstring(t.address,`__metatable`),t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_settable(t.address,-3)),t.lua.lua_pop(t.address,1),this.functionWrapper=t.lua.module.addFunction(e=>{let n=t.stateToThread(e),r=t.lua.luaL_checkudata(e,t.lua.lua_upvalueindex(1),this.name),i=t.lua.module.getValue(r,`*`),{target:a,options:s}=t.lua.getRef(i),c=n.getTop(),l=[];if(s.receiveThread&&l.push(n),s.receiveArgsQuantity)l.push(c);else for(let e=1;e<=c;e++){let t=n.getValue(e);e===1&&s?.self&&t===s.self||l.push(t)}try{let e=a.apply(s?.self,l);if(e===void 0)return 0;if(e instanceof m)return e.count;if(e instanceof o){for(let t of e)n.pushValue(t);return e.length}return n.pushValue(e),1}catch(e){if(e===1/0)throw e;return n.pushValue(e),n.lua.lua_error(n.address)}},`ii`)}close(){this.thread.lua.module.removeFunction(this.gcPointer),this.thread.lua.module.removeFunction(this.functionWrapper),this.callbackContext.close(),this.callbackContext.lua.luaL_unref(this.callbackContext.address,n,this.callbackContextIndex)}isType(t,n,r){return r===e.LuaType.Function}pushValue(t,n){if(typeof n.target!=`function`)return!1;let r=t.lua.ref(n),i=t.lua.lua_newuserdatauv(t.address,4,0);if(t.lua.module.setValue(i,r,`*`),e.LuaType.Nil===t.lua.luaL_getmetatable(t.address,this.name))throw t.pop(1),t.lua.unref(r),Error(`metatable not found: ${this.name}`);return t.lua.lua_setmetatable(t.address,-2),t.lua.lua_pushcclosure(t.address,this.functionWrapper,1),!0}getValue(t,r){var i;t.lua.lua_pushvalue(t.address,r);let a=t.lua.luaL_ref(t.address,n),o=(...t)=>{if(this.callbackContext.isClosed()){console.warn(`Tried to call a function after closing lua state`);return}let r=this.callbackContext.newThread();try{let i=r.lua.lua_rawgeti(r.address,n,BigInt(a));if(i!==e.LuaType.Function){let t=r.lua.luaL_getmetafield(r.address,-1,`__call`);if(r.pop(),t!==e.LuaType.Function)throw Error(`A value of type '${i}' was pushed but it is not callable`)}for(let e of t)r.pushValue(e);this.options?.functionTimeout&&r.setTimeout(Date.now()+this.options.functionTimeout);let o=r.lua.lua_pcallk(r.address,t.length,1,0,0,null);if(o===e.LuaReturn.Yield)throw Error(`cannot yield in callbacks from javascript`);return r.assertOk(o),r.getTop()>0?r.getValue(-1):void 0}finally{r.close(),this.callbackContext.pop()}};return(i=this.functionRegistry)==null||i.register(o,a),o}}function _(e,t){return new g(e,t)}class v extends d{constructor(t){if(super(t,`js_null`),this.gcPointer=t.lua.module.addFunction(n=>{let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)){let e=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_setfield(t.address,e,`__metatable`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,e,`__gc`),t.pushValue(()=>null),t.lua.lua_setfield(t.address,e,`__index`),t.pushValue(()=>`null`),t.lua.lua_setfield(t.address,e,`__tostring`),t.pushValue((e,t)=>e===t),t.lua.lua_setfield(t.address,e,`__eq`)}t.lua.lua_pop(t.address,1),super.pushValue(t,new i({},{})),t.lua.lua_setglobal(t.address,`null`)}getValue(e,t){if(!e.lua.luaL_testudata(e.address,t,this.name))throw Error(`data does not have the expected metatable: ${this.name}`);return null}pushValue(e,t){return t?.target===null&&(e.lua.lua_getglobal(e.address,`null`),!0)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function ee(e){return new v(e)}class y extends d{constructor(t,n){if(super(t,`js_promise`),this.gcPointer=t.lua.module.addFunction(n=>{let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)){let e=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_setfield(t.address,e,`__metatable`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,e,`__gc`);let n=e=>{if(Promise.resolve(e)!==e&&typeof e.then!=`function`)throw Error(`promise method called without self instance`);return!0};t.pushValue({next:(e,...t)=>n(e)&&e.then(...t),catch:(e,...t)=>n(e)&&e.catch(...t),finally:(e,...t)=>n(e)&&e.finally(...t),await:h((e,r)=>{if(n(r),e.address===t.address)throw Error(`cannot await in the main thread`);let i,a=r.then(e=>{i={status:`fulfilled`,value:e}}).catch(e=>{i={status:`rejected`,value:e}}),s=this.thread.lua.module.addFunction(n=>{if(!i)return t.lua.lua_yieldk(e.address,0,0,s);this.thread.lua.module.removeFunction(s);let r=t.stateToThread(n);if(i.status===`rejected`)return r.pushValue(i.value||/* @__PURE__ */ Error(`promise rejected with no error`)),this.thread.lua.lua_error(n);if(i.value instanceof m)return i.value.count;if(i.value instanceof o){for(let e of i.value)r.pushValue(e);return i.value.length}return r.pushValue(i.value),1},`iiii`);return e.pushValue(a),new m(t.lua.lua_yieldk(e.address,1,0,s))},{receiveThread:!0})}),t.lua.lua_setfield(t.address,e,`__index`),t.pushValue((e,t)=>e===t),t.lua.lua_setfield(t.address,e,`__eq`)}t.lua.lua_pop(t.address,1),n&&t.set(`Promise`,{create:e=>new Promise(e),all:e=>{if(!Array.isArray(e))throw Error(`argument must be an array of promises`);return Promise.all(e.map(e=>Promise.resolve(e)))},resolve:e=>Promise.resolve(e)})}close(){this.thread.lua.module.removeFunction(this.gcPointer)}pushValue(e,t){return Promise.resolve(t.target)!==t.target&&typeof t.target.then!=`function`?!1:super.pushValue(e,t)}}function b(e,t){return new y(e,t)}function te(e,t){return new i(e,t||{})}class ne extends d{constructor(t){if(super(t,`js_proxy`),this.gcPointer=t.lua.module.addFunction(n=>{let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)){let e=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_setfield(t.address,e,`__metatable`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,e,`__gc`),t.pushValue((e,t)=>{switch(typeof t){case`number`:--t;case`string`:break;default:throw Error(`Only strings or numbers can index js objects`)}let n=e[t];return typeof n==`function`?h(n,{self:e}):n}),t.lua.lua_setfield(t.address,e,`__index`),t.pushValue((e,t,n)=>{switch(typeof t){case`number`:--t;case`string`:break;default:throw Error(`Only strings or numbers can index js objects`)}e[t]=n}),t.lua.lua_setfield(t.address,e,`__newindex`),t.pushValue(e=>e.toString?.call(e)??typeof e),t.lua.lua_setfield(t.address,e,`__tostring`),t.pushValue(e=>e.length||0),t.lua.lua_setfield(t.address,e,`__len`),t.pushValue(e=>{let t=Object.getOwnPropertyNames(e),n=0;return o.of(()=>{let r=o.of(t[n],e[t[n]]);return n++,r},e,null)}),t.lua.lua_setfield(t.address,e,`__pairs`),t.pushValue((e,t)=>e===t),t.lua.lua_setfield(t.address,e,`__eq`),t.pushValue((e,...t)=>(t[0]===e&&t.shift(),e(...t))),t.lua.lua_setfield(t.address,e,`__call`)}t.lua.lua_pop(t.address,1)}isType(t,n,r,i){return r===e.LuaType.Userdata&&i===this.name}getValue(e,t){let n=e.lua.lua_touserdata(e.address,t),r=e.lua.module.getValue(n,`*`);return e.lua.getRef(r)}pushValue(e,t){let{target:n,options:r}=t;if(r.proxy===void 0){if(n==null||typeof n!=`object`&&!(typeof n==`function`&&n.prototype?.constructor===n&&n.toString().startsWith(`class `))||Promise.resolve(n)===n||typeof n.then==`function`)return!1}else if(r.proxy===!1)return!1;return r.metatable&&!(r.metatable instanceof i)?(t.options.metatable=te(r.metatable,{proxy:!1}),!1):super.pushValue(e,t)}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function x(e){return new ne(e)}class S extends d{constructor(e){super(e,`js_table`)}close(){}isType(t,n,r){return r===e.LuaType.Table}getValue(e,t,n){let r=n||/* @__PURE__ */ new Map,i=e.lua.lua_topointer(e.address,t),a=r.get(i);if(!a){let n=this.readTableKeys(e,t);a=n.length>0&&n.every((e,t)=>e===String(t+1))?[]:{},r.set(i,a),this.readTableValues(e,t,r,a)}return a}pushValue(e,{target:t},r){if(typeof t!=`object`||!t)return!1;let i=r||/* @__PURE__ */ new Map,a=i.get(t);if(a!==void 0)return e.lua.lua_rawgeti(e.address,n,BigInt(a)),!0;try{let r=e.getTop()+1,a=(r,a)=>{e.lua.lua_createtable(e.address,r,a);let o=e.lua.luaL_ref(e.address,n);i.set(t,o),e.lua.lua_rawgeti(e.address,n,BigInt(o))};if(Array.isArray(t)){a(t.length,0);for(let n=0;n<t.length;n++)e.pushValue(n+1,i),e.pushValue(t[n],i),e.lua.lua_settable(e.address,r)}else{a(0,Object.getOwnPropertyNames(t).length);for(let n in t)e.pushValue(n,i),e.pushValue(t[n],i),e.lua.lua_settable(e.address,r)}}finally{if(r===void 0)for(let t of i.values())e.lua.luaL_unref(e.address,n,t)}return!0}readTableKeys(e,t){let n=[];for(e.lua.lua_pushnil(e.address);e.lua.lua_next(e.address,t);){let t=e.indexToString(-2);n.push(t),e.pop()}return n}readTableValues(e,t,n,r){let i=Array.isArray(r);for(e.lua.lua_pushnil(e.address);e.lua.lua_next(e.address,t);){let t=e.indexToString(-2),a=e.getValue(-1,void 0,n);i?r.push(a):r[t]=a,e.pop()}}}function C(e){return new S(e)}class re extends d{constructor(t){if(super(t,`js_userdata`),this.gcPointer=t.lua.module.addFunction(n=>{let r=t.lua.luaL_checkudata(n,1,this.name),i=t.lua.module.getValue(r,`*`);return t.lua.unref(i),e.LuaReturn.Ok},`ii`),t.lua.luaL_newmetatable(t.address,this.name)){let e=t.lua.lua_gettop(t.address);t.lua.lua_pushstring(t.address,`protected metatable`),t.lua.lua_setfield(t.address,e,`__metatable`),t.lua.lua_pushcclosure(t.address,this.gcPointer,0),t.lua.lua_setfield(t.address,e,`__gc`)}t.lua.lua_pop(t.address,1)}isType(t,n,r,i){return r===e.LuaType.Userdata&&i===this.name}getValue(e,t){let n=e.lua.lua_touserdata(e.address,t),r=e.lua.module.getValue(n,`*`);return e.lua.getRef(r)}pushValue(e,t){return t.options.reference?super.pushValue(e,t):!1}close(){this.thread.lua.module.removeFunction(this.gcPointer)}}function w(e){return new re(e)}class T{constructor(e,{openStandardLibs:t=!0,injectObjects:n=!1,enableProxy:r=!0,traceAllocations:i=!1,functionTimeout:a=void 0}={}){this.cmodule=e,this.global=new u(this.cmodule,i),this.global.registerTypeExtension(0,C(this.global)),this.global.registerTypeExtension(0,_(this.global,{functionTimeout:a})),this.global.registerTypeExtension(1,b(this.global,n)),n&&this.global.registerTypeExtension(5,ee(this.global)),r?this.global.registerTypeExtension(3,x(this.global)):this.global.registerTypeExtension(1,p(this.global,n)),this.global.registerTypeExtension(4,w(this.global)),t&&this.cmodule.luaL_openlibs(this.global.address)}doString(e){return this.callByteCode(t=>t.loadString(e))}doFile(e){return this.callByteCode(t=>t.loadFile(e))}doStringSync(e){return this.global.loadString(e),this.global.runSync()[0]}doFileSync(e){return this.global.loadFile(e),this.global.runSync()[0]}async callByteCode(e){let t=this.global.newThread(),n=this.global.getTop();try{e(t);let n=await t.run(0);return n.length>0?(this.cmodule.lua_xmove(t.address,this.global.address,n.length),this.global.getValue(this.global.getTop()-n.length+1)):void 0}finally{this.global.remove(n)}}}var E=(()=>{var e=typeof document>`u`&&typeof location>`u`?l().pathToFileURL(__filename).href:typeof document>`u`?location.href:t&&t.src||new URL(`index.js`,document.baseURI).href;return(async function(n={}){var r=n,i,a;r.ready=new Promise((e,t)=>{i=e,a=t}),`_malloc _free _realloc _luaL_checkversion_ _luaL_getmetafield _luaL_callmeta _luaL_tolstring _luaL_argerror _luaL_typeerror _luaL_checklstring _luaL_optlstring _luaL_checknumber _luaL_optnumber _luaL_checkinteger _luaL_optinteger _luaL_checkstack _luaL_checktype _luaL_checkany _luaL_newmetatable _luaL_setmetatable _luaL_testudata _luaL_checkudata _luaL_where _luaL_fileresult _luaL_execresult _luaL_ref _luaL_unref _luaL_loadfilex _luaL_loadbufferx _luaL_loadstring _luaL_newstate _luaL_len _luaL_addgsub _luaL_gsub _luaL_setfuncs _luaL_getsubtable _luaL_traceback _luaL_requiref _luaL_buffinit _luaL_prepbuffsize _luaL_addlstring _luaL_addstring _luaL_addvalue _luaL_pushresult _luaL_pushresultsize _luaL_buffinitsize _lua_newstate _lua_close _lua_newthread _lua_resetthread _lua_atpanic _lua_version _lua_absindex _lua_gettop _lua_settop _lua_pushvalue _lua_rotate _lua_copy _lua_checkstack _lua_xmove _lua_isnumber _lua_isstring _lua_iscfunction _lua_isinteger _lua_isuserdata _lua_type _lua_typename _lua_tonumberx _lua_tointegerx _lua_toboolean _lua_tolstring _lua_rawlen _lua_tocfunction _lua_touserdata _lua_tothread _lua_topointer _lua_arith _lua_rawequal _lua_compare _lua_pushnil _lua_pushnumber _lua_pushinteger _lua_pushlstring _lua_pushstring _lua_pushcclosure _lua_pushboolean _lua_pushlightuserdata _lua_pushthread _lua_getglobal _lua_gettable _lua_getfield _lua_geti _lua_rawget _lua_rawgeti _lua_rawgetp _lua_createtable _lua_newuserdatauv _lua_getmetatable _lua_getiuservalue _lua_setglobal _lua_settable _lua_setfield _lua_seti _lua_rawset _lua_rawseti _lua_rawsetp _lua_setmetatable _lua_setiuservalue _lua_callk _lua_pcallk _lua_load _lua_dump _lua_yieldk _lua_resume _lua_status _lua_isyieldable _lua_setwarnf _lua_warning _lua_error _lua_next _lua_concat _lua_len _lua_stringtonumber _lua_getallocf _lua_setallocf _lua_toclose _lua_closeslot _lua_getstack _lua_getinfo _lua_getlocal _lua_setlocal _lua_getupvalue _lua_setupvalue _lua_upvalueid _lua_upvaluejoin _lua_sethook _lua_gethook _lua_gethookmask _lua_gethookcount _lua_setcstacklimit _luaopen_base _luaopen_coroutine _luaopen_table _luaopen_io _luaopen_os _luaopen_string _luaopen_utf8 _luaopen_math _luaopen_debug _luaopen_package _luaL_openlibs _memory ___indirect_function_table _fflush onRuntimeInitialized`.split(` `).forEach(e=>{Object.getOwnPropertyDescriptor(r.ready,e)||Object.defineProperty(r.ready,e,{get:()=>F(`You are getting `+e+` on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js`),set:()=>F(`You are setting `+e+` on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js`)})});var o=Object.assign({},r),s=`./this.program`,u=(e,t)=>{throw t},d=typeof window==`object`,f=typeof importScripts==`function`,p=typeof process==`object`&&typeof process.versions==`object`&&typeof process.versions.node==`string`,m=!d&&!p&&!f;if(r.ENVIRONMENT)throw Error(`Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)`);var h=``,g,_,v;if(p){if(typeof process>`u`||!process.release||process.release.name!==`node`)throw Error(`not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)`);var ee=process.versions.node,y=ee.split(`.`).slice(0,3);if(y=1e4*y[0]+100*y[1]+1*y[2].split(`-`)[0],16e4>y)throw Error(`This emscripten-generated code requires node v16.0.0 (detected v`+ee+`)`);let{createRequire:e}=await Promise.resolve().then(()=>/* @__PURE__ */ c(l()));var b=e(typeof document>`u`&&typeof location>`u`?l().pathToFileURL(__filename).href:typeof document>`u`?location.href:t&&t.src||new URL(`index.js`,document.baseURI).href),te=b(`fs`),ne=b(`path`);h=f?ne.dirname(h)+`/`:b(`url`).fileURLToPath(new URL(`./`,typeof document>`u`&&typeof location>`u`?l().pathToFileURL(__filename).href:typeof document>`u`?location.href:t&&t.src||new URL(`index.js`,document.baseURI).href)),g=(e,t)=>(e=ve(e)?new URL(e):ne.normalize(e),te.readFileSync(e,t?void 0:`utf8`)),v=e=>(e=g(e,!0),e.buffer||(e=new Uint8Array(e)),w(e.buffer),e),_=(e,t,n,r=!0)=>{e=ve(e)?new URL(e):ne.normalize(e),te.readFile(e,r?void 0:`utf8`,(e,i)=>{e?n(e):t(r?i.buffer:i)})},!r.thisProgram&&1<process.argv.length&&(s=process.argv[1].replace(/\\/g,`/`)),process.argv.slice(2),u=(e,t)=>{throw process.exitCode=e,t},r.inspect=()=>`[Emscripten Module object]`}else if(m){if(typeof process==`object`&&typeof b==`function`||typeof window==`object`||typeof importScripts==`function`)throw Error(`not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)`);typeof read<`u`&&(g=read),v=e=>typeof readbuffer==`function`?new Uint8Array(readbuffer(e)):(e=read(e,`binary`),w(typeof e==`object`),e),_=(e,t)=>{setTimeout(()=>t(v(e)))},typeof clearTimeout>`u`&&(globalThis.clearTimeout=()=>{}),typeof setTimeout>`u`&&(globalThis.setTimeout=e=>typeof e==`function`?e():F()),typeof quit==`function`&&(u=(e,t)=>{throw setTimeout(()=>{if(!(t instanceof De)){let e=t;t&&typeof t==`object`&&t.stack&&(e=[t,t.stack]),S(`exiting due to exception: ${e}`)}quit(e)}),t}),typeof print<`u`&&(typeof console>`u`&&(console={}),console.log=print,console.warn=console.error=typeof printErr<`u`?printErr:print)}else if(d||f){if(f?h=self.location.href:typeof document<`u`&&document.currentScript&&(h=document.currentScript.src),e&&(h=e),h=h.indexOf(`blob:`)===0?``:h.substr(0,h.replace(/[?#].*/,``).lastIndexOf(`/`)+1),typeof window!=`object`&&typeof importScripts!=`function`)throw Error(`not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)`);g=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.send(null),t.responseText},f&&(v=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),_=(e,t,n)=>{var r=new XMLHttpRequest;r.open(`GET`,e,!0),r.responseType=`arraybuffer`,r.onload=()=>{r.status==200||r.status==0&&r.response?t(r.response):n()},r.onerror=n,r.send(null)}}else throw Error(`environment detection error`);var x=console.log.bind(console),S=console.error.bind(console);Object.assign(r,o),o=null,z(`ENVIRONMENT`),z(`GL_MAX_TEXTURE_IMAGE_UNITS`),z(`SDL_canPlayWithWebAudio`),z(`SDL_numSimultaneouslyQueuedBuffers`),z(`INITIAL_MEMORY`),z(`wasmMemory`),z(`arguments`),z(`buffer`),z(`canvas`),z(`doNotCaptureKeyboard`),z(`dynamicLibraries`),z(`elementPointerLock`),z(`extraStackTrace`),z(`forcedAspectRatio`),z(`instantiateWasm`),z(`keyboardListeningElement`),z(`freePreloadedMediaOnUse`),z(`loadSplitModule`),z(`logReadFiles`),z(`mainScriptUrlOrBlob`),z(`mem`),z(`monitorRunDependencies`),z(`noExitRuntime`),z(`noInitialRun`),z(`onAbort`),z(`onCustomMessage`),z(`onExit`),z(`onFree`),z(`onFullScreen`),z(`onMalloc`),z(`onRealloc`),z(`onRuntimeInitialized`),z(`postMainLoop`),z(`postRun`),z(`preInit`),z(`preMainLoop`),z(`preinitializedWebGLContext`),z(`memoryInitializerRequest`),z(`preloadPlugins`),z(`print`),z(`printErr`),z(`quit`),z(`setStatus`),z(`statusMessage`),z(`stderr`),z(`stdin`),z(`stdout`),z(`thisProgram`),z(`wasm`),z(`wasmBinary`),z(`websocket`),z(`fetchSettings`),R(`arguments`,`arguments_`),R(`thisProgram`,`thisProgram`),R(`quit`,`quit_`),w(r.memoryInitializerPrefixURL===void 0,`Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead`),w(r.pthreadMainPrefixURL===void 0,`Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead`),w(r.cdInitializerPrefixURL===void 0,`Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead`),w(r.filePackagePrefixURL===void 0,`Module.filePackagePrefixURL option was removed, use Module.locateFile instead`),w(r.read===void 0,`Module.read option was removed (modify read_ in JS)`),w(r.readAsync===void 0,`Module.readAsync option was removed (modify readAsync in JS)`),w(r.readBinary===void 0,`Module.readBinary option was removed (modify readBinary in JS)`),w(r.setWindowTitle===void 0,`Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)`),w(r.TOTAL_MEMORY===void 0,`Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY`),R(`asm`,`wasmExports`),R(`read`,`read_`),R(`readAsync`,`readAsync`),R(`readBinary`,`readBinary`),R(`setWindowTitle`,`setWindowTitle`),w(!m,"shell environment detected but not enabled at build time.  Add 'shell' to `-sENVIRONMENT` to enable."),R(`wasmBinary`,`wasmBinary`),typeof WebAssembly!=`object`&&F(`no native wasm support detected`);var C,re=!1;function w(e,t){e||F(`Assertion failed`+(t?`: `+t:``))}var T,E,D,O,k,A,j,ie;function ae(){var e=C.buffer;r.HEAP8=T=new Int8Array(e),r.HEAP16=D=new Int16Array(e),r.HEAPU8=E=new Uint8Array(e),r.HEAPU16=new Uint16Array(e),r.HEAP32=O=new Int32Array(e),r.HEAPU32=k=new Uint32Array(e),r.HEAPF32=A=new Float32Array(e),r.HEAPF64=ie=new Float64Array(e),r.HEAP64=j=new BigInt64Array(e),r.HEAPU64=new BigUint64Array(e)}w(!r.STACK_SIZE,`STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time`),w(typeof Int32Array<`u`&&typeof Float64Array<`u`&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,`JS engine does not provide full typed array support`),w(!r.wasmMemory,"Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),w(!r.INITIAL_MEMORY,`Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically`);function M(){if(!re){var e=Wt();e==0&&(e+=4);var t=k[e>>2],n=k[e+4>>2];t==34821223&&n==0x89bacdfe||F(`Stack overflow! Stack cookie has been overwritten at ${Oe(e)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Oe(n)} ${Oe(t)}`),k[0]!=0x63736d65&&F(`Runtime error: The application has corrupted its heap memory area (address zero)!`)}}var oe=/* @__PURE__ */ new Int16Array(1),se=new Int8Array(oe.buffer);if(oe[0]=25459,se[0]!==115||se[1]!==99)throw`Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)`;var N=[],ce=[],le=[],ue=!1;w(Math.imul,`This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill`),w(Math.fround,`This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill`),w(Math.clz32,`This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill`),w(Math.trunc,`This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill`);var de=0,P=null,fe=null,pe={};function me(e){for(var t=e;;){if(!pe[e])return e;e=t+Math.random()}}function he(e){de++,e?(w(!pe[e]),pe[e]=1,P===null&&typeof setInterval<`u`&&(P=setInterval(()=>{if(re)clearInterval(P),P=null;else{var e=!1,t;for(t in pe)e||(e=!0,S(`still waiting on run dependencies:`)),S(`dependency: ${t}`);e&&S(`(end of list)`)}},1e4))):S(`warning: run dependency added without ID`)}function ge(e){de--,e?(w(pe[e]),delete pe[e]):S(`warning: run dependency removed without ID`),de==0&&(P!==null&&(clearInterval(P),P=null),fe&&(e=fe,fe=null,e()))}function F(e){throw e=`Aborted(`+e+`)`,S(e),re=!0,e=new WebAssembly.RuntimeError(e),a(e),e}var _e=e=>e.startsWith(`data:application/octet-stream;base64,`),ve=e=>e.startsWith(`file://`);function I(e){return function(){w(ue,`native function \`${e}\` called before runtime initialization`);var t=Rt[e];return w(t,`exported native function \`${e}\` not found`),t.apply(null,arguments)}}var L;if(r.locateFile){if(L=`glue.wasm`,!_e(L)){var ye=L;L=r.locateFile?r.locateFile(ye,h):h+ye}}else L=new URL(`glue.wasm`,typeof document>`u`&&typeof location>`u`?l().pathToFileURL(__filename).href:typeof document>`u`?location.href:t&&t.src||new URL(`index.js`,document.baseURI).href).href;function be(e){if(v)return v(e);throw`both async and sync fetching of the wasm failed`}function xe(e){if(d||f){if(typeof fetch==`function`&&!ve(e))return fetch(e,{credentials:`same-origin`}).then(t=>{if(!t.ok)throw`failed to load wasm binary file at '`+e+`'`;return t.arrayBuffer()}).catch(()=>be(e));if(_)return new Promise((t,n)=>{_(e,e=>t(new Uint8Array(e)),n)})}return Promise.resolve().then(()=>be(e))}function Se(e,t,n){return xe(e).then(e=>WebAssembly.instantiate(e,t)).then(e=>e).then(n,e=>{S(`failed to asynchronously prepare wasm: ${e}`),ve(L)&&S(`warning: Loading from a file URI (${L}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),F(e)})}function Ce(e,t){var n=L;return typeof WebAssembly.instantiateStreaming!=`function`||_e(n)||ve(n)||p||typeof fetch!=`function`?Se(n,e,t):fetch(n,{credentials:`same-origin`}).then(r=>WebAssembly.instantiateStreaming(r,e).then(t,function(r){return S(`wasm streaming compile failed: ${r}`),S(`falling back to ArrayBuffer instantiation`),Se(n,e,t)}))}function R(e,t){Object.getOwnPropertyDescriptor(r,e)||Object.defineProperty(r,e,{configurable:!0,get(){F(`\`Module.${e}\` has been replaced by \`${t}\` (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)`)}})}function z(e){Object.getOwnPropertyDescriptor(r,e)&&F(`\`Module.${e}\` was supplied but \`${e}\` not included in INCOMING_MODULE_JS_API`)}function we(e){return e===`FS_createPath`||e===`FS_createDataFile`||e===`FS_createPreloadedFile`||e===`FS_unlink`||e===`addRunDependency`||e===`FS_createLazyFile`||e===`FS_createDevice`||e===`removeRunDependency`}function Te(e,t){typeof globalThis<`u`&&Object.defineProperty(globalThis,e,{configurable:!0,get(){ke(`\`${e}\` is not longer defined by emscripten. ${t}`)}})}Te(`buffer`,`Please use HEAP8.buffer or wasmMemory.buffer`),Te(`asm`,`Please use wasmExports instead`);function Ee(e){Object.getOwnPropertyDescriptor(r,e)||Object.defineProperty(r,e,{configurable:!0,get(){var t=`'${e}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;we(e)&&(t+=`. Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you`),F(t)}})}function De(e){this.name=`ExitStatus`,this.message=`Program terminated with exit(${e})`,this.status=e}var Oe=e=>(w(typeof e==`number`),`0x`+(e>>>0).toString(16).padStart(8,`0`)),ke=e=>{Ae||={},Ae[e]||(Ae[e]=1,p&&(e=`warning: `+e),S(e))},Ae,je=(e,t)=>{for(var n=0,r=e.length-1;0<=r;r--){var i=e[r];i===`.`?e.splice(r,1):i===`..`?(e.splice(r,1),n++):n&&(e.splice(r,1),n--)}if(t)for(;n;n--)e.unshift(`..`);return e},B=e=>{var t=e.charAt(0)===`/`,n=e.substr(-1)===`/`;return(e=je(e.split(`/`).filter(e=>!!e),!t).join(`/`))||t||(e=`.`),e&&n&&(e+=`/`),(t?`/`:``)+e},Me=e=>{var t=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=t[0],t=t[1],!e&&!t?`.`:(t&&=t.substr(0,t.length-1),e+t)},V=e=>{if(e===`/`)return`/`;e=B(e),e=e.replace(/\/$/,``);var t=e.lastIndexOf(`/`);return t===-1?e:e.substr(t+1)},Ne=(e,t)=>B(e+`/`+t),Pe=()=>{if(typeof crypto==`object`&&typeof crypto.getRandomValues==`function`)return e=>crypto.getRandomValues(e);if(p)try{var e=b(`crypto`);if(e.randomFillSync)return t=>e.randomFillSync(t);var t=e.randomBytes;return e=>(e.set(t(e.byteLength)),e)}catch{}F(`no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };`)},Fe=e=>(Fe=Pe())(e);function H(){for(var e=``,t=!1,n=arguments.length-1;-1<=n&&!t;n--){if(t=0<=n?arguments[n]:X.cwd(),typeof t!=`string`)throw TypeError(`Arguments to path.resolve must be strings`);if(!t)return``;e=t+`/`+e,t=t.charAt(0)===`/`}return e=je(e.split(`/`).filter(e=>!!e),!t).join(`/`),(t?`/`:``)+e||`.`}var Ie=(e,t)=>{function n(e){for(var t=0;t<e.length&&e[t]===``;t++);for(var n=e.length-1;0<=n&&e[n]===``;n--);return t>n?[]:e.slice(t,n-t+1)}e=H(e).substr(1),t=H(t).substr(1),e=n(e.split(`/`)),t=n(t.split(`/`));for(var r=Math.min(e.length,t.length),i=r,a=0;a<r;a++)if(e[a]!==t[a]){i=a;break}for(r=[],a=i;a<e.length;a++)r.push(`..`);return r=r.concat(t.slice(i)),r.join(`/`)},Le=typeof TextDecoder<`u`?new TextDecoder(`utf8`):void 0,Re=(e,t)=>{for(var n=t+NaN,r=t;e[r]&&!(r>=n);)++r;if(16<r-t&&e.buffer&&Le)return Le.decode(e.subarray(t,r));for(n=``;t<r;){var i=e[t++];if(i&128){var a=e[t++]&63;if((i&224)==192)n+=String.fromCharCode((i&31)<<6|a);else{var o=e[t++]&63;(i&240)==224?i=(i&15)<<12|a<<6|o:((i&248)!=240&&ke(`Invalid UTF-8 leading byte `+Oe(i)+` encountered when deserializing a UTF-8 string in wasm memory to a JS string!`),i=(i&7)<<18|a<<12|o<<6|e[t++]&63),65536>i?n+=String.fromCharCode(i):(i-=65536,n+=String.fromCharCode(55296|i>>10,56320|i&1023))}}else n+=String.fromCharCode(i)}return n},ze=[],Be=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.charCodeAt(n);127>=r?t++:2047>=r?t+=2:55296<=r&&57343>=r?(t+=4,++n):t+=3}return t},Ve=(e,t,n,r)=>{if(w(typeof e==`string`,`stringToUTF8Array expects a string (got ${typeof e})`),!(0<r))return 0;var i=n;r=n+r-1;for(var a=0;a<e.length;++a){var o=e.charCodeAt(a);if(55296<=o&&57343>=o){var s=e.charCodeAt(++a);o=65536+((o&1023)<<10)|s&1023}if(127>=o){if(n>=r)break;t[n++]=o}else{if(2047>=o){if(n+1>=r)break;t[n++]=192|o>>6}else{if(65535>=o){if(n+2>=r)break;t[n++]=224|o>>12}else{if(n+3>=r)break;1114111<o&&ke(`Invalid Unicode code point `+Oe(o)+` encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`),t[n++]=240|o>>18,t[n++]=128|o>>12&63}t[n++]=128|o>>6&63}t[n++]=128|o&63}}return t[n]=0,n-i};function He(e,t){var n=Array(Be(e)+1);return e=Ve(e,n,0,n.length),t&&(n.length=e),n}var Ue=[];function We(e,t){Ue[e]={input:[],output:[],K:t},rt(e,Ge)}var Ge={open(e){var t=Ue[e.node.rdev];if(!t)throw new X.g(43);e.tty=t,e.seekable=!1},close(e){e.tty.K.fsync(e.tty)},fsync(e){e.tty.K.fsync(e.tty)},read(e,t,n,r){if(!e.tty||!e.tty.K.ra)throw new X.g(60);for(var i=0,a=0;a<r;a++){try{var o=e.tty.K.ra(e.tty)}catch{throw new X.g(29)}if(o===void 0&&i===0)throw new X.g(6);if(o==null)break;i++,t[n+a]=o}return i&&(e.node.timestamp=Date.now()),i},write(e,t,n,r){if(!e.tty||!e.tty.K.ia)throw new X.g(60);try{for(var i=0;i<r;i++)e.tty.K.ia(e.tty,t[n+i])}catch{throw new X.g(29)}return r&&(e.node.timestamp=Date.now()),i}},Ke={ra(){e:{if(!ze.length){var e=null;if(p){var t=Buffer.alloc(256),n=0,r=process.stdin.fd;try{n=te.readSync(r,t)}catch(e){if(e.toString().includes(`EOF`))n=0;else throw e}e=0<n?t.slice(0,n).toString(`utf-8`):null}else typeof window<`u`&&typeof window.prompt==`function`?(e=window.prompt(`Input: `),e!==null&&(e+=`
`)):typeof readline==`function`&&(e=readline(),e!==null&&(e+=`
`));if(!e){e=null;break e}ze=He(e,!0)}e=ze.shift()}return e},ia(e,t){t===null||t===10?(x(Re(e.output,0)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output&&0<e.output.length&&(x(Re(e.output,0)),e.output=[])},Ia(){return{ab:25856,cb:5,$a:191,bb:35387,Za:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Ja(){return 0},Ka(){return[24,80]}},qe={ia(e,t){t===null||t===10?(S(Re(e.output,0)),e.output=[]):t!=0&&e.output.push(t)},fsync(e){e.output&&0<e.output.length&&(S(Re(e.output,0)),e.output=[])}},Je=()=>{F("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")};function Ye(e,t){var n=e.m?e.m.length:0;n>=t||(t=Math.max(t,n*(1048576>n?2:1.125)>>>0),n!=0&&(t=Math.max(t,256)),n=e.m,e.m=new Uint8Array(t),0<e.o&&e.m.set(n.subarray(0,e.o),0))}var U={G:null,s(){return U.createNode(null,`/`,16895,0)},createNode(e,t,n,r){if((n&61440)==24576||X.isFIFO(n))throw new X.g(63);return U.G||={dir:{node:{C:U.h.C,v:U.h.v,lookup:U.h.lookup,J:U.h.J,rename:U.h.rename,unlink:U.h.unlink,rmdir:U.h.rmdir,readdir:U.h.readdir,symlink:U.h.symlink},stream:{D:U.l.D}},file:{node:{C:U.h.C,v:U.h.v},stream:{D:U.l.D,read:U.l.read,write:U.l.write,T:U.l.T,S:U.l.S,V:U.l.V}},link:{node:{C:U.h.C,v:U.h.v,readlink:U.h.readlink},stream:{}},na:{node:{C:U.h.C,v:U.h.v},stream:X.Da}},n=X.createNode(e,t,n,r),W(n.mode)?(n.h=U.G.dir.node,n.l=U.G.dir.stream,n.m={}):X.isFile(n.mode)?(n.h=U.G.file.node,n.l=U.G.file.stream,n.o=0,n.m=null):(n.mode&61440)==40960?(n.h=U.G.link.node,n.l=U.G.link.stream):(n.mode&61440)==8192&&(n.h=U.G.na.node,n.l=U.G.na.stream),n.timestamp=Date.now(),e&&(e.m[t]=n,e.timestamp=n.timestamp),n},lb(e){return e.m?e.m.subarray?e.m.subarray(0,e.o):new Uint8Array(e.m):/* @__PURE__ */ new Uint8Array},h:{C(e){var t={};return t.dev=(e.mode&61440)==8192?e.id:1,t.ino=e.id,t.mode=e.mode,t.nlink=1,t.uid=0,t.gid=0,t.rdev=e.rdev,t.size=W(e.mode)?4096:X.isFile(e.mode)?e.o:(e.mode&61440)==40960?e.link.length:0,t.atime=new Date(e.timestamp),t.mtime=new Date(e.timestamp),t.ctime=new Date(e.timestamp),t.Ba=4096,t.blocks=Math.ceil(t.size/t.Ba),t},v(e,t){if(t.mode!==void 0&&(e.mode=t.mode),t.timestamp!==void 0&&(e.timestamp=t.timestamp),t.size!==void 0&&(t=t.size,e.o!=t)){if(t==0)e.m=null,e.o=0;else{var n=e.m;e.m=new Uint8Array(t),n&&e.m.set(n.subarray(0,Math.min(t,e.o))),e.o=t}}},lookup(){throw X.da[44]},J(e,t,n,r){return U.createNode(e,t,n,r)},rename(e,t,n){if(W(e.mode)){try{var r=G(t,n)}catch{}if(r)for(var i in r.m)throw new X.g(55)}delete e.parent.m[e.name],e.parent.timestamp=Date.now(),e.name=n,t.m[n]=e,t.timestamp=e.parent.timestamp,e.parent=t},unlink(e,t){delete e.m[t],e.timestamp=Date.now()},rmdir(e,t){var n=G(e,t),r;for(r in n.m)throw new X.g(55);delete e.m[t],e.timestamp=Date.now()},readdir(e){var t=[`.`,`..`],n;for(n in e.m)e.m.hasOwnProperty(n)&&t.push(n);return t},symlink(e,t,n){return e=U.createNode(e,t,41471,0),e.link=n,e},readlink(e){if((e.mode&61440)!=40960)throw new X.g(28);return e.link}},l:{read(e,t,n,r,i){var a=e.node.m;if(i>=e.node.o)return 0;if(e=Math.min(e.node.o-i,r),w(0<=e),8<e&&a.subarray)t.set(a.subarray(i,i+e),n);else for(r=0;r<e;r++)t[n+r]=a[i+r];return e},write(e,t,n,r,i,a){if(w(!(t instanceof ArrayBuffer)),t.buffer===T.buffer&&(a=!1),!r)return 0;if(e=e.node,e.timestamp=Date.now(),t.subarray&&(!e.m||e.m.subarray)){if(a)return w(i===0,`canOwn must imply no weird position inside the file`),e.m=t.subarray(n,n+r),e.o=r;if(e.o===0&&i===0)return e.m=t.slice(n,n+r),e.o=r;if(i+r<=e.o)return e.m.set(t.subarray(n,n+r),i),r}if(Ye(e,i+r),e.m.subarray&&t.subarray)e.m.set(t.subarray(n,n+r),i);else for(a=0;a<r;a++)e.m[i+a]=t[n+a];return e.o=Math.max(e.o,i+r),r},D(e,t,n){if(n===1?t+=e.position:n===2&&X.isFile(e.node.mode)&&(t+=e.node.o),0>t)throw new X.g(28);return t},T(e,t,n){Ye(e.node,t+n),e.node.o=Math.max(e.node.o,t+n)},S(e,t,n,r,i){if(!X.isFile(e.node.mode))throw new X.g(43);if(e=e.node.m,i&2||e.buffer!==T.buffer){if((0<n||n+t<e.length)&&(e=e.subarray?e.subarray(n,n+t):Array.prototype.slice.call(e,n,n+t)),n=!0,t=Je(),!t)throw new X.g(48);T.set(e,t)}else n=!1,t=e.byteOffset;return{Ra:t,Aa:n}},V(e,t,n,r){return U.l.write(e,t,0,r,n,!1),0}}},Xe=(e,t,n)=>{var r=me(`al ${e}`);_(e,n=>{w(n,`Loading data file "${e}" failed (no arrayBuffer).`),t(new Uint8Array(n)),r&&ge(r)},()=>{if(n)n();else throw`Loading data file "${e}" failed.`}),r&&he(r)},Ze=[],Qe=(e,t,n,r)=>{typeof Browser<`u`&&Browser.R();var i=!1;return Ze.forEach(a=>{!i&&a.canHandle(t)&&(a.handle(e,t,n,r),i=!0)}),i},$e=(e,t)=>{var n=0;return e&&(n|=365),t&&(n|=146),n},et={0:`Success`,1:`Arg list too long`,2:`Permission denied`,3:`Address already in use`,4:`Address not available`,5:`Address family not supported by protocol family`,6:`No more processes`,7:`Socket already connected`,8:`Bad file number`,9:`Trying to read unreadable message`,10:`Mount device busy`,11:`Operation canceled`,12:`No children`,13:`Connection aborted`,14:`Connection refused`,15:`Connection reset by peer`,16:`File locking deadlock error`,17:`Destination address required`,18:`Math arg out of domain of func`,19:`Quota exceeded`,20:`File exists`,21:`Bad address`,22:`File too large`,23:`Host is unreachable`,24:`Identifier removed`,25:`Illegal byte sequence`,26:`Connection already in progress`,27:`Interrupted system call`,28:`Invalid argument`,29:`I/O error`,30:`Socket is already connected`,31:`Is a directory`,32:`Too many symbolic links`,33:`Too many open files`,34:`Too many links`,35:`Message too long`,36:`Multihop attempted`,37:`File or path name too long`,38:`Network interface is not configured`,39:`Connection reset by network`,40:`Network is unreachable`,41:`Too many open files in system`,42:`No buffer space available`,43:`No such device`,44:`No such file or directory`,45:`Exec format error`,46:`No record locks available`,47:`The link has been severed`,48:`Not enough core`,49:`No message of desired type`,50:`Protocol not available`,51:`No space left on device`,52:`Function not implemented`,53:`Socket is not connected`,54:`Not a directory`,55:`Directory not empty`,56:`State not recoverable`,57:`Socket operation on non-socket`,59:`Not a typewriter`,60:`No such device or address`,61:`Value too large for defined data type`,62:`Previous owner died`,63:`Not super-user`,64:`Broken pipe`,65:`Protocol error`,66:`Unknown protocol`,67:`Protocol wrong type for socket`,68:`Math result not representable`,69:`Read only file system`,70:`Illegal seek`,71:`No such process`,72:`Stale file handle`,73:`Connection timed out`,74:`Text file busy`,75:`Cross-device link`,100:`Device not a stream`,101:`Bad font file fmt`,102:`Invalid slot`,103:`Invalid request code`,104:`No anode`,105:`Block device required`,106:`Channel number out of range`,107:`Level 3 halted`,108:`Level 3 reset`,109:`Link number out of range`,110:`Protocol driver not attached`,111:`No CSI structure available`,112:`Level 2 halted`,113:`Invalid exchange`,114:`Invalid request descriptor`,115:`Exchange full`,116:`No data (for no delay io)`,117:`Timer expired`,118:`Out of streams resources`,119:`Machine is not on the network`,120:`Package not installed`,121:`The object is remote`,122:`Advertise error`,123:`Srmount error`,124:`Communication error on send`,125:`Cross mount point (not really error)`,126:`Given log. name not unique`,127:`f.d. invalid for this operation`,128:`Remote address changed`,129:`Can   access a needed shared lib`,130:`Accessing a corrupted shared lib`,131:`.lib section in a.out corrupted`,132:`Attempting to link in too many libs`,133:`Attempting to exec a shared library`,135:`Streams pipe error`,136:`Too many users`,137:`Socket type not supported`,138:`Not supported`,139:`Protocol family not supported`,140:`Can't send after socket shutdown`,141:`Too many references`,142:`Host is down`,148:`No medium (in tape drive)`,156:`Level 2 not synchronized`},tt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},nt=e=>e.replace(/\b_Z[\w\d_]+/g,function(e){return ke(`warning: build with -sDEMANGLE_SUPPORT to link in libcxxabi demangling`),e===e?e:e+` [`+e+`]`});function rt(e,t){X.pa[e]={l:t}}function W(e){return(e&61440)==16384}function G(e,t){var n;if(n=(n=J(e,`x`))?n:e.h.lookup?0:2)throw new X.g(n,e);for(n=X.F[it(e.id,t)];n;n=n.N){var r=n.name;if(n.parent.id===e.id&&r===t)return n}return X.lookup(e,t)}function K(e,t={}){if(e=H(e),!e)return{path:``,node:null};if(t=Object.assign({ba:!0,ka:0},t),8<t.ka)throw new X.g(32);e=e.split(`/`).filter(e=>!!e);for(var n=X.root,r=`/`,i=0;i<e.length;i++){var a=i===e.length-1;if(a&&t.parent)break;if(n=G(n,e[i]),r=B(r+`/`+e[i]),n.A&&(!a||a&&t.ba)&&(n=n.A.root),!a||t.B){for(a=0;(n.mode&61440)==40960;)if(n=X.readlink(r),r=H(Me(r),n),n=K(r,{ka:t.ka+1}).node,40<a++)throw new X.g(32)}}return{path:r,node:n}}function q(e){for(var t;;){if(X.Z(e))return e=e.s.ua,t?e[e.length-1]===`/`?e+t:`${e}/${t}`:e;t=t?`${e.name}/${t}`:e.name,e=e.parent}}function it(e,t){for(var n=0,r=0;r<t.length;r++)n=(n<<5)-n+t.charCodeAt(r)|0;return(e+n>>>0)%X.F.length}function at(e){var t=it(e.parent.id,e.name);e.N=X.F[t],X.F[t]=e}function ot(e){var t=it(e.parent.id,e.name);if(X.F[t]===e)X.F[t]=e.N;else for(t=X.F[t];t;){if(t.N===e){t.N=e.N;break}t=t.N}}function st(e){var t=[`r`,`w`,`rw`][e&3];return e&512&&(t+=`w`),t}function J(e,t){if(X.ta)return 0;if(!t.includes(`r`)||e.mode&292){if(t.includes(`w`)&&!(e.mode&146)||t.includes(`x`)&&!(e.mode&73))return 2}else return 2;return 0}function ct(e,t){try{return G(e,t),20}catch{}return J(e,`wx`)}function lt(e,t,n){try{var r=G(e,t)}catch(e){return e.u}if(e=J(e,`wx`))return e;if(n){if(!W(r.mode))return 54;if(X.Z(r)||q(r)===X.cwd())return 10}else if(W(r.mode))return 31;return 0}function ut(){for(var e=0;e<=X.xa;e++)if(!X.streams[e])return e;throw new X.g(33)}function Y(e){if(e=X.qa(e),!e)throw new X.g(8);return e}function dt(e,t=-1){return X.X||(X.X=function(){this.I={}},X.X.prototype={},Object.defineProperties(X.X.prototype,{object:{get(){return this.node},set(e){this.node=e}},flags:{get(){return this.I.flags},set(e){this.I.flags=e}},position:{get(){return this.I.position},set(e){this.I.position=e}}})),e=Object.assign(new X.X,e),t==-1&&(t=ut()),e.fd=t,X.streams[t]=e}function ft(e){var t=[];for(e=[e];e.length;){var n=e.pop();t.push(n),e.push.apply(e,n.U)}return t}function pt(e,t,n){return n===void 0&&(n=t,t=438),X.J(e,t|8192,n)}function mt(){X.g||(X.g=function(e,t){this.name=`ErrnoError`,this.node=t,this.Sa=function(e){for(var t in this.u=e,tt)if(tt[t]===e){this.code=t;break}},this.Sa(e),this.message=et[e],this.stack&&=(Object.defineProperty(this,"stack",{value:Error().stack,writable:!0}),nt(this.stack))},X.g.prototype=Error(),X.g.prototype.constructor=X.g,[44].forEach(e=>{X.da[e]=new X.g(e),X.da[e].stack=`<generic error, no stack>`}))}function ht(e,t){try{var n=K(e,{B:!t});e=n.path}catch{}var r={Z:!1,exists:!1,error:0,name:null,path:null,object:null,Oa:!1,Qa:null,Pa:null};try{n=K(e,{parent:!0}),r.Oa=!0,r.Qa=n.path,r.Pa=n.node,r.name=V(e),n=K(e,{B:!t}),r.exists=!0,r.path=n.path,r.object=n.node,r.name=n.node.name,r.Z=n.path===`/`}catch(e){r.error=e.u}return r}function gt(e,t,n,r){return e=typeof e==`string`?e:q(e),t=B(e+`/`+t),X.create(t,$e(n,r))}function _t(e){if(!(e.La||e.Ma||e.link||e.m)){if(typeof XMLHttpRequest<`u`)throw Error(`Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.`);if(g)try{e.m=He(g(e.url),!0),e.o=e.m.length}catch{throw new X.g(29)}else throw Error(`Cannot load without read() or XMLHttpRequest.`)}}var X={root:null,U:[],pa:{},streams:[],Na:1,F:null,oa:`/`,Y:!1,ta:!0,g:null,da:{},Fa:null,W:0,createNode(e,t,n,r){return w(typeof e==`object`),e=new X.wa(e,t,n,r),at(e),e},Z(e){return e===e.parent},isFile(e){return(e&61440)==32768},isFIFO(e){return(e&61440)==4096},isSocket(e){return(e&49152)==49152},xa:4096,qa:e=>X.streams[e],Da:{open(e){e.l=X.Ga(e.node.rdev).l,e.l.open&&e.l.open(e)},D(){throw new X.g(70)}},ha:e=>e>>8,nb:e=>e&255,M:(e,t)=>e<<8|t,Ga:e=>X.pa[e],va(e,t){function n(e){return w(0<X.W),X.W--,t(e)}function r(e){if(e){if(!r.Ea)return r.Ea=!0,n(e)}else++a>=i.length&&n(null)}typeof e==`function`&&(t=e,e=!1),X.W++,1<X.W&&S(`warning: ${X.W} FS.syncfs operations in flight at once, probably just doing extra work`);var i=ft(X.root.s),a=0;i.forEach(t=>{if(!t.type.va)return r(null);t.type.va(t,e,r)})},s(e,t,n){if(typeof e==`string`)throw e;var r=n===`/`,i=!n;if(r&&X.root)throw new X.g(10);if(!r&&!i){var a=K(n,{ba:!1});if(n=a.path,a=a.node,a.A)throw new X.g(10);if(!W(a.mode))throw new X.g(54)}return t={type:e,rb:t,ua:n,U:[]},e=e.s(t),e.s=t,t.root=e,r?X.root=e:a&&(a.A=t,a.s&&a.s.U.push(t)),e},xb(e){if(e=K(e,{ba:!1}),!e.node.A)throw new X.g(28);e=e.node;var t=e.A,n=ft(t);Object.keys(X.F).forEach(e=>{for(e=X.F[e];e;){var t=e.N;n.includes(e.s)&&ot(e),e=t}}),e.A=null,t=e.s.U.indexOf(t),w(t!==-1),e.s.U.splice(t,1)},lookup(e,t){return e.h.lookup(e,t)},J(e,t,n){var r=K(e,{parent:!0}).node;if(e=V(e),!e||e===`.`||e===`..`)throw new X.g(28);var i=ct(r,e);if(i)throw new X.g(i);if(!r.h.J)throw new X.g(63);return r.h.J(r,e,t,n)},create(e,t){return X.J(e,(t===void 0?438:t)&4095|32768,0)},mkdir(e,t){return X.J(e,(t===void 0?511:t)&1023|16384,0)},ob(e,t){e=e.split(`/`);for(var n=``,r=0;r<e.length;++r)if(e[r]){n+=`/`+e[r];try{X.mkdir(n,t)}catch(e){if(e.u!=20)throw e}}},symlink(e,t){if(!H(e))throw new X.g(44);var n=K(t,{parent:!0}).node;if(!n)throw new X.g(44);t=V(t);var r=ct(n,t);if(r)throw new X.g(r);if(!n.h.symlink)throw new X.g(63);return n.h.symlink(n,t,e)},rename(e,t){var n=Me(e),r=Me(t),i=V(e),a=V(t),o=K(e,{parent:!0}),s=o.node;if(o=K(t,{parent:!0}),o=o.node,!s||!o)throw new X.g(44);if(s.s!==o.s)throw new X.g(75);var c=G(s,i);if(e=Ie(e,r),e.charAt(0)!==`.`)throw new X.g(28);if(e=Ie(t,n),e.charAt(0)!==`.`)throw new X.g(55);try{var l=G(o,a)}catch{}if(c!==l){if(t=W(c.mode),(i=lt(s,i,t))||(i=l?lt(o,a,t):ct(o,a)))throw new X.g(i);if(!s.h.rename)throw new X.g(63);if(c.A||l&&l.A)throw new X.g(10);if(o!==s&&(i=J(s,`w`)))throw new X.g(i);ot(c);try{s.h.rename(c,o,a)}catch(e){throw e}finally{at(c)}}},rmdir(e){var t=K(e,{parent:!0}).node;e=V(e);var n=G(t,e),r=lt(t,e,!0);if(r)throw new X.g(r);if(!t.h.rmdir)throw new X.g(63);if(n.A)throw new X.g(10);t.h.rmdir(t,e),ot(n)},readdir(e){if(e=K(e,{B:!0}).node,!e.h.readdir)throw new X.g(54);return e.h.readdir(e)},unlink(e){var t=K(e,{parent:!0}).node;if(!t)throw new X.g(44);e=V(e);var n=G(t,e),r=lt(t,e,!1);if(r)throw new X.g(r);if(!t.h.unlink)throw new X.g(63);if(n.A)throw new X.g(10);t.h.unlink(t,e),ot(n)},readlink(e){if(e=K(e).node,!e)throw new X.g(44);if(!e.h.readlink)throw new X.g(28);return H(q(e.parent),e.h.readlink(e))},stat(e,t){if(e=K(e,{B:!t}).node,!e)throw new X.g(44);if(!e.h.C)throw new X.g(63);return e.h.C(e)},lstat(e){return X.stat(e,!0)},chmod(e,t,n){if(e=typeof e==`string`?K(e,{B:!n}).node:e,!e.h.v)throw new X.g(63);e.h.v(e,{mode:t&4095|e.mode&-4096,timestamp:Date.now()})},lchmod(e,t){X.chmod(e,t,!0)},fchmod(e,t){e=Y(e),X.chmod(e.node,t)},chown(e,t,n,r){if(e=typeof e==`string`?K(e,{B:!r}).node:e,!e.h.v)throw new X.g(63);e.h.v(e,{timestamp:Date.now()})},lchown(e,t,n){X.chown(e,t,n,!0)},fchown(e,t,n){e=Y(e),X.chown(e.node,t,n)},truncate(e,t){if(0>t)throw new X.g(28);if(e=typeof e==`string`?K(e,{B:!0}).node:e,!e.h.v)throw new X.g(63);if(W(e.mode))throw new X.g(31);if(!X.isFile(e.mode))throw new X.g(28);var n=J(e,`w`);if(n)throw new X.g(n);e.h.v(e,{size:t,timestamp:Date.now()})},kb(e,t){if(e=Y(e),!(e.flags&2097155))throw new X.g(28);X.truncate(e.node,t)},yb(e,t,n){e=K(e,{B:!0}).node,e.h.v(e,{timestamp:Math.max(t,n)})},open(e,t,n){if(e===``)throw new X.g(44);if(typeof t==`string`){var i={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[t];if(i===void 0)throw Error(`Unknown file open mode: ${t}`);t=i}if(n=t&64?(n===void 0?438:n)&4095|32768:0,typeof e==`object`)var a=e;else{e=B(e);try{a=K(e,{B:!(t&131072)}).node}catch{}}if(i=!1,t&64){if(a){if(t&128)throw new X.g(20)}else a=X.J(e,n,0),i=!0}if(!a)throw new X.g(44);if((a.mode&61440)==8192&&(t&=-513),t&65536&&!W(a.mode))throw new X.g(54);if(!i&&(n=a?(a.mode&61440)==40960?32:W(a.mode)&&(st(t)!==`r`||t&512)?31:J(a,st(t)):44))throw new X.g(n);return t&512&&!i&&X.truncate(a,0),t&=-131713,a=dt({node:a,path:q(a),flags:t,seekable:!0,position:0,l:a.l,Xa:[],error:!1}),a.l.open&&a.l.open(a),!r.logReadFiles||t&1||(X.ja||={},e in X.ja||(X.ja[e]=1)),a},close(e){if(e.fd===null)throw new X.g(8);e.ea&&=null;try{e.l.close&&e.l.close(e)}catch(e){throw e}finally{X.streams[e.fd]=null}e.fd=null},D(e,t,n){if(e.fd===null)throw new X.g(8);if(!e.seekable||!e.l.D)throw new X.g(70);if(n!=0&&n!=1&&n!=2)throw new X.g(28);return e.position=e.l.D(e,t,n),e.Xa=[],e.position},read(e,t,n,r,i){if(w(0<=n),0>r||0>i)throw new X.g(28);if(e.fd===null||(e.flags&2097155)==1)throw new X.g(8);if(W(e.node.mode))throw new X.g(31);if(!e.l.read)throw new X.g(28);var a=i!==void 0;if(!a)i=e.position;else if(!e.seekable)throw new X.g(70);return t=e.l.read(e,t,n,r,i),a||(e.position+=t),t},write(e,t,n,r,i,a){if(w(0<=n),0>r||0>i)throw new X.g(28);if(e.fd===null||!(e.flags&2097155))throw new X.g(8);if(W(e.node.mode))throw new X.g(31);if(!e.l.write)throw new X.g(28);e.seekable&&e.flags&1024&&X.D(e,0,2);var o=i!==void 0;if(!o)i=e.position;else if(!e.seekable)throw new X.g(70);return t=e.l.write(e,t,n,r,i,a),o||(e.position+=t),t},T(e,t,n){if(e.fd===null)throw new X.g(8);if(0>t||0>=n)throw new X.g(28);if(!(e.flags&2097155))throw new X.g(8);if(!X.isFile(e.node.mode)&&!W(e.node.mode))throw new X.g(43);if(!e.l.T)throw new X.g(138);e.l.T(e,t,n)},S(e,t,n,r,i){if(r&2&&!(i&2)&&(e.flags&2097155)!=2||(e.flags&2097155)==1)throw new X.g(2);if(!e.l.S)throw new X.g(43);return e.l.S(e,t,n,r,i)},V(e,t,n,r,i){return w(0<=n),e.l.V?e.l.V(e,t,n,r,i):0},qb:()=>0,fa(e,t,n){if(!e.l.fa)throw new X.g(59);return e.l.fa(e,t,n)},readFile(e,t={}){if(t.flags=t.flags||0,t.encoding=t.encoding||`binary`,t.encoding!==`utf8`&&t.encoding!==`binary`)throw Error(`Invalid encoding type "${t.encoding}"`);var n,r=X.open(e,t.flags);e=X.stat(e).size;var i=new Uint8Array(e);return X.read(r,i,0,e,0),t.encoding===`utf8`?n=Re(i,0):t.encoding===`binary`&&(n=i),X.close(r),n},writeFile(e,t,n={}){if(n.flags=n.flags||577,e=X.open(e,n.flags,n.mode),typeof t==`string`){var r=new Uint8Array(Be(t)+1);t=Ve(t,r,0,r.length),X.write(e,r,0,t,void 0,n.Ca)}else if(ArrayBuffer.isView(t))X.write(e,t,0,t.byteLength,void 0,n.Ca);else throw Error(`Unsupported data type`);X.close(e)},cwd:()=>X.oa,chdir(e){if(e=K(e,{B:!0}),e.node===null)throw new X.g(44);if(!W(e.node.mode))throw new X.g(54);var t=J(e.node,`x`);if(t)throw new X.g(t);X.oa=e.path},R(e,t,n){w(!X.R.Y,`FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)`),X.R.Y=!0,mt(),r.stdin=e||r.stdin,r.stdout=t||r.stdout,r.stderr=n||r.stderr,r.stdin?X.L(`/dev`,`stdin`,r.stdin):X.symlink(`/dev/tty`,`/dev/stdin`),r.stdout?X.L(`/dev`,`stdout`,null,r.stdout):X.symlink(`/dev/tty`,`/dev/stdout`),r.stderr?X.L(`/dev`,`stderr`,null,r.stderr):X.symlink(`/dev/tty1`,`/dev/stderr`),e=X.open(`/dev/stdin`,0),t=X.open(`/dev/stdout`,1),n=X.open(`/dev/stderr`,1),w(e.fd===0,`invalid handle for stdin (${e.fd})`),w(t.fd===1,`invalid handle for stdout (${t.fd})`),w(n.fd===2,`invalid handle for stderr (${n.fd})`)},sb(){X.R.Y=!1,Bt(0);for(var e=0;e<X.streams.length;e++){var t=X.streams[e];t&&X.close(t)}},jb(e,t){return e=ht(e,t),e.exists?e.object:null},hb(e,t){for(e=typeof e==`string`?e:q(e),t=t.split(`/`).reverse();t.length;){var n=t.pop();if(n){var r=B(e+`/`+n);try{X.mkdir(r)}catch{}e=r}}return r},L(e,t,n,r){e=Ne(typeof e==`string`?e:q(e),t),t=$e(!!n,!!r),X.L.ha||(X.L.ha=64);var i=X.M(X.L.ha++,0);return rt(i,{open(e){e.seekable=!1},close(){r&&r.buffer&&r.buffer.length&&r(10)},read(e,t,r,i){for(var a=0,o=0;o<i;o++){try{var s=n()}catch{throw new X.g(29)}if(s===void 0&&a===0)throw new X.g(6);if(s==null)break;a++,t[r+o]=s}return a&&(e.node.timestamp=Date.now()),a},write(e,t,n,i){for(var a=0;a<i;a++)try{r(t[n+a])}catch{throw new X.g(29)}return i&&(e.node.timestamp=Date.now()),a}}),pt(e,t,i)},fb(e,t,n,r,i){function a(){this.ga=!1,this.I=[]}function o(e,t,n,r,i){if(e=e.node.m,i>=e.length)return 0;if(r=Math.min(e.length-i,r),w(0<=r),e.slice)for(var a=0;a<r;a++)t[n+a]=e[i+a];else for(a=0;a<r;a++)t[n+a]=e.get(i+a);return r}if(a.prototype.get=function(e){if(!(e>this.length-1||0>e)){var t=e%this.chunkSize;return this.sa(e/this.chunkSize|0)[t]}},a.prototype.Ha=function(e){this.sa=e},a.prototype.ma=function(){var e=new XMLHttpRequest;if(e.open(`HEAD`,n,!1),e.send(null),!(200<=e.status&&300>e.status||e.status===304))throw Error(`Couldn't load `+n+`. Status: `+e.status);var t=Number(e.getResponseHeader(`Content-length`)),r,i=(r=e.getResponseHeader(`Accept-Ranges`))&&r===`bytes`;e=(r=e.getResponseHeader(`Content-Encoding`))&&r===`gzip`;var a=1048576;i||(a=t);var o=this;o.Ha(e=>{var r=e*a,i=(e+1)*a-1;if(i=Math.min(i,t-1),o.I[e]===void 0){var s=o.I;if(r>i)throw Error(`invalid range (`+r+`, `+i+`) or no bytes requested!`);if(i>t-1)throw Error(`only `+t+` bytes available! programmer error!`);var c=new XMLHttpRequest;if(c.open(`GET`,n,!1),t!==a&&c.setRequestHeader(`Range`,`bytes=`+r+`-`+i),c.responseType=`arraybuffer`,c.overrideMimeType&&c.overrideMimeType(`text/plain; charset=x-user-defined`),c.send(null),!(200<=c.status&&300>c.status||c.status===304))throw Error(`Couldn't load `+n+`. Status: `+c.status);r=c.response===void 0?He(c.responseText||``,!0):new Uint8Array(c.response||[]),s[e]=r}if(o.I[e]===void 0)throw Error(`doXHR failed!`);return o.I[e]}),(e||!t)&&(a=t=1,a=t=this.sa(0).length,x(`LazyFiles on gzip forces download of the whole file when length is accessed`)),this.za=t,this.ya=a,this.ga=!0},typeof XMLHttpRequest<`u`){if(!f)throw`Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc`;var s=new a;Object.defineProperties(s,{length:{get:function(){return this.ga||this.ma(),this.za}},chunkSize:{get:function(){return this.ga||this.ma(),this.ya}}});var c=void 0}else c=n,s=void 0;var l=gt(e,t,r,i);s?l.m=s:c&&(l.m=null,l.url=c),Object.defineProperties(l,{o:{get:function(){return this.m.length}}});var u={};return Object.keys(l.l).forEach(e=>{var t=l.l[e];u[e]=function(){return _t(l),t.apply(null,arguments)}}),u.read=(e,t,n,r,i)=>(_t(l),o(e,t,n,r,i)),u.S=(e,t,n)=>{_t(l);var r=Je();if(!r)throw new X.g(48);return o(e,T,r,t,n),{Ra:r,Aa:!0}},l.l=u,l},Ya(){F(`FS.absolutePath has been removed; use PATH_FS.resolve instead`)},eb(){F(`FS.createFolder has been removed; use FS.mkdir instead`)},gb(){F(`FS.createLink has been removed; use FS.symlink instead`)},mb(){F(`FS.joinPath has been removed; use PATH.join instead`)},pb(){F(`FS.mmapAlloc has been replaced by the top level function mmapAlloc`)},vb(){F(`FS.standardizePath has been removed; use PATH.normalize instead`)}},Z=e=>(w(typeof e==`number`,`UTF8ToString expects a number (got ${typeof e})`),e?Re(E,e):``);function vt(e,t){if(t.charAt(0)===`/`)return t;if(e=e===-100?X.cwd():Y(e).path,t.length==0)throw new X.g(44);return B(e+`/`+t)}var yt=void 0;function Q(){w(yt!=null);var e=O[yt>>2];return yt+=4,e}var bt=(e,t,n)=>(w(typeof n==`number`,`stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!`),Ve(e,E,t,n)),xt=e=>e%4==0&&(e%100!=0||e%400==0),St=[0,31,60,91,121,152,182,213,244,274,305,335],Ct=[0,31,59,90,120,151,181,212,243,273,304,334],wt=e=>{var t=Be(e)+1,n=Vt(t);return n&&bt(e,n,t),n},Tt={},Et=()=>{if(!Dt){var e={USER:`web_user`,LOGNAME:`web_user`,PATH:`/`,PWD:`/`,HOME:`/home/web_user`,LANG:(typeof navigator==`object`&&navigator.languages&&navigator.languages[0]||`C`).replace(`-`,`_`)+`.UTF-8`,_:s||`./this.program`},t;for(t in Tt)Tt[t]===void 0?delete e[t]:e[t]=Tt[t];var n=[];for(t in e)n.push(`${t}=${e[t]}`);Dt=n}return Dt},Dt,Ot=[31,29,31,30,31,30,31,31,30,31,30,31],kt=[31,28,31,30,31,30,31,31,30,31,30,31],At=(e,t)=>{w(0<=e.length,`writeArrayToMemory array must have a length (should be an array or typed array)`),T.set(e,t)},jt=[],$,Mt=e=>{var t=jt[e];return t||(e>=jt.length&&(jt.length=e+1),jt[e]=t=$.get(e)),w($.get(e)==t,`JavaScript-side Wasm function table mirror is out of date!`),t},Nt=e=>{var t=r[`_`+e];return w(t,`Cannot call unknown function `+e+`, make sure it is exported`),t},Pt,Ft=[];function It(e,t,n,r){e||=this,this.parent=e,this.s=e.s,this.A=null,this.id=X.Na++,this.name=t,this.mode=n,this.h={},this.l={},this.rdev=r}Object.defineProperties(It.prototype,{read:{get:function(){return(this.mode&365)==365},set:function(e){e?this.mode|=365:this.mode&=-366}},write:{get:function(){return(this.mode&146)==146},set:function(e){e?this.mode|=146:this.mode&=-147}},Ma:{get:function(){return W(this.mode)}},La:{get:function(){return(this.mode&61440)==8192}}}),X.wa=It,X.ib=(e,t,n,r,i,a,o,s,c,l)=>{function u(n){function u(n){if(l&&l(),!s){var o=e,u=t;if(o&&(o=typeof o==`string`?o:q(o),u=t?B(o+`/`+t):o),o=$e(r,i),u=X.create(u,o),n){if(typeof n==`string`){for(var d=Array(n.length),p=0,m=n.length;p<m;++p)d[p]=n.charCodeAt(p);n=d}X.chmod(u,o|146),d=X.open(u,577),X.write(d,n,0,n.length,0,c),X.close(d),X.chmod(u,o)}}a&&a(),ge(f)}Qe(n,d,u,()=>{o&&o(),ge(f)})||u(n)}var d=t?H(B(e+`/`+t)):e,f=me(`cp ${d}`);he(f),typeof n==`string`?Xe(n,e=>u(e),o):u(n)},mt(),X.F=Array(4096),X.s(U,{},`/`),X.mkdir(`/tmp`),X.mkdir(`/home`),X.mkdir(`/home/web_user`),(function(){X.mkdir(`/dev`),rt(X.M(1,3),{read:()=>0,write:(e,t,n,r)=>r}),pt(`/dev/null`,X.M(1,3)),We(X.M(5,0),Ke),We(X.M(6,0),qe),pt(`/dev/tty`,X.M(5,0)),pt(`/dev/tty1`,X.M(6,0));var e=/* @__PURE__ */ new Uint8Array(1024),t=0,n=()=>(t===0&&(t=Fe(e).byteLength),e[--t]);X.L(`/dev`,`random`,n),X.L(`/dev`,`urandom`,n),X.mkdir(`/dev/shm`),X.mkdir(`/dev/shm/tmp`)})(),(function(){X.mkdir(`/proc`);var e=X.mkdir(`/proc/self`);X.mkdir(`/proc/self/fd`),X.s({s(){var t=X.createNode(e,`fd`,16895,73);return t.h={lookup(e,t){var n=Y(+t);return e={parent:null,s:{ua:`fake`},h:{readlink:()=>n.path}},e.parent=e}},t}},{},`/proc/self/fd`)})(),X.Fa={MEMFS:U};var Lt={__syscall_dup3:function(e,t,n){try{var r=Y(e);if(w(!n),r.fd===t)return-28;var i=X.qa(t);return i&&X.close(i),dt(r,t).fd}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_fcntl64:function(e,t,n){yt=n;try{var r=Y(e);switch(t){case 0:var i=Q();if(0>i)return-28;for(;X.streams[i];)i++;return dt(r,i).fd;case 1:case 2:return 0;case 3:return r.flags;case 4:return i=Q(),r.flags|=i,0;case 5:return i=Q(),D[i+0>>1]=2,0;case 6:case 7:return 0;case 16:case 8:return-28;case 9:return O[zt()>>2]=28,-1;default:return-28}}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_ioctl:function(e,t,n){yt=n;try{var r=Y(e);switch(t){case 21509:return r.tty?0:-59;case 21505:if(!r.tty)return-59;if(r.tty.K.Ia){e=[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var i=Q();O[i>>2]=25856,O[i+4>>2]=5,O[i+8>>2]=191,O[i+12>>2]=35387;for(var a=0;32>a;a++)T[i+a+17|0]=e[a]||0}return 0;case 21510:case 21511:case 21512:return r.tty?0:-59;case 21506:case 21507:case 21508:if(!r.tty)return-59;if(r.tty.K.Ja)for(i=Q(),e=[],a=0;32>a;a++)e.push(T[i+a+17|0]);return 0;case 21519:return r.tty?(i=Q(),O[i>>2]=0):-59;case 21520:return r.tty?-28:-59;case 21531:return i=Q(),X.fa(r,t,i);case 21523:return r.tty?(r.tty.K.Ka&&(a=[24,80],i=Q(),D[i>>1]=a[0],D[i+2>>1]=a[1]),0):-59;case 21524:case 21515:return r.tty?0:-59;default:return-28}}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_openat:function(e,t,n,r){yt=r;try{t=Z(t),t=vt(e,t);var i=r?Q():0;return X.open(t,n,i).fd}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_readlinkat:function(e,t,n,r){try{if(t=Z(t),t=vt(e,t),0>=r)return-28;var i=X.readlink(t),a=Math.min(r,Be(i)),o=T[n+a];return bt(i,n,r+1),T[n+a]=o,a}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_renameat:function(e,t,n,r){try{return t=Z(t),r=Z(r),t=vt(e,t),r=vt(n,r),X.rename(t,r),0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_rmdir:function(e){try{return e=Z(e),X.rmdir(e),0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},__syscall_unlinkat:function(e,t,n){try{return t=Z(t),t=vt(e,t),n===0?X.unlink(t):n===512?X.rmdir(t):F(`Invalid flags passed to unlinkat`),0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return-e.u}},_emscripten_get_now_is_monotonic:()=>1,_emscripten_throw_longjmp:()=>{throw 1/0},_gmtime_js:function(e,t){e=-0x20000000000000>e||0x20000000000000<e?NaN:Number(e),e=/* @__PURE__ */ new Date(1e3*e),O[t>>2]=e.getUTCSeconds(),O[t+4>>2]=e.getUTCMinutes(),O[t+8>>2]=e.getUTCHours(),O[t+12>>2]=e.getUTCDate(),O[t+16>>2]=e.getUTCMonth(),O[t+20>>2]=e.getUTCFullYear()-1900,O[t+24>>2]=e.getUTCDay(),O[t+28>>2]=(e.getTime()-Date.UTC(e.getUTCFullYear(),0,1,0,0,0,0))/864e5|0},_localtime_js:function(e,t){e=-0x20000000000000>e||0x20000000000000<e?NaN:Number(e),e=/* @__PURE__ */ new Date(1e3*e),O[t>>2]=e.getSeconds(),O[t+4>>2]=e.getMinutes(),O[t+8>>2]=e.getHours(),O[t+12>>2]=e.getDate(),O[t+16>>2]=e.getMonth(),O[t+20>>2]=e.getFullYear()-1900,O[t+24>>2]=e.getDay(),O[t+28>>2]=(xt(e.getFullYear())?St:Ct)[e.getMonth()]+e.getDate()-1|0,O[t+36>>2]=-(60*e.getTimezoneOffset());var n=new Date(e.getFullYear(),6,1).getTimezoneOffset(),r=new Date(e.getFullYear(),0,1).getTimezoneOffset();O[t+32>>2]=(n!=r&&e.getTimezoneOffset()==Math.min(r,n))|0},_mktime_js:function(e){var t=new Date(O[e+20>>2]+1900,O[e+16>>2],O[e+12>>2],O[e+8>>2],O[e+4>>2],O[e>>2],0),n=O[e+32>>2],r=t.getTimezoneOffset(),i=new Date(t.getFullYear(),6,1).getTimezoneOffset(),a=new Date(t.getFullYear(),0,1).getTimezoneOffset(),o=Math.min(a,i);return 0>n?O[e+32>>2]=Number(i!=a&&o==r):0<n!=(o==r)&&(i=Math.max(a,i),t.setTime(t.getTime()+6e4*((0<n?o:i)-r))),O[e+24>>2]=t.getDay(),O[e+28>>2]=(xt(t.getFullYear())?St:Ct)[t.getMonth()]+t.getDate()-1|0,O[e>>2]=t.getSeconds(),O[e+4>>2]=t.getMinutes(),O[e+8>>2]=t.getHours(),O[e+12>>2]=t.getDate(),O[e+16>>2]=t.getMonth(),O[e+20>>2]=t.getYear(),e=t.getTime(),isNaN(e)?(O[zt()>>2]=61,e=-1):e/=1e3,BigInt(e)},_tzset_js:(e,t,n)=>{function r(e){return(e=e.toTimeString().match(/\(([A-Za-z ]+)\)$/))?e[1]:`GMT`}var i=(/* @__PURE__ */ new Date()).getFullYear(),a=new Date(i,0,1),o=new Date(i,6,1);i=a.getTimezoneOffset();var s=o.getTimezoneOffset();k[e>>2]=60*Math.max(i,s),O[t>>2]=Number(i!=s),e=r(a),t=r(o),e=wt(e),t=wt(t),s<i?(k[n>>2]=e,k[n+4>>2]=t):(k[n>>2]=t,k[n+4>>2]=e)},abort:()=>{F(`native code called abort()`)},emscripten_date_now:()=>Date.now(),emscripten_get_now:()=>performance.now(),emscripten_resize_heap:e=>{var t=E.length;if(e>>>=0,w(e>t),0x80000000<e)return S(`Cannot enlarge memory, requested ${e} bytes, but the limit is 2147483648 bytes!`),!1;for(var n=1;4>=n;n*=2){var r=t*(1+.2/n);r=Math.min(r,e+0x6000000);var i=Math;r=Math.max(e,r),i=i.min.call(i,0x80000000,r+(65536-r%65536)%65536);e:{r=i;var a=C.buffer,o=(r-a.byteLength+65535)/65536;try{C.grow(o),ae();var s=1;break e}catch(e){S(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${e}`)}s=void 0}if(s)return!0}return S(`Failed to grow the heap from ${t} bytes to ${i} bytes, not enough memory!`),!1},environ_get:(e,t)=>{var n=0;return Et().forEach((r,i)=>{var a=t+n;for(i=k[e+4*i>>2]=a,a=0;a<r.length;++a)w(r.charCodeAt(a)===(r.charCodeAt(a)&255)),T[i++|0]=r.charCodeAt(a);T[i|0]=0,n+=r.length+1}),0},environ_sizes_get:(e,t)=>{var n=Et();k[e>>2]=n.length;var r=0;return n.forEach(e=>r+=e.length+1),k[t>>2]=r,0},exit:e=>{Zt(),re=!0,u(e,new De(e))},fd_close:function(e){try{var t=Y(e);return X.close(t),0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return e.u}},fd_read:function(e,t,n,r){try{e:{var i=Y(e);e=t;for(var a,o=t=0;o<n;o++){var s=k[e>>2],c=k[e+4>>2];e+=8;var l=X.read(i,T,s,c,a);if(0>l){var u=-1;break e}if(t+=l,l<c)break;a!==void 0&&(a+=l)}u=t}return k[r>>2]=u,0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return e.u}},fd_seek:function(e,t,n,r){t=-0x20000000000000>t||0x20000000000000<t?NaN:Number(t);try{if(isNaN(t))return 61;var i=Y(e);return X.D(i,t,n),j[r>>3]=BigInt(i.position),i.ea&&t===0&&n===0&&(i.ea=null),0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return e.u}},fd_write:function(e,t,n,r){try{e:{var i=Y(e);e=t;for(var a,o=t=0;o<n;o++){var s=k[e>>2],c=k[e+4>>2];e+=8;var l=X.write(i,T,s,c,a);if(0>l){var u=-1;break e}t+=l,a!==void 0&&(a+=l)}u=t}return k[r>>2]=u,0}catch(e){if(X===void 0||e.name!==`ErrnoError`)throw e;return e.u}},invoke_vii:Jt,strftime:(e,t,n,r)=>{function i(e,t,n){for(e=typeof e==`number`?e.toString():e||``;e.length<t;)e=n[0]+e;return e}function a(e,t){return i(e,t,`0`)}function o(e,t){function n(e){return 0>e?-1:+(0<e)}var r;return(r=n(e.getFullYear()-t.getFullYear()))===0&&(r=n(e.getMonth()-t.getMonth()))===0&&(r=n(e.getDate()-t.getDate())),r}function s(e){switch(e.getDay()){case 0:return new Date(e.getFullYear()-1,11,29);case 1:return e;case 2:return new Date(e.getFullYear(),0,3);case 3:return new Date(e.getFullYear(),0,2);case 4:return new Date(e.getFullYear(),0,1);case 5:return new Date(e.getFullYear()-1,11,31);case 6:return new Date(e.getFullYear()-1,11,30)}}function c(e){var t=e.O;for(e=new Date(new Date(e.P+1900,0,1).getTime());0<t;){var n=e.getMonth(),r=(xt(e.getFullYear())?Ot:kt)[n];if(t>r-e.getDate())t-=r-e.getDate()+1,e.setDate(1),11>n?e.setMonth(n+1):(e.setMonth(0),e.setFullYear(e.getFullYear()+1));else{e.setDate(e.getDate()+t);break}}return n=new Date(e.getFullYear()+1,0,4),t=s(new Date(e.getFullYear(),0,4)),n=s(n),0>=o(t,e)?0>=o(n,e)?e.getFullYear()+1:e.getFullYear():e.getFullYear()-1}var l=k[r+40>>2];for(var u in r={Va:O[r>>2],Ua:O[r+4>>2],$:O[r+8>>2],la:O[r+12>>2],aa:O[r+16>>2],P:O[r+20>>2],H:O[r+24>>2],O:O[r+28>>2],wb:O[r+32>>2],Ta:O[r+36>>2],Wa:l?Z(l):``},n=Z(n),l={"%c":`%a %b %d %H:%M:%S %Y`,"%D":`%m/%d/%y`,"%F":`%Y-%m-%d`,"%h":`%b`,"%r":`%I:%M:%S %p`,"%R":`%H:%M`,"%T":`%H:%M:%S`,"%x":`%m/%d/%y`,"%X":`%H:%M:%S`,"%Ec":`%c`,"%EC":`%C`,"%Ex":`%m/%d/%y`,"%EX":`%H:%M:%S`,"%Ey":`%y`,"%EY":`%Y`,"%Od":`%d`,"%Oe":`%e`,"%OH":`%H`,"%OI":`%I`,"%Om":`%m`,"%OM":`%M`,"%OS":`%S`,"%Ou":`%u`,"%OU":`%U`,"%OV":`%V`,"%Ow":`%w`,"%OW":`%W`,"%Oy":`%y`},l)n=n.replace(new RegExp(u,`g`),l[u]);var d=`Sunday Monday Tuesday Wednesday Thursday Friday Saturday`.split(` `),f=`January February March April May June July August September October November December`.split(` `);for(u in l={"%a":e=>d[e.H].substring(0,3),"%A":e=>d[e.H],"%b":e=>f[e.aa].substring(0,3),"%B":e=>f[e.aa],"%C":e=>a((e.P+1900)/100|0,2),"%d":e=>a(e.la,2),"%e":e=>i(e.la,2,` `),"%g":e=>c(e).toString().substring(2),"%G":e=>c(e),"%H":e=>a(e.$,2),"%I":e=>(e=e.$,e==0?e=12:12<e&&(e-=12),a(e,2)),"%j":e=>{for(var t=0,n=0;n<=e.aa-1;t+=(xt(e.P+1900)?Ot:kt)[n++]);return a(e.la+t,3)},"%m":e=>a(e.aa+1,2),"%M":e=>a(e.Ua,2),"%n":()=>`
`,"%p":e=>0<=e.$&&12>e.$?`AM`:`PM`,"%S":e=>a(e.Va,2),"%t":()=>`	`,"%u":e=>e.H||7,"%U":e=>a(Math.floor((e.O+7-e.H)/7),2),"%V":e=>{var t=Math.floor((e.O+7-(e.H+6)%7)/7);if(2>=(e.H+371-e.O-2)%7&&t++,t)t==53&&(n=(e.H+371-e.O)%7,n==4||n==3&&xt(e.P)||(t=1));else{t=52;var n=(e.H+7-e.O-1)%7;(n==4||n==5&&xt(e.P%400-1))&&t++}return a(t,2)},"%w":e=>e.H,"%W":e=>a(Math.floor((e.O+7-(e.H+6)%7)/7),2),"%y":e=>(e.P+1900).toString().substring(2),"%Y":e=>e.P+1900,"%z":e=>{e=e.Ta;var t=0<=e;return e=Math.abs(e)/60,(t?`+`:`-`)+String(`0000`+(e/60*100+e%60)).slice(-4)},"%Z":e=>e.Wa,"%%":()=>`%`},n=n.replace(/%%/g,`\0\0`),l)n.includes(u)&&(n=n.replace(new RegExp(u,`g`),l[u](r)));return n=n.replace(/\0\0/g,`%`),u=He(n,!1),u.length>t?0:(At(u,e),u.length-1)},system:e=>p?e?(e=Z(e),e.length?(e=b(`child_process`).ub(e,[],{tb:!0,stdio:`inherit`}),e.status===null?((e,t)=>0|t)(0,(e=>{switch(e){case`SIGHUP`:return 1;case`SIGQUIT`:return 3;case`SIGFPE`:return 8;case`SIGKILL`:return 9;case`SIGALRM`:return 14;case`SIGTERM`:return 15}return 2})(e.signal)):e.status<<8):0):1:e?(O[zt()>>2]=52,-1):0},Rt=function(){var e={env:Lt,wasi_snapshot_preview1:Lt};he(`wasm-instantiate`);var t=r;return Ce(e,function(e){w(r===t,`the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?`),t=null,Rt=e.instance.exports,C=Rt.memory,w(C,`memory not found in wasm exports`),ae(),$=Rt.__indirect_function_table,w($,`table not found in wasm exports`),ce.unshift(Rt.__wasm_call_ctors),ge(`wasm-instantiate`)}).catch(a),{}}();r._lua_checkstack=I(`lua_checkstack`),r._lua_xmove=I(`lua_xmove`),r._lua_atpanic=I(`lua_atpanic`),r._lua_version=I(`lua_version`),r._lua_absindex=I(`lua_absindex`),r._lua_gettop=I(`lua_gettop`),r._lua_settop=I(`lua_settop`),r._lua_closeslot=I(`lua_closeslot`),r._lua_rotate=I(`lua_rotate`),r._lua_copy=I(`lua_copy`),r._lua_pushvalue=I(`lua_pushvalue`),r._lua_type=I(`lua_type`),r._lua_typename=I(`lua_typename`),r._lua_iscfunction=I(`lua_iscfunction`),r._lua_isinteger=I(`lua_isinteger`),r._lua_isnumber=I(`lua_isnumber`),r._lua_isstring=I(`lua_isstring`),r._lua_isuserdata=I(`lua_isuserdata`),r._lua_rawequal=I(`lua_rawequal`),r._lua_arith=I(`lua_arith`),r._lua_compare=I(`lua_compare`),r._lua_stringtonumber=I(`lua_stringtonumber`),r._lua_tonumberx=I(`lua_tonumberx`),r._lua_tointegerx=I(`lua_tointegerx`),r._lua_toboolean=I(`lua_toboolean`),r._lua_tolstring=I(`lua_tolstring`),r._lua_rawlen=I(`lua_rawlen`),r._lua_tocfunction=I(`lua_tocfunction`),r._lua_touserdata=I(`lua_touserdata`),r._lua_tothread=I(`lua_tothread`),r._lua_topointer=I(`lua_topointer`),r._lua_pushnil=I(`lua_pushnil`),r._lua_pushnumber=I(`lua_pushnumber`),r._lua_pushinteger=I(`lua_pushinteger`),r._lua_pushlstring=I(`lua_pushlstring`),r._lua_pushstring=I(`lua_pushstring`),r._lua_pushcclosure=I(`lua_pushcclosure`),r._lua_pushboolean=I(`lua_pushboolean`),r._lua_pushlightuserdata=I(`lua_pushlightuserdata`),r._lua_pushthread=I(`lua_pushthread`),r._lua_getglobal=I(`lua_getglobal`),r._lua_gettable=I(`lua_gettable`),r._lua_getfield=I(`lua_getfield`),r._lua_geti=I(`lua_geti`),r._lua_rawget=I(`lua_rawget`),r._lua_rawgeti=I(`lua_rawgeti`),r._lua_rawgetp=I(`lua_rawgetp`),r._lua_createtable=I(`lua_createtable`),r._lua_getmetatable=I(`lua_getmetatable`),r._lua_getiuservalue=I(`lua_getiuservalue`),r._lua_setglobal=I(`lua_setglobal`),r._lua_settable=I(`lua_settable`),r._lua_setfield=I(`lua_setfield`),r._lua_seti=I(`lua_seti`),r._lua_rawset=I(`lua_rawset`),r._lua_rawsetp=I(`lua_rawsetp`),r._lua_rawseti=I(`lua_rawseti`),r._lua_setmetatable=I(`lua_setmetatable`),r._lua_setiuservalue=I(`lua_setiuservalue`),r._lua_callk=I(`lua_callk`),r._lua_pcallk=I(`lua_pcallk`),r._lua_load=I(`lua_load`),r._lua_dump=I(`lua_dump`),r._lua_status=I(`lua_status`),r._lua_error=I(`lua_error`),r._lua_next=I(`lua_next`),r._lua_toclose=I(`lua_toclose`),r._lua_concat=I(`lua_concat`),r._lua_len=I(`lua_len`),r._lua_getallocf=I(`lua_getallocf`),r._lua_setallocf=I(`lua_setallocf`),r._lua_setwarnf=I(`lua_setwarnf`),r._lua_warning=I(`lua_warning`),r._lua_newuserdatauv=I(`lua_newuserdatauv`),r._lua_getupvalue=I(`lua_getupvalue`),r._lua_setupvalue=I(`lua_setupvalue`),r._lua_upvalueid=I(`lua_upvalueid`),r._lua_upvaluejoin=I(`lua_upvaluejoin`),r._luaL_traceback=I(`luaL_traceback`),r._lua_getstack=I(`lua_getstack`),r._lua_getinfo=I(`lua_getinfo`),r._luaL_buffinit=I(`luaL_buffinit`),r._luaL_addstring=I(`luaL_addstring`),r._luaL_prepbuffsize=I(`luaL_prepbuffsize`),r._luaL_addvalue=I(`luaL_addvalue`),r._luaL_pushresult=I(`luaL_pushresult`),r._luaL_argerror=I(`luaL_argerror`),r._luaL_typeerror=I(`luaL_typeerror`),r._luaL_getmetafield=I(`luaL_getmetafield`),r._luaL_where=I(`luaL_where`),r._luaL_fileresult=I(`luaL_fileresult`);var zt=I(`__errno_location`);r._luaL_execresult=I(`luaL_execresult`),r._luaL_newmetatable=I(`luaL_newmetatable`),r._luaL_setmetatable=I(`luaL_setmetatable`),r._luaL_testudata=I(`luaL_testudata`),r._luaL_checkudata=I(`luaL_checkudata`),r._luaL_optlstring=I(`luaL_optlstring`),r._luaL_checklstring=I(`luaL_checklstring`),r._luaL_checkstack=I(`luaL_checkstack`),r._luaL_checktype=I(`luaL_checktype`),r._luaL_checkany=I(`luaL_checkany`),r._luaL_checknumber=I(`luaL_checknumber`),r._luaL_optnumber=I(`luaL_optnumber`),r._luaL_checkinteger=I(`luaL_checkinteger`),r._luaL_optinteger=I(`luaL_optinteger`),r._luaL_setfuncs=I(`luaL_setfuncs`),r._luaL_addlstring=I(`luaL_addlstring`),r._luaL_pushresultsize=I(`luaL_pushresultsize`),r._luaL_buffinitsize=I(`luaL_buffinitsize`),r._luaL_ref=I(`luaL_ref`),r._luaL_unref=I(`luaL_unref`),r._luaL_loadfilex=I(`luaL_loadfilex`),r._luaL_loadbufferx=I(`luaL_loadbufferx`),r._luaL_loadstring=I(`luaL_loadstring`),r._luaL_callmeta=I(`luaL_callmeta`),r._luaL_len=I(`luaL_len`),r._luaL_tolstring=I(`luaL_tolstring`),r._luaL_getsubtable=I(`luaL_getsubtable`),r._luaL_requiref=I(`luaL_requiref`),r._luaL_addgsub=I(`luaL_addgsub`),r._luaL_gsub=I(`luaL_gsub`),r._luaL_newstate=I(`luaL_newstate`),r._lua_newstate=I(`lua_newstate`),r._free=I(`free`),r._realloc=I(`realloc`);var Bt=r._fflush=I(`fflush`);r._luaL_checkversion_=I(`luaL_checkversion_`),r._luaopen_base=I(`luaopen_base`),r._luaopen_coroutine=I(`luaopen_coroutine`),r._lua_newthread=I(`lua_newthread`),r._lua_yieldk=I(`lua_yieldk`),r._lua_isyieldable=I(`lua_isyieldable`),r._lua_resetthread=I(`lua_resetthread`),r._lua_resume=I(`lua_resume`),r._luaopen_debug=I(`luaopen_debug`),r._lua_gethookmask=I(`lua_gethookmask`),r._lua_gethook=I(`lua_gethook`),r._lua_gethookcount=I(`lua_gethookcount`),r._lua_getlocal=I(`lua_getlocal`),r._lua_sethook=I(`lua_sethook`),r._lua_setlocal=I(`lua_setlocal`),r._lua_setcstacklimit=I(`lua_setcstacklimit`);var Vt=r._malloc=I(`malloc`);r._luaL_openlibs=I(`luaL_openlibs`),r._luaopen_package=I(`luaopen_package`),r._luaopen_table=I(`luaopen_table`),r._luaopen_io=I(`luaopen_io`),r._luaopen_os=I(`luaopen_os`),r._luaopen_string=I(`luaopen_string`),r._luaopen_math=I(`luaopen_math`),r._luaopen_utf8=I(`luaopen_utf8`),r._lua_close=I(`lua_close`);var Ht=I(`setThrew`),Ut=()=>(Ut=Rt.emscripten_stack_init)(),Wt=()=>(Wt=Rt.emscripten_stack_get_end)(),Gt=I(`stackSave`),Kt=I(`stackRestore`),qt=I(`stackAlloc`);function Jt(e,t,n){var r=Gt();try{Mt(e)(t,n)}catch(e){if(Kt(r),e!==e+0)throw e;Ht(1,0)}}r.ENV=Tt,r.ccall=(e,t,n,r)=>{var i={string:e=>{var t=0;if(e!=null&&e!==0){t=Be(e)+1;var n=qt(t);bt(e,n,t),t=n}return t},array:e=>{var t=qt(e.length);return At(e,t),t}};e=Nt(e);var a=[],o=0;if(w(t!==`array`,`Return type should not be "array".`),r)for(var s=0;s<r.length;s++){var c=i[n[s]];c?(o===0&&(o=Gt()),a[s]=c(r[s])):a[s]=r[s]}return n=e.apply(null,a),n=function(e){return o!==0&&Kt(o),t===`string`?Z(e):t===`boolean`?!!e:e}(n)},r.addFunction=(e,t)=>{if(w(e!==void 0),!Pt){Pt=/* @__PURE__ */ new WeakMap;var n=$.length;if(Pt)for(var r=0;r<0+n;r++){var i=Mt(r);i&&Pt.set(i,r)}}if(n=Pt.get(e)||0)return n;if(Ft.length)n=Ft.pop();else{try{$.grow(1)}catch(e){throw e instanceof RangeError?`Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.`:e}n=$.length-1}try{r=n,$.set(r,e),jt[r]=$.get(r)}catch(s){if(!(s instanceof TypeError))throw s;if(w(t!==void 0,`Missing signature argument to addFunction: `+e),typeof WebAssembly.Function==`function`){r=WebAssembly.Function,i={i:`i32`,j:`i64`,f:`f32`,d:`f64`,e:`externref`,p:`i32`};for(var a={parameters:[],results:t[0]==`v`?[]:[i[t[0]]]},o=1;o<t.length;++o)w(t[o]in i,`invalid signature char: `+t[o]),a.parameters.push(i[t[o]]);t=new r(a,e)}else{for(r=[1],i=t.slice(0,1),t=t.slice(1),a={i:127,p:127,j:126,f:125,d:124,e:111},r.push(96),o=t.length,w(16384>o),128>o?r.push(o):r.push(o%128|128,o>>7),o=0;o<t.length;++o)w(t[o]in a,`invalid signature char: `+t[o]),r.push(a[t[o]]);i==`v`?r.push(0):r.push(1,a[i]),t=[0,97,115,109,1,0,0,0,1],i=r.length,w(16384>i),128>i?t.push(i):t.push(i%128|128,i>>7),t.push.apply(t,r),t.push(2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),t=new WebAssembly.Module(new Uint8Array(t)),t=new WebAssembly.Instance(t,{e:{f:e}}).exports.f}r=n,$.set(r,t),jt[r]=$.get(r)}return Pt.set(e,n),n},r.removeFunction=e=>{Pt.delete(Mt(e)),$.set(e,null),jt[e]=$.get(e),Ft.push(e)},r.setValue=function(e,t,n=`i8`){switch(n.endsWith(`*`)&&(n=`*`),n){case`i1`:case`i8`:T[e|0]=t;break;case`i16`:D[e>>1]=t;break;case`i32`:O[e>>2]=t;break;case`i64`:j[e>>3]=BigInt(t);break;case`float`:A[e>>2]=t;break;case`double`:ie[e>>3]=t;break;case`*`:k[e>>2]=t;break;default:F(`invalid type for setValue: ${n}`)}},r.getValue=function(e,t=`i8`){switch(t.endsWith(`*`)&&(t=`*`),t){case`i1`:case`i8`:return T[e|0];case`i16`:return D[e>>1];case`i32`:return O[e>>2];case`i64`:return j[e>>3];case`float`:return A[e>>2];case`double`:return ie[e>>3];case`*`:return k[e>>2];default:F(`invalid type for getValue: ${t}`)}},r.stringToUTF8=bt,r.lengthBytesUTF8=Be,r.stringToNewUTF8=wt,r.FS=X,`writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 inetPton4 inetNtop4 inetPton6 inetNtop6 readSockaddr writeSockaddr getHostByName getCallstack emscriptenLog convertPCtoSourceLocation readEmAsmArgs jstoi_q jstoi_s listenOnce autoResumeAudioContext getDynCaller dynCall handleException runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asmjsMangle handleAllocatorInit HandleAllocator getNativeTypeSize STACK_SIZE STACK_ALIGN POINTER_SIZE ASSERTIONS cwrap reallyNegative unSign strLen reSign formatString intArrayToString AsciiToString UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 registerKeyEventCallback maybeCStringToJsString findEventTarget findCanvasEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData battery registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace stackTrace checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags createDyncallWrapper safeSetTimeout setImmediateWrapped clearImmediateWrapped polyfillSetImmediate getPromise makePromise idsToPromises makePromiseCallback setMainLoop getSocketFromFD getSocketAddress FS_unlink FS_mkdirTree _setNetworkCallback`.split(` `).forEach(function(e){typeof globalThis>`u`||Object.getOwnPropertyDescriptor(globalThis,e)||Object.defineProperty(globalThis,e,{configurable:!0,get(){var t=`\`${e}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,n=e;n.startsWith(`_`)||(n=`$`+e),t+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${n}')`,we(e)&&(t+=`. Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you`),ke(t)}}),Ee(e)}),`run addOnPreRun addOnInit addOnPreMain addOnExit addOnPostRun addRunDependency removeRunDependency FS_createFolder FS_createPath FS_createLazyFile FS_createLink FS_createDevice FS_readFile out err callMain abort wasmMemory wasmExports stackAlloc stackSave stackRestore getTempRet0 setTempRet0 writeStackCookie checkStackCookie MAX_INT53 MIN_INT53 bigintToI53Checked ptrToString zeroMemory exitJS getHeapMax growMemory MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE isLeapYear ydayFromDate arraySum addDays ERRNO_CODES ERRNO_MESSAGES setErrNo DNS Protocols Sockets initRandomFill randomFill timers warnOnce UNWIND_CACHE readEmAsmArgsArray getExecutableName keepRuntimeAlive asyncLoad alignMemory mmapAlloc wasmTable noExitRuntime getCFunc uleb128Encode sigToWasmTypes generateFuncType convertJsFunctionToWasm freeTableIndexes functionsInTableMap getEmptyTableSlot updateTableMap getFunctionAddress PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array intArrayFromString stringToAscii UTF16Decoder stringToUTF8OnStack writeArrayToMemory JSEvents specialHTMLTargets currentFullscreenStrategy restoreOldWindowedStyle demangle demangleAll ExitStatus getEnvStrings doReadv doWritev promiseMap Browser wget SYSCALLS preloadPlugins FS_createPreloadedFile FS_modeStringToFlags FS_getMode FS_stdin_getChar_buffer FS_stdin_getChar FS_createDataFile MEMFS TTY PIPEFS SOCKFS`.split(` `).forEach(Ee);var Yt;fe=function e(){Yt||Xt(),Yt||(fe=e)};function Xt(){if(!(0<de)){Ut();var e=Wt();if(w(!(e&3)),e==0&&(e+=4),k[e>>2]=34821223,k[e+4>>2]=0x89bacdfe,k[0]=0x63736d65,r.preRun)for(typeof r.preRun==`function`&&(r.preRun=[r.preRun]);r.preRun.length;)e=r.preRun.shift(),N.unshift(e);for(;0<N.length;)N.shift()(r);if(!(0<de)){if(!Yt&&(Yt=!0,r.calledRun=!0,!re)){for(w(!ue),ue=!0,M(),r.noFSInit||X.R.Y||X.R(),X.ta=!1;0<ce.length;)ce.shift()(r);for(i(r),w(!r._main,`compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]`),M();0<le.length;)le.shift()(r)}M()}}}function Zt(){var e=x,t=S,n=!1;x=S=()=>{n=!0};try{Bt(0),[`stdout`,`stderr`].forEach(function(e){(e=ht(`/dev/`+e))&&(e=Ue[e.object.rdev])&&e.output&&e.output.length&&(n=!0)})}catch{}x=e,S=t,n&&ke(`stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.`)}return Xt(),n.ready})})();class D{static async initialize(e,t){let n=await E({locateFile:(t,n)=>e||n+t,preRun:e=>{typeof t==`object`&&Object.entries(t).forEach(([t,n])=>e.ENV[t]=n)}});return new D(n)}constructor(e){this.referenceTracker=/* @__PURE__ */ new WeakMap,this.referenceMap=/* @__PURE__ */ new Map,this.availableReferences=[],this.module=e,this.luaL_checkversion_=this.cwrap(`luaL_checkversion_`,null,[`number`,`number`,`number`]),this.luaL_getmetafield=this.cwrap(`luaL_getmetafield`,`number`,[`number`,`number`,`string`]),this.luaL_callmeta=this.cwrap(`luaL_callmeta`,`number`,[`number`,`number`,`string`]),this.luaL_tolstring=this.cwrap(`luaL_tolstring`,`string`,[`number`,`number`,`number`]),this.luaL_argerror=this.cwrap(`luaL_argerror`,`number`,[`number`,`number`,`string`]),this.luaL_typeerror=this.cwrap(`luaL_typeerror`,`number`,[`number`,`number`,`string`]),this.luaL_checklstring=this.cwrap(`luaL_checklstring`,`string`,[`number`,`number`,`number`]),this.luaL_optlstring=this.cwrap(`luaL_optlstring`,`string`,[`number`,`number`,`string`,`number`]),this.luaL_checknumber=this.cwrap(`luaL_checknumber`,`number`,[`number`,`number`]),this.luaL_optnumber=this.cwrap(`luaL_optnumber`,`number`,[`number`,`number`,`number`]),this.luaL_checkinteger=this.cwrap(`luaL_checkinteger`,`number`,[`number`,`number`]),this.luaL_optinteger=this.cwrap(`luaL_optinteger`,`number`,[`number`,`number`,`number`]),this.luaL_checkstack=this.cwrap(`luaL_checkstack`,null,[`number`,`number`,`string`]),this.luaL_checktype=this.cwrap(`luaL_checktype`,null,[`number`,`number`,`number`]),this.luaL_checkany=this.cwrap(`luaL_checkany`,null,[`number`,`number`]),this.luaL_newmetatable=this.cwrap(`luaL_newmetatable`,`number`,[`number`,`string`]),this.luaL_setmetatable=this.cwrap(`luaL_setmetatable`,null,[`number`,`string`]),this.luaL_testudata=this.cwrap(`luaL_testudata`,`number`,[`number`,`number`,`string`]),this.luaL_checkudata=this.cwrap(`luaL_checkudata`,`number`,[`number`,`number`,`string`]),this.luaL_where=this.cwrap(`luaL_where`,null,[`number`,`number`]),this.luaL_fileresult=this.cwrap(`luaL_fileresult`,`number`,[`number`,`number`,`string`]),this.luaL_execresult=this.cwrap(`luaL_execresult`,`number`,[`number`,`number`]),this.luaL_ref=this.cwrap(`luaL_ref`,`number`,[`number`,`number`]),this.luaL_unref=this.cwrap(`luaL_unref`,null,[`number`,`number`,`number`]),this.luaL_loadfilex=this.cwrap(`luaL_loadfilex`,`number`,[`number`,`string`,`string`]),this.luaL_loadbufferx=this.cwrap(`luaL_loadbufferx`,`number`,[`number`,`string|number`,`number`,`string|number`,`string`]),this.luaL_loadstring=this.cwrap(`luaL_loadstring`,`number`,[`number`,`string`]),this.luaL_newstate=this.cwrap(`luaL_newstate`,`number`,[]),this.luaL_len=this.cwrap(`luaL_len`,`number`,[`number`,`number`]),this.luaL_addgsub=this.cwrap(`luaL_addgsub`,null,[`number`,`string`,`string`,`string`]),this.luaL_gsub=this.cwrap(`luaL_gsub`,`string`,[`number`,`string`,`string`,`string`]),this.luaL_setfuncs=this.cwrap(`luaL_setfuncs`,null,[`number`,`number`,`number`]),this.luaL_getsubtable=this.cwrap(`luaL_getsubtable`,`number`,[`number`,`number`,`string`]),this.luaL_traceback=this.cwrap(`luaL_traceback`,null,[`number`,`number`,`string`,`number`]),this.luaL_requiref=this.cwrap(`luaL_requiref`,null,[`number`,`string`,`number`,`number`]),this.luaL_buffinit=this.cwrap(`luaL_buffinit`,null,[`number`,`number`]),this.luaL_prepbuffsize=this.cwrap(`luaL_prepbuffsize`,`string`,[`number`,`number`]),this.luaL_addlstring=this.cwrap(`luaL_addlstring`,null,[`number`,`string`,`number`]),this.luaL_addstring=this.cwrap(`luaL_addstring`,null,[`number`,`string`]),this.luaL_addvalue=this.cwrap(`luaL_addvalue`,null,[`number`]),this.luaL_pushresult=this.cwrap(`luaL_pushresult`,null,[`number`]),this.luaL_pushresultsize=this.cwrap(`luaL_pushresultsize`,null,[`number`,`number`]),this.luaL_buffinitsize=this.cwrap(`luaL_buffinitsize`,`string`,[`number`,`number`,`number`]),this.lua_newstate=this.cwrap(`lua_newstate`,`number`,[`number`,`number`]),this.lua_close=this.cwrap(`lua_close`,null,[`number`]),this.lua_newthread=this.cwrap(`lua_newthread`,`number`,[`number`]),this.lua_resetthread=this.cwrap(`lua_resetthread`,`number`,[`number`]),this.lua_atpanic=this.cwrap(`lua_atpanic`,`number`,[`number`,`number`]),this.lua_version=this.cwrap(`lua_version`,`number`,[`number`]),this.lua_absindex=this.cwrap(`lua_absindex`,`number`,[`number`,`number`]),this.lua_gettop=this.cwrap(`lua_gettop`,`number`,[`number`]),this.lua_settop=this.cwrap(`lua_settop`,null,[`number`,`number`]),this.lua_pushvalue=this.cwrap(`lua_pushvalue`,null,[`number`,`number`]),this.lua_rotate=this.cwrap(`lua_rotate`,null,[`number`,`number`,`number`]),this.lua_copy=this.cwrap(`lua_copy`,null,[`number`,`number`,`number`]),this.lua_checkstack=this.cwrap(`lua_checkstack`,`number`,[`number`,`number`]),this.lua_xmove=this.cwrap(`lua_xmove`,null,[`number`,`number`,`number`]),this.lua_isnumber=this.cwrap(`lua_isnumber`,`number`,[`number`,`number`]),this.lua_isstring=this.cwrap(`lua_isstring`,`number`,[`number`,`number`]),this.lua_iscfunction=this.cwrap(`lua_iscfunction`,`number`,[`number`,`number`]),this.lua_isinteger=this.cwrap(`lua_isinteger`,`number`,[`number`,`number`]),this.lua_isuserdata=this.cwrap(`lua_isuserdata`,`number`,[`number`,`number`]),this.lua_type=this.cwrap(`lua_type`,`number`,[`number`,`number`]),this.lua_typename=this.cwrap(`lua_typename`,`string`,[`number`,`number`]),this.lua_tonumberx=this.cwrap(`lua_tonumberx`,`number`,[`number`,`number`,`number`]),this.lua_tointegerx=this.cwrap(`lua_tointegerx`,`number`,[`number`,`number`,`number`]),this.lua_toboolean=this.cwrap(`lua_toboolean`,`number`,[`number`,`number`]),this.lua_tolstring=this.cwrap(`lua_tolstring`,`string`,[`number`,`number`,`number`]),this.lua_rawlen=this.cwrap(`lua_rawlen`,`number`,[`number`,`number`]),this.lua_tocfunction=this.cwrap(`lua_tocfunction`,`number`,[`number`,`number`]),this.lua_touserdata=this.cwrap(`lua_touserdata`,`number`,[`number`,`number`]),this.lua_tothread=this.cwrap(`lua_tothread`,`number`,[`number`,`number`]),this.lua_topointer=this.cwrap(`lua_topointer`,`number`,[`number`,`number`]),this.lua_arith=this.cwrap(`lua_arith`,null,[`number`,`number`]),this.lua_rawequal=this.cwrap(`lua_rawequal`,`number`,[`number`,`number`,`number`]),this.lua_compare=this.cwrap(`lua_compare`,`number`,[`number`,`number`,`number`,`number`]),this.lua_pushnil=this.cwrap(`lua_pushnil`,null,[`number`]),this.lua_pushnumber=this.cwrap(`lua_pushnumber`,null,[`number`,`number`]),this.lua_pushinteger=this.cwrap(`lua_pushinteger`,null,[`number`,`number`]),this.lua_pushlstring=this.cwrap(`lua_pushlstring`,`string`,[`number`,`string|number`,`number`]),this.lua_pushstring=this.cwrap(`lua_pushstring`,`string`,[`number`,`string|number`]),this.lua_pushcclosure=this.cwrap(`lua_pushcclosure`,null,[`number`,`number`,`number`]),this.lua_pushboolean=this.cwrap(`lua_pushboolean`,null,[`number`,`number`]),this.lua_pushlightuserdata=this.cwrap(`lua_pushlightuserdata`,null,[`number`,`number`]),this.lua_pushthread=this.cwrap(`lua_pushthread`,`number`,[`number`]),this.lua_getglobal=this.cwrap(`lua_getglobal`,`number`,[`number`,`string`]),this.lua_gettable=this.cwrap(`lua_gettable`,`number`,[`number`,`number`]),this.lua_getfield=this.cwrap(`lua_getfield`,`number`,[`number`,`number`,`string`]),this.lua_geti=this.cwrap(`lua_geti`,`number`,[`number`,`number`,`number`]),this.lua_rawget=this.cwrap(`lua_rawget`,`number`,[`number`,`number`]),this.lua_rawgeti=this.cwrap(`lua_rawgeti`,`number`,[`number`,`number`,`number`]),this.lua_rawgetp=this.cwrap(`lua_rawgetp`,`number`,[`number`,`number`,`number`]),this.lua_createtable=this.cwrap(`lua_createtable`,null,[`number`,`number`,`number`]),this.lua_newuserdatauv=this.cwrap(`lua_newuserdatauv`,`number`,[`number`,`number`,`number`]),this.lua_getmetatable=this.cwrap(`lua_getmetatable`,`number`,[`number`,`number`]),this.lua_getiuservalue=this.cwrap(`lua_getiuservalue`,`number`,[`number`,`number`,`number`]),this.lua_setglobal=this.cwrap(`lua_setglobal`,null,[`number`,`string`]),this.lua_settable=this.cwrap(`lua_settable`,null,[`number`,`number`]),this.lua_setfield=this.cwrap(`lua_setfield`,null,[`number`,`number`,`string`]),this.lua_seti=this.cwrap(`lua_seti`,null,[`number`,`number`,`number`]),this.lua_rawset=this.cwrap(`lua_rawset`,null,[`number`,`number`]),this.lua_rawseti=this.cwrap(`lua_rawseti`,null,[`number`,`number`,`number`]),this.lua_rawsetp=this.cwrap(`lua_rawsetp`,null,[`number`,`number`,`number`]),this.lua_setmetatable=this.cwrap(`lua_setmetatable`,`number`,[`number`,`number`]),this.lua_setiuservalue=this.cwrap(`lua_setiuservalue`,`number`,[`number`,`number`,`number`]),this.lua_callk=this.cwrap(`lua_callk`,null,[`number`,`number`,`number`,`number`,`number`]),this.lua_pcallk=this.cwrap(`lua_pcallk`,`number`,[`number`,`number`,`number`,`number`,`number`,`number`]),this.lua_load=this.cwrap(`lua_load`,`number`,[`number`,`number`,`number`,`string`,`string`]),this.lua_dump=this.cwrap(`lua_dump`,`number`,[`number`,`number`,`number`,`number`]),this.lua_yieldk=this.cwrap(`lua_yieldk`,`number`,[`number`,`number`,`number`,`number`]),this.lua_resume=this.cwrap(`lua_resume`,`number`,[`number`,`number`,`number`,`number`]),this.lua_status=this.cwrap(`lua_status`,`number`,[`number`]),this.lua_isyieldable=this.cwrap(`lua_isyieldable`,`number`,[`number`]),this.lua_setwarnf=this.cwrap(`lua_setwarnf`,null,[`number`,`number`,`number`]),this.lua_warning=this.cwrap(`lua_warning`,null,[`number`,`string`,`number`]),this.lua_error=this.cwrap(`lua_error`,`number`,[`number`]),this.lua_next=this.cwrap(`lua_next`,`number`,[`number`,`number`]),this.lua_concat=this.cwrap(`lua_concat`,null,[`number`,`number`]),this.lua_len=this.cwrap(`lua_len`,null,[`number`,`number`]),this.lua_stringtonumber=this.cwrap(`lua_stringtonumber`,`number`,[`number`,`string`]),this.lua_getallocf=this.cwrap(`lua_getallocf`,`number`,[`number`,`number`]),this.lua_setallocf=this.cwrap(`lua_setallocf`,null,[`number`,`number`,`number`]),this.lua_toclose=this.cwrap(`lua_toclose`,null,[`number`,`number`]),this.lua_closeslot=this.cwrap(`lua_closeslot`,null,[`number`,`number`]),this.lua_getstack=this.cwrap(`lua_getstack`,`number`,[`number`,`number`,`number`]),this.lua_getinfo=this.cwrap(`lua_getinfo`,`number`,[`number`,`string`,`number`]),this.lua_getlocal=this.cwrap(`lua_getlocal`,`string`,[`number`,`number`,`number`]),this.lua_setlocal=this.cwrap(`lua_setlocal`,`string`,[`number`,`number`,`number`]),this.lua_getupvalue=this.cwrap(`lua_getupvalue`,`string`,[`number`,`number`,`number`]),this.lua_setupvalue=this.cwrap(`lua_setupvalue`,`string`,[`number`,`number`,`number`]),this.lua_upvalueid=this.cwrap(`lua_upvalueid`,`number`,[`number`,`number`,`number`]),this.lua_upvaluejoin=this.cwrap(`lua_upvaluejoin`,null,[`number`,`number`,`number`,`number`,`number`]),this.lua_sethook=this.cwrap(`lua_sethook`,null,[`number`,`number`,`number`,`number`]),this.lua_gethook=this.cwrap(`lua_gethook`,`number`,[`number`]),this.lua_gethookmask=this.cwrap(`lua_gethookmask`,`number`,[`number`]),this.lua_gethookcount=this.cwrap(`lua_gethookcount`,`number`,[`number`]),this.lua_setcstacklimit=this.cwrap(`lua_setcstacklimit`,`number`,[`number`,`number`]),this.luaopen_base=this.cwrap(`luaopen_base`,`number`,[`number`]),this.luaopen_coroutine=this.cwrap(`luaopen_coroutine`,`number`,[`number`]),this.luaopen_table=this.cwrap(`luaopen_table`,`number`,[`number`]),this.luaopen_io=this.cwrap(`luaopen_io`,`number`,[`number`]),this.luaopen_os=this.cwrap(`luaopen_os`,`number`,[`number`]),this.luaopen_string=this.cwrap(`luaopen_string`,`number`,[`number`]),this.luaopen_utf8=this.cwrap(`luaopen_utf8`,`number`,[`number`]),this.luaopen_math=this.cwrap(`luaopen_math`,`number`,[`number`]),this.luaopen_debug=this.cwrap(`luaopen_debug`,`number`,[`number`]),this.luaopen_package=this.cwrap(`luaopen_package`,`number`,[`number`]),this.luaL_openlibs=this.cwrap(`luaL_openlibs`,null,[`number`])}lua_remove(e,t){this.lua_rotate(e,t,-1),this.lua_pop(e,1)}lua_pop(e,t){this.lua_settop(e,-t-1)}luaL_getmetatable(e,t){return this.lua_getfield(e,n,t)}lua_yield(e,t){return this.lua_yieldk(e,t,0,null)}lua_upvalueindex(e){return n-e}ref(e){let t=this.referenceTracker.get(e);if(t)return t.refCount++,t.index;let n=this.availableReferences.pop(),r=n===void 0?this.referenceMap.size+1:n;return this.referenceMap.set(r,e),this.referenceTracker.set(e,{refCount:1,index:r}),this.lastRefIndex=r,r}unref(e){let t=this.referenceMap.get(e);if(t===void 0)return;let n=this.referenceTracker.get(t);n===void 0?(this.referenceTracker.delete(t),this.availableReferences.push(e)):(n.refCount--,n.refCount<=0&&(this.referenceTracker.delete(t),this.referenceMap.delete(e),this.availableReferences.push(e)))}getRef(e){return this.referenceMap.get(e)}getLastRefIndex(){return this.lastRefIndex}printRefs(){for(let[e,t]of this.referenceMap.entries())console.log(e,t)}cwrap(e,t,n){return n.some(e=>e===`string|number`)?(...r)=>{let i=[],a=n.map((e,t)=>{if(e===`string|number`){if(typeof r[t]==`number`)return`number`;if(r[t]?.length>1024){let e=this.module.stringToNewUTF8(r[t]);return r[t]=e,i.push(e),`number`}return`string`}return e});try{return this.module.ccall(e,t,a,r)}finally{for(let e of i)this.module._free(e)}}:(...r)=>this.module.ccall(e,t,n,r)}}var O=`1.16.0`;class k{constructor(e,t){e===void 0&&(typeof window==`object`&&window.document!==void 0||typeof self==`object`&&(self==null?void 0:self.constructor)?.name===`DedicatedWorkerGlobalScope`)&&(e=`https://unpkg.com/wasmoon@${O}/dist/glue.wasm`),this.luaWasmPromise=D.initialize(e,t)}async mountFile(e,t){this.mountFileSync(await this.getLuaModule(),e,t)}mountFileSync(e,t,n){let r=t.lastIndexOf(`/`),i=t.substring(r+1),a=t.substring(0,t.length-i.length-1);if(a.length>0){let t=a.split(`/`).reverse(),n=``;for(;t.length;){let r=t.pop();if(!r)continue;let i=`${n}/${r}`;try{e.module.FS.mkdir(i)}catch{}n=i}}e.module.FS.writeFile(t,n)}async createEngine(e={}){return new T(await this.getLuaModule(),e)}async getLuaModule(){return this.luaWasmPromise}}e.Decoration=i,e.LUAI_MAXSTACK=1e6,e.LUA_MULTRET=-1,e.LUA_REGISTRYINDEX=n,e.LuaEngine=T,e.LuaFactory=k,e.LuaGlobal=u,e.LuaMultiReturn=o,e.LuaRawResult=m,e.LuaThread=s,e.LuaTimeoutError=r,e.LuaTypeExtension=d,e.LuaWasm=D,e.PointerSize=4,e.decorate=function(e,t){return new i(e,t)},e.decorateFunction=h,e.decorateProxy=te,e.decorateUserdata=function(e){return new i(e,{reference:!0})}}))})))();let d={version:`70.877`,source:`CSV-таблицы клиента Null's Brawl 70.877 (characters.csv, skills.csv)`,characters:[{name:`ShotgunGirl`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`Gunslinger`,item:`colt`,hp:2800,speed:720,ultiMultiplier:93,weapon:`GunslingerWeapon`,ulti:`GunslingerUlti`},{name:`BullDude`,item:`bull`,hp:5e3,speed:770,ultiMultiplier:100,weapon:`BullDudeWeapon`,ulti:`BullDudeUlti`},{name:`RocketGirl`,item:`brock`,hp:2700,speed:720,ultiMultiplier:69,weapon:`RocketGirlWeapon`,ulti:`RocketGirlUlti`},{name:`TrickshotDude`,item:`ricochet`,hp:2800,speed:720,ultiMultiplier:105,weapon:`TrickshotDudeWeapon`,ulti:`TrickshotDudeUlti`},{name:`Cactus`,item:`spike`,hp:2800,speed:720,ultiMultiplier:106,weapon:`CactusWeapon`,ulti:`CactusUlti`},{name:`Barkeep`,item:`barley`,hp:2400,speed:720,ultiMultiplier:90,weapon:`BarkeepWeapon`,ulti:`BarkeepUlti`},{name:`Mechanic`,item:`jessie`,hp:3e3,speed:720,ultiMultiplier:63,weapon:`MechanicWeapon`,ulti:`MechanicUlti`},{name:`Shaman`,item:`nita`,hp:4e3,speed:720,ultiMultiplier:85,weapon:`ShamanWeapon`,ulti:`ShamanUlti`},{name:`TntDude`,item:`dynamike`,hp:2800,speed:770,ultiMultiplier:125,weapon:`TntDudeWeapon`,ulti:`TntDudeUlti`},{name:`Luchador`,item:`elprimo`,hp:6300,speed:770,ultiMultiplier:89,weapon:`LuchadorWeapon`,ulti:`LuchadorUlti`},{name:`Undertaker`,item:`mortis`,hp:3800,speed:820,ultiMultiplier:85,weapon:`UndertakerWeapon`,ulti:`UndertakerUlti`},{name:`Crow`,item:`crow`,hp:2400,speed:820,ultiMultiplier:89,weapon:`CrowWeapon`,ulti:`CrowUlti`},{name:`DeadMariachi`,item:`poco`,hp:3700,speed:720,ultiMultiplier:110,weapon:`DeadMariachiWeapon`,ulti:`DeadMariachiUlti`},{name:`BowDude`,item:`bo`,hp:3600,speed:720,ultiMultiplier:74,weapon:`BowDudeWeapon`,ulti:`BowDudeUlti`},{name:`Sniper`,item:`piper`,hp:2300,speed:720,ultiMultiplier:97,weapon:`SniperWeapon`,ulti:`SniperUlti`},{name:`MinigunDude`,item:`pam`,hp:4800,speed:720,ultiMultiplier:105,weapon:`MinigunDudeWeapon`,ulti:`MinigunDudeUlti`},{name:`BlackHole`,item:`tara`,hp:3100,speed:720,ultiMultiplier:77,weapon:`BlackHoleWeapon`,ulti:`BlackHoleUlti`},{name:`BarrelBot`,item:`darryl`,hp:5300,speed:770,ultiMultiplier:85,weapon:`BarrelBotWeapon`,ulti:`BarrelBotUlti`},{name:`ArtilleryDude`,item:`penny`,hp:3200,speed:720,ultiMultiplier:89,weapon:`ArtilleryDudeWeapon`,ulti:`ArtilleryDudeUlti`},{name:`HammerDude`,item:`frank`,hp:6700,speed:770,ultiMultiplier:120,weapon:`HammerDudeWeapon`,ulti:`HammerDudeUlti`},{name:`HookDude`,item:`gene`,hp:3600,speed:720,ultiMultiplier:100,weapon:`HookWeapon`,ulti:`HookUlti`},{name:`ClusterBombDude`,item:`tick`,hp:2200,speed:720,ultiMultiplier:110,weapon:`ClusterBombDudeWeapon`,ulti:`ClusterBombDudeUlti`},{name:`Ninja`,item:`leon`,hp:3400,speed:820,ultiMultiplier:105,weapon:`NinjaWeapon`,ulti:`NinjaUlti`},{name:`Rosa`,item:`rosa`,hp:5e3,speed:770,ultiMultiplier:75,weapon:`RosaWeapon`,ulti:`RosaUlti`},{name:`Whirlwind`,item:`carl`,hp:4e3,speed:720,ultiMultiplier:95,weapon:`WhirlwindWeapon`,ulti:`WhirlwindUlti`},{name:`Baseball`,item:`bibi`,hp:4800,speed:820,ultiMultiplier:100,weapon:`BaseballWeapon`,ulti:`BaseballUlti`},{name:`Arcade`,item:`8bit`,hp:5e3,speed:580,ultiMultiplier:106,weapon:`ArcadeWeapon`,ulti:`ArcadeUlti`},{name:`Sandstorm`,item:`sandy`,hp:3800,speed:770,ultiMultiplier:75,weapon:`SandstormWeapon`,ulti:`SandstormUlti`},{name:`BeeSniper`,item:`bea`,hp:2500,speed:720,ultiMultiplier:130,weapon:`BeeSniperWeapon`,ulti:`BeeSniperUlti`},{name:`Mummy`,item:`emz`,hp:3600,speed:720,ultiMultiplier:86,weapon:`MummyWeapon`,ulti:`MummyUlti`},{name:`SpawnerDude`,item:`mr.p`,hp:3400,speed:720,ultiMultiplier:93,weapon:`SpawnerDudeWeapon`,ulti:`SpawnerDudeUlti`},{name:`Speedy`,item:`max`,hp:3300,speed:820,ultiMultiplier:92,weapon:`SpeedyWeapon`,ulti:`SpeedyUlti`},{name:`07220d24fa2e06c356cad4e7c6037d70b265010e`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`Driller`,item:`jacky`,hp:5e3,speed:770,ultiMultiplier:82,weapon:`DrillerWeapon`,ulti:`DrillerUlti`},{name:`Blower`,item:`gale`,hp:3800,speed:720,ultiMultiplier:80,weapon:`BlowerWeapon`,ulti:`BlowerUlti`},{name:`Controller`,item:`nani`,hp:2400,speed:720,ultiMultiplier:100,weapon:`ControllerWeapon`,ulti:`ControllerUlti`},{name:`Wally`,item:`sprout`,hp:3e3,speed:720,ultiMultiplier:88,weapon:`WallyWeapon`,ulti:`WallyUlti`},{name:`PowerLeveler`,item:`surge`,hp:3e3,speed:650,ultiMultiplier:120,weapon:`PowerLevelerWeapon`,ulti:`PowerLevelerUlti`},{name:`Percenter`,item:`colette`,hp:3400,speed:720,ultiMultiplier:100,weapon:`PercenterWeapon`,ulti:`PercenterUlti`},{name:`FireDude`,item:`amber`,hp:3200,speed:720,ultiMultiplier:82,weapon:`FireDudeWeapon`,ulti:`FireDudeUlti`},{name:`IceDude`,item:`lou`,hp:3200,speed:720,ultiMultiplier:120,weapon:`IceDudeWeapon`,ulti:`IceDudeUlti`},{name:`SnakeOil`,item:`byron`,hp:2400,speed:720,ultiMultiplier:175,weapon:`SnakeOilWeapon`,ulti:`SnakeOilUlti`},{name:`Enrager`,item:`edgar`,hp:3300,speed:820,ultiMultiplier:62,weapon:`EnragerWeapon`,ulti:`EnragerUlti`},{name:`Ruffs`,item:`ruffs`,hp:2800,speed:720,ultiMultiplier:100,weapon:`RuffsWeapon`,ulti:`RuffsUlti`},{name:`Roller`,item:`stu`,hp:3200,speed:720,ultiMultiplier:1e3,weapon:`RollerWeapon`,ulti:`RollerUlti`},{name:`ElectroSniper`,item:`belle`,hp:2600,speed:720,ultiMultiplier:84,weapon:`ElectroSniperWeapon`,ulti:`ElectroSniperUlti`},{name:`StickyBomb`,item:`squeak`,hp:3600,speed:720,ultiMultiplier:88,weapon:`StickyBombWeapon`,ulti:`StickyBombUlti`},{name:`CrossBomber`,item:`grom`,hp:2800,speed:720,ultiMultiplier:75,weapon:`CrossBomberWeapon`,ulti:`CrossBomberUlti`},{name:`RopeDude`,item:`buzz`,hp:4800,speed:770,ultiMultiplier:96,weapon:`RopeDudeWeapon`,ulti:`RopeDudeUlti`},{name:`AssaultShotgun`,item:`griff`,hp:3400,speed:720,ultiMultiplier:100,weapon:`AssaultShotgunWeapon`,ulti:`AssaultShotgunUlti`},{name:`Knight`,item:`ash`,hp:5400,speed:720,ultiMultiplier:84,weapon:`KnightWeapon`,ulti:`KnightUlti`},{name:`MechaDude`,item:`meg`,hp:2300,speed:770,ultiMultiplier:180,weapon:`MechaDudeWeapon`,ulti:`MechaDudeUlti`},{name:`Duplicator`,item:`lolla`,hp:3800,speed:720,ultiMultiplier:100,weapon:`DuplicatorWeapon`,ulti:`DuplicatorUlti`},{name:`KickerDude`,item:`fang`,hp:4300,speed:770,ultiMultiplier:75,weapon:`KickerDudeWeapon`,ulti:`KickerDudeUlti`},{name:`4f7b8a8fb970bd4cb356d59fd76bb5fb64e5797a`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`Flea`,item:`eve`,hp:2900,speed:720,ultiMultiplier:120,weapon:`FleaWeapon`,ulti:`FleaUlti`},{name:`JetpackGirl`,item:`janet`,hp:3200,speed:720,ultiMultiplier:70,weapon:`JetpackGirlWeapon`,ulti:`JetpackGirlUlti`},{name:`CannonGirl`,item:`bonnie`,hp:4800,speed:620,ultiMultiplier:110,weapon:`CannonGirlWeapon`,ulti:`CannonGirlUlti`},{name:`Silencer`,item:`otis`,hp:3200,speed:720,ultiMultiplier:67,weapon:`SilencerWeapon`,ulti:`SilencerUlti`},{name:`WeaponThrower`,item:`sam`,hp:5400,speed:770,ultiInitial:100,ultiMultiplier:100,weapon:`WeaponThrowerWeapon`,ulti:`WeaponThrowerUlti`},{name:`SoulCollector`,item:`gus`,hp:3200,speed:720,ultiMultiplier:90,weapon:`SoulCollectorWeapon`,ulti:`SoulCollectorUlti`},{name:`ShieldTank`,item:`buster`,hp:5e3,speed:770,ultiMultiplier:100,weapon:`ShieldTankWeapon`,ulti:`ShieldTankUlti`},{name:`Jester`,item:`chester`,hp:3500,speed:770,ultiMultiplier:100,weapon:`JesterWeapon`,ulti:`JesterUltiExploding`},{name:`DoorMan`,item:`gray`,hp:3300,speed:720,ultiMultiplier:100,weapon:`DoorManWeapon`,ulti:`DoorManUlti`},{name:`Beamer`,item:`mandy`,hp:2800,speed:720,ultiMultiplier:80,weapon:`BeamerWeapon`,ulti:`BeamerUlti`},{name:`Splitter`,item:`artie`,hp:3900,speed:720,ultiMultiplier:145,weapon:`SplitterWeapon`,ulti:`SplitterUlti`},{name:`Puppeteer`,item:`willow`,hp:2800,speed:720,ultiMultiplier:85,weapon:`PuppeteerWeapon`,ulti:`PuppeteerUlti`},{name:`Maisie`,item:`maisie`,hp:3600,speed:720,ultiMultiplier:70,weapon:`MaisieWeapon`,ulti:`MaisieUlti`},{name:`FishTank`,item:`fishtank`,hp:5600,speed:720,ultiMultiplier:50,weapon:`FishTankWeapon`,ulti:`FishTankUlti`},{name:`Duelist`,item:`cordelius`,hp:3200,speed:820,ultiMultiplier:90,weapon:`DuelistWeapon`,ulti:`DuelistUlti`},{name:`Reviver`,item:`doug`,hp:5e3,speed:770,ultiMultiplier:70,weapon:`ReviverWeapon`,ulti:`ReviverUlti`},{name:`Cooker`,item:`pearl`,hp:3900,speed:720,ultiMultiplier:100,weapon:`CookerWeapon`,ulti:`CookerUlti`},{name:`Conductor`,item:`chuck`,hp:4500,speed:770,ultiMultiplier:100,weapon:`ConductorWeapon`,ulti:`ConductorUltiSpawn`},{name:`Cocooner`,item:`charlie`,hp:3500,speed:720,ultiMultiplier:79,weapon:`CocoonerWeapon`,ulti:`CocoonerUlti`},{name:`Leaper`,item:`mico`,hp:3300,speed:820,ultiMultiplier:76,weapon:`LeaperWeapon`,ulti:`LeaperUlti`},{name:`Attacher`,item:`kit`,hp:3e3,speed:820,ultiMultiplier:100,weapon:`AttacherWeapon`,ulti:`AttacherUlti`},{name:`Twins`,item:`twins`,hp:2800,speed:770,ultiMultiplier:72,weapon:`TwinsWeaponThrower`,ulti:`TwinsUlti`},{name:`AxeJuggler`,item:`melody`,hp:3600,speed:720,ultiMultiplier:180,weapon:`AxeJugglerWeapon`,ulti:`AxeJugglerUlti`},{name:`InsectMan`,item:`angelo`,hp:3e3,speed:820,ultiMultiplier:70,weapon:`InsectManWeapon`,ulti:`InsectManUlti`},{name:`DragonRider`,item:`draco`,hp:5500,speed:720,ultiMultiplier:100,weapon:`DragonRiderWeapon`,ulti:`DragonRiderUlti`},{name:`Ambusher`,item:`lily`,hp:4100,speed:820,ultiMultiplier:100,weapon:`AmbusherWeapon`,ulti:`AmbusherUlti`},{name:`Painter`,item:`berry`,hp:2500,speed:720,ultiMultiplier:75,weapon:`PainterWeapon`,ulti:`PainterUlti`},{name:`Crab`,item:`clancy`,hp:3300,speed:720,ultiMultiplier:85,weapon:`CrabWeapon1`,ulti:`CrabUlti1`},{name:`Digger`,item:`digger`,hp:3400,speed:770,ultiMultiplier:80,weapon:`DiggerWeapon`,ulti:`DiggerUlti`},{name:`Samurai`,item:`samurai`,hp:3800,speed:820,ultiMultiplier:115,weapon:`SamuraiWeaponDash`,ulti:`SamuraiUlti`},{name:`Ghost`,item:`shade`,hp:3500,speed:820,ultiMultiplier:100,weapon:`GhostWeapon`,ulti:`GhostUlti`},{name:`Voodoo`,item:`juju`,hp:3e3,speed:720,ultiMultiplier:90,weapon:`VoodooWeaponEarth`,ulti:`VoodooUlti`},{name:`Lightyear`,item:`lightyear`,hp:3e3,speed:720,ultiMultiplier:69,weapon:`LightyearWeapon`,ulti:`LightyearUlti`},{name:`Meeple`,item:`meeple`,hp:3e3,speed:720,ultiMultiplier:65,weapon:`MeepleWeapon`,ulti:`MeepleUlti`},{name:`Skater`,item:`ollie`,hp:5600,speed:770,ultiMultiplier:100,weapon:`SkaterWeapon`,ulti:`SkaterUlti`},{name:`TutorialDummy`,hp:700,speed:0},{name:`TutorialDummy2`,hp:700,speed:0},{name:`MechanicTurret`,hp:3300,speed:0,ultiMultiplier:1},{name:`HealingStation`,hp:2800,speed:0},{name:`Safe`,hp:4e4,speed:0},{name:`ExplodingBarrel`,hp:12e3,speed:0},{name:`PoisonBarrel`,hp:2,speed:0},{name:`ShamanPet`,hp:4300,speed:610,ultiMultiplier:1},{name:`BoneThrowerPet`,hp:4e3,speed:870},{name:`LaserBall`,hp:1,speed:0},{name:`LootBox`,hp:4300,speed:0},{name:`TutorialDummy3`,hp:4e3,speed:0},{name:`ArtilleryDudeTurret`,hp:3400,speed:0,ultiMultiplier:1},{name:`CoopMeleeEnemy1`,hp:4800,speed:600},{name:`CoopMeleeEnemy2`,hp:6800,speed:600},{name:`CoopMeleeEnemy3`,hp:11e3,speed:600},{name:`CoopMeleeEnemy4`,hp:16200,speed:600},{name:`CoopFastMeleeEnemy1`,hp:3e3,speed:900},{name:`CoopFastMeleeEnemy2`,hp:5400,speed:900},{name:`CoopFastMeleeEnemy3`,hp:6900,speed:900},{name:`CoopFastMeleeEnemy4`,hp:10080,speed:900},{name:`CoopRangedEnemy1`,hp:2e3,speed:750},{name:`CoopRangedEnemy2`,hp:3600,speed:750},{name:`CoopRangedEnemy3`,hp:4600,speed:750},{name:`CoopRangedEnemy4`,hp:6700,speed:750},{name:`TntPet`,hp:2400,speed:770},{name:`BlackHolePet`,hp:3400,speed:870},{name:`CoopBoss1`,hp:45e3,speed:600,weapon:`BossRapidFire`,ulti:`BossCharge`},{name:`CoopBoss2`,hp:55e3,speed:600,weapon:`BossRapidFire2`,ulti:`BossCharge`},{name:`CoopBoss3`,hp:65e3,speed:600,weapon:`BossRapidFire3`,ulti:`BossCharge`},{name:`TutorialExplodingBarrel`,hp:300,speed:0},{name:`EventModifierBoss`,hp:22800,speed:600},{name:`RaidBoss`,hp:25e4,speed:550,weapon:`RaidBossRapidFire`,ulti:`RaidBossCharge`},{name:`RaidBossMeleeEnemy1`,hp:3600,speed:650},{name:`RaidBossMeleeEnemy2`,hp:5100,speed:650},{name:`RaidBossMeleeEnemy3`,hp:8250,speed:650},{name:`RaidBossMeleeEnemy4`,hp:12150,speed:650},{name:`RaidBossFastMeleeEnemy1`,hp:2250,speed:950},{name:`RaidBossFastMeleeEnemy2`,hp:4050,speed:950},{name:`RaidBossFastMeleeEnemy3`,hp:5175,speed:950},{name:`RaidBossFastMeleeEnemy4`,hp:7560,speed:950},{name:`RaidBossRangedEnemy1`,hp:1500,speed:800},{name:`RaidBossRangedEnemy2`,hp:2700,speed:800},{name:`RaidBossRangedEnemy3`,hp:3450,speed:800},{name:`RaidBossRangedEnemy4`,hp:5040,speed:800},{name:`RoboWarsBase`,hp:25e3,speed:0},{name:`RoboWarsBox`,hp:4e3,speed:0},{name:`RoboWarsRobo`,hp:32e3,speed:650},{name:`TrainingDummySmall`,hp:1500,speed:0},{name:`TrainingDummyMedium`,hp:4e3,speed:0},{name:`TrainingDummyBig`,hp:1e5,speed:0},{name:`TrainingDummyShooting`,hp:4e3,speed:0},{name:`Train0`,hp:1,speed:0},{name:`Train1`,hp:1,speed:0},{name:`Train2`,hp:1,speed:0},{name:`Train3`,hp:1,speed:0},{name:`Train4`,hp:1,speed:0},{name:`ClusterBombPet`,hp:1600,speed:1200,ultiMultiplier:1},{name:`BlackHolePet2`,hp:3e3,speed:870},{name:`49c039b18c82880638cd3ba472dc5db3e8cc6f8b`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`DamageBooster`,hp:2800,speed:0},{name:`4028aae4a6bbbdea17608222005fefc028ff7c45`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`BossRaceBoss`,hp:5e5,speed:500,weapon:`BossRaceBossRapidFire`,ulti:`BossRaceBossCharge`},{name:`SpawnerDudeTurret`,hp:2500,speed:0},{name:`SpawnerDudeTurret002`,hp:2500,speed:0},{name:`SpawnerDudeTurret003`,hp:2500,speed:0},{name:`SpawnerPet`,hp:1400,speed:1e3,ultiMultiplier:1},{name:`SpawnerPet002`,hp:1400,speed:1e3,ultiMultiplier:100},{name:`SpawnerPet003`,hp:1400,speed:1e3,ultiMultiplier:100},{name:`037424c2385e031824f496c787e2ab8f473b70f8`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`CaptureFlag`,hp:150,speed:0},{name:`Bee`,hp:1,speed:0},{name:`NinjaFake`,hp:3200,speed:820},{name:`BeeSniperSlowPot`,hp:1e3,speed:0},{name:`BowDudeTotem`,hp:1e3,speed:0},{name:`ControllerAddon`,hp:1,speed:0},{name:`RaidBoss_TownCrush`,hp:15e4,speed:550,weapon:`BossTownCrushAoE`,ulti:`BossTownCrushCharge`},{name:`RuffsCover`,hp:1500,speed:0},{name:`BlackHolePetGadget`,hp:540,speed:870},{name:`SpeedBooster`,hp:1e3,speed:0},{name:`SpawnerPetGadget`,hp:700,speed:800,ultiMultiplier:1},{name:`HoldingBall`,hp:100,speed:0},{name:`VolleyBall`,hp:1,speed:0},{name:`BasketBall`,hp:1,speed:0},{name:`CactusCover`,hp:1750,speed:0},{name:`NinjaInvisibleArea`,hp:1500,speed:0},{name:`StuDrums`,hp:1,speed:0},{name:`KnightPet`,hp:300,speed:1200,ultiMultiplier:1},{name:`MechaDudeBig`,hp:3500,speed:720,weapon:`MechaDudeBigWeapon`,ulti:`MechaDudeBigUlti`},{name:`DuplicatorPet`,hp:2e3,speed:720,weapon:`DuplicatorWeapon`,ulti:`DuplicatorUlti`},{name:`MechaDudeAddon`,hp:1,speed:0},{name:`f12191a373cbc743d1f7554b27999006a017d2eb`,item:`shelly`,hp:3700,speed:770,ultiMultiplier:134,weapon:`ShotgunGirlWeapon`,ulti:`ShotgunGirlUlti`},{name:`CrossBomberVisionTower`,hp:1500,speed:0},{name:`SafeVoxel`,hp:4e4,speed:0},{name:`FleaBigEgg`,hp:1900,speed:0},{name:`FleaOverchargedBigEgg`,hp:1900,speed:0},{name:`FleaPet`,hp:1700,speed:1e3,ultiMultiplier:1,weapon:`FleaPetWeapon`,ulti:`FleaPetUltiDummy`},{name:`FleaHealingPet`,hp:1700,speed:1e3,ultiMultiplier:1,weapon:`FleaPetWeapon`,ulti:`FleaPetUltiDummy`},{name:`Payload`,hp:1,speed:0},{name:`FleaExtraPet`,hp:500,speed:1e3,ultiMultiplier:1,weapon:`FleaPetWeapon`,ulti:`FleaPetUltiDummy`},{name:`CannonGirlSmall`,hp:3e3,speed:820,ultiMultiplier:0,weapon:`CannonGirlSmallWeapon`,ulti:`CannonGirlSmallUlti`},{name:`JetpackGirlDamageTower`,hp:1e3,speed:0},{name:`InvasionMeleeEnemy`,hp:16e3,speed:600},{name:`InvasionFastMeleeEnemy`,hp:8e3,speed:900},{name:`InvasionRangedEnemy`,hp:6e3,speed:770},{name:`InvasionBossEnemy`,hp:35e3,speed:1e3,weapon:`BossRapidFire`,ulti:`BossCharge`},{name:`MechaDudeReloadTower`,hp:1500,speed:0},{name:`SafeDeepsea`,hp:4e4,speed:0},{name:`Starfish`,hp:1,speed:0},{name:`ArtilleryDudeCover`,hp:1500,speed:0},{name:`BossBot`,hp:35e3,speed:1e3,weapon:`BossRapidFire`,ulti:`BossCharge`},{name:`MeleeBot`,hp:35e3,speed:1e3,weapon:`BossRapidFire`,ulti:`BossCharge`},{name:`RangedBot`,hp:6e3,speed:770},{name:`MeleeFastBot`,hp:8e3,speed:900},{name:`LastStandMinion`,hp:12e3,speed:580,ultiMultiplier:106,weapon:`ArcadeWeapon`,ulti:`ArcadeUlti`},{name:`SplitterLegs`,hp:3900,speed:580,ultiMultiplier:106,weapon:`SplitterLegsWeapon`,ulti:`SplitterUlti`},{name:`CocoonerCocoon`,hp:4200,speed:0},{name:`CocoonerPet`,hp:700,speed:1e3,weapon:`CocoonerPetWeapon`,ulti:`CocoonerPetUltiDummy`},{name:`PercenterPet`,hp:3400,speed:720,weapon:`PercenterWeapon`,ulti:`PercenterUlti`},{name:`MultiLaserBall`,hp:1,speed:0},{name:`TwinsPet`,hp:3e3,speed:770,weapon:`TwinsWeaponShotgun`,ulti:`TwinsUltiDummy`},{name:`ExtractionRangedEnemy`,hp:6e3,speed:770},{name:`ExtractionMeleeEnemy`,hp:1e4,speed:600},{name:`ExtractionFastMeleeEnemy`,hp:8e3,speed:900},{name:`TrophyCritter`,hp:4e3,speed:1200},{name:`ExplodingTank`,hp:6e3,speed:0},{name:`Godzilla`,hp:19e3,speed:600,ultiMultiplier:100,weapon:`GodzillaWeapon1`,ulti:`GodzillaUlti`},{name:`PaintBall`,hp:1,speed:1},{name:`TankArchetypeCover`,hp:1,speed:0},{name:`DiggerDrill`,hp:3400,speed:900,ultiInitial:100,weapon:`DiggerDrillWeapon`,ulti:`DiggerDrillUlti`},{name:`VolleyBallZombie`,hp:1,speed:0},{name:`HighlightEnvironment`,hp:1,speed:0},{name:`DemonicPet`,hp:4e3,speed:920},{name:`DamageBoosterOvercharge`,hp:4600,speed:0,ultiMultiplier:1},{name:`VoodooPet`,hp:3600,speed:610,ultiMultiplier:1},{name:`AngelicPet`,hp:4e3,speed:870},{name:`AngelicPetBig`,hp:5e3,speed:870},{name:`DemonicPetSiege`,hp:8e3,speed:900},{name:`AngelicPetSiege`,hp:8e3,speed:900},{name:`AirDisc`,hp:1,speed:130},{name:`LightyearSword`,hp:4200,speed:820,ultiMultiplier:75,weapon:`LightyearSwordWeapon`,ulti:`LightyearSwordUlti`},{name:`LightyearFlight`,hp:3600,speed:820,ultiMultiplier:90,weapon:`LightyearFlightWeapon`,ulti:`LightyearFlightUlti`},{name:`PayloadSingle`,hp:1,speed:0},{name:`MTower`,hp:55e3,speed:0},{name:`MBase`,hp:4e4,speed:0},{name:`Melee`,hp:6e3,speed:500},{name:`Range`,hp:2e3,speed:500},{name:`Mbig`,hp:2e4,speed:0,ultiMultiplier:1},{name:`Msmall`,hp:9e3,speed:0,ultiMultiplier:1},{name:`N_001_HNY_LootBox`,hp:0xbc614e,speed:0}],skills:[{name:`ShotgunGirlWeapon`,cooldown:250},{name:`ShotgunGirlUlti`,cooldown:250},{name:`GunslingerWeapon`,cooldown:50},{name:`GunslingerUlti`,cooldown:50},{name:`BullDudeWeapon`,cooldown:250},{name:`BullDudeUlti`,cooldown:50},{name:`RocketGirlWeapon`,cooldown:250},{name:`RocketGirlUlti`,cooldown:250},{name:`TrickshotDudeWeapon`,cooldown:50},{name:`TrickshotDudeUlti`,cooldown:50},{name:`CactusWeapon`,cooldown:250},{name:`CactusUlti`,cooldown:250},{name:`BarkeepWeapon`,cooldown:250},{name:`BarkeepUlti`,cooldown:250},{name:`MechanicWeapon`,cooldown:250},{name:`MechanicUlti`,cooldown:50},{name:`ShamanWeapon`,cooldown:250},{name:`ShamanUlti`,cooldown:50},{name:`TntDudeWeapon`,cooldown:250},{name:`TntDudeUlti`,cooldown:250},{name:`LuchadorWeapon`,cooldown:50},{name:`LuchadorUlti`,cooldown:50},{name:`UndertakerWeapon`,cooldown:0},{name:`UndertakerUlti`,cooldown:0},{name:`CrowWeapon`,cooldown:250},{name:`CrowUlti`,cooldown:50},{name:`DeadMariachiWeapon`,cooldown:250},{name:`DeadMariachiUlti`,cooldown:250},{name:`BowDudeWeapon`,cooldown:50},{name:`BowDudeUlti`,cooldown:50},{name:`SniperWeapon`,cooldown:500},{name:`SniperUlti`,cooldown:50},{name:`MinigunDudeWeapon`,cooldown:50},{name:`MinigunDudeUlti`,cooldown:50},{name:`BlackHoleWeapon`,cooldown:250},{name:`BlackHoleUlti`,cooldown:250},{name:`BarrelBotWeapon`,cooldown:50},{name:`BarrelBotUlti`,cooldown:50},{name:`ArtilleryDudeWeapon`,cooldown:250},{name:`ArtilleryDudeUlti`,cooldown:50},{name:`Warp`,cooldown:250},{name:`SupplyCrate`,cooldown:250},{name:`Bow`,cooldown:250},{name:`DummySkillForLaserBall`,cooldown:250},{name:`DummyUltiSkillForLaserBall`,cooldown:250},{name:`DummySkillForLaserBallBurning`,cooldown:250},{name:`DummyUltiSkillForLaserBallBurning`,cooldown:250},{name:`BossRapidFire`,cooldown:50},{name:`BossCharge`,cooldown:50},{name:`MeleeEnemyCharge`,cooldown:50},{name:`HammerDudeWeapon`,cooldown:50},{name:`HammerDudeUlti`,cooldown:50},{name:`HookWeapon`,cooldown:250},{name:`HookUlti`,cooldown:250},{name:`ClusterBombDudeWeapon`,cooldown:250},{name:`ClusterBombDudeUlti`,cooldown:50},{name:`BoneThrowerWeapon`,cooldown:250},{name:`BoneThrowerUlti`,cooldown:250},{name:`NinjaWeapon`,cooldown:50},{name:`NinjaUlti`,cooldown:50},{name:`RosaWeapon`,cooldown:50},{name:`RosaUlti`,cooldown:50},{name:`SandstormUlti`,cooldown:250},{name:`WhirlwindWeapon`,cooldown:500},{name:`WhirlwindUlti`,cooldown:50},{name:`BaseballWeapon`,cooldown:50},{name:`BaseballUlti`,cooldown:50},{name:`ArcadeWeapon`,cooldown:50},{name:`ArcadeUlti`,cooldown:50},{name:`SandstormWeapon`,cooldown:250},{name:`BeeSniperWeapon`,cooldown:50},{name:`BeeSniperUlti`,cooldown:50},{name:`MummyWeapon`,cooldown:250},{name:`MummyUlti`,cooldown:50},{name:`SpawnerDudeUlti`,cooldown:50},{name:`SpawnerDudeWeapon`,cooldown:250},{name:`SpeedyWeapon`,cooldown:50},{name:`SpeedyUlti`,cooldown:50},{name:`0e9d34ed18eca9b03d3f31595b82f20876a5316d`,cooldown:250},{name:`77db00da316a2f4fe624c33fa1fbaeb6a63966a2`,cooldown:250},{name:`DummySkillForCTF`,cooldown:250},{name:`DummyUltiSkillForCTF`,cooldown:250},{name:`DrillerWeapon`,cooldown:250},{name:`DrillerUlti`,cooldown:250},{name:`BlowerWeapon`,cooldown:250},{name:`BlowerUlti`,cooldown:250},{name:`ControllerWeapon`,cooldown:500},{name:`ControllerUlti`,cooldown:50},{name:`WallyWeapon`,cooldown:250},{name:`WallyUlti`,cooldown:250},{name:`PowerLevelerWeapon`,cooldown:250},{name:`PowerLevelerUlti`,cooldown:50},{name:`BossTownCrushCharge`,cooldown:50},{name:`BossTownCrushAoE`,cooldown:250},{name:`RaidBossRapidFire`,cooldown:50},{name:`RaidBossRapidFire2`,cooldown:50},{name:`RaidBossRapidFire3`,cooldown:50},{name:`RaidBossRapidFire4`,cooldown:50},{name:`RaidBossCharge`,cooldown:50},{name:`RaidBossCharge2`,cooldown:50},{name:`RaidBossCharge3`,cooldown:50},{name:`RaidBossCharge4`,cooldown:50},{name:`BossRapidFire2`,cooldown:50},{name:`BossRapidFire3`,cooldown:50},{name:`BossRaceBossRapidFire`,cooldown:50},{name:`BossRaceBossCharge`,cooldown:50},{name:`BossRaceBossChainLightning`,cooldown:50},{name:`BossRaceBossRockets`,cooldown:50},{name:`PercenterWeapon`,cooldown:250},{name:`PercenterUlti`,cooldown:50},{name:`FireDudeWeapon`,cooldown:50},{name:`FireDudeUlti`,cooldown:250},{name:`IceDudeWeapon`,cooldown:250},{name:`IceDudeUlti`,cooldown:250},{name:`SnakeOilWeapon`,cooldown:500},{name:`SnakeOilUlti`,cooldown:250},{name:`EnragerWeapon`,cooldown:50},{name:`EnragerUlti`,cooldown:50},{name:`RuffsWeapon`,cooldown:250},{name:`RuffsUlti`,cooldown:200},{name:`RollerWeapon`,cooldown:100},{name:`RollerUlti`,cooldown:0},{name:`ElectroSniperWeapon`,cooldown:500},{name:`ElectroSniperUlti`,cooldown:500},{name:`StickyBombWeapon`,cooldown:250},{name:`StickyBombUlti`,cooldown:250},{name:`CrossBomberWeapon`,cooldown:75},{name:`CrossBomberUlti`,cooldown:250},{name:`RopeDudeWeapon`,cooldown:50},{name:`RopeDudeUlti`,cooldown:250},{name:`AssaultShotgunWeapon`,cooldown:50},{name:`AssaultShotgunUlti`,cooldown:500},{name:`DummySkillForBasketBrawl`,cooldown:250},{name:`DummyUltiSkillForBasketBrawl`,cooldown:250},{name:`KnightWeapon`,cooldown:250},{name:`KnightUlti`,cooldown:50},{name:`MechaDudeWeapon`,cooldown:50},{name:`MechaDudeUlti`,cooldown:50},{name:`MechaDudeBigWeapon`,cooldown:50},{name:`MechaDudeBigUlti`,cooldown:50},{name:`DuplicatorWeapon`,cooldown:50},{name:`DuplicatorUlti`,cooldown:50},{name:`KickerDudeWeapon`,cooldown:250},{name:`KickerDudeUlti`,cooldown:250},{name:`af7471448dff60d0beceb4d09bcc464cf07eaa2f`,cooldown:250},{name:`f833e7088ef3f64bdf1d3db5f2b6713bf93859f0`,cooldown:250},{name:`FleaPetWeapon`,cooldown:500},{name:`FleaPetUltiDummy`},{name:`FleaWeapon`,cooldown:500},{name:`FleaUlti`,cooldown:251},{name:`JetpackGirlWeapon`,cooldown:200},{name:`JetpackGirlUlti`,cooldown:50},{name:`CannonGirlWeapon`,cooldown:50},{name:`CannonGirlUlti`,cooldown:50},{name:`CannonGirlSmallWeapon`,cooldown:50},{name:`CannonGirlSmallUlti`,cooldown:600},{name:`SilencerWeapon`,cooldown:250},{name:`SilencerUlti`,cooldown:50},{name:`WeaponThrowerWeapon`,cooldown:100},{name:`WeaponThrowerWeapon2`,cooldown:100},{name:`WeaponThrowerUlti`,cooldown:50},{name:`WeaponThrowerUlti2`,cooldown:50},{name:`SoulCollectorWeapon`,cooldown:500},{name:`SoulCollectorUlti`,cooldown:500},{name:`ShieldTankWeapon`,cooldown:350},{name:`ShieldTankUlti`,cooldown:250},{name:`JesterWeapon`,cooldown:250},{name:`JesterUltiExploding`,cooldown:250},{name:`JesterUltiStunning`,cooldown:250},{name:`JesterUltiPoisoning`,cooldown:250},{name:`JesterUltiDamageArea`,cooldown:250},{name:`JesterUltiHeal`,cooldown:250},{name:`DoorManWeapon`,cooldown:500},{name:`DoorManUlti`,cooldown:50},{name:`BeamerWeapon`,cooldown:500},{name:`BeamerUlti`,cooldown:150},{name:`SplitterWeapon`,cooldown:500},{name:`SplitterUlti`,cooldown:50},{name:`SplitterLegsWeapon`,cooldown:500},{name:`PuppeteerWeapon`,cooldown:250},{name:`PuppeteerUlti`,cooldown:500},{name:`MaisieWeapon`,cooldown:250},{name:`MaisieUlti`,cooldown:250},{name:`FishTankWeapon`,cooldown:250},{name:`FishTankUlti`,cooldown:250},{name:`DuelistWeapon`,cooldown:100},{name:`DuelistUlti`,cooldown:250},{name:`ReviverWeapon`,cooldown:250},{name:`ReviverUlti`,cooldown:500},{name:`CookerWeapon`,cooldown:50},{name:`CookerUlti`,cooldown:250},{name:`ConductorWeapon`,cooldown:350},{name:`ConductorUltiSpawn`,cooldown:50},{name:`ConductorUltiCharge`,cooldown:50},{name:`CocoonerWeapon`,cooldown:500},{name:`CocoonerUlti`,cooldown:251},{name:`CocoonerPetWeapon`,cooldown:750},{name:`CocoonerPetUltiDummy`},{name:`LeaperWeapon`,cooldown:750},{name:`LeaperUlti`,cooldown:1e3},{name:`AttacherWeapon`,cooldown:100},{name:`AttacherUlti`,cooldown:50},{name:`AttacherWeaponAlternate`,cooldown:250},{name:`AttacherUltiAlternate`,cooldown:50},{name:`TwinsWeaponThrower`,cooldown:250},{name:`TwinsWeaponShotgun`,cooldown:250},{name:`TwinsUlti`,cooldown:50},{name:`TwinsUltiDummy`},{name:`AxeJugglerWeapon`,cooldown:250},{name:`AxeJugglerUlti`},{name:`InsectManWeapon`,cooldown:500},{name:`InsectManUlti`},{name:`InsectManWeaponPoison`,cooldown:500},{name:`InsectManChargeGadget`,cooldown:50},{name:`DragonRiderWeapon`,cooldown:250},{name:`DragonRiderDragonWeapon`,cooldown:60},{name:`DragonRiderUlti`,cooldown:600},{name:`AmbusherWeapon`,cooldown:50},{name:`AmbusherUlti`,cooldown:250},{name:`AmbusherUlti2`,cooldown:250},{name:`GodzillaWeapon1`,cooldown:50},{name:`GodzillaWeapon2`,cooldown:50},{name:`GodzillaUlti`,cooldown:50},{name:`PainterWeapon`,cooldown:250},{name:`PainterUlti`},{name:`CrabWeapon1`,cooldown:200},{name:`CrabWeapon2`,cooldown:200},{name:`CrabWeapon3`,cooldown:200},{name:`CrabUlti1`,cooldown:250},{name:`CrabUlti2`,cooldown:250},{name:`CrabUlti3`,cooldown:250},{name:`DiggerWeapon`,cooldown:250},{name:`DiggerUlti`,cooldown:50},{name:`DiggerDrillWeapon`,cooldown:50},{name:`DiggerDrillUlti`,cooldown:300},{name:`SamuraiWeaponDash`,cooldown:200},{name:`SamuraiWeaponSlash`,cooldown:150},{name:`SamuraiUlti`,cooldown:50},{name:`GhostWeapon`,cooldown:150},{name:`GhostUlti`,cooldown:50},{name:`VoodooWeaponEarth`,cooldown:250},{name:`VoodooWeaponForest`,cooldown:250},{name:`VoodooWeaponWater`,cooldown:250},{name:`VoodooUlti`,cooldown:50},{name:`VoodooWeaponAll`,cooldown:250},{name:`InstagibWeapon`,cooldown:500},{name:`LightyearWeapon`,cooldown:250},{name:`LightyearUlti`,cooldown:50},{name:`LightyearSwordWeapon`,cooldown:150},{name:`LightyearSwordUlti`,cooldown:50},{name:`LightyearFlightWeapon`,cooldown:50},{name:`LightyearFlightUlti`,cooldown:50},{name:`MeepleWeapon`,cooldown:500},{name:`MeepleWallWeapon`,cooldown:250},{name:`MeepleUlti`,cooldown:50},{name:`SkaterWeapon`,cooldown:350},{name:`SkaterUlti`,cooldown:50},{name:`HeistBombExplosion`,cooldown:0,damage:1e3},{name:`LootBoxWeapon`,cooldown:0,damage:0}]};d.version,d.source;let f=d.characters,p=d.skills;new Map(f.map((e,t)=>[e.name,t])),new Map(f.map(e=>[e.item??e.name,e]));function m(e){return`'${e.replace(/\\/g,`\\\\`).replace(/'/g,`\\'`).replace(/\n/g,`\\n`)}'`}function h(){return`{
  characters = {
    ${f.map((e,t)=>{let n=[`name = ${m(e.name)}`,`item = ${m(e.item??e.name)}`,`hp = ${e.hp??4e3}`,`speed = ${e.speed??800}`,`index = ${t}`];return e.weapon&&n.push(`weapon = ${m(e.weapon)}`),e.ulti&&n.push(`ulti = ${m(e.ulti)}`),e.ultiInitial!==void 0&&n.push(`ultiInitial = ${e.ultiInitial}`),e.ultiMultiplier!==void 0&&n.push(`ultiMultiplier = ${e.ultiMultiplier}`),`{ ${n.join(`, `)} }`}).join(`,
    `)}
  },
  characterIndex = { ${f.map((e,t)=>`[${m(e.name)}] = ${t}`).join(`, `)} },
  skills = {
    ${p.map((e,t)=>{let n=[`name = ${m(e.name)}`,`index = ${t}`];return e.cooldown!==void 0&&n.push(`cooldown = ${e.cooldown}`),e.damage!==void 0&&n.push(`damage = ${e.damage}`),e.bullets!==void 0&&n.push(`bullets = ${e.bullets}`),e.attackSpeed!==void 0&&n.push(`attackSpeed = ${e.attackSpeed}`),e.ultiCooldown!==void 0&&n.push(`ultiCooldown = ${e.ultiCooldown}`),`{ ${n.join(`, `)} }`}).join(`,
    `)}
  },
  skillIndex = { ${p.map((e,t)=>`[${m(e.name)}] = ${t}`).join(`, `)} },
}`}let g=[{id:`GEM_GRAB`,label:`Безопасность (Gem Grab)`},{id:`BRAWL_STAR`,label:`Звёздная война (Brawl Star)`},{id:`HEIST`,label:`Ограбление (Heist)`},{id:`SIEGE`,label:`Осада (Siege)`},{id:`HOTZONE`,label:`Горячая зона (Hot Zone)`},{id:`KNOCKOUT`,label:`Нокаут (Knockout)`}];function _(e){let t=Math.max(0,g.findIndex(t=>t.id===e.gameMode)),n=e.players.map(e=>`{ character = ${m(e.character)}, bot = ${e.bot?`true`:`false`} }`).join(`, `);return`{ gameMode = ${t}, locationName = ${m(e.locationName)}, players = { ${n} } }`}function v(e){return[`__CATALOG__ = ${h()}`,`
__nu = {}

__nu.state = {
  tick = 0,
  playersCount = 0,
  gameMode = 0,
  battleEnded = false,
  battleWinner = nil,
  introFinished = false,
  hasPoisonDisabled = false,
  hasIntroSkip = true,
  logs = {},
  events = {},
  eventWindowTick = 0,
  eventWindowCount = 0,
  droppedEvents = 0,
  queuedEvents = 0,
  nextObjectId = 1,
  lastCpuMs = 0,
  peakCpuMs = 0,
  memoryKb = 0,
  memoryLimitKb = 16384,
}

__nu.objects = {}
__nu.clients = {}
__nu.dataCache = {}
__nu.catalog = __CATALOG__

function __nu.logLine(level, text)
  local logs = __nu.state.logs
  logs[#logs + 1] = { level = level, text = tostring(text) }
  if #logs > 400 then
    table.remove(logs, 1)
  end
end

function __nu.nextObjectId()
  local id = __nu.state.nextObjectId
  __nu.state.nextObjectId = id + 1
  return id
end

function __nu.randomInt(from, to)
  local low = math.floor(tonumber(from) or 0)
  local high = math.floor(tonumber(to) or 0)
  if high <= low then
    return low
  end
  return low + math.random(0, high - low - 1)
end

function __nu.characterRecord(index)
  for _, record in pairs(__nu.objects) do
    if record.kind == "character" and record.index == index then
      return record
    end
  end
  return nil
end

function __nu.objectCount()
  local count = 0
  for _ in pairs(__nu.objects) do
    count = count + 1
  end
  return count
end

function __nu.snapshot()
  local state = __nu.state
  local characters = {}
  for _, record in pairs(__nu.objects) do
    if record.kind == "character" then
      characters[#characters + 1] = {
        id = record.id,
        index = record.index,
        team = record.team,
        name = record.data and record.data:getName() or "?",
        hp = record.hitPoints,
        maxHp = record.maxHitPoints,
        alive = record.alive,
        ultiCharge = record.ultiCharge,
        maxUltiCharge = record.maxUltiCharge,
        gamePoints = record.gamePoints,
        x = record.x,
        y = record.y,
        isBot = record.isBot,
      }
    end
  end
  table.sort(characters, function(a, b) return a.index < b.index end)

  local clients = {}
  for index = 0, state.playersCount - 1 do
    local client = __nu.clients[index]
    if client then
      clients[#clients + 1] = {
        index = client.index,
        team = client.team,
        objectId = client.objectId,
        gamePoints = client.gamePoints,
        ultiCharge = client.ultiCharge,
        maxUltiCharge = client.maxUltiCharge,
        isAlive = client.isAlive,
        isBot = client.isBot,
      }
    end
  end

  local logs = {}
  for _, entry in ipairs(state.logs) do
    logs[#logs + 1] = { level = entry.level, text = entry.text }
  end

  local events = {}
  for _, entry in ipairs(state.events) do
    events[#events + 1] = { action = entry.action, tick = entry.tick, data = entry.data }
  end

  return {
    tick = state.tick,
    playersCount = state.playersCount,
    gameMode = state.gameMode,
    battleEnded = state.battleEnded,
    battleWinner = state.battleWinner,
    introFinished = state.introFinished,
    characters = characters,
    clients = clients,
    logs = logs,
    events = events,
    eventCount = state.eventWindowCount,
    queuedEvents = state.queuedEvents,
    droppedEvents = state.droppedEvents,
    lastCpuMs = state.lastCpuMs,
    peakCpuMs = state.peakCpuMs,
    memoryKb = state.memoryKb,
    memoryLimitKb = state.memoryLimitKb,
    objects = __nu.objectCount(),
  }
end
`,`
local function jsonQuote(value)
  local out = value:gsub('[%c"\\\\]', function(char)
    if char == '"' then
      return '\\"'
    end
    if char == '\\\\' then
      return '\\\\'
    end
    if char == '\\n' then
      return '\\\\n'
    end
    if char == '\\r' then
      return '\\\\r'
    end
    if char == '\\t' then
      return '\\\\t'
    end
    if char == '\\b' then
      return '\\\\b'
    end
    if char == '\\f' then
      return '\\\\f'
    end
    return string.format('\\\\x%02x', string.byte(char))
  end)
  return '"' .. out .. '"'
end

local function jsonEncode(value)
  if value == nil then
    return 'null'
  end
  local kind = type(value)
  if kind == 'boolean' then
    return tostring(value)
  end
  if kind == 'number' then
    if value ~= value or value == math.huge or value == -math.huge then
      return 'null'
    end
    if math.floor(value) == value and math.abs(value) < 1e15 then
      return string.format('%d', value)
    end
    return string.format('%.14g', value)
  end
  if kind == 'string' then
    return jsonQuote(value)
  end
  if kind ~= 'table' then
    return 'null'
  end

  local count = 0
  local maxIndex = 0
  local isArray = true
  for key in pairs(value) do
    if type(key) == 'number' and key >= 1 and math.floor(key) == key then
      count = count + 1
      if key > maxIndex then
        maxIndex = key
      end
    else
      isArray = false
      break
    end
  end

  if isArray and count > 0 and count == maxIndex then
    local parts = {}
    for index = 1, count do
      parts[index] = jsonEncode(value[index])
    end
    return '[' .. table.concat(parts, ',') .. ']'
  end

  local keys = {}
  for key in pairs(value) do
    if type(key) == 'string' then
      keys[#keys + 1] = key
    end
  end
  table.sort(keys)
  local parts = {}
  for _, key in ipairs(keys) do
    parts[#parts + 1] = jsonQuote(key) .. ':' .. jsonEncode(value[key])
  end
  return '{' .. table.concat(parts, ',') .. '}'
end

local function jsonDecode(text)
  if type(text) ~= 'string' then
    error('json.decode ждёт строку', 2)
  end
  local position = 1
  local length = #text

  local function skipSpace()
    while position <= length do
      local char = text:sub(position, position)
      if char == ' ' or char == '\\t' or char == '\\n' or char == '\\r' then
        position = position + 1
      else
        break
      end
    end
  end

  local parseValue

  local function parseString()
    position = position + 1
    local pieces = {}
    while position <= length do
      local char = text:sub(position, position)
      if char == '"' then
        position = position + 1
        break
      end
      if char == '\\\\' then
        local symbol = text:sub(position + 1, position + 1)
        if symbol == 'n' then
          pieces[#pieces + 1] = '\\n'
        elseif symbol == 't' then
          pieces[#pieces + 1] = '\\t'
        elseif symbol == 'r' then
          pieces[#pieces + 1] = '\\r'
        elseif symbol == 'b' then
          pieces[#pieces + 1] = '\\b'
        elseif symbol == 'f' then
          pieces[#pieces + 1] = '\\f'
        elseif symbol == 'u' then
          local hex = text:sub(position + 2, position + 5)
          local code = tonumber(hex, 16)
          if code then
            pieces[#pieces + 1] = utf8.char(code)
          end
          position = position + 4
        else
          pieces[#pieces + 1] = symbol
        end
        position = position + 2
      else
        pieces[#pieces + 1] = char
        position = position + 1
      end
    end
    return table.concat(pieces)
  end

  local function parseNumber()
    local start = position
    while position <= length do
      local char = text:sub(position, position)
      if char:match('[%d%+%-%eE]') then
        position = position + 1
      else
        break
      end
    end
    return tonumber(text:sub(start, position - 1)) or 0
  end

  local function parseArray()
    position = position + 1
    local result = {}
    skipSpace()
    if text:sub(position, position) == ']' then
      position = position + 1
      return result
    end
    while true do
      result[#result + 1] = parseValue()
      skipSpace()
      local char = text:sub(position, position)
      position = position + 1
      if char == ']' then
        break
      end
      if char ~= ',' then
        error('json.decode: неожиданный символ в позиции ' .. position, 0)
      end
      skipSpace()
    end
    return result
  end

  local function parseObject()
    position = position + 1
    local result = {}
    skipSpace()
    if text:sub(position, position) == '}' then
      position = position + 1
      return result
    end
    while true do
      skipSpace()
      local key = parseString()
      skipSpace()
      if text:sub(position, position) ~= ':' then
        error('json.decode: ожидалось двоеточие в позиции ' .. position, 0)
      end
      position = position + 1
      result[key] = parseValue()
      skipSpace()
      local char = text:sub(position, position)
      position = position + 1
      if char == '}' then
        break
      end
      if char ~= ',' then
        error('json.decode: неожиданный символ в позиции ' .. position, 0)
      end
    end
    return result
  end

  parseValue = function()
    skipSpace()
    local char = text:sub(position, position)
    if char == '' then
      error('json.decode: неожиданный конец входа', 0)
    end
    if char == '{' then
      return parseObject()
    end
    if char == '[' then
      return parseArray()
    end
    if char == '"' then
      return parseString()
    end
    if text:sub(position, position + 3) == 'true' then
      position = position + 4
      return true
    end
    if text:sub(position, position + 4) == 'false' then
      position = position + 5
      return false
    end
    if text:sub(position, position + 3) == 'null' then
      position = position + 4
      return nil
    end
    return parseNumber()
  end

  local result = parseValue()
  skipSpace()
  return result
end

json = {
  encode = jsonEncode,
  decode = jsonDecode,
}
`,`
__nu.TYPE = {
  PROJECTILE = 6,
  LOCATION = 15,
  CHARACTER = 16,
  AREA_EFFECT = 17,
  ITEM = 18,
  SKILL = 20,
  CARD = 23,
  TILE = 27,
  SKIN = 29,
  ACCESSORY = 50,
  EMOTE = 52,
  SPRAY = 68,
  TRAIT = 108,
  STATUS_EFFECT = 117,
}

function __nu.makeData(typeId, name, index)
  if index == nil then
    if typeId == __nu.TYPE.CHARACTER then
      index = __nu.catalog.characterIndex[name] or 0
    elseif typeId == __nu.TYPE.SKILL then
      index = __nu.catalog.skillIndex[name] or 0
    else
      index = 0
    end
  end
  local key = tostring(typeId) .. '|' .. tostring(name)
  local existing = __nu.dataCache[key]
  if existing then
    return existing
  end
  local record = {
    __dataType = typeId,
    __dataName = name,
    __dataIndex = index,
  }
  function record:getIndex()
    return self.__dataIndex
  end
  function record:getType()
    return self.__dataType
  end
  function record:getGlobalId()
    return self.__dataType * 1000000 + self.__dataIndex
  end
  function record:getName()
    return self.__dataName
  end
  function record:isSameAs(other)
    if other == nil then
      return false
    end
    if other == self then
      return true
    end
    if type(other) == 'table' and other.__dataName then
      return other.__dataName == self.__dataName
    end
    return false
  end
  setmetatable(record, {
    __tostring = function(self)
      return tostring(self.__dataName)
    end,
  })
  __nu.dataCache[key] = record
  return record
end

function __nu.makeList()
  local items = {}
  local list = {}
  function list:get(index)
    return items[(tonumber(index) or 0) + 1]
  end
  function list:add(element)
    items[#items + 1] = element
    return true
  end
  function list:size()
    return #items
  end
  function list:indexOf(element)
    for position, value in ipairs(items) do
      if value == element then
        return position - 1
      end
    end
    return -1
  end
  setmetatable(list, {
    __call = function(self, state, control)
      local position = (control or 0) + 1
      if position > #items then
        return nil
      end
      return position, items[position]
    end,
  })
  list.__items = items
  return list
end

function __nu.makeProxy(record, methods, readonlyFields)
  local proxy = {}
  record.__record = record
  record.proxy = proxy
  setmetatable(proxy, {
    __index = function(self, key)
      local method = methods[key]
      if method ~= nil then
        return method
      end
      return record[key]
    end,
    __newindex = function(self, key, value)
      if methods[key] ~= nil then
        error('нельзя присвоить значение методу ' .. tostring(key), 2)
      end
      if readonlyFields[key] then
        return
      end
      record[key] = value
    end,
    __tostring = function(self)
      if type(record.__label) == 'function' then
        return record.__label()
      end
      if record.__label then
        return record.__label
      end
      return 'object'
    end,
  })
  return proxy
end

function __nu.makeTraits(record)
  local traits = {}
  function traits:add(data)
    if data == nil then
      return
    end
    for _, item in ipairs(traits.items) do
      if item == data then
        return
      end
    end
    traits.items[#traits.items + 1] = data
  end
  function traits:remove(data)
    for position, item in ipairs(traits.items) do
      if item == data then
        table.remove(traits.items, position)
        return true
      end
    end
    return false
  end
  function traits:getComponent(traitType)
    for _, item in ipairs(traits.items) do
      if item:getType() == traitType then
        return item
      end
    end
    return nil
  end
  traits.items = {}
  return traits
end

function __nu.makeSkill(record)
  local methods = {}
  function methods:setUpgradeLevel(level)
    record.upgradeLevel = tonumber(level) or 0
  end
  function methods:getMaxCharge()
    return record.maxCharge
  end
  function methods:charge(percent)
    record.chargeValue = record.chargeValue + (tonumber(percent) or 0)
    if record.chargeValue < 0 then
      record.chargeValue = 0
    end
    if record.chargeValue > record.maxCharge then
      record.chargeValue = record.maxCharge
    end
  end
  function methods:isWeaponSkill()
    return record.isWeapon == true
  end
  function methods:isUltiSkill()
    return record.isUlti == true
  end
  return __nu.makeProxy(record, methods, { data = true, activeTicksLeft = true, chargeValue = true })
end

function __nu.makeStatusEffect(record)
  local methods = {}
  function methods:cancel()
    record.active = false
    record.ticksLeft = 0
  end
  function methods:addTicks(ticks)
    record.ticksLeft = record.ticksLeft + (tonumber(ticks) or 0)
    record.ticksTotal = record.ticksTotal + (tonumber(ticks) or 0)
    record.active = true
  end
  function methods:isActive()
    return record.active == true and record.ticksLeft > 0
  end
  return __nu.makeProxy(record, methods, { data = true, sourceIndex = true, sourceTeam = true, ticksLeft = true })
end

function __nu.makeStatusEffectList(record)
  local methods = {}
  function methods:getEffect(data)
    if data == nil then
      return nil
    end
    for _, effect in ipairs(record.effects) do
      if effect.data == data or effect.data:isSameAs(data) then
        return effect
      end
    end
    return nil
  end
  function methods:getEffectSpec(data, sourceIndex)
    if data == nil then
      return nil
    end
    for _, effect in ipairs(record.effects) do
      if effect.sourceIndex == sourceIndex and (effect.data == data or effect.data:isSameAs(data)) then
        return effect
      end
    end
    return nil
  end
  record.effects = {}
  return __nu.makeProxy(record, methods, {})
end

function __nu.addStatusEffect(record, data, srcIndex, srcTeam, origin, attacker)
  if data == nil then
    return nil
  end
  local effectRecord = {
    data = data,
    damageBase = 0,
    healingBase = 0,
    sourceIndex = srcIndex or -1,
    sourceTeam = srcTeam or -1,
    ticksTotal = 100,
    ticksLeft = 100,
    active = true,
    origin = origin,
    attacker = attacker,
  }
  local effect = __nu.makeStatusEffect(effectRecord)
  record.statusEffects.effects[#record.statusEffects.effects + 1] = effect
  return effect
end
`,`
local CHARACTER_READONLY = {
  id = true,
  data = true,
  x = true,
  y = true,
  z = true,
  index = true,
  team = true,
  dimension = true,
  traits = true,
  angleLegs = true,
  angleHead = true,
  hitPoints = true,
  maxHitPoints = true,
  type = true,
  isBot = true,
  linkedCharacter = true,
  lastDamageSourceIndex = true,
  statusEffects = true,
  takingDamageListeners = true,
  dealingDamageListeners = true,
  deathListeners = true,
  skillUseListeners = true,
  startOverchargeListeners = true,
}

local CLIENT_READONLY = {
  index = true,
  team = true,
  objectId = true,
  x = true,
  y = true,
  isAlive = true,
  isBot = true,
  ultiUsesLeft = true,
  isRespawning = true,
  emoteUsedIndex = true,
  emoteUsedTick = true,
  isOverchargeActive = true,
  accessory = true,
  maxUltiCharge = true,
}

function __nu.createCharacterRecord(data, index, team, isBot)
  local definition = nil
  if data ~= nil then
    definition = __nu.catalog.characters[(data:getIndex() or 0) + 1]
  end
  local hitPoints = (definition and definition.hp) or 4000
  local record = {
    kind = 'character',
    id = __nu.nextObjectId(),
    index = index or -1,
    team = team or -1,
    data = data,
    hitPoints = hitPoints,
    maxHitPoints = hitPoints,
    x = 400 + (index or 0) * 180,
    y = 420,
    z = 0,
    dimension = 0,
    angleLegs = 90,
    angleHead = 90,
    gamePoints = 0,
    powerPoints = 0,
    heroUpgradeLevel = 0,
    lastDamageSourceIndex = -1,
    consShieldValue = 0,
    hasRespawnShield = false,
    isBot = isBot == true,
    alive = true,
    speed = (definition and definition.speed) or 800,
    ultiCharge = 0,
    maxUltiCharge = 10000,
    overchargeCharge = 0,
    maxOverchargeCharge = 0,
    ultiUsesLeft = 0,
    isRespawning = false,
    emoteUsedIndex = -1,
    emoteUsedTick = -1,
    isOverchargeActive = false,
    persistentSpeedBuff = 0,
    persistentReloadBuff = 0,
    linkedCharacter = nil,
    damageBuff = 0,
    skin = nil,
    moving = false,
    movementTarget = nil,
    customSpeed = nil,
    regenBlocked = false,
    invisibleTicks = 0,
    invisibleDistance = 0,
    shieldTicks = 0,
    shieldValue = 0,
    stunTicks = 0,
    __label = function()
      return data and data:getName() or 'character'
    end,
  }

  record.statusEffects = __nu.makeStatusEffectList({})
  record.traits = __nu.makeTraits(record)
  record.takingDamageListeners = __nu.makeList()
  record.dealingDamageListeners = __nu.makeList()
  record.deathListeners = __nu.makeList()
  record.skillUseListeners = __nu.makeList()
  record.startOverchargeListeners = __nu.makeList()

  if definition ~= nil then
    if definition.weapon ~= nil then
      record.weaponSkill = __nu.makeSkill({
        data = __nu.makeData(__nu.TYPE.SKILL, definition.weapon),
        activeTicksLeft = 0,
        chargeValue = 0,
        maxCharge = 3000,
        isWeapon = true,
      })
    end
    if definition.ulti ~= nil then
      record.ultiSkill = __nu.makeSkill({
        data = __nu.makeData(__nu.TYPE.SKILL, definition.ulti),
        activeTicksLeft = 0,
        chargeValue = 0,
        maxCharge = 1000,
        isUlti = true,
      })
    end
  end

  local methods = {}

  function methods:isAlive()
    return record.alive
  end

  function methods:getType()
    return 0
  end

  function methods:getSkinData()
    return record.skin
  end

  function methods:isOverchargeActive()
    return record.isOverchargeActive
  end

  function methods:setIndex(index, team)
    record.index = index
    record.team = team
  end

  function methods:setPosition(x, y, z)
    record.x = tonumber(x) or record.x
    record.y = tonumber(y) or record.y
    record.z = tonumber(z) or record.z
  end

  function methods:stopMovement()
    record.moving = false
    record.movementTarget = nil
  end

  function methods:moveTo(x, y, hasCustomSpeed, customSpeed, isNw, useTeleports)
    record.movementTarget = {
      x = tonumber(x) or record.x,
      y = tonumber(y) or record.y,
    }
    record.customSpeed = hasCustomSpeed and customSpeed or nil
    record.moving = true
  end

  function methods:isInMovement()
    return record.moving
  end

  function methods:isPlayerControlRemoved()
    return record.controlRemoved == true
  end

  function methods:getWalkSpeed(x, y)
    if record.customSpeed ~= nil then
      return record.customSpeed
    end
    return record.speed
  end

  function methods:getSummaryDamageBuff()
    return record.damageBuff
  end

  function methods:getWeaponSkill()
    return record.weaponSkill
  end

  function methods:getUltiSkill()
    return record.ultiSkill
  end

  function methods:getSkill(data)
    if data == nil then
      return nil
    end
    if record.weaponSkill ~= nil and record.weaponSkill.data == data then
      return record.weaponSkill
    end
    if record.ultiSkill ~= nil and record.ultiSkill.data == data then
      return record.ultiSkill
    end
    return nil
  end

  function methods:useSkill(data, x, y, isAutoAim)
    local skill = methods:getSkill(data)
    if skill == nil then
      return false
    end
    for _, listener in ipairs(record.skillUseListeners.__items) do
      listener.__callback(skill)
    end
    return true
  end

  function methods:changeCharacter(characterData)
    if characterData == nil then
      return nil
    end
    record.data = characterData
    local definition = __nu.catalog.characters[(characterData:getIndex() or 0) + 1]
    if definition ~= nil then
      record.maxHitPoints = definition.hp or record.maxHitPoints
      record.hitPoints = record.maxHitPoints
      record.speed = definition.speed or record.speed
    end
    return record.proxy
  end

  function methods:overrideSkin(skinData)
    record.skin = skinData
  end

  function methods:increaseMaxHitPoints(value, powerUps)
    record.maxHitPoints = record.maxHitPoints + (tonumber(value) or 0)
    if powerUps then
      record.powerPoints = record.powerPoints + 1
    end
  end

  function methods:teleport(x, y, srcAreaEffect, destAreaEffect, damage, ultiCharge)
    methods:setPosition(x, y, record.z)
  end

  function methods:spawnCirclingAreaEffect(damageBonus, data, origin, applyOwnerBuffs, followOwner)
    return __nu.createAreaEffect(data, damageBonus or 0, record.proxy, origin)
  end

  function methods:getPet(movingOnly, standingOnly)
    return nil
  end

  function methods:blockHealthRegen()
    record.regenBlocked = true
  end

  function methods:addStatusEffect(data, srcIndex, srcTeam, origin, attacker)
    return __nu.addStatusEffect(record, data, srcIndex or record.index, srcTeam or record.team, origin, attacker)
  end

  function methods:addStatusEffectSelf(data, origin)
    return __nu.addStatusEffect(record, data, record.index, record.team, origin, record.proxy)
  end

  function methods:setInvisibility(ticks, distanceToSee)
    record.invisibleTicks = tonumber(ticks) or 0
    record.invisibleDistance = tonumber(distanceToSee) or 0
  end

  function methods:setConsumableShield(value, ticks)
    record.consShieldValue = tonumber(value) or 0
    record.shieldTicks = tonumber(ticks) or 0
  end

  function methods:gainShield(ticks, value)
    record.shieldValue = tonumber(value) or 0
    record.shieldTicks = tonumber(ticks) or 0
  end

  function methods:push(pushX, pushY, strength, canFly, a7, a8, a9, skipCCImmunity, a11, a12, a13, useFixedDistance, stunTicks, speedModifier, sourceIndex)
    local factor = (tonumber(strength) or 0) / 100
    record.x = record.x + (tonumber(pushX) or 0) * factor
    record.y = record.y + (tonumber(pushY) or 0) * factor
    if tonumber(stunTicks) ~= nil and stunTicks > 0 then
      record.stunTicks = stunTicks
    end
  end

  function methods:takeDamage(srcIndex, damage, ulti, attacker, projectile, hasIndication, hasHighlight, srcX, srcY, someData, forceProtected, origin, forceAll, makeVisible, disallowSpawns, extraValue)
    if not record.alive then
      return false
    end
    local amount = tonumber(damage) or 0
    record.hitPoints = record.hitPoints - amount
    record.lastDamageSourceIndex = srcIndex or -1
    local source = attacker
    if source == nil and srcIndex ~= nil then
      local sourceRecord = __nu.characterRecord(srcIndex)
      source = sourceRecord and sourceRecord.proxy or nil
    end
    for _, listener in ipairs(record.takingDamageListeners.__items) do
      listener.__callback(source, projectile, amount, someData, origin)
    end
    if source ~= nil and source.__record ~= nil then
      for _, listener in ipairs(source.__record.dealingDamageListeners.__items) do
        listener.__callback(record.proxy, projectile, amount, someData, origin)
      end
    end
    if record.hitPoints <= 0 then
      record.hitPoints = 0
      record.alive = false
      for _, listener in ipairs(record.deathListeners.__items) do
        listener.__callback(origin)
      end
    end
    return true
  end

  function methods:takeHeal(srcIndex, damage, hasIndication, someData, origin)
    if not record.alive then
      return false
    end
    local amount = tonumber(damage) or 0
    record.hitPoints = math.min(record.maxHitPoints, record.hitPoints + amount)
    return true
  end

  return __nu.makeProxy(record, methods, CHARACTER_READONLY)
end

function __nu.createClientRecord(index, team, objectId, isBot)
  local record = {
    index = index,
    team = team,
    objectId = objectId,
    x = 0,
    y = 0,
    gamePoints = 0,
    isAlive = true,
    isBot = isBot == true,
    ultiCharge = 0,
    maxUltiCharge = 10000,
    overchargeCharge = 0,
    maxOverchargeCharge = 0,
    ultiUsesLeft = 0,
    isRespawning = false,
    emoteUsedIndex = -1,
    emoteUsedTick = -1,
    isOverchargeActive = false,
    accessory = nil,
    skin = nil,
    __label = 'client',
  }
  local methods = {}
  function methods:getSkinData()
    return record.skin
  end
  function methods:getAttackTeam()
    return record.team
  end
  return __nu.makeProxy(record, methods, CLIENT_READONLY)
end

function __nu.createAreaEffect(data, damage, ownerCharacter, origin)
  local record = {
    kind = 'areaEffect',
    id = __nu.nextObjectId(),
    data = data,
    damage = damage or 0,
    ultiEnergy = 0,
    origin = origin or 0,
    ownerCharacter = ownerCharacter,
    x = ownerCharacter and ownerCharacter.x or 0,
    y = ownerCharacter and ownerCharacter.y or 0,
    z = 0,
    index = ownerCharacter and ownerCharacter.index or -1,
    team = ownerCharacter and ownerCharacter.team or -1,
    dimension = 0,
    radius = 220,
    alive = true,
    __label = 'areaEffect',
  }
  local methods = {}
  function methods:setSource(index, team, owner, attackOrigin)
    record.index = index
    record.team = team
    record.ownerCharacter = owner
    record.origin = attackOrigin or record.origin
  end
  function methods:isObjectInside(object)
    if object == nil then
      return false
    end
    local dx = (object.x or 0) - record.x
    local dy = (object.y or 0) - record.y
    return math.sqrt(dx * dx + dy * dy) <= record.radius
  end
  function methods:destroy()
    record.alive = false
    __nu.objects[record.id] = nil
  end
  function methods:trigger()
    record.triggered = true
  end
  function methods:isAlive()
    return record.alive
  end
  function methods:getType()
    return 2
  end
  function methods:getSkinData()
    return nil
  end
  function methods:isOverchargeActive()
    return false
  end
  function methods:setPosition(x, y, z)
    record.x = tonumber(x) or record.x
    record.y = tonumber(y) or record.y
    record.z = tonumber(z) or record.z
  end
  function methods:setIndex(index, team)
    record.index = index
    record.team = team
  end
  return __nu.makeProxy(record, methods, { id = true, data = true, x = true, y = true, z = true, index = true, team = true, dimension = true, ownerCharacter = true, origin = true })
end

function __nu.createProjectile(data, ownerCharacter, origin)
  local record = {
    kind = 'projectile',
    id = __nu.nextObjectId(),
    data = data,
    damage = 0,
    ultiEnergy = 0,
    angle = 0,
    origin = origin or 0,
    finishState = 0,
    shotCharacter = nil,
    x = ownerCharacter and ownerCharacter.x or 0,
    y = ownerCharacter and ownerCharacter.y or 0,
    z = 0,
    index = ownerCharacter and ownerCharacter.index or -1,
    team = ownerCharacter and ownerCharacter.team or -1,
    dimension = 0,
    alive = true,
    __label = 'projectile',
  }
  record.statusEffects = __nu.makeStatusEffectList({})
  local methods = {}
  function methods:setFinishState(finishState)
    record.finishState = tonumber(finishState) or 0
  end
  function methods:isAlive()
    return record.alive
  end
  function methods:getType()
    return 1
  end
  function methods:getSkinData()
    return nil
  end
  function methods:isOverchargeActive()
    return false
  end
  function methods:setPosition(x, y, z)
    record.x = tonumber(x) or record.x
    record.y = tonumber(y) or record.y
    record.z = tonumber(z) or record.z
  end
  function methods:setIndex(index, team)
    record.index = index
    record.team = team
  end
  return __nu.makeProxy(record, methods, { id = true, data = true, x = true, y = true, z = true, index = true, team = true, dimension = true, finishState = true, shotCharacter = true, origin = true, statusEffects = true })
end

function __nu.createItem(data, ownerCharacter, origin)
  local record = {
    kind = 'item',
    id = __nu.nextObjectId(),
    data = data,
    isTriggered = false,
    triggeredCharacter = nil,
    ownerCharacter = ownerCharacter,
    origin = origin or 0,
    sprayDataIndex = 0,
    x = ownerCharacter and ownerCharacter.x or 0,
    y = ownerCharacter and ownerCharacter.y or 0,
    z = 0,
    index = ownerCharacter and ownerCharacter.index or -1,
    team = ownerCharacter and ownerCharacter.team or -1,
    dimension = 0,
    alive = true,
    __label = 'item',
  }
  local methods = {}
  function methods:setSource(index, team, owner, attackOrigin)
    record.index = index
    record.team = team
    record.ownerCharacter = owner
    record.origin = attackOrigin or record.origin
  end
  function methods:destroy()
    record.alive = false
    __nu.objects[record.id] = nil
  end
  function methods:isAlive()
    return record.alive
  end
  function methods:getType()
    return 3
  end
  function methods:getSkinData()
    return nil
  end
  function methods:isOverchargeActive()
    return false
  end
  function methods:setPosition(x, y, z)
    record.x = tonumber(x) or record.x
    record.y = tonumber(y) or record.y
    record.z = tonumber(z) or record.z
  end
  function methods:setIndex(index, team)
    record.index = index
    record.team = team
  end
  return __nu.makeProxy(record, methods, { id = true, data = true, x = true, y = true, z = true, index = true, team = true, dimension = true, isTriggered = true, triggeredCharacter = true, ownerCharacter = true, origin = true })
end

function __nu.createTileProxy(tile)
  local methods = {}
  function methods:isDynamic()
    return tile.dynamic == true
  end
  function methods:restoreOriginal()
    tile.data = tile.dataOriginal
    tile.dynamic = false
  end
  return __nu.makeProxy(tile, methods, { data = true, dataOriginal = true, x = true, y = true })
end

function __nu.createTileMap()
  local tiles = {}
  local map = {
    tileSizeX = 32,
    tileSizeY = 24,
    absSizeX = 1024,
    absSizeY = 768,
    __tiles = tiles,
  }
  local methods = {}
  function methods:destructTile(x, y, isBasicWeapon)
    local key = tostring(x) .. ',' .. tostring(y)
    local tile = tiles[key]
    if tile ~= nil then
      tile.data = nil
      tile.destroyed = true
    end
  end
  function methods:setDynamicTile(data, x, y, ownerCharacter)
    local key = tostring(x) .. ',' .. tostring(y)
    local tile = tiles[key]
    if tile == nil then
      tile = { data = data, dataOriginal = nil, x = x, y = y, dynamic = true }
      tiles[key] = tile
      tile.proxy = __nu.createTileProxy(tile)
    else
      tile.data = data
      tile.dynamic = true
    end
  end
  function methods:getTile(x, y)
    if x < 0 or y < 0 or x >= map.absSizeX or y >= map.absSizeY then
      return nil
    end
    local key = tostring(x) .. ',' .. tostring(y)
    local tile = tiles[key]
    if tile == nil then
      tile = { data = __nu.makeData(__nu.TYPE.TILE, 'Wall'), dataOriginal = nil, x = x, y = y, dynamic = false }
      tiles[key] = tile
      tile.proxy = __nu.createTileProxy(tile)
    end
    return tile.proxy
  end
  return __nu.makeProxy(map, methods, { tileSizeX = true, tileSizeY = true, absSizeX = true, absSizeY = true })
end

function __nu.createGameObject(data)
  local typeId = data and data:getType() or 0
  if typeId == __nu.TYPE.CHARACTER then
    local record = __nu.createCharacterRecord(data, -1, -1, false)
    __nu.objects[record.id] = record
    return record.proxy
  end
  if typeId == __nu.TYPE.AREA_EFFECT then
    local effect = __nu.createAreaEffect(data, 0, nil, 0)
    __nu.objects[effect.id] = effect.__record
    return effect
  end
  if typeId == __nu.TYPE.PROJECTILE then
    local projectile = __nu.createProjectile(data, nil, 0)
    __nu.objects[projectile.id] = projectile.__record
    return projectile
  end
  if typeId == __nu.TYPE.ITEM then
    local item = __nu.createItem(data, nil, 0)
    __nu.objects[item.id] = item.__record
    return item
  end
  local record = {
    kind = 'object',
    id = __nu.nextObjectId(),
    data = data,
    x = 0,
    y = 0,
    z = 0,
    index = -1,
    team = -1,
    dimension = 0,
    alive = true,
    __label = 'object',
  }
  local methods = {}
  function methods:setPosition(x, y, z)
    record.x = tonumber(x) or record.x
    record.y = tonumber(y) or record.y
    record.z = tonumber(z) or record.z
  end
  function methods:isAlive()
    return record.alive
  end
  function methods:getType()
    return 0
  end
  function methods:getSkinData()
    return nil
  end
  function methods:isOverchargeActive()
    return false
  end
  function methods:setIndex(index, team)
    record.index = index
    record.team = team
  end
  return __nu.makeProxy(record, methods, { id = true, data = true, x = true, y = true, z = true, index = true, team = true, dimension = true })
end

function __nu.buildObjectManager()
  local methods = {}
  function methods:getObject(id)
    local record = __nu.objects[tonumber(id) or 0]
    if record == nil then
      return nil
    end
    return record.proxy
  end
  function methods:addObject(object)
    local record = object and object.__record
    if record == nil then
      return
    end
    __nu.objects[record.id] = record
  end
  function methods:getCharacters()
    local result = {}
    for _, record in pairs(__nu.objects) do
      if record.kind == 'character' then
        result[#result + 1] = record.proxy
      end
    end
    table.sort(result, function(a, b) return a.index < b.index end)
    local position = 0
    return function()
      position = position + 1
      local item = result[position]
      if item == nil then
        return nil
      end
      return position, item
    end
  end
  function methods:getAreaEffects()
    local result = {}
    for _, record in pairs(__nu.objects) do
      if record.kind == 'areaEffect' then
        result[#result + 1] = record.proxy
      end
    end
    local position = 0
    return function()
      position = position + 1
      local item = result[position]
      if item == nil then
        return nil
      end
      return position, item
    end
  end
  function methods:getItems()
    local result = {}
    for _, record in pairs(__nu.objects) do
      if record.kind == 'item' then
        result[#result + 1] = record.proxy
      end
    end
    local position = 0
    return function()
      position = position + 1
      local item = result[position]
      if item == nil then
        return nil
      end
      return position, item
    end
  end
  function methods:getProjectiles()
    local result = {}
    for _, record in pairs(__nu.objects) do
      if record.kind == 'projectile' then
        result[#result + 1] = record.proxy
      end
    end
    local position = 0
    return function()
      position = position + 1
      local item = result[position]
      if item == nil then
        return nil
      end
      return position, item
    end
  end
  return __nu.makeProxy({}, methods, {})
end

function __nu.setupScenario(scenario)
  local state = __nu.state
  state.playersCount = #scenario.players
  state.gameMode = scenario.gameMode or 0
  __nu.locationData = __nu.makeData(__nu.TYPE.LOCATION, scenario.locationName or 'Default', 0)
  for position, entry in ipairs(scenario.players) do
    local index = position - 1
    local team = math.floor(index / 2) + 1
    local data = __nu.makeData(__nu.TYPE.CHARACTER, entry.character)
    local record = __nu.createCharacterRecord(data, index, team, entry.bot == true)
    __nu.objects[record.id] = record
    local client = __nu.createClientRecord(index, team, record.id, entry.bot == true)
    __nu.clients[index] = client
  end
end

function __nu.advanceTick()
  local state = __nu.state
  state.tick = state.tick + 1
  for _, record in pairs(__nu.objects) do
    if record.kind == 'character' then
      if record.moving and record.movementTarget ~= nil then
        local dx = record.movementTarget.x - record.x
        local dy = record.movementTarget.y - record.y
        local distance = math.sqrt(dx * dx + dy * dy)
        local step = record.speed / 20
        if distance <= step then
          record.x = record.movementTarget.x
          record.y = record.movementTarget.y
          record.moving = false
          record.movementTarget = nil
        else
          record.x = record.x + dx / distance * step
          record.y = record.y + dy / distance * step
        end
      end
      if record.stunTicks > 0 then
        record.stunTicks = record.stunTicks - 1
      end
      if record.invisibleTicks > 0 then
        record.invisibleTicks = record.invisibleTicks - 1
      end
      if record.shieldTicks > 0 then
        record.shieldTicks = record.shieldTicks - 1
      end
      local effects = record.statusEffects.effects
      for position = #effects, 1, -1 do
        local effect = effects[position]
        effect.ticksLeft = effect.ticksLeft - 1
        if effect.ticksLeft <= 0 then
          table.remove(effects, position)
        end
      end
    end
  end
  for index = 0, state.playersCount - 1 do
    local client = __nu.clients[index]
    local record = __nu.characterRecord(index)
    if client ~= nil and record ~= nil then
      client.isAlive = record.alive
      client.x = record.x
      client.y = record.y
      client.maxUltiCharge = record.maxUltiCharge
      record.ultiCharge = client.ultiCharge
      record.gamePoints = client.gamePoints
    end
  end
  state.introFinished = state.tick > 0
  if state.tick % 20 == 0 then
    state.eventWindowTick = state.tick
    state.eventWindowCount = 0
    state.queuedEvents = 0
  end
end
`,`
local function makeEnum(enumName, values)
  local result = {}
  for key, number in pairs(values) do
    local constant = { __enumName = enumName, __enumKey = key, __enumValue = number }
    setmetatable(constant, {
      __tostring = function(self)
        return self.__enumName .. '.' .. self.__enumKey
      end,
    })
    result[key] = constant
  end
  setmetatable(result, {
    __newindex = function()
      return nil
    end,
  })
  return result
end

AttackOrigin = makeEnum('AttackOrigin', {
  UNKNOWN = 0,
  WEAPON = 1,
  ULTI = 2,
  STAR_POWER = 3,
  ACCESSORY = 4,
  INCOMING_DAMAGE = 5,
  OVERCHARGE_ABILITY = 6,
  MODIFIER = 7,
  EXTERNAL = 8,
  UNUSED_9 = 9,
  OVERCHARGE = 10,
  GAME_MODE = 11,
  NEW_ROUND = 12,
  PASSIVE_HEALING = 13,
  UNUSED_14 = 14,
  UNUSED_15 = 15,
  UNUSED_16 = 16,
  UNUSED_17 = 17,
  UNUSED_18 = 18,
  MUTATION = 19,
  PASSIVE_CHARGING = 20,
  BONUS_SKILL = 21,
  COMPONENT = 22,
  UNUSED_23 = 23,
  REDIRECT_SHIELD = 24,
})

CharacterType = makeEnum('CharacterType', { HERO = 0 })
TraitType = makeEnum('TraitType', {})

GameMode = makeEnum('GameMode', {
  GEM_GRAB = 0,
  BRAWL_STAR = 1,
  HEIST = 2,
  SIEGE = 3,
  HOTZONE = 4,
  KNOCKOUT = 5,
})

local GAME_MODE_BY_VALUE = {}
for key, constant in pairs(GameMode) do
  GAME_MODE_BY_VALUE[constant.__enumValue] = constant
end

Data = setmetatable({
  TYPE_PROJECTILE = 6,
  TYPE_LOCATION = 15,
  TYPE_CHARACTER = 16,
  TYPE_AREA_EFFECT = 17,
  TYPE_ITEM = 18,
  TYPE_SKILL = 20,
  TYPE_CARD = 23,
  TYPE_TILE = 27,
  TYPE_SKIN = 29,
  TYPE_ACCESSORY = 50,
  TYPE_EMOTE = 52,
  TYPE_SPRAY = 68,
  TYPE_TRAIT = 108,
  TYPE_STATUS_EFFECT = 117,
}, {
  __newindex = function()
    return nil
  end,
})

local STATIC_CLASSES = {
  'Server', 'GameObjectManager', 'ClientInfo', 'LogicGameObject', 'Traits', 'LogicCharacter',
  'Skill', 'StatusEffectList', 'StatusEffect', 'LogicProjectile', 'LogicAreaEffect', 'LogicItem',
  'Accessory', 'TileMap', 'Tile', 'GameObjectData', 'ProjectileData', 'CharacterData', 'ItemData',
  'AreaEffectData', 'TileData', 'SkillData', 'LocationData', 'SkinData', 'StatusEffectData',
  'AccessoryData', 'TraitData', 'List', 'ArrayList',
}

for _, className in ipairs(STATIC_CLASSES) do
  if _G[className] == nil then
    _G[className] = setmetatable({}, {
      __newindex = function()
        return nil
      end,
    })
  end
end

__nu.map = __nu.createTileMap()
__nu.objectManager = __nu.buildObjectManager()
__nu.inputListeners = __nu.makeList()

local serverMethods = {}

function serverMethods:getClientInfo(index)
  local client = __nu.clients[tonumber(index) or -1]
  if client == nil then
    return nil
  end
  return client
end

function serverMethods:isIntroFinished()
  return __nu.state.introFinished
end

function serverMethods:getRandomInt(from, to)
  return __nu.randomInt(from, to)
end

function serverMethods:debugFinishBattle(team)
  __nu.state.battleEnded = true
  __nu.state.battleWinner = tonumber(team) or -1
end

server = setmetatable({}, {
  __index = function(self, key)
    if key == 'tick' then
      return __nu.state.tick
    end
    if key == 'playersCount' then
      return __nu.state.playersCount
    end
    if key == 'gameMode' then
      return GAME_MODE_BY_VALUE[__nu.state.gameMode] or GameMode.GEM_GRAB
    end
    if key == 'isBattleEnded' then
      return __nu.state.battleEnded
    end
    if key == 'locationData' then
      return __nu.locationData
    end
    if key == 'objectManager' then
      return __nu.objectManager
    end
    if key == 'map' then
      return __nu.map
    end
    if key == 'customInputListeners' then
      return __nu.inputListeners
    end
    if key == 'hasPoisonDisabled' then
      return __nu.state.hasPoisonDisabled
    end
    if key == 'hasIntroSkip' then
      return __nu.state.hasIntroSkip
    end
    local method = serverMethods[key]
    if method ~= nil then
      return method
    end
    return nil
  end,
  __newindex = function(self, key, value)
    if key == 'hasPoisonDisabled' then
      __nu.state.hasPoisonDisabled = value
    end
    if key == 'hasIntroSkip' then
      __nu.state.hasIntroSkip = value
    end
  end,
  __tostring = function()
    return 'server'
  end,
})

function lookup(subtype, name)
  return __nu.makeData(tonumber(subtype) or 0, name)
end

function createObject(data)
  return __nu.createGameObject(data)
end

local CALLBACK_CLASSES = {
  DamageEventListener = true,
  SkillEventListener = true,
  SourceListener = true,
  SourceEventListener = true,
  BasicListener = true,
  BasicEventListener = true,
  InputListener = true,
  InputEventListener = true,
}

function createCallback(class, callback)
  if type(callback) ~= 'function' then
    error('createCallback ждёт функцию', 2)
  end
  if CALLBACK_CLASSES[class] ~= true then
    error('неизвестный класс обработчика ' .. tostring(class), 2)
  end
  local listener = { __callback = callback, __class = class }
  setmetatable(listener, {
    __tostring = function()
      return 'callback(' .. tostring(class) .. ')'
    end,
  })
  return listener
end

function log(...)
  local parts = {}
  for index = 1, select('#', ...) do
    parts[#parts + 1] = tostring((select(index, ...)))
  end
  __nu.logLine('log', table.concat(parts, ' '))
end

print = log

function event(action, data)
  if type(action) ~= 'string' then
    error('event ждёт строковое действие', 2)
  end
  local allowed = {
    updateUIItem = true,
    removeUIItem = true,
    scheduleTasks = true,
  }
  if allowed[action] ~= true then
    __nu.logLine('warn', 'неизвестное действие события: ' .. action)
    return
  end
  local state = __nu.state
  if state.eventWindowCount >= 20 then
    state.queuedEvents = state.queuedEvents + 1
    if state.queuedEvents > 30 then
      state.droppedEvents = state.droppedEvents + 1
      __nu.logLine('warn', 'очередь событий переполнена, событие отброшено')
    else
      __nu.logLine('warn', 'больше 20 событий в секунду, событие поставлено в очередь')
    end
    return
  end
  state.eventWindowCount = state.eventWindowCount + 1
  state.events[#state.events + 1] = { action = action, data = data or {}, tick = state.tick }
  if #state.events > 200 then
    table.remove(state.events, 1)
  end
end

function __nu.fireInput(index, spec0, spec1)
  for _, listener in ipairs(__nu.inputListeners.__items) do
    listener.__callback(index, spec0, spec1)
  end
end

function __nu.runTick()
  __nu.advanceTick()
  if type(tick) == 'function' then
    tick()
  end
end

function __nu.hasTickFunction()
  return type(tick) == 'function'
end
`,`__nu.setupScenario(${_(e)})`].join(`
`)}function ee(e,t){let n=e[t],r=t+1;for(;r<e.length;){let t=e[r];if(t===`\\`)r+=2;else{if(t===n)return r+1;r+=1}}return e.length}function y(e,t){let n=t+1;for(;n<e.length;){let t=e[n];if(t===`\\`)n+=2;else{if(t==="`")return n+1;n+=1}}return e.length}function b(e){let t=``,n=0;for(;n<e.length;){let r=e[n];if(r===`"`||r===`'`){let r=ee(e,n);t+=e.slice(n,r),n=r}else if(r==="`"){let r=y(e,n),i=e.slice(n+1,r-1);t+=te(i),n=r}else t+=r,n+=1}return t}function te(e){let t=[],n=``,r=0;for(;r<e.length;){let i=e[r];if(i===`\\`)n+=e.slice(r,r+2),r+=2;else if(i===`{`){let i=1,a=r+1;for(;a<e.length&&i>0;)e[a]===`{`?i+=1:e[a]===`}`&&--i,i>0&&(a+=1);let o=e.slice(r+1,a);t.push({literal:n,expression:o}),n=``,r=a+1}else n+=i,r+=1}t.push({literal:n,expression:``});let i=[];for(let e of t)e.expression?i.push(`tostring(${e.expression.trim()})`):e.literal&&i.push(JSON.stringify(e.literal));return i.length>0?i.join(` .. `):`""`}function ne(e){return e.replace(/^[ \t]*(?:export\s+)?type\s+[A-Za-z_][A-Za-z0-9_]*\s*=[^\n]*$/gm,``)}function x(e){return e.replace(/^([ \t]*)const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=/gm,`$1local $2 =`)}function S(e){return e.replace(/([A-Za-z_][A-Za-z0-9_.[]"']*)\s*(\+=|-=|\*=|\/=|%=)\s*(?=[^=])/g,(e,t,n)=>`${t} = ${t} ${n[0]}`)}function C(e){if(!/(^|[^\w.])continue([^\w]|$)/.test(e))return e;let t=e.split(`
`),n=[],r=[],i=0;for(let e of t){let t=e.trim(),a=/^(for|while)\b/.test(t)||/^repeat\b/.test(t),o=/^(end|until)\b/.test(t);if(a)r.push(n.length),n.push(e);else if(/(^|[^\w.])continue([^\w]|$)/.test(e)){i+=1;let t=`__continue_${i}`;n.push(e.replace(/(^|[^\w.])continue([^\w]|$)/,`$1goto ${t}$2`))}else if(o&&r.length>0){n.push(e);let t=r.pop()??0,i=n[t];if(i&&/^repeat\b/.test(i.trim()))continue;let a=n.slice(t).map(e=>e.match(/goto (__continue_\d+)/)).find(Boolean);a&&n.push(`::${a[1]}::`)}else n.push(e)}return n.join(`
`)}function re(e){let t=``,n=0;for(;n<e.length;){let r=e[n];if(r===`"`||r===`'`){let r=ee(e,n);t+=e.slice(n,r),n=r}else if(r==="`"){let r=y(e,n);t+=e.slice(n,r),n=r}else if(r===`/`&&e[n+1]===`/`)for(;n<e.length&&e[n]!==`
`;)n+=1;else t+=r,n+=1}return t}function w(e){let t=[],n=e;return n.includes("`")&&(n=b(n),t.push(`строки с интерполяцией {выражение} переведены в конкатенацию`)),/\bconst\s+[A-Za-z_]/.test(n)&&(n=x(n),t.push(`объявления const переведены в local`)),/\+=|-=|\*=|\/=|%=/.test(n)&&(n=S(n),t.push(`составные присваивания переведены в обычные`)),/(^|[^\w.])continue([^\w]|$)/.test(n)&&(n=C(n),t.push(`continue переведён в goto с меткой`)),/^[ \t]*(?:export\s+)?type\s+/m.test(n)&&(n=ne(n),t.push(`объявления типов удалены`)),/(^|[^:"'`])\/\//.test(n)&&(n=re(n),t.push(`комментарии // переведены в --`)),{code:n,notes:t}}let T=self,E=null,D=!1,O=null,k=!1,A=0;function j(e){T.postMessage(e)}function ie(e){return Array.isArray(e)?e:[]}function ae(e){let t=e??{};return{tick:t.tick??0,playersCount:t.playersCount??0,gameMode:t.gameMode??0,battleEnded:t.battleEnded??!1,battleWinner:t.battleWinner??null,introFinished:t.introFinished??!1,characters:ie(t.characters),clients:ie(t.clients),logs:ie(t.logs),events:ie(t.events),eventCount:t.eventCount??0,queuedEvents:t.queuedEvents??0,droppedEvents:t.droppedEvents??0,lastCpuMs:t.lastCpuMs??0,peakCpuMs:t.peakCpuMs??A,memoryKb:t.memoryKb??0,memoryLimitKb:t.memoryLimitKb??16384,objects:t.objects??0}}async function M(){if(!E)throw Error(`движок боя не готов`);let e=E.doStringSync(`return json.encode(__nu.snapshot())`),t=ae(JSON.parse(e));try{t.memoryKb=Math.round(E.global.getMemoryUsed()/1024)}catch{t.memoryKb=0}return t.peakCpuMs=A,t}function oe(e){let t=e.toLowerCase();return t.includes(`not enough memory`)||t.includes(`memory`)?`quota`:t.includes(`unexpected symbol`)||t.includes(`'<eof>'`)||t.includes(`syntax`)?`syntax`:`runtime`}function se(e){return e instanceof Error?e.message:String(e)}async function N(){if(O!==null&&(T.clearInterval(O),O=null),D=!1,E){try{E.global.close()}catch{}E=null}}async function ce(e){let t=performance.now(),n=await e(),r=performance.now()-t;return r>A&&(A=r),{value:n,elapsed:r}}async function le(e){await N();let t=w(e.code),n=await new u.LuaFactory().createEngine({openStandardLibs:!0,injectObjects:!0,traceAllocations:!0});n.global.setMemoryMax(16777216),E=n,E.doStringSync(v(e.scenario)),E.doStringSync(`math.randomseed(20240917)`);let r=E.doStringSync(`local chunk, message = load(${m(t.code)}) if chunk == nil then return tostring(message) end return "compiled"`);if(r!==`compiled`){j({id:e.id,type:`error`,error:r,kind:`syntax`,state:await M()});return}let{elapsed:i}=await ce(async()=>{E.doStringSync(t.code)});D=E.doStringSync(`return __nu.hasTickFunction()`);let a=D,o=await M();o.lastCpuMs=i,i>15&&(o.peakCpuMs=i),a||(o.logs=[...o.logs,{level:`warn`,text:`в скрипте нет функции tick, бой не изменится`}]),i>15?(await N(),j({id:e.id,type:`error`,error:`загрузка заняла ${i.toFixed(1)} мс при лимите 15 мс на вызов`,kind:`quota`,state:o})):j({id:e.id,type:`loaded`,state:o,notes:t.notes})}async function ue(e){if(!E||!D){j({id:e.id,type:`error`,error:`скрипт не загружен`,kind:`engine`,state:null});return}let t=0;for(let n=0;n<e.count;n+=1){let{elapsed:r}=await ce(async()=>{E.doStringSync(`__nu.runTick()`)});if(t=r,r>15){let t=await M();t.lastCpuMs=r,await N(),j({id:e.id,type:`error`,error:`тик ${n+1} занял ${r.toFixed(1)} мс при лимите 15 мс на вызов, скрипт выгружен`,kind:`quota`,state:t});return}}let n=await M();n.lastCpuMs=t,j({id:e.id,type:`state`,state:n})}async function de(e){E?(E.doStringSync(`__nu.fireInput(${Number(e.index)||0}, ${Number(e.spec0)||0}, ${Number(e.spec1)||0})`),j({id:e.id,type:`state`,state:await M()})):j({id:e.id,type:`error`,error:`скрипт не загружен`,kind:`engine`,state:null})}function P(){O===null&&(O=T.setInterval(()=>{!k&&E&&D&&(k=!0,(async()=>{try{let{elapsed:e}=await ce(async()=>{E.doStringSync(`__nu.runTick()`)});if(e>15){let t=await M();await N(),j({id:0,type:`error`,error:`тик занял ${e.toFixed(1)} мс при лимите 15 мс на вызов, скрипт выгружен`,kind:`quota`,state:t});return}let t=await M();t.lastCpuMs=e,j({id:0,type:`state`,state:t})}catch(e){let t=se(e),n=await M().catch(()=>null);await N(),j({id:0,type:`error`,error:t,kind:oe(t),state:n})}finally{k=!1}})())},50))}function fe(){O!==null&&(T.clearInterval(O),O=null)}T.addEventListener(`message`,e=>{let t=e.data;(async()=>{try{if(t.type===`load`){await le(t);return}if(t.type===`tick`){await ue(t);return}if(t.type===`input`){await de(t);return}if(t.type===`live`){t.enabled?P():fe();return}t.type===`dispose`&&await N()}catch(e){let n=se(e),r=await M().catch(()=>null);j({id:t.id,type:`error`,error:n,kind:oe(n),state:r})}})()})})();