(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[{id:`gas`,label:`THROTTLE`},{id:`brake`,label:`BRAKE / REVERSE`},{id:`left`,label:`STEER LEFT`},{id:`right`,label:`STEER RIGHT`},{id:`fire`,label:`SHOOT`},{id:`hop`,label:`JUMP`},{id:`wall`,label:`BARRIER`},{id:`cycle`,label:`CHANGE WEAPON`},{id:`ult`,label:`ULTIMATE`}],t={gas:`KeyW`,brake:`KeyS`,left:`KeyA`,right:`KeyD`,fire:`KeyK`,hop:`KeyL`,wall:`Space`,cycle:`KeyC`,ult:`Comma`},n=new Set([`Escape`,`KeyM`]),r=`deathtron.keys`,i={...t};try{let t=JSON.parse(localStorage.getItem(r)??`{}`);for(let{id:r}of e)typeof t[r]==`string`&&!n.has(t[r])&&(i[r]=t[r])}catch{}var a=()=>{try{localStorage.setItem(r,JSON.stringify(i))}catch{}};function o(t,n){let r=e.find(e=>e.id!==t&&i[e.id]===n);r&&(i[r.id]=i[t]),i[t]=n,a()}function s(){Object.assign(i,t),a()}function c(e){return e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.startsWith(`Numpad`)?`NUM ${e.slice(6).toUpperCase()}`:{Space:`SPACE`,Semicolon:`;`,Quote:`'`,Comma:`<`,Period:`.`,Slash:`/`,Backslash:`\\`,BracketLeft:`[`,BracketRight:`]`,Minus:`-`,Equal:`=`,Backquote:"`",ShiftLeft:`LEFT SHIFT`,ShiftRight:`RIGHT SHIFT`,ControlLeft:`LEFT CTRL`,ControlRight:`RIGHT CTRL`,AltLeft:`LEFT ALT`,AltRight:`RIGHT ALT`,MetaLeft:`LEFT CMD`,MetaRight:`RIGHT CMD`,Enter:`ENTER`,Tab:`TAB`,Backspace:`BACKSPACE`,CapsLock:`CAPS LOCK`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`}[e]??e.toUpperCase()}var l=e=>c(i[e]),u=`/osi/assets/doublekill-BjH1Ld4z.mp3`,d=`/osi/assets/exitdomain-Bh8wFDnd.wav`,f=`/osi/assets/godlike-YF35_VER.mp3`,p=`/osi/assets/exited-domain-Cv3XWfLW.wav`,m=`/osi/assets/firemankill-MyH6fA28.wav`,h=`/osi/assets/MERCY%20KILL-C7Ks1E8Y.mp3`,g=`/osi/assets/menu-hover-D9beNTcs.wav`,_=`/osi/assets/monsterkill-B9kb-p3Z.mp3`,v=`/osi/assets/multikill-COj4g0ZZ.mp3`,y=`/osi/assets/ultrakill-8Fbrk09l.mp3`,b=`data:audio/wav;base64,UklGRtgLAABXQVZFZm10IBAAAAABAAEAIlYAACJWAAABAAgAZGF0YQALAACCgH+Af4CCf4CDf4CBfX6Bf4CCgICBf35/gH6Bhn98hH99j4N7iHFzjnV+kHN6k3KBk297jnR/kXp7hXd/g3+FfHWGhH6Hf3F7g4SCfoZ8fIeCdn+EeYKHfXuEfn+AfoCBgYiCf4F7gYpzeo1xfZ56ZImLd4eIcYSOc3aMf3mFeG6Djn56hoV9goB1cYWTj46GeXFxgIR8iYq7zTxAQgCp2prLjV+NdHNvcoxrpZprgH88SYmJb4J7Z6mPk2iXsIG+r5WRQEpWeXN9lnOdhneCb3OChYuhoo6LgHlkUW96hpSZgW5obXeHm5OJg3+Mk4uCb2txf5KYnJJ8dWpqd3ltdnJpfIiIlpiIgHl9fnZwbW54foKKiISEfoCAf4B+gI6Yk4h7d4OFc29xcHaBioqFeXBqbnyKi4Z/eHyAhoqHfXh4foqTlYx/dHN6goOAd3BvcXd9hYuLh4B+fn2DiYqDenh6fIB5dXN0d3l8fYB/gH9+g4uPjYZ9e3t/hYiFfHh5foWJgntyb3R6gIWGhISHipKZmZSPh4F+e3p9f39+fYGKkZCQkY+Rjo2MhoF9ent+goJ/enl8f4SJiYeDfHx+g4iEfXd1eXuAg4ODf3t+gYWGf3p1dXd6fH9/fHp4e4KIh4F9eXl4enx8enZyc3Z8gH15d3Z6e31/gn54e3+FioWCgX9/gIGAgHt2d3mAhYeEf39/fX+Cg4J+fHx8gIeFfnp3eXx7fYF/fXx+hY2TjoeCgYKFhYaGf3x5eX2EhIB9fH6Bg4OFgX16en6FiIJ/end6e32BgoB/fn+DiYmDf3x+gIKCg4B9fH2Ah46JhYB+gYKEhoJ+enp8g4mJg353eXx8foB9enl6foSIg398e3+BgoOEfnp6fIKIiIN+ent+gYKDgn57eX2EhX97eXl+gICAgX18e32Bh4Z/end3enx+f4B9fX6BhouHhIGAgoOEhIR/fXx9gYeIg398e36AgIKAfXt8gIWJhYB8fICChISEf3x6fYGHh4B9ent/goWGhIF/f4KGi4V+end5e35/gH17en2CiIqEf3x9f4CBgoF9e3yAh4yIhIB+gYSFhYSAfXt9gYeJg4B8fICCg4SCfn18foSJh4F9en2AgYOEgHt5fICGiIN/fHt/gYGEgn9+fYCGjYiDf3x/gYKDhIN/fX+Bh4iCfnx8fX9/f397eXp9goeFfnp3eXt8f398eXd3e4KEgn15eXt+gIGBfHp5fYOIhoB7eXt9f4GBfnp5e3+FiIN+enp8foGBgX57en6DiIaBfHp8f4KCg4F+fX6CiIyHg35/gIOFhoWBfn1/hIuKhYB9f4OFhYWCfnx8gYeKhYF8e35/goOCf3x7f4OKiIJ+e3x/gYGBf3t5eX2ChoJ9eXh6e35+fXp4d3l+hIV+e3Z4e32AgX98eXp9g4mEgHx7fX+AgYF9e3p8gIaHgH57fX+BgoKAfHt8f4aJhoB7eXx+gIGCfnt8fYOIioR/fX6Bg4OEgn57e36Fi4iDfn1/gIKDhYF+fH6CiYiCfnp8f4GCg4J+fHyAho2Ig398fX+BgoOAfXp8gYeJg357e36AgYF/e3l5fIOIhoB8enx/goGCfn16fYKIiYOAfX5/gYKDgn98fH+FiYeCfnt+gIGEhIB+fH6CiIqDf3t8foCCg4N+fXyAhYuHgX56fH+BhIOBfXp7gIeKg4B8fH+Ag4OBf3x7fYOIh4J9enx/gIKCgHt6e3+GiIN/fHt8f4GBgn17en2CiIaBfHl7fX+Bgn97enqAhoiEf3t7fYCBgoF9e3h8goiHgX16e36AgYKAfHp7f4WIg397enyAgYGCfnt5fIGIh4J9enx/gYGDgX18e3+FiYWAe3t+f4GDgoB9fH6DiYiEf3t9f4GCg4F9e3x/hYiEgXx7foCBgoJ+e3p8gYeIg356e31/gIOBfXx8gIWKhoF8enyAgIKCf3t6fIGGh4J9enx9f4GCgX18e36FiYaAfHl8foCCgX97enqBh4iCfnp6fH+BgYB9enp+goiEfnp5fH6AgYJ+enl7f4eJg397fX+BgoSCfn19gISKh4J+e32AgYOFgn99foKIi4WBfHx/gYKFg399fYCEioeCf3t9gYKDhYF+fH2CiIqEgHt9foCBgoJ+e3x+hIqIgX17fX+BgoOAfXp8gIaJgn97en2AgYKBfXt7foOJh4J9e3x/gYKCgH99eYGGg4WDfHp7e4KHf3x8eX2ChoSDfXh6fYGEgn55eH2DhIaFf3p8fX+CgX9/fnx/goeFgX17fn19gYKBf3x6fYSIhYF6ent7f4GCf358fYCGhoF9eXt/gYOEgn15eX+FioaBfHx+gIB/f3t6fH+DiIaBfXp7f4GDg4J+e3p+hImFgn59f4GCg4KAfHx9g4iKhH96e36BgoODf3x9gIWJhYF7e31/gYKDfnt7e4CFiIJ+e3x+gICBgX17en+EiYWAfHp8fYCCgn97eXyBh4eCfHl7fYCBgoJ8eHp/g4iFf3t7e32Bg4N/e3l7gIaJhYF8fH5+gYOAfXp6foOJh4N+enx+gIGCgHx7e4CHiIOAfHt+gYODgHx6eX2EiYeBfnp9f4CCg4F9fH6Ch4qFgHt7gIKChIWAfXx+g4mFgH16e4CBgoOAfHt8gIaJhIF8fH+AgYODfnt7foSIh4F+enx/gYGDgXx7fH+FhXaBi3l+jYJ8iYN1enx6hY6Ghol+dnl2f4d7e4CEjZaHfn9zdY2MgIZ0aHh7d4KFdnuFg4SIgYSGfX2AgouPh4V8cXJ1dn2Ki4uIgX6CfnV3e4CHiIOAfXNweHuEkY2Dfnh1eXx+f4KDgYCDh4Z/enV3f4GEhoJ7e3t+hIqGhIJ+f39+fH99e3p6fYKDfnp5fH+Cg4OCgH9/hIiNjIWAfX6BhIaEf3t3d3qAgX18dXJ1fYOGgn9/foOGioyNi4WDgoGDg35+fn+CgYCBgn9+fn2AgoCAgYCBgH9+fnt4dnh6fX9+fnx5eHl9gYeHhYSDg4SCgYOCgICAf4B+e3p3d3h6fH5+f35/gIGBf31+foGDhIOAfn1+gYOGhYSDgoKEh4mJioeHh4eGhYOAe3l6eXh6eXd3d3t9fn5+f4GBgIOEg4SCgYGCgoKBgIB9fn9+gYKBgICAgYKDhYWBgYGBg4KCgX9+fXx8e3p8fXx8fn5/gYGCgoGBgoKDg4GAgYOCgoB/gX9+f31+fn18fH1+f39/f4B/gICBgYF+fn19f35/f39/f39/f3+AgICAgYGBgoKCgoKBgoGCgoGCgoKDg4KCgYKCgH9/fn1+fX1+fX19fX59fH5/fX5+foCBgYGCgoKCgICCgYGAf3+AgIGBgoKBgYKBgYGAf4CAgH9/f3+Afn5+fn6Af39/gH6AgYGCgoKCgoGBgYCBgYCAgIF/fn9+fXx9fX5/f4B/fn+AgICAgH9+fn19foB/gH+AgIB/f4CAgoKCgoKCgoGBgoKCgYGAgH5+f36Af4CAgICAf39/gICAgYGBgYB/gH+AgH9+f39+fn1+f3+AgICBgH9/f36AgICBgoKBgYGBgoGBgYCBgIB/f3+Af3+Bf4GBgICAgIB/gICBgIB/f4B/f39+f4CAf3+AgICAgIGBgYGBgYKBgYGBgoKCgoGCgYGAgICAf39/gH9/fn19fn5+gH+AgICBgoKCg4ODg4KCgYCAgICBgH+AgH+AgIGBgIGBgYB/gH9+fn5+fn59fX1+fX5+fn1+f3+AgH+AgYGBgYGBgExJU1REAAAASU5GT0lDUkQLAAAAMTk5Ni0wNy0yMgAASUVORw8AAABQZXRlciBHaW9rYXJpcwAASVNGVAwAAABTb3VuZCBGb3JnZQBjdWUgHAAAAAEAAAABAAAAAAAAAGRhdGEAAAAAAAAAAAAAAABMSVNUPAAAAGFkdGxsdHh0FAAAAAEAAAD/CgAAcmduIAAAAAAAAAAAbGFibBQAAAABAAAAUmVjb3JkIFRha2UgMDAxAA==`,x=`/osi/assets/weapon-default-4iKn8Air.WAV`,S=`/osi/assets/weapon-shockwave-DJknXa8O.wav`,C=`/osi/assets/weapon-railspike-B5DdxNPY.wav`,w=`/osi/assets/weapon-raygun-YbjN5P7S.wav`,T=`/osi/assets/weapon-tripmine-hit-NSH6rUb8.wav`,E=`/osi/assets/one-Dm6VPvpd.wav`,D=`/osi/assets/two-Csjhi7hB.wav`,O=`/osi/assets/three-BjCLHaBw.wav`,k=`/osi/assets/go-C_emyhed.wav`,A=`/osi/assets/leaving-domain-BWo1IjL3.wav`,j=`/osi/assets/barrier-bthXeVA3.wav`,ee=`/osi/assets/welldone-BpBxlyll.wav`,M=`/osi/assets/prepare-BOC0wMi9.wav`,te=`/osi/assets/todeath-b1yNW8XE.wav`,ne=`/osi/assets/vehicle-explosion-C5gi_4GB.wav`,N=1/60,re=1.26,ie=[{name:`PAROLE`,kind:`HOVERCRAFT`,blurb:`Twin fans on an air cushion. Slides out of everything, like a good lawyer. ULTIMATE: both fans fire rings out behind it that fly until they hit something; whoever they touch is wrecked.`,speed:37,accel:44,turn:2.75,grip:4.4,hp:112,wakeLife:6,radius:1.7,hopSpeed:16,gravity:1,airTurn:.6,crash:1,mass:1,turret:!1,ult:`rings`},{name:`SHIV`,kind:`MOTORBIKE`,blurb:`Thin, quick, turns on a thought. Snaps like one too. ULTIMATE: two glitching clones split off either side and ride with it, jumping and shooting as it does; nothing can hit them.`,speed:40,accel:70,turn:3.05,grip:8,hp:104,wakeLife:5.6,radius:1.15,hopSpeed:15,gravity:1,airTurn:.45,crash:1,mass:.6,turret:!1,ult:`clones`},{name:`MULE`,kind:`QUAD`,blurb:`A smuggler's quad on long-travel springs. Lands anything and keeps going.`,speed:36,accel:58,turn:2.6,grip:7.5,hp:100,wakeLife:5.5,radius:1.5,hopSpeed:17,gravity:1,airTurn:.5,crash:1,mass:.8,turret:!1},{name:`WARDEN`,kind:`TANK`,blurb:`A confiscated riot tank. The turret aims itself and the tracks shrug off barriers. ULTIMATE: its cannon grows eight times as long and spins round and round; whoever it touches is wrecked.`,speed:28,accel:32,turn:2.1,grip:10,hp:90,wakeLife:5,radius:2.1,hopSpeed:13.5,gravity:1,airTurn:.3,crash:.9,mass:2,turret:!0,ult:`spin`},{name:`BILGE RAT`,kind:`SPEEDBOAT`,blurb:`Foils over the wet floor. Slides wide, but nothing in the block is tougher. ULTIMATE: its propellers howl into a wind tunnel out behind it that sucks rivals in and shreds them on the blades.`,speed:37,accel:40,turn:2.3,grip:4.6,hp:110,wakeLife:8.5,radius:1.7,hopSpeed:15,gravity:1,airTurn:.5,crash:1,mass:1.2,turret:!1,ult:`vacuum`},{name:`JAILBREAK`,kind:`JET`,blurb:`Skims the deck. Its jump is a long, lazy glide over the wire. ULTIMATE: calls in an air raid; three waves of bombs fall all over the arena, and anyone caught under one is wrecked.`,speed:41,accel:46,turn:2.75,grip:6.8,hp:108,wakeLife:5,radius:1.6,hopSpeed:12.5,gravity:.48,airTurn:1,crash:1,mass:.8,turret:!1,ult:`raid`},{name:`SEARCHLIGHT`,kind:`HELICOPTER`,blurb:`Stolen from the guard tower. Hangs in the air after a jump and turns up there. ULTIMATE: five tornadoes spin up under it and tear round the arena, growing as they go; anyone they touch is wrecked.`,speed:35,accel:52,turn:2.8,grip:5.2,hp:102,wakeLife:5.5,radius:1.5,hopSpeed:12.5,gravity:.6,airTurn:1.15,crash:1,mass:.7,turret:!1,ult:`twister`},{name:`CHAIN GANG`,kind:`BUGGY`,blurb:`Built in the prison shop. Big rear tyres, honest grip, no bad habits. ULTIMATE: its roof lights go off like a flashbang, throwing everyone nearby outward; anyone thrown into a wall or anything else solid blows up.`,speed:38,accel:56,turn:2.55,grip:6.4,hp:106,wakeLife:5.5,radius:1.7,hopSpeed:16,gravity:1,airTurn:.5,crash:.95,mass:1.2,turret:!1,ult:`flash`},{name:`SANDWORM`,kind:`BURROWER`,blurb:`Dragged up out of the deep sand under the desert block. Long, armoured and heavy: it wins every shove and shrugs off hits, but turns like a freight train and fills a gunsight. ULTIMATE: dives under the floor where nobody can see it, then bursts up under whoever is close.`,speed:33,accel:34,turn:1.95,grip:9,hp:125,wakeLife:6,radius:2.2,hopSpeed:14,gravity:1.1,airTurn:.3,crash:.8,mass:2.6,turret:!1,ult:`burrow`},{name:`KITE`,kind:`GLIDER`,blurb:`A racing kite flipped over and ridden like a board. Floats a metre off the floor, flies off every jump and steers up there; one good hit folds it. ULTIMATE: for six seconds its tail hunts down rivals within a hundred metres, one after another, wraps round each and flings them away; they fly on until they hit something and blow up.`,speed:40,accel:50,turn:2.85,grip:4.8,hp:96,wakeLife:5,radius:1.6,hopSpeed:12,gravity:.42,airTurn:1.1,crash:1.05,mass:.55,turret:!1,ult:`whip`},{name:`VISITOR`,kind:`UFO`,blurb:`Impounded at the border with nobody aboard who would say where they came from. Hovers a metre off the floor like the KITE, floats off every jump and steers up there; tougher than the KITE, a touch slower. ULTIMATE: rises high off the floor and shines a beam straight down; anyone it touches is wrecked.`,speed:38,accel:48,turn:2.8,grip:5,hp:102,wakeLife:5,radius:1.9,hopSpeed:12,gravity:.42,airTurn:1.1,crash:1.05,mass:.7,turret:!1,ult:`ray`}],ae=1.5,oe=5.2,se=150,P=ie.map(e=>({...e,hp:100,armor:se/(e.hp*ae),speed:e.speed*re,accel:e.accel*re*1.3,turn:e.turn*1.25,hopSpeed:Math.sqrt(68*e.gravity*oe)})),F={charge:30,under:25,underSpeed:1.5,arm:.5,radius:20,rayTime:5,rayLift:8,raySize:4.5,raySpeed:1.5,ringTime:3,ringEvery:.05,ringSpeed:80,ringR:1.3,cloneTime:8,cloneSide:4.5,cloneSplit:.35,whipTime:6,whipR:100,whipReach:.3,whipWrap:.5,whipSpeed:280,spinTime:10,spinGrow:8,spinSplit:.3,spinRate:14,flashR:60,shoveDist:100,shoveSpeed:140,flashes:10,flashEvery:1,twistCount:5,twistSpeed:384,twistR:[1,3.5],twistGrow:60,twistTime:12,raidWaves:3,raidGap:1.6,raidFall:1.4,raidR:14.25,raidCover:.2635,vacTime:12,vacMax:1e4,vacNear:2,vacFar:5,vacPull:95,vacArrive:1,vacGrace:1},ce={back:3.2,y:1.1},le={start:1.3,length:2.25,r:.35,y:1.57},ue={side:.72,y:1.62,back:2.2};function de(e,t=Math.random,n=[]){let r=[],i=P.map((e,t)=>t).filter(e=>!n.includes(e)),a=i.length?i:P.map((e,t)=>t);for(;r.length<e;){let e=[...a];for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}r.push(...e)}return r.slice(0,e)}var fe={slew:1.6,arc:1.25,range:58},I={steerIn:4,steerOut:12,steerSharp:14,nose:1.7,tail:2.1,boostMul:1.6,brakeMul:.5,padMul:1.95,padTime:.7,decel:84,coast:34,energyMax:100,boostDrain:30,energyRegen:10,skimRegen:26,skimRange:4.6,gravity:34,killEnergy:40,killRepair:20,respawn:2.4,invuln:1.6,ramRadius:3,driverLife:4,driverSpeed:8,driverRange:8,mercyRepair:20,mercyKill:.5,driverDelay:.3,safeRepair:15},pe={life:2.5,retract:1.5,fuel:3,refillDelay:3,refillTime:1,step:1.5,height:2.3,glance:.36,crashDamage:100,scrapeDps:23},L={pulse:{name:`LASER CANNONS`,hint:`Twin lasers. Never run dry.`,color:0xf4ffe0,cooldown:.17,ammo:1/0,damage:10,speed:120,life:.75,blast:0,breach:1.8},lance:{name:`RAILSPIKE`,hint:`Instant. Glances off a wall or a car, once, and keeps going.`,color:5111658,cooldown:.85,ammo:4,damage:39,speed:0,life:0,blast:0,breach:3.2},seeker:{name:`BLOODHOUND`,hint:`Bends toward the nearest rival.`,color:0xff3d8b,cooldown:.7,ammo:5,damage:24,speed:68,life:3,blast:5,breach:4},burr:{name:`TRIPMINE`,hint:`Drops behind you. Waits.`,color:0xffb627,cooldown:.6,ammo:4,damage:41,speed:0,life:25,blast:8,breach:7},forcefield:{name:`FORCEFIELD`,hint:`Lightning all round you for 4 seconds, and nothing but a Shockwave gets through. Touch it and burn; come near and it reaches out and clings on.`,color:9427199,cooldown:.5,ammo:2,damage:47,speed:0,life:4,blast:90,breach:0},railgun:{name:`RAILGUN`,hint:`Locks onto whoever you face and burns them for 3 seconds.`,color:0xfff1a8,cooldown:3.2,ammo:3,damage:10,speed:0,life:3,blast:130,breach:0},nitro:{name:`NITRO`,hint:`A huge burst of speed. Ram anyone while it burns and they blow up; barriers cannot touch you.`,color:4892927,cooldown:.5,ammo:2,damage:9999,speed:2.1,life:2.5,blast:0,breach:0},ring:{name:`FAN RINGS`,hint:`Rings out of the fans, behind you.`,color:0xff6ad5,cooldown:0,ammo:0,damage:9999,speed:80,life:8,blast:0,breach:0},shockwave:{name:`SHOCKWAVE`,hint:`One charge. A ground wave out to 300 ft wrecks all it touches. Jump it.`,color:4645119,cooldown:1.2,ammo:1,damage:9999,speed:0,life:1.8,blast:91.5,breach:0}},me={repair:{name:`PATCH KIT`,hint:`+45 HP`,color:8257456}},he={radius:3.6,respawnMin:5,respawnMax:9,maxExtra:3,repair:45,weights:[[`seeker`,3],[`burr`,2],[`lance`,2],[`repair`,3],[`shockwave`,1],[`railgun`,2],[`nitro`,2],[`forcefield`,2]]},ge={size:6,squash:.45,arcDps:20,snap:105},_e={first:10,every:[10,10],max:3,warn:2.5,open:15,close:1.2,r:[16,22]},ve={prepare:2.8,countdown:3,roundEnd:3.2,shrinkAt:50,shrinkRate:.014,shrinkMin:.3,creditWindow:4},ye={arm:.6,trigger:4.6},be=2.7,R=[0xffffff,0xff3d8b,0xffb627,0x9b6bff,0xff5a3c,0xb6ff3c],xe=[`KNUCKLES`,`MAGPIE`,`SLAB`,`VIPER`,`DOC`,`CROWBAR`];function Se(e){return e===`repair`?me[e]:L[e]}var Ce={soccer:{name:`SOCCER`,blurb:`Big ball, big goals. Ram it, kick it, or jump and head it in. One point each.`,verb:`KICK`,field:{w:60,l:96,cut:20},tint:7317759,haze:660006,surface:`turf`,ball:{r:3,rest:3,gravity:24,bounce:.62,wall:.78,drag:.15,roll:.42,max:78,drop:8},carry:!1,grip:1,pace:1,goal:{w:14,h:10,z:96,depth:9}},basketball:{name:`BASKETBALL`,blurb:`Drive into the ball to carry it. Hold to build power, let go to shoot. Three points from outside the arc, two inside.`,verb:`SHOOT`,field:{w:44,l:74,cut:8},tint:0xff9a3c,haze:1904390,surface:`wood`,ball:{r:2,rest:2,gravity:26,bounce:.74,wall:.7,drag:0,roll:.5,max:70,drop:16},carry:!0,grip:1.3,pace:.86,goal:{w:4.3,h:9.5,z:63,depth:11}},hockey:{name:`HOCKEY`,blurb:`Slippery ice, a fast puck, small goals and room to skate behind them. One point each.`,verb:`SLAP SHOT`,field:{w:50,l:86,cut:24},tint:5556479,haze:528927,surface:`ice`,ball:{r:1.8,rest:.5,gravity:34,bounce:.15,wall:.86,drag:.1,roll:.16,max:92,drop:5},carry:!1,grip:.5,pace:1,goal:{w:7.5,h:4.2,z:70,depth:5}},football:{name:`FIELD GOALS`,blurb:`Carry the ball into range, line up, and kick it over the bar between the posts. Three points each.`,verb:`KICK`,field:{w:54,l:98,cut:10},tint:0xffd98a,haze:1577226,surface:`turf`,ball:{r:1.5,rest:1.1,gravity:26,bounce:.55,wall:.55,drag:0,roll:.9,max:80,drop:12},carry:!0,grip:1,pace:.94,goal:{w:7.5,h:7.5,z:88,depth:3}}},z=[`soccer`,`basketball`,`hockey`,`football`],we=e=>Ce[e]??null,B={seconds:180,cheer:2.8,reverse:14,dodge:{push:16,lift:6},kick:{reach:3,wait:.55,soccer:[24,9.5],hockey:[42,1.5]},sweep:1.1,power:{lo:16,hi:54},drop:{power:.085,aim:.24},arc:31,hook:.94,frame:.35,uprights:26,ceiling:46,safe:.7,fumbled:.9},V=[{name:`GREEN`,color:0xb6ff3c,shades:[0xb6ff3c,6160288,0xeaff8a]},{name:`PINK`,color:0xff3d8b,shades:[0xff3d8b,0xff6a4a,0xff8ad0]}],Te=Object.entries(Object.assign({"../../assetsl/audio/sfx/soundtrack/05.mp3":`/osi/assets/05-CYfkKG8f.mp3`,"../../assetsl/audio/sfx/soundtrack/06.mp3":`/osi/assets/06-CEIYclii.mp3`,"../../assetsl/audio/sfx/soundtrack/07.mp3":`/osi/assets/07-CVonxxjE.mp3`,"../../assetsl/audio/sfx/soundtrack/09.mp3":`/osi/assets/09-BIqp0rwY.mp3`,"../../assetsl/audio/sfx/soundtrack/snow-1.mp3":`/osi/assets/snow-1-lD0jC2Qw.mp3`,"../../assetsl/audio/sfx/soundtrack/snow-2.mp3":`/osi/assets/snow-2-CgDID8JC.mp3`})).map(([e,t])=>({name:e.split(`/`).pop(),url:t})),Ee=Te.filter(e=>e.name.startsWith(`snow-`)),et=Te.filter(e=>!e.name.startsWith(`snow-`)),tt=[{n:5,within:5,clip:`monster`},{n:4,within:4,clip:`ultra`},{n:3,within:3,clip:`multi`},{n:2,within:2,clip:`double`}],nt=Math.max(...tt.map(e=>e.within)),rt=new Set([`double`,`multi`,`ultra`,`monster`,`godlike`,`mercy`,`todeath`]),it=e=>440*2**((e-69)/12),at=class{ctx;master;sfx;noise;track=new Audio;trackGain;lastTrack=``;recent=new Map;voiceUntil=0;exitAt=0;exitedAt=0;exitLineAt=0;toDeathAt=0;lastLeft=0;lifeKills=new Map;clips={};engines=[];lastScrape=0;volume=.7;muted=!1;unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,this.master=e.createGain(),this.master.connect(t).connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.load(`mercy`,h),this.load(`fireman`,m),this.load(`exit`,d),this.load(`shoot`,x),this.load(`railspike`,C),this.load(`railgun`,w),this.load(`shockwave`,S),this.load(`hover`,g),this.load(`double`,u),this.load(`multi`,v),this.load(`ultra`,y),this.load(`monster`,_),this.load(`godlike`,f),this.load(`select`,b),this.load(`exited`,p),this.load(`tripmine`,T),this.load(`one`,E),this.load(`two`,D),this.load(`three`,O),this.load(`go`,k),this.load(`leaving`,A),this.load(`barrier`,j),this.load(`welldone`,ee),this.load(`prepare`,M),this.load(`todeath`,te),this.load(`boom`,ne),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.apply()}playMusic(e){this.unlock();let t=e?Ee:et;if(!t.length||!this.ctx)return;let n=t.length>1?t.filter(e=>e.url!==this.lastTrack):t,r=n[Math.floor(Math.random()*n.length)];this.lastTrack=r.url,this.trackGain||(this.trackGain=this.ctx.createGain(),this.trackGain.gain.value=this.music?.5:0,this.ctx.createMediaElementSource(this.track).connect(this.trackGain).connect(this.master),this.track.loop=!0),this.track.src=r.url,this.track.currentTime=0,this.track.play().catch(()=>{})}holdMusic(e){this.track.src&&(e?this.track.pause():this.track.play().catch(()=>{}))}stopMusic(){this.track.pause(),this.track.removeAttribute(`src`),this.track.load()}music=!0;apply(){this.ctx&&(this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.02),this.trackGain?.gain.setTargetAtTime(this.music?.5:0,this.ctx.currentTime,.05))}async load(e,t){try{let n=await(await fetch(t)).arrayBuffer();this.clips[e]=await this.ctx.decodeAudioData(n)}catch{}}solo=new Map;barrierHum;barrierSound(e){let t=this.ctx,n=this.clips.barrier;if(e&&!this.barrierHum&&n){let e=t.createBufferSource(),r=t.createGain();e.buffer=n,e.loop=!0,r.gain.setValueAtTime(0,t.currentTime),r.gain.linearRampToValueAtTime(.7,t.currentTime+.04),e.connect(r).connect(this.sfx),e.start(),this.barrierHum={s:e,g:r}}else if(!e&&this.barrierHum){let{s:e,g:n}=this.barrierHum,r=t.currentTime;n.gain.cancelScheduledValues(r),n.gain.setValueAtTime(n.gain.value,r),n.gain.linearRampToValueAtTime(0,r+.12);try{e.stop(r+.15)}catch{}this.barrierHum=void 0}}clip(e,t=1,n=!1){let r=this.clips[e],i=this.ctx;if(!r||!i)return!1;let a=i.createBufferSource(),o=i.createGain();if(a.buffer=r,o.gain.value=t,a.connect(o).connect(this.sfx),rt.has(e)&&(this.voiceUntil=Math.max(this.voiceUntil,i.currentTime+r.duration)),n){let t=n===!0?e:n;try{this.solo.get(t)?.stop()}catch{}this.solo.set(t,a)}return a.start(),!0}keepScore(e,t,n){if(t.type===`spawn`){this.lifeKills.delete(t.id);return}if(t.type===`roundStart`){this.lifeKills.clear(),this.recent.clear();return}if(t.type!==`death`||(this.lifeKills.delete(t.id),t.by<0||t.by===t.id))return;let r=[...(this.recent.get(t.by)??[]).filter(t=>t<=e.time&&e.time-t<=nt),e.time];this.recent.set(t.by,r);let i=(this.lifeKills.get(t.by)??0)+1;this.lifeKills.set(t.by,i);let a=tt.find(t=>r.filter(n=>e.time-n<=t.within).length>=t.n)?.clip??null,o=i===6?`godlike`:a;o&&n.includes(t.by)&&this.clip(o,1.3,`announcer`)}announce(e){if(!this.muted&&this.volume&&typeof speechSynthesis<`u`)try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.rate=.9,t.pitch=.35,t.volume=Math.min(1,this.volume*1.3);let n=speechSynthesis.getVoices().find(e=>/en/i.test(e.lang)&&/male|daniel|fred|alex|google uk english male/i.test(e.name));n&&(t.voice=n),speechSynthesis.speak(t)}catch{}}tone(e,t,n,r,i,a,o,s=0){let c=this.ctx,l=c.createOscillator(),u=c.createGain();l.type=n,l.frequency.setValueAtTime(r,t),i!==r&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),t+a),u.gain.setValueAtTime(o,t),u.gain.exponentialRampToValueAtTime(8e-4,t+a);let d=l;if(s){let e=c.createBiquadFilter();e.type=`lowpass`,e.Q.value=6,e.frequency.setValueAtTime(s,t),e.frequency.exponentialRampToValueAtTime(Math.max(80,s*.25),t+a),d=l.connect(e)}d.connect(u).connect(e),l.start(t),l.stop(t+a+.02)}hiss(e,t,n,r,i,a,o=a){let s=this.ctx,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.noise,c.loop=!0,l.type=i,l.frequency.setValueAtTime(a,t),l.frequency.exponentialRampToValueAtTime(o,t+n),u.gain.setValueAtTime(r,t),u.gain.exponentialRampToValueAtTime(8e-4,t+n),c.connect(l).connect(u).connect(e),c.start(t,Math.random()*.8),c.stop(t+n+.02)}ui(e){if(!this.ctx)return;let t=this.ctx.currentTime;e===`move`&&!this.clip(`hover`,.6,!0)&&this.tone(this.sfx,t,`square`,620,620,.04,.07),e===`ok`&&!this.clip(`select`,.8)&&(this.tone(this.sfx,t,`square`,440,440,.07,.1),this.tone(this.sfx,t+.06,`square`,880,880,.12,.1)),e===`back`&&this.tone(this.sfx,t,`square`,330,220,.1,.09)}handle(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=this.sfx,a=(t,r)=>{if(!n.length)return 0;let i=Math.min(...n.map(n=>Math.hypot(e.skiffs[n].x-t,e.skiffs[n].z-r)));return Math.max(0,1-i/110)**1.5};for(let o of t){let t=`id`in o&&n.includes(o.id),s=`x`in o?t?1:a(o.x,o.z)*.7:1;if(this.keepScore(e,o,n),!(s<.03)&&!(`id`in o&&o.type!==`burrow`&&o.type!==`erupt`&&o.type!==`death`&&(e.skiffs[o.id]?.under??0)>0&&!t))switch(o.type){case`burrow`:this.hiss(i,r,.9,.45*s,`lowpass`,1800,120),this.tone(i,r,`sine`,110,34,.8,.5*s);break;case`rayOn`:this.tone(i,r,`sawtooth`,180,900,.5,.18*s,2400),this.hiss(i,r,.6,.3*s,`bandpass`,800,3600),this.tone(i,r+.3,`square`,110,112,4.7,.06*s,900),this.tone(i,r+.3,`sine`,220,218,4.7,.1*s);break;case`flash`:this.hiss(i,r,.35,.9*s,`highpass`,6e3,2e3),this.tone(i,r,`square`,3200,2900,1.2,.05*s),this.tone(i,r,`sine`,120,30,.6,.7*s),this.hiss(i,r+.02,.8,.5*s,`lowpass`,1800,120);break;case`twistOn`:this.tone(i,r,`sawtooth`,60,140,1,.2*s,700);for(let e=0;e<F.twistTime/.5;e++)this.hiss(i,r+e*.5,.7,(.12+.06*Math.sin(e))*s,`bandpass`,300+e%3*120,900);break;case`raidOn`:for(let e=0;e<2;e++)this.tone(i,r+e*1.1,`sawtooth`,300,700,.55,.12,1600),this.tone(i,r+e*1.1+.55,`sawtooth`,700,300,.55,.12,1600);for(let e=0;e<F.raidWaves;e++)this.tone(i,r+e*F.raidGap,`sine`,2400,500,F.raidFall,.08);break;case`raidWave`:this.hiss(i,r,1.4,.8,`lowpass`,2400,70),this.tone(i,r,`sine`,90,24,1.2,.8),this.tone(i,r+.06,`sawtooth`,140,40,.8,.25,900);break;case`vacuumOn`:this.tone(i,r,`sawtooth`,120,900,.7,.18*s,3e3),this.hiss(i,r+.2,F.vacTime-.2,.4*s,`bandpass`,500,1400),this.hiss(i,r+.2,F.vacTime-.2,.25*s,`lowpass`,900,400);break;case`vacuumOff`:this.tone(i,r,`sawtooth`,900,120,.6,.15*s,2400);break;case`whipOn`:this.hiss(i,r,.35,.2*s,`bandpass`,300,1500);break;case`whipOff`:this.hiss(i,r,.3,.12*s,`bandpass`,1500,300);break;case`whipGrab`:this.hiss(i,r,F.whipReach,.3*s,`bandpass`,500,3200),this.hiss(i,r+F.whipReach,.06,.7*s,`highpass`,3e3),this.tone(i,r+F.whipReach,`sawtooth`,140,90,F.whipWrap,.06*s,700);break;case`whipThrow`:this.hiss(i,r,.6,.45*s,`bandpass`,2400,300),this.tone(i,r,`sine`,300,60,.4,.2*s,1200);break;case`spinOn`:this.tone(i,r,`sawtooth`,50,180,.6,.25*s,1200);for(let e=0;e<Math.floor((F.spinTime-.3)/.215);e++)this.hiss(i,r+.3+e*.215,.2,.16*s,`bandpass`,700,2400);this.tone(i,r+.3,`square`,92,92,F.spinTime-.3,.05*s,500);break;case`spinOff`:this.tone(i,r,`sawtooth`,180,40,.7,.2*s,900);break;case`clonesOn`:case`clonesOff`:for(let e=0;e<9;e++){let t=300+Math.random()*1400;this.tone(i,r+e*.028,`square`,t,t*(o.type===`clonesOn`?1.6:.5),.03,.07*s,4e3)}this.hiss(i,r,.3,.2*s,`highpass`,3e3,6e3);break;case`fansOn`:this.tone(i,r,`sawtooth`,90,420,.5,.16*s,1800),this.hiss(i,r,3,.18*s,`bandpass`,600,2200);for(let e=0;e<30;e++)this.tone(i,r+e*.1,`square`,520,260,.06,.04*s,2400);break;case`rayOff`:this.tone(i,r,`sawtooth`,700,120,.4,.12*s,1800);break;case`erupt`:this.hiss(i,r,1.1,.8*s,`lowpass`,3200,80),this.tone(i,r,`sine`,70,24,1,.8*s),this.tone(i,r,`sawtooth`,120,45,.7,.3*s,1200),this.tone(i,r+.05,`square`,260,60,.5,.12*s,900);break;case`count`:{let e=[`one`,`two`,`three`][o.n-1];e&&this.clip(e,1.2,`countdown`)||this.tone(i,r,`square`,440,440,.14,.14);break}case`roundStart`:this.clip(`prepare`,1.2,`countdown`),this.lastLeft=0,this.toDeathAt=0;break;case`go`:this.clip(`go`,1.2,`countdown`)||(this.tone(i,r,`square`,880,880,.4,.16),this.hiss(i,r,.5,.2,`bandpass`,600,5e3));break;case`fire`:if(o.echo)break;if(o.kind===`pulse`)this.clip(`shoot`,.55*s)||this.tone(i,r,`square`,1150,260,.09,.1*s);else if(o.kind===`lance`)this.clip(`railspike`,.8*s)||(this.tone(i,r,`sawtooth`,2600,90,.5,.24*s),this.hiss(i,r,.4,.3*s,`highpass`,5e3,1200));else if(o.kind===`seeker`)this.tone(i,r,`sawtooth`,240,760,.35,.16*s),this.hiss(i,r,.35,.2*s,`bandpass`,900,2600);else if(o.kind===`nitro`)this.hiss(i,r,1.6,.6*s,`bandpass`,400,3200),this.tone(i,r,`sawtooth`,70,160,1.2,.3*s,900);else if(o.kind===`forcefield`)this.hiss(i,r,4,.35*s,`bandpass`,2600,1800),this.tone(i,r,`sawtooth`,60,62,4,.12*s,700),this.tone(i,r,`square`,1200,300,.2,.1*s);else if(o.kind===`railgun`){if(this.clip(`railgun`,.8*s))break;this.tone(i,r,`sawtooth`,1800,1200,.25,.14*s),this.tone(i,r,`sine`,220,220,3,.12*s),this.tone(i,r,`square`,440,445,3,.03*s,1400)}else if(o.kind===`shockwave`){if(this.clip(`shockwave`,s))break;this.tone(i,r,`sine`,90,28,.9,.7*s),this.tone(i,r,`sawtooth`,160,40,.6,.25*s),this.hiss(i,r,.8,.5*s,`lowpass`,1400,200)}else o.kind===`burr`?(this.tone(i,r,`square`,180,180,.06,.16*s),this.tone(i,r+.1,`square`,360,360,.05,.12*s)):this.tone(i,r,`triangle`,210,45,.35,.6*s);break;case`hit`:o.amount>2&&this.tone(i,r,`square`,t?190:900,t?70:600,.09,.16*s),n.includes(o.by)&&o.amount>2&&this.tone(i,r,`sine`,1500,1500,.04,.14);break;case`explode`:if(o.kind===`burr`&&this.clip(`tripmine`,s))break;this.hiss(i,r,.55,.75*s,`lowpass`,2600,90),this.tone(i,r,`sine`,120,32,.5,.7*s);break;case`eject`:this.hiss(i,r,.7,.35*s,`bandpass`,700,2400),this.tone(i,r,`sawtooth`,520,900,.4,.08*s);break;case`burnout`:this.hiss(i,r,.6,.2*s,`lowpass`,1200,200);break;case`cleared`:n.includes(o.id)&&(this.exitAt=r+.25);break;case`escape`:if(n.includes(o.id)&&this.clips.exited){let e=this.clips.leaving;e&&this.clip(`leaving`,1.2,`announcer`)?this.exitedAt=this.ctx.currentTime+e.duration+.1:this.clip(`exited`,1.2,`announcer`),this.exitAt=0,this.exitLineAt=0}else[0,4,7,12,16,19,24].forEach((e,t)=>this.tone(i,r+t*.08,`sawtooth`,it(55+e),it(55+e),.6,.1,3600)),n.includes(o.id)&&this.announce(`Escaped`);break;case`mercy`:{let e=n.includes(o.by),t=e?1:s;e?(this.clip(`fireman`,1),this.clip(`mercy`,1.2)||([0,7,12].forEach((e,t)=>this.tone(i,r+t*.07,`square`,it(64+e),it(64+e),.18,.1)),this.announce(`Mercy kill`))):[0,7,12].forEach((e,n)=>this.tone(i,r+n*.07,`square`,it(64+e),it(64+e),.18,.1*t));break}case`death`:{let e=Math.max(s,.3);if(o.cause!==`fall`&&this.clip(`boom`,1.1*e))break;this.hiss(i,r,1.1,.8*e,`lowpass`,5e3,80),this.tone(i,r,`sawtooth`,520,34,.9,.35*e),this.tone(i,r,`sine`,90,28,.8,.8*e);break}case`breakWake`:this.hiss(i,r,.22,.24*s,`highpass`,6500,2400),this.tone(i,r,`triangle`,2100,1200,.14,.09*s);break;case`crash`:this.hiss(i,r,.3,.6*s,`lowpass`,1500,120),this.tone(i,r,`square`,95,38,.2,.3*s);break;case`scrape`:r-this.lastScrape>.05&&(this.lastScrape=r,this.hiss(i,r,.08,.2*s,`bandpass`,3500+Math.random()*2e3));break;case`touch`:this.tone(i,r,`sine`,210,70,.14,Math.min(.6,.12+o.force/70)*s),this.hiss(i,r,.05,.16*s,`bandpass`,1400,700);break;case`kick`:this.tone(i,r,`sine`,240,48,.24,.85*s),this.hiss(i,r,.12,.4*s,`bandpass`,2600,600);break;case`catch`:this.tone(i,r,`triangle`,330,520,.1,.22*s);break;case`steal`:this.hiss(i,r,.18,.45*s,`bandpass`,1800,400),this.tone(i,r,`square`,420,160,.16,.14*s);break;case`bounce`:{let e=Math.min(1,o.force/34)*s;o.on===`frame`?(this.tone(i,r,`triangle`,940,900,.5,.34*e),this.tone(i,r,`triangle`,1410,1380,.35,.18*e)):this.tone(i,r,`sine`,o.on===`floor`?170:120,60,.13,.5*e);break}case`goal`:for(let e of[233,294,349])this.tone(i,r,`sawtooth`,e,e,1.1,.12,2200);this.hiss(i,r+.05,2.6,.34,`bandpass`,900,1500),this.hiss(i,r+.2,2,.2,`bandpass`,2100,1700);break;case`overtime`:for(let e=0;e<3;e++)this.tone(i,r+e*.22,`square`,660,660,.14,.14);break;case`dodge`:this.tone(i,r,`sine`,300,820,.18,.24*s),this.hiss(i,r,.2,.22*s,`bandpass`,900,3e3);break;case`hop`:this.tone(i,r,`sine`,170,620,.24,.3*s);break;case`land`:this.tone(i,r,`sine`,130,48,.16,.45*s);break;case`pad`:t&&(this.hiss(i,r,.6,.3,`bandpass`,500,4200),this.tone(i,r,`sawtooth`,110,440,.45,.14));break;case`pickup`:[0,4,7,12].forEach((e,t)=>this.tone(i,r+t*.045,`square`,it((o.kind in L?64:71)+e),it((o.kind in L?64:71)+e),.12,.09*s));break;case`cycle`:t&&this.tone(i,r,`square`,700,900,.05,.08);break;case`empty`:t&&this.tone(i,r,`square`,260,130,.14,.1);break;case`shrinkStart`:for(let e=0;e<4;e++)this.tone(i,r+e*.34,`sawtooth`,330,247,.3,.16,1800);break;case`roundEnd`:[0,7,12,16].forEach((e,t)=>this.tone(i,r+t*.09,`sawtooth`,it(52+e),it(52+e),.5,.11,3e3));break;case`matchEnd`:[0,3,7,12,15,19].forEach((e,t)=>this.tone(i,r+t*.1,`sawtooth`,it(52+e),it(52+e),.9,.11,3400))}}let o=e.phase===`play`?e.config.mode===`survival`?e.skiffs.filter(e=>e.alive):e.config.mode===`escape`?e.skiffs.filter(e=>!e.escaped):[]:[],s=o.length;s&&(this.lastLeft>2&&s===2&&n.some(e=>o.some(t=>t.id===e))&&(this.toDeathAt=this.ctx.currentTime),this.lastLeft=s)}engine(e,t){let n=this.ctx;if(n){if(this.toDeathAt&&n.currentTime>=this.toDeathAt&&n.currentTime>=this.voiceUntil+.1&&(this.toDeathAt=0,this.clip(`todeath`,1.2,`announcer`)),this.exitedAt&&n.currentTime>=this.exitedAt&&(this.exitedAt=0,this.clip(`exited`,1.2,`announcer`)),this.barrierSound(!!e&&!this.muted&&t.some(t=>e.skiffs[t]?.alive&&e.skiffs[t].laying)),this.exitAt&&n.currentTime>=this.exitAt&&n.currentTime>=this.voiceUntil+.1){this.exitAt=0;let e=this.clips.welldone;this.exitLineAt=e&&this.clip(`welldone`,1.2,`announcer`)?n.currentTime+e.duration+.1:n.currentTime}for(this.exitLineAt&&n.currentTime>=this.exitLineAt&&(this.exitLineAt=0,this.clip(`exit`,1.2,`announcer`)||([0,4,7,12,16].forEach((e,t)=>this.tone(this.sfx,n.currentTime+t*.06,`square`,it(67+e),it(67+e),.2,.1)),this.announce(`Exit open`)));this.engines.length<t.length;){let e=n.createOscillator(),t=n.createOscillator(),r=n.createBiquadFilter(),i=n.createGain();e.type=`sawtooth`,t.type=`square`,r.type=`lowpass`,r.Q.value=3,i.gain.value=0,e.connect(r),t.connect(r),r.connect(i).connect(this.sfx),e.start(),t.start(),this.engines.push({a:e,b:t,f:r,g:i})}this.engines.forEach((r,i)=>{let a=e&&i<t.length?e.skiffs[t[i]]:null,o=n.currentTime;if(!a?.alive){r.g.gain.setTargetAtTime(0,o,.06);return}let s=40+Math.abs(a.speed)*1.05+Math.abs(a.steer)*5;r.a.frequency.setTargetAtTime(s,o,.05),r.b.frequency.setTargetAtTime(s*.503,o,.05),r.f.frequency.setTargetAtTime(220+Math.abs(a.speed)*12+(a.boosting?700:0),o,.06),r.g.gain.setTargetAtTime(a.boosting?.1:.06,o,.06)})}}},ot=()=>({left:[i.left,`ArrowLeft`],right:[i.right,`ArrowRight`],gas:[i.gas,`ArrowUp`],brake:[i.brake,`ArrowDown`],boost:[`ShiftLeft`,`ShiftRight`],fire:[i.fire],hop:[i.hop],wall:[i.wall],cycle:[i.cycle],ult:[i.ult]}),st={left:[`KeyA`],right:[`KeyD`],gas:[`KeyW`],brake:[`KeyS`],boost:[`ShiftLeft`],fire:[`KeyF`],hop:[`KeyG`],wall:[`Space`],cycle:[`KeyC`],ult:[`KeyE`]},ct={left:[`ArrowLeft`],right:[`ArrowRight`],gas:[`ArrowUp`],brake:[`ArrowDown`],boost:[`Comma`],fire:[`Enter`],hop:[`ShiftRight`],wall:[`Period`],cycle:[`Slash`],ult:[`Quote`]},lt=()=>new Set([ot(),st,ct].flatMap(e=>Object.values(e).flat())),ut=class{down=new Set;tapped=new Set;active=!1;sharp=!1;xr=()=>void 0;constructor(){addEventListener(`keydown`,e=>{this.active&&lt().has(e.code)&&e.preventDefault(),e.repeat||(this.down.add(e.code),this.tapped.add(e.code))}),addEventListener(`keyup`,e=>this.down.delete(e.code)),addEventListener(`blur`,()=>this.reset())}reset(){this.down.clear(),this.tapped.clear()}endTick(){this.tapped.clear()}read(e,t){let n=t===1?ot():e===0?st:ct,r=e=>n[e].some(e=>this.down.has(e)||this.tapped.has(e)),i={turn:+!!r(`right`)-!!r(`left`),gas:r(`gas`),boost:r(`boost`),brake:r(`brake`),fire:r(`fire`),hop:r(`hop`),cycle:r(`cycle`),wall:r(`wall`),ult:r(`ult`)};e===0&&this.readXr(i);let a=this.pad(e,t);if(a){let e=a.axes[0]??0,t=e=>a.buttons[e]?.pressed??!1;Math.abs(e)>.15&&(i.turn=Math.sign(e)*((Math.abs(e)-.15)/.85)**1.4),t(14)&&(i.turn=-1),t(15)&&(i.turn=1),i.gas||=t(7),i.boost||=t(4),i.brake||=t(6),i.fire||=t(0)||t(5),i.hop||=t(1),i.cycle||=t(3),i.wall||=t(2),i.ult||=t(4)}return i.sharp=this.sharp,i}readXr(e){for(let t of this.xr()??[]){let n=t.gamepad;if(!n)continue;let r=e=>(n.buttons[e]?.value??0)>.35||!!n.buttons[e]?.pressed;if(t.handedness===`left`){let t=n.axes[2]??0;Math.abs(t)>.15&&(e.turn=Math.sign(t)*((Math.abs(t)-.15)/.85)**1.4),e.gas||=r(0),e.brake||=r(1),e.cycle||=r(4),e.ult||=r(5)}else t.handedness===`right`&&(e.fire||=r(0),e.boost||=r(1),e.hop||=r(4),e.wall||=r(5))}}pad(e,t){let n=navigator.getGamepads().filter(e=>!!e&&e.connected);return t===1?n[0]:n.length===1?e===1?n[0]:void 0:n[e]}},dt=class{held=new Set;poll(){let e=new Set;for(let t of navigator.getGamepads()){if(!t)continue;let n=t.axes[1]??0,r=t.axes[0]??0;(t.buttons[12]?.pressed||n<-.6)&&e.add(`up`),(t.buttons[13]?.pressed||n>.6)&&e.add(`down`),(t.buttons[14]?.pressed||r<-.6)&&e.add(`left`),(t.buttons[15]?.pressed||r>.6)&&e.add(`right`),t.buttons[0]?.pressed&&e.add(`ok`),t.buttons[1]?.pressed&&e.add(`back`),t.buttons[9]?.pressed&&e.add(`start`)}let t=[...e].filter(e=>!this.held.has(e));return this.held=e,t}},ft=(e,t,n)=>e<t?t:e>n?n:e;function pt(e,t){let n=(e-t)%(Math.PI*2);return n>Math.PI?n-Math.PI*2:n<-Math.PI?n+Math.PI*2:n}function mt(e){e.rng=e.rng+0x6d2b79f5|0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function ht(e,t,n,r,i,a,o,s){let c=n-e,l=r-t,u=o-i,d=s-a,f=c*d-l*u;if(Math.abs(f)<1e-9)return-1;let p=i-e,m=a-t,h=(p*d-m*u)/f,g=(p*l-m*c)/f;return h>=0&&h<=1&&g>=0&&g<=1?h:-1}function gt(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?ft(((e-n)*o+(t-r)*s)/c,0,1):0;return Math.hypot(e-n-o*l,t-r-s*l)}function _t(e,t){return e.config.mode===`escape`&&!t.escaped&&t.kills>=e.config.goal}var vt=(e,t,n=0,r=1,i=1)=>Array.from({length:e},(a,o)=>{let s=n+o/e*Math.PI*2;return[Math.sin(s)*t*r,Math.cos(s)*t*i]});function yt(e){return e.map(([t,n],r)=>{let[i,a]=e[(r+1)%e.length],o=a-n,s=-(i-t),c=Math.hypot(o,s);o/=c,s/=c;let l=t*o+n*s;return l<0&&(o=-o,s=-s,l=-l),{ox:o,oz:s,d:l}})}var bt=e=>({fx:Math.sin(e),fz:Math.cos(e),rx:Math.cos(e),rz:-Math.sin(e)});function xt(e,t,n=0){let{fx:r,fz:i,rx:a,rz:o}=bt(e.heading),s=Math.sin(t)*e.r,c=n+e.shift*t/(Math.PI*2);return{x:e.x+r*s+a*c,y:e.r*(1-Math.cos(t)),z:e.z+i*s+o*c}}function St(e){let t=[];for(let[n,r]of[[24,80],[280,336]])for(let i=n;i<=r;i+=8){let n=xt(e,i*Math.PI/180);t.push({x:n.x,z:n.z,r:e.w*.42,hidden:!0})}let{fx:n,fz:r,rx:i,rz:a}=bt(e.heading);for(let o of[-e.w/2-3,e.shift+e.w/2+3])for(let s of[-2.4,2.4])t.push({x:e.x+n*s+i*o,z:e.z+r*s+a*o,r:1.1,hidden:!0});return t}function Ct(e){let t=0;e.forEach(([n,r],i)=>{let[a,o]=e[(i+1)%e.length];t+=n*o-a*r});let n=t>0?1:-1;return e.map(([t,r],i)=>{let[a,o]=e[(i+1)%e.length],s=Math.hypot(a-t,o-r)||1,c=(o-r)/s*n,l=-(a-t)/s*n;return{ax:t,az:r,bx:a,bz:o,ox:c,oz:l,c:t*c+r*l}})}function wt(e,t,n){let r=Ct(e)[t.edge],i=Math.hypot(r.bx-r.ax,r.bz-r.az),a=(r.bx-r.ax)/i,o=(r.bz-r.az)/i,s=t.at??.5,c=r.ax+(r.bx-r.ax)*s,l=r.az+(r.bz-r.az)*s,u=(e,n)=>[c+a*e+r.ox*(t.cl+n),l+o*e+r.oz*(t.cl+n)],d=e=>Math.atan2(a*Math.sin(e)+r.ox*Math.cos(e),o*Math.sin(e)+r.oz*Math.cos(e)),f=[[c-a*t.cw,l-o*t.cw],u(-t.cw,0),...t.room.map(([e,t])=>u(e,t)),u(t.cw,0),[c+a*t.cw,l+o*t.cw]];if(e.splice(t.edge+1,0,...f),t.tube){let[e,r]=u(0,0);n.tubes.push({ax:c,az:l,bx:e,bz:r,hw:t.cw})}t.exit&&(n.exit={ax:f[0][0],az:f[0][1],bx:f[f.length-1][0],bz:f[f.length-1][1],ox:r.ox,oz:r.oz,x:c,z:l});for(let e of t.ramps??[]){let[t,r]=u(e.x,e.z);n.ramps.push({...e,x:t,z:r,heading:d(e.heading)})}for(let e of t.loops??[]){let[t,r]=u(e.x,e.z);n.loops.push({...e,x:t,z:r,heading:d(e.heading)})}for(let e of t.pylons??[]){let[t,r]=u(e.x,e.z);n.pylons.push({...e,x:t,z:r})}for(let e of t.pads??[]){let[t,r]=u(e.x,e.z);n.pads.push({x:t,z:r,heading:d(e.heading)})}for(let[e,r]of t.pickups??[])n.pickups.push(u(e,r))}function Tt(e,t){let n=e=>({...e,x:e.x*t,z:e.z*t}),r=([e,n])=>[e*t,n*t];return{...e,verts:e.verts.map(r),pylons:e.pylons.map(n),pads:e.pads.map(n),pickups:e.pickups.map(r),ramps:e.ramps?.map(n),loops:e.loops?.map(n),spawnR:[e.spawnR[0]*t,e.spawnR[1]*t],side:e.side?.map(e=>({...e,cl:e.cl*t,room:e.room.map(r),ramps:e.ramps?.map(n),loops:e.loops?.map(n),pylons:e.pylons?.map(n),pads:e.pads?.map(n),pickups:e.pickups?.map(r)}))}}function Et(e){let t=e.scale&&e.scale!==1?Tt(e,e.scale):e,n={ramps:[...t.ramps??[]],loops:[...t.loops??[]],pylons:[...t.pylons],pads:[...t.pads],pickups:[...t.pickups],tubes:[]},r=t.verts.slice();for(let e of[...t.side??[]].sort((e,t)=>t.edge-e.edge))wt(r,e,n);return{...t,...n,verts:r,wings:(t.side??[]).filter(e=>!e.exit).map(e=>e.name),pylons:[...n.pylons,...n.loops.flatMap(St)],planes:yt(r),edges:Ct(r),reach:Math.max(...r.map(([e,t])=>Math.hypot(e,t)))}}function en(e,t,n,r=1){t/=r,n/=r;let i=!1;for(let r of e.edges)r.az>n!=r.bz>n&&t<(r.bx-r.ax)*(n-r.az)/(r.bz-r.az)+r.ax&&(i=!i);return i}function tn(e,t,n,r){let i=1/0,a=0,o=0,s=0,c=0;for(let l of e.edges){let e=l.ax*r,u=l.az*r,d=l.bx*r-e,f=l.bz*r-u,p=d*d+f*f,m=p>0?Math.max(0,Math.min(1,((t-e)*d+(n-u)*f)/p)):0,h=e+d*m,g=u+f*m,_=Math.hypot(t-h,n-g);_<i&&(i=_,a=h,o=g,s=l.ox,c=l.oz)}return{d:i,cx:a,cz:o,ox:s,oz:c}}function nn(e,t,n,r=1){let i=tn(e,t,n,r).d;return en(e,t,n,r)?-i:i}function rn(e,t,n,r,i=1){let a=tn(e,t,n,i),o=en(e,t,n,i),s,c;return o&&a.d>=r?null:(a.d>1e-6?(s=(t-a.cx)/a.d,c=(n-a.cz)/a.d,o||(s=-s,c=-c)):(s=-a.ox,c=-a.oz),{x:a.cx+s*r,z:a.cz+c*r,nx:s,nz:c})}function an(e,t,n,r,i,a,o=1){let s=a,c=t+r*a,l=n+i*a;for(let r of e.edges){let e=ht(t,n,c,l,r.ax*o,r.az*o,r.bx*o,r.bz*o);e>=0&&e*a<s&&(s=e*a)}return s}function on(e,t,n){let{fx:r,fz:i,rx:a,rz:o}=bt(e.heading),s=t-e.x,c=n-e.z;return{f:s*r+c*i,s:s*a+c*o}}function sn(e,t,n){let{f:r,s:i}=on(e,t,n);return Math.abs(i)>e.hw||Math.abs(r)>e.hl?0:e.kind===`kicker`?e.h*(r+e.hl)/(2*e.hl):e.h*Math.min(1,(r+e.hl)/e.run,(e.hl-r)/e.run)}function cn(e,t){return t<e.opens||t>=e.gone?0:t<e.closes?e.r:e.r*(1-(t-e.closes)/(e.gone-e.closes))}function H(e,t,n){let r=0;if(e.platform){let{r:i,h:a,run:o}=e.platform,s=Math.hypot(t,n);s<i+o&&(r=s<i?a:a*(1-(s-i)/o))}for(let i of e.ramps){let e=sn(i,t,n);e>r&&(r=e)}return r}function ln(e,t,n,r){for(let i of e.ramps){if(sn(i,t,n)<=r+1.4)continue;let{f:e,s:a}=on(i,t,n),{fx:o,fz:s,rx:c,rz:l}=bt(i.heading);return i.hw-Math.abs(a)<i.hl-Math.abs(e)?{nx:c*Math.sign(a),nz:l*Math.sign(a)}:{nx:o*Math.sign(e),nz:s*Math.sign(e)}}return null}function un(e,t){let n=Math.min(e.ay,e.by);return t<Math.max(e.ay,e.by)+pe.height&&t>n-.8}function dn(e,t,n,r,i,a){for(let o=0;o<e.loops.length;o++){let s=e.loops[o],{fx:c,fz:l,rx:u,rz:d}=bt(s.heading),f=(t-s.x)*c+(n-s.z)*l,p=(r-s.x)*c+(i-s.z)*l,m=(r-s.x)*u+(i-s.z)*d;if(f<0&&p>=0&&Math.abs(m)<s.w/2&&Math.cos(a-s.heading)>.82)return{i:o,lat:m}}return null}var fn=(e,t,n,r=6,i=11,a=7)=>({x:e,z:t,heading:n,hl:i,hw:a,h:r,kind:`kicker`,run:0}),pn=(e,t,n,r,i=7,a=9,o=17)=>({x:e,z:t,heading:n,hl:r,hw:a,h:i,kind:`deck`,run:o}),mn=(e,t)=>[Math.sin(t)*e,Math.cos(t)*e],U=Math.PI/2,hn=Math.PI/3,gn=(e,t)=>[[-e,0],[-e,t],[e,t],[e,0]],_n={r:18,h:6,run:14},vn=[Et({name:`INTAKE`,scale:1.5,blurb:`Where every new convict is processed. A square hall with jumps and catwalks, and corridors east to the Showers and west to the Infirmary.`,verts:[[-130,200],[130,200],[200,130],[200,-130],[130,-200],[-130,-200],[-200,-130],[-200,130]],platform:_n,pylons:[],pads:[...[1,3].map(e=>({x:mn(142,e*U)[0],z:mn(142,e*U)[1],heading:e*U+Math.PI})),...[0,2].map(e=>{let t=U/2+e*U+U,[n,r]=mn(150,U/2+e*U);return{x:n-Math.sin(t)*54,z:r-Math.cos(t)*54,heading:t}})],ramps:[...[0,1,2,3].map(e=>fn(...mn(118,e*U),e*U+Math.PI)),...[0,1,2,3].map(e=>pn(...mn(150,U/2+e*U),U/2+e*U+U,40))],pickups:[...vt(4,38),...vt(4,102,Math.PI/4),...vt(4,150,Math.PI/4)],side:[{name:`EXIT`,edge:0,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`SHOWERS`,edge:2,cw:22,cl:112,room:gn(120,220),ramps:[pn(0,120,U,60,7,10,18),fn(-80,45,0),fn(80,45,0)],pylons:[{x:40,z:195,r:6},{x:95,z:175,r:5}],pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[0,25],[0,120],[100,205],[-100,120],[100,120],[0,-30]]},{name:`INFIRMARY`,edge:6,cw:22,cl:112,room:[[-90,0],[-150,80],[-150,160],[-90,240],[90,240],[150,160],[150,80],[90,0]],ramps:[fn(-110,120,U),fn(110,120,-U)],pylons:[{x:0,z:90,r:7},{x:0,z:150,r:7}],pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[0,30],[0,120],[100,190],[-100,60],[60,120],[0,-30]]}],spawnR:[98,98],tint:0x9b6bff,haze:1313316}),Et({name:`THE YARD`,scale:1.5,blurb:`The long, open exercise yard, with jumps along both sides. North through a corridor to the Workshop; south to the Loading Dock.`,verts:[[-150,250],[150,250],[190,210],[190,-210],[150,-250],[-150,-250],[-190,-210],[-190,210]],platform:_n,pylons:[],pads:[{x:62,z:-140,heading:0},{x:62,z:140,heading:Math.PI},{x:-62,z:140,heading:Math.PI},{x:-62,z:-140,heading:0}],ramps:[fn(86,62,-U),fn(86,-62,-U),fn(-86,62,U),fn(-86,-62,U)],pickups:[[0,48],[0,-48],[0,100],[0,-100],[60,0],[-60,0],[112,120],[-112,-120],[40,200],[-40,-200]],side:[{name:`EXIT`,edge:2,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`WORKSHOP`,edge:0,cw:20,cl:120,room:gn(170,150),ramps:[fn(-120,40,0),fn(120,40,0),pn(0,125,U,110,6,9,16)],pylons:[{x:-80,z:75,r:7},{x:0,z:75,r:7},{x:80,z:75,r:7}],pickups:[[-40,75],[40,75],[0,25],[-150,100],[150,100],[0,125],[0,-60]]},{name:`LOADING DOCK`,edge:4,at:.3,cw:18,cl:130,room:[[-60,0],[-140,90],[-140,200],[140,200],[140,0]],ramps:[fn(60,60,0)],pylons:[{x:100,z:150,r:6},{x:-95,z:80,r:6}],pads:[{x:0,z:-65,heading:0}],pickups:[[0,30],[100,100],[-100,175],[60,175],[0,-100]]}],spawnR:[100,152],tint:0xff3d8b,haze:2099738}),Et({name:`THE INCINERATOR`,scale:1.5,blurb:`A hexagonal furnace hall with three jumps, and corridors out to the Coal Chute, the Ash Pit and the Vent Stacks.`,verts:vt(6,200,Math.PI/6),platform:{r:20,h:6.5,run:14},pylons:[],pads:vt(3,58).map(([e,t],n)=>({x:e,z:t,heading:n*2*hn+U})),ramps:[...[0,1,2].map(e=>fn(...mn(150,hn+e*2*hn),hn+e*2*hn+Math.PI))],pickups:[...vt(6,96,hn/2),...vt(6,58,hn/2),...vt(3,178,hn)],side:[{name:`EXIT`,edge:1,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`COAL CHUTE`,edge:0,cw:20,cl:112,room:gn(60,260),ramps:[fn(0,60,0),fn(0,165,0)],pylons:[{x:-35,z:110,r:6},{x:35,z:110,r:6},{x:-35,z:215,r:6},{x:35,z:215,r:6}],pads:[{x:0,z:-50,heading:Math.PI}],pickups:[[0,240],[-40,30],[40,30],[0,110]]},{name:`ASH PIT`,edge:2,cw:20,cl:112,room:[[-60,0],[-150,70],[-150,190],[-60,260],[60,260],[150,190],[150,70],[60,0]],ramps:[pn(0,130,0,50,6,12,16)],pads:[{x:0,z:-50,heading:Math.PI}],pickups:[[0,130],[-80,40],[80,40],[-80,230],[80,230]]},{name:`VENT STACKS`,edge:4,cw:20,cl:112,room:gn(150,160),ramps:[fn(-130,80,U),fn(130,80,-U)],pylons:[{x:-75,z:50,r:7},{x:75,z:50,r:7},{x:0,z:80,r:8},{x:-75,z:115,r:7},{x:75,z:115,r:7}],pads:[{x:0,z:-50,heading:Math.PI}],pickups:[[0,30],[0,140],[-130,20],[130,20],[-130,140],[130,140]]}],spawnR:[116,116],tint:0xffb627,haze:1904394})];vn.push(Et({name:`SIBERIA`,scale:1.5,blurb:`A penal colony at the edge of the world. Black ice and packed snow underfoot, so everything slides. Corridors east to the Meat Locker and west to the Glacier.`,theme:`snow`,surface:`snow`,grip:.6,verts:[[-230,90],[-90,170],[90,170],[230,90],[230,-90],[90,-170],[-90,-170],[-230,-90]],platform:_n,pylons:[{x:70,z:55,r:6},{x:-70,z:55,r:6},{x:70,z:-45,r:6},{x:-70,z:-45,r:6}],pads:[],ramps:[fn(150,0,-U),fn(-150,0,U),pn(0,-115,U,55,6,9,16)],pickups:[...vt(4,40,Math.PI/4),[0,-115],[150,100],[-150,100],[170,-60],[-170,-60],[0,140],[-120,-130],[120,-130]],side:[{name:`EXIT`,edge:1,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`MEAT LOCKER`,edge:3,cw:22,cl:112,room:gn(110,180),pylons:[-60,0,60].flatMap(e=>[{x:e,z:55,r:5},{x:e,z:120,r:5}]),pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[90,30],[-90,30],[0,88],[0,160],[90,160],[-90,160],[0,-30]]},{name:`THE GLACIER`,edge:7,cw:22,cl:112,room:[[-80,0],[-140,90],[-80,200],[80,200],[140,90],[80,0]],ramps:[pn(0,110,U,60,6,10,16),fn(-80,55,0),fn(80,55,0)],pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[0,110],[100,150],[-100,150],[0,30],[0,180],[0,-30]]}],spawnR:[100,100],tint:8378623,haze:661030})),vn.push(Et({name:`SAHARA`,blurb:`An open-air arena dropped in the deep desert, half again the size of any other, with nobody watching. Rippled sand, rock stacks and dunes, and corridors out to the Oasis, the Dune Sea and the Quarry.`,theme:`desert`,surface:`sand`,audience:!1,verts:[[-240,400],[240,400],[400,240],[400,-240],[240,-400],[-240,-400],[-400,-240],[-400,240]],platform:{r:22,h:6.5,run:15},pylons:[[70,150],[-70,150],[70,-150],[-70,-150],[150,70],[150,-70],[-150,70],[-150,-70]].map(([e,t])=>({x:e,z:t,r:10})),pads:[{x:345,z:0,heading:-U},{x:-345,z:0,heading:U},{x:0,z:-345,heading:0}],ramps:[...[0,1,2,3].map(e=>fn(...mn(230,U/2+e*U),U/2+e*U+Math.PI,7,13,8)),...[0,1,2,3].map(e=>pn(...mn(272,U/2+e*U),U/2+e*U+U,60,8,12,22))],pickups:[...vt(4,48,Math.PI/4),...vt(4,110),...vt(4,272,Math.PI/4),[330,170],[-330,170],[330,-170],[-330,-170]],side:[{name:`EXIT`,edge:0,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`THE OASIS`,edge:2,cw:26,cl:140,room:[[-120,0],[-200,110],[-150,280],[150,280],[200,110],[120,0]],ramps:[fn(-120,60,0),fn(120,60,0)],pylons:vt(6,60).map(([e,t])=>({x:e,z:150+t,r:6})),pads:[{x:0,z:-70,heading:Math.PI}],pickups:[[0,150],[130,220],[-130,220],[0,30],[0,250],[0,-40]]},{name:`THE QUARRY`,edge:4,cw:24,cl:130,room:[[-90,0],[-210,120],[-210,260],[210,260],[210,120],[90,0]],ramps:[pn(0,225,U,150,7,10,20)],pylons:[[100,80],[-100,80],[0,130],[100,180],[-100,180]].map(([e,t])=>({x:e,z:t,r:12})),pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[0,80],[100,130],[-100,130],[0,225],[170,200],[-170,200],[0,30]]},{name:`DUNE SEA`,edge:6,cw:26,cl:140,room:gn(180,360),ramps:[pn(0,90,U,120,6,12,30),pn(0,220,U,120,6,12,30),fn(-150,155,0),fn(150,155,0)],pads:[{x:0,z:-70,heading:Math.PI}],pickups:[[0,90],[0,220],[150,40],[-150,40],[150,320],[-150,320],[0,330],[0,-40]]}],spawnR:[120,120],tint:0xffa04a,haze:2233098}));var yn=[[-110,0],[-190,80],[-190,320],[190,320],[190,80],[110,0]];vn.push(Et({name:`BUNKER`,blurb:`Deep underground, with nobody watching. Four fight halls, each the size of a whole arena: the Command hub, and long tunnels out to the Reactor, the Armory and the Barracks. Blast doors slide open as you come through, and now and then the floor cracks and gives way: anything on it when it opens goes down.`,theme:`bunker`,audience:!1,sinkholes:!0,verts:[[-140,230],[140,230],[230,140],[230,-140],[140,-230],[-140,-230],[-230,-140],[-230,140]],platform:_n,pylons:vt(4,120).map(([e,t])=>({x:e,z:t,r:7})),pads:[],ramps:[0,1,2,3].map(e=>fn(...mn(165,U/2+e*U),U/2+e*U+Math.PI)),pickups:[...vt(4,48,U/2),...vt(4,120,U/2),...vt(4,185),[175,60],[-175,-60]],side:[{name:`EXIT`,edge:6,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`REACTOR`,edge:0,cw:16,cl:200,room:yn,tube:!0,pylons:[{x:0,z:180,r:16},...vt(6,62).map(([e,t])=>({x:e,z:180+t,r:6}))],ramps:[fn(-130,110,0),fn(130,110,0)],pads:[{x:0,z:-150,heading:0},{x:0,z:-50,heading:Math.PI}],pickups:[[0,40],[0,285],[-150,270],[150,270],[-100,180],[100,180],[0,-100]]},{name:`ARMORY`,edge:2,cw:16,cl:200,room:yn,tube:!0,pylons:[-120,-45,45,120].flatMap(e=>[{x:e,z:110,r:7},{x:e,z:200,r:7}]),ramps:[pn(0,275,U,110,7,10,18),fn(0,60,0)],pads:[{x:0,z:-150,heading:0},{x:0,z:-50,heading:Math.PI}],pickups:[[0,155],[-85,155],[85,155],[-160,60],[160,60],[0,275],[0,-100]]},{name:`BARRACKS`,edge:4,cw:16,cl:200,room:yn,tube:!0,ramps:[pn(-110,190,0,100,6,10,18),pn(110,190,0,100,6,10,18),fn(0,140,0)],pylons:[{x:0,z:250,r:9},{x:-160,z:60,r:7},{x:160,z:60,r:7}],pads:[{x:0,z:-150,heading:0},{x:0,z:-50,heading:Math.PI}],pickups:[[0,50],[0,200],[-110,190],[110,190],[-170,300],[170,300],[0,-100]]}],spawnR:[98,98],tint:0x9cff57,haze:659464}));var bn=(e,t,n=2.4)=>({x:e,z:t,r:n});vn.push(Et({name:`DEADWOOD PAN`,blurb:`A dry clay pan in the red desert, under a hard blue sky, with nobody watching. White cracked clay underfoot, black dead trees standing where they died, and corridors out to the Thorn Forest, the Crest and the Salt Flat.`,theme:`namib`,surface:`clay`,audience:!1,verts:[[-200,330],[200,330],[330,200],[330,-200],[200,-330],[-200,-330],[-330,-200],[-330,200]],platform:{r:20,h:6,run:14},pylons:[bn(95,140),bn(-120,95),bn(150,-80),bn(-90,-160),bn(210,170),bn(-230,140),bn(230,-170),bn(-200,-210),bn(60,250),bn(-40,-260),bn(270,40),bn(-270,-50),bn(130,40,2),bn(-60,120,2),bn(40,-120,2),bn(-150,-40,2)],pads:[{x:0,z:285,heading:Math.PI},{x:0,z:-285,heading:0}],ramps:[0,1,2,3].map(e=>fn(...mn(185,U/2+e*U),U/2+e*U+Math.PI,6,12,7)),pickups:[...vt(4,46,U/2),...vt(4,120),[250,250],[-250,250],[250,-250],[-250,-250],[0,200],[0,-200]],side:[{name:`EXIT`,edge:0,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`THORN FOREST`,edge:2,cw:22,cl:120,room:gn(150,240),pylons:[[-100,50],[-40,70],[30,45],[100,75],[-120,130],[-55,150],[20,120],[80,150],[130,120],[-90,205],[-10,200],[60,215],[120,195]].map(([e,t])=>bn(e,t)),pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[0,15],[-75,100],[55,95],[-25,180],[100,230],[-130,230],[0,-40]]},{name:`THE CREST`,edge:4,cw:22,cl:120,room:[[-90,0],[-180,90],[-180,260],[180,260],[180,90],[90,0]],ramps:[pn(-90,150,0,70,7,11,26),pn(90,150,0,70,7,11,26),fn(0,70,0,6,12,7)],pylons:[bn(0,200),bn(-150,210),bn(150,210)],pads:[{x:0,z:-60,heading:Math.PI}],pickups:[[-90,150],[90,150],[0,140],[0,245],[-150,120],[150,120],[0,-30]]},{name:`SALT FLAT`,edge:6,cw:24,cl:130,room:gn(190,260),pylons:[bn(-110,130),bn(120,90),bn(20,200)],pads:[{x:0,z:-60,heading:Math.PI},{x:0,z:170,heading:Math.PI}],pickups:[[0,60],[-150,220],[150,220],[-60,200],[90,170],[0,-40]]}],spawnR:[120,120],tint:0xff7a2e,haze:1715268}));var xn={a:600,b:400,n:36};vn.push(Et({name:`HIGHCROWN`,blurb:`One giant oval of sun-baked flagstone under the walls of a royal city, with the whole court in the stands. Red roofs climb the hills behind them to the castle on the crown of the hill, and the bay lies golden in the evening sun. No rooms, no corridors: nowhere to hide.`,theme:`crown`,surface:`stone`,scale:2.5,verts:vt(xn.n,1,-Math.PI/xn.n,xn.a,xn.b),platform:{r:20,h:6,run:14},pylons:[...vt(8,1,Math.PI/8,260,170).map(([e,t])=>({x:e,z:t,r:6})),...[-430,-330,330,430].flatMap(e=>[{x:e,z:90,r:5},{x:e,z:-90,r:5}])],pads:[{x:160,z:0,heading:U},{x:-160,z:0,heading:-U},{x:0,z:250,heading:Math.PI},{x:0,z:-250,heading:0}],ramps:[...[0,1,2,3].map(e=>fn(...(([e,t])=>[e*1.55,t])(mn(120,U/2+e*U)),U/2+e*U+Math.PI,6,12,7)),pn(0,300,U,160,7,11,22),pn(0,-300,U,160,7,11,22)],pickups:[...vt(4,50,U/2),...vt(8,1,0,200,135),...vt(10,1,Math.PI/10,430,285),[0,300],[0,-300],[520,0],[-520,0],[380,0],[-380,0]],side:[{name:`EXIT`,edge:0,cw:22,cl:3,room:gn(34,44),exit:!0}],spawnR:[150,110],tint:0xffb347,haze:3811876})),vn.push(Et({name:`THE LEDGER`,blurb:`The Office's own records, printed out and driven on: the whole arena is a page of grey ink on paper. A square hall with jumps and catwalks, and two filing rooms off it.`,theme:`paper`,scale:1.5,verts:[[-130,200],[130,200],[200,130],[200,-130],[130,-200],[-130,-200],[-200,-130],[-200,130]],platform:_n,pylons:[[0,120],[0,-120],[120,0],[-120,0]].map(([e,t])=>({x:e,z:t,r:8})),pads:[{x:160,z:60,heading:Math.PI},{x:-160,z:-60,heading:0}],ramps:[...[0,1,2,3].map(e=>fn(...mn(80,U/2+e*U),U/2+e*U+Math.PI)),...[0,1,2,3].map(e=>pn(...mn(150,U/2+e*U),U/2+e*U+U,40))],pickups:[...vt(4,40,U/2),...vt(4,100),...vt(4,155,U/2)],side:[{name:`EXIT`,edge:0,cw:20,cl:3,room:gn(34,44),exit:!0},{name:`ARCHIVE`,edge:2,cw:22,cl:100,room:gn(120,200),ramps:[fn(-60,60,0),fn(60,60,0)],pylons:[{x:0,z:140,r:7}],pickups:[[0,30],[0,100],[80,170],[-80,170]]},{name:`RECORDS`,edge:6,cw:22,cl:100,room:gn(120,200),ramps:[pn(0,110,U,50,6,9,16)],pylons:[{x:50,z:170,r:6},{x:-50,z:170,r:6}],pickups:[[0,30],[0,110],[80,60],[-80,60]]}],spawnR:[98,98],tint:9079434,haze:0xb8b4aa}));var Sn=Object.fromEntries(z.map(e=>{let t=Ce[e],{w:n,l:r,cut:i}=t.field,a=e===`hockey`?i*.29:i,o=e===`hockey`?[[n-i,r],[n-a,r-a],[n,r-i]]:[[n-i,r],[n,r-i]],s=[...o,...o.map(([e,t])=>[e,-t]).reverse()];return[e,Et({name:t.name,blurb:t.blurb,sport:e,verts:[...s,...s.map(([e,t])=>[-e,-t])],pylons:e===`football`?[1,-1].map(e=>({x:0,z:e*(t.goal.z+t.goal.depth),r:1})):[],pads:[-1,1].flatMap(e=>[{x:e*(n-9),z:-e*r*.32,heading:0},{x:e*(n-9),z:e*r*.32,heading:Math.PI}]),pickups:[],spawnR:[n*.5,r*.5],tint:t.tint,haze:t.haze})]})),Cn=e=>Sn[e.mode]??vn[e.arena],wn=[16,8,4],Tn=[.2,.13,.09],En=[.16,.06,.02],er=[0,.22,-.22,.48,-.48,.85,-.85,1.3,-1.3,1.9,-1.9],tr=84,nr=[45,60,75],rr=140,ir=25,ar=30,or=.5,sr=e=>Math.max(1,Cn(e.config).reach/900);function cr(e,t,n,r,i,a){let o=Math.sin(i),s=Math.cos(i),c=Cn(e.config),l=t>=0?P[e.skiffs[t].hull].radius:0,u=a,d=!1;u=an(c,n,r,o,s,a,e.shrink);let f=c.exit;if(f&&!(t>=0&&_t(e,e.skiffs[t]))){let e=ht(n,r,n+o*a,r+s*a,f.ax,f.az,f.bx,f.bz);e>=0&&(u=Math.min(u,e*a))}for(let e of c.pylons){let t=e.x-n,i=e.z-r,a=t*o+i*s;if(a<0)continue;let c=e.r+l,d=t*t+i*i-a*a;d<c*c&&(u=Math.min(u,Math.max(0,a-Math.sqrt(c*c-d))))}for(let t of e.holes){if(e.time>=t.closes)continue;let i=t.x-n,a=t.z-r,c=i*o+a*s,d=t.r+l+1;if(c<0||i*i+a*a<d*d)continue;let f=i*i+a*a-c*c;f<d*d&&(u=Math.min(u,Math.max(0,c-Math.sqrt(d*d-f))))}if(c.ramps.length){let i=H(c,n,r),a=t>=0?Math.max(i,e.skiffs[t].y):i;for(let e=2;e<u;e+=2){let t=H(c,n+o*e,r+s*e);if(t-Math.max(i,a)>1.26){u=e;break}i=t}}let p=n+o*a,m=r+s*a,h=t>=0?e.skiffs[t].y+.6:1;for(let i of e.wakes){if(i.owner===t||!un(i,h))continue;let e=ht(n,r,p,m,i.ax,i.az,i.bx,i.bz);e>=0&&e*a<u&&(u=e*a,d=!0)}return{d:u,wake:d}}function lr(e,t,n){let r=P[t.hull].radius*.9,i=Math.cos(n)*r,a=-Math.sin(n)*r,o=cr(e,t.id,t.x+i,t.z+a,n,tr),s=cr(e,t.id,t.x-i,t.z-a,n,tr);return o.d<s.d?o:s}function ur(e,t){let n=null,r=1/0;for(let i of e.skiffs){if(i.id===t.id||!i.alive||i.under>0)continue;let e=Math.hypot(i.x-t.x,i.z-t.z)*(i.id===t.lastHitBy?.6:1);e<r&&(r=e,n=i)}return n}function dr(e,t){let n=t.brain,r=Cn(e.config),i=r.pickups.filter(([n,i])=>nn(r,n,i,e.shrink)<-4&&H(r,n,i)-t.y<2.8);if(!i.length)return[0,0];if(!n.roam||Math.hypot(n.roam[0]-t.x,n.roam[1]-t.z)<ir||e.time>(n.roamUntil??0)){let r=i.filter(([e,n])=>Math.hypot(e-t.x,n-t.z)>rr),a=r.length?r:i,o=e.skiffs.filter(e=>e.alive&&e.id!==t.id);if(o.length&&mt(e)<Math.min(.95,or*sr(e))){let t=o[Math.floor(mt(e)*o.length)%o.length];n.roam=i.reduce((e,n)=>Math.hypot(n[0]-t.x,n[1]-t.z)<Math.hypot(e[0]-t.x,e[1]-t.z)?n:e)}else n.roam=a[Math.floor(mt(e)*a.length)%a.length];n.roamUntil=e.time+ar}let[a,o]=n.roam,s=(n,i)=>{let a=Math.hypot(n-t.x,i-t.z);return a<1||an(r,t.x,t.z,(n-t.x)/a,(i-t.z)/a,a,e.shrink)>=a-1};if(s(a,o))return[a,o];let c=[a,o],l=1/0;for(let[e,n]of i){if(Math.hypot(e-t.x,n-t.z)<ir||!s(e,n))continue;let r=Math.hypot(e-a,n-o);r<l&&(l=r,c=[e,n])}return c}function fr(e,t){let n=t.brain,r=ur(e,t),i=P[t.hull],a=t.hp<i.hp*.5,o=r&&(e.config.safe||Math.hypot(r.x-t.x,r.z-t.z)<nr[n.skill]*sr(e)||r.id===t.lastHitBy&&e.time-t.lastHitT<4)?r:null,s=0,c=0;if(!o&&!n.passive&&([s,c]=dr(e,t)),o){let e=ft(Math.hypot(o.x-t.x,o.z-t.z)/45,.2,1.3);s=o.x+o.vx*e,c=o.z+o.vz*e}let l=a||t.weapons.length<2?70:26,u=!1;for(let n of e.pickups){if(!n.active||nn(Cn(e.config),n.x,n.z,e.shrink)>-4||H(Cn(e.config),n.x,n.z)-t.y>2.8)continue;let r=Math.hypot(n.x-t.x,n.z-t.z)*(a&&n.kind===`repair`?.4:1);r<l&&(l=r,s=n.x,c=n.z,u=!0)}let d=Cn(e.config).exit;d&&_t(e,t)&&(s=d.x+d.ox*20,c=d.z+d.oz*20,u=!1);let f=Math.atan2(s-t.x,c-t.z),p=-1/0;for(let r of er){let i=t.heading+r,a=lr(e,t,i).d,o=a/tr*1.7+Math.cos(pt(f,i))*.8-Math.abs(r)*.12+mt(e)*.12;a<20&&(o-=(20-a)*.16),o>p&&(p=o,n.want=i)}let m=lr(e,t,t.heading),h=Math.max(t.speed,20);n.brake=m.d<h*.45&&t.speed>24,n.boost=!n.brake&&m.d>44&&t.energy>(n.skill===2?45:65),u&&Math.hypot(s-t.x,c-t.z)<36&&Math.abs(pt(f,t.heading))>.45&&(n.brake=!0,n.boost=!1),n.fire=!1;let g=t.weapons[t.slot];if(o){let r=Math.hypot(o.x-t.x,o.z-t.z),a=e.skiffs.some(e=>e.caught?.includes(t.id));if(g.kind===`nitro`&&a)n.fire=t.nitro<=0;else if(g.kind===`nitro`){let e=Math.abs(pt(Math.atan2(o.x-t.x,o.z-t.z),t.heading));n.fire=t.nitro<=0&&r<55&&e<.25,r<70&&(n.want=Math.atan2(o.x+o.vx*.4-t.x,o.z+o.vz*.4-t.z))}else if(g.kind===`forcefield`)n.fire=r<L.forcefield.blast*.9,r<50&&(n.want=Math.atan2(o.x-t.x,o.z-t.z));else if(g.kind===`shockwave`)n.fire=e.skiffs.some(n=>n.id!==t.id&&n.alive&&!n.under&&n.y-H(Cn(e.config),n.x,n.z)<1&&Math.hypot(n.x-t.x,n.z-t.z)<70);else if(g.kind===`burr`)n.fire=Math.abs(pt(Math.atan2(o.x-t.x,o.z-t.z),t.heading))>2.2&&r<32;else{let a=L[g.kind],s=a.speed?r/(a.speed+t.speed):0,c=Math.atan2(o.x+o.vx*s-t.x,o.z+o.vz*s-t.z)+(mt(e)-.5)*En[n.skill],l=pt(c,t.heading+t.aim),u=a.speed?(a.speed+t.speed)*a.life:90;!i.turret&&Math.abs(l)<.5&&r<u&&m.d>14&&(n.want=c),n.fire=Math.abs(l)<Tn[n.skill]*(g.kind===`seeker`?3:1)&&r<u}}if(!n.fire&&g.kind!==`burr`&&g.kind!==`shockwave`&&g.kind!==`nitro`&&g.kind!==`forcefield`)for(let r of e.drivers){if(r.owner===t.id||r.wait>0)continue;let e=Math.hypot(r.x-t.x,r.z-t.z),a=Math.atan2(r.x-t.x,r.z-t.z),o=pt(a,t.heading+t.aim);if(!(e>40||Math.abs(o)>.6)){!i.turret&&m.d>14&&(n.want=a),n.fire=Math.abs(o)<Tn[n.skill]*2;break}}n.hop=m.wake&&m.d<h*.32&&m.d>3,n.wall=!1;for(let r of e.skiffs){if(r.id===t.id||!r.alive||r.under>0)continue;let e=r.x-t.x,i=r.z-t.z,a=Math.hypot(e,i);if(a>60)continue;let o=Math.abs(pt(Math.atan2(e,i),t.heading)),s=Math.abs(pt(Math.atan2(-e,-i),r.heading));if(o>2.2||s<.9&&a<40){n.wall=!0;break}}!n.wall&&mt(e)<.04*(n.skill+1)&&(n.wall=!0),pr(e,t,o)}function pr(e,t,n){let r=t.brain;r.ult=!1;let i=P[t.hull].ult;if(i&&!r.passive){if(i===`flash`)r.ult=t.ult>=1&&t.flashT<=0&&e.phase===`play`&&e.skiffs.some(e=>e.id!==t.id&&e.alive&&!e.under&&Math.hypot(e.x-t.x,e.z-t.z)<F.flashR*.8);else if(i===`twister`)r.ult=t.ult>=1&&t.twist<=0&&!!n&&Math.hypot(n.x-t.x,n.z-t.z)<70&&e.phase===`play`;else if(i===`raid`)r.ult=t.ult>=1&&t.raid<=0&&e.phase===`play`&&e.skiffs.some(e=>e.id!==t.id&&e.alive);else if(i===`vacuum`){if(t.vacuum>0||t.ult<1||!n||e.phase!==`play`)return;let i=Math.hypot(n.x-t.x,n.z-t.z);r.ult=Math.abs(pt(Math.atan2(n.x-t.x,n.z-t.z),t.heading))>2.4&&i<80}else if(i===`spin`){if(t.spin>0){n&&(r.want=Math.atan2(n.x-t.x,n.z-t.z));return}r.ult=t.ult>=1&&!!n&&Math.hypot(n.x-t.x,n.z-t.z)<le.start+le.length*F.spinGrow&&e.phase===`play`}else if(i===`clones`)r.ult=t.clones<=0&&t.ult>=1&&!!n&&Math.hypot(n.x-t.x,n.z-t.z)<60&&e.phase===`play`;else if(i===`rings`){if(t.fans>0||t.ult<1||!n||e.phase!==`play`)return;let i=Math.hypot(n.x-t.x,n.z-t.z);r.ult=Math.abs(pt(Math.atan2(n.x-t.x,n.z-t.z),t.heading))>2.5&&i<90}else if(i===`whip`)r.ult=t.whip<=0&&t.whipAt<0&&t.ult>=1&&!!hr(e,t)&&e.phase===`play`;else if(i===`ray`){if(t.ray>0){n&&(r.want=Math.atan2(n.x+n.vx*.2-t.x,n.z+n.vz*.2-t.z)),r.brake=!1,r.wall=!1;return}r.ult=t.ult>=1&&!!n&&Math.hypot(n.x-t.x,n.z-t.z)<30&&e.phase===`play`}else if(t.under>0){if(r.fire=r.wall=r.hop=r.brake=!1,!n)return;let e=Math.hypot(n.x-t.x,n.z-t.z);e<40&&(r.want=Math.atan2(n.x+n.vx*.15-t.x,n.z+n.vz*.15-t.z)),r.ult=F.under-t.under>F.arm+.1&&e-P[n.hull].radius<F.radius*[.45,.6,.75][r.skill]}else r.ult=t.ult>=1&&!!n&&Math.hypot(n.x-t.x,n.z-t.z)<55&&e.phase===`play`}}function mr(e,t){let n=t.brain,r=e.projectiles.some(e=>{if(e.kind!==`shockwave`||e.owner===t.id)return!1;let n=L.shockwave.blast*Math.min(1,e.age/L.shockwave.life),r=Math.hypot(t.x-e.x,t.z-e.z)-n;return r>0&&r<10&&r<L.shockwave.blast-n+3})&&mt(e)<[0,.05,.25][n.skill];return e.tick>=n.nextThink&&(n.nextThink=e.tick+wn[n.skill],fr(e,t)),{turn:ft(-pt(n.want,t.heading)*3.5,-1,1),gas:!0,boost:n.boost&&!n.passive,brake:n.brake,fire:n.fire&&!n.passive,hop:(n.hop||r)&&!n.passive,cycle:!1,wall:!!n.wall&&!n.passive,ult:!!n.ult}}function hr(e,t){let n,r=1/0;for(let i of e.skiffs){if(i.id===t.id||!i.alive||i.under>0||i.ray>0||i.loop>=0||i.invuln>0||i.shoveT>0||Math.abs(i.y-t.y)>8)continue;let e=Math.hypot(i.x-t.x,i.z-t.z)-P[i.hull].radius;e<=F.whipR&&e<r&&(r=e,n=i)}return n}var gr=e=>e===1?-1:1;function _r(e,t,n,r,i,a,o){let s=i&&Math.min(3,Math.max(i,...[0,1].map(e=>r.filter(t=>t.team===e).length))),c=r.map(e=>({name:e.name,hull:e.hull,bot:!!e.bot,skill:a,team:e.team})),l=0;for(let e of[0,1])for(let t=r.filter(t=>t.team===e).length;t<s;t++,l++)c.push({name:o[l],hull:((r[0]?.hull??0)+l*3+1)%P.length,bot:!0,skill:a,team:e});return{seed:t,mode:e,arena:0,goal:n,players:c}}function vr(e,t=-1){let n=we(e.config.mode),r=n.ball.drop,i=n.carry&&t>=0?-gr(t)*n.field.l*.28:0;return{x:0,y:r,z:i,px:0,py:r,pz:i,vx:(mt(e)-.5)*8,vy:0,vz:0,holder:-1,heldT:0,last:-1,by:[-1,-1],range:0}}function yr(e,t){let{field:n}=we(e.config.mode),r=gr(t.team),[i,a]=[[0,.36],[-.42,.52],[.42,.52]][e.skiffs.filter(e=>e.team===t.team&&e.id<t.id).length%3];return[i*n.w*r,-a*n.l*r,r>0?0:Math.PI]}var br=(e,t)=>{let n=V[t.team].shades;return n[e.skiffs.filter(e=>e.team===t.team&&e.id<t.id).length%n.length]};function xr(e,t){let n=we(e.config.mode),r=e.ball,i=n.ball.gravity,a=-r.x,o=gr(t.team)*n.goal.z-r.z,s=Math.max(1,Math.hypot(a,o)),c=e.config.mode===`basketball`,l=c?n.goal.h-r.y:n.goal.h+n.ball.r+1.2-r.y,u=c?Math.max(1.5,1.05+2*l/s):Math.max(.8,(l+3)/s),d=Math.sqrt(i*s*s*(1+u*u)/(2*(s*u-l)));return{d:s,off:pt(Math.atan2(a,o),t.heading),slope:u,speed:d,need:(d-B.power.lo)/(B.power.hi-B.power.lo)}}function Sr(e,t){let n=e.ball;n.last=t.id,n.by[t.team]=t.id}function Cr(e,t,n){let r=e.ball,i=xr(e,t),{lo:a,hi:o}=B.power,s=t.heading,c=a+(o-a)*t.charge;e.config.mode===`basketball`?Math.abs(i.off)<B.drop.aim&&Math.abs(t.charge-i.need)<B.drop.power?(s+=i.off,c=i.speed):Math.abs(i.off)<.6&&(s+=i.off*.5):(Math.abs(i.off)<.35&&(s+=i.off*.35),t.charge>B.hook&&(s+=(mt(e)<.5?-1:1)*(.16+mt(e)*.2)));let l=c/Math.hypot(1,i.slope);r.holder=-1,r.range=i.d,r.vx=Math.sin(s)*l,r.vz=Math.cos(s)*l,r.vy=l*i.slope,t.grab=.5,n.push({type:`kick`,id:t.id,x:r.x,z:r.z,power:t.charge})}function wr(e,t,n,r){let i=we(e.config.mode),a=e.ball;if(t.grab=Math.max(0,t.grab-N),!a||e.phase!==`play`){t.charge=t.chargeT=0;return}if(i.carry){if(a.holder!==t.id){t.charge=t.chargeT=0;return}if(n.fire){t.chargeT+=N;let e=t.chargeT/B.sweep%2;t.charge=e<1?e:2-e}else t.chargeT>0&&(Cr(e,t,r),t.charge=t.chargeT=0);return}if(!n.fire||t.cooldown>0)return;let o=P[t.hull],s=a.x-t.x,c=a.y-(t.y+1),l=a.z-t.z,u=Math.hypot(s,c,l),d=(s*Math.sin(t.heading)+l*Math.cos(t.heading))/Math.max(1e-6,Math.hypot(s,l));if(u>o.radius+i.ball.r+B.kick.reach||d<.1)return;t.cooldown=B.kick.wait;let[f,p]=B.kick[e.config.mode],m=gr(t.team)*i.goal.z,h=ft(a.x,-i.goal.w*.6,i.goal.w*.6),g=pt(Math.atan2(h-a.x,m-a.z),t.heading),_=t.heading+(Math.abs(g)<.5?g*.6:0),v=f+Math.max(0,t.speed)*.45;a.vx=Math.sin(_)*v,a.vz=Math.cos(_)*v,a.vy=Math.max(a.vy*.3,0)+p,a.range=Math.hypot(a.x,m-a.z),Sr(e,t),t.touches++,r.push({type:`kick`,id:t.id,x:a.x,z:a.z,power:1})}function Tr(e,t,n){let r=e.ball;if(!r||r.holder<0||r.heldT<B.safe||e.phase!==`play`)return;let i=e.skiffs[r.holder];if(i.team===t.team)return;let a=mt(e)*Math.PI*2;r.holder=-1,r.vx=Math.sin(a)*7+t.vx*.45,r.vz=Math.cos(a)*7+t.vz*.45,r.vy=13,i.grab=B.fumbled,i.charge=i.chargeT=0,t.grab=.12,t.touches++,Sr(e,t),n.push({type:`steal`,id:t.id,from:i.id,x:r.x,z:r.z})}function Er(e,t,n,r,i,a){let o=e.x-t,s=e.y-n,c=e.z-r,l=Math.hypot(o,s,c);if(l>=i||l<1e-6)return 0;let u=o/l,d=s/l,f=c/l,p=-(e.vx*u+e.vy*d+e.vz*f);return e.x=t+u*i,e.y=n+d*i,e.z=r+f*i,p<=0?0:(e.vx+=u*p*(1+a),e.vy+=d*p*(1+a),e.vz+=f*p*(1+a),p)}var ei=(e,t,n)=>ft(e,Math.min(t,n),Math.max(t,n));function ti(e,t){let n=e.config.mode,{goal:r,ball:i}=Ce[n],a=t.z<0?-1:1,o=i.r+B.frame,s=r.z*a,c=(r.z+r.depth)*a,l=0,u=(e,n,r,i)=>{l=Math.max(l,Er(t,e,ei(t.y,n,r),i,o,.6))};switch(n){case`soccer`:{if(Math.abs(t.z)<=r.z){Math.abs(t.z)>r.z-o&&(u(-r.w,0,r.h,s),u(r.w,0,r.h,s),l=Math.max(l,Er(t,ei(t.x,-r.w,r.w),r.h,s,o,.6)));break}let e=r.w-i.r,n=Math.abs(t.z)-(r.z+r.depth-i.r);Math.abs(t.x)>e&&(t.x=ft(t.x,-e,e),t.vx*=-.2),t.y>r.h-i.r&&(t.y=r.h-i.r,t.vy=-Math.abs(t.vy)*.2),n>0&&(t.z-=n*a,t.vz*=-.15,t.vx*=.6);break}case`hockey`:if(l=Er(t,ei(t.x,-r.w,r.w),r.h,s,o,.5),t.y>r.h+i.r)break;for(let e of[-r.w,r.w])l=Math.max(l,Er(t,e,t.y,ei(t.z,s,c),o,.5));l=Math.max(l,Er(t,ei(t.x,-r.w,r.w),t.y,c,o,Math.abs(t.x)<r.w&&Math.abs(t.z)<Math.abs(c)?.1:.6));break;case`basketball`:{let e=t.x,n=t.z-s,i=Math.hypot(e,n);i>1e-6&&(l=Er(t,e/i*r.w,r.h,s+n/i*r.w,o,.5));let c=s+a*(r.w+1);l=Math.max(l,Er(t,ei(t.x,-8,8),ei(t.y,r.h-1,r.h+9),c,o,.6));break}case`football`:for(let e of[-r.w,r.w])u(e,r.h,B.uprights,s);l=Math.max(l,Er(t,ei(t.x,-r.w,r.w),r.h,s,o,.6)),l=Math.max(l,Er(t,0,ei(t.y,0,r.h),c,i.r+.8,.6))}return l}function ni(e,t){let n=e.config.mode,{goal:r,ball:i}=Ce[n],a=t.z<0?-1:1,o=Math.abs(t.z),s=t.pz*a,c=r.z,l=e=>s<=e&&o>e;switch(n){case`soccer`:return o>c+i.r*.6?a:0;case`hockey`:return l(c+i.r*.5)&&Math.abs(t.x)<r.w&&t.y<r.h?a:0;case`basketball`:return t.py>r.h&&t.y<=r.h&&Math.hypot(t.x,o-c)<r.w?a:0;case`football`:return l(c)&&Math.abs(t.x)<r.w&&t.y>r.h?a:0}}function ri(e,t,n){let r=we(e.config.mode),i=e.config.mode===`hockey`;for(let a of e.skiffs){let o=P[a.hull],s=t.x-a.x,c=i?0:t.y-(a.y+1),l=t.z-a.z,u=Math.hypot(s,c,l)||1e-6,d=o.radius+.5+r.ball.r;if(i&&a.y>1.2)continue;if(r.carry){if(u>d+.7||a.grab>0||e.phase!==`play`)continue;t.holder=a.id,t.heldT=0,t.last!==a.id&&a.touches++,Sr(e,a),n.push({type:`catch`,id:a.id,x:t.x,z:t.z});return}if(u>d)continue;let f=Math.hypot(s,c*.4,l)||1e-6,p=s/f,m=c*.4/f,h=l/f;t.x=a.x+s/u*d,t.z=a.z+l/u*d,i||(t.y=Math.max(r.ball.rest,a.y+1+c/u*d));let g=(a.vx-t.vx)*p+(a.vy-t.vy)*m+(a.vz-t.vz)*h;if(g<=0)continue;let _=g*(1.3+o.mass*.12);t.vx+=p*_,t.vy+=m*_+(i?0:g*.12),t.vz+=h*_,a.vx-=p*g*.1,a.vz-=h*g*.1,e.phase===`play`&&(t.range=Math.hypot(t.x,gr(a.team)*r.goal.z-t.z),g>6&&(t.last!==a.id&&a.touches++,n.push({type:`touch`,id:a.id,x:t.x,z:t.z,force:g})),Sr(e,a))}}function ii(e,t){let n=e.config.mode,r=Ce[n],i=e.ball,a=r.ball;if(i.px=i.x,i.py=i.y,i.pz=i.z,i.holder>=0){let n=e.skiffs[i.holder],r=P[n.hull].radius+a.r+1.1;i.heldT+=N,i.x=n.x+Math.sin(n.heading)*r,i.z=n.z+Math.cos(n.heading)*r,i.y=n.y+a.r+.3,i.vx=n.vx,i.vy=n.vy,i.vz=n.vz;for(let t of Cn(e.config).planes){let e=i.x*t.ox+i.z*t.oz-(t.d-a.r);e>0&&(i.x-=t.ox*e,i.z-=t.oz*e)}for(let r of e.skiffs)r.team!==n.team&&i.holder>=0&&Math.hypot(i.x-r.x,i.y-r.y-1,i.z-r.z)<P[r.hull].radius+a.r+.3&&Tr(e,r,t);if(i.holder>=0)return}i.x+=i.vx*N,i.z+=i.vz*N,i.y+=i.vy*N-.5*a.gravity*N*N,i.vy-=a.gravity*N;let o=1-(i.y<=a.rest+.02?a.roll:a.drag)*N;if(i.vx*=o,i.vz*=o,ri(e,i,t),i.holder>=0)return;let s=ti(e,i);if(s>0&&Math.hypot(i.vx,i.vz)<.5&&(i.vx+=(mt(e)-.5)*3,i.vz+=(mt(e)-.5)*3),s>4&&t.push({type:`bounce`,on:`frame`,x:i.x,z:i.z,force:s}),i.y<a.rest&&(i.y=a.rest,(s=-i.vy)>2.5?(i.vy=s*a.bounce,n===`football`&&(i.vx+=(mt(e)-.5)*s*.7,i.vz+=(mt(e)-.5)*s*.7),s>5&&t.push({type:`bounce`,on:`floor`,x:i.x,z:i.z,force:s})):i.vy=0),i.y>B.ceiling&&(i.y=B.ceiling,i.vy=-Math.abs(i.vy)*.5),!(n===`soccer`&&Math.abs(i.z)>r.goal.z-a.r-2&&Math.abs(i.x)<r.goal.w&&i.y<r.goal.h))for(let n of Cn(e.config).planes){let e=i.x*n.ox+i.z*n.oz-(n.d-a.r);e<=0||(i.x-=n.ox*e,i.z-=n.oz*e,(s=i.vx*n.ox+i.vz*n.oz)<=0||(i.vx-=n.ox*s*(1+a.wall),i.vz-=n.oz*s*(1+a.wall),s>5&&t.push({type:`bounce`,on:`wall`,x:i.x,z:i.z,force:s})))}let c=Math.hypot(i.vx,i.vy,i.vz);if(c>a.max&&(i.vx*=a.max/c,i.vy*=a.max/c,i.vz*=a.max/c),!r.carry)for(let t of e.skiffs){let e=t.x-i.x,n=t.z-i.z,r=Math.hypot(e,n)||1e-6,o=P[t.hull].radius+a.r;r<o&&Math.abs(t.y+1-i.y)<a.r&&(t.x+=e/r*(o-r),t.z+=n/r*(o-r))}let l=e.phase===`play`&&!e.predicting?ni(e,i):0;if(!l)return;let u=l>0?0:1,d=i.last<0||e.skiffs[i.last].team!==u,f=d?i.last:i.by[u],p=n===`football`?3:n===`basketball`?!d&&i.range>B.arc?3:2:1;e.score[u]+=p,d||(e.skiffs[f].points+=p),e.phase=`roundEnd`,e.phaseT=0,e.winner=u,t.push({type:`goal`,team:u,by:f,own:d,points:p,x:i.x,y:i.y,z:i.z})}var ai=[15,8,4],oi=[.24,.13,.08],si=[.55,.38,.3],ci=[30,38,46];function li(e,t){let n=e.ball,r=we(e.config.mode),i=r.ball.gravity,{w:a,l:o}=r.field,s=n.y>5?(n.vy+Math.sqrt(Math.max(0,n.vy*n.vy+2*i*(n.y-4))))/i:0,c=Math.max(s,ft(Math.hypot(n.x-t.x,n.z-t.z)/50,0,1.1));return{x:ft(n.x+n.vx*c*.9,3-a,a-3),z:ft(n.z+n.vz*c*.9,3-o,o-3)}}function ui(e,t){let n=t.brain,r=we(e.config.mode),i=e.ball,a=gr(t.team),o=a*r.goal.z,{w:s,l:c}=r.field,l=i.holder>=0?e.skiffs[i.holder]:null,u=li(e,t),d=e=>Math.hypot(u.x-e.x,u.z-e.z)+((e.z-u.z)*a>0&&!r.carry?18:0)+(e.brain?0:6),f=e.skiffs.filter(e=>e.team===t.team&&e!==t&&(d(e)<d(t)||d(e)===d(t)&&e.id<t.id)).length,p=u.x,m=u.z,h=!0,g=!1;if(n.fire=n.hop=!1,l===t){let r=xr(e,t),c=e.config.mode===`basketball`,l=(o-i.z)*a,u=c?ci[n.skill]:44;n.aiming||r.d<u&&l>9&&r.need>.04&&r.need<.9&&Math.abs(Math.atan2(i.x,l))<1.1?(!n.aiming&&Math.abs(r.off)<.16&&(n.aiming=!0,n.shot=(c?0:.1)+(mt(e)-.5)*2*oi[n.skill],n.stray=c?0:(mt(e)-.5)*2*si[n.skill]),p=0,m=o,g=!0,h=!1):(p=ft(t.x*.5,-s*.4,s*.4),m=o-a*(c?24:36))}else if(l&&l.team===t.team)p=(f%2?-1:1)*s*.5,m=ft(i.z+a*14,-c*.7,c*.7),h=!1;else if(f===0){if(l){let e=ft(Math.hypot(l.x-t.x,l.z-t.z)/55,0,.8);p=i.x+l.vx*e,m=i.z+l.vz*e}else if(r.carry)n.hop=i.y>5&&i.y<9&&i.vy<4&&Math.hypot(i.x-t.x,i.z-t.z)<7&&mt(e)<.2+n.skill*.25;else{let s=ft(u.x*.3,-r.goal.w*.5,r.goal.w*.5)-u.x,l=o-u.z,d=Math.hypot(s,l)||1,f=s/d,g=l/d,_=u.x-t.x,v=u.z-t.z,y=_*f+v*g,b=_*g-v*f,x=r.ball.r;if(y>0&&Math.abs(b)<x+2+y*.55)p=u.x-f*Math.min(y*.5,x+2),m=u.z-g*Math.min(y*.5,x+2);else{let e=b>0?-1:1;p=u.x-f*(x+11)+g*e*(x+(r.grip<1?9:5)),m=u.z-g*(x+11)-f*e*(x+(r.grip<1?9:5)),h=y<-15}let S=Math.hypot(i.x-t.x,i.z-t.z),C=Math.cos(t.heading)*a;n.fire=S<9&&(C>.35||C>-.1&&i.z*a<-c*.5)&&mt(e)<.35+n.skill*.3,n.hop=i.y>5.5&&i.y<11&&S<9&&C>0&&mt(e)<.2+n.skill*.25}}else f===1?(p=i.x*.4,m=ft(i.z-a*38,-c*.8,c*.8),h=!1,(t.z-m)*a>40&&(h=!0)):(p=(i.x>0?-1:1)*s*.5,m=ft(i.z-a*14,-c*.7,c*.7),h=!1);p=ft(p,4-s,s-4),m=ft(m,4-c,c-4),n.want=Math.atan2(p-t.x,m-t.z)+(g?n.stray:0);let _=Math.abs(pt(n.want,t.heading)),v=Math.hypot(p-t.x,m-t.z);n.brake=t.speed>(g?10:14)&&(g||_>.9&&v<34||!h&&v<9),n.boost=h&&!n.brake&&_<.3&&v>22&&t.energy>[70,45,25][n.skill]}function di(e,t){let n=t.brain,r=e.ball.holder===t.id;r||(n.aiming=!1),e.tick>=n.nextThink&&(n.nextThink=e.tick+ai[n.skill],ui(e,t));let i=n.aiming&&Math.abs(pt(n.want,t.heading))<.12,a=t.chargeT%(2*B.sweep)<B.sweep&&n.aiming&&t.charge>=ft(xr(e,t).need+n.shot,.03,.93),o=r?n.aiming&&(t.chargeT>0?!(a&&i):i):n.fire,s=n.hop;return n.hop=!1,{gas:!0,turn:ft(-pt(n.want,t.heading)*(3.5/Math.max(.5,P[t.hull].turn/2.7)),-1,1),boost:n.boost,brake:n.brake,fire:o,hop:s,cycle:!1,wall:!1}}var fi={turn:0,gas:!1,boost:!1,brake:!1,fire:!1,hop:!1,cycle:!1,wall:!1,ult:!1};function pi(e){let t=(e^0x5bd1e995)>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296},r=[...R];for(let e=r.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}return r}function mi(e){let t=pi(e.seed|0),n={config:e,rng:e.seed|0,nextId:1,tick:0,time:0,phase:`countdown`,phaseT:0,round:1,roundTime:0,shrink:1,winner:-1,skiffs:e.players.map((e,n)=>({id:n,name:e.name,hull:e.hull,color:t[n%t.length],brain:e.bot?{...function(e){return{skill:e,nextThink:0,want:0,boost:!1,brake:!1,fire:!1,hop:!1,wall:!1,aiming:!1,shot:0,stray:0}}(e.skill??1),passive:e.passive}:null,alive:!0,x:0,y:0,z:0,px:0,py:0,pz:0,heading:0,pheading:0,vx:0,vy:0,vz:0,speed:0,steer:0,aim:0,hp:1,energy:0,boosting:!1,boostLock:!1,invuln:0,padT:0,skimming:!1,weapons:[],slot:0,cooldown:0,heldHop:!1,heldCycle:!1,laying:!1,wallFuel:pe.fuel,wallWait:0,wallLock:!1,wx:0,wz:0,wakeDist:0,lastHitBy:-1,lastHitT:-99,respawnT:0,kills:0,deaths:0,rounds:0,team:e.team??-1,points:0,touches:0,charge:0,chargeT:0,dodged:!1,grab:0,loop:-1,loopT:0,loopLat:0,mercies:0,nitro:0,escaped:0,ult:0,under:0,heldUlt:!1,ray:0,fans:0,clones:0,whip:0,whipT:0,whipAt:-1,whipA:0,spin:0,vacuum:0,tunnel:0,caught:[],caughtAt:[],raid:0,raidSeed:0,twist:0,twisters:[],shoveT:0,shoveX:0,shoveZ:0,shoveBy:-1,flashT:0})),wakes:[],projectiles:[],pickups:[],drivers:[],holes:[],nextHole:0,ball:null,score:[0,0],clock:e.goal,overtime:!1};if(we(e.mode))for(let e of n.skiffs)e.color=br(n,e);return gi(n),n}function hi(e,t,n,r,i){t.x=t.px=n,t.z=t.pz=r,t.y=t.py=H(Cn(e.config),n,r),t.loop=-1,t.loopT=t.loopLat=0,t.heading=t.pheading=i,t.speed=P[t.hull].speed*.6,t.vx=Math.sin(i)*t.speed,t.vz=Math.cos(i)*t.speed,t.vy=0,t.alive=!0,t.hp=P[t.hull].hp,t.energy=60,t.steer=t.aim=0,t.nitro=0,t.under=0,t.ray=0,t.fans=0,t.clones=0,t.whip=0,t.whipT=0,t.whipAt=-1,t.spin=0,t.vacuum=0,t.tunnel=0,t.caught=[],t.caughtAt=[],t.shoveT=0,t.flashT=0,t.invuln=I.invuln,t.padT=0,t.cooldown=0,t.boosting=t.boostLock=t.skimming=t.laying=!1,t.wallFuel=pe.fuel,t.wallWait=0,t.wallLock=!1,t.weapons=[{kind:`pulse`,ammo:-1}],t.slot=0,t.lastHitBy=-1,t.lastHitT=-99,t.respawnT=0,t.charge=t.chargeT=t.grab=0,t.dodged=!1,t.brain&&(t.brain.nextThink=0,t.brain.want=i,t.brain.fire=t.brain.hop=t.brain.boost=t.brain.brake=t.brain.aiming=!1)}function gi(e,t=-1){let n=Cn(e.config);e.phase=`countdown`,e.phaseT=0,e.roundTime=0,e.shrink=1,e.winner=-1,e.wakes=[],e.projectiles=[],e.drivers=[],e.holes=[];for(let t of e.skiffs)t.ult=0,t.raid=0,t.twist=0,t.twisters=[];if(e.nextHole=e.time+ve.prepare+ve.countdown+_e.first,e.pickups=n.pickups.map(([t,n])=>({kind:_i(e),x:t,z:n,active:!0,timer:0})),we(e.config.mode)){e.ball=vr(e,t);for(let t of e.skiffs)hi(e,t,...yr(e,t)),t.speed=t.vx=t.vz=t.invuln=0,t.brain&&(t.brain.nextThink=e.tick+(ve.prepare+ve.countdown)*60+mt(e)*24);return}let r=e.skiffs.length,i=e.round*1.3;e.skiffs.forEach((t,a)=>{let o=i+a/r*Math.PI*2;n.platform?(hi(e,t,Math.sin(o)*11,Math.cos(o)*11,o),t.speed=t.vx=t.vz=0):hi(e,t,Math.sin(o)*n.spawnR[0],Math.cos(o)*n.spawnR[1],o+Math.PI*.62)})}function _i(e){let t=he.weights.reduce((e,[,t])=>e+t,0),n=mt(e)*t;for(let[e,t]of he.weights)if((n-=t)<0)return e;return`repair`}function vi(e,t,n,r,i,a,o){if(!t.alive||t.invuln>0||e.phase!==`play`||e.ball||t.under>0||t.ray>0||o!==`shockwave`&&i!==`fall`&&i!==`erupt`&&i!==`ray`&&i!==`ring`&&i!==`spin`&&i!==`vacuum`&&i!==`twister`&&i!==`shove`&&e.projectiles.some(e=>e.kind===`forcefield`&&e.owner===t.id&&!e.side)||(r>=0&&r!==t.id&&(t.lastHitBy=r,t.lastHitT=e.time),t.hp-=n*P[t.hull].armor,(e.predicting||e.config.safe&&!t.brain)&&(t.hp=Math.max(1,t.hp)),a.push({type:`hit`,id:t.id,by:r,amount:n,x:t.x,z:t.z}),t.hp>0))return;t.hp=0,t.alive=!1,t.deaths++,t.respawnT=I.respawn,t.boosting=t.skimming=t.laying=!1,t.whipAt>=0&&fo(e,t,a),t.ray=t.fans=t.clones=t.whip=t.whipT=t.spin=t.vacuum=t.tunnel=t.flashT=0;let s=t.caught;t.caught=[],t.caughtAt=[];for(let n of s){let r=e.skiffs[n];r?.alive&&r.nitro<=0&&vi(e,r,1e6,t.id,`vacuum`,a)}let c=r===t.id?-1:r;if(c<0&&e.time-t.lastHitT<ve.creditWindow&&(c=t.lastHitBy),c>=0){let t=e.skiffs[c];bi(e,t,1,a),t.alive&&(t.energy=Math.min(I.energyMax,t.energy+I.killEnergy),yi(t,I.killRepair))}a.push({type:`death`,id:t.id,by:c,cause:i,x:t.x,z:t.z}),i!==`fall`&&xi(e,t)}function yi(e,t){e.hp=Math.min(P[e.hull].hp,e.hp+t*P[e.hull].armor)}function bi(e,t,n,r){let i=t.kills;t.kills+=n,e.config.mode===`escape`&&i<e.config.goal&&t.kills>=e.config.goal&&r.push({type:`cleared`,id:t.id})}function xi(e,t){if(e.ball)return;let n=Cn(e.config),r=mt(e)<.5?-1:1,i=t.heading+r*Math.PI/2,a=t.x+Math.sin(i)*2.6,o=t.z+Math.cos(i)*2.6,s=rn(n,a,o,.6,e.shrink);s&&(a=s.x,o=s.z),e.drivers.push({id:e.nextId++,owner:t.id,x:a,z:o,px:a,pz:o,y:H(n,a,o),heading:i,wait:I.driverDelay,t:I.driverLife,turnT:0,ox:t.x,oz:t.z})}function Si(e,t,n,r){if(n<0||n===t.owner||!e.drivers.includes(t))return;e.drivers=e.drivers.filter(e=>e!==t);let i=e.skiffs[n];i.mercies++,bi(e,i,I.mercyKill,r),i.alive&&(yi(i,I.mercyRepair),i.energy=I.energyMax),r.push({type:`mercy`,by:n,of:t.owner,x:t.x,z:t.z})}function Ci(e,t){let n=Cn(e.config);if(n.sinkholes&&!e.config.safe&&(e.holes=e.holes.filter(t=>e.time<t.gone),e.phase===`play`)){if(e.time>=e.nextHole){let[r,i]=_e.every;if(e.nextHole=e.time+r+mt(e)*(i-r),e.holes.length<_e.max)for(let r=0;r<30;r++){let r=_e.r[0]+mt(e)*(_e.r[1]-_e.r[0]),i=(mt(e)*2-1)*n.reach,a=(mt(e)*2-1)*n.reach;if(!wi(e,i,a,r))continue;let o=e.time;e.holes.push({id:e.nextId++,x:i,z:a,r,warn:o,opens:o+_e.warn,closes:o+_e.warn+_e.open,gone:o+_e.warn+_e.open+_e.close}),t.push({type:`sinkhole`,x:i,z:a,r});break}}for(let r of e.holes){let i=cn(r,e.time);if(!(i<=0))for(let a of e.skiffs)!a.alive||a.loop>=0||a.under>0||a.y-H(n,a.x,a.z)>.4||Math.hypot(a.x-r.x,a.z-r.z)>i-.6||(a.invuln=0,vi(e,a,1e6,-1,`fall`,t))}}}function wi(e,t,n,r){let i=Cn(e.config);if(!en(i,t,n)||nn(i,t,n)>-(r+6)||i.platform&&Math.hypot(t,n)<i.platform.r+i.platform.run+r+8||i.exit&&Math.hypot(t-i.exit.x,n-i.exit.z)<70||i.tubes?.some(e=>gt(t,n,e.ax,e.az,e.bx,e.bz)<e.hw+r+6))return!1;for(let e=0;e<=8;e++){let a=e/8*Math.PI*2,o=e?r+4:0;if(H(i,t+Math.sin(a)*o,n+Math.cos(a)*o)>0)return!1}return i.pylons.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+r+4)||i.pads.some(e=>Math.hypot(e.x-t,e.z-n)<r+8)||i.pickups.some(([e,i])=>Math.hypot(e-t,i-n)<r+4)?!1:!e.holes.some(e=>Math.hypot(e.x-t,e.z-n)<e.r+r+20)}function Ti(e,t){if(e.drivers.length)for(let n of e.skiffs){if(!n.alive||n.loop>=0||n.under>0)continue;let r=P[n.hull].radius+.8;for(let i of e.drivers.slice())i.wait<=0&&i.owner!==n.id&&Math.abs(n.y-i.y)<1.6&&Math.hypot(i.x-n.x,i.z-n.z)<r&&Si(e,i,n.id,t)}}function Ei(e,t){if(!e.drivers.length)return;let n=Cn(e.config);e.drivers=e.drivers.filter(r=>{if(r.px=r.x,r.pz=r.z,r.wait>0)return(r.wait-=.016666666666666666)<=0&&t.push({type:`eject`,id:r.owner,driver:r.id,x:r.x,z:r.z}),!0;if((r.t-=.016666666666666666)<=0)return t.push({type:`burnout`,of:r.owner,x:r.x,z:r.z}),!1;if((r.turnT-=.016666666666666666)<=0){r.turnT=.15+mt(e)*.35;let t=Math.atan2(r.ox-r.x,r.oz-r.z);r.heading=Math.hypot(r.ox-r.x,r.oz-r.z)>I.driverRange?t+(mt(e)-.5)*1.6:mt(e)*Math.PI*2}r.x+=Math.sin(r.heading)*I.driverSpeed*N,r.z+=Math.cos(r.heading)*I.driverSpeed*N;let i=rn(n,r.x,r.z,.6,e.shrink);i&&(r.x=i.x,r.z=i.z,r.heading+=Math.PI*(.6+mt(e)*.8));for(let e of n.pylons){let t=r.x-e.x,n=r.z-e.z,i=Math.hypot(t,n)||1e-6;i<e.r+.6&&(r.x=e.x+t/i*(e.r+.6),r.z=e.z+n/i*(e.r+.6))}return r.y=H(n,r.x,r.z),!0})}function ea(e,t,n,r,i,a,o,s){return e.drivers.filter(e=>e.wait<=0&&e.owner!==t&&Math.abs(e.y+1-o)<2.4&&gt(e.x,e.z,n,r,i,a)<s).sort((e,t)=>Math.hypot(e.x-n,e.z-r)-Math.hypot(t.x-n,t.z-r))}function ta(e,t,n,r,i){let a=new Map;e.wakes=e.wakes.filter(e=>gt(t,n,e.ax,e.az,e.bx,e.bz)>r||(a.set(e.owner,(a.get(e.owner)??0)+1),!1));for(let[e,r]of a)i.push({type:`breakWake`,owner:e,x:t,z:n,n:r})}function na(e,t,n,r,i,a){let o=L[r];a.push({type:`explode`,x:t,z:n,r:o.blast,kind:r});for(let r of e.drivers.slice())r.wait<=0&&Math.hypot(r.x-t,r.z-n)<o.blast+.6&&Si(e,r,i,a);for(let r of e.skiffs){let s=Math.hypot(r.x-t,r.z-n)-P[r.hull].radius;r.alive&&!r.under&&r.id!==i&&s<o.blast&&vi(e,r,o.damage*(1-.6*ft(s/o.blast,0,1)),i,`weapon`,a)}}var ra=new Set([`pulse`,`seeker`,`lance`,`burr`,`forcefield`]);function ia(e,t,n){let r=Cn(e.config),i=Math.min(1,(F.cloneTime-t.clones)/F.cloneSplit),a=n*F.cloneSide*(1-(1-i)**3),o=Math.cos(t.heading),s=-Math.sin(t.heading);for(let n of[1,.66,.33,0]){let i=t.x+o*a*n,c=t.z+s*a*n;if(en(r,i,c,e.shrink))return[i,c]}return[t.x,t.z]}function aa(e,t,n){if(t.clones>0&&ra.has(t.weapons[t.slot].kind)){let r=[t.x,t.z,t.px,t.pz],i=[[-1,...ia(e,t,-1)],[1,...ia(e,t,1)]];for(let[r,a,o]of i)t.x=t.px=a,t.z=t.pz=o,oa(e,t,n,r);[t.x,t.z,t.px,t.pz]=r}oa(e,t,n)}function oa(e,t,n,r=0){let i=r!==0,a=t.weapons[t.slot],o=L[a.kind],s=t.heading+t.aim,c=Math.sin(s),l=Math.cos(s),u=t.x+c*2.4,d=t.z+l*2.4;i||(t.cooldown=o.cooldown);let f=Cn(e.config),p=(n,r=0,i=o.speed,s=-1)=>{let c=u+Math.cos(n)*r,l=d-Math.sin(n)*r;e.projectiles.push({id:e.nextId++,owner:t.id,kind:a.kind,x:c,z:l,y:t.y+.9,px:t.x,pz:t.z,vx:Math.sin(n)*(i+t.speed),vz:Math.cos(n)*(i+t.speed),vy:0,life:o.life,age:0,target:s})};switch(a.kind){case`pulse`:p(s,.8),p(s,-.8);break;case`seeker`:p(s,0,o.speed,da(e,t));break;case`burr`:e.projectiles.push({id:e.nextId++,owner:t.id,kind:`burr`,x:t.x-Math.sin(t.heading)*4,z:t.z-Math.cos(t.heading)*4,y:H(f,t.x-Math.sin(t.heading)*4,t.z-Math.cos(t.heading)*4)+.6,px:t.x,pz:t.z,vx:0,vz:0,vy:0,life:o.life,age:0,target:-1});break;case`nitro`:t.nitro=o.life;break;case`forcefield`:e.projectiles=e.projectiles.filter(e=>e.kind!==`forcefield`||e.owner!==t.id||(e.side??0)!==r),e.projectiles.push({id:e.nextId++,owner:t.id,kind:`forcefield`,x:t.x,z:t.z,y:t.y+.9,px:t.x,pz:t.z,vx:0,vz:0,vy:0,life:o.life,age:0,target:-1,...i?{side:r}:{}});break;case`railgun`:{let n=da(e,t),r=e.skiffs[n];if(!(r&&Math.hypot(r.x-t.x,r.z-t.z)<o.blast&&ua(f,t.x,t.z,r.x,r.z))){t.cooldown=.25;return}e.projectiles.push({id:e.nextId++,owner:t.id,kind:`railgun`,x:t.x,z:t.z,y:t.y+.9,px:t.x,pz:t.z,vx:0,vz:0,vy:0,life:o.life,age:0,target:n});break}case`shockwave`:e.projectiles.push({id:e.nextId++,owner:t.id,kind:`shockwave`,x:t.x,z:t.z,y:.2,px:t.x,pz:t.z,vx:0,vz:0,vy:0,life:o.life,age:0,target:-1});break;case`lance`:{let r=t.x,i=t.z,a=c,s=l,f=sa,p=u,m=d,h=new Set([t.id]);for(let c=0;c<2&&f>1;c++){let c=ca(e,r,i,a,s,f,h,t.y+.9);n.push({type:`beam`,id:t.id,ax:p,az:m,bx:c.x,bz:c.z});for(let a of ea(e,t.id,r,i,c.x,c.z,t.y+.9,1.2))Si(e,a,t.id,n);if(c.car&&(vi(e,c.car,o.damage,t.id,`weapon`,n),h.add(c.car.id)),!c.nx&&!c.nz)break;let l=a*c.nx+s*c.nz;a-=2*l*c.nx,s-=2*l*c.nz,f-=c.d,r=c.x+c.nx*.1,i=c.z+c.nz*.1,p=c.x,m=c.z}}}n.push({type:`fire`,id:t.id,kind:a.kind,x:u,z:d,...i?{echo:i}:{}}),i||a.kind!==`pulse`&&--a.ammo<=0&&(t.weapons.splice(t.slot,1),t.slot=t.weapons.length-1,n.push({type:`empty`,id:t.id}))}var sa=260;function ca(e,t,n,r,i,a,o,s){let c=Cn(e.config),l=e.shrink,u=a,d=0,f=0,p=null,m=t+r*a,h=n+i*a;for(let e of c.edges){let r=ht(t,n,m,h,e.ax*l,e.az*l,e.bx*l,e.bz*l);r>=0&&r*a<u&&(u=r*a,d=-e.ox,f=-e.oz,p=null)}let g=c.exit;if(g){let e=ht(t,n,m,h,g.ax,g.az,g.bx,g.bz);e>=0&&e*a<u&&(u=e*a,d=-g.ox,f=-g.oz,p=null)}let _=(e,a,o)=>{let s=e-t,c=a-n,l=s*r+c*i;if(l<0)return 1/0;let u=s*s+c*c-l*l;return u<o*o?l-Math.sqrt(o*o-u):1/0};for(let e of c.pylons){let a=_(e.x,e.z,e.r);if(a<u){u=a;let o=t+r*a,s=n+i*a,c=Math.hypot(o-e.x,s-e.z)||1;d=(o-e.x)/c,f=(s-e.z)/c,p=null}}for(let a of e.skiffs){if(!a.alive||a.under>0||o.has(a.id)||Math.abs(a.y+.9-s)>5)continue;let e=_(a.x,a.z,P[a.hull].radius+.7);if(e<u){u=e;let o=t+r*e,s=n+i*e,c=Math.hypot(o-a.x,s-a.z)||1;d=(o-a.x)/c,f=(s-a.z)/c,p=a}}let v=la(e,t,n,Math.atan2(r,i),u);return v<u-.5&&(u=v,d=f=0,p=null),{x:t+r*Math.max(0,u),z:n+i*Math.max(0,u),d:Math.max(0,u),nx:d,nz:f,car:p}}function la(e,t,n,r,i){let a=e.wakes;e.wakes=[];let{d:o}=cr(e,-1,t,n,r,i);return e.wakes=a,o}function ua(e,t,n,r,i){let a=Math.hypot(r-t,i-n)||1;return an(e,t,n,(r-t)/a,(i-n)/a,a)<a-.5?!1:!e.pylons.some(e=>gt(e.x,e.z,t,n,r,i)<e.r)}function da(e,t){let n=-1,r=1/0;for(let i of e.skiffs){if(i.id===t.id||!i.alive||i.under>0)continue;let e=Math.hypot(i.x-t.x,i.z-t.z),a=Math.abs(pt(Math.atan2(i.x-t.x,i.z-t.z),t.heading));a<1.2&&e*(1+a)<r&&(r=e*(1+a),n=i.id)}return n}function fa(e,t){let n=0,r=fe.range;for(let i of e.skiffs){if(i.id===t.id||!i.alive||i.under>0)continue;let e=Math.hypot(i.x-t.x,i.z-t.z),a=e/150,o=pt(Math.atan2(i.x+i.vx*a-t.x,i.z+i.vz*a-t.z),t.heading);e<r&&Math.abs(o)<fe.arc&&(r=e,n=o)}t.aim+=ft(n-t.aim,-fe.slew*N,fe.slew*N)}function pa(e,t,n,r){let i=-(e.vx*t+e.vz*n);if(i<=0)return;let a=Math.hypot(e.vx,e.vz),o=i/Math.max(a,1)>.45;e.vx+=t*i*(o?1.5:1.02),e.vz+=n*i*(o?1.5:1.02);let s=Math.atan2(e.vx,e.vz);e.heading+=pt(s,e.heading)*(o?.8:.35),o?(e.speed*=.6,r.push({type:`crash`,id:e.id,x:e.x-t*1.7,z:e.z-n*1.7,force:i})):r.push({type:`scrape`,id:e.id,x:e.x-t*1.7,z:e.z-n*1.7})}function ma(e,t,n){let r=Cn(e.config),i=P[t.hull].radius,a=rn(r,t.x,t.z,i,e.shrink);a&&(t.x=a.x,t.z=a.z,pa(t,a.nx,a.nz,n));let o=r.exit;if(o&&!_t(e,t)){let e=o.bx-o.ax,r=o.bz-o.az,a=ft(((t.x-o.ax)*e+(t.z-o.az)*r)/(e*e+r*r),0,1),s=o.ax+e*a,c=o.az+r*a;if(Math.hypot(t.x-s,t.z-c)<i){let e=-o.ox,r=-o.oz;t.x=s+e*i,t.z=c+r*i,pa(t,e,r,n)}}if(e.config.mode===`hockey`){let e=we(`hockey`).goal,r=t.z<0?-1:1,a=ft(t.x,-e.w,e.w),o=ft(t.z,r>0?e.z:-e.z-e.depth,r>0?e.z+e.depth:-e.z),s=t.x-a,c=t.z-o;if(t.y<e.h&&Math.hypot(s,c)<i){!s&&!c&&(o=r*e.z,c=-r);let l=Math.hypot(s,c);t.x=a+s/l*i,t.z=o+c/l*i,pa(t,s/l,c/l,n)}}for(let e of r.pylons){let r=t.x-e.x,a=t.z-e.z,o=Math.hypot(r,a)||1e-6,s=e.r+i;o<s&&(t.x=e.x+r/o*s,t.z=e.z+a/o*s,pa(t,r/o,a/o,n))}}function ha(e,t,n){if(t.skimming=!1,t.nitro>0)return;let r=Math.sin(t.heading),i=Math.cos(t.heading),a=t.x+r*I.nose,o=t.z+i*I.nose,s=2,c=null;for(let n of e.wakes){if(n.owner===t.id||!un(n,t.y+.6))continue;let e=ht(t.px,t.pz,a,o,n.ax,n.az,n.bx,n.bz);if(e>=0&&e<s&&(s=e,c=n),!t.skimming&&n.owner!==t.id&&gt(t.x,t.z,n.ax,n.az,n.bx,n.bz)<I.skimRange){let e=Math.hypot(n.bx-n.ax,n.bz-n.az)||1;t.skimming=Math.abs((r*(n.bx-n.ax)+i*(n.bz-n.az))/e)>.86}}if(!c)return;let l=Math.hypot(c.bx-c.ax,c.bz-c.az)||1,u=(c.bx-c.ax)/l,d=(c.bz-c.az)/l,f=d,p=-u;(t.px-c.ax)*f+(t.pz-c.az)*p<0&&(f=-f,p=-p);let m=Math.max(Math.hypot(t.vx,t.vz),1),h=ft(-(t.vx*f+t.vz*p)/m,0,1),g=t.px+(a-t.px)*s,_=t.pz+(o-t.pz)*s,v=`wake`;if(h<pe.glance){let r=t.vx*u+t.vz*d>=0?1:-1;t.x=t.px+u*r*m*N*.95+f*.12,t.z=t.pz+d*r*m*N*.95+p*.12,t.vx=u*r*m,t.vz=d*r*m;let i=Math.atan2(u*r+f*.06,d*r+p*.06);t.heading+=pt(i,t.heading)*.5,n.push({type:`scrape`,id:t.id,x:g,z:_}),vi(e,t,pe.scrapeDps*N,c.owner,v,n);return}let y=pe.crashDamage*h*P[t.hull].crash;n.push({type:`crash`,id:t.id,x:g,z:_,force:m}),vi(e,t,y,c.owner,v,n),ta(e,g,_,3.4,n),t.speed*=.55}function ga(e,t){for(let n of e.wakes)n.owner===t.id&&!n.loose&&(n.loose=!0,n.dies=e.time+(n.dies-e.time)/pe.retract)}function _a(e,t,n){n||(t.wallLock=!1);let r=Cn(e.config),i=t.x-Math.sin(t.heading)*I.tail,a=t.z-Math.cos(t.heading)*I.tail;if(!n||t.wallLock||t.wallFuel<=0||t.loop>=0||t.y-H(r,i,a)>pe.height){t.laying&&(ga(e,t),t.wallWait=pe.refillDelay),t.laying=!1,(t.wallWait=Math.max(0,t.wallWait-.016666666666666666))<=0&&(t.wallFuel=Math.min(pe.fuel,t.wallFuel+pe.fuel/pe.refillTime*N));return}if(t.wallFuel-=N,t.wallFuel<=1e-9&&(t.wallFuel=0,t.wallLock=!0),!t.laying){t.laying=!0,t.wx=i,t.wz=a;return}let o=Math.hypot(i-t.wx,a-t.wz);o<pe.step||(e.wakes.push({id:e.nextId++,owner:t.id,ax:t.wx,az:t.wz,bx:i,bz:a,ay:H(r,t.wx,t.wz),by:H(r,i,a),d:t.wakeDist,born:e.time,dies:e.time+pe.life}),t.wakeDist+=o,t.wx=i,t.wz=a)}function va(e,t,n,r){let i=Cn(e.config).loops[t.loop],a=P[t.hull];t.speed=Math.max(21.6,t.speed-I.gravity*.35*Math.sin(t.loopT)*N),t.loopT+=t.speed/i.r*N,t.steer+=(0-t.steer)*Math.min(1,14*N),t.energy=Math.min(I.energyMax,t.energy+I.energyRegen*N);let o=t.loopT>=Math.PI*2,s=xt(i,o?Math.PI*2:t.loopT,t.loopLat);t.x=s.x,t.z=s.z,t.y=s.y,t.vx=Math.sin(t.heading)*t.speed,t.vz=Math.cos(t.heading)*t.speed,t.vy=0,t.heldHop=n.hop,t.heldCycle=n.cycle,t.laying=!1,o&&(t.loop=-1,t.loopT=0,t.y=H(Cn(e.config),t.x,t.z),t.padT=I.padTime*.6,t.speed=Math.max(t.speed,a.speed),r.push({type:`land`,id:t.id,x:t.x,z:t.z})),n.fire&&t.cooldown<=0&&e.phase===`play`&&aa(e,t,r)}function ya(e,t,n,r){let i=P[t.hull],a=we(e.config.mode),o=Cn(e.config);if(t.px=t.x,t.py=t.y,t.pz=t.z,t.pheading=t.heading,t.invuln=Math.max(0,t.invuln-N),t.cooldown=Math.max(0,t.cooldown-N),t.padT=Math.max(0,t.padT-N),e.config.safe&&!t.brain&&yi(t,I.safeRepair*N),(t.loop>=0||t.shoveT>0)&&t.caught.length&&so(e,t,r),t.loop>=0){va(e,t,n,r);return}if(t.shoveT>0){no(e,t,r);return}let s=H(o,t.x,t.z);a||ba(e,t,n,t.y>s+.05,r);let c=t.y>s+.05&&t.ray<=0,l=e.config.steer?e.config.steer===`sharp`:!!n.sharp,u=ft(n.turn,-1,1),d=Math.abs(u)<Math.abs(t.steer)||u*t.steer<0;t.steer+=(u-t.steer)*Math.min(1,(t.brain||l?I.steerSharp:d?I.steerOut:I.steerIn)*N),t.boosting=!1;let f=ft(Math.abs(t.speed)/12,.3,1);t.heading-=t.steer*i.turn*f*(a?.8:1)*(n.brake?1.35:t.boosting?.82:1)*(c?i.airTurn:1)*N,t.boosting?(t.energy-=I.boostDrain*N,t.energy<=0&&(t.energy=0,t.boostLock=!0)):t.energy+=I.energyRegen*N,t.skimming&&(t.energy+=I.skimRegen*N),t.energy=Math.min(t.energy,I.energyMax),t.boostLock&&t.energy>14&&(t.boostLock=!1);let p=t.under>0?F.underSpeed:t.ray>0?F.raySpeed:1,m=i.speed*(a?a.pace/re:1)*p;t.nitro=Math.max(0,t.nitro-N);let h=t.nitro>0?m*L.nitro.speed:t.padT>0?m*I.padMul:n.gas?m*(t.boosting?I.boostMul:n.brake?I.brakeMul:1):n.brake&&!c?-B.reverse:0,g=n.gas||n.brake?I.decel:I.coast;t.speed+=ft(h-t.speed,-g*N,(t.nitro>0?4:t.padT>0?2.5:p)*i.accel*(a?1/(re*1.3):1)*N);let _=Math.min(1,i.grip*(a?.grip??o.grip??1)*(c?.4:1)*N);t.vx+=(Math.sin(t.heading)*t.speed-t.vx)*_,t.vz+=(Math.cos(t.heading)*t.speed-t.vz)*_,t.x+=t.vx*N,t.z+=t.vz*N;let v=ln(o,t.x,t.z,t.y);if(v&&(t.x=t.px,t.z=t.pz,pa(t,v.nx,v.nz,r),!t.alive))return;n.hop&&!t.heldHop&&!t.under&&!t.ray&&(c?a&&!t.dodged&&(t.dodged=!0,t.vy=Math.max(t.vy,B.dodge.lift),t.vx+=Math.sin(t.heading)*B.dodge.push,t.vz+=Math.cos(t.heading)*B.dodge.push,t.speed=Math.min(t.speed+B.dodge.push,i.speed*I.boostMul),r.push({type:`dodge`,id:t.id,x:t.x,z:t.z})):(t.vy=Math.max(t.vy,0)+i.hopSpeed,t.dodged=!1,r.push({type:`hop`,id:t.id,x:t.x,z:t.z}))),t.heldHop=n.hop;let y=H(o,t.x,t.z);t.vy-=I.gravity*i.gravity*N;let b=t.y+t.vy*N;if(t.ray>0?(t.vy=0,t.y=Math.max(y,t.y+(y+F.rayLift-t.y)*Math.min(1,5*N))):y>=b?(c&&t.vy<-4&&r.push({type:`land`,id:t.id,x:t.x,z:t.z}),t.vy=c?0:ft((y-t.y)/N,-40,24),t.y=y):t.y=b,n.cycle&&!t.heldCycle&&(a||t.weapons.length>1)&&(t.slot=(t.slot+1)%t.weapons.length,r.push({type:`cycle`,id:t.id})),t.heldCycle=n.cycle,i.turret&&!a&&!t.under&&!t.spin&&fa(e,t),!a&&!t.under&&ha(e,t,r),!t.alive||(ma(e,t,r),!t.alive))return;let x=t.y-H(o,t.x,t.z)<.3;if(x&&t.speed>=24&&!t.under){let e=dn(o,t.px,t.pz,t.x,t.z,t.heading);if(e){let n=o.loops[e.i];t.loop=e.i,t.loopT=0,t.loopLat=e.lat,t.heading=t.pheading=n.heading,t.laying=!1,r.push({type:`pad`,id:t.id});return}}for(let e of o.pads)t.padT<=0&&x&&Math.hypot(t.x-e.x,t.z-e.z)<5&&Math.cos(pt(t.heading,e.heading))>.3&&(t.padT=I.padTime,r.push({type:`pad`,id:t.id}));if(a)wr(e,t,n,r);else{for(let n of e.pickups)n.active&&!t.under&&Math.hypot(t.x-n.x,t.z-n.z)<he.radius&&Math.abs(t.y-H(o,n.x,n.z))<4&&(n.active=!1,n.timer=he.respawnMin+mt(e)*(he.respawnMax-he.respawnMin),_o(t,n.kind),r.push({type:`pickup`,id:t.id,kind:n.kind,x:n.x,z:n.z}));e.config.mode===`escape`&&o.exit&&e.phase===`play`&&!t.under&&_t(e,t)&&(t.x-o.exit.x)*o.exit.ox+(t.z-o.exit.z)*o.exit.oz>9?Eo(e,t,r):(_a(e,t,n.wall&&!t.under),n.fire&&t.cooldown<=0&&e.phase===`play`&&!t.under&&aa(e,t,r))}}function ba(e,t,n,r,i){let a=!!n.ult&&!t.heldUlt,o=P[t.hull].ult;if(t.heldUlt=!!n.ult,o&&!(t.raid>0||t.twist>0)){if(t.flashT>0){let n=t.flashT;t.flashT=Math.max(0,t.flashT-N),Math.ceil(n/F.flashEvery-1e-6)!==Math.ceil(t.flashT/F.flashEvery-1e-6)&&t.flashT>1e-6&&to(e,t,i)}else if(t.vacuum>0)t.vacuum=Math.max(0,t.vacuum-N),so(e,t,i),t.vacuum<=0&&(t.tunnel=0,i.push({type:`vacuumOff`,id:t.id,x:t.x,z:t.z}));else if(t.caught.length)so(e,t,i);else if(t.spin>0){t.spin=Math.max(0,t.spin-N);let n=t.pheading+t.aim;t.aim=pt(t.aim+F.spinRate*N,0),lo(e,t,n,i),t.spin<=0&&(t.aim=0,i.push({type:`spinOff`,id:t.id,x:t.x,z:t.z}))}else if(t.whip>0||t.whipAt>=0)t.whip=Math.max(0,t.whip-N),t.whipAt>=0?(t.whipT=Math.max(0,t.whipT-N),t.whipT<=0&&fo(e,t,i)):t.whip>0&&uo(e,t,i),t.whip<=0&&t.whipAt<0&&i.push({type:`whipOff`,id:t.id,x:t.x,z:t.z});else if(t.clones>0)t.clones=Math.max(0,t.clones-N),t.clones<=0&&i.push({type:`clonesOff`,id:t.id,x:t.x,z:t.z});else if(t.fans>0){let n=t.fans;t.fans=Math.max(0,t.fans-N),(Math.ceil(n/F.ringEvery-1e-6)!==Math.ceil(t.fans/F.ringEvery-1e-6)||n===F.ringTime)&&po(e,t)}else if(t.ray>0)t.ray=Math.max(0,t.ray-N),ho(e,t,i),t.ray<=0&&i.push({type:`rayOff`,id:t.id,x:t.x,z:t.z});else if(t.under>0)t.under=Math.max(0,t.under-N),(a&&F.under-t.under>=F.arm||t.under<=0)&&go(e,t,i);else if(e.phase===`play`&&(t.ult=Math.min(1,t.ult+N/F.charge),!(!a||t.ult<1))){if(o===`flash`)t.ult=0,t.flashT=eo(),to(e,t,i);else if(o===`twister`){t.ult=0,t.twist=F.twistTime;let e=F.twistCount;t.twisters=Array.from({length:e},(n,r)=>{let i=t.heading+r/e*Math.PI*2;return{x:t.x,z:t.z,vx:Math.sin(i)*F.twistSpeed,vz:Math.cos(i)*F.twistSpeed,r:F.twistR[0]}}),i.push({type:`twistOn`,id:t.id,x:t.x,z:t.z})}else o===`raid`?(t.ult=0,t.raid=xa(),t.raidSeed=Math.floor(mt(e)*2**31),i.push({type:`raidOn`,id:t.id,x:t.x,z:t.z})):o===`vacuum`?(t.ult=0,t.vacuum=F.vacTime,i.push({type:`vacuumOn`,id:t.id,x:t.x,z:t.z})):o===`whip`?(t.ult=0,t.whip=F.whipTime,t.whipAt=-1,i.push({type:`whipOn`,id:t.id,x:t.x,z:t.z}),uo(e,t,i)):o===`spin`?(t.ult=0,t.spin=F.spinTime,i.push({type:`spinOn`,id:t.id,x:t.x,z:t.z})):o===`clones`?(t.ult=0,t.clones=F.cloneTime,i.push({type:`clonesOn`,id:t.id,x:t.x,z:t.z})):o===`rings`?(t.ult=0,t.fans=F.ringTime,i.push({type:`fansOn`,id:t.id,x:t.x,z:t.z})):o===`ray`?(t.ult=0,t.ray=F.rayTime,t.laying&&(ga(e,t),t.wallWait=pe.refillDelay),t.laying=!1,i.push({type:`rayOn`,id:t.id,x:t.x,z:t.z})):r||(t.ult=0,t.under=F.under,t.laying&&(ga(e,t),t.wallWait=pe.refillDelay),t.laying=!1,t.nitro=0,e.projectiles=e.projectiles.filter(e=>e.owner!==t.id||e.kind!==`forcefield`&&e.kind!==`railgun`),i.push({type:`burrow`,id:t.id,x:t.x,z:t.z}))}}}var xa=()=>(F.raidWaves-1)*F.raidGap+F.raidFall+N,Sa=new Map;function Ca(e){let t=Sa.get(e.name);if(t===void 0){let n=0;for(let t=-e.reach;t<e.reach;t+=10)for(let r=-e.reach;r<e.reach;r+=10)en(e,t,r)&&nn(e,t,r)<-1&&n++;Sa.set(e.name,t=n*100)}return t}function wa(e,t,n){let r=Cn(e.config),i=F.raidR,a=Math.round(-Math.log(1-F.raidCover)*Ca(r)/(Math.PI*i*i)),o=(t^Math.imul(n+1,0x9e3779b1))>>>0,s=()=>{o=o+0x6d2b79f5>>>0;let e=Math.imul(o^o>>>15,1|o);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296},c=new Float32Array(a*2);for(let e=0,t=0;e<a&&t<a*20;t++){let t=(s()*2-1)*r.reach,n=(s()*2-1)*r.reach;!en(r,t,n)||nn(r,t,n)>-1||(c[e*2]=t,c[e*2+1]=n,e++)}return c}function Ta(e,t){for(let n of e.skiffs){if(n.raid<=0)continue;let r=xa(),i=r-n.raid;n.raid=Math.max(0,n.raid-N);let a=r-n.raid;for(let r=0;r<F.raidWaves;r++){let o=r*F.raidGap+F.raidFall;i<o&&a>=o&&ao(e,n,r,t)}}}function Ea(e,t){let n=Cn(e.config),[r,i]=F.twistR,a=(i-r)/F.twistGrow;for(let r of e.skiffs){if(r.twist<=0)continue;if(r.twist=Math.max(0,r.twist-N),r.twist<=0){r.twisters=[];continue}let o=Math.max(1,Math.ceil(F.twistSpeed*N/1.5)),s=N/o;r.twisters=r.twisters.map(c=>{let{x:l,z:u,vx:d,vz:f,r:p}=c,m=(e,t)=>{let n=d*e+f*t;n<0&&(d-=2*n*e,f-=2*n*t)};for(let c=0;c<o;c++){l+=d*s,u+=f*s,p=Math.min(i,p+F.twistSpeed*s*a);let o=rn(n,l,u,p,e.shrink);o&&(l=o.x,u=o.z,m(o.nx,o.nz));for(let e of n.pylons){let t=l-e.x,n=u-e.z,r=Math.hypot(t,n)||1e-6;r<e.r+p&&(l=e.x+t/r*(e.r+p),u=e.z+n/r*(e.r+p),m(t/r,n/r))}let c=n.exit;c&&gt(l,u,c.ax,c.az,c.bx,c.bz)<p&&(l-=c.ox*.5,u-=c.oz*.5,m(-c.ox,-c.oz)),e.phase===`play`&&io(e,r,l,u,p,t)}return{x:l,z:u,vx:d,vz:f,r:p}})}}var eo=()=>F.flashes*F.flashEvery;function to(e,t,n){let r=[];if(e.phase===`play`)for(let n of e.skiffs){if(n.id===t.id||!n.alive||n.under>0||n.ray>0||n.loop>=0||n.invuln>0)continue;let e=n.x-t.x,i=n.z-t.z,a=Math.hypot(e,i);if(a-P[n.hull].radius>F.flashR||Math.abs(n.y-t.y)>8)continue;let o=a>.1?e/a:Math.sin(t.heading),s=a>.1?i/a:Math.cos(t.heading);n.shoveT=F.shoveDist/F.shoveSpeed,n.shoveX=o,n.shoveZ=s,n.shoveBy=t.id,n.laying=!1,n.nitro=0,r.push(n.id)}n.push({type:`flash`,id:t.id,x:t.x,z:t.z,hit:r})}function no(e,t,n){let r=t.shoveBy,i=P[e.skiffs[r]?.hull]?.ult===`whip`,a=i?F.whipSpeed:F.shoveSpeed,o=Cn(e.config),s=P[t.hull].radius,c=o.exit;t.shoveT=Math.max(0,t.shoveT-N),t.vx=t.shoveX*a,t.vz=t.shoveZ*a,t.speed=0,t.steer=0;let l=Math.max(1,Math.ceil(a*N/1.2)),u=a*N/l;for(let d=0;d<l&&t.alive;d++)ro(e,t,o,s,c,u,a,r,i,n);t.alive&&t.shoveT<=0&&(t.vx=t.vz=0,t.speed=0)}function ro(e,t,n,r,i,a,o,s,c,l){let u=t.x+t.shoveX*a,d=t.z+t.shoveZ*a;rn(n,u,d,r,e.shrink)||n.pylons.some(e=>Math.hypot(u-e.x,d-e.z)<e.r+r)||ln(n,u,d,t.y)||i&&!_t(e,t)&&gt(u,d,i.ax,i.az,i.bx,i.bz)<r||e.wakes.some(e=>e.owner!==t.id&&un(e,t.y+.6)&&ht(t.x,t.z,u+t.shoveX*r,d+t.shoveZ*r,e.ax,e.az,e.bx,e.bz)>=0)?(l.push({type:`crash`,id:t.id,x:u+t.shoveX*r,z:d+t.shoveZ*r,force:o}),t.shoveT=0,t.invuln=0,vi(e,t,1e6,s,c?`whip`:`shove`,l)):(t.x=u,t.z=d,t.y=Math.max(H(n,u,d),t.y-30*N*a/(o*N)),t.vy=0)}function io(e,t,n,r,i,a){let o=H(Cn(e.config),n,r);for(let s of e.skiffs)s.id===t.id||!s.alive||s.under>0||s.y-o>4*i+2||Math.hypot(s.x-n,s.z-r)>i+P[s.hull].radius||vi(e,s,1e6,t.id,`twister`,a);for(let o of e.drivers.slice())o.wait<=0&&Math.hypot(o.x-n,o.z-r)<i+.6&&Si(e,o,t.id,a);ta(e,n,r,i,a)}function ao(e,t,n,r){if(r.push({type:`raidWave`,id:t.id,wave:n}),e.phase!==`play`)return;let i=wa(e,t.raidSeed,n),a=Cn(e.config),o=F.raidR,s=(e,t,n,r)=>{for(let s=0;s<i.length;s+=2){let c=i[s],l=i[s+1];if(!(Math.abs(c-e)>o+r||Math.abs(l-t)>o+r)&&Math.hypot(c-e,l-t,n-H(a,c,l))<o+r)return!0}return!1};for(let n of e.skiffs)n.id!==t.id&&n.alive&&!n.under&&s(n.x,n.z,n.y,P[n.hull].radius)&&vi(e,n,1e6,t.id,`bomb`,r);for(let n of e.drivers.slice())n.wait<=0&&s(n.x,n.z,n.y,.6)&&Si(e,n,t.id,r)}function oo(e,t){return F.vacNear+(F.vacFar-F.vacNear)*Math.min(1,t/Math.max(1,e.tunnel))}function so(e,t,n){let[r,i]=[t.x-Math.sin(t.heading)*ce.back,t.z-Math.cos(t.heading)*ce.back],a=t.heading+Math.PI,o=Math.sin(a),s=Math.cos(a),c=Math.cos(t.heading),l=-Math.sin(t.heading),u=t.vacuum>0;if(u&&(t.tunnel=la(e,r,i,a,F.vacMax)),e.phase!==`play`)return;let d=(e,n,a)=>{let d=e-r,f=n-i,p=d*o+f*s,m=d*c+f*l;return u&&p>=-a&&p<=t.tunnel+a&&Math.abs(m)<=oo(t,p)+a},f=(e,t)=>{let n=e-r,a=t-i,o=Math.hypot(n,a)||1e-6,s=Math.min(o,Math.max(F.vacPull,o/F.vacArrive)*N);return{d:o,mx:-n/o*s,mz:-a/o*s}},p=new Map(t.caught.map((n,r)=>[n,t.caughtAt[r]??e.time]));for(let a of e.skiffs){if(a.id===t.id)continue;if(!a.alive||a.nitro>0){p.delete(a.id);continue}if(!p.has(a.id)){if(a.under>0||a.ray>0||a.loop>=0||a.invuln>0||Math.abs(a.y-t.y)>3.5||!d(a.x,a.z,P[a.hull].radius))continue;p.set(a.id,e.time)}let m=P[a.hull].radius,h=f(a.x,a.z),g=e.time-p.get(a.id)>F.vacArrive+F.vacGrace,_=a.under>0||a.ray>0;if((h.d<m+1.1||g)&&!_){p.delete(a.id),vi(e,a,1e6,t.id,`vacuum`,n);continue}if(h.d<m+1.1)continue;let v=Math.hypot(h.mx,h.mz),y=a.x-r,b=a.z-i,x=h.d-v;u&&(x=Math.min(x,t.tunnel));let S=oo(t,x)*.8,C=Math.max(-S,Math.min(S,y*c+b*l));a.x=r+o*x+c*C,a.z=i+s*x+l*C,a.y=H(Cn(e.config),a.x,a.z),a.vy=0,a.vx*=.8,a.vz*=.8,a.speed*=.8,a.lastHitBy=t.id,a.lastHitT=e.time}t.caught=[...p.keys()],t.caughtAt=[...p.values()];for(let r of e.drivers.slice()){if(r.wait>0||!d(r.x,r.z,.6))continue;let i=f(r.x,r.z);i.d<1.6?Si(e,r,t.id,n):(r.x+=i.mx,r.z+=i.mz,r.ox=r.x,r.oz=r.z)}}function co(e){let t=Math.min(1,(F.spinTime-e.spin)/F.spinSplit);return le.start+le.length*(1+(F.spinGrow-1)*t)}function lo(e,t,n,r){if(e.phase!==`play`)return;let i=t.heading+t.aim,a=pt(i,n),o=co(t),s=e=>[t.x+Math.sin(e)*o,t.z+Math.cos(e)*o];for(let c of e.skiffs){if(c.id===t.id||!c.alive||c.under>0||c.loop>=0||Math.abs(c.y-t.y)>3)continue;let l=P[c.hull].radius+le.r;if(Math.hypot(c.x-t.x,c.z-t.z)-l>o)continue;let u=pt(Math.atan2(c.x-t.x,c.z-t.z),n),d=a>=0?u>=0&&u<=a:u<=0&&u>=a,[f,p]=s(n),[m,h]=s(i);(d||gt(c.x,c.z,t.x,t.z,f,p)<l||gt(c.x,c.z,t.x,t.z,m,h)<l)&&vi(e,c,1e6,t.id,`spin`,r)}for(let i of e.drivers.slice()){if(i.wait>0||Math.hypot(i.x-t.x,i.z-t.z)>o+.6)continue;let s=pt(Math.atan2(i.x-t.x,i.z-t.z),n);(a>=0?s>=0&&s<=a:s<=0&&s>=a)&&Si(e,i,t.id,r)}}function uo(e,t,n){let r=hr(e,t);r&&(t.whipAt=r.id,t.whipT=F.whipReach+F.whipWrap,t.whipA=mt(e)*Math.PI*2,r.shoveT=1e4,r.shoveX=r.shoveZ=0,r.shoveBy=t.id,r.laying=!1,r.nitro=0,n.push({type:`whipGrab`,id:t.id,at:r.id,x:r.x,z:r.z}))}function fo(e,t,n){let r=e.skiffs[t.whipAt];t.whipT=0,r?.alive&&r.shoveBy===t.id&&r.shoveT>0&&(r.shoveX=Math.sin(t.whipA),r.shoveZ=Math.cos(t.whipA),r.heading=r.pheading=t.whipA+Math.PI,n.push({type:`whipThrow`,id:t.id,at:r.id,x:r.x,z:r.z})),t.whipAt=-1}function po(e,t){let n=t.heading,r=-Math.sin(n),i=-Math.cos(n),a=Math.cos(n),o=-Math.sin(n);for(let n of[-ue.side,ue.side]){let s=t.x+r*ue.back+a*n,c=t.z+i*ue.back+o*n;e.projectiles.push({id:e.nextId++,owner:t.id,kind:`ring`,x:s,z:c,y:t.y+ue.y,px:s,pz:c,vx:r*F.ringSpeed,vz:i*F.ringSpeed,vy:0,life:L.ring.life,age:0,target:-1})}}function mo(e,t,n){let r=Cn(e.config);if(t.life<=0)return!1;t.px=t.x,t.pz=t.z,t.x+=t.vx*N,t.z+=t.vz*N;let i=H(r,t.px,t.pz),a=H(r,t.x,t.z);if(a-i>2.2&&a>t.y-ue.y+.5)return n.push({type:`fizzle`,x:t.px,z:t.pz,owner:t.owner}),!1;t.y=a+ue.y;let o=F.ringR,s=2,c=null,l=Math.hypot(t.x-t.px,t.z-t.pz)||1;for(let n of e.skiffs){if(!n.alive||n.under>0||n.id===t.owner||Math.abs(n.y+1-t.y)>o+1.2||gt(n.x,n.z,t.px,t.pz,t.x,t.z)>P[n.hull].radius+o)continue;let e=ft(((n.x-t.px)*(t.x-t.px)+(n.z-t.pz)*(t.z-t.pz))/(l*l),0,1);e<s&&(s=e,c=n)}for(let r of ea(e,t.owner,t.px,t.pz,t.x,t.z,t.y-.6,o+.6))Si(e,r,t.owner,n);let u=!en(r,t.x,t.z,e.shrink)||!!r.exit&&ht(t.px,t.pz,t.x,t.z,r.exit.ax,r.exit.az,r.exit.bx,r.exit.bz)>=0||r.pylons.some(e=>gt(e.x,e.z,t.px,t.pz,t.x,t.z)<e.r+o*.5);if(!c&&!u)return!0;let d=c?s:1,f=t.px+(t.x-t.px)*d,p=t.pz+(t.z-t.pz)*d;return c&&vi(e,c,1e6,t.owner,`ring`,n),n.push({type:`fizzle`,x:f,z:p,owner:t.owner}),!1}function ho(e,t,n){if(e.phase!==`play`)return;let r=P[t.hull].radius*F.raySize;for(let i of e.skiffs)i.id===t.id||!i.alive||i.under>0||i.loop>=0||i.y>t.y||t.y-i.y>F.rayLift+4||Math.hypot(i.x-t.x,i.z-t.z)-P[i.hull].radius>r||vi(e,i,1e6,t.id,`ray`,n);for(let i of e.drivers.slice())i.wait<=0&&Math.hypot(i.x-t.x,i.z-t.z)<r+.6&&Si(e,i,t.id,n)}function go(e,t,n){t.under=0;let r=F.radius;n.push({type:`erupt`,id:t.id,x:t.x,z:t.z,r});for(let i of e.skiffs)i.id===t.id||!i.alive||i.under>0||i.loop>=0||Math.hypot(i.x-t.x,i.z-t.z)-P[i.hull].radius>r||Math.abs(i.y-t.y)>6||(i.invuln=0,vi(e,i,1e6,t.id,`erupt`,n));for(let i of e.drivers.slice())i.wait<=0&&Math.hypot(i.x-t.x,i.z-t.z)<r+.6&&Si(e,i,t.id,n);ta(e,t.x,t.z,r,n)}function _o(e,t){if(t===`repair`){yi(e,he.repair);return}let n=e.weapons.findIndex(e=>e.kind===t);if(n>=0){e.weapons[n].ammo=Math.min(L[t].ammo*2,e.weapons[n].ammo+L[t].ammo),e.slot=n;return}let r={kind:t,ammo:L[t].ammo};if(e.weapons.length<=he.maxExtra)e.weapons.push(r),e.slot=e.weapons.length-1;else{let t=e.slot>0?e.slot:1;e.weapons[t]=r,e.slot=t}}function vo(e,t){for(let n=0;n<e.skiffs.length;n++)for(let r=n+1;r<e.skiffs.length;r++){let i=e.skiffs[n],a=e.skiffs[r];if(!i.alive||!a.alive||i.loop>=0||a.loop>=0||i.under>0||a.under>0||Math.abs(i.y-a.y)>1.6)continue;let o=a.x-i.x,s=a.z-i.z,c=Math.hypot(o,s)||1e-6;if(c>I.ramRadius)continue;let l=o/c,u=s/c,d=(I.ramRadius-c)/2;if(i.x-=l*d,i.z-=u*d,a.x+=l*d,a.z+=u*d,e.ball)for(let[n,r]of[[i,a],[a,i]])e.ball.holder===r.id&&Tr(e,n,t);let f=i.vx*l+i.vz*u,p=a.vx*l+a.vz*u,m=f-p,h=i.nitro>0&&a.nitro<=0,g=a.nitro>0&&i.nitro<=0;if(h||g){let[n,r]=h?[i,a]:[a,i];r.invuln<=0&&e.phase===`play`&&(t.push({type:`explode`,x:r.x,z:r.z,r:6,kind:`nitro`}),vi(e,r,L.nitro.damage,n.id,`ram`,t));continue}if(m<=0||(i.vx-=l*m,i.vz-=u*m,a.vx+=l*m,a.vz+=u*m,m<8))continue;t.push({type:`crash`,id:i.id,x:i.x+l*1.5,z:i.z+u*1.5,force:m});let _=ft(.5+(f+p)/(2*m),.2,.8),v=P[i.hull].mass,y=P[a.hull].mass;vi(e,i,m*.93*(1-_)*(y/(v+y)),a.id,`ram`,t),vi(e,a,m*.93*_*(v/(v+y)),i.id,`ram`,t)}}function yo(e,t){let n=Cn(e.config),r=[];for(let i of e.projectiles){let a=L[i.kind];if(i.age+=N,i.life-=N,i.kind===`shockwave`){So(e,i,t),i.life>0&&r.push(i);continue}if(i.kind===`railgun`){bo(e,i,t)&&r.push(i);continue}if(i.kind===`forcefield`){xo(e,i,t)&&r.push(i);continue}if(i.kind===`ring`){mo(e,i,t)&&r.push(i);continue}if(i.life<=0){a.blast&&i.kind!==`burr`&&na(e,i.x,i.z,i.kind,i.owner,t);continue}if(i.kind===`burr`){i.age>ye.arm&&e.skiffs.some(e=>e.alive&&!e.under&&e.id!==i.owner&&Math.abs(e.y-i.y)<3&&Math.hypot(e.x-i.x,e.z-i.z)<ye.trigger)?na(e,i.x,i.z,`burr`,i.owner,t):r.push(i);continue}if(i.kind===`seeker`&&i.target>=0){let t=e.skiffs[i.target];if(!t.alive)i.target=-1;else{let e=Math.hypot(i.vx,i.vz),n=Math.atan2(i.vx,i.vz),r=n+ft(pt(Math.atan2(t.x-i.x,t.z-i.z),n),-be*N,be*N);i.vx=Math.sin(r)*e,i.vz=Math.cos(r)*e}}i.age>.025&&(i.px=i.x,i.pz=i.z),i.x+=i.vx*N,i.z+=i.vz*N,i.y+=(i.vy??0)*N;let o=H(n,i.x,i.z);o>i.y-.5&&o-H(n,i.px,i.pz)<2.2?i.y=o+.9:i.y>o+.9&&(i.y=Math.max(o+.9,i.y-30*N));let s=2,c=null,l=Math.hypot(i.x-i.px,i.z-i.pz)||1;for(let t of e.skiffs){if(!t.alive||t.under>0||t.id===i.owner||Math.abs(t.y+.9-i.y)>2.4||gt(t.x,t.z,i.px,i.pz,i.x,i.z)>P[t.hull].radius+.3)continue;let e=ft(((t.x-i.px)*(i.x-i.px)+(t.z-i.pz)*(i.z-i.pz))/(l*l),0,1);e<s&&(s=e,c=t)}let u=ea(e,i.owner,i.px,i.pz,i.x,i.z,i.y,1.1)[0];if(u){a.blast?na(e,u.x,u.z,i.kind,i.owner,t):(Si(e,u,i.owner,t),t.push({type:`fizzle`,x:u.x,z:u.z,owner:i.owner}));continue}let d=!en(n,i.x,i.z,e.shrink)||!!n.exit&&ht(i.px,i.pz,i.x,i.z,n.exit.ax,n.exit.az,n.exit.bx,n.exit.bz)>=0||n.pylons.some(e=>gt(e.x,e.z,i.px,i.pz,i.x,i.z)<e.r)||o>i.y;if(s>1&&!d){r.push(i);continue}let f=Math.min(s,1),p=i.px+(i.x-i.px)*f,m=i.pz+(i.z-i.pz)*f;a.blast?na(e,p,m,i.kind,i.owner,t):(c&&vi(e,c,a.damage,i.owner,`weapon`,t),t.push({type:`fizzle`,x:p,z:m,owner:i.owner}))}e.projectiles=r}function bo(e,t,n){let r=L.railgun,i=e.skiffs[t.owner],a=e.skiffs[t.target];return t.life<=0||!i?.alive||!a?.alive||a.under>0||Math.hypot(a.x-i.x,a.z-i.z)>r.blast?!1:(t.px=t.x,t.pz=t.z,t.x=i.x,t.z=i.z,t.y=i.y+.9,vi(e,a,r.damage*N,i.id,`weapon`,n),a.alive)}function xo(e,t,n){let r=L.forcefield,i=e.skiffs[t.owner];if(t.life<=0||!i?.alive||t.side&&i.clones<=0)return!1;let[a,o]=t.side?ia(e,i,t.side):[i.x,i.z];t.px=t.x,t.pz=t.z,t.x=a,t.z=o,t.y=i.y+.9;let s=P[i.hull].radius*ge.size,c=e.skiffs.filter(e=>e.alive&&!e.under&&e.id!==i.id&&e.loop<0&&Math.abs(e.y-i.y)<s*ge.squash+2);for(let t of c)Math.hypot(t.x-a,t.z-o)-P[t.hull].radius<s&&vi(e,t,r.damage*N,i.id,`weapon`,n);let l=e=>Math.hypot(e.x-a,e.z-o);t.held=c.filter(e=>l(e)<(t.held?.includes(e.id)?ge.snap:r.blast)).map(e=>e.id),t.target=t.held.length?t.held.reduce((t,n)=>l(e.skiffs[t])<=l(e.skiffs[n])?t:n):-1;for(let r of t.held)vi(e,e.skiffs[r],ge.arcDps*N,i.id,`weapon`,n);for(let t of e.drivers.slice())t.wait<=0&&Math.hypot(t.x-a,t.z-o)<s+.6&&Si(e,t,i.id,n);return!0}function So(e,t,n){let r=L.shockwave,i=Cn(e.config),a=r.blast*Math.min(1,t.age/r.life),o=r.blast*Math.min(1,Math.max(0,t.age-N)/r.life);for(let s of e.skiffs){if(!s.alive||s.under>0||s.id===t.owner||s.loop>=0)continue;let c=Math.hypot(s.x-t.x,s.z-t.z),l=P[s.hull].radius;c<o-l||c>a+l||s.y-H(i,s.x,s.z)>1.2||vi(e,s,r.damage,t.owner,`weapon`,n,`shockwave`)}for(let r of e.drivers.slice()){let i=Math.hypot(r.x-t.x,r.z-t.z);r.wait<=0&&i>=o-.6&&i<=a+.6&&Si(e,r,t.owner,n)}ta(e,t.x,t.z,a,n)}function Co(e,t,n){let r=Cn(e.config),i=-1,a=0,o=0,s=0,c=r.platform?11:1,l=r.platform?0:Math.PI;for(let t=0;t<10;t++){let n=r.platform?t/10*Math.PI*2+mt(e)*.3:mt(e)*Math.PI*2,u=Math.sin(n)*(r.platform?c:r.spawnR[0]),d=Math.cos(n)*(r.platform?c:r.spawnR[1]),f=80;for(let t of e.skiffs)t.alive&&(f=Math.min(f,Math.hypot(t.x-u,t.z-d)));for(let t of e.wakes)f=Math.min(f,2*Math.hypot(t.ax-u,t.az-d));f>i&&(i=f,a=u,o=d,s=n+l)}hi(e,t,a,o,s),n.push({type:`spawn`,id:t.id,x:a,z:o})}function wo(e,t){let n=[];if(e.phase===`matchEnd`)return n;e.tick++,e.time+=N;let r=e.phaseT;if(e.phaseT+=N,e.phase===`countdown`){r===0&&n.push({type:`roundStart`,round:e.round});let t=r-ve.prepare,i=e.phaseT-ve.prepare;if(i>=0&&(t<0||Math.floor(t)!==Math.floor(i))){let e=ve.countdown-Math.floor(i);e>0&&n.push({type:`count`,n:e})}return e.phaseT>=ve.prepare+ve.countdown&&(e.phase=`play`,e.phaseT=0,n.push({type:`go`})),n}e.phase===`play`&&(e.roundTime+=N,e.ball&&e.config.goal&&!e.overtime&&(e.clock=Math.max(0,e.clock-N)),e.config.mode===`survival`&&e.roundTime>ve.shrinkAt&&(e.shrink===1&&n.push({type:`shrinkStart`}),e.shrink=Math.max(ve.shrinkMin,e.shrink-ve.shrinkRate*N)));for(let r of e.skiffs)r.alive?ya(e,r,r.brain?e.ball?di(e,r):mr(e,r):t[r.id]??fi,n):e.config.mode!==`survival`&&e.phase===`play`&&!r.escaped&&(r.respawnT-=.016666666666666666)<=0&&Co(e,r,n);if(vo(e,n),e.ball)return ii(e,n),To(e,n),n;Ta(e,n),Ea(e,n),yo(e,n),Ei(e,n),Ti(e,n),Ci(e,n),e.wakes=e.wakes.filter(t=>t.dies>e.time);for(let t of e.pickups)!t.active&&(t.timer-=.016666666666666666)<=0&&(t.active=!0,t.kind=_i(e));if(e.phase===`play`){if(e.config.mode===`survival`){let t=e.skiffs.filter(e=>e.alive);t.length<=1&&(e.winner=t[0]?.id??-1,t[0]&&t[0].rounds++,e.phase=`roundEnd`,e.phaseT=0,n.push({type:`roundEnd`,winner:e.winner}))}else if(e.config.mode===`frenzy`){let t=e.skiffs.reduce((e,t)=>t.kills>e.kills?t:e);t.kills>=e.config.goal&&es(e,t.id,n)}}else if(e.phase===`roundEnd`&&e.phaseT>=ve.roundEnd){let t=e.skiffs.find(t=>t.rounds>=e.config.goal);t?es(e,t.id,n):(e.round++,gi(e))}return n}function To(e,t){let[n,r]=e.score,i=e.config.goal>0;if(e.phase===`play`&&i&&!e.overtime&&e.clock<=0){let i=e.ball;if(i.holder<0&&i.y>we(e.config.mode).ball.rest+.1)return;n===r?e.predicting||(e.overtime=!0,e.round++,gi(e),t.push({type:`overtime`})):es(e,n>r?0:1,t)}else e.phase===`roundEnd`&&e.phaseT>=B.cheer&&(i&&(e.overtime||e.clock<=0)&&n!==r?es(e,n>r?0:1,t):(i&&e.clock<=0&&(e.overtime=!0),e.round++,gi(e,1-e.winner)))}function Eo(e,t,n){t.escaped=e.skiffs.filter(e=>e.escaped).length+1,t.alive=!1,t.laying=!1,t.boosting=!1,t.nitro=0,n.push({type:`escape`,id:t.id,x:t.x,z:t.z}),t.escaped===1&&(e.winner=t.id),e.skiffs.filter(e=>!e.escaped).length<=1&&es(e,e.skiffs.find(e=>e.escaped===1).id,n)}function es(e,t,n){e.predicting||(e.phase=`matchEnd`,e.phaseT=0,e.winner=t,n.push({type:`matchEnd`,winner:t}))}var ts=[`hockey`],ns=[`escape`,`survival`,`frenzy`,...ts],rs=e=>[Math.round(e.turn*100)/100,+!!e.boost|(e.brake?2:0)|(e.fire?4:0)|(e.hop?8:0)|(e.cycle?16:0)|(e.wall?32:0)|(e.gas?64:0)|(e.ult?128:0)|(e.sharp?256:0)],is=(e,t)=>({turn:Math.max(-1,Math.min(1,e)),boost:!!(t&1),brake:!!(t&2),fire:!!(t&4),hop:!!(t&8),cycle:!!(t&16),wall:!!(t&32),gas:!!(t&64),ult:!!(t&128),sharp:!!(t&256)}),as=()=>`CRIMINAL ${1e3+Math.floor(Math.random()*9e3)}`,os=e=>(typeof e==`string`?e.toUpperCase().replace(/[^A-Z0-9 _-]/g,``).trim().slice(0,13):``)||as(),ss=new Set([`time`,`dies`,`phaseT`,`roundTime`,`clock`,`warn`,`opens`,`closes`,`gone`,`nextHole`]),cs=(e,t)=>typeof t==`number`&&!Number.isInteger(t)&&!ss.has(e)?Math.round(t*1e3)/1e3:t,ls=e=>JSON.stringify(e,cs),us=e=>!!e&&typeof e==`object`&&!Array.isArray(e),ds=new WeakMap;function fs(e){let t={scal:structuredClone(function(e){let{rng:t,nextId:n,tick:r,time:i,phase:a,phaseT:o,round:s,roundTime:c,shrink:l,winner:u,ball:d,score:f,clock:p,overtime:m,drivers:h,holes:g,nextHole:_}=e;return{rng:t,nextId:n,tick:r,time:i,phase:a,phaseT:o,round:s,roundTime:c,shrink:l,winner:u,ball:d,score:f,clock:p,overtime:m,drivers:h,holes:g,nextHole:_}}(e)),boats:e.skiffs.map(e=>structuredClone(e)),flying:new Map(e.projectiles.map(e=>[e.id,structuredClone(e)]))};return ds.set(e,t),t}function ps(e,t){for(let[n,r]of Object.entries(t.f??{})){let t=n.indexOf(`.`);if(t<0){e[n]=r;continue}let i=e[n.slice(0,t)];us(i)&&(i[n.slice(t+1)]=r)}for(let n of t.rm??[]){let t=n.indexOf(`.`);if(t<0){delete e[n];continue}let r=e[n.slice(0,t)];us(r)&&delete r[n.slice(t+1)]}}function ms(e,t){let n=new Set(t.cut),r=ds.get(e)??fs(e);ps(r.scal,t.w),Object.assign(e,structuredClone(r.scal)),t.skiffs.forEach((e,t)=>ps(r.boats[t]??={},e));for(let e of t.shots.d){let t=r.flying.get(e.id);t||r.flying.set(e.id,t={}),ps(t,e)}let i=new Set(t.shots.ids);for(let e of r.flying.keys())i.has(e)||r.flying.delete(e);if(e.skiffs=r.boats.map(e=>structuredClone(e)),e.projectiles=t.shots.ids.map(e=>structuredClone(r.flying.get(e))),t.picks&&(e.pickups=t.picks),t.re){let n=new Map(t.re.map(e=>[e.id,e.dies]));for(let t of e.wakes){let e=n.get(t.id);e!==void 0&&(t.dies=e)}}e.wakes=e.wakes.filter(t=>!n.has(t.id)&&t.dies>e.time),e.wakes.push(...t.add)}function hs(e){return{...e,predicting:!0,ball:e.ball&&{...e.ball,by:[...e.ball.by]},score:[...e.score],wakes:e.wakes.slice(),skiffs:e.skiffs.map(e=>({...e,weapons:e.weapons.map(e=>({...e})),brain:e.brain&&{...e.brain}})),projectiles:e.projectiles.map(e=>({...e})),pickups:e.pickups.map(e=>({...e})),drivers:e.drivers.map(e=>({...e}))}}var gs=new Set([`fire`,`beam`,`kick`,`hop`,`dodge`,`land`,`pad`,`scrape`,`cycle`,`empty`]),_s=3,vs=40,ys=class{url;lag;room=null;world=null;seat=-1;lead=0;corrections=0;waiting=!1;onRoom=()=>{};onStart=()=>{};onError=()=>{};onClose=()=>{};ws;trial=new Map;token=``;done=!1;truth=null;held={};sent=new Map;events=[];drifts=[];pace=0;stale=!1;constructor(e,t=0){this.url=e,this.lag=t}create(e,t){return this.enter({t:`create`,name:e,hull:t})}join(e,t,n){return this.enter({t:`join`,code:e,name:t,hull:n})}setHull(e){this.send({t:`hull`,hull:e})}setName(e){this.send({t:`name`,name:e})}setSide(e){this.send({t:`side`,team:e})}setSettings(e){this.send({t:`settings`,settings:e})}start(){this.send({t:`start`})}close(){this.done=!0;for(let e of[this.ws,...this.trial.keys()])e&&this.quit(e)}quit(e){e.readyState===1&&e.send(ls({t:`leave`})),e.close()}async enter(e){if(!await this.seek(e,1,0)&&!this.done)throw Error(this.refusal||`Could not reach the game server. Is it running?`)}refusal=``;async seek(e,t,n){this.refusal=``;for(let r=0;r<t&&!this.done&&!this.refusal;r++)if(r&&await new Promise(e=>setTimeout(e,n)),await this.knock(e))return!0;return!1}knock(e){return new Promise(t=>{let n=new WebSocket(this.url),r=e=>{this.trial.delete(n)&&(clearTimeout(i),t(e))},i=setTimeout(()=>{r(!1),n.close()},8e3);this.trial.set(n,r),n.onopen=()=>this.later(()=>n.readyState===1&&n.send(ls(e))),n.onerror=()=>r(!1),n.onmessage=e=>this.later(()=>this.hear(n,JSON.parse(String(e.data)))),n.onclose=()=>{r(!1),n===this.ws&&this.lost()}})}hear(e,t){let n=this.trial.get(e);if(n&&t.t===`error`)this.refusal=t.msg,n(!1),e.close();else if(n&&t.t===`you`){if(this.done){this.quit(e),n(!1);return}this.ws=e,this.token=t.token,n(!0)}else e===this.ws&&!this.done&&t.t!==`you`&&this.receive(t)}async lost(){this.done||this.waiting||(this.waiting=!0,await this.seek({t:`resume`,token:this.token},12,600)?this.waiting=!1:this.done||(this.close(),this.onClose()))}later(e){this.lag?setTimeout(e,this.lag):e()}send(e){let t=this.ws,n=ls(e);this.later(()=>{t?.readyState===1&&t.send(n)})}receive(e){switch(e.t){case`room`:for(let t of e.players)t.name=os(t.name);this.room=e,e.playing||(this.world=this.truth=null,this.seat=-1),this.onRoom(e);break;case`full`:for(let t of e.world.skiffs)t.name=os(t.name);if(fs(e.world),this.world&&this.seat===e.seat&&this.world.config.seed===e.world.config.seed){this.truth=e.world,this.held={},this.stale=!0;break}this.truth=e.world,this.seat=e.seat,this.held={},this.sent.clear(),this.events=[],this.drifts=[],this.pace=0,this.stale=!1,this.world=hs(e.world),this.onStart();break;case`s`:this.snapshot(e);break;case`lead`:this.lead=e.n,this.pace=e.n<0?.12:Math.max(-.08,Math.min(.08,(_s-e.n)*.015));break;case`error`:this.onError(e.msg)}}snapshot(e){let t=this.truth;if(t){ms(t,e);for(let e of t.skiffs)e.name=os(e.name);this.held=e.held,this.stale=!0,this.events.push(...e.ev.filter(e=>!(gs.has(e.type)&&`id`in e&&e.id===this.seat)));for(let e of this.sent.keys())e<=t.tick&&this.sent.delete(e);this.events.length>120&&this.events.splice(0,this.events.length-120)}}sync(){let e=this.truth,t=this.world;if(!this.stale||!e||!t)return;this.stale=!1,this.drifts.length>120&&(this.drifts.length=0);let n=Math.min(Math.max(t.tick,e.tick+1),e.tick+vs),r=hs(e);for(;r.tick<n&&r.phase!==`matchEnd`;)wo(r,this.inputsFor(r.tick+1));if(r.round===t.round)for(let e of t.skiffs){let t=r.skiffs[e.id];if(!e.alive||!t.alive)continue;let n={id:e.id,x:e.x-t.x,y:e.y-t.y,z:e.z-t.z,h:pt(e.heading,t.heading)},i=Math.hypot(n.x,n.z);i>.001&&i<14&&this.drifts.push(n),e.id===this.seat&&i>.25&&this.corrections++}let i=t.ball,a=r.ball;if(i&&a&&r.round===t.round){let e={id:-1,x:i.x-a.x,y:i.y-a.y,z:i.z-a.z,h:0},t=Math.hypot(e.x,e.y,e.z);t>.001&&t<18&&this.drifts.push(e)}this.world=r}inputsFor(e){let t={};for(let[e,[n,r]]of Object.entries(this.held))t[Number(e)]=is(n,r);return t[this.seat]=this.sent.get(e)??t[this.seat]??fi,t}scale(e){return e*(1+this.pace)}tick(e){this.sync();let t=this.world,n=this.truth;if(!t||!n||t.phase===`matchEnd`||t.tick-n.tick>=vs)return[];let r=t.tick+1,i=rs(e);return this.sent.set(r,is(...i)),this.send({t:`i`,n:r,a:i[0],b:i[1]}),wo(t,this.inputsFor(r)).filter(e=>gs.has(e.type)&&`id`in e&&e.id===this.seat)}drain(){let e={events:this.events,drifts:this.drifts};return this.events=[],this.drifts=[],e}get ahead(){return this.world&&this.truth?Math.round((this.world.tick-this.truth.tick)*N*1e3):0}},bs=1;function xs(e,t){return e.wakes.some(e=>e.owner!==t.id&&t.y>Math.max(e.ay,e.by)+pe.height-.6&&ht(t.px,t.pz,t.x,t.z,e.ax,e.az,e.bx,e.bz)>=0)}var Ss=e=>Math.abs(Math.atan2(Math.sin(e.heading-e.pheading),Math.cos(e.heading-e.pheading))),Cs=[{title:`DRIVE AND STEER`,text:`Hold the throttle to drive; let go and you roll to a stop. Swing most of the way round.`,keys:`{gas} + {left} {right}`,pad:`RT + LEFT STICK`,need:5,gain:(e,t)=>Ss(t)},{title:`BRAKE TURN`,text:`Brake while steering to cut a much tighter corner.`,keys:`{gas} + {brake} while steering`,pad:`LT while steering`,need:2.6,gain:(e,t)=>t.speed<P[t.hull].speed*.8&&Math.abs(t.steer)>.4?Ss(t):0},{title:`DROP A BARRIER`,text:`Hold it to lay a solid barrier behind you; the blue bar shows how much you have left. Rivals who hit it square are wrecked, and the kill is yours.`,keys:`{wall} (hold)`,pad:`X (hold)`,need:1.5,gain:(e,t)=>t.laying?N:0},{title:`JUMP`,text:`Jump anywhere: over a barrier in your way, or for more air off a ramp.`,keys:`{hop}`,pad:`B`,need:2,gain:(e,t,n)=>+!!n.some(e=>e.type===`hop`&&e.id===t.id)},{title:`JUMP A BARRIER`,text:`Hitting a barrier square wrecks you, and shots go straight through them. Jump the one ahead to get past. Twice.`,keys:`{hop}`,pad:`B`,need:2,wake:`across`,gain:(e,t,n)=>n.some(e=>e.type===`crash`)?0:+!!xs(e,t)},{title:`GRAB A WEAPON`,text:`Drive through a floating pickup. They are the small squares on the map.`,keys:`Just drive`,pad:`Just drive`,need:1,begin:e=>{let t=[`seeker`,`lance`,`burr`,`railgun`];e.pickups.forEach((e,n)=>{e.kind=t[n%t.length],e.active=!0})},gain:(e,t,n)=>+!!n.some(e=>e.type===`pickup`&&e.id===t.id&&e.kind in L)},{title:`SWAP WEAPONS`,text:`You carry the Laser Cannons plus three more. Swap between them.`,keys:`{cycle}`,pad:`Y`,need:1,begin:(e,t)=>{t.weapons.length<2&&_o(t,`seeker`)},gain:(e,t,n)=>+!!n.some(e=>e.type===`cycle`&&e.id===t.id)},{title:`WRECK SOMEONE`,text:`These convicts are not shooting back yet. Shoot them, or barrier them off. After this, they fight.`,keys:`{fire}`,pad:`A`,need:1,begin:(e,t)=>{_o(t,`seeker`)},gain:(e,t,n)=>+!!n.some(e=>e.type===`death`&&e.by===t.id)}];function ws(e,t){for(let n of e.skiffs)n.brain&&(n.brain.passive=!t)}var Ts=class{id;at;progress=0;practiceWake=null;constructor(e,t=0){this.id=e,this.at=t}get lesson(){return Cs[this.at]}get share(){return this.lesson?Math.min(1,this.progress/this.lesson.need):1}watch(e,t){let n=this.lesson,r=e.skiffs[this.id];return!n||e.phase!==`play`||!r.alive||(this.fresh&&(this.fresh=!1,n.begin?.(e,r)),n.wake&&this.keepWake(e,r,n.wake),this.progress+=n.gain(e,r,t),this.progress<n.need)?!1:(this.skip(e),!0)}fresh=!0;skip(e){this.clearWake(e),this.at++,this.progress=0,this.fresh=!0,this.lesson||ws(e,!0)}clearWake(e){let t=this.practiceWake;t&&(e.wakes=e.wakes.filter(e=>!t.ids.has(e.id))),this.practiceWake=null}keepWake(e,t,n){let r=Math.sin(t.heading),i=Math.cos(t.heading),a=this.practiceWake;if(a&&e.wakes.some(e=>a.ids.has(e.id))&&(a.x-t.x)*r+(a.z-t.z)*i>-a.reach&&Math.hypot(a.x-t.x,a.z-t.z)<a.reach+70)return;let o=(t,n)=>nn(Cn(e.config),t,n)<-7&&Cn(e.config).pylons.every(e=>Math.hypot(t-e.x,n-e.z)>e.r+6),s=(n===`across`?[Math.max(48,t.speed*1.4),40].map(e=>({x:t.x+r*e,z:t.z+i*e,dx:-i,dz:r,half:13})):[3.6,-3.6].flatMap(e=>[34,24].map(n=>({x:t.x+r*(n+14)-i*e,z:t.z+i*(n+14)+r*e,dx:r,dz:i,half:n})))).find(e=>[-1,0,1].every(t=>o(e.x+e.dx*e.half*t,e.z+e.dz*e.half*t)));if(!s)return;this.clearWake(e);let c=new Set,l=Math.round(s.half*2/pe.step),u=s.half*2/l;for(let t=0;t<l;t++){let n=t*u-s.half,r=n+u,i=e.nextId++;c.add(i);let a=s.x+s.dx*n,o=s.z+s.dz*n,l=s.x+s.dx*r,d=s.z+s.dz*r,f=Cn(e.config);e.wakes.push({id:i,owner:bs,ax:a,az:o,bx:l,bz:d,ay:H(f,a,o),by:H(f,l,d),d:t*u,born:e.time,dies:e.time+14})}this.practiceWake={ids:c,x:s.x,z:s.z,reach:n===`across`?8:s.half}}},Es=1e3,ec=1001,tc=1002,nc=1003,rc=1004,ic=1005,ac=1006,oc=1007,sc=1008,cc=1009,lc=1010,uc=1011,dc=1012,fc=1013,pc=1014,mc=1015,hc=1016,gc=1017,_c=1018,vc=1020,yc=35902,bc=35899,xc=1021,Sc=1022,Cc=1023,wc=1026,Tc=1027,Ec=1028,el=1029,tl=1030,nl=1031,rl=1033,il=33776,al=33777,ol=33778,sl=33779,cl=35840,ll=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,hl=37488,gl=37489,_l=37490,vl=37491,yl=37808,bl=37809,xl=37810,Sl=37811,Cl=37812,wl=37813,Tl=37814,El=37815,eu=37816,tu=37817,nu=37818,ru=37819,iu=37820,au=37821,ou=36492,su=36494,cu=36495,lu=36283,uu=36284,du=36285,fu=36286,pu=2300,mu=2301,hu=2302,gu=2303,_u=2400,vu=2401,yu=2402,bu=3200,xu=`srgb`,Su=`srgb-linear`,Cu=`linear`,wu=`srgb`,Tu=7680,Eu=35044,ed=35048,td=2e3;function nd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function id(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ad(){let e=id(`canvas`);return e.style.display=`block`,e}var od={};function sd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function ld(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ud(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dd(...e){let t=e.join(` `);t in od||(od[t]=!0,ld(...e))}function fd(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var pd={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},md=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},hd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),gd=1234567,_d=Math.PI/180,vd=180/Math.PI;function yd(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(hd[e&255]+hd[e>>8&255]+hd[e>>16&255]+hd[e>>24&255]+`-`+hd[t&255]+hd[t>>8&255]+`-`+hd[t>>16&15|64]+hd[t>>24&255]+`-`+hd[n&63|128]+hd[n>>8&255]+`-`+hd[n>>16&255]+hd[n>>24&255]+hd[r&255]+hd[r>>8&255]+hd[r>>16&255]+hd[r>>24&255]).toLowerCase()}function bd(e,t,n){return Math.max(t,Math.min(n,e))}function xd(e,t){return(e%t+t)%t}function Sd(e,t,n){return(1-n)*e+n*t}function Cd(e){return 2**Math.floor(Math.log2(e))}function wd(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Td(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ed(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ef={DEG2RAD:_d,RAD2DEG:vd,generateUUID:yd,clamp:bd,euclideanModulo:xd,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Sd,damp:function(e,t,n,r){return Sd(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(xd(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(gd=e);let t=gd+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*_d},radToDeg:function(e){return e*vd},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Cd,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:ld(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Ed,denormalize:Td},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bd(this.x,e.x,t.x),this.y=bd(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bd(this.x,e,t),this.y=bd(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tf=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:ld(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bd(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bd(this.x,e.x,t.x),this.y=bd(this.y,e.y,t.y),this.z=bd(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bd(this.x,e,t),this.y=bd(this.y,e,t),this.z=bd(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nf=new G,rf=new tf,af=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dd(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(of.makeScale(e,t)),this}rotate(e){return dd(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(of.makeRotation(-e)),this}translate(e,t){return dd(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new af,sf=new af().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new af().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),lf=function(){let e={enabled:!0,workingColorSpace:Su,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=uf(e.r),e.g=uf(e.g),e.b=uf(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=df(e.r),e.g=df(e.g),e.b=df(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Cu:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Su]:{primaries:t,whitePoint:r,transfer:Cu,toXYZ:sf,fromXYZ:cf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:xu},outputColorSpaceConfig:{drawingBufferColorSpace:xu}},[xu]:{primaries:t,whitePoint:r,transfer:wu,toXYZ:sf,fromXYZ:cf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:xu}}}),e}();function uf(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function df(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ff,pf=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ff===void 0&&(ff=id(`canvas`)),ff.width=e.width,ff.height=e.height;let t=ff.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ff}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=id(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=uf(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(uf(t[e]/255)*255):t[e]=uf(t[e]);return{data:t,width:e.width,height:e.height}}return ld(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mf=0,hf=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=yd(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gf(r[t].image)):e.push(gf(r[t]))}else e=gf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ld(`Texture: Unable to serialize Texture.`),{})}var _f=0,vf=new G,yf=class e extends md{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ec,i=ec,a=ac,o=sc,s=Cc,c=cc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=yd(),this.name=``,this.source=new hf(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new af,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ld(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ld(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x-=Math.floor(e.x);break;case ec:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y-=Math.floor(e.y);break;case ec:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yf.DEFAULT_IMAGE=null,yf.DEFAULT_MAPPING=300,yf.DEFAULT_ANISOTROPY=1;var bf=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=bd(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bd(this.x,e.x,t.x),this.y=bd(this.y,e.y,t.y),this.z=bd(this.z,e.z,t.z),this.w=bd(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bd(this.x,e,t),this.y=bd(this.y,e,t),this.z=bd(this.z,e,t),this.w=bd(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xf=class extends md{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ac,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bf(0,0,e,t),this.scissorTest=!1,this.viewport=new bf(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yf({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ac,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hf(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sf=class extends xf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cf=class extends yf{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nc,this.minFilter=nc,this.wrapR=ec,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wf=class extends yf{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nc,this.minFilter=nc,this.wrapR=ec,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tf=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ef.setFromMatrixColumn(e,0).length(),i=1/Ef.setFromMatrixColumn(e,1).length(),a=1/Ef.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,n){let r=this.elements;return ap.subVectors(e,t),ap.lengthSq()===0&&(ap.z=1),ap.normalize(),rp.crossVectors(n,ap),rp.lengthSq()===0&&(Math.abs(n.z)===1?ap.x+=1e-4:ap.z+=1e-4,ap.normalize(),rp.crossVectors(n,ap)),rp.normalize(),ip.crossVectors(ap,rp),r[0]=rp.x,r[4]=ip.x,r[8]=ap.x,r[1]=rp.y,r[5]=ip.y,r[9]=ap.y,r[2]=rp.z,r[6]=ip.z,r[10]=ap.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ef.set(r[0],r[1],r[2]).length(),o=Ef.set(r[4],r[5],r[6]).length(),s=Ef.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ep.copy(this);let c=1/a,l=1/o,u=1/s;return ep.elements[0]*=c,ep.elements[1]*=c,ep.elements[2]*=c,ep.elements[4]*=l,ep.elements[5]*=l,ep.elements[6]*=l,ep.elements[8]*=u,ep.elements[9]*=u,ep.elements[10]*=u,t.setFromRotationMatrix(ep),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=td,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=td,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ef=new G,ep=new Tf,tp=new G(0,0,0),np=new G(1,1,1),rp=new G,ip=new G,ap=new G,op=new Tf,sp=new tf,cp=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(bd(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-bd(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(bd(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-bd(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(bd(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-bd(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ld(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cp.DEFAULT_ORDER=`XYZ`;var lp=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},up=0,dp=new G,fp=new tf,pp=new Tf,mp=new G,hp=new G,gp=new G,_p=new tf,vp=new G(1,0,0),yp=new G(0,1,0),bp=new G(0,0,1),xp={type:`added`},Sp={type:`removed`},Cp={type:`childadded`,child:null},wp={type:`childremoved`,child:null},Tp=!0,Ep=!0,em=class e extends md{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=yd(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new cp,r=new tf,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tf},normalMatrix:{value:new af}}),this.matrix=new Tf,this.matrixWorld=new Tf,this.matrixAutoUpdate=Tp,this.matrixWorldAutoUpdate=Ep,this.matrixWorldNeedsUpdate=!1,this.layers=new lp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fp.setFromAxisAngle(e,t),this.quaternion.multiply(fp),this}rotateOnWorldAxis(e,t){return fp.setFromAxisAngle(e,t),this.quaternion.premultiply(fp),this}rotateX(e){return this.rotateOnAxis(vp,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(bp,e)}translateOnAxis(e,t){return dp.copy(e).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vp,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pp.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mp.copy(e):mp.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hp.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pp.lookAt(hp,mp,this.up):pp.lookAt(mp,hp,this.up),this.quaternion.setFromRotationMatrix(pp),r&&(pp.extractRotation(r.matrixWorld),fp.setFromRotationMatrix(pp),this.quaternion.premultiply(fp.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ud(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xp),Cp.child=e,this.dispatchEvent(Cp),Cp.child=null):ud(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),wp.child=e,this.dispatchEvent(wp),wp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pp.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pp.multiply(e.parent.matrixWorld)),e.applyMatrix4(pp),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xp),Cp.child=e,this.dispatchEvent(Cp),Cp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hp,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hp,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dd(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dd(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dd(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ep}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dd(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ep=e}};em.DEFAULT_UP=new G(0,1,0);var K=class extends em{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tm={type:`move`},nm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},im={h:0,s:0,l:0},am={h:0,s:0,l:0};function om(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lf.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lf.workingColorSpace){return this.r=e,this.g=t,this.b=n,lf.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lf.workingColorSpace){if(e=xd(e,1),t=bd(t,0,1),n=bd(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=om(i,r,e+1/3),this.g=om(i,r,e),this.b=om(i,r,e-1/3)}return lf.colorSpaceToWorking(this,r),this}setStyle(e,t=xu){function n(t){t!==void 0&&parseFloat(t)<1&&ld(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ld(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);ld(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xu){let n=rm[e.toLowerCase()];return n===void 0?ld(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=uf(e.r),this.g=uf(e.g),this.b=uf(e.b),this}copyLinearToSRGB(e){return this.r=df(e.r),this.g=df(e.g),this.b=df(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xu){return lf.workingToColorSpace(sm.copy(this),e),Math.round(bd(sm.r*255,0,255))*65536+Math.round(bd(sm.g*255,0,255))*256+Math.round(bd(sm.b*255,0,255))}getHexString(e=xu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lf.workingColorSpace){lf.workingToColorSpace(sm.copy(this),t);let n=sm.r,r=sm.g,i=sm.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=lf.workingColorSpace){return lf.workingToColorSpace(sm.copy(this),t),e.r=sm.r,e.g=sm.g,e.b=sm.b,e}getStyle(e=xu){lf.workingToColorSpace(sm.copy(this),e);let t=sm.r,n=sm.g,r=sm.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(im),this.setHSL(im.h+e,im.s+t,im.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(im),e.getHSL(am),im.s===0&&(im.h=am.h),am.s===0&&(am.h=im.h);let n=Sd(im.h,am.h,t),r=Sd(im.s,am.s,t),i=Sd(im.l,am.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sm=new q;q.NAMES=rm;var cm=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},lm=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},um=class extends em{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cp,this.environmentIntensity=1,this.environmentRotation=new cp,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dm=new G,fm=new G,pm=new G,mm=new G,hm=new G,gm=new G,_m=new G,vm=new G,ym=new G,bm=new G,xm=new bf,Sm=new bf,Cm=new bf,wm=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dm.subVectors(e,t),r.cross(dm);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){dm.subVectors(r,t),fm.subVectors(n,t),pm.subVectors(e,t);let a=dm.dot(dm),o=dm.dot(fm),s=dm.dot(pm),c=fm.dot(fm),l=fm.dot(pm),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mm)!==null&&mm.x>=0&&mm.y>=0&&mm.x+mm.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mm)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mm.x),s.addScaledVector(a,mm.y),s.addScaledVector(o,mm.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xm.setScalar(0),Sm.setScalar(0),Cm.setScalar(0),xm.fromBufferAttribute(e,t),Sm.fromBufferAttribute(e,n),Cm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xm,i.x),a.addScaledVector(Sm,i.y),a.addScaledVector(Cm,i.z),a}static isFrontFacing(e,t,n,r){return dm.subVectors(n,t),fm.subVectors(e,t),dm.cross(fm).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dm.subVectors(this.c,this.b),fm.subVectors(this.a,this.b),dm.cross(fm).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hm.subVectors(r,n),gm.subVectors(i,n),vm.subVectors(e,n);let s=hm.dot(vm),c=gm.dot(vm);if(s<=0&&c<=0)return t.copy(n);ym.subVectors(e,r);let l=hm.dot(ym),u=gm.dot(ym);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hm,a);bm.subVectors(e,i);let f=hm.dot(bm),p=gm.dot(bm);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gm,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _m.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_m,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hm,a).addScaledVector(gm,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tm=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(eh.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(eh.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=eh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,eh):eh.fromBufferAttribute(r,t),eh.applyMatrix4(e.matrixWorld),this.expandByPoint(eh);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),th.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),th.copy(e.boundingBox)),th.applyMatrix4(e.matrixWorld),this.union(th)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,eh),eh.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ch),lh.subVectors(this.max,ch),nh.subVectors(e.a,ch),rh.subVectors(e.b,ch),ih.subVectors(e.c,ch),!ph(fh,nh,rh,ih,lh)))return!1;ah.subVectors(rh,nh),oh.subVectors(ih,rh),sh.subVectors(nh,ih);let t=[0,-ah.z,ah.y,0,-oh.z,oh.y,0,-sh.z,sh.y,ah.z,0,-ah.x,oh.z,0,-oh.x,sh.z,0,-sh.x,-ah.y,ah.x,0,-oh.y,oh.x,0,-sh.y,sh.x,0];return ph(t,nh,rh,ih,lh)?(uh.crossVectors(ah,oh),t=[uh.x,uh.y,uh.z],ph(t,nh,rh,ih,lh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,eh).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(eh).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Em[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Em[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Em[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Em[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Em[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Em[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Em[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Em[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Em)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Em=[new G,new G,new G,new G,new G,new G,new G,new G],eh=new G,th=new Tm,nh=new G,rh=new G,ih=new G,ah=new G,oh=new G,sh=new G,ch=new G,lh=new G,uh=new G,dh=new G,fh=[1,0,0,0,1,0,0,0,1];function ph(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dh.fromArray(e,a);let o=i.x*Math.abs(dh.x)+i.y*Math.abs(dh.y)+i.z*Math.abs(dh.z),s=t.dot(dh),c=n.dot(dh),l=r.dot(dh);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mh=new G,hh=new W,gh=0,_h=class extends md{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=mc,this.version=0,this._normalizationScale=e===void 0?void 0:wd(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hh.fromBufferAttribute(this,t),hh.applyMatrix3(e),this.setXY(t,hh.x,hh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mh.fromBufferAttribute(this,t),mh.applyMatrix3(e),this.setXYZ(t,mh.x,mh.y,mh.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mh.fromBufferAttribute(this,t),mh.applyMatrix4(e),this.setXYZ(t,mh.x,mh.y,mh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mh.fromBufferAttribute(this,t),mh.applyNormalMatrix(e),this.setXYZ(t,mh.x,mh.y,mh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mh.fromBufferAttribute(this,t),mh.transformDirection(e),this.setXYZ(t,mh.x,mh.y,mh.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Td(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ed(e,this.array):Math.round(e*t)}},vh=class extends _h{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yh=class extends _h{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends _h{constructor(e,t,n){super(new Float32Array(e),t,n)}},bh=new Tm,xh=new G,Sh=new G,Ch=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bh.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xh.subVectors(e,this.center);let t=xh.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xh,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xh.copy(e.center).add(Sh)),this.expandByPoint(xh.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wh=0,Th=new Tf,Eh=new em,eg=new G,tg=new Tm,ng=new Tm,rg=new G,ig=new G,ag=new G,og=class e extends md{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=yd(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nd(e)?yh:vh)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new af().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Th.makeRotationFromQuaternion(e),this.applyMatrix4(Th),this}rotateX(e){return Th.makeRotationX(e),this.applyMatrix4(Th),this}rotateY(e){return Th.makeRotationY(e),this.applyMatrix4(Th),this}rotateZ(e){return Th.makeRotationZ(e),this.applyMatrix4(Th),this}translate(e,t,n){return Th.makeTranslation(e,t,n),this.applyMatrix4(Th),this}scale(e,t,n){return Th.makeScale(e,t,n),this.applyMatrix4(Th),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eg).negate(),this.translate(eg.x,eg.y,eg.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&ld(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ud(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tg.setFromBufferAttribute(n),this.morphTargetsRelative?(ig.addVectors(this.boundingBox.min,tg.min),ag.addVectors(this.boundingBox.max,tg.max),this.boundingBox.expandByPoint(ig),this.boundingBox.expandByPoint(ag)):(this.boundingBox.expandByPoint(tg.min),this.boundingBox.expandByPoint(tg.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ud(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ch);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ud(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(tg.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ng.setFromBufferAttribute(n),this.morphTargetsRelative?(ig.addVectors(tg.min,ng.min),ag.addVectors(tg.max,ng.max),tg.expandByPoint(ig),tg.expandByPoint(ag)):(tg.expandByPoint(ng.min),tg.expandByPoint(ng.max))}tg.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rg.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rg));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rg.fromBufferAttribute(a,t),o&&(eg.fromBufferAttribute(e,t),rg.add(eg)),r=Math.max(r,n.distanceToSquared(rg))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ud(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ud(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _h(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _h(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rg.fromBufferAttribute(e,t),rg.normalize(),e.setXYZ(t,rg.x,rg.y,rg.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _h(a,r,i)}if(this.index===null)return ld(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sg=new G,cg=new G,lg=new af,ug=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sg.subVectors(n,t).cross(cg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sg),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lg.getNormalMatrix(e),r=this.coplanarPoint(sg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dg=0,fg=class extends md{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=yd(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tu,this.stencilZFail=Tu,this.stencilZPass=Tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ld(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ld(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ug().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pg=new G,mg=new G,hg=new G,gg=new G,_g=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pg)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pg.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pg.copy(this.origin).addScaledVector(this.direction,t),pg.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mg.copy(e).add(t).multiplyScalar(.5),hg.copy(t).sub(e).normalize(),gg.copy(this.origin).sub(mg);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hg),o=gg.dot(this.direction),s=-gg.dot(hg),c=gg.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mg).addScaledVector(hg,d),f}intersectSphere(e,t){if(e.radius<0)return null;pg.subVectors(e.center,this.origin);let n=pg.dot(this.direction),r=pg.dot(pg)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pg)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,P=ee-ne*M,F=se*oe-P*ae,ce=re*P-ie*se,le=ae*ie-oe*re;if(r){if(F<0||ce<0||le<0)return null}else if((F<0||ce<0||le<0)&&(F>0||ce>0||le>0))return null;let ue=F+ce+le;if(ue===0)return null;let de=N*(F*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vg=class extends fg{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cp,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yg=new Tf,bg=new _g,xg=new Ch,Sg=new G,Cg=new G,wg=new G,Tg=new G,Eg=new G,e_=new G,t_=new G,n_=new W,r_=new W,i_=new W,a_=new bf,o_=new bf,s_=new G,c_=new G,Y=class extends em{constructor(e=new og,t=new vg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){o_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(a_.fromBufferAttribute(a[e],t),o?o_.addScaledVector(a_,r):o_.addScaledVector(a_.sub(n),r))}n.add(o_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xg.copy(n.boundingSphere),xg.applyMatrix4(i),bg.copy(e.ray).recast(e.near),xg.containsPoint(bg.origin)===!1&&(bg.intersectSphere(xg,Sg)===null||bg.origin.distanceToSquared(Sg)>(e.far-e.near)**2)||(yg.copy(i).invert(),bg.copy(e.ray).applyMatrix4(yg),(n.boundingBox===null||bg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=u_(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=u_(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=u_(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=u_(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function l_(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;c_.copy(s),c_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(c_);return c<n.near||c>n.far?null:{distance:c,point:c_.clone(),object:e}}function u_(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cg),e.getVertexAttribute(`position`,c,wg),e.getVertexAttribute(`position`,l,Tg);let u=l_(e,t,n,r,Cg,wg,Tg,s_);if(u){let t=new G;wm.getBarycoord(s_,Cg,wg,Tg,t),i&&(e.getVertexAttribute(`uv`,s,n_),e.getVertexAttribute(`uv`,c,r_),e.getVertexAttribute(`uv`,l,i_),u.uv=new W().addScaledVector(n_,t.x).addScaledVector(r_,t.y).addScaledVector(i_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,n_),e.getVertexAttribute(`uv1`,c,r_),e.getVertexAttribute(`uv1`,l,i_),u.uv1=new W().addScaledVector(n_,t.x).addScaledVector(r_,t.y).addScaledVector(i_,t.z)),o&&(e.getVertexAttribute(`normal`,s,Eg),e.getVertexAttribute(`normal`,c,e_),e.getVertexAttribute(`normal`,l,t_),u.normal=new G().addScaledVector(Eg,t.x).addScaledVector(e_,t.y).addScaledVector(t_,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};wm.getNormal(Cg,wg,Tg,n.normal),u.face=n,u.barycoord=t}return u}var d_=class extends yf{constructor(e=null,t=1,n=1,r,i,a,o,s,c=nc,l=nc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},f_=class extends _h{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},p_=new Tf,m_=new Tf,h_=[],g_=new Tm,__=new Tf,v_=new Y,y_=new Ch,b_=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new f_(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,__)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tm),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,p_),g_.copy(e.boundingBox).applyMatrix4(p_),this.boundingBox.union(g_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ch),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,p_),y_.copy(e.boundingSphere).applyMatrix4(p_),this.boundingSphere.union(y_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(v_.geometry=this.geometry,v_.material=this.material,v_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),y_.copy(this.boundingSphere),y_.applyMatrix4(n),e.ray.intersectsSphere(y_)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,p_),m_.multiplyMatrices(n,p_),v_.matrixWorld=m_,v_.raycast(e,h_);for(let e=0,n=h_.length;e<n;e++){let n=h_[e];n.instanceId=i,n.object=this,t.push(n)}h_.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new f_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new d_(new Float32Array(r*this.count),r,this.count,Ec,mc));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},x_=new Ch,S_=new W(.5,.5),C_=new G,w_=class{constructor(e=new ug,t=new ug,n=new ug,r=new ug,i=new ug,a=new ug){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=td,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),x_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),x_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(x_)}intersectsSprite(e){return x_.center.set(0,0,0),x_.radius=.7071067811865476+S_.distanceTo(e.center),x_.applyMatrix4(e.matrixWorld),this.intersectsSphere(x_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(C_.x=r.normal.x>0?e.max.x:e.min.x,C_.y=r.normal.y>0?e.max.y:e.min.y,C_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(C_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},T_=new Tf,E_=class e{constructor(){this.coordinateSystem=td,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];T_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new w_),n[e].setFromProjectionMatrix(T_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new w_),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},e1=class extends fg{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},t1=new G,n1=new G,r1=new Tf,i1=new _g,a1=new Ch,o1=new G,s1=new G,c1=class extends em{constructor(e=new og,t=new e1){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)t1.fromBufferAttribute(t,e-1),n1.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=t1.distanceTo(n1);e.setAttribute(`lineDistance`,new J(n,1))}else ld(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),a1.copy(n.boundingSphere),a1.applyMatrix4(r),a1.radius+=i,e.ray.intersectsSphere(a1)===!1)return;r1.copy(r).invert(),i1.copy(e.ray).applyMatrix4(r1);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=l1(this,e,i1,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=l1(this,e,i1,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l1(this,e,i1,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=l1(this,e,i1,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function l1(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(t1.fromBufferAttribute(s,i),n1.fromBufferAttribute(s,a),n.distanceSqToSegment(t1,n1,o1,s1)>r)return;o1.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(o1);if(!(c<t.near||c>t.far))return{distance:c,point:s1.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var u1=new G,d1=new G,f1=class extends c1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)u1.fromBufferAttribute(t,e),d1.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+u1.distanceTo(d1);e.setAttribute(`lineDistance`,new J(n,1))}else ld(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},p1=class extends fg{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},m1=new Tf,h1=new _g,g1=new Ch,_1=new G,v1=class extends em{constructor(e=new og,t=new p1){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),g1.copy(n.boundingSphere),g1.applyMatrix4(r),g1.radius+=i,e.ray.intersectsSphere(g1)===!1)return;m1.copy(r).invert(),h1.copy(e.ray).applyMatrix4(m1);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);_1.fromBufferAttribute(l,n),y1(_1,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)_1.fromBufferAttribute(l,a),y1(_1,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function y1(e,t,n,r,i,a,o){let s=h1.distanceSqToPoint(e);if(s<n){let n=new G;h1.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var b1=class extends yf{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},x1=class extends yf{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},S1=class extends yf{constructor(e,t,n=pc,r,i,a,o=nc,s=nc,c,l=wc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},C1=class extends S1{constructor(e,t=pc,n=301,r,i,a=nc,o=nc,s,c=wc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},w1=class extends yf{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},T1=class e extends og{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},E1=class e extends og{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},e0=class e extends og{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},t0=class e extends og{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},n0=class e extends t0{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},r0=class e extends og{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},i0=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ld(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Tf;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(bd(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(bd(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},a0=class extends i0{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},o0=class extends a0{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function s0(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var c0=new G,l0=new G,u0=new s0,d0=new s0,f0=new s0,p0=class extends i0{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(l0.subVectors(r[0],r[1]).add(r[0]),c=l0);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(c0.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=c0),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),u0.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),d0.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),f0.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(u0.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),d0.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),f0.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(u0.calc(s),d0.calc(s),f0.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function m0(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function h0(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function g0(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var _0=class extends i0{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(g0(e,r.x,i.x,a.x,o.x),g0(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},v0=class extends i0{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(g0(e,r.x,i.x,a.x,o.x),g0(e,r.y,i.y,a.y,o.y),g0(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},y0=class extends i0{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},b0=class extends i0{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},x0=class extends i0{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(h0(e,r.x,i.x,a.x),h0(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},S0=class extends i0{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(h0(e,r.x,i.x,a.x),h0(e,r.y,i.y,a.y),h0(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},C0=class extends i0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(m0(o,s.x,c.x,l.x,u.x),m0(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},w0=Object.freeze({__proto__:null,ArcCurve:o0,CatmullRomCurve3:p0,CubicBezierCurve:_0,CubicBezierCurve3:v0,EllipseCurve:a0,LineCurve:y0,LineCurve3:b0,QuadraticBezierCurve:x0,QuadraticBezierCurve3:S0,SplineCurve:C0}),T0=class extends i0{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new w0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new w0[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},E0=class extends T0{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new y0(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new x0(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _0(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new C0([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new a0(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ev=class extends E0{constructor(e){super(e),this.uuid=yd(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new E0().fromJSON(n))}return this}};function tv(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nv(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=lv(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return iv(a,o,n,s,c,l,0),o}function nv(e,t,n,r,i){let a;if(i===oy(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ry(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ry(i/r|0,e[i],e[i+1],a);return a&&Sv(a,a.next)&&(iy(a),a=a.next),a}function rv(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sv(n,n.next)||xv(n.prev,n,n.next)===0)){if(iy(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function iv(e,t,n,r,i,a,o){if(!e)return;!o&&a&&mv(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ov(e,r,i,a):av(e))t.push(c.i,e.i,l.i),iy(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sv(rv(e),t),iv(e,t,n,r,i,a,2)):o===2&&cv(e,t,n,r,i,a):iv(rv(e),t,n,r,i,a,1);break}}}function av(e){let t=e.prev,n=e,r=e.next;if(xv(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&yv(i,s,a,c,o,l,m.x,m.y)&&xv(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ov(e,t,n,r){let i=e.prev,a=e,o=e.next;if(xv(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=gv(p,m,t,n,r),v=gv(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yv(s,u,c,d,l,f,y.x,y.y)&&xv(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yv(s,u,c,d,l,f,b.x,b.y)&&xv(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yv(s,u,c,d,l,f,y.x,y.y)&&xv(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yv(s,u,c,d,l,f,b.x,b.y)&&xv(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sv(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sv(r,i)&&Cv(r,n,n.next,i)&&ey(r,i)&&ey(i,r)&&(t.push(r.i,n.i,i.i),iy(n),iy(n.next),n=e=i),n=n.next}while(n!==e);return rv(n)}function cv(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bv(o,e)){let s=ny(o,e);o=rv(o,o.next),s=rv(s,s.next),iv(o,t,n,r,i,a,0),iv(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function lv(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nv(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_v(o))}i.sort(uv);for(let e=0;e<i.length;e++)n=dv(i[e],n);return n}function uv(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dv(e,t){let n=fv(e,t);if(!n)return t;let r=ny(n,e);return rv(r,r.next),rv(n,n.next)}function fv(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sv(e,n))return n;do{if(Sv(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vv(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ey(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pv(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function pv(e,t){return xv(e.prev,e,t.prev)<0&&xv(t.next,e,e.next)<0}function mv(e,t,n,r){let i=e;do i.z===0&&(i.z=gv(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,hv(i)}function hv(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function gv(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _v(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vv(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yv(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vv(e,t,n,r,i,a,o,s)}function bv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ev(e,t)&&(ey(e,t)&&ey(t,e)&&ty(e,t)&&(xv(e.prev,e,t.prev)||xv(e,t.prev,t))||Sv(e,t)&&xv(e.prev,e,e.next)>0&&xv(t.prev,t,t.next)>0)}function xv(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sv(e,t){return e.x===t.x&&e.y===t.y}function Cv(e,t,n,r){let i=Tv(xv(e,t,n)),a=Tv(xv(e,t,r)),o=Tv(xv(n,r,e)),s=Tv(xv(n,r,t));return!!(i!==a&&o!==s||i===0&&wv(e,n,t)||a===0&&wv(e,r,t)||o===0&&wv(n,e,r)||s===0&&wv(n,t,r))}function wv(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Tv(e){return e>0?1:e<0?-1:0}function Ev(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cv(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ey(e,t){return xv(e.prev,e,e.next)<0?xv(e,t,e.next)>=0&&xv(e,e.prev,t)>=0:xv(e,t,e.prev)<0||xv(e,e.next,t)<0}function ty(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ny(e,t){let n=ay(e.i,e.x,e.y),r=ay(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ry(e,t,n,r){let i=ay(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function iy(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ay(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oy(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var sy=class{static triangulate(e,t,n=2){return tv(e,t,n)}},cy=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ly(e),uy(n,e);let a=e.length;t.forEach(ly);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uy(n,t[e]);let o=sy.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ly(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uy(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dy=class e extends og{constructor(e=new ev([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fy:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cy.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cy.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||ud(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=cy.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=cy.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function se(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return py(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new w0[i.type]().fromJSON(i)),new e(r,t.options)}},fy={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function py(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var my=class e extends r0{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hy=class e extends og{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=bd(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gy=class e extends r0{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_y=class e extends og{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vy=class e extends og{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yy=class e extends og{constructor(e=new ev([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;cy.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];cy.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=cy.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return by(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function by(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var xy=class e extends og{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sy=class e extends r0{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cy=class e extends og{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wy=class e extends og{constructor(e=new S0(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new w0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ty(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(e2(i))i.isRenderTargetTexture?(ld(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(e2(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ey(e){let t={};for(let n=0;n<e.length;n++){let r=Ty(e[n]);for(let e in r)t[e]=r[e]}return t}function e2(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function t2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function n2(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:lf.workingColorSpace}var r2={clone:Ty,merge:Ey},i2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,o2=class extends fg{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i2,this.fragmentShader=a2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ty(e.uniforms),this.uniformsGroups=t2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bf().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new af().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Tf().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},s2=class extends o2{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},c2=class extends fg{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cp,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},l2=class extends c2{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return bd(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dd(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dd(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},u2=class extends fg{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cp,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},d2=class extends fg{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},f2=class extends fg{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function p2(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function m2(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var h2=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},g2=class extends h2{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_u,endingEnd:_u}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:i=e,o=2*t-n;break;case yu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case vu:a=e,s=2*n-t;break;case yu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_2=class extends h2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},v2=class extends h2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},y2=class extends h2{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=S2(n,t,g,y,r);i[p]=b2(x,o,_,b,m)}return i}};function b2(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function x2(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function S2(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=b2(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=x2(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var C2=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=p2(t,this.TimeBufferType),this.values=p2(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:p2(e.times,Array),values:p2(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),m2(e.settings)&&(n.settings={inTangents:p2(e.settings.inTangents,Array),outTangents:p2(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new v2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new g2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new y2(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pu:t=this.InterpolantFactoryMethodDiscrete;break;case mu:t=this.InterpolantFactoryMethodLinear;break;case hu:t=this.InterpolantFactoryMethodSmooth;break;case gu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return ld(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pu;case this.InterpolantFactoryMethodLinear:return mu;case this.InterpolantFactoryMethodSmooth:return hu;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;m2(this.settings)&&(w2(this.settings.inTangents,e),w2(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;m2(this.settings)&&(T2(this.settings.inTangents,e),T2(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ud(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ud(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ud(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ud(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rd(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ud(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,m2(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function w2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function T2(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}C2.prototype.ValueTypeName=``,C2.prototype.TimeBufferType=Float32Array,C2.prototype.ValueBufferType=Float32Array,C2.prototype.DefaultInterpolation=mu;var E2=class extends C2{constructor(e,t,n){super(e,t,n)}};E2.prototype.ValueTypeName=`bool`,E2.prototype.ValueBufferType=Array,E2.prototype.DefaultInterpolation=pu,E2.prototype.InterpolantFactoryMethodLinear=void 0,E2.prototype.InterpolantFactoryMethodSmooth=void 0;var e4=class extends C2{constructor(e,t,n,r){super(e,t,n,r)}};e4.prototype.ValueTypeName=`color`;var t4=class extends C2{constructor(e,t,n,r){super(e,t,n,r)}};t4.prototype.ValueTypeName=`number`;var n4=class extends h2{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tf.slerpFlat(i,0,a,c-o,a,c,s);return i}},r4=class extends C2{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new n4(this.times,this.values,this.getValueSize(),e)}};r4.prototype.ValueTypeName=`quaternion`,r4.prototype.InterpolantFactoryMethodSmooth=void 0;var i4=class extends C2{constructor(e,t,n){super(e,t,n)}};i4.prototype.ValueTypeName=`string`,i4.prototype.ValueBufferType=Array,i4.prototype.DefaultInterpolation=pu,i4.prototype.InterpolantFactoryMethodLinear=void 0,i4.prototype.InterpolantFactoryMethodSmooth=void 0;var a4=class extends C2{constructor(e,t,n,r){super(e,t,n,r)}};a4.prototype.ValueTypeName=`vector`;var o4=class extends em{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},s4=class extends o4{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(em.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},c4=new Tf,l4=new G,u4=new G,d4=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=cc,this.map=null,this.mapPass=null,this.matrix=new Tf,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new w_,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new bf(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;l4.setFromMatrixPosition(e.matrixWorld),t.position.copy(l4),u4.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(u4),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){c4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(c4,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(c4)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},f4=new G,p4=new tf,m4=new G,h4=class extends em{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Tf,this.projectionMatrix=new Tf,this.projectionMatrixInverse=new Tf,this.coordinateSystem=td,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(f4,p4,m4),m4.x===1&&m4.y===1&&m4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f4,p4,m4.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(f4,p4,m4),m4.x===1&&m4.y===1&&m4.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(f4,p4,m4.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},g4=new G,_4=new W,v4=new W,y4=class extends h4{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_d*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vd*2*Math.atan(Math.tan(_d*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){g4.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(g4.x,g4.y).multiplyScalar(-e/g4.z),g4.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(g4.x,g4.y).multiplyScalar(-e/g4.z)}getViewSize(e,t){return this.getViewBounds(e,_4,v4),t.subVectors(v4,_4)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_d*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},b4=class extends d4{constructor(){super(new y4(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vd*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},x4=class extends o4{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(em.DEFAULT_UP),this.updateMatrix(),this.target=new em,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new b4}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},S4=class extends d4{constructor(){super(new y4(90,1,.5,500)),this.isPointLightShadow=!0}},C4=class extends o4{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new S4}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},w4=class extends h4{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},T4=class extends d4{constructor(){super(new w4(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},E4=class extends o4{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(em.DEFAULT_UP),this.updateMatrix(),this.target=new em,this.shadow=new T4}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},e3=class extends og{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},t3=-90,n3=1,r3=class extends em{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new y4(t3,n3,e,t);r.layers=this.layers,this.add(r);let i=new y4(t3,n3,e,t);i.layers=this.layers,this.add(i);let a=new y4(t3,n3,e,t);a.layers=this.layers,this.add(a);let o=new y4(t3,n3,e,t);o.layers=this.layers,this.add(o);let s=new y4(t3,n3,e,t);s.layers=this.layers,this.add(s);let c=new y4(t3,n3,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},i3=class extends y4{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},a3=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=o3.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function o3(){this._document.hidden===!1&&this.reset()}var s3=RegExp(`[\\[\\]\\.:\\/]`,`g`),c3=`[^\\[\\]\\.:\\/]`,l3=`((?:WC+[\\/:])*)`.replace(`WC`,c3),u3=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,c3),d3=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,c3),f3=RegExp(`^`+l3+`([^\\[\\]:\\/]+)?`+u3+d3+`$`),p3=[`material`,`materials`,`bones`,`map`],m3=[`__proto__`,`constructor`,`prototype`],h3=class{constructor(e,t,n){let r=n||g3.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},g3=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(s3,``)}static parseTrackName(e){let t=f3.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);p3.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ld(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(m3.includes(r)||m3.includes(n.objectIndex)||m3.includes(i)||m3.includes(a)){ud(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ud(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ud(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ud(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ud(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ud(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ud(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ud(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ud(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ud(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ud(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){ud(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};g3.Composite=h3,g3.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},g3.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},g3.prototype.GetterByBindingType=[g3.prototype._getValue_direct,g3.prototype._getValue_array,g3.prototype._getValue_arrayElement,g3.prototype._getValue_toArray],g3.prototype.SetterByBindingTypeAndVersioning=[[g3.prototype._setValue_direct,g3.prototype._setValue_direct_setNeedsUpdate,g3.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[g3.prototype._setValue_array,g3.prototype._setValue_array_setNeedsUpdate,g3.prototype._setValue_array_setMatrixWorldNeedsUpdate],[g3.prototype._setValue_arrayElement,g3.prototype._setValue_arrayElement_setNeedsUpdate,g3.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[g3.prototype._setValue_fromArray,g3.prototype._setValue_fromArray_setNeedsUpdate,g3.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function _3(e,t,n,r){let i=v3(r);switch(n){case xc:return e*t;case Ec:case el:return e*t/i.components*i.byteLength;case tl:case nl:return e*t*2/i.components*i.byteLength;case Sc:return e*t*3/i.components*i.byteLength;case Cc:case rl:return e*t*4/i.components*i.byteLength;case il:case al:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ol:case sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ll:case dl:return Math.max(e,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(e,8)*Math.max(t,8)/2;case fl:case pl:case hl:case gl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ml:case _l:case vl:case yl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case eu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ru:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case iu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case au:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ou:case su:case cu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lu:case uu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case du:case fu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function v3(e){switch(e){case cc:case lc:return{byteLength:1,components:1};case dc:case uc:case hc:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case pc:case fc:case mc:return{byteLength:4,components:1};case yc:case bc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?ld(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function y3(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function b3(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var x3={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},S3=class extends Sf{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new b1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new T1(5,5,5),i=new o2({name:`CubemapFromEquirect`,uniforms:Ty(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ac),new r3(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},C3=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new r3(1,10,null),this._boxMesh=new Y(new T1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=e6(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E3(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e6(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E3(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function w3(e,t,n){return new S3(e,{minFilter:sc,generateMipmaps:t,type:hc,colorSpace:Su,depthBuffer:n})}function T3(e,t,n){return new o2({name:e,uniforms:t,vertexShader:x3.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function E3(e){return T3(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function e6(e){return T3(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t6=256,n6=256,r6=512,i6=class{constructor(e){this._cubeMapGenerator=new C3(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Cd(6/i),16),t6),o=Math.min(2*a,n6),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=w3(a,!1,!1),n.texture.minFilter=ac);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a6());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cd(n),n6),r6);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=w3(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a6(){return T3(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new af},alphaMap:{value:null},alphaMapTransform:{value:new af},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new af}},envmap:{envMap:{value:null},envMapRotation:{value:new af},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new af}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new af}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new af},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new af},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new af},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new af}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new af}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new af}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new af},alphaTest:{value:0},uvTransform:{value:new af}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new af},alphaMap:{value:null},alphaMapTransform:{value:new af},alphaTest:{value:0}}},o6={basic:{uniforms:Ey([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:x3.meshbasic_vert,fragmentShader:x3.meshbasic_frag},lambert:{uniforms:Ey([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:x3.meshlambert_vert,fragmentShader:x3.meshlambert_frag},phong:{uniforms:Ey([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:x3.meshphong_vert,fragmentShader:x3.meshphong_frag},standard:{uniforms:Ey([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:x3.meshphysical_vert,fragmentShader:x3.meshphysical_frag},toon:{uniforms:Ey([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:x3.meshtoon_vert,fragmentShader:x3.meshtoon_frag},matcap:{uniforms:Ey([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:x3.meshmatcap_vert,fragmentShader:x3.meshmatcap_frag},points:{uniforms:Ey([X.points,X.fog]),vertexShader:x3.points_vert,fragmentShader:x3.points_frag},dashed:{uniforms:Ey([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:x3.linedashed_vert,fragmentShader:x3.linedashed_frag},depth:{uniforms:Ey([X.common,X.displacementmap]),vertexShader:x3.depth_vert,fragmentShader:x3.depth_frag},normal:{uniforms:Ey([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:x3.meshnormal_vert,fragmentShader:x3.meshnormal_frag},sprite:{uniforms:Ey([X.sprite,X.fog]),vertexShader:x3.sprite_vert,fragmentShader:x3.sprite_frag},background:{uniforms:{uvTransform:{value:new af},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:x3.background_vert,fragmentShader:x3.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new af}},vertexShader:x3.backgroundCube_vert,fragmentShader:x3.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:x3.cube_vert,fragmentShader:x3.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:x3.equirect_vert,fragmentShader:x3.equirect_frag},distance:{uniforms:Ey([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:x3.distance_vert,fragmentShader:x3.distance_frag},shadow:{uniforms:Ey([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:x3.shadow_vert,fragmentShader:x3.shadow_frag}};o6.physical={uniforms:Ey([o6.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new af},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new af},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new af},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new af},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new af},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new af},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new af},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new af},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new af},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new af},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new af},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new af},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new af}}]),vertexShader:x3.meshphysical_vert,fragmentShader:x3.meshphysical_frag};var s6={r:0,b:0,g:0},c6=new Tf,l6=new af;l6.set(-1,0,0,0,1,0,0,0,1);function u6(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new i6(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(s6,n2(e)),n.buffers.color.setClear(s6.r,s6.g,s6.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new T1(1,1,1),new o2({name:`BackgroundCubeMaterial`,uniforms:Ty(o6.backgroundCube.uniforms),vertexShader:o6.backgroundCube.vertexShader,fragmentShader:o6.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c6.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(l6),l.material.toneMapped=lf.getTransfer(i.colorSpace)!==wu,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new _y(2,2),new o2({name:`BackgroundMaterial`,uniforms:Ty(o6.background.uniforms),vertexShader:o6.background.vertexShader,fragmentShader:o6.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=lf.getTransfer(i.colorSpace)!==wu,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function d6(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function f6(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function p6(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(ld(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&ld(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&ld(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function m6(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ug,s=new af,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var h6=256,g6=3,_6=20,v6=256,y6=16,b6=3,x6=new G,S6=new q,C6=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new C3(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=x6}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(S6));let h=new r3(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(h6,Cd(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?h6:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=w3(e,!1,!1),n=Math.log2(e)-g6;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=w3(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w6(),this._integrationMaterial=T6());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/y6);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-b6)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(v6*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E6());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function w6(){return T3(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${v6}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T6(){return T3(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y6}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E6(){return T3(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_6}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eb(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new S3(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new C6(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new C6(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function tb(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dd(`WebGLRenderer: `+e+` extension not supported.`),t}}}function nb(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?yh:vh)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rb(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ib(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ud(`WebGLInfo: Unknown draw mode:`,r)}}}}function ab(e,t,n){let r=new WeakMap,i=new bf;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cf(h,p,m,u);g.type=mc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ob(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sb={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cb(e,t,n,r,i,a){let o=new Sf(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new og;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new s2({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new w4(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sf(t,n,{type:hc,depthBuffer:!1,stencilBuffer:!1}),c=new Sf(t,n,{type:hc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new S1(t,n),a===!0&&(l.format=Tc,l.type=vc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},lf.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sb[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var lb=new yf,ub=new S1(1,1),db=new C1(1),fb=new Cf,pb=new wf,mb=new b1,hb=[],gb=[],_b=new Float32Array(16),vb=new Float32Array(9),yb=new Float32Array(4);function bb(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hb[i];if(a===void 0&&(a=new Float32Array(i),hb[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xb(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sb(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cb(e,t){let n=gb[t];n===void 0&&(n=new Int32Array(t),gb[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xb(n,t))return;e.uniform2fv(this.addr,t),Sb(n,t)}}function Eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xb(n,t))return;e.uniform3fv(this.addr,t),Sb(n,t)}}function e8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xb(n,t))return;e.uniform4fv(this.addr,t),Sb(n,t)}}function t8(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xb(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sb(n,t)}else{if(xb(n,r))return;yb.set(r),e.uniformMatrix2fv(this.addr,!1,yb),Sb(n,r)}}function n8(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xb(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sb(n,t)}else{if(xb(n,r))return;vb.set(r),e.uniformMatrix3fv(this.addr,!1,vb),Sb(n,r)}}function r8(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xb(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sb(n,t)}else{if(xb(n,r))return;_b.set(r),e.uniformMatrix4fv(this.addr,!1,_b),Sb(n,r)}}function i8(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xb(n,t))return;e.uniform2iv(this.addr,t),Sb(n,t)}}function o8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xb(n,t))return;e.uniform3iv(this.addr,t),Sb(n,t)}}function s8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xb(n,t))return;e.uniform4iv(this.addr,t),Sb(n,t)}}function c8(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xb(n,t))return;e.uniform2uiv(this.addr,t),Sb(n,t)}}function u8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xb(n,t))return;e.uniform3uiv(this.addr,t),Sb(n,t)}}function d8(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xb(n,t))return;e.uniform4uiv(this.addr,t),Sb(n,t)}}function f8(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f8(ub):lb,n.setTexture2D(t||a,i)}function m8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pb,i)}function h8(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f8(db):mb,n.setTextureCube(t||a,i)}function g8(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fb,i)}function _8(e){switch(e){case 5126:return wb;case 35664:return Tb;case 35665:return Eb;case 35666:return e8;case 35674:return t8;case 35675:return n8;case 35676:return r8;case 5124:case 35670:return i8;case 35667:case 35671:return a8;case 35668:case 35672:return o8;case 35669:case 35673:return s8;case 5125:return c8;case 36294:return l8;case 36295:return u8;case 36296:return d8;case 35678:case 36198:case 36298:case 36306:case 35682:return p8;case 35679:case 36299:case 36307:return m8;case 35680:case 36300:case 36308:case 36293:return h8;case 36289:case 36303:case 36311:case 36292:return g8}}function v8(e,t){e.uniform1fv(this.addr,t)}function y8(e,t){let n=bb(t,this.size,2);e.uniform2fv(this.addr,n)}function b8(e,t){let n=bb(t,this.size,3);e.uniform3fv(this.addr,n)}function x8(e,t){let n=bb(t,this.size,4);e.uniform4fv(this.addr,n)}function S8(e,t){let n=bb(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function C8(e,t){let n=bb(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function w8(e,t){let n=bb(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function T8(e,t){e.uniform1iv(this.addr,t)}function E8(e,t){e.uniform2iv(this.addr,t)}function ex(e,t){e.uniform3iv(this.addr,t)}function tx(e,t){e.uniform4iv(this.addr,t)}function nx(e,t){e.uniform1uiv(this.addr,t)}function rx(e,t){e.uniform2uiv(this.addr,t)}function ix(e,t){e.uniform3uiv(this.addr,t)}function ax(e,t){e.uniform4uiv(this.addr,t)}function ox(e,t,n){let r=this.cache,i=t.length,a=Cb(n,i),o;xb(r,a)||(e.uniform1iv(this.addr,a),Sb(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f8(ub):lb;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function sx(e,t,n){let r=this.cache,i=t.length,a=Cb(n,i);xb(r,a)||(e.uniform1iv(this.addr,a),Sb(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pb,a[e])}function cx(e,t,n){let r=this.cache,i=t.length,a=Cb(n,i),o;xb(r,a)||(e.uniform1iv(this.addr,a),Sb(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f8(db):mb;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function lx(e,t,n){let r=this.cache,i=t.length,a=Cb(n,i);xb(r,a)||(e.uniform1iv(this.addr,a),Sb(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fb,a[e])}function ux(e){switch(e){case 5126:return v8;case 35664:return y8;case 35665:return b8;case 35666:return x8;case 35674:return S8;case 35675:return C8;case 35676:return w8;case 5124:case 35670:return T8;case 35667:case 35671:return E8;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return rx;case 36295:return ix;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return lx}}var dx=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_8(t.type)}},fx=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}},px=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},mx=/(\w+)(\])?(\[|\.)?/g;function hx(e,t){e.seq.push(t),e.map[t.id]=t}function gx(e,t,n){let r=e.name,i=r.length;for(mx.lastIndex=0;;){let a=mx.exec(r),o=mx.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hx(n,l===void 0?new dx(s,e,t):new fx(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new px(s),hx(n,e)),n=e}}}var _x=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gx(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function vx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var yx=37297,bx=0;function xx(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Sx=new af;function Cx(e){lf._getMatrix(Sx,lf.workingColorSpace,e);let t=`mat3( ${Sx.elements.map(e=>e.toFixed(4))} )`;switch(lf.getTransfer(e)){case Cu:return[t,`LinearTransferOETF`];case wu:return[t,`sRGBTransferOETF`];default:return ld(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function wx(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+xx(e.getShaderSource(t),r)}return i}var Tx={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Ex=new G;function e5(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function t5(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function n5(e){return e!==``}function r5(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i5(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a5=/^[ \t]*#include +<([\w\d./]+)>/gm;function o5(e){return e.replace(a5,s5)}function s5(e,t){let n=x3[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o5(n)}var c5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l5(e){return e.replace(c5,u5)}function u5(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d5(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var f5={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p5={302:`ENVMAP_MODE_REFRACTION`},m5={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h5(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f5[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p5[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m5[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n5).join(`
`),p=e5(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n5).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n5).join(`
`)).length>0&&(g+=`
`)):(h=[d5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n5).join(`
`),g=[d5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:x3.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Tx[t];return n===void 0?(ld(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,x3.colorspace_pars_fragment,function(e,t){let n=Cx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(lf.getLuminanceCoefficients(Ex),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ex.x.toFixed(4)}, ${Ex.y.toFixed(4)}, ${Ex.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n5).join(`
`)),o=o5(o),o=r5(o,n),o=i5(o,n),s=o5(s),s=r5(s,n),s=i5(s,n),o=l5(o),s=l5(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=vx(i,i.VERTEX_SHADER,v),x=vx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=wx(i,b,`vertex`),n=wx(i,x,`fragment`);ud(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):ld(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _x(i,m),w=t5(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,yx)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g5=0,_5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v5(e),t.set(e,n)),n}},v5=class{constructor(e){this.id=g5++,this.code=e,this.usedTimes=0}};function y5(e,t,n,r,i,a){let o=new lp,s=new _5,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&ld(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=o6[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,P=!!i.normalMap,F=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,I=i.diffuseRoughness>0,pe=i.dispersion>0,L=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=de&&!!i.anisotropyMap,ve=fe&&!!i.clearcoatMap,ye=fe&&!!i.clearcoatNormalMap,be=fe&&!!i.clearcoatRoughnessMap,R=I&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,Te=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,et=!!i.gradientMap,tt=!!i.alphaMap,nt=i.alphaTest>0,rt=!!i.alphaHash,it=!!i.extensions,at=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(at=e.toneMapping);let ot=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,st={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:lf.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ot.length-1:null,envMapSize:ie?ot[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:P,displacementMap:F,emissiveMap:ce,normalMapObjectSpace:P&&i.normalMapType===1,normalMapTangentSpace:P&&i.normalMapType===0,packedNormalMap:P&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:_e,clearcoat:fe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:I,diffuseRoughnessMap:R,dispersion:pe,retroreflection:L,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:V,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:et,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:tt,alphaTest:nt,alphaHash:rt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:P&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:tt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(P||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||tt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&P===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:at,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&lf.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&lf.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:it&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(it&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=o6[t];n=r2.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h5(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b5(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x5),r.length>1&&r.sort(t||S5),i.length>1&&i.sort(t||S5)}}}function w5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C5,e.set(t,[i])):n>=r.length?(i=new C5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function E5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var e7=0;function t7(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n7(e){let t=new T5,n=E5(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Tf,o=new Tf;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(t7);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=e7++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function r7(e){let t=new n7(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function i7(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new r7(e),t.set(n,[a])):r>=i.length?(a=new r7(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var a7=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o7=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s7=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],c7=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],l7=new Tf,u7=new G,d7=new G;function f7(e,t,n){let r=new w_,i=new W,a=new W,o=new bf,s=new d2,c=new f2,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new o2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:a7,fragmentShader:o7}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new og;m.setAttribute(`position`,new _h(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(ld(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){ld(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){ld(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sf(i.x,i.y,{format:tl,type:hc,minFilter:ac,magFilter:ac,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new S1(i.x,i.y,mc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=wc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nc,d.map.depthTexture.magFilter=nc}else l.isPointLight?(d.map=new S3(i.x),d.map.depthTexture=new C1(i.x,pc)):(d.map=new Sf(i.x,i.y),d.map.depthTexture=new S1(i.x,i.y,pc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=wc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ac,d.map.depthTexture.magFilter=ac):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nc,d.map.depthTexture.magFilter=nc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),u7.setFromMatrixPosition(l.matrixWorld),e.position.copy(u7),d7.copy(e.position),d7.add(s7[t]),e.up.copy(c7[t]),e.lookAt(d7),e.updateMatrixWorld(),n.makeTranslation(-u7.x,-u7.y,-u7.z),l7.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(l7,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sf(i.x,i.y,{format:tl,type:hc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function p7(e,t){let n=new function(){let t=!1,n=new bf,r=null,i=new bf(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=pd[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new bf().fromArray(ne),ie=new bf().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),se(e.CULL_FACE),le(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function P(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let F={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};F[103]=e.MIN,F[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(P(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ud(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ud(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ud(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ud(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(F[n],F[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?P(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):P(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:P,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?P(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):P(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ud(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ud(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ud(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ud(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ud(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ud(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ud(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ud(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ud(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ud(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function m7(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):id(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),ld(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&ld(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];ld(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||ld(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Cu:lf.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,ld(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)ld(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)ld(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Es]:e.REPEAT,[ec]:e.CLAMP_TO_EDGE,[tc]:e.MIRRORED_REPEAT},ae={[nc]:e.NEAREST,[rc]:e.NEAREST_MIPMAP_NEAREST,[ic]:e.NEAREST_MIPMAP_LINEAR,[ac]:e.LINEAR,[oc]:e.LINEAR_MIPMAP_NEAREST,[sc]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dd(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=nc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?rc:nc),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function P(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function F(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=F(n.start,r.width,4),c=F(t.start,r.width,4);n.start<=i+1&&a===c&&F(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function le(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=P(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=lf.getPrimaries(lf.workingColorSpace),r=o.colorSpace===``?null:lf.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Tc,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ce(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=_3(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else ld(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?ld(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=_3(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,o,s){if(o.image.length!==6)return;let c=P(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=lf.getPrimaries(lf.workingColorSpace),r=o.colorSpace===``?null:lf.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(se(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Tc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?ld(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,me(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);he(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,me(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,me(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function I(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=me(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)he(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)I(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?I(i.__webglFramebuffer[0],t,0):I(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let L=[];function me(e){return Math.min(i.maxSamples,e.samples)}function he(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(lf.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&ld(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ud(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&ld(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&he(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=me(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),de(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(he(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(L.length=0,L.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&L.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,L))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=he,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function h7(e,t){return{convert:function(n,r=``){let i,a=lf.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var g7=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_7=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,v7=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new w1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new o2({vertexShader:g7,fragmentShader:_7,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new _y(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y7=class extends md{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new v7,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new y4;T.viewport=new bf;let E=new y4;E.viewport=new bf;let D=[T,E],O=new i3,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nm,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&ld(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&ld(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Tc:wc,a=_.stencil?vc:pc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sf(d.textureWidth,d.textureHeight,{format:Cc,type:cc,depthTexture:new S1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sf(f.framebufferWidth,f.framebufferHeight,{format:Cc,type:cc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vd*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let N=null,re=new y3;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new y4,o.layers.enable(n),o.viewport=new bf,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new w1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},b7=new Tf,x7=new af;x7.set(-1,0,0,0,1,0,0,0,1);function S7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(b7.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(x7),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,n2(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function C7(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?ld(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):ld(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var w7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T7=null;function E7(){return T7===null&&(T7=new d_(w7,16,16,tl,hc),T7.name=`DFG_LUT`,T7.minFilter=ac,T7.magFilter=ac,T7.wrapS=ec,T7.wrapT=ec,T7.generateMipmaps=!1,T7.needsUpdate=!0),T7}var e9=class{constructor(e={}){let{canvas:t=ad(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([rl,nl,el]),g=new Set([cc,pc,dc,vc,gc,_c]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=xu;let j=0,ee=0,M=null,te=-1,ne=null,N=new bf,re=new bf,ie=null,ae=new q(0),oe=0,se=t.width,P=t.height,F=1,ce=null,le=null,ue=new bf(0,0,se,P),de=new bf(0,0,se,P),fe=!1,I=new w_,pe=new E_,L=!1,me=!1,he=new Tf,ge=new G,_e=new bf,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return M===null?F:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,V,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),ud(`WebGLRenderer: `+e.message),e}function ht(){Se=new tb(R),Se.init(),ft=new h7(R,Se),Ce=new p6(R,Se,e,ft),z=new p7(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new ib(R),B=new b5,V=new m7(R,Se,z,B,Ce,ft,we),Te=new eb(T),Ee=new b3(R),pt=new d6(R,Ee),et=new nb(R,Ee,we,pt),tt=new ob(R,et,Ee,pt,we),lt=new ab(R,Ce,V),ot=new m6(B),nt=new y5(T,Te,Se,Ce,pt,ot),rt=new S7(T,B),it=new w5,at=new i7(Se),ct=new u6(T,Te,z,tt,p,s),st=new f7(T,tt,Ce),mt=new C7(R,we,Ce,z),ut=new f6(R,Se,we),dt=new rb(R,Se,we),we.programs=nt.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=it,T.shadowMap=st,T.state=z,T.info=we}m!==1009&&(w=new cb(m,t.width,t.height,o,r,i));let gt=new y7(T,R);this.xr=gt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(e){e!==void 0&&e!==F&&(F=e,this.setSize(se,P,!1))},this.getSize=function(e){return e.set(se,P)},this.setSize=function(e,n,r=!0){gt.isPresenting?ld(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,P=n,t.width=Math.floor(e*F),t.height=Math.floor(n*F),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*F,P*F).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,P=n,F=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ud(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){ld(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.viewport(N.copy(ue).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),z.scissor(re.copy(de).multiplyScalar(be()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){z.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),w!==null&&w.dispose(),ct.dispose(),it.dispose(),at.dispose(),V.dispose(),B.dispose(),Te.dispose(),tt.dispose(),et.dispose(),pt.dispose(),mt.dispose(),nt.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Ct),gt.removeEventListener(`sessionend`,wt),Tt.stop()};function _t(e){e.preventDefault(),sd(`WebGLRenderer: Context Lost.`),E=!0}function vt(){sd(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),we.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){ud(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){nt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&nt.releaseShaderCache(e)})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ln(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=et.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=Ee.get(c),(g=dt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ee.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),L===!0&&ot.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,on(e,t,r),e.side=0,e.needsUpdate=!0,on(e,t,r),e.side=2):on(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=at.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(L=ot.init(this.clippingPlanes,me))===!0&&ot.setGlobalState(this.clippingPlanes,t),D!==null&&st.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xt(o,n,t,e),r.add(o)}else xt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new y3;Tt.setAnimationLoop(function(e){St&&St(e)}),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){St=e,gt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},gt.addEventListener(`sessionstart`,Ct),gt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ud(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=at.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):I.setFromProjectionMatrix(he,td,t.reversedDepth),me=this.localClippingEnabled,L=ot.init(this.clippingPlanes,me),b=it.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,T.sortObjects)}Et(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(ye=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1)&&ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&ot.beginShadows();let i=x.state.shadowsArray;if(st.render(i,e,t),L===!0&&ot.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tn(n,r,e,i[t]);ye&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];en(b,e,n,n.viewport)}}else r.length>0&&tn(n,r,e,t),ye&&ct.render(e),en(b,e,t)}M!==null&&ee===0&&(V.updateMultisampleRenderTarget(M),V.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),pt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),L===!0&&ot.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=tt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:I;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=tt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function en(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),L===!0&&ot.setGlobalState(T.clippingPlanes,n),r&&z.viewport(N.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function tn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sf(1,1,{generateMipmaps:!0,type:e?hc:cc,minFilter:sc,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lf.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),L===!0&&ot.setGlobalState(T.clippingPlanes,r),nn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rn(o,t,n,s,l,c)}}function rn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function an(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function on(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=nt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=nt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Te.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return H(e,s),d}else s.uniforms=nt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=nt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ot.uniform),H(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=an(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function sn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=on(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_x.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function H(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=ve),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:lf.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Te.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(L===!0&&(me===!0||e!==ne)){let t=e===ne&&r.id===te;ot.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ot.numPlanes||v.numIntersection!==ot.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===an(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?sn(r,t,i,s,h):on(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&lt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=E7()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&un(j,k),a&&r.fog===!0&&rt.refreshFogUniforms(j,a),rt.refreshMaterialUniforms(j,r,F,P,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}_x.upload(R,cn(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_x.upload(R,cn(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,w),mt.bind(n,w)}}return w}function un(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,z.viewport(N),z.scissor(re),z.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(ue).multiplyScalar(F).round(),re.copy(de).multiplyScalar(F).round(),ie=fe;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(N),z.scissor(re),z.setScissorTest(ie),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}te=-1};function dn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ud(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){ud(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ud(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,ft.convert(u),ft.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await fd(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,z.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return td}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lf._getDrawingBufferColorSpace(e),t.unpackColorSpace=lf._getUnpackColorSpace()}},t9={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},n9=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},r9=new w4(-1,1,1,-1,0,1),i9=new class extends og{constructor(){super(),this.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new J([0,2,0,0,2,0],2))}},a9=class{constructor(e){this._mesh=new Y(i9,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r9)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},o9=class extends n9{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof o2?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=r2.clone(e.uniforms),this.material=new o2({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new a9(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},s9=class extends n9{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},c9=class extends n9{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},l9=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new Sf(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hc}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new o9(t9),this.copyPass.material.blending=0,this.timer=new a3}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}s9!==void 0&&(r instanceof s9?n=!0:r instanceof c9&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},u9={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},d9=class extends n9{constructor(){super(),this.isOutputPass=!0,this.uniforms=r2.clone(u9.uniforms),this.material=new s2({name:u9.name,uniforms:this.uniforms,vertexShader:u9.vertexShader,fragmentShader:u9.fragmentShader}),this._fsQuad=new a9(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lf.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},f9={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},p9=class e extends n9{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sf(i,a,{type:hc,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Sf(i,a,{type:hc,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Sf(i,a,{type:hc,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=f9;this.highPassUniforms=r2.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new o2({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=r2.clone(t9.uniforms),this.blendMaterial=new o2({uniforms:this.copyUniforms,vertexShader:t9.vertexShader,fragmentShader:t9.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new vg,this._fsQuad=new a9(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new o2({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new o2({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};p9.BlurDirectionX=new W(1,0),p9.BlurDirectionY=new W(0,1);function m9(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new og;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=h9(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=h9(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function h9(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?mc:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _h(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var g9=new G;function _9(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;g9.copy(t),g9[r]=0,g9.normalize();let l=.5*o/(o+s),u=1-g9.angleTo(e)/c;return Math.sign(g9[n])===1?u*l:s/(o+s)+l+l*(1-u)}var v9=class e extends T1{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new G,c=new G,l=new G(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new G,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=_9(m,c,`z`,`y`,i,n),f[a+1]=1-_9(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-_9(m,c,`z`,`y`,i,n),f[a+1]=1-_9(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-_9(m,c,`x`,`z`,i,e),f[a+1]=_9(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-_9(m,c,`x`,`z`,i,e),f[a+1]=1-_9(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-_9(m,c,`x`,`y`,i,e),f[a+1]=1-_9(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=_9(m,c,`x`,`y`,i,e),f[a+1]=1-_9(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},y9=e=>new G(...e),b9=class{parts=new Map;add(e,t,n=[0,0,0],r=[0,0,0],i=1){let a=t.index?t.toNonIndexed():t.clone();t.userData.shared||t.dispose();for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);let o=typeof i==`number`?new G(i,i,i):y9(i);a.applyMatrix4(new Tf().compose(y9(n),new tf().setFromEuler(new cp(...r)),o));let s=this.parts.get(e)??[];return s.push(a),this.parts.set(e,s),a}pair(e,t,n=[0,0,0],r=[0,0,0],i=1){let a=this.add(e,t,n,r,i).clone();a.applyMatrix4(new Tf().makeScale(-1,1,1));for(let e of[`position`,`normal`]){let t=a.getAttribute(e).array;for(let e=0;e<t.length;e+=9)for(let n=0;n<3;n++){let r=t[e+3+n];t[e+3+n]=t[e+6+n],t[e+6+n]=r}}this.parts.get(e).push(a)}build(e){let t=new K;for(let[n,r]of this.parts){let i=new Y(m9(r),e[n]);r.forEach(e=>e.dispose());let a=n!==`glow`&&n!==`head`&&n!==`tail`;i.castShadow=a,i.receiveShadow=a,t.add(i)}return t}},x9=new Map,Z=(e,t,n,r=.05)=>{let i=`${e},${t},${n},${r}`,a=x9.get(i);if(!a){let o=new v9(e,t,n,Math.max(e,t,n)>.8&&Math.max(e,t,n)<3?2:1,Math.min(r,e/2.01,t/2.01,n/2.01));a=o.toNonIndexed(),o.dispose();for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);a.userData.shared=!0,x9.set(i,a)}return a},Q=(e,t,n,r=16,i=!1)=>new t0(e,t,n,r,1,i),S9=(e,t=14)=>new xy(e,t,Math.ceil(t*.7)),C9=(e,t,n=24)=>new Cy(e,t,8,n);function $(e,t,n=.04,r=8){let i=y9(e),a=y9(t).sub(i);return new t0(n,n,a.length(),r).applyQuaternion(new tf().setFromUnitVectors(new G(0,1,0),a.normalize())).translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2)}var w9=(e,t=.05,n=20)=>new wy(new p0(e.map(y9)),n,t,8),T9=e=>new ev(e.map(([e,t])=>new W(e,t))),E9=(e,t)=>({depth:e-t*2,bevelEnabled:t>0,bevelThickness:t,bevelSize:t,bevelOffset:-t,bevelSegments:2}),eS=(e,t,n=.05)=>new dy(T9(e),E9(t,n)).rotateY(-Math.PI/2).translate(t/2-n,0,0),tS=(e,t,n=.02)=>new dy(T9(e),E9(t,n)).rotateX(Math.PI/2).translate(0,t-n,0);function nS(e,t=28){let n=[...e].sort((e,t)=>e.z-t.z),r=[],i=[],a=(e,t)=>Math.sign(e)*Math.abs(e)**t;for(let e of n)for(let n=0;n<t;n++){let i=n/t*Math.PI*2,o=2/(e.n??2),s=a(Math.sin(i),o),c=s<0?1-(e.keel??0)*-s:1;r.push(a(Math.cos(i),o)*e.w*c,e.y+s*e.h,e.z)}for(let e=0;e<n.length-1;e++)for(let n=0;n<t;n++){let r=e*t+n,a=e*t+(n+1)%t,o=a+t,s=r+t;i.push(r,a,s,a,o,s)}for(let[e,a]of[[0,!0],[n.length-1,!1]]){let o=r.length/3;r.push(0,n[e].y,n[e].z);for(let n=0;n<t;n++){let r=e*t+n,s=e*t+(n+1)%t;i.push(o,a?s:r,a?r:s)}}let o=new og;return o.setAttribute(`position`,new J(r,3)),o.setIndex(i),o.computeVertexNormals(),o}function rS(e,t,n,r={}){let i=new b9,a=n/2,o=t*.62,s=r.tread===`knob`,c=[0,0,Math.PI/2],l=(e,t=30)=>new hy(e.map(([e,t])=>new W(e,t)),t);i.add(`rubber`,l([[o,-a*.8],[t*.8,-a],[t*.95,-a*.82],[t,-a*.4],[t,a*.4],[t*.95,a*.82],[t*.8,a],[o,a*.8]]),[0,0,0],c);let u=s?16:26;for(let e=0;e<u;e++){let n=e/u*Math.PI*2,r=t*(s?1.02:1),o=s?.24:.1;for(let e of[-1,1]){let c=n+(e>0?Math.PI/u:0);i.add(`rubber`,new T1(a*(s?.75:.6),s?t*.12:.025,t*o),[e*a*.45,Math.cos(c)*r,Math.sin(c)*r],[c,e*.25,0])}}i.add(`metal`,l([[o*.93,-a*.8],[o,-a*.8],[o*.86,0],[o,a*.8],[o*.93,a*.8]]),[0,0,0],c);let d=r.spokes??5;for(let e=0;e<d;e++){let n=e/d*Math.PI*2;for(let e of[-1,1])i.add(`metal`,new T1(a*.22,o*.92,t*.1),[e*a*.45,Math.cos(n)*o*.45,Math.sin(n)*o*.45],[n,0,0])}return i.add(`dark`,Q(o*.22,o*.22,n*1.05,12),[0,0,0],c),i.add(`metal`,Q(o*.62,o*.62,.03,20),[0,0,0],c),i.build(e)}function iS(e,t,n,r,i){let a=[.26,t[1]+.62*Math.cos(n),t[2]+.62*Math.sin(n)],o=[0,(t[1]+a[1])/2,(t[2]+a[2])/2];e.add(`suit`,nS([{z:-.4,w:.19,h:.16,y:0},{z:-.15,w:.17,h:.14,y:0},{z:.15,w:.25,h:.17,y:0},{z:.34,w:.2,h:.13,y:0}],16),o,[n-Math.PI/2,0,0]),e.add(`paint`,Z(.3,.34,.12,.05),[0,o[1]+.1+.12*Math.sin(n),o[2]-.16*Math.cos(n)],[n,0,0]);let s=[a[0]+.12,(a[1]+r[1])/2-.1,(a[2]+r[2])/2-.04],c=[.32,Math.max(t[1],i[1]+.35)+.04,Math.max(t[2],i[2])+.36];e.pair(`suit`,$(a,s,.075)),e.pair(`suit`,$(s,r,.06)),e.pair(`dark`,S9(.08),r),e.pair(`paint`,S9(.12),a),e.pair(`suit`,$([.13,t[1],t[2]],c,.1)),e.pair(`suit`,$(c,i,.075)),e.pair(`dark`,Z(.13,.12,.32,.04),[i[0],i[1]-.02,i[2]+.06]),e.pair(`metal`,S9(.085),c);let l=[0,a[1]+.24,a[2]+.1];e.add(`paint`,S9(.18,18),l,[0,0,0],[.92,1.05,1.12]),e.add(`glass`,new xy(.187,16,8,Math.PI*.15,Math.PI*.7,Math.PI*.32,Math.PI*.3),l,[0,0,0],[.92,1.05,1.14])}function aS(e,t,n=0){return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObj = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vObj;
        float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        float n3(vec3 p) {
          vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        float blot = n3(vObj * 5.0) * .6 + n3(vObj * 17.0) * .4;
        float low = smoothstep(1.1, .1, vObj.y);
        float dirt = clamp(smoothstep(.45, .85, blot + low * .35) * ${t.toFixed(2)} * (.35 + low), 0.0, 1.0);
        float scratch = smoothstep(.93, 1.0, n3(vec3(vObj.x * 90.0, vObj.y * 60.0, vObj.z * 3.0)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.045, .04, .05), dirt);
        diffuseColor.rgb += scratch * .05 + ${n.toFixed(2)} * step(.93, h3(floor(vObj * 160.0)));
        roughnessFactor = clamp(roughnessFactor + dirt * .5 + scratch * .15 + (blot - .5) * .12, .04, 1.0);`)},e.customProgramCacheKey=()=>`weathered${t}${n}`,e}function oS(e){let t=new q(e),n=(e,t,n)=>new c2({color:e,roughness:t,metalness:n,side:2});return{paint:aS(new l2({color:t.clone().multiplyScalar(.62),roughness:.38,metalness:.45,clearcoat:1,clearcoatRoughness:.06,side:2,emissive:t,emissiveIntensity:.05}),.75,.05),shell:aS(new l2({color:5987944,roughness:.42,metalness:.55,clearcoat:.6,clearcoatRoughness:.2,side:2}),.8,.02),dark:aS(n(2368811,.6,.35),.5),metal:aS(n(0xb4b8c2,.26,.95),.6),rubber:aS(n(1052691,.88,0),.9),glass:new l2({color:658708,roughness:.04,metalness:.2,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2,side:2}),suit:aS(n(3355709,.72,.1),.2),glow:new vg({color:t.clone().multiplyScalar(2.1),transparent:!0}),head:new vg({color:new q(2.6,2.7,3)}),tail:new vg({color:new q(2.6,.12,.1)})}}var sS=e=>`#${e.toString(16).padStart(6,`0`)}`,cS=e=>V[+(e>0)].color;function lS(e){let{field:{w:t,l:n},goal:r}=Ce[e],i=document.createElement(`canvas`),a=2048/(2*n);i.height=2048,i.width=Math.round(2*t*a);let o=i.getContext(`2d`);o.setTransform(a,0,0,a,i.width/2,i.height/2);let s=(e,t=.55)=>{o.strokeStyle=e,o.fillStyle=e,o.lineWidth=t},c=(e,t,n,r=0,i=Math.PI*2)=>{o.beginPath(),o.arc(e,t,n,r,i),o.stroke()},l=(e,n=t)=>{o.beginPath(),o.moveTo(-n,e),o.lineTo(n,e),o.stroke()},u=(e,t,n=.9)=>{o.beginPath(),o.arc(e,t,n,0,7),o.fill()};switch(s(`#fff`),l(0),e){case`soccer`:c(0,0,19),u(0,0);for(let e of[-1,1])s(`#fff`),o.strokeRect(-30,e>0?n-26:-n,60,26),u(0,e*(n-18)),c(0,e*(n-18),14,e>0?Math.PI+.61:.61,e>0?-.61:Math.PI-.61),s(sS(cS(e)),.8),o.strokeRect(-19,e>0?n-11:-n,38,11),o.globalAlpha=.28,o.fillRect(-19,e>0?n-11:-n,38,11),o.globalAlpha=1;break;case`hockey`:s(`#ff4a55`,1.1),l(0),s(`#4a8cff`,1.4),l(26),l(-26),s(`#4a8cff`,.6),c(0,0,14),u(0,0,1),s(`#ff4a55`,.5);for(let e of[-1,1])for(let t of[-26,26])c(t,e*48,12),u(t,e*48,1);for(let e of[-1,1])s(`#ff4a55`,.5),l(e*r.z),s(sS(cS(e)),.6),o.beginPath(),o.arc(0,e*r.z,11,e>0?Math.PI:0,e>0?0:Math.PI),o.stroke(),o.globalAlpha=.4,o.fill(),o.globalAlpha=1;break;case`basketball`:o.strokeRect(-t+1.2,-n+1.2,2*t-2.4,2*n-2.4),c(0,0,11),c(0,0,3.5);for(let e of[-1,1]){let t=r.z-25;s(sS(cS(e)),.6),o.globalAlpha=.42,o.fillRect(-10,e>0?t:-n,20,n-t),o.globalAlpha=1,s(`#fff`),o.strokeRect(-10,e>0?t:-n,20,n-t),c(0,e*t,10),c(0,e*r.z,B.arc,e>0?Math.PI:0,e>0?0:Math.PI);for(let t of[-B.arc,B.arc])o.beginPath(),o.moveTo(t,e*r.z),o.lineTo(t,e*n),o.stroke()}break;case`football`:for(let e=-8;e<=8;e++)s(`#fff`,e%2?.3:.6),l(e*9.8);s(`#fff`,.4);for(let e=-76;e<=76;e+=1.96)for(let n of[-t+4,-9,9,t-4])o.beginPath(),o.moveTo(n-1,e),o.lineTo(n+1,e),o.stroke();for(let e of[-1,1]){o.save(),o.beginPath(),o.rect(-t,e>0?80:-n,2*t,n-80),o.clip(),s(sS(cS(e)),2.6),o.globalAlpha=.5;for(let e=-t-30;e<t+30;e+=7)o.beginPath(),o.moveTo(e,78),o.lineTo(e+24,n+2),o.moveTo(e,-78),o.lineTo(e+24,-n-2),o.stroke();o.restore(),s(`#fff`,.9),l(e*80)}}let d=new x1(i);return d.anisotropy=8,d.colorSpace=xu,d.flipY=!1,d}function uS(e,t,n,r,i){let a=Math.max(1,Math.round(n.length()/i)),o=Math.max(1,Math.round(r.length()/i)),s=new G,c=(i,a)=>{s.copy(t).addScaledVector(n,i).addScaledVector(r,a),e.push(s.x,s.y,s.z)};for(let e=0;e<=a;e++)c(e/a,0),c(e/a,1);for(let e=0;e<=o;e++)c(0,e/o),c(1,e/o)}var dS=class{sport;root=new K;mats=[];lit=[0,0];constructor(e){this.sport=e;for(let e of[-1,1])this.end(e)}end(e){let{goal:{w:t,h:n,z:r,depth:i}}=Ce[this.sport],a=cS(e),o=oS(a),s=new b9,c=[],l=(t,n,r)=>new G(t,n,r*e),u=r*e,d=B.frame;switch(this.sport){case`soccer`:case`hockey`:{let a=r+i,o=this.sport===`soccer`?n:n*.8;for(let f of[-t,t])s.add(`glow`,Q(d,d,n,14),[f,n/2,u]),s.add(`dark`,Q(d*1.8,d*2.2,.5,14),[f,.25,u]),s.add(`metal`,$([f,.1,a*e],[f,o,a*e],d*.55)),s.add(`metal`,$([f,n,u],[f,o,a*e],d*.55)),s.add(`metal`,$([f,.15,u],[f,.15,a*e],d*.55)),uS(c,l(f,0,r),l(0,0,i),l(0,o,0),1.1);s.add(`glow`,$([-t,n,u],[t,n,u],d,14)),s.add(`metal`,$([-t,o,a*e],[t,o,a*e],d*.55)),s.add(`metal`,$([-t,.15,a*e],[t,.15,a*e],d*.55)),uS(c,l(-t,0,a),l(2*t,0,0),l(0,o,0),1.1),uS(c,l(-t,n,r),l(2*t,0,0),l(0,o-n,i),1.1);break}case`basketball`:{let a=r+t+1;s.add(`glow`,C9(t,d*.8,48),[0,n,u],[Math.PI/2,0,0]),s.add(`metal`,Z(2.6,.5,1.2,.08),[0,n,(r+t+.4)*e]);for(let e=0;e<18;e++)for(let i of[-1,1]){let a=l(Math.cos(e*.349)*t,n,r+Math.sin(e*.349)*t);for(let o=1;o<=4;o++){let s=(e+o*i/2)*.349,u=t*(1-o*.11),d=l(Math.cos(s)*u,n-o*1.05,r+Math.sin(s)*u);c.push(a.x,a.y,a.z,d.x,d.y,d.z),a=d}}let o=new Y(new T1(16.6,10.6,.25),new l2({color:0x9fb6d8,transparent:!0,opacity:.2,roughness:.05,metalness:.1,depthWrite:!1}));o.position.set(0,n+4,(a+.2)*e),this.root.add(o);for(let t of[n-1.3,n+9.3])s.add(`shell`,Z(17.2,.5,.6,.08),[0,t,(a+.2)*e]);for(let t of[-8.4,8.4])s.add(`shell`,Z(.5,11,.6,.08),[t,n+4,(a+.2)*e]);for(let t of[n+.8,n+5.2])s.add(`glow`,Z(6,.25,.1,.02),[0,t,(a-.02)*e]);for(let t of[-2.9,2.9])s.add(`glow`,Z(.25,4.6,.1,.02),[t,n+3,(a-.02)*e]);for(let t of[-2.4,2.4])s.add(`dark`,$([t,n+3,(a+.5)*e],[t,n-1,(r+i+4)*e],.4)),s.add(`dark`,$([t,n+7,(a+.5)*e],[t,n-1,(r+i+4)*e],.28));s.add(`dark`,Z(7,n+1,3,.2),[0,(n+1)/2-.6,(r+i+5)*e]),s.add(`paint`,Z(7.2,1.2,3.2,.2),[0,3,(r+i+5)*e]);break}case`football`:s.add(`shell`,Q(.75,.75,n-2,18),[0,(n-2)/2,(r+i)*e]),s.add(`paint`,Q(1,1,4,18),[0,2,(r+i)*e]),s.add(`shell`,w9([[0,n-2.2,(r+i)*e],[0,n-.9,(r+i*.9)*e],[0,n-.1,(r+i*.45)*e],[0,n,u]],.6)),s.add(`glow`,$([-t,n,u],[t,n,u],d,14));for(let e of[-t,t])s.add(`glow`,$([e,n,u],[e,B.uprights,u],d,14)),s.add(`tail`,Z(.12,.8,1.8,.02),[e,B.uprights+.6,u])}if(c.length){let e=new og;e.setAttribute(`position`,new J(c,3)),this.root.add(new f1(e,new e1({color:new q(a).lerp(new q(0xffffff),.5),transparent:!0,opacity:this.sport===`basketball`?.75:.34,depthWrite:!1})))}this.root.add(s.build(o)),this.mats.push(o)}flash(e){this.lit[+(e===0)]=1}update(e){this.mats.forEach((t,n)=>{this.lit[n]=Math.max(0,this.lit[n]-e*.5);let r=this.lit[n];t.glow.color.set(cS(n?1:-1)).multiplyScalar(1.05+r*3*(.6+.4*Math.sin(r*60)))})}dispose(){for(let e of this.mats)Object.values(e).forEach(e=>e.dispose())}},fS={uTime:{value:0},uLightPos:{value:Array.from({length:8},()=>new bf(0,-999,0,0))},uLightCol:{value:Array.from({length:8},()=>new q(0))},uLightDir:{value:Array.from({length:8},()=>new bf(0,1,0,1.7))},uShock:{value:Array.from({length:6},()=>new bf(0,0,99,0))},uHoles:{value:Array.from({length:4},()=>new bf(0,0,0,0))},uTint:{value:new q},uHaze:{value:new q},uDanger:{value:0},tMirror:{value:null},uView:{value:new bf(0,0,1,1)},uMirror:{value:1}},pS=new q(0xff2a1f),mS=64,hS=512,gS;function _S(){if(gS)return gS;let e=e=>Float32Array.from({length:4096},(t,n)=>{let r=Math.sin((n+1)*12.9898+e*78.233)*43758.5453;return r-Math.floor(r)}),t=[e(1),e(2)],n=(e,t,n,r)=>{let i=Math.floor(t),a=Math.floor(n),o=t-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(t,n)=>e[(n%r+r)%r*mS+(t%r+r)%r];return(u(i,a)*(1-c)+u(i+1,a)*c)*(1-l)+(u(i,a+1)*(1-c)+u(i+1,a+1)*c)*l},r=new Uint8Array(hS*hS*4);for(let e=0;e<hS;e++)for(let i=0;i<hS;i++){let a=i/hS*mS,o=e/hS*mS,s=n(t[0],a/4,o/4,16)*.5+n(t[1],a/2,o/2,32)*.28+n(t[0],a,o,64)*.15+n(t[1],a,o,64)*.07;r.set([n(t[0],a,o,64)*255,n(t[1],a,o,64)*255,s*255,255],(e*hS+i)*4)}return gS=new d_(r,hS,hS),gS.wrapS=gS.wrapT=Es,gS.magFilter=ac,gS.minFilter=sc,gS.generateMipmaps=!0,gS.anisotropy=8,gS.needsUpdate=!0,gS}var vS={turf:`
    float blade = n2(p * 22.0) * .5 + n2(p * 9.0) * .5, mow = step(.5, fract(p.y / 19.6));
    alb = mix(vec3(.010, .042, .018), vec3(.034, .120, .040), blade * .75 + mid * .3) * mix(.72, 1.1, mow); gWet = 0.0;`,ice:`
    float scr = smoothstep(.965, 1.0, n2(vec2(p.x * 7.0 + p.y * 2.0, p.y * .7 - p.x * .3))) + smoothstep(.97, 1.0, n2(vec2(p.x * .8, p.y * 8.0 + p.x)));
    alb = mix(vec3(.070, .105, .150), vec3(.115, .160, .215), mid) + scr * .06 * aa; gWet = .62 - scr * .25;`,wood:`
    vec2 b = vec2(p.x / 1.7, p.y / 13.0); b.y += h2(vec2(floor(b.x), 3.0)) * 7.0; vec2 bc = floor(b), bf = abs(fract(b) - .5);
    float grain = n2(vec2(p.x * 9.0, p.y * .9 + h2(bc) * 40.0));
    alb = mix(vec3(.080, .034, .012), vec3(.170, .080, .030), h2(bc) * .6 + grain * .5) * mix(1.0, .55, smoothstep(.475, .495, bf.x) * aa); gWet = .30;`,sand:`
    float rip = sin(dot(p, vec2(.8, .6)) * 1.6 + n2(p * .15) * 7.0) * .5 + .5;
    float dune = big * .55 + mid * .45;
    alb = mix(vec3(.30, .20, .11), vec3(.50, .36, .21), dune) * (.84 + rip * .16 * aa);
    gWet = 0.0;`,clay:`
    vec2 cg = p / 2.6, ci = floor(cg), cf = fract(cg); float d1 = 8.0, d2 = 8.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j)), q = o + vec2(h2(ci + o), h2(ci + o + 17.0)) * .9 - cf; float d = dot(q, q);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
    float clayCrack = smoothstep(.09, .0, sqrt(d2) - sqrt(d1)) * smoothstep(140.0, 25.0, far);
    float clayFine = smoothstep(.985, 1.0, n2(p * 3.1)) * aa;
    alb = mix(vec3(.50, .45, .37), vec3(.64, .58, .48), mid * .7 + big * .3) * (1.0 - clayCrack * .62 - clayFine * .25);
    // The plates' edges curl up and catch the light.
    alb += vec3(.04, .035, .03) * smoothstep(.2, .09, sqrt(d2) - sqrt(d1)) * (1.0 - clayCrack);
    gWet = 0.0;`,stone:`
    vec2 stP = vec2(p.x / 2.6, p.y / 1.7); stP.x += step(1.0, mod(floor(stP.y), 2.0)) * .5 + h2(vec2(floor(stP.y), 9.0)) * .3;
    vec2 stC = floor(stP), stF = fract(stP), stE = min(stF, 1.0 - stF) * vec2(2.6, 1.7);
    float stJoint = smoothstep(.07, .02, min(stE.x, stE.y)) * aa, stTone = h2(stC), stWear = smoothstep(.0, .5, min(stE.x, stE.y));
    float stCrack = smoothstep(.985, 1.0, n2(vec2(stF.x * 6.0 + stTone * 30.0, stF.y * 1.5))) * step(.82, stTone) * aa;
    alb = mix(vec3(.34, .25, .16), vec3(.52, .40, .27), stTone * .55 + mid * .35 + big * .1) * (.9 + stWear * .12);
    alb = mix(alb, vec3(.10, .075, .055), stJoint * .85) * (1.0 - stCrack * .5);
    gWet = 0.0;`,snow:`
    float drift = smoothstep(.42, .68, big + (mid - .5) * .35);
    vec3 ice = mix(vec3(.070, .105, .150), vec3(.115, .160, .215), mid);
    vec3 pack = mix(vec3(.26, .30, .37), vec3(.40, .45, .53), n2(p * 3.0)) * (.9 + .1 * n2(p * 11.0));
    alb = mix(ice, pack, drift) + step(.992, n2(p * 37.0)) * .15 * aa * drift;
    // Matte: frosted ice and snow, no glassy sheen.
    gWet = 0.0;`};function yS(e,t){if(e.edges.length>48)throw Error(`${e.name} has ${e.edges.length} walls; the floor shader takes 48`);let n=Array.from({length:48},(t,n)=>{let r=e.edges[n];return r?new bf(r.ax,r.az,r.bx,r.bz):new bf}),r=new c2({color:0xffffff,roughness:1,metalness:0,envMapIntensity:.35}),i=e.sport&&Ce[e.sport],a=e.sport?lS(e.sport):null,o=new W(i?.field.w??1,i?.field.l??1);r.addEventListener(`dispose`,()=>a?.dispose());let s=i?.surface??e.surface;r.customProgramCacheKey=()=>`ground-${e.edges.length}-${s}-${e.sinkholes?`holes`:``}`,r.onBeforeCompile=r=>{Object.assign(r.uniforms,fS,{uHazard:{value:pS},uShrink:t,uEdges:{value:n},tMarks:{value:a},uField:{value:o},tNoise:{value:_S()}}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = (modelMatrix * vec4(position, 1.0)).xyz;`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vW;
      uniform float uTime, uDanger, uShrink, uMirror; uniform vec3 uTint, uHaze, uHazard; uniform sampler2D tMirror, tNoise, tMarks; uniform vec2 uField; uniform vec4 uView;
      uniform vec4 uLightPos[8], uLightDir[8], uShock[6]; uniform vec3 uLightCol[8]; uniform vec4 uEdges[48], uHoles[4];
      float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p) { return texture2D(tNoise, p / 64.0).r; }
      float fbm(vec2 p) { return texture2D(tNoise, p / 16.0).b; }
      float gWet; vec3 gGlow; float gEdge, gShade; vec2 gRip; vec4 gMark; float gCrack = 0.0, gScorch = 0.0;`).replace(`#include <map_fragment>`,`
        vec2 p = vW.xz; float far = distance(cameraPosition, vW);
        ${e.sinkholes?`
        // Sinkholes: cracks that glow and spread before it goes, then a ragged hole with a scorched lip.
        for (int i = 0; i < 4; i++) {
          vec4 h = uHoles[i];
          if (h.w <= 0.0) continue;
          vec2 q = p - h.xy; float d = length(q), ang = atan(q.y, q.x);
          float jag = 1.0 + (texture2D(tNoise, vec2(ang * 1.3, h.x * .01)).r - .5) * .22;
          if (h.z > 0.0) {
            if (d < h.z * jag) discard;
            gScorch = max(gScorch, smoothstep(h.z * jag + 3.0, h.z * jag, d));
          } else {
            float k = -h.z, reach = h.w * (.35 + .75 * k);
            float web = abs(fract(texture2D(tNoise, q / 40.0).b * 5.0 + ang * .3) - .5);
            float spoke = abs(fract(ang * 1.91 + texture2D(tNoise, q / 90.0).r * 1.5) - .5);
            float line = max(smoothstep(.09, .02, web), smoothstep(.06, .015, spoke) * step(.25, d / h.w));
            float ring = smoothstep(1.6, .2, abs(d - h.w)) * k;
            gCrack = max(gCrack, max(line * smoothstep(reach, reach * .85, d), ring) * (.55 + .45 * k) * (.7 + .3 * sin(uTime * 12.0)));
            gScorch = max(gScorch, smoothstep(reach, 0.0, d) * .45 * k);
          }
        }`:``}
        // Signed distance to the (shrinking) outer wall, which need not be convex: negative on the floor.
        { float sd = 1e5; bool ins = false;
          for (int i = 0; i < ${e.edges.length}; i++) {
            vec2 ea = uEdges[i].xy * uShrink, eb = uEdges[i].zw * uShrink, pa = p - ea, ba = eb - ea;
            sd = min(sd, length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0)));
            if ((ea.y > p.y) != (eb.y > p.y) && p.x < (eb.x - ea.x) * (p.y - ea.y) / (eb.y - ea.y) + ea.x) ins = !ins;
          }
          gEdge = ins ? -sd : sd; }
        float big = fbm(p * .045), mid = fbm(p * .35);
        // Dry concrete: no standing water.
        gWet = 0.0;
        // Cast slabs with worn seams, patched at random.
        vec2 g = p / 9.0, cell = floor(g), sf = abs(fract(g) - .5) * 9.0;
        float seam = smoothstep(4.46, 4.42, max(sf.x, sf.y)), aa = smoothstep(120.0, 40.0, far);
        float tone = .034 + .026 * h2(cell) + (mid - .5) * .07 + (n2(p * 6.0) - .5) * .03 * aa + (n2(p * 28.0) - .5) * .02 * smoothstep(50.0, 10.0, far);
        float crack = smoothstep(.018, .0, abs(fbm(p * .16 + 31.0) - .5)) * smoothstep(.45, .6, h2(cell + 5.0));
        vec3 alb = vec3(tone) * mix(vec3(1.0, .97, 1.04), uTint + .5, .12);
        alb *= mix(1.0, .45, (1.0 - seam) * aa) * (1.0 - crack * .5 * aa) * mix(1.0, .42, gWet);
        // Painted arena markings: hashed run-off by the wall.
        float ew = fwidth(gEdge) + .01, paint = smoothstep(-7.0 - ew, -7.0 + ew, gEdge) * smoothstep(-5.6 + ew, -5.6 - ew, gEdge) * step(.35, mid + .12);
        alb = mix(alb, vec3(.42, .41, .44), paint * .6);
        gMark = vec4(0.0);
        ${s&&!i?vS[s]:``}
        ${i?`${vS[i.surface]} gMark = texture2D(tMarks, p / uField * .5 + .5); gMark.rgb /= max(gMark.a, .01); gMark.a *= step(gEdge, 0.0) * (.75 + .25 * mid); alb = mix(alb, gMark.rgb * .5, gMark.a * .85);`:``}
        gShade = 1.0; gGlow = vec3(0.0); vec3 lamp = vec3(0.0);
        for (int i = 0; i < 8; i++) {
          vec2 q = p - uLightPos[i].xz; vec2 dir = uLightDir[i].xy; float d = length(q), on = uLightPos[i].w;
          float along = dot(q, dir), across = dot(q, vec2(dir.y, -dir.x)), alt = uLightDir[i].z, ball = step(alt, -.5); alt = mix(alt, -1.0 - alt, ball);
          float blob = exp(-(along * along * .13 + across * across / (uLightDir[i].w * uLightDir[i].w * .75))) * step(.01, on);
          gShade *= 1.0 - blob * .72 / (1.0 + alt * .7);
          gGlow += uLightCol[i] * on * (exp(-d * .5) * .5 + exp(-d * .075) * .09);
          float cone = smoothstep(.0, 2.5, along - 1.5) * exp(-max(along, 0.0) * .055) * exp(-across * across / (1.6 + along * along * .05 + .01));
          lamp += vec3(.95, .97, 1.1) * cone * step(.01, on) * (1.0 - ball);
        }
        diffuseColor.rgb = alb * (1.0 - .8 * gScorch);
        gRip = vec2(0.0);
        vec3 gLamp = lamp * (alb * 3.4 + .008);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = ${s===`snow`||s===`sand`||s===`clay`?`.9`:s===`stone`?`.78`:`mix(.62 + (mid - .5) * .3, .07, gWet)`};`).replace(`#include <normal_fragment_maps>`,`
        vec2 bump = gRip * gWet * .22 + (texture2D(tNoise, p * 9.0 / 64.0).rg - .5) * .22 * (1.0 - gWet) * smoothstep(60.0, 10.0, far);
        normal = normalize((viewMatrix * vec4(normalize(vec3(bump.x, 1.0, bump.y)), 0.0)).xyz);`).replace(`#include <emissivemap_fragment>`,`
        vec2 suv = (gl_FragCoord.xy - uView.xy) / uView.zw;
        vec3 toCam = normalize(cameraPosition - vW); float fres = pow(1.0 - max(toCam.y, 0.0), 3.0);
        vec2 ruv = vec2(1.0 - suv.x, suv.y) + gRip * vec2(.03, .05) * (.35 + gWet) * smoothstep(90.0, 8.0, far);
        float lod = mix(4.2 + mid, .4, gWet);
        vec3 refl = min(textureLod(tMirror, ruv, lod).rgb, vec3(6.0));
        float k = mix(.10 + .30 * fres, .30 + .70 * fres, gWet);
        totalEmissiveRadiance += refl * k * uMirror${i?.surface===`turf`?` * .12`:s===`snow`||s===`sand`||s===`clay`?` * 0.0`:s===`stone`?` * .08`:``};
        // Car glow and headlights are made for dark floors; on pale clay they would blow out to white.
        totalEmissiveRadiance += (gLamp + gGlow * (.12 + alb * 5.0)) * ${s===`clay`?`.22`:s===`stone`?`.3`:`1.0`};
        totalEmissiveRadiance += gMark.rgb * gMark.a * .16 + ${i?`alb * .4`:`vec3(0.0)`};
        vec3 rim = mix(uTint, uHazard, uDanger);
        totalEmissiveRadiance += rim * exp(gEdge * .32) * .55 * step(gEdge, 0.0);
        if (gEdge > 0.0) { totalEmissiveRadiance = totalEmissiveRadiance * .2 + uHazard * step(.5, fract((p.x + p.y) * .12 - uTime * .6)) * .3 * uDanger; }`).replace(`#include <opaque_fragment>`,`outgoingLight *= gShade;
outgoingLight = outgoingLight * (1.0 - gCrack * .6) + vec3(2.6, .4, .12) * gCrack;
#include <opaque_fragment>`)};let c=new Y(new yy(new ev(e.verts.map(([e,t])=>new W(e,-t)))),r);return c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c.layers.set(5),c}var bS=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},xS=`float hash(vec2 n) { return fract(sin(dot(n, vec2(12.9898, 78.233))) * 43758.5453); }`;function SS(e){return oS(e)}function CS(e,t){return e.verts.map((n,r)=>{let i=e.edges[(r+e.edges.length-1)%e.edges.length],a=e.edges[r],o=i.ox*a.oz-i.oz*a.ox,s=i.c+t,c=a.c+t;return[(s*a.oz-c*i.oz)/o,(c*i.ox-s*a.ox)/o]})}function wS(e,t){let n=new K,r=[],i=[],a=new em,o=e=>{for(let t of[0,1,2,0,2,3])r.push(e[t].x,e[t].y,e[t].z)},s=(e,t)=>new G(e[0],t,e[1]),c=(t,n)=>!en(e,t,n)&&!en(e,t+3,n)&&!en(e,t-3,n)&&!en(e,t,n+3)&&!en(e,t,n-3),l=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],u=(e,t,n,r,i)=>e.forEach((a,u)=>{let d=(u+1)%e.length,f=Math.hypot(e[d][0]-e[u][0],e[d][1]-e[u][1]),p=Math.max(1,Math.ceil(f/4));for(let a=0;a<p;a++){let f=l(e[u],e[d],a/p),m=l(e[u],e[d],(a+1)/p),h=l(t[u],t[d],a/p),g=l(t[u],t[d],(a+1)/p);[f,m,h,g].every(([e,t])=>c(e,t))&&o(i===void 0?[s(f,n),s(m,n),s(g,r),s(h,r)]:[s(f,i),s(m,i),s(m,r),s(f,r)])}});u(CS(e,0),CS(e,24),-.06,-.06);for(let t=0;t<7;t++){let n=3+t*2.1,r=CS(e,24+t*3.2);u(r,CS(e,24+(t+1)*3.2),n,n),u(r,r,n,n,t?n-2.1:-30),r.forEach((e,o)=>{let s=(o+1)%r.length,l=Math.hypot(r[s][0]-r[o][0],r[s][1]-r[o][1]),u=Math.floor(l/1.5);for(let e=2;e<u-1;e++){let l=bS(o*91+t*17+e*3.7);if(l<.3||e%14<2)continue;let d=e/u;a.position.set(r[o][0]+(r[s][0]-r[o][0])*d,n,r[o][1]+(r[s][1]-r[o][1])*d),c(a.position.x,a.position.z)&&(a.position.x*=1.008,a.position.z*=1.008,a.rotation.y=Math.atan2(-a.position.x,-a.position.z),a.scale.setScalar(.85+l*.35),a.updateMatrix(),i.push(a.matrix.clone()))}})}let d=new og;d.setAttribute(`position`,new J(r,3)),d.computeVertexNormals(),n.add(new Y(d,new c2({color:1512733,roughness:.85,metalness:.2,side:2})));let f=new b9;f.add(`suit`,new t0(.34,.22,.95,5),[0,.75,0],[0,0,0],[1,1,.65]),f.add(`suit`,new my(.24,0),[0,1.42,0]);let p=f.build(t).children[0],m=new c2({roughness:.9});m.onBeforeCompile=e=>{e.uniforms.uTime=fS.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float id = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3; transformed.y += max(0.0, sin(uTime * (3.0 + fract(id) * 4.0) + id)) * .35 * step(.4, fract(id * 3.1));`)};let h=new b_(p.geometry,m,i.length),g=new q;i.forEach((t,n)=>{h.setMatrixAt(n,t);let r=bS(n*5.3);h.setColorAt(n,r>.8?g.set(e.tint).multiplyScalar(.8):g.setHSL(bS(n),.25,.08+r*.22))}),h.frustumCulled=!1,n.add(h);let _=[],v=[];i.forEach((e,t)=>{bS(t*9.1)>.72&&(_.push(e.elements[12],e.elements[13]+1.5,e.elements[14]),v.push(bS(t)))});let y=new og;return y.setAttribute(`position`,new J(_,3)),y.setAttribute(`seed`,new J(v,1)),n.add(new v1(y,new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float seed; uniform float uTime; varying float vA; void main() { float k = fract(uTime * (.1 + seed * .25) + seed * 9.0); vA = .35 + 3.0 * smoothstep(.03, .0, k); vec4 m = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = clamp(260.0 / -m.z, 1.5, 7.0); }`,fragmentShader:`uniform vec3 uTint; varying float vA; void main() { float d = 1.0 - length(gl_PointCoord - .5) * 2.0; if (d <= 0.0) discard; gl_FragColor = vec4((uTint * .5 + .5) * vA * d, d); }`}))),n}function TS(e,t){let n=new K,r=new b9,i=new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vUv; varying vec3 vN, vV; void main() { vUv = uv; vec4 q = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-q.xyz); gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying vec3 vN, vV; void main() { float e = pow(abs(dot(vN, vV)), 2.0); gl_FragColor = vec4((uTint * .35 + .65) * e * pow(clamp(vUv.y, 0.0, 1.0), 2.2) * .075, 1.0); }`});return CS(e,17).forEach(([e,t],a,o)=>{if(o.length>8&&a%2)return;for(let[n,i]of[[1,1],[1,-1],[-1,-1],[-1,1]])r.add(`dark`,$([e+n,-20,t+i],[e+n*.6,34,t+i*.6],.14,6));for(let n=0;n<34;n+=3.4){let i=n%6.8?1:-1;r.add(`dark`,$([e-i,n,t-1],[e+i,n+3.4,t-1],.07,5)),r.add(`dark`,$([e-1,n,t+i],[e-1,n+3.4,t-i],.07,5)),r.add(`dark`,$([e+1,n,t-i],[e+1,n+3.4,t+i],.07,5)),r.add(`dark`,$([e+i,n,t+1],[e-i,n+3.4,t+1],.07,5))}let s=Math.atan2(-e,-t),c=(n,i,a,o,c)=>r.add(n,i,[e+Math.cos(s)*a+Math.sin(s)*c,34+o,t-Math.sin(s)*a+Math.cos(s)*c],[0,s,0]);c(`dark`,Z(8,4.4,.7,.1),0,1.6,0);for(let e=0;e<5;e++)for(let t=0;t<3;t++)c(`head`,Q(.5,.5,.1,12).rotateX(Math.PI/2),-3+e*1.5,.3+t*1.35,.42);let l=new Y(new t0(2.6,17,62,24,1,!0).translate(0,-31,0),i);l.position.set(e,35.6,t),l.quaternion.setFromUnitVectors(new G(0,-1,0),new G(-e*.55,-34,-t*.55).normalize()),l.layers.set(5),n.add(l)}),n.add(r.build(t)),n}function ES(e=150){let t=e+85,n=new K,r=new em,i=[],a=[];for(let e=0;e<210;e++){let n=e*2.39996,o=e/210,s=t+o*430+bS(e)*26,c=(.35+bS(e*3.3)**2)*(90+o*170),l=14+bS(e*1.9)*24,u=14+bS(e*2.7)*24,d=-60,f=l,p=u,m=1+Math.floor(bS(e*7.7)*3.4);for(let t=0;t<m;t++){let o=(c+60)*(t===0?.62:.3/t);r.position.set(Math.sin(n)*s,d,Math.cos(n)*s),r.rotation.y=n+(bS(e)-.5)*.7,r.scale.set(f,o,p),r.updateMatrix(),i.push(r.matrix.clone()),a.push(e*3.17+t),d+=o,f*=.72,p*=.72}bS(e*4.1)>.55&&(r.position.y=d,r.scale.set(.7,14+bS(e)*26,.7),r.updateMatrix(),i.push(r.matrix.clone()),a.push(-1))}let o=new T1(1,1,1).translate(0,.5,0);o.setAttribute(`seed`,new f_(new Float32Array(a),1));let s=new b_(o,new o2({uniforms:{...fS},vertexShader:`attribute float seed; varying vec3 vL, vN, vP, vS; varying float vSeed;
      void main() { vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * vS; vN = normal; vSeed = seed; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uTime; uniform vec3 uTint, uHaze; varying vec3 vL, vN, vP, vS; varying float vSeed; ${xS}
      void main() {
        float sideways = step(.5, abs(vN.x)), u = mix(vL.x, vL.z, sideways), half_ = mix(vS.x, vS.z, sideways) * .5, wall = step(abs(vN.y), .5);
        vec2 g = vec2(u * .62, vL.y * .30), id = floor(g), f = fract(g);
        float px = fwidth(g.x) + fwidth(g.y), detail = smoothstep(.9, .25, px);
        float r = hash(id + vSeed), floorOn = step(.55, hash(vec2(id.y, vSeed)));
        float pane = step(.16, f.x) * step(f.x, .84) * step(.28, f.y) * step(f.y, .8);
        float lit = mix(.10, pane * (step(.80, r) + floorOn * step(.45, r) * .6), detail) * wall;
        vec3 warm = mix(vec3(1.0, .72, .42), vec3(.62, .78, 1.0), step(.55, hash(vec2(vSeed, 2.0)))); warm = mix(warm, uTint, step(.8, hash(vec2(vSeed, 5.0))) * .8);
        vec3 col = vec3(.012, .012, .02) + .012 * f.y * wall;
        col += warm * lit * (.18 + .5 * r) * (.85 + .15 * sin(uTime * 2.0 * r + r * 40.0));
        float edge = smoothstep(.5, .0, half_ - abs(u)) * wall * step(.72, hash(vec2(vSeed, 8.0)));
        float crown = smoothstep(1.6, .4, vS.y - vL.y) * wall * step(.5, hash(vec2(vSeed, 3.0)));
        col += uTint * (edge * .8 + crown * .9);
        if (vSeed < 0.0) col = vec3(.01) + vec3(1.0, .1, .06) * step(.94, vL.y / vS.y) * step(.0, sin(uTime * 2.2 + vP.x)) * 3.0;
        // Low cloud soaks up the street glow.
        float dist = length(vP.xz), mist = 1.0 - exp(-max(dist - ${e.toFixed(1)}, 0.0) * .0021 - max(0.0, 26.0 - vP.y) * .013);
        gl_FragColor = vec4(mix(col, uHaze * 1.5 + uTint * .05, clamp(mist, 0.0, .93)), 1.0);
      }`}),i.length);i.forEach((e,t)=>s.setMatrixAt(t,e)),s.frustumCulled=!1,n.add(s);let c=new Float32Array(1040);for(let t=0;t<260;t++)c.set([bS(t)*6.283,e+55+Math.floor(bS(t*2.2)*5)*46,34+Math.floor(bS(t*3.1)*5)*13,(t%2?1:-1)*(.035+bS(t*6)*.03)],t*4);let l=new e3,u=new T1(3.6,.35,.8);l.index=u.index,l.setAttribute(`position`,u.getAttribute(`position`)),l.setAttribute(`lane`,new f_(c,4)),l.instanceCount=260;let d=new Y(l,new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 lane; uniform float uTime; varying float vX; void main() { float a = lane.x + uTime * lane.w, s = sign(lane.w); vX = position.x * s; vec3 t = vec3(cos(a), 0.0, -sin(a)), r = vec3(sin(a), 0.0, cos(a)); gl_Position = projectionMatrix * viewMatrix * vec4(r * lane.y + t * position.x + r * position.z + vec3(0.0, lane.z + position.y, 0.0), 1.0); }`,fragmentShader:`varying float vX; void main() { gl_FragColor = vec4(mix(vec3(1.7, .1, .06), vec3(1.5, 1.6, 1.9), step(0.0, vX)) * smoothstep(.6, 1.8, abs(vX)), 1.0); }`}));d.frustumCulled=!1,n.add(d);let f=new o2({uniforms:{...fS},side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; varying float vI; void main() { vUv = uv; vI = instanceMatrix[3].x; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uTint; varying vec2 vUv; varying float vI; ${xS}
      void main() {
        // Invented glyphs: mirrored 5x5 bit patterns that change now and then.
        float page = floor(uTime * .25 + hash(vec2(vI, 1.0)) * 7.0); vec2 q = vUv * vec2(3.0, 5.0), c = floor(q), f = fract(q) * 6.0 - .5; vec2 b = floor(f); b.x = abs(b.x - 2.0);
        float on = step(.5, hash(b + c * 13.0 + page + floor(vI))) * step(-.5, f.x) * step(f.x, 5.0) * step(-.5, f.y) * step(f.y, 5.0);
        float big = step(length((vUv - vec2(.5, .62)) * vec2(1.0, 1.6)), .3) * step(.5, fract(length(vUv - vec2(.5, .62)) * 14.0 - uTime * .5));
        float pick = step(.5, hash(vec2(vI, 4.0))); vec2 e = min(vUv, 1.0 - vUv); float frame = step(min(e.x, e.y * 1.6), .015);
        vec3 col = mix(uTint, vec3(1.0, .85, .7), step(.6, hash(vec2(vI, 9.0)))) * (mix(on, big, pick) * .5 + frame + .035) * (.8 + .2 * sin(vUv.y * 260.0));
        gl_FragColor = vec4(col, 1.0);
      }`}),p=new b_(new _y(26,42),f,9);for(let t=0;t<9;t++){let n=t*.698+.3,i=e+75;r.position.set(Math.sin(n)*i,44+bS(t)*26,Math.cos(n)*i),r.rotation.y=n+Math.PI+(bS(t*2)-.5)*.5,r.scale.setScalar(.7+bS(t*5)*.5),r.updateMatrix(),p.setMatrixAt(t,r.matrix)}return p.frustumCulled=!1,n.add(p),n.add(eC()),n}function eC(e=1e3,t=0){return new Y(new xy(e,40,20),new o2({uniforms:{...fS,uLift:{value:t}},side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime, uLift; uniform vec3 uTint, uHaze; varying vec3 vD; ${xS}
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        vec3 d = normalize(vD); vec2 q = d.xz / (abs(d.y) + .18) * 1.6 + uTime * .012;
        float c = n(q) * .5 + n(q * 2.3 + 4.0) * .3 + n(q * 5.1) * .2;
        vec3 low = uHaze * 1.6 + uTint * .06;
        vec3 col = mix(low, mix(uHaze * .25, low, min(1.0, uLift * .7)), smoothstep(0.0, .55, d.y));
        col += (uTint * .16 + uHaze * .8) * smoothstep(.42, .85, c) * smoothstep(.9, .1, d.y);
        float flash = step(.985, hash(vec2(floor(uTime * 1.6), 3.0))) * exp(-fract(uTime * 1.6) * 7.0); col += (uTint * .4 + .5) * flash * smoothstep(.5, .9, c) * .9;
        gl_FragColor = vec4(col * (1.0 + uLift), 1.0);
      }`}))}function tC(e,t){let n=new um,r=new q(t.tint),i=new q(t.haze),a=(e,t,r,i,a)=>{let o=new Y(new _y(r,i),new vg({color:e.clone().multiplyScalar(t),side:2}));o.position.set(...a),o.lookAt(0,0,0),n.add(o)};n.add(new Y(new xy(60,24,12),new vg({color:i.clone().multiplyScalar(1.4),side:1})));let o=new q(.92,.96,1.1);for(let e=0;e<6;e++){let t=e*1.047;a(o,9,5,3,[Math.sin(t)*26,18,Math.cos(t)*26]),a(r,3.2,14,2.2,[Math.sin(t+.5)*30,4,Math.cos(t+.5)*30])}a(o,2.4,16,5,[0,28,6]),a(new q(.02,.02,.03),1,120,120,[0,-8,0]);let s=new C6(e),c=s.fromScene(n,.02);return s.dispose(),n.traverse(e=>{e instanceof Y&&(e.geometry.dispose(),e.material.dispose())}),c}var nC=new q(3810836),rC=new q(9069112),iC=new q(0xb08050);function aC(e){let t=new K,n=Math.min(1900,Math.max(1e3,e+820)),r=e+60,i=n-40,a=[],o=[],s=[],c=(e,t)=>{let n=(e-r)/(i-r),a=Math.sin(t)*e,o=Math.cos(t)*e,s=Math.sin(a*.006+Math.sin(o*.004)*2.2)*.5+.5,c=Math.abs(Math.sin(o*.009+a*.003+Math.sin(a*.005)*1.6))**.6,l=Math.sin(a*.03+o*.021)*.5+.5;return(s*70+c*55+l*8)*Math.min(1,n*2.2)*(.5+n*.9)-3};for(let e=0;e<=46;e++){let t=r+(i-r)*(e/46)**1.35;for(let e=0;e<220;e++){let n=e/220*Math.PI*2,r=c(t,n);a.push(Math.sin(n)*t,r,Math.cos(n)*t);let i=Math.min(1,Math.max(0,r/130)),s=Math.sin(n-.6)>.2?.35:0,l=nC.clone().lerp(rC,i).lerp(iC,s*i);o.push(l.r,l.g,l.b)}}for(let e=0;e<46;e++)for(let t=0;t<220;t++){let n=e*220+t,r=e*220+(t+1)%220,i=n+220,a=r+220;s.push(n,i,r,r,i,a)}let l=new og;l.setAttribute(`position`,new J(a,3)),l.setAttribute(`color`,new J(o,3)),l.setIndex(s),l.computeVertexNormals();let u=new Y(l,new c2({vertexColors:!0,roughness:.95,metalness:0,fog:!1,emissive:new q(2758152),emissiveIntensity:.35}));u.receiveShadow=!1;let d=new Y(new e0(r+20,96).rotateX(-Math.PI/2),new c2({color:4862492,roughness:.95,metalness:0}));return d.position.y=-.6,d.receiveShadow=!0,t.add(u,d,eC(n,1.2)),t}var oC=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},sC=new q(1317412),cC=new q(2304824),lC=new q(8226969),uC=new q(5002856);function dC(e,t,n){let r=new n0(t,n,9,7).toNonIndexed().translate(0,n/2,0),i=r.getAttribute(`position`),a=[],o=.42+oC(e*3.1)*.2;for(let t=0;t<i.count;t++){let r=i.getX(t),s=i.getY(t),c=i.getZ(t),l=s/n,u=Math.atan2(r,c),d=1+(Math.sin(u*3+e)*.18+Math.sin(u*7+e*2.3)*.1+(oC(Math.round(u*4)+e+Math.round(l*6)*13)-.5)*.28)*(1-l);r*=d,c*=d,s+=(oC(t*.37+e)-.5)*n*.04*(1-l),i.setXYZ(t,r,s,c);let f=l>o+Math.sin(u*5+e)*.08,p=Math.sin(u-.6)>0,m=f?p?lC:uC:p?cC:sC;a.push(m.r,m.g,m.b)}return r.setAttribute(`color`,new J(a,3)),r.computeVertexNormals(),r}function fC(e,t){let n=new K,r=[],i=Math.min(1900,Math.max(1e3,e+820)),a=[{n:46,r:e+230,spread:70,base:[70,130],h:[110,230]},{n:34,r:e+470,spread:90,base:[150,240],h:[240,420]}],o=1;for(let e of a)for(let t=0;t<e.n;t++,o++){let n=t/e.n*Math.PI*2+oC(o)*.12,a=Math.min(i-60,e.r+(oC(o*2.7)-.5)*e.spread),s=e.base[0]+oC(o*5.3)*(e.base[1]-e.base[0]),c=e.h[0]+oC(o*7.1)**1.3*(e.h[1]-e.h[0]),l=dC(o,s,c);l.rotateY(oC(o*11)*Math.PI*2).translate(Math.sin(n)*a,-18,Math.cos(n)*a),r.push(l)}let s=new Y(pC(r),new c2({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0,fog:!1,emissive:new q(t),emissiveIntensity:.25}));s.material.emissive.lerp(new q(2372170),.7),n.add(s);let c=new Y(new e0(i,64).rotateX(-Math.PI/2),new c2({color:6187904,roughness:.95,metalness:0}));return c.position.y=-.6,c.receiveShadow=!0,c.material.color.multiplyScalar(.6),n.add(c,eC(i)),n}function pC(e){let t=0;for(let n of e)t+=n.getAttribute(`position`).count;let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=0;for(let t of e){let e=t.getAttribute(`position`).count;n.set(t.getAttribute(`position`).array,a*3),r.set(t.getAttribute(`normal`).array,a*3),i.set(t.getAttribute(`color`).array,a*3),a+=e,t.dispose()}let o=new og;return o.setAttribute(`position`,new _h(n,3)),o.setAttribute(`normal`,new _h(r,3)),o.setAttribute(`color`,new _h(i,3)),o}var mC=6,hC=.75,gC=e=>mC+(e.hw+.6)*hC,_C=e=>new c2({color:e,roughness:.92,metalness:.05});function vC(e,t){let n=new K,r=new vg({color:new q(t).lerp(new q(0xffffff),.65).multiplyScalar(1.6),fog:!1}),i=new Y(new yy(new ev(e.verts.map(([e,t])=>new W(e,t)))).rotateX(Math.PI/2),_C(1777437));i.position.y=36,i.material.side=2,n.add(i);let a=new T1(9,.4,2.2),o=[],s=new em,c=Math.ceil(e.reach/36)*36;for(let t=-c;t<=c;t+=36)for(let n=-c;n<=c;n+=36)en(e,t,n)&&!e.tubes?.some(e=>yC(e,t,n,e.hw+6))&&(s.position.set(t,35.75,n),s.rotation.set(0,Math.round((t+n)/36)%2*Math.PI/2,0),s.updateMatrix(),o.push(s.matrix.clone()));let l=new b_(a,r,o.length);o.forEach((e,t)=>l.setMatrixAt(t,e)),n.add(l),n.add(bC(e));for(let t of e.tubes??[])n.add(CC(t,r));return n}function yC(e,t,n,r){let i=e.bx-e.ax,a=e.bz-e.az,o=i*i+a*a,s=Math.max(0,Math.min(1,((t-e.ax)*i+(n-e.az)*a)/o));return Math.hypot(t-(e.ax+i*s),n-(e.az+a*s))<r}function bC(e){let t=[],n=[];for(let r of e.edges){let e=r.ax+r.ox*.4,i=r.az+r.oz*.4,a=r.bx+r.ox*.4,o=r.bz+r.oz*.4;for(let[s,c,l]of[[e,0,i],[a,0,o],[a,36,o],[e,0,i],[a,36,o],[e,36,i]])t.push(s,c,l),n.push(-r.ox,0,-r.oz)}let r=new og;r.setAttribute(`position`,new J(t,3)),r.setAttribute(`normal`,new J(n,3));let i=_C(2764588);return i.side=2,new Y(r,i)}function xC(e){let t=[[-e,0],[-e,mC]];for(let n=1;n<16;n++){let r=Math.PI-n/16*Math.PI;t.push([Math.cos(r)*e,mC+Math.sin(r)*e*hC])}return t.push([e,mC],[e,0]),t}function SC(e,t,n,r){let i=e.bx-e.ax,a=e.bz-e.az,o=Math.hypot(i,a),s=i/o,c=a/o,l=c,u=-s,d=xC(t),f=[],p=[],m=(t,[n,r])=>[e.ax+s*t+l*n,r,e.az+c*t+u*n];for(let e=0;e<d.length-1;e++){let t=d[e],i=d[e+1],a=i[0]-t[0],o=i[1]-t[1],s=Math.hypot(a,o)||1,c=o/s,h=-a/s,g=[l*c,h,u*c],_=[m(n,t),m(n,i),m(r,i),m(r,t)];for(let e of[0,1,2,0,2,3])f.push(..._[e]),p.push(...g)}let h=new og;return h.setAttribute(`position`,new J(f,3)),h.setAttribute(`normal`,new J(p,3)),h}function CC(e,t){let n=new K,r=Math.hypot(e.bx-e.ax,e.bz-e.az),i=e.hw+.6,a=_C(2435623);a.side=2,n.add(new Y(SC(e,i,0,r),a));let o=new c2({color:3817532,roughness:.5,metalness:.6});o.side=2;for(let t=8;t<r-4;t+=14)n.add(new Y(SC(e,i-.5,t,t+1.2),o));let s=(e.bx-e.ax)/r,c=(e.bz-e.az)/r,l=new Y(new T1(.9,.25,r-6),t);return l.position.set((e.ax+e.bx)/2,gC(e)-.3,(e.az+e.bz)/2),l.rotation.y=Math.atan2(s,c),n.add(l),n}var wC=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},TC=new G(.55,.11,-.83).normalize(),EC=Math.PI,ew=.62,tw=.32,nw=110;function rw(e){let t=new K,n=Math.max(...e.verts.map(([e])=>Math.abs(e))),r=Math.max(...e.verts.filter(([e])=>Math.abs(e)>n*.15&&Math.abs(e)<n*.6).map(([e,t])=>Math.abs(t)/Math.sqrt(1-(e/n)**2))),i=(e,t)=>[Math.sin(e)*(n+t),Math.cos(e)*(r+t)],a=e=>Math.abs(Math.atan2(Math.sin(e-EC),Math.cos(e-EC)))<ew,o=e=>{let t=Math.abs(Math.atan2(Math.sin(e-EC),Math.cos(e-EC)));return 1-ef.smoothstep(t,.52,.87)},[s,c]=i(tw,420),l=(e,t)=>{let[n,r]=i(e,t),a=Math.hypot(n-s,r-c);return 1-ef.smoothstep(a,170,400)},u=(e,t)=>{let i=Math.max(0,t-60)/1100,a=Math.sin(e)*(n+t),s=Math.cos(e)*(r+t),c=Math.sin(a*.006+Math.sin(s*.004)*1.7)*.5+.5,u=2+40*i**.9*(.6+c*.8)+30*i*i,d=l(e,t);u+=(nw-u)*d;let f=o(e)*ef.smoothstep(t,110,220);return u=u*(1-f)-14*f},d=[],f=[],p=[],m=new q(6253363),h=new q(0x9a7f4f),g=new q(0xc9ae7c),_=new q;for(let e=0;e<=60;e++){let t=30+1268*(e/60)**1.35;for(let n=0;n<480;n++){let r=n/480*Math.PI*2,[a,s]=i(r,t),c=u(r,t);d.push(a,c,s),_.copy(m).lerp(h,wC(e*3.1+n*.7)*.5+.2),c<3&&o(r)>.2&&_.copy(g),f.push(_.r,_.g,_.b)}}for(let e=0;e<60;e++)for(let t=0;t<480;t++){let n=e*480+t,r=e*480+(t+1)%480;p.push(n,n+480,r,r,n+480,r+480)}let v=new og;v.setAttribute(`position`,new J(d,3)),v.setAttribute(`color`,new J(f,3)),v.setIndex(p),v.computeVertexNormals();let y=new Y(v,new c2({vertexColors:!0,roughness:.95}));y.receiveShadow=!0;let b=new Y(new e0(n+1500,64).rotateX(-Math.PI/2),new c2({color:1854054,roughness:.18,metalness:.6,emissive:4861976,emissiveIntensity:.25}));b.position.y=-3;let x=1800,S=new T1(1,1,1).translate(0,.5,0),C=new n0(.74,1,4).rotateY(Math.PI/4).translate(0,.5,0),w=new b_(S,new c2({roughness:.85}),x),T=new b_(C,new c2({roughness:.7}),x),E=new em,D=[0xe8dcc0,0xd9b98a,0xc99a6a,0xf1e6d2,0xb9875e],O=[0x9a3a22,9056028,0xa8482a,8006168],k=0;for(let e=0;k<x&&e<x*3;e++){let t=wC(e*1.37)*Math.PI*2,n=70+wC(e*2.11)**.8*1e3;if(a(t)&&n>120||l(t,n)>.35)continue;let r=u(t,n),[o,s]=i(t,n),c=8+wC(e*3.3)*9,d=8+wC(e*4.7)*8,f=6+wC(e*5.1)*9*(1-n/1400);E.position.set(o,r-1,s),E.rotation.set(0,Math.atan2(o,s)+(wC(e*6.1)-.5)*.6,0),E.scale.set(c,f+1,d),E.updateMatrix(),w.setMatrixAt(k,E.matrix),w.setColorAt(k,_.set(D[Math.floor(wC(e*7.9)*D.length)])),E.position.y=r+f,E.scale.set(c*1.05,3+c*.35,d*1.05),E.updateMatrix(),T.setMatrixAt(k,E.matrix),T.setColorAt(k,_.set(O[Math.floor(wC(e*8.3)*O.length)]).multiplyScalar(.85+wC(e)*.3)),k++}w.count=T.count=k,w.castShadow=T.castShadow=!1;let A=new c2({color:0xc9a77c,roughness:.9}),j=new c2({color:4081240,roughness:.6}),ee=new K,[M,te]=i(tw,420),ne=u(tw,420),N=Math.atan2(-M,-te);ee.position.set(M,ne-4,te),ee.rotation.y=N;let re=(e,t,n,r,i)=>{let a=new Y(e,t);return a.position.set(n,r,i),ee.add(a),a};re(new T1(70,60,60).translate(0,30,0),A,0,0,0),re(new t0(13,14,110,16).translate(0,55,0),A,0,0,-8),re(new n0(16,34,16).translate(0,17,0),j,0,110,-8);for(let e=0;e<7;e++){let t=e/7*Math.PI*2,n=Math.sin(t)*95,r=Math.cos(t)*95*.8,i=58+wC(e*9.1)*26;re(new t0(10,11.5,i,14).translate(0,i/2,0),A,n,0,r),re(new n0(13,26,14).translate(0,13,0),j,n,i,r);let a=Math.sin(t+Math.PI*2/7)*95,o=Math.cos(t+Math.PI*2/7)*95*.8,s=Math.hypot(a-n,o-r),c=re(new T1(5,34,s).translate(0,17,0),A,(n+a)/2,0,(r+o)/2);c.rotation.y=Math.atan2(a-n,o-r);for(let e=-s/2+3;e<s/2-2;e+=6)re(new T1(5.4,4,3).translate(0,2,0),A,0,34,0).position.set((n+a)/2+Math.sin(c.rotation.y)*e,34,(r+o)/2+Math.cos(c.rotation.y)*e)}ee.traverse(e=>{e.castShadow=!1});for(let e=0;e<14;e++){let n=wC(e*13.7)*Math.PI*2,r=160+wC(e*5.3)*700;if(a(n)||l(n,r)>.2)continue;let[o,s]=i(n,r),c=u(n,r),d=30+wC(e*2.9)*30,f=new Y(new t0(5,6,d,12).translate(0,d/2,0),A);f.position.set(o,c-2,s);let p=new Y(new n0(7,14,12).translate(0,7,0),new c2({color:O[e%O.length],roughness:.7}));p.position.set(o,c-2+d,s),t.add(f,p)}let ie=new c2({color:4861468,roughness:.8}),ae=new c2({color:0xeee2c8,roughness:.9,side:2});for(let e=0;e<7;e++){let[n,r]=i(EC+(wC(e*3.7)-.5)*ew*1.4,260+wC(e*9.1)*600),a=new K;a.position.set(n,-3,r),a.rotation.y=wC(e)*Math.PI*2;let o=new Y(new T1(9,4,30).translate(0,1,0),ie),s=new Y(new t0(.4,.5,24).translate(0,12,0),ie),c=new Y(new _y(14,14).translate(0,15,0),ae);c.rotation.y=Math.PI/2+.3,a.add(o,s,c),t.add(a)}return t.add(y,b,w,T,ee,function(e){return new Y(new xy(e,40,20),new o2({uniforms:{uSun:{value:TC}},side:1,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uSun; varying vec3 vD;
      void main() {
        vec3 d = normalize(vD);
        float up = smoothstep(-.05, .75, d.y), s = max(dot(d, uSun), 0.0);
        vec3 col = mix(vec3(.95, .45, .16), vec3(.05, .10, .30), pow(up, .55));
        col = mix(col, vec3(.80, .30, .32), smoothstep(.3, .0, d.y) * (1.0 - s) * .45);
        // A soft low sun: a modest disc and a gentle glow, not a glare to look into.
        col += vec3(1.0, .74, .42) * (pow(s, 700.0) * 1.3 + pow(s, 14.0) * .22 + pow(s, 3.0) * .06);
        gl_FragColor = vec4(col, 1.0);
      }`}))}(n+1600)),t}var iw=[{hide:1841696,belly:5917242,wing:2760226,r:1900,y:420,speed:.045,wobble:260,size:1,phase:0},{hide:5913110,belly:0xb08a48,wing:6961690,r:2300,y:560,speed:-.034,wobble:340,size:1.25,phase:2.1},{hide:2046500,belly:8030800,wing:2310186,r:1600,y:330,speed:.052,wobble:200,size:.85,phase:4.2}];function aw(e,t,n){let r=new K,i=new Y(new t0(.7,.35,26,6).rotateZ(Math.PI/2).translate(e*13,0,0),t),a=[[0,0,4],[e*26,0,1],[e*30,-1,-6],[e*22,0,-9],[e*15,0,-13],[e*7,0,-12],[0,0,-8]],o=[];for(let e=1;e<a.length-1;e++)o.push(...a[0],...a[e],...a[e+1]);let s=new og;s.setAttribute(`position`,new J(o,3)),s.computeVertexNormals(),r.add(i,new Y(s,n));for(let[n,i]of[[30,-6],[22,-9],[15,-13]]){let a=new Y(new t0(.25,.4,1,5),t),o=new G(e*26,0,1),s=new G(e*n,0,i);a.position.copy(o).lerp(s,.5),a.scale.y=o.distanceTo(s),a.quaternion.setFromUnitVectors(new G(0,1,0),s.clone().sub(o).normalize()),r.add(a)}return r}function ow(e){let t=new c2({color:e.hide,roughness:.6,metalness:.15}),n=new c2({color:e.belly,roughness:.75}),r=new c2({color:e.wing,roughness:.8,side:2,transparent:!0,opacity:.92}),i=new K;i.add(new Y(new xy(4,12,8).scale(1,.85,3),t));let a=new Y(new xy(3.6,12,8).scale(1,.6,2.7),n);a.position.y=-1.1,i.add(a);for(let e=0;e<6;e++){let n=new Y(new n0(.6,2.4,5),t);n.position.set(0,3.2,8-e*3.2),n.rotation.x=-.5,i.add(n)}let o=new K;o.position.set(0,1,10),i.add(o),o.add(new Y(new t0(1.4,2.4,10,8).rotateX(Math.PI/2-.35).translate(0,1.6,4.5),t));let s=new K;s.position.set(0,3.3,9.5),o.add(s),s.add(new Y(new T1(2.6,2,5).translate(0,0,2),t)),s.add(new Y(new T1(2,.8,4).translate(0,-1.1,2.4),n));for(let e of[-1,1]){let n=new Y(new n0(.4,3.4,5),t);n.position.set(e*.9,1.4,-.8),n.rotation.set(-1.1,0,e*-.3),s.add(n);let r=new Y(new xy(.32,6,4),new vg({color:0xffb030}));r.position.set(e*1.25,.4,2.6),s.add(r)}let c=[],l=i;for(let e=0;e<9;e++){let n=new K;n.position.set(0,0,e?-3.4:-10),l.add(n);let r=1.8*(1-e/10);n.add(new Y(new t0(r*.8,r,3.6,6).rotateX(Math.PI/2).translate(0,0,-1.7),t)),e===8&&n.add(new Y(new n0(1.6,3,4).rotateX(-Math.PI/2).translate(0,0,-4.2).scale(1,.3,1),t)),c.push(n),l=n}let u=[-1,1].map(e=>{let n=aw(e,t,r);return n.position.set(e*2.5,1.8,3),i.add(n),n});for(let[e,n]of[[-2,4],[2,4],[-2,-5],[2,-5]]){let r=new Y(new t0(.6,.4,4,5),t);r.position.set(e,-3,n),r.rotation.x=1.2,i.add(r)}return i.scale.setScalar(e.size*2.8),i.traverse(e=>{e.castShadow=!1}),{root:i,wings:u,tail:c,neck:o,k:e,flap:Math.random()*6,beat:1}}var sw=class{root=new K;all=iw.map(ow);t=0;p=new G;q=new G;constructor(){for(let e of this.all)this.root.add(e.root);this.update(0)}update(e){this.t+=e;for(let t of this.all){let{k:n}=t,r=(e,t)=>{let r=n.phase+e*n.speed,i=n.r+Math.sin(e*.07+n.phase)*n.wobble;return t.set(Math.sin(r)*i,n.y+Math.sin(e*.11+n.phase*2)*90,Math.cos(r)*i*.8)};r(this.t,this.p),r(this.t+.5,this.q),t.root.position.copy(this.p),t.root.lookAt(this.q),t.root.rotateZ(-Math.sign(n.speed)*.35);let i=+(Math.sin(this.t*.25+n.phase)>-.4);t.beat+=(i-t.beat)*Math.min(1,e*1.5),t.flap+=e*(.4+2.8*t.beat);let a=this.t+n.phase*3,o=.14+Math.sin(a*.7)*.1,s=Math.sin(a*.45)*.14,c=Math.sin(a*.9)*.12,l=Math.sin(t.flap)*.75,u=t.beat;t.wings[0].rotation.z=-(l*u+(o+s)*(1-u)),t.wings[1].rotation.z=l*u+(o-s)*(1-u),t.wings[0].rotation.x=c*(1-u),t.wings[1].rotation.x=-c*(1-u),t.root.rotateZ(s*.9*(1-u)),t.root.rotateX(Math.sin(a*.55)*.05*(1-u)),t.root.position.y+=Math.sin(t.flap-1)*2.2*u+Math.sin(a*.5)*6*(1-u);let d=.12+.1*(1-u);t.tail.forEach((e,t)=>{e.rotation.y=Math.sin(this.t*1.6-t*.5+n.phase)*d+s*.25*(1-u),e.rotation.x=Math.sin(this.t*1.1-t*.4)*.04}),t.neck.rotation.y=Math.sin(this.t*.3+n.phase)*.35,t.neck.rotation.x=.15+Math.sin(this.t*.2)*.08}}},cw=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},lw=new q(5905934),uw=new q(0xb4471c),dw=new q(0xe8763a);function fw(e,t,n,r,i){let a=(cw(i)-.5)*.5,o=cw(i*1.7)*Math.PI*2,s=[t+Math.sin(o)*a*2*r,2.3*r,n+Math.cos(o)*a*2*r];e.add(`dark`,$([t,-.2,n],s,.34*r,7));for(let a=0;a<4;a++){let s=o+a*1.6+cw(i+a);e.add(`dark`,$([t,.3*r,n],[t+Math.sin(s)*1.1*r,-.1,n+Math.cos(s)*1.1*r],.16*r,5))}let c=(t,n,r,i,a,o,s)=>{let l=[t[0]+Math.sin(n)*i,t[1]+r*i,t[2]+Math.cos(n)*i];if(e.add(`dark`,$(t,l,a,5)),o===0)return;let u=o>1?2+Math.floor(cw(s)*2):2;for(let e=0;e<u;e++){let t=(e-(u-1)/2)*.75+(cw(s*3+e)-.5)*.5;c(l,n+t,r*(.55+cw(s+e)*.6),i*(.62+cw(s*5+e)*.2),a*.62,o-1,s*7+e+1)}},l=3+Math.floor(cw(i*2.3)*2);for(let e=0;e<l;e++)c(s,o+e/l*Math.PI*2+cw(i+e*9)*.8,.35+cw(i*3+e)*.5,2.4*r,.2*r,3,Math.floor(i*13)+e)}function pw(e,t,n){let r=new K,i=Math.min(1900,Math.max(1e3,e+820)),a=e+90,o=i-40,s=[],c=[],l=[],u=(e,t)=>{let n=(e-a)/(o-a),r=Math.sin(t)*e,i=Math.cos(t)*e,s=Math.sin(r*.0035+Math.sin(i*.0028)*2.2)*.5+.5,c=1-Math.abs(Math.sin(i*.0042+r*.0024+Math.sin(r*.0021)*1.6));return(s*70+c**2.2*190)*Math.min(1,n*2)*(.45+n*1.1)-4};for(let e=0;e<=64;e++){let t=a+(o-a)*(e/64)**1.3;for(let e=0;e<420;e++){let n=e/420*Math.PI*2,r=u(t,n);s.push(Math.sin(n)*t,r,Math.cos(n)*t);let i=.01,a=+((u(t,n+i)-u(t,n-i))*Math.sign(Math.sin(n-.6))>0),o=Math.min(1,Math.max(0,r/200)),l=lw.clone().lerp(uw,.35+o*.4+a*.25).lerp(dw,a*o*.8);c.push(l.r,l.g,l.b)}}for(let e=0;e<64;e++)for(let t=0;t<420;t++){let n=e*420+t,r=e*420+(t+1)%420,i=n+420,a=r+420;l.push(n,i,r,r,i,a)}let d=new og;d.setAttribute(`position`,new J(s,3)),d.setAttribute(`color`,new J(c,3)),d.setIndex(l),d.computeVertexNormals();let f=new Y(d,new c2({vertexColors:!0,roughness:.95,metalness:0,fog:!1,emissive:new q(3805702),emissiveIntensity:.4}));f.receiveShadow=!1;let p=new Y(new e0(a+30,96).rotateX(-Math.PI/2),new c2({color:0xb8a88c,roughness:.97,metalness:0}));p.position.y=-.6,p.receiveShadow=!0;let m=new b9;for(let t=0;t<46;t++){let n=cw(t*4.1)*Math.PI*2,r=e+40+cw(t*7.3)*80;fw(m,Math.sin(n)*r,Math.cos(n)*r,.9+cw(t*2.9)*.9,t+100)}return r.add(f,p,m.build(t),function(e,t){return new Y(new xy(e,40,20),new o2({uniforms:{uSun:{value:t.clone().normalize()}},side:1,depthWrite:!1,fog:!1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uSun; varying vec3 vD;
      void main() {
        vec3 d = normalize(vD);
        vec3 zenith = vec3(.035, .12, .42), horizon = vec3(.42, .56, .72);
        vec3 col = mix(horizon, zenith, pow(smoothstep(-.02, .7, d.y), .8));
        float s = max(dot(d, uSun), 0.0);
        col += vec3(1.0, .92, .78) * (pow(s, 900.0) * 8.0 + pow(s, 12.0) * .35);
        gl_FragColor = vec4(col, 1.0);
      }`}))}(i,n)),r}var mw=0,hw=1,gw=2,_w=()=>{let e=new c2({color:3420733,roughness:.48,metalness:.6,side:2,envMapIntensity:.6});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:fS.uTime,uTint:fS.uTint}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 ramp; varying vec3 vRamp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRamp = ramp;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform vec3 uTint; varying vec3 vRamp;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        float side = step(vRamp.z, .5), slope = step(.5, vRamp.z) * step(vRamp.z, 1.5), flat_ = step(1.5, vRamp.z);
        // Deck plate: cross seams every two metres and a lighter tread down the middle.
        float seam = smoothstep(.47, .5, abs(fract(vRamp.x * .5) - .5)) * (1.0 - side);
        float tread = smoothstep(1.0, .0, abs(vRamp.y) - 2.5) * (1.0 - side);
        // Hazard banding on the sheer faces.
        float band = step(.5, fract((vRamp.x + vRamp.y) * .22)) * side;
        diffuseColor.rgb *= (1.0 - seam * .55) * (1.0 + tread * .25);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .42, .08), band * .55);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        // Chevrons crawl up every slope, showing which way it throws you.
        float chev = step(.6, fract((vRamp.x - abs(vRamp.y) * .65) * .2 - uTime * .9)) * smoothstep(3.6, 2.4, abs(vRamp.y));
        totalEmissiveRadiance += uTint * (chev * slope * .7 + flat_ * .025 + side * .02);`)},e.customProgramCacheKey=()=>`terrain`,e},vw=class{pos=[];ramp=[];tri(e,t,n,r,i,a){this.pos.push(...e,...t,...n),this.ramp.push(...r,...i,...a)}quad(e,t,n,r,i,a,o,s){this.tri(e,t,n,i,a,o),this.tri(e,n,r,i,o,s)}geometry(){let e=new og;return e.setAttribute(`position`,new J(this.pos,3)),e.setAttribute(`ramp`,new J(this.ramp,3)),e.computeVertexNormals(),e}};function yw(e){return e.kind===`kicker`?[[-e.hl,0],[e.hl,e.h],[e.hl,0]]:[[-e.hl,0],[-e.hl+e.run,e.h],[e.hl-e.run,e.h],[e.hl,0]]}function bw(e,t,n){let{fx:r,fz:i,rx:a,rz:o}=bt(n.heading),s=(e,t,s)=>[n.x+r*e+a*t,s,n.z+i*e+o*t],c=yw(n);for(let r=0;r<c.length-1;r++){let[i,a]=c[r],[o,l]=c[r+1],u=i===o?mw:a===l?gw:hw;if(e.quad(s(i,-n.hw,a),s(o,-n.hw,l),s(o,n.hw,l),s(i,n.hw,a),u===mw?[-n.hw,a,mw]:[i,-n.hw,u],u===mw?[-n.hw,l,mw]:[o,-n.hw,u],u===mw?[n.hw,l,mw]:[o,n.hw,u],u===mw?[n.hw,a,mw]:[i,n.hw,u]),u!==mw)for(let e of[-1,1])t.add(`glow`,$(s(i,e*(n.hw+.05),a+.06),s(o,e*(n.hw+.05),l+.06),.09,5))}for(let t of[-1,1])for(let r=1;r<c.length-1;r++){let[i,a]=c[0],[o,l]=c[r],[u,d]=c[r+1];e.tri(s(i,t*n.hw,a),s(o,t*n.hw,l),s(u,t*n.hw,d),[i,a,mw],[o,l,mw],[u,d,mw])}n.kind===`kicker`&&t.add(`glow`,$(s(n.hl+.05,-n.hw,n.h+.08),s(n.hl+.05,n.hw,n.h+.08),.16,6))}function xw(e,t,n){let r=(e,t,n)=>[Math.sin(e)*t,n,Math.cos(e)*t];for(let i=0;i<72;i++){let a=i/72*Math.PI*2,o=(i+1)/72*Math.PI*2;e.tri([0,n.h,0],r(a,n.r,n.h),r(o,n.r,n.h),[0,0,gw],[n.r,0,gw],[n.r,0,gw]),e.quad(r(a,n.r,n.h),r(a,n.r+n.run,0),r(o,n.r+n.run,0),r(o,n.r,n.h),[n.r,0,hw],[n.r+n.run,0,hw],[n.r+n.run,0,hw],[n.r,0,hw]),t.add(`glow`,$(r(a,n.r,n.h+.05),r(o,n.r,n.h+.05),.12,5)),t.add(`glow`,$(r(a,n.r+n.run+.2,.05),r(o,n.r+n.run+.2,.05),.08,5)),i%2==0&&t.add(`glow`,$(r(a,4,n.h+.04),r(o+Math.PI*2/72,4,n.h+.04),.18,5))}for(let e=0;e<6;e++){let i=e/6*Math.PI*2;for(let e of[-1,1]){let a=i+e*.2;t.add(`glow`,$(r(a,8.5,n.h+.04),r(a,14,n.h+.04),.1,4))}}}var Sw=120;function Cw(e,t,n){let{rx:r,rz:i,fx:a,fz:o}=bt(n.heading),s=n.w/2,c=(e,t)=>{let r=xt(n,e,t);return[r.x,r.y+.04,r.z]},l=(t,c,l)=>{let u=(e,s)=>[n.x+a*e+r*(t+s),.05,n.z+o*e+i*(t+s)];e.quad(u(c,-s),u(l,-s),u(l,s),u(c,s),[c,-s,hw],[l,-s,hw],[l,s,hw],[c,s,hw])};l(0,-16,0),l(n.shift,0,14);for(let r=0;r<Sw;r++){let i=r/Sw*Math.PI*2,a=(r+1)/Sw*Math.PI*2,o=i*n.r,l=a*n.r;e.quad(c(i,-s),c(a,-s),c(a,s),c(i,s),[o,-s,hw],[l,-s,hw],[l,s,hw],[o,s,hw]);for(let e of[-1,1])t.add(`glow`,$(c(i,e*(s+.1)),c(a,e*(s+.1)),.13,5))}let u=(e,t=0,s=0)=>[n.x+a*t+r*e,s,n.z+o*t+i*e],d=n.r*2+1.5;for(let e of[-s-3,n.shift+s+3])t.add(`dark`,$(u(e,-3),u(e,-1.2,d),.55,8)),t.add(`dark`,$(u(e,3),u(e,1.2,d),.55,8)),t.add(`glow`,$(u(e,-1.2,d+.3),u(e,1.2,d+.3),.12,6));t.add(`dark`,$(u(-s-3,0,d),u(n.shift+s+3,0,d),.5,8));for(let e of[40,64,296,320])for(let r of[-s,s]){let i=xt(n,e*Math.PI/180,r);t.add(`dark`,$([i.x,0,i.z],[i.x,i.y-.3,i.z],.3,6))}}function ww(e,t){let n=new K;if(!e.ramps.length&&!e.loops.length&&!e.platform)return n;let r=new vw,i=new b9;e.platform&&xw(r,i,e.platform);for(let t of e.ramps)bw(r,i,t);for(let t of e.loops)Cw(r,i,t);let a=new Y(r.geometry(),_w());return a.castShadow=a.receiveShadow=!0,n.add(a,i.build(t)),n}var Tw=9,Ew=14,eT=new G(55,95,38),tT=()=>new o2({uniforms:{...fS,uHazard:{value:pS}},side:1,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec3 vW; varying vec2 vUv; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vUv = uv; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
    uniform float uTime, uDanger; uniform vec3 uTint, uHazard; uniform vec4 uLightPos[8]; uniform vec3 uLightCol[8]; varying vec3 vW; varying vec2 vUv;
    float hash(float n) { return fract(sin(n * 91.17) * 43758.5); }
    void main() {
      // Emitter posts throw thin vertical filaments; density falls with height.
      float c = vUv.x * 1.6, id = floor(c), f = abs(fract(c) - .5), top = .35 + hash(id) * .65;
      float wire = smoothstep(.09, .02, f) * step(vUv.y, top) * (1.0 - vUv.y * .8) * (.7 + .3 * sin(uTime * 3.0 + id * 1.7));
      float sweep = smoothstep(.985, 1.0, sin(vUv.x * .05 - uTime * 1.1)) * (1.0 - vUv.y);
      vec3 col = mix(uTint, uHazard, uDanger), glow = vec3(0.0);
      for (int i = 0; i < 8; i++) glow += uLightCol[i] * uLightPos[i].w * exp(-distance(vW, uLightPos[i].xyz) * .2);
      gl_FragColor = vec4(col * (wire * .42 + sweep * .35 + exp(-vUv.y * 9.0) * .22) + glow * (wire * 2.4 + .22 * exp(-vUv.y * 3.0)), 1.0);
    }`}),nT=()=>new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; uniform vec3 uTint; varying vec2 vUv; void main() { vec2 q = vUv * 2.0 - 1.0; float v = fract(q.y * 1.5 - abs(q.x) * .8 - uTime * 1.8); float a = smoothstep(.55, .6, v) * smoothstep(1.0, .8, abs(q.x)); gl_FragColor = vec4((uTint * .8 + .25) * (a * .6 + .04), 1.0); }`});function rT(e,t){let n=Math.PI/2;switch(t){case`lance`:e.add(`dark`,Z(.34,.46,1.5,.08),[0,0,-.7]),e.pair(`metal`,Z(.09,.2,2.6,.03),[.16,0,.9]);for(let t=0;t<5;t++)e.add(`dark`,Z(.5,.36,.12,.03),[0,0,.1+t*.45]);e.add(`glow`,Q(.06,.06,2.6,8),[0,0,.9],[n,0,0]);break;case`seeker`:e.add(`shell`,Q(.26,.26,1.9,18),[0,0,0],[n,0,0]),e.add(`glow`,new n0(.26,.6,18),[0,0,1.25],[n,0,0]),e.add(`dark`,Q(.2,.26,.25,18),[0,0,-1.05],[n,0,0]);for(let t=0;t<4;t++){let r=t*n+n/2;e.add(`metal`,Z(.55,.04,.45,.01),[Math.cos(r)*.45,Math.sin(r)*.45,-.8],[0,0,r]),e.add(`metal`,Z(.35,.03,.25,.01),[Math.cos(r)*.38,Math.sin(r)*.38,.5],[0,0,r])}break;case`burr`:e.add(`dark`,new my(.75,1)),e.add(`glow`,C9(.78,.05,30),[0,0,0],[n,0,0]);{let t=new my(1,0).getAttribute(`position`),n=new Set;for(let r=0;r<t.count;r++){let i=[t.getX(r),t.getY(r),t.getZ(r)],a=i.map(e=>e.toFixed(2)).join();n.has(a)||(n.add(a),e.add(`metal`,$([i[0]*.6,i[1]*.6,i[2]*.6],[i[0]*1.15,i[1]*1.15,i[2]*1.15],.06,6)))}}break;case`nitro`:e.add(`shell`,Q(.38,.38,1.4,18)),e.add(`glow`,Q(.4,.4,.3,18),[0,.1,0]),e.add(`metal`,Q(.12,.2,.3,12),[0,.85,0]),e.add(`dark`,Z(.5,.1,.1,.02),[0,1.02,0]);break;case`forcefield`:e.add(`dark`,Q(.3,.3,1.1,16)),e.add(`glow`,new xy(.34,14,10),[0,.1,0]);for(let t=0;t<3;t++)e.add(`metal`,C9(.62,.04,24),[0,-.3+t*.3,0],[n,0,0]);for(let t=0;t<4;t++)e.add(`glow`,C9(.75,.025,24),[0,0,0],[0,t*n/2,0]);break;case`railgun`:e.add(`dark`,Z(.4,.4,2.2,.08));for(let t=0;t<5;t++)e.add(`metal`,C9(.3,.05,18),[0,0,-.8+t*.4]);e.add(`glow`,new xy(.22,14,10),[0,0,1.15]),e.add(`glow`,Q(.05,.05,2.2,6),[0,.22,0],[n,0,0]);break;case`shockwave`:e.add(`dark`,Q(.7,.8,.5,20)),e.add(`glow`,Q(.3,.3,.55,14));for(let[t,r]of[[.85,.3],[1.05,0],[1.25,-.3]])e.add(`glow`,C9(t,.05,36),[0,r,0],[n,0,0]);break;case`repair`:e.add(`shell`,Z(1.5,1.1,.6,.12)),e.pair(`metal`,Z(.14,1.14,.64,.03),[.55,0,0]),e.add(`dark`,$([-.3,.72,0],[.3,.72,0],.05));for(let t of[-.32,.32])e.add(`glow`,Z(.6,.18,.03,.01),[0,0,t]),e.add(`glow`,Z(.18,.6,.03,.01),[0,0,t])}}var iT=class{arena;root=new K;walls=new K;shrink={value:1};mats;pickups=[];pickMats=new Map;field;blast=[];dragons;door;constructor(e){this.arena=e,this.mats=SS(e.tint),this.root.add(yS(e,this.shrink),e.theme===`snow`?fC(e.reach,e.haze):e.theme===`desert`?aC(e.reach):e.theme===`bunker`?vC(e,e.tint):e.theme===`namib`?pw(e.reach,this.mats,eT):e.theme===`crown`?rw(e):ES(e.reach),e.audience===!1?new K:wS(e,this.mats),e.theme===`bunker`||e.theme===`namib`||e.theme===`crown`?new K:TS(e,this.mats),ww(e,this.mats),this.walls),this.buildWalls(),e.sport?(this.field=new dS(e.sport),this.root.add(this.field.root)):this.buildPylons(),e.theme===`crown`&&(this.dragons=new sw,this.root.add(this.dragons.root)),this.buildPads(),this.buildPickups(),this.buildExit(),this.buildTubeDoors()}buildTubeDoors(){for(let e of this.arena.tubes??[]){let t=Math.hypot(e.bx-e.ax,e.bz-e.az),n=(e.bx-e.ax)/t,r=(e.bz-e.az)/t,i=gC(e),a=e.hw;for(let[t,o]of[[e.ax+n*1.5,e.az+r*1.5],[e.bx-n*1.5,e.bz-r*1.5]]){let e=new K;e.position.set(t,0,o),e.rotation.y=Math.atan2(n,r);let s=new vg({color:new q(2.4,.3,.2)}),c=new b9;c.add(`dark`,Z(a*2+3,2.2,2.6,.15),[0,i+.3,0]),e.add(c.build(this.mats));let l=new b9;l.add(`glow`,Z(a*2,.3,.3,.05),[0,i-.95,1.35]),l.add(`glow`,Z(a*2,.3,.3,.05),[0,i-.95,-1.35]),e.add(l.build({...this.mats,glow:s}));let u=t=>{let n=new b9;n.add(`shell`,Z(a,i,1.2,.08),[0,i/2,0]);for(let e=0;e<4;e++)n.add(`paint`,Z(a*.8,.9,1.3,.05),[0,2.5+e*(i-4)/3,0],[0,0,t*.5]);n.add(`dark`,Z(a*.98,1.4,1.35,.05),[0,.7,0]);let r=new K;return r.add(n.build(this.mats)),e.add(r),r},d={x:t,z:o,left:u(-1),right:u(1),hw:a,open:0,lamp:s};this.blast.push(d),this.slide(d),this.root.add(e)}}}slide(e){e.left.position.x=-e.hw/2-e.open*e.hw*1.02,e.right.position.x=e.hw/2+e.open*e.hw*1.02}buildExit(){let e=this.arena.exit;if(!e)return;let t=Math.hypot(e.bx-e.ax,e.bz-e.az),n=t/2,r=4.5,i=new K,a=new b9;i.position.set(e.x,0,e.z),i.rotation.y=Math.atan2(-e.ox,-e.oz);let o=new vg({color:new q(2.4,.25,.2)}),s=new b9;for(let e of[-1,1]){let t=e*(n+r/2);a.add(`dark`,Z(6.1,2,6.1,.15),[t,1,0]),a.add(`shell`,Z(r,29,r,.2),[t,14.5,0]),a.add(`dark`,Z(5.3,1.4,5.3,.12),[t,29.7,0]),a.add(`metal`,Q(.9,1.3,1.6,12),[t,31.2,0]);for(let e of[-1,1])s.add(`glow`,Z(.22,26,.22,.03),[t+e*(r/2-.7),14.5,2.3]);for(let e=0;e<5;e++)a.add(`paint`,Z(4.62,.35,4.62,.04),[t,4+e*4.6,0]);s.add(`glow`,new xy(.75,16,12),[t,32.3,0])}a.add(`dark`,Z(t+r*2+2,3.4,5.1,.2),[0,21.7,0]),a.add(`shell`,Z(t+r*2+3,.8,5.7,.1),[0,23.8,0]),s.add(`glow`,Z(t+r*2,.22,.22,.03),[0,20.15,2.6]);for(let e=0;e<7;e++){let t=6+e*6.5,n=1-e*.06;for(let e of[-1,1])s.add(`glow`,Z(9*n,.08,1.1,.02),[e*3.8*n,.06,t+2.4*n],[0,e*-.6,0])}i.add(a.build(this.mats));let c=s.build({...this.mats,glow:o});i.add(c);let l=e=>{let t=new b9;t.add(`shell`,Z(n,20,1.4,.1),[0,10,0]);for(let r=0;r<6;r++)t.add(`paint`,Z(n*.9,.7,1.5,.05),[0,2+r*3.1,0],[0,0,e*.35]);t.add(`dark`,Z(n*.96,1.2,1.6,.06),[0,.6,0]);let r=t.build(this.mats),a=new b9;a.add(`glow`,Z(.25,20*.94,1.6,.03),[-e*n/2,10,0]);let s=new K;return s.add(r,a.build({...this.mats,glow:o})),i.add(s),s},u=l(-1),d=l(1),f=document.createElement(`canvas`);f.width=1024,f.height=256;let p=f.getContext(`2d`);p.fillStyle=`#000`,p.fillRect(0,0,1024,256),p.fillStyle=`#fff`,p.font=`900 230px "Anybody Variable", Arial Black, sans-serif`,p.textAlign=`center`,p.textBaseline=`middle`,p.fillText(`EXIT`,512,138);let m=new x1(f);m.colorSpace=xu;let h=new vg({map:m,color:new q(2.4,.25,.2),blending:2,transparent:!0,depthWrite:!1}),g=new Y(new _y(t*.9,t*.225),h);g.position.set(0,21.8+t*.12,2.65),i.add(g);let _=[],v=new o2({uniforms:{uC:{value:o.color}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float vY; void main() { vY = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uC; varying float vY; void main() { gl_FragColor = vec4(uC * .16 * vY * vY, 1.0); }`});for(let e of[-1,1]){let t=new Y(new t0(.5,7,120,20,1,!0).translate(0,-60,0),v),a=new K;a.position.set(e*(n+r/2),32.3,0),a.add(t),i.add(a),t.rotation.x=Math.PI,_.push(a)}this.root.add(i),this.door={left:u,right:d,sign:h,lit:o,beams:_,open:0,half:n},this.setDoor(0)}setDoor(e){let t=this.door;t.left.position.x=-t.half/2-e*t.half*.95,t.right.position.x=t.half/2+e*t.half*.95}buildWalls(){let e=[],t=[],n=[],r=new b9,i=0,{sport:a}=this.arena,o=a?Ew:Tw,s=a===`soccer`?Ce.soccer.goal:null;this.arena.verts.flatMap(([e,t],n,r)=>{let[i,a]=r[(n+1)%r.length],o=this.arena.edges[n],c={ax:e,az:t,bx:i,bz:a,plane:o,low:1.2};if(!s||Math.abs(o.oz)<.99)return[c];let l=Math.sign(e-i);return[{...c,bx:l*s.w},{...c,ax:-l*s.w},{...c,ax:l*s.w,bx:-l*s.w,low:s.h+.4}]}).forEach(({ax:a,az:s,bx:c,bz:l,plane:u,low:d})=>{let f=Math.hypot(c-a,l-s),p=e.length/3;if(e.push(a,d,s,c,d,l,c,o,l,a,o,s),t.push(i,0,i+f,0,i+f,1,i,1),n.push(p,p+1,p+2,p,p+2,p+3),i+=f,d>2)return;let m=Math.atan2(u.ox,u.oz),h=Math.round(f/5.5);for(let e=0;e<h;e++){let t=(e+.5)/h,n=a+(c-a)*t+u.ox*.55,i=s+(l-s)*t+u.oz*.55,o=f/h-.12;r.add(`shell`,Z(o,.5,1.5,.08),[n+u.ox*.2,.25,i+u.oz*.2],[0,m,0]),r.add(e%4==1?`paint`:`shell`,Z(o,.75,.7,.1),[n,.82,i],[0,m,0]),r.add(`glow`,Z(o,.05,.05,.01),[n-u.ox*.38,.62,i-u.oz*.38],[0,m,0]),r.add(`dark`,Z(.4,1,.5,.06),[a+(c-a)*(e/h)+u.ox*.7,1.45,s+(l-s)*(e/h)+u.oz*.7],[0,m,0])}});let c=new og;c.setAttribute(`position`,new J(e,3)),c.setAttribute(`uv`,new J(t,2)),c.setIndex(n),this.walls.add(new Y(c,tT()),r.build(this.mats))}buildPylons(){let e=new b9;if(this.arena.theme===`namib`)this.arena.pylons.forEach(({x:t,z:n,r,hidden:i},a)=>{i||fw(e,t,n,r/2.2,a+1)}),this.root.add(e.build(this.mats));else if(this.arena.theme===`crown`){let e=new c2({color:0xc4a27a,roughness:.85}),t=new c2({color:2761760,roughness:.5,metalness:.7}),n=new vg({color:new q(0xff8a2a).multiplyScalar(3)});for(let{x:r,z:i,r:a,hidden:o}of this.arena.pylons){if(o)continue;let s=10+a*1.2,c=new K;c.position.set(r,0,i);let l=(e,t,r)=>{let i=new Y(e,t);i.position.y=r,i.castShadow=t!==n,c.add(i)};l(new t0(a*1.15,a*1.25,1.4,16),e,.7),l(new t0(a*.82,a*.92,s,16),e,1.4+s/2),l(new t0(a*1.05,a*.85,1.2,16),e,1.4+s+.6),l(new t0(a*.8,a*.45,1.6,12,1,!0),t,1.4+s+2),l(new xy(a*.6,10,6,0,Math.PI*2,0,Math.PI/2),n,1.4+s+2.4),this.root.add(c)}}else{for(let{x:t,z:n,r,hidden:i}of this.arena.pylons){if(i)continue;let a=8+r*.8;e.add(`dark`,Q(r*.78,r*.86,a,8),[t,a/2,n]),e.add(`shell`,Q(r*.94,r,1.3,8),[t,.65,n]);for(let[i,o]of[[1.36,.95],[a*.52,.86],[a*.95,.83]])e.add(`glow`,Q(r*o,r*o,.1,8,!0),[t,i,n]);e.add(`shell`,Q(r*.92,r*.84,.7,8),[t,a,n]),e.add(`dark`,Q(r*.55,r*.6,.8,8),[t,a+.7,n]);for(let i=0;i<8;i++){let o=(i+.5)/8*Math.PI*2,s=Math.cos(Math.PI/8),c=Math.sin(o),l=Math.cos(o),u=2*r*Math.sin(Math.PI/8);for(let[d,f]of[[a*.33,a*.27],[a*.73,a*.33]])e.add(i%4==0?`paint`:`shell`,Z(u*.6,f,.22,.05),[t+c*r*s*.87,d,n+l*r*s*.87],[0,o,0]);for(let i=0;i<4;i++)e.add(`metal`,Z(u*.4,.06,.1,.02),[t+c*r*s*.9,a*.62+i*.22,n+l*r*s*.9],[0,o,0]);let d=i/8*Math.PI*2;e.add(`metal`,$([t+Math.sin(d)*r*.93,1.3,n+Math.cos(d)*r*.93],[t+Math.sin(d)*r*.84,a,n+Math.cos(d)*r*.84],.11,6))}e.add(`metal`,$([t+.3,a+1,n],[t+.3,a+4.5,n],.05)),e.add(`tail`,new xy(.16,10,8),[t+.3,a+4.6,n])}this.root.add(e.build(this.mats))}}buildPads(){let e=nT(),t=new b9;for(let n of this.arena.pads){let r=new K,i=new Y(new _y(7.4,10.4),e);i.rotation.set(-Math.PI/2,0,Math.PI),r.position.set(n.x,.09,n.z),r.rotation.y=n.heading,r.add(i),this.root.add(r);let a=(e,t)=>[n.x+Math.cos(n.heading)*e+Math.sin(n.heading)*t,.06,n.z-Math.sin(n.heading)*e+Math.cos(n.heading)*t];for(let e of[-1,1])t.add(`metal`,Z(.35,.16,11,.04),a(e*3.9,0),[0,n.heading,0]),t.add(`dark`,Z(8.1,.1,.35,.03),a(0,e*5.4),[0,n.heading,0])}this.root.add(t.build(this.mats))}buildPickups(){let e=new b9;this.pickups=this.arena.pickups.map(([t,n])=>{let r=H(this.arena,t,n);e.add(`dark`,Q(1.5,1.8,.14,6),[t,r+.07,n]),e.add(`metal`,C9(1.45,.05,6),[t,r+.16,n],[Math.PI/2,0,Math.PI/6]);let i=new K;i.position.set(t,r,n);let a=new vg({transparent:!0,opacity:.09,depthWrite:!1,blending:2,side:2});return i.add(new Y(new t0(.5,1.4,7,6,1,!0).translate(0,3.6,0),a)),this.root.add(i),{group:i,icons:new Map,beam:a,pop:0}}),this.root.add(e.build(this.mats))}icon(e){let t=this.pickMats.get(e);t||(t=SS(Se(e).color),this.pickMats.set(e,t));let n=new b9;return rT(n,e),n.build(t)}show(){fS.uTint.value.set(this.arena.tint),fS.uHaze.value.set(this.arena.haze)}update(e,t){this.shrink.value=e.shrink,this.dragons?.update(t);let n=this.arena.exit,r=this.door;if(n&&r){let i=e.skiffs.some(t=>t.alive&&_t(e,t)&&Math.hypot(t.x-n.x,t.z-n.z)<45);r.open+=(+!!i-r.open)*Math.min(1,t*4),this.setDoor(r.open);let a=e.skiffs.some(t=>_t(e,t)),o=fS.uTime.value;r.sign.color.setRGB(a?.3:2.4,a?2.4:.25,a?.6:.2);let s=.75+.25*Math.sin(o*(a?6:2));r.lit.color.setRGB((a?.3:2.4)*s,(a?2.6:.25)*s,(a?.7:.2)*s),r.beams.forEach((e,t)=>{e.rotation.set(.35+Math.sin(o*.5+t*2)*.25,0,(t?-1:1)*(.3+Math.sin(o*.7+t)*.35))})}for(let n of this.blast){let r=e.skiffs.some(e=>e.alive&&Math.hypot(e.x-n.x,e.z-n.z)<60);n.open+=(+!!r-n.open)*Math.min(1,t*7),this.slide(n),n.lamp.color.setRGB(2.4-n.open*2.1,.3+n.open*2.2,.2+n.open*.4)}this.walls.scale.set(e.shrink,1,e.shrink),this.field?.update(t);let i=fS.uTime.value;e.pickups.forEach((e,n)=>{let r=this.pickups[n];if(r.pop=e.active?Math.min(1,r.pop+t*4):0,r.group.visible=e.active,!e.active)return;for(let[t,n]of r.icons)n.visible=t===e.kind;let a=r.icons.get(e.kind);a||(a=this.icon(e.kind),r.icons.set(e.kind,a),r.group.add(a)),a.scale.setScalar(r.pop*(1+Math.sin(r.pop*Math.PI)*.5)*1.05),a.position.y=2+Math.sin(i*2+n)*.2,a.rotation.set(-.25,i*1.4+n,0,`YXZ`),r.beam.color.set(Se(e.kind).color)})}dispose(){this.root.traverse(e=>{e instanceof b_&&e.dispose(),(e instanceof Y||e instanceof f1||e instanceof v1)&&(e.geometry.dispose(),e.material.dispose())}),this.field?.dispose();for(let e of[this.mats,...this.pickMats.values()])Object.values(e).forEach(e=>e.dispose());this.root.removeFromParent()}},aT=(()=>{let e=new my(1,0).getAttribute(`position`),t=[];for(let n=0;n<e.count;n++){let r=new G().fromBufferAttribute(e,n).normalize();t.some(e=>e.distanceTo(r)<.01)||t.push(r)}return t})(),oT={soccer:`
    float a = -1.0, b = -1.0; for (int i = 0; i < 12; i++) { float k = dot(d, uIco[i]); if (k > a) { b = a; a = k; } else if (k > b) b = k; }
    float pent = smoothstep(.925, .935, a), seam = smoothstep(.022, .008, a - b) * (1.0 - pent);
    c = mix(vec3(.86, .87, .9), vec3(.03, .03, .045), max(pent, seam * .8)); g = smoothstep(.915, .93, a) - smoothstep(.935, .95, a);`,basketball:`
    float s = min(min(abs(d.x), abs(d.y)), abs(length(vec2(d.y, abs(d.x) - 1.05)) - .62));
    float line = smoothstep(.035, .018, s), pit = fract(sin(dot(floor(d * 46.0), vec3(12.9, 78.2, 37.7))) * 43758.5);
    c = mix(vec3(.78, .25, .05) * (.85 + pit * .2), vec3(.02), line); g = line * .5;`,hockey:`c = vec3(.025, .025, .035); g = 0.0;`,football:`
    float stripe = smoothstep(.05, .035, abs(abs(d.z) - .72)), lace = step(abs(d.z), .42) * step(.0, d.y) * max(step(abs(d.x), .03), step(abs(d.x), .13) * step(.62, fract(d.z * 9.0 + .3)));
    c = mix(vec3(.30, .11, .045), vec3(.88), max(stripe, lace)); g = stripe * .6;`},sT=class{sport;root=new K;ball;edge;mark;pole;glow={value:new q(1,1,1)};spin=0;v=new G;q=new tf;aim=new tf;color=new q(1,1,1);constructor(e){this.sport=e;let{r:t,rest:n}=Ce[e].ball,r=e===`hockey`,i=new l2({roughness:r?.35:.5,metalness:.05,clearcoat:.5,clearcoatRoughness:.3});i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uGlow:this.glow,uIco:{value:aT}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObj = position;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj; uniform vec3 uGlow, uIco[12]; float gLit;`).replace(`#include <color_fragment>`,`vec3 d = normalize(vObj), c; float g; { ${oT[e]} } diffuseColor.rgb = c; gLit = g;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += uGlow * gLit * 1.6 + diffuseColor.rgb * .22;`)},i.customProgramCacheKey=()=>`ball-${e}`,this.ball=new Y(r?new t0(t,t,n*2,48):new xy(t,48,32),i),this.ball.castShadow=!0,e===`football`&&this.ball.scale.set(.82,.82,1.4),r&&(this.edge=new Y(new Cy(t,.14,8,48).rotateX(Math.PI/2),new vg),this.root.add(this.edge));let a=()=>new vg({transparent:!0,depthWrite:!1,blending:2});this.mark=new Y(new vy(t*.95,t*1.2,40).rotateX(-Math.PI/2),a()),this.pole=new Y(new t0(.06,.06,1,6).translate(0,.5,0),a());for(let e of[this.mark,this.pole])e.layers.set(5);this.root.add(this.ball,this.mark,this.pole)}update(e,t,n,r){let{r:i,rest:a}=Ce[this.sport].ball,o=Math.hypot(t.vx,t.vz),s=t.holder>=0?t.holder:t.last;if(this.color.lerp(new q(s>=0?V[e.skiffs[s].team].color:0xffffff),Math.min(1,r*10)),this.glow.value.copy(this.color),this.ball.position.set(n.x,n.y,n.z),this.sport===`hockey`)this.spin+=o*r*.12,this.ball.rotation.set(0,this.spin,0),this.edge.position.copy(this.ball.position),this.edge.material.color.copy(this.color).multiplyScalar(1.7);else if(this.sport===`football`){let n=t.holder>=0,i=n?0:t.vy;this.spin+=n?0:Math.hypot(o,t.vy)*.35*r,n?this.q.setFromAxisAngle(this.v.set(0,1,0),e.skiffs[t.holder].heading+Math.PI/2):o+Math.abs(i)>1&&this.q.setFromUnitVectors(new G(0,0,1),this.v.set(t.vx,i,t.vz).normalize()),this.aim.slerp(this.q,Math.min(1,r*14)),this.ball.quaternion.copy(this.aim),this.ball.rotateZ(this.spin)}else o>.1&&this.ball.quaternion.premultiply(this.q.setFromAxisAngle(this.v.set(t.vz,0,-t.vx).normalize(),o*r/i));let c=n.y-a,l=Math.min(1,Math.max(0,(c-1)/3));this.mark.visible=this.pole.visible=l>0&&t.holder<0,this.mark.position.set(n.x,.12,n.z),this.mark.scale.setScalar(1+c*.03),this.pole.position.set(n.x,.1,n.z),this.pole.scale.y=Math.max(.01,n.y-i),this.mark.material.color.copy(this.color),this.mark.material.opacity=l*.8,this.pole.material.color.copy(this.color),this.pole.material.opacity=l*.3}dispose(){this.root.traverse(e=>{e instanceof Y&&(e.geometry.dispose(),e.material.dispose())}),this.root.removeFromParent()}},cT=.7,lT=.55,uT=3.6,dT=.9,fT=2.8,pT=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},mT=e=>new o2({uniforms:{uC:{value:e},uA:{value:0},uT:{value:0},uY:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1,vertexShader:`varying float vY; varying vec3 vN, vV; void main() { vY = position.y; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC; uniform float uA, uT, uY; varying float vY; varying vec3 vN, vV;
    void main() {
      float edge = pow(abs(dot(vN, vV)), 2.0);
      // Rings of light running up the shaft, and a glow that hugs the vehicle as it climbs.
      float rings = .75 + .25 * sin(vY * .6 - uT * 14.0);
      float near = .35 + .65 * exp(-abs(vY - uY) * .03);
      gl_FragColor = vec4(uC * edge * rings * near * uA * .28, 1.0);
    }`}),hT=class{root=new K;lifts=new Map;geo=new t0(3.6,5.2,600,24,1,!0).translate(0,300,0);glow=new C4(0xeaf6ff,0,30,1.6);white=document.createElement(`div`);whiteK=0;get whiteness(){return this.whiteK}constructor(){this.root.add(this.glow),Object.assign(this.white.style,{position:`fixed`,inset:`0`,background:`#fff`,opacity:`0`,pointerEvents:`none`});let e=document.getElementById(`ui`);e?.parentElement?e.parentElement.insertBefore(this.white,e):document.body.appendChild(this.white)}start(e,t,n,r,i,a,o){this.end(e);let s=new Y(this.geo,mT(new q(o).lerp(new q(0xffffff),.7)));s.position.set(t,n,r),s.frustumCulled=!1,s.renderOrder=5,s.layers.enable(5),this.root.add(s),this.lifts.set(e,{id:e,t:0,x:t,y:n,z:r,h:i,tilt:a,beam:s})}busy(e){return this.lifts.has(e)}pose(e){let t=this.lifts.get(e);if(!t)return;let n=pT(0,cT,t.t),r=Math.max(0,t.t-lT),i=t.y+2.2*n+3*r*r*r+9*r*r;return{pose:{x:t.x,y:i,z:t.z,h:t.h+r*r*2.2},pitch:t.tilt+(-Math.PI/2-t.tilt)*n}}update(e,t,n,r){for(let n of[...this.lifts.values()]){n.t+=e;let i=this.pose(n.id).pose,a=n.beam.material.uniforms;a.uA.value=pT(.15,.7,n.t)*(1-pT(3.1,uT,n.t)),a.uT.value=r,a.uY.value=i.y-n.y,e>0&&n.t<3.2&&(t.burst(i.x,i.y,i.z,0xffffff,3,5,1.1,.6),Math.random()<.3&&t.burst(n.x+(Math.random()-.5)*6,n.y+.3,n.z+(Math.random()-.5)*6,0xdff6ff,2,9,.9,.9)),n.t>=uT&&this.end(n.id)}let i=[...this.lifts.values()][0];if(i){let e=this.pose(i.id).pose;this.glow.position.set(e.x+7,e.y+1,e.z+7),this.glow.intensity=260*i.beam.material.uniforms.uA.value}else this.glow.intensity=0;let a=0;for(let e of n){let t=this.lifts.get(e);t&&(a=Math.max(a,pT(dT,fT,t.t)))}this.whiteK=a>0?Math.max(a,this.whiteK):Math.max(0,this.whiteK-e/.9),this.white.style.opacity=this.whiteK.toFixed(3)}end(e){let t=this.lifts.get(e);t&&(t.beam.material.dispose(),t.beam.removeFromParent(),this.lifts.delete(e))}clear(){for(let e of[...this.lifts.keys()])this.end(e);this.whiteK=0,this.glow.intensity=0,this.white.style.opacity=`0`}},gT=Math.PI,_T=gT/2;function vT(e={}){let t=new K,n=new K;return t.add(n),{root:t,body:n,wheels:[],spinners:[],rudders:[],jets:[],lean:-.07,float:[0,0],...e}}function yT(e,t,n,r,i,a,o){let s=rS(t,r,i,o),c=new K;c.position.set(...n),c.add(s),e.root.add(c),e.wheels.push({spin:s,r,steer:a?c:void 0})}function bT(e,t,n,r=.2){let i=new b9;i.add(`metal`,Q(.05,t*.2,.3,14),[0,0,0],[_T,0,0]);for(let e=0;e<n;e++){let a=e/n*gT*2;i.add(`dark`,Z(t*.92,r,.03,.01),[Math.cos(a)*t*.5,Math.sin(a)*t*.5,0],[.5,0,a])}return i.build(e)}var xT=[function(e){let t=vT({lean:.1,float:[.05,.05]}),n=new b9,r=(e,t,n)=>nS([{z:-2.35,w:1.25*t,h:n,y:e,n:3},{z:-2.2,w:1.6*t,h:n,y:e,n:4},{z:.6,w:1.62*t,h:n,y:e,n:4},{z:1.7,w:1.2*t,h:n,y:e,n:3},{z:2.35,w:.4*t,h:n*.9,y:e,n:2.4}],32);n.add(`rubber`,r(.2,.95,.2)),n.add(`rubber`,r(.42,1.02,.17));for(let e=-2;e<1.3;e+=.3)n.pair(`dark`,Z(.05,.42,.06,.02),[1.63-Math.max(0,e-.6)*.33,.32,e]);n.add(`paint`,nS([{z:-2.3,w:1.3,h:.14,y:.66,n:4},{z:-1,w:1.55,h:.18,y:.68,n:4},{z:.7,w:1.5,h:.2,y:.68,n:3.6},{z:1.75,w:1.05,h:.17,y:.66,n:3},{z:2.4,w:.25,h:.07,y:.6}])),n.add(`shell`,nS([{z:-1.2,w:.75,h:.3,y:.95,n:3},{z:0,w:.85,h:.42,y:.98,n:2.8},{z:1,w:.72,h:.3,y:.88,n:2.6},{z:1.75,w:.4,h:.1,y:.76}])),n.add(`glass`,nS([{z:-.75,w:.4,h:.12,y:1.32},{z:-.2,w:.62,h:.34,y:1.3},{z:.45,w:.62,h:.32,y:1.18},{z:1.15,w:.42,h:.1,y:.98}])),n.add(`dark`,$([0,1.62,-.25],[0,1.08,1.12],.025));for(let r of[-.72,.72]){n.add(`shell`,new hy([[.62,-.32],[.68,-.34],[.76,-.1],[.74,.22],[.66,.34],[.6,.26],[.58,0]].map(([e,t])=>new W(e,t)),36),[r,1.62,-1.75],[_T,0,0]),n.add(`glow`,C9(.67,.022,40),[r,1.62,-2.08]),n.add(`dark`,$([r,.8,-1.75],[r,1.05,-1.75],.1));for(let e of[0,gT/3,-gT/3])n.add(`metal`,Z(1.2,.03,.06,.01),[r,1.62,-1.45],[0,0,e]);let i=bT(e,.6,7);i.position.set(r,1.62,-1.72),t.body.add(i),t.spinners.push({obj:i,axis:`z`,rate:18,gain:34});for(let n of[-.2,.2]){let i=new b9;i.add(`paint`,Z(.04,1,.42,.02),[0,0,-.2]);let a=i.build(e);a.position.set(r+n,1.62,-2.1),t.body.add(a),t.rudders.push(a)}t.jets.push({p:[r,1.62,-2.2],r:.34})}return n.pair(`metal`,w9([[1.35,.8,-1.3],[1.35,1.08,-1.2],[1.35,1.08,.5],[1.1,.82,1.2]],.025)),n.pair(`head`,Z(.26,.07,.05,.02),[.62,.74,2],[0,.55,0]),n.pair(`tail`,Z(.35,.06,.04,.02),[.9,.72,-2.35]),n.pair(`glow`,Z(.03,.05,2.6,.01),[1.56,.6,-.6]),n.pair(`dark`,Z(.34,.1,.5,.04),[1.05,.88,-.6]),n.add(`metal`,$([-.35,1.5,-.6],[-.45,2.3,-.8],.012)),t.body.add(n.build(e)),t},function(e){let t=vT({lean:.62}),n=new b9;yT(t,e,[0,.52,1.32],.52,.2,!0,{spokes:7}),yT(t,e,[0,.54,-1.08],.54,.3,!1,{spokes:5}),n.pair(`metal`,$([.17,.52,1.32],[.17,.95,1.12],.035)),n.pair(`paint`,$([.17,.9,1.14],[.17,1.42,.9],.05)),n.add(`dark`,Z(.44,.05,.14,.02),[0,1.12,1.03]),n.add(`dark`,Z(.44,.05,.14,.02),[0,1.38,.92]),n.pair(`dark`,$([.05,1.42,.88],[.5,1.46,.66],.025)),n.pair(`metal`,$([.3,1.45,.76],[.42,1.68,.72],.012)),n.pair(`glass`,Z(.18,.1,.03,.02),[.46,1.7,.71]),n.add(`shell`,new Cy(.6,.03,6,20,1.7),[0,.52,1.32],[0,_T,0],[3,1,1]),n.pair(`metal`,w9([[.12,1.3,.88],[.26,1.12,.45],[.26,.9,-.1],[.2,.62,-.42]],.055)),n.add(`dark`,Z(.42,.38,.62,.08),[0,.52,.02]),n.add(`metal`,Q(.17,.17,.48,18),[0,.5,-.12],[0,0,_T]);for(let[e,t]of[[.3,.5],[-.08,-.35]])for(let r=0;r<6;r++)n.add(`metal`,Z(.32,.022,.3,.01),[0,.74+r*.05,e+r*.05*Math.sin(t)],[t,0,0]);return n.add(`dark`,Z(.42,.42,.06,.02),[0,.8,.66],[-.2,0,0]),n.add(`paint`,nS([{z:-.2,w:.14,h:.1,y:1.18},{z:.1,w:.25,h:.19,y:1.24,n:2.4},{z:.5,w:.29,h:.21,y:1.29,n:2.5},{z:.78,w:.17,h:.13,y:1.28}],20)),n.add(`dark`,Q(.06,.06,.03,14),[0,1.5,.45],[-.1,0,0]),n.add(`paint`,nS([{z:.75,w:.26,h:.2,y:1.22,n:2.4},{z:1.05,w:.24,h:.2,y:1.2,n:2.3},{z:1.38,w:.11,h:.08,y:1.1}],20)),n.add(`glass`,nS([{z:.8,w:.2,h:.18,y:1.45},{z:1.05,w:.18,h:.1,y:1.36},{z:1.25,w:.08,h:.03,y:1.26}],16)),n.pair(`head`,Z(.13,.05,.05,.02),[.12,1.14,1.31],[0,.4,.15]),n.add(`dark`,nS([{z:-.95,w:.1,h:.05,y:1.32},{z:-.5,w:.17,h:.07,y:1.16},{z:-.1,w:.14,h:.07,y:1.12}],16)),n.add(`paint`,nS([{z:-1.25,w:.05,h:.03,y:1.38},{z:-.8,w:.17,h:.08,y:1.2},{z:-.3,w:.18,h:.09,y:1.05}],16)),n.add(`tail`,Z(.2,.05,.05,.02),[0,1.34,-1.24]),n.pair(`metal`,$([.19,.54,-1.08],[.17,.62,-.35],.055)),n.add(`metal`,$([0,.68,-.55],[0,1.08,-.3],.04)),n.add(`paint`,w9(Array.from({length:8},(e,t)=>{let n=t*.9;return[Math.cos(n)*.075,.68+t*.05,-.55+t*.03+Math.sin(n)*.075]}),.016,60)),n.add(`dark`,Z(.03,.05,.85,.01),[-.2,.56,-.62]),n.add(`metal`,w9([[.12,.7,.42],[.2,.3,.4],[.22,.26,-.1],[.25,.42,-.6]],.05)),n.add(`dark`,Q(.09,.12,.62,16),[.28,.62,-.88],[_T-.45,0,0]),n.pair(`glow`,Z(.015,.03,.55,.005),[.285,1.18,.42]),iS(n,[0,1.28,-.42],.85,[.46,1.48,.66],[.27,.62,-.38]),t.jets.push({p:[.28,.76,-1.2],r:.11}),t.body.add(n.build(e)),t},function(e){let t=vT({lean:.08}),n=new b9;for(let n of[-1,1])yT(t,e,[n*.98,.58,1.12],.58,.42,!0,{tread:`knob`,spokes:6}),yT(t,e,[n*.98,.6,-1.05],.6,.54,!1,{tread:`knob`,spokes:6});for(let e of[1.12,-1.05])n.pair(`metal`,$([.2,.62,e+.2],[.76,.56,e],.035)),n.pair(`metal`,$([.2,.62,e-.2],[.76,.56,e],.035)),n.pair(`metal`,$([.22,.92,e],[.76,.68,e],.03)),n.pair(`dark`,$([.3,1.2,e-.05],[.66,.66,e],.045)),n.pair(`paint`,w9(Array.from({length:10},(t,n)=>{let r=n/9,i=n*1.6;return[.33+r*.28+Math.cos(i)*.07,1.14-r*.4,e-.05+Math.sin(i)*.08]}),.018,70));n.add(`dark`,Z(.5,.36,2.1,.08),[0,.68,0]),n.add(`metal`,Z(.56,.3,.6,.06),[0,.8,.05]),n.pair(`metal`,w9([[.3,.45,.85],[.52,.42,.45],[.52,.42,-.45],[.3,.45,-.8]],.04)),n.pair(`dark`,Z(.26,.04,.8,.02),[.42,.46,0]),n.add(`paint`,nS([{z:.35,w:.28,h:.2,y:1.12,n:2.6},{z:.9,w:.42,h:.22,y:1.1,n:3},{z:1.45,w:.36,h:.17,y:1,n:3},{z:1.72,w:.2,h:.08,y:.9}],24));for(let[e,t]of[[1.12,.52],[-1.05,.62]])n.pair(`paint`,new t0(.76,.76,t,18,1,!0,_T-1.05,2.1),[.93,.6,e],[0,0,_T]);n.add(`dark`,nS([{z:-.95,w:.26,h:.12,y:1.22,n:3},{z:-.3,w:.23,h:.12,y:1.14,n:2.6},{z:.3,w:.18,h:.1,y:1.16}],18));for(let[e,t]of[[1.25,1.42],[-1.15,1.44]]){for(let r=-3;r<=3;r++)n.add(`dark`,$([r*.18,t,e-.36],[r*.18,t,e+.36],.018));n.add(`dark`,$([-.58,t,e-.36],[.58,t,e-.36],.025)),n.add(`dark`,$([-.58,t,e+.36],[.58,t,e+.36],.025)),n.pair(`dark`,$([.4,t,e],[.32,t-.35,e],.022))}return n.add(`shell`,Z(.62,.26,.5,.06),[0,1.6,-1.15]),n.add(`glow`,Z(.64,.03,.3,.01),[0,1.58,-1.15]),n.pair(`metal`,w9([[.34,.6,1.62],[.42,.72,1.95],[.3,1,1.98],[0,1.02,2]],.04)),n.add(`metal`,$([-.42,.72,1.95],[.42,.72,1.95],.04)),n.pair(`head`,Z(.2,.1,.05,.03),[.25,1.02,1.66],[0,.35,.2]),n.pair(`tail`,Z(.16,.08,.04,.02),[.4,1.12,-1.62]),n.pair(`dark`,$([.06,1.42,.62],[.52,1.56,.42],.028)),n.add(`dark`,$([0,1.1,.72],[0,1.44,.6],.04)),n.add(`dark`,Q(.11,.11,.6,14),[.36,.98,-1.4],[_T-.12,0,0]),iS(n,[0,1.36,-.35],.4,[.48,1.58,.42],[.42,.56,.05]),t.jets.push({p:[.36,1.02,-1.72],r:.12}),t.body.add(n.build(e)),t},function(e){let t=vT({lean:-.03}),n=new b9;n.add(`shell`,eS([[-2.3,.62],[-2.35,1.12],[-2,1.22],[1.15,1.22],[2.35,.86],[2.45,.7],[1.95,.38],[-2,.38]],1.9,.05)),n.pair(`paint`,eS([[-2.25,.98],[-2.25,1.26],[1.6,1.26],[2.3,1.02],[2.3,.94]],.74,.03),[1.28,0,0]);for(let e=0;e<6;e++)n.pair(`shell`,Z(.07,.46,.62,.02),[1.67,.82,-1.85+e*.67]),n.pair(`metal`,Q(.025,.025,.03,8),[1.72,.96,-1.85+e*.67],[0,0,_T]),n.add(`paint`,Z(.27,.09,.4,.02),[-.75+e*.3,1.13,1.55],[.29,0,0]);for(let e=0;e<7;e++)n.add(`dark`,Z(1.5,.03,.06,.01),[0,1.24,-1.95+e*.12]);n.pair(`dark`,Q(.13,.13,.4,14),[.6,.98,-2.4],[_T,0,0]),n.pair(`head`,Z(.2,.09,.06,.02),[.72,.98,2.24]),n.pair(`dark`,Z(.28,.03,.2,.01),[.72,1.05,2.2]),n.pair(`tail`,Z(.16,.08,.04,.02),[.88,1.08,-2.36]),n.pair(`metal`,C9(.09,.025,12),[.5,.6,2.32]),n.pair(`glow`,Z(.02,.05,3.6,.01),[1.715,1.1,-.1]);let r=1.72,i=.42,a=4*r+2*gT*i,o=new b9;o.add(`dark`,Q(.3,.3,.42,20),[0,0,0],[0,0,_T]),o.add(`metal`,Q(.19,.19,.45,12),[0,0,0],[0,0,_T]);for(let e=0;e<6;e++)o.add(`dark`,Q(.03,.03,.48,6),[0,Math.cos(e*gT/3)*.13,Math.sin(e*gT/3)*.13],[0,0,_T]);let s=o.build(e).children.map(e=>{let n=e,r=new b_(n.geometry,n.material,14);return r.castShadow=!0,r.frustumCulled=!1,t.root.add(r),r}),c=new b_(new T1(.56,.07,a/46*.86),e.dark,92);c.castShadow=!0,c.frustumCulled=!1,t.root.add(c);let l=new em;t.tracks=e=>{for(let t=0;t<14;t++){let n=t%7,i=n===0||n===6;l.position.set(t<7?1.3:-1.3,i?.47:.36,-1.72+r/3*n),l.rotation.set(e/.3,0,0),l.scale.setScalar(i?1.08:.96),l.updateMatrix();for(let e of s)e.setMatrixAt(t,l.matrix)}for(let e of s)e.instanceMatrix.needsUpdate=!0;l.scale.setScalar(1);for(let t=0;t<92;t++){let n=(t%46/46*a+e)%a,o,s,u;n<0&&(n+=a),n<2*r?(o=r-n,s=0,u=0):n<2*r+gT*i?(u=(n-2*r)/i,o=-1.72-Math.sin(u)*i,s=i-Math.cos(u)*i):n<4*r+gT*i?(o=-1.72+(n-2*r-gT*i),s=2*i,u=gT):(u=gT+(n-4*r-gT*i)/i,o=r-Math.sin(u)*i,s=i-Math.cos(u)*i),l.position.set(t<46?1.3:-1.3,s+.05,o),l.rotation.set(u,0,0),l.updateMatrix(),c.setMatrixAt(t,l.matrix)}c.instanceMatrix.needsUpdate=!0},t.tracks(0);let u=new b9;u.add(`dark`,Q(.86,.9,.12,32),[0,.02,0]),u.add(`paint`,tS([[-.5,1.15],[.5,1.15],[1.05,.35],[1.02,-.95],[.7,-1.35],[-.7,-1.35],[-1.02,-.95],[-1.05,.35]],.5,.08),[0,.06,0]),u.add(`shell`,tS([[-.4,.75],[.4,.75],[.78,.2],[.74,-.8],[-.74,-.8],[-.78,.2]],.16,.04),[0,.54,0]),u.add(`dark`,Z(.52,.34,.46,.08),[0,.32,1.15]);for(let[e,t,n]of[[1.95,1.3,.12],[2.95,.9,.095]])u.add(`shell`,Q(n,n,t,20),[0,.33,e],[_T,0,0]);u.add(`metal`,Q(.16,.16,.5,20),[0,.33,2.55],[_T,0,0]),u.add(`dark`,Z(.34,.2,.36,.05),[0,.33,3.45]),u.pair(`glow`,Z(.02,.06,.22,.005),[.175,.33,3.45]),u.add(`shell`,Q(.3,.33,.14,20),[.36,.76,-.25]),u.add(`dark`,Q(.24,.24,.05,20),[.36,.85,-.25]),u.add(`dark`,Z(.26,.24,.3,.05),[-.42,.8,.25]),u.add(`glass`,Z(.18,.12,.02,.01),[-.42,.82,.41]),u.add(`metal`,$([.36,.95,-.1],[.36,1,.75],.03)),u.add(`dark`,Z(.1,.13,.4,.03),[.36,.94,-.05]);for(let e=0;e<4;e++)u.pair(`dark`,Q(.055,.055,.24,10),[1.02,.42,.1+e*.13],[.9,0,-.7]);return u.pair(`dark`,Z(.5,.26,.34,.04),[.4,.3,-1.5]),u.add(`metal`,$([-.62,.6,-1],[-.72,2.1,-1.25],.014)),u.pair(`glow`,Z(.5,.03,.02,.005),[.42,.42,-1.36]),t.turret=u.build(e),t.turret.position.set(0,1.24,-.25),t.body.add(n.build(e),t.turret),t.jets.push({p:[.6,.98,-2.6],r:.14},{p:[-.6,.98,-2.6],r:.14}),t},function(e){let t=vT({lean:.2,float:[.42,.07]}),n=new b9;n.add(`paint`,nS([{z:-2.5,w:1,h:.42,y:.62,n:3.4,keel:.45},{z:-1,w:1.08,h:.46,y:.62,n:3.2,keel:.55},{z:.6,w:1,h:.46,y:.68,n:2.8,keel:.7},{z:1.7,w:.66,h:.38,y:.8,n:2.3,keel:.85},{z:2.5,w:.26,h:.2,y:.94,keel:.9},{z:2.95,w:.04,h:.04,y:1.02}],32)),n.add(`shell`,tS([[-.98,-2.45],[.98,-2.45],[1.03,-.6],[.92,.6],[.55,1.75],[.12,2.6],[-.12,2.6],[-.55,1.75],[-.92,.6],[-1.03,-.6]],.07,.03),[0,1.03,0]),n.pair(`metal`,w9([[1.07,1.05,-2.3],[1.1,1.05,-.6],[.98,1.08,.7],[.6,1.1,1.8],[.06,1.13,2.75]],.03,30)),n.add(`shell`,nS([{z:-1.5,w:.62,h:.2,y:1.15,n:3},{z:-.6,w:.66,h:.34,y:1.18,n:2.8},{z:.5,w:.56,h:.22,y:1.14,n:2.5},{z:1.5,w:.25,h:.05,y:1.1}])),n.add(`glass`,nS([{z:-.95,w:.36,h:.14,y:1.44},{z:-.35,w:.48,h:.32,y:1.4},{z:.25,w:.44,h:.24,y:1.3},{z:.85,w:.22,h:.06,y:1.2}])),n.add(`dark`,$([0,1.72,-.4],[0,1.26,.8],.022)),n.pair(`dark`,Z(.24,.12,.5,.05),[.42,1.34,-1.2]);for(let[e,t]of[[1.1,1.15],[-1.7,1.25]])n.pair(`metal`,Z(.05,.75,.24,.02),[.62,.12,e],[.15,0,.12]),n.add(`metal`,Z(t*2,.05,.34,.02),[0,-.24,e]),n.pair(`glow`,Z(.03,.06,.36,.01),[t,-.24,e]);n.add(`dark`,Z(1.5,.2,.3,.05),[0,.9,-2.6]),n.pair(`shell`,nS([{z:-.34,w:.2,h:.26,y:0,n:3},{z:0,w:.25,h:.34,y:.03,n:3},{z:.34,w:.19,h:.24,y:-.02,n:3}],18),[.44,1.3,-2.85]),n.pair(`paint`,Z(.52,.05,.5,.02),[.44,1.22,-2.85]),n.pair(`dark`,Z(.14,.95,.24,.05),[.44,.58,-2.85]),n.pair(`metal`,nS([{z:-.24,w:.09,h:.09,y:0},{z:.1,w:.1,h:.1,y:0},{z:.32,w:.02,h:.02,y:0}],14),[.44,.12,-2.85]);for(let n of[-.44,.44]){let r=bT(e,.24,4,.13);r.position.set(n,.12,-3.12),t.body.add(r),t.spinners.push({obj:r,axis:`z`,rate:14,gain:40}),t.jets.push({p:[n,.3,-3.2],r:.18})}return n.pair(`dark`,w9([[.72,1.1,-1.75],[.7,1.9,-1.95],[0,2.02,-2]],.045)),n.add(`head`,Z(.8,.06,.05,.02),[0,2.08,-1.95]),n.pair(`head`,Z(.16,.06,.05,.02),[.3,.98,2.3],[0,.7,0]),n.pair(`tail`,Z(.2,.06,.03,.01),[.82,.98,-2.52]),n.pair(`glow`,Z(.02,.04,2.8,.01),[1.08,.86,-.9]),t.body.add(n.build(e)),t},function(e){let t=vT({lean:.62,float:[.35,.09]}),n=new b9;n.add(`shell`,nS([{z:3.1,w:.03,h:.03,y:.82},{z:2.3,w:.2,h:.17,y:.86,n:2.2},{z:1.2,w:.38,h:.3,y:.94,n:2.5},{z:.1,w:.55,h:.36,y:.98,n:3},{z:-1.4,w:.62,h:.34,y:.98,n:3.4},{z:-2.4,w:.5,h:.26,y:.98,n:3.4}],30)),n.add(`glass`,nS([{z:.1,w:.12,h:.06,y:1.3},{z:.6,w:.25,h:.25,y:1.24},{z:1.15,w:.24,h:.24,y:1.14},{z:1.75,w:.1,h:.06,y:1.04}])),n.add(`dark`,new Cy(.26,.018,6,20,gT),[0,1.24,.72]),n.add(`paint`,nS([{z:-2.2,w:.1,h:.05,y:1.32},{z:-.8,w:.2,h:.13,y:1.32},{z:.2,w:.14,h:.1,y:1.32}],16)),n.pair(`paint`,eS([[-1.2,.72],[-1.2,1.2],[.55,1.2],[.85,.72]],.36,.05),[.66,0,0]),n.pair(`dark`,Z(.26,.36,.08,.02),[.67,.96,.68],[-.5,0,0]),n.pair(`paint`,tS([[.5,.7],[2.35,-1.05],[2.4,-1.55],[.5,-1.75]],.09,.04),[0,.94,0],[0,0,-.05]),n.pair(`shell`,tS([[.6,-1.62],[2.3,-1.45],[2.3,-1.68],[.6,-1.95]],.06,.02),[0,.93,0],[.06,0,-.05]),n.pair(`shell`,tS([[.45,-1.95],[1.35,-2.5],[1.35,-2.85],[.45,-2.65]],.06,.02),[0,.9,0]),n.pair(`paint`,eS([[-1.55,0],[-2.35,1.05],[-2.75,1.05],[-2.6,0]],.07,.03),[.46,1.14,0],[0,0,-.38]),n.pair(`glow`,Z(.03,.05,.5,.01),[2.38,.88,-1.3]),n.pair(`glow`,Z(.02,.02,1.5,.005),[.42,1.18,-.3]),n.pair(`dark`,Q(.05,.05,1.5,10),[1.55,.78,-.85],[_T,0,0]),n.pair(`metal`,new n0(.05,.22,10),[1.55,.78,0],[_T,0,0]),n.pair(`dark`,Z(.04,.14,.5,.01),[1.55,.86,-.9]);for(let e of[-.27,.27]){n.add(`metal`,Q(.27,.2,.5,20,!0),[e,.98,-2.6],[_T,0,0]);for(let t=0;t<12;t++){let r=t*gT/6;n.add(`dark`,Z(.1,.02,.34,.005),[e+Math.cos(r)*.225,.98+Math.sin(r)*.225,-2.68],[0,0,r+_T])}n.add(`glow`,new e0(.18,20),[e,.98,-2.5],[0,gT,0]),t.jets.push({p:[e,.98,-2.8],r:.24})}for(let e of[1.5,-.6])n.pair(`dark`,Q(.24,.28,.16,18),[e>0?.3:.55,.62,e]),n.pair(`glow`,C9(.23,.02,20),[e>0?.3:.55,.53,e],[_T,0,0]);return n.add(`head`,Z(.1,.05,.05,.02),[0,.7,2.2]),n.pair(`tail`,S9(.04,8),[.46,2.2,-2.75]),n.add(`metal`,$([0,.82,3],[0,.82,3.6],.012)),t.body.add(n.build(e)),t},function(e){let t=vT({lean:.4,float:[.45,.1]}),n=new b9;n.add(`paint`,nS([{z:-1.3,w:.2,h:.22,y:1.25},{z:-.7,w:.58,h:.52,y:1.12,n:2.4},{z:.2,w:.72,h:.64,y:1.02,n:2.5},{z:1,w:.62,h:.5,y:.9,n:2.3},{z:1.6,w:.28,h:.24,y:.78}],30)),n.add(`glass`,nS([{z:.05,w:.62,h:.46,y:1.26,n:2.4},{z:.7,w:.66,h:.5,y:1.14,n:2.3},{z:1.25,w:.5,h:.4,y:1,n:2.2},{z:1.66,w:.2,h:.16,y:.88}],28)),n.add(`dark`,$([0,1.74,.3],[0,.98,1.72],.025)),n.pair(`dark`,w9([[.63,1.3,.1],[.66,1.2,.7],[.4,.98,1.4]],.02)),n.add(`shell`,nS([{z:-3.3,w:.09,h:.1,y:1.5},{z:-2,w:.14,h:.15,y:1.42},{z:-.9,w:.26,h:.26,y:1.32}],18)),n.add(`shell`,nS([{z:-1.2,w:.2,h:.12,y:1.66,n:3},{z:-.4,w:.34,h:.2,y:1.7,n:3},{z:.35,w:.2,h:.1,y:1.68,n:3}],20)),n.pair(`dark`,Z(.05,.14,.4,.02),[.33,1.7,-.2]),n.pair(`metal`,Q(.09,.11,.3,14),[.22,1.68,-1.25],[_T,0,0]),t.jets.push({p:[.22,1.68,-1.4],r:.12},{p:[-.22,1.68,-1.4],r:.12}),n.add(`paint`,eS([[-3,1.4],[-3.45,2.15],[-3.75,2.15],[-3.4,1],[-3.15,1]],.07,.03)),n.add(`paint`,Z(1.3,.05,.3,.02),[0,1.48,-2.7]),n.pair(`shell`,Z(.04,.36,.34,.02),[.65,1.5,-2.72]),n.pair(`metal`,w9([[.78,.02,-1],[.78,-.02,.9],[.78,.06,1.3],[.78,.24,1.5]],.04));for(let e of[-.5,.65])n.pair(`dark`,w9([[.3,.55,e],[.62,.35,e],[.78,.02,e]],.035));n.add(`shell`,Z(2.5,.07,.42,.03),[0,.86,-.25]),n.pair(`dark`,Q(.17,.17,.95,18),[1.12,.7,-.15],[_T,0,0]);for(let e=0;e<6;e++)n.pair(`metal`,Q(.04,.04,.03,8),[1.12+Math.cos(e*gT/3)*.1,.7+Math.sin(e*gT/3)*.1,.34],[_T,0,0]);n.add(`dark`,S9(.17),[0,.6,1.4]),n.add(`head`,S9(.08,10),[0,.58,1.55]),n.add(`tail`,Z(.05,.08,.04,.01),[0,2.1,-3.76]),n.pair(`glow`,Z(.02,.05,1.1,.01),[.7,.72,-.1]),n.add(`glow`,Z(.1,.03,1.6,.01),[0,1.6,-2.2]),n.add(`metal`,Q(.06,.09,.42,14),[0,2.02,-.2]);let r=new b9;r.add(`dark`,Q(.18,.2,.13,18));for(let e=0;e<4;e++){let t=e*_T;r.add(`metal`,Z(.5,.06,.1,.02),[Math.cos(t)*.35,0,-Math.sin(t)*.35],[0,t,0]),r.add(`dark`,Z(2.2,.03,.2,.01),[Math.cos(t)*1.6,.02,-Math.sin(t)*1.6],[.06,t,0]),r.add(`glow`,Z(.1,.035,.2,.01),[Math.cos(t)*2.66,.02,-Math.sin(t)*2.66],[0,t,0])}let i=r.build(e);i.position.set(0,2.26,-.2);let a=new K;return a.add(bT(e,.42,4,.08)),a.rotation.y=_T,a.position.set(.14,1.72,-3.4),t.body.add(n.build(e),i,a),t.spinners.push({obj:i,axis:`y`,rate:24,gain:14},{obj:a.children[0],axis:`z`,rate:40,gain:10}),t},function(e){let t=vT({lean:-.13}),n=new b9,r=.05;for(let n of[-1,1])yT(t,e,[n*1.12,.56,1.62],.56,.36,!0,{tread:`knob`,spokes:8}),yT(t,e,[n*1.14,.7,-1.35],.7,.56,!1,{tread:`knob`,spokes:8});n.pair(`metal`,w9([[.36,.55,2.05],[.62,.6,1],[.72,.62,0],[.62,.62,-1.5]],r)),n.pair(`metal`,w9([[.3,.85,1.9],[.6,1.08,.75],[.62,1.98,.05],[.62,2.02,-.55],[.5,1.25,-1.75]],r,34)),n.pair(`metal`,$([.62,2,-.5],[.72,.62,-.45],r));for(let[e,t,i]of[[2,0,.62],[2.02,-.5,.62],[1.08,.75,.6],[1.3,-1.7,.5]])n.add(`metal`,$([-i,e,t],[i,e,t],r));n.pair(`metal`,$([.72,.64,0],[.6,1.1,.72],.035)),n.add(`metal`,$([-.62,2,-.5],[.62,.75,-.5],.035)),n.add(`metal`,$([.62,2,-.5],[-.62,.75,-.5],.035)),n.add(`dark`,Z(1.3,.07,2.7,.03),[0,.52,.3]),n.add(`paint`,nS([{z:.75,w:.62,h:.26,y:.86,n:3},{z:1.4,w:.48,h:.2,y:.8,n:3},{z:2.1,w:.3,h:.1,y:.7,n:2.6}],22)),n.pair(`paint`,eS([[-.45,.6],[-.35,1.08],[.75,1.04],[1,.6]],.05,.02),[.75,0,0]),n.add(`paint`,tS([[-.6,.12],[.6,.12],[.62,-.62],[-.62,-.62]],.05,.02),[0,2.03,0]),n.add(`paint`,Z(1.7,.05,.42,.02),[0,1.78,-1.95],[.16,0,0]),n.pair(`dark`,$([.45,1.3,-1.65],[.5,1.76,-1.9],.03)),n.pair(`dark`,Z(.04,.26,.5,.01),[.86,1.78,-1.95]),n.add(`dark`,Z(.72,.42,.72,.08),[0,.86,-1.25]),n.pair(`metal`,Z(.26,.24,.62,.04),[.46,.84,-1.25]);for(let e of[-1.45,-1.25,-1.05])n.pair(`metal`,Q(.085,.05,.26,12,!0),[.16,1.2,e]),n.pair(`metal`,w9([[.58,.8,e],[.68,.62,e-.1],[.4,.6,-1.8]],.03));n.pair(`dark`,Q(.1,.13,.55,14),[.32,.78,-2],[_T-.25,0,0]),t.jets.push({p:[.32,.86,-2.3],r:.15},{p:[-.32,.86,-2.3],r:.15});for(let[e,t,r]of[[1.62,.36,.56],[-1.35,.5,.7]]){for(let i of[-.24,.24])n.pair(`dark`,$([t,.58,e+i],[.96,r-.1,e],.032)),n.pair(`dark`,$([t,.82,e+i],[.96,r+.12,e],.028));n.pair(`metal`,$([t+.05,1.3,e+.05],[.86,r,e],.035)),n.pair(`paint`,w9(Array.from({length:12},(n,i)=>{let a=.12+i/11*.6,o=i*1.7;return[t+.05+(.81-t)*a+Math.cos(o)*.08,1.3+(r-1.3)*a,e+.05-.05*a+Math.sin(o)*.08]}),.018,80))}n.pair(`dark`,Z(.42,.14,.5,.06),[.3,.68,-.05]),n.pair(`dark`,Z(.42,.75,.14,.06),[.3,1.02,-.32],[-.18,0,0]),n.add(`dark`,C9(.17,.02,20),[-.3,1.12,.52],[-.5,0,0]),n.add(`suit`,nS([{z:-.28,w:.2,h:.14,y:0},{z:.2,w:.25,h:.17,y:0},{z:.34,w:.17,h:.12,y:0}],14),[-.3,1.08,-.16],[-_T-.15,0,0]),n.add(`paint`,S9(.18,16),[-.3,1.56,-.18]),n.add(`glass`,new xy(.188,14,8,gT*.15,gT*.7,gT*.32,gT*.3),[-.3,1.56,-.18]),n.add(`suit`,$([-.1,1.3,-.1],[-.2,1.14,.48],.055)),n.add(`suit`,$([-.52,1.3,-.1],[-.42,1.14,.48],.055)),n.add(`dark`,Z(1.1,.08,.1,.03),[0,2.14,.08]);for(let e=0;e<5;e++)n.add(`head`,Q(.085,.085,.05,14),[-.44+e*.22,2.15,.15],[_T,0,0]);return n.pair(`head`,Q(.1,.1,.05,16),[.36,.86,1.98],[_T,0,0]),n.pair(`tail`,Z(.2,.06,.04,.02),[.55,1.3,-1.78]),n.add(`metal`,w9([[-.45,.5,2.1],[-.4,.62,2.35],[.4,.62,2.35],[.45,.5,2.1]],.045)),n.pair(`glow`,Z(.02,.04,1.2,.01),[.79,.68,.2]),n.add(`metal`,$([-.6,1.3,-1.7],[-.72,3,-1.95],.012)),n.add(`glow`,Z(.02,.2,.3,.005),[-.72,2.88,-2.08]),t.body.add(n.build(e)),t},function(e){let t=vT({lean:-.02}),n=1.35,r=[];for(let i=0;i<7;i++){let a=new b9,o=(.9-i*.075)*n,s=.72*n;a.add(`shell`,Q(o,o*.94,s,24),[0,0,0],[_T,0,0]),a.add(`paint`,C9(o*.99,.075*n,30),[0,0,s/2-.04]),a.add(`dark`,C9(o*.97,.05*n,30),[0,0,-.486+.03]),a.add(`dark`,Z(o*.85,.12*n,s*.78,.04),[0,o*.93,0]),a.pair(`metal`,Q(0,.07*n,.34*n,8),[o*.32,o*1.08,0],[0,0,-.35]);let c=a.build(e),l=o*.84;c.position.set(0,l,(1.5-i*.74)*n),t.body.add(c),r.push({g:c,y:l})}let i=new b9;i.add(`shell`,Q(.4*n,.06*n,.9*n,18),[0,0,0],[-_T,0,0]),i.add(`paint`,C9(.38*n,.05*n,20),[0,0,.32*n]);let a=i.build(e);a.position.set(0,.42*n,-3.5799999999999996*n),t.body.add(a);let o=new b9;o.add(`shell`,Q(.98,.92,.9,28),[0,0,0],[_T,0,0]),o.add(`paint`,C9(.99,.09,32),[0,0,-.32]),o.add(`dark`,C9(.8,.13,32),[0,0,.46]),o.add(`dark`,Q(.74,.5,.5,26,!0),[0,0,.3],[-_T,0,0]),o.add(`glow`,new e0(.42,24),[0,0,.08]);for(let e=0;e<6;e++){let t=e/6*gT*2+.26;o.add(`dark`,Z(.34,.1,.7,.03),[Math.sin(t)*.95,Math.cos(t)*.95,-.05],[0,0,-t])}let s=o.build(e);s.scale.setScalar(n),s.position.set(0,.86*n,2.3*n);let c=new b9;for(let e=0;e<16;e++){let t=e/16*gT*2;c.add(`metal`,Q(0,.07,.3,6),[Math.sin(t)*.62,Math.cos(t)*.62,0],[0,0,gT-t])}let l=c.build(e);l.position.set(0,0,.42),s.add(l),t.spinners.push({obj:l,axis:`z`,rate:.6,gain:2.4}),t.body.add(s);let u=r[0],d=new b9,f=new b9;d.add(`dark`,Z(.9,.1,.9,.04),[0,1.235,-.05]),d.pair(`metal`,Z(.06,.18,.9,.02),[.47,1.3150000000000002,-.05]),u.g.add(d.build(e)),f.pair(`suit`,$([.2,1.2950000000000002,.02],[.15,1.715,-.02],.085)),f.pair(`suit`,$([.15,1.715,-.02],[.12,2.165,-.1],.095)),f.pair(`dark`,Z(.16,.12,.32,.04),[.2,1.335,.06]),f.add(`suit`,Z(.4,.56,.26,.08),[0,2.465,-.14],[-.18,0,0]),f.add(`paint`,Z(.42,.3,.12,.05),[0,2.545,-.02],[-.18,0,0]),f.pair(`paint`,S9(.11),[.26,2.715,-.12]),f.add(`paint`,S9(.17,16),[0,2.995,-.12],[0,0,0],[.95,1.05,1.1]),f.add(`glass`,new xy(.175,14,8,gT*.15,gT*.7,gT*.32,gT*.3),[0,2.995,-.12],[0,0,0],[.95,1.05,1.12]);let p=1.2950000000000002,m=new K,h=f.build(e);m.position.set(0,p,0),h.position.set(0,-1.2950000000000002,0),m.add(h),u.g.add(m);let g=e=>[e*.98*n,1.21*n,2.05*n],_=new b9;for(let e of[-1,1])_.add(`metal`,C9(.09,.025,14),g(e),[0,_T,0]);t.body.add(_.build(e));let v=new t0(1,1,1,6),y=new G(0,1,0),b=new G,x=new tf,S=(e,t,n,r)=>{b.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]);let i=b.length()||.001;e.position.set((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2),e.quaternion.copy(x.setFromUnitVectors(y,b.divideScalar(i))),e.scale.set(r,i,r)},C=e=>{let n=new Y(v,e);return n.castShadow=!0,t.body.add(n),n},w=[-1,1].map(n=>({sd:n,upper:C(e.suit),fore:C(e.suit),hand:(()=>{let n=new Y(new xy(.075,10,8),e.dark);return t.body.add(n),n})(),rein:C(e.dark)})),T=0;return t.steer=e=>{T+=(e-T)*.25;let t=u.g.position,n=T*.32,r=Math.cos(n),i=Math.sin(n);m.rotation.z=n;let a=(e,a,o,s=1)=>{let c=a-p,l=n*s,u=s===1?r:Math.cos(l),d=s===1?i:Math.sin(l);return[t.x+e*u-c*d,t.y+p+e*d+c*u,t.z+o]};for(let e of w){let t=Math.max(0,-e.sd*T),n=Math.max(0,e.sd*T),r=a(e.sd*.26,2.715,-.12),i=a(e.sd*(.34+t*.08),2.335-t*.12,.42-t*.42+n*.18,.7),o=a(e.sd*(.42+t*.1),(5.05-t*.12)/2-.12,0,.85),s=[o[0],o[1],(r[2]+i[2])/2-.05-t*.1];S(e.upper,r,s,.075),S(e.fore,s,i,.065),e.hand.position.set(...i),S(e.rein,i,g(e.sd),.014+t*.006)}},t.steer(0),t.tracks=e=>{r.forEach(({g:t,y:n},r)=>{let i=(r+1)/7,a=e*.32-r*.85;t.position.x=Math.sin(a)*.26*i,t.rotation.y=Math.cos(a)*.16*i,t.position.y=n+Math.sin(a*2)*.04*i});let t=e*.32-5.95;a.position.x=Math.sin(t)*.3,a.rotation.y=Math.cos(t)*.2},t.tracks(0),t},function(e){let t=vT({lean:.35,float:[1,.12]}),n=new b9,r=2.7,i=-2.5,a=2.1,o=.5,s=.36;for(let n of[-1,1]){let c=new b9;c.add(`paint`,tS([[0,r],[n*a,o],[0,i]],.05,.01)),c.add(`shell`,tS([[n*.2,1.4],[n*1.75,.55],[n*1.6,.15000000000000002],[n*.2,-.4]],.06,.01),[0,.005,0]),c.add(`metal`,$([0,.02,r],[n*a,.02,o],.03)),c.add(`metal`,$([n*a,.02,o],[0,.02,i],.03));let l=c.build(e);l.position.y=s,l.rotation.z=n*.1,t.body.add(l)}n.add(`metal`,$([0,.29,2.8000000000000003],[0,.29,-2.6],.045)),n.add(`metal`,$([-2.15,.07999999999999996,o],[2.15,.07999999999999996,o],.04));for(let e of[[0,.29,2.8200000000000003],[-2.16,.07999999999999996,o],[2.16,.07999999999999996,o],[0,.29,-2.62]])n.add(`glow`,S9(.07),e);for(let e of[.95,-.15])n.add(`dark`,Z(.55,.03,.34,.01),[0,.42,e]);n.add(`glow`,Q(.55,.7,.05,24,!0),[0,-.35,.3]),n.add(`dark`,Q(.35,.45,.25,18),[0,-.2,.3]),t.body.add(n.build(e));let c=new b9,l=.39999999999999997;for(let e of[.95,-.15]){let t=[.2,.9199999999999999,e+(e>l?-.08:.08)],n=[.02,1.36,l+(e>l?.14:-.14)];c.add(`dark`,Z(.32,.12,.14,.04),[.04,.5,e]),c.add(`suit`,$([0,.54,e],t,.085)),c.add(`suit`,$(t,n,.095)),c.add(`metal`,S9(.08),t)}c.add(`suit`,Z(.26,.55,.42,.08),[.06,1.66,l],[0,0,-.12]),c.add(`paint`,Z(.1,.32,.44,.05),[.17,1.72,l],[0,0,-.12]);for(let e of[-1,1]){let t=[.08,1.88,l+e*.25],n=[.12,1.74,l+e*.55],r=[.16,1.6199999999999999,l+e*.85];c.add(`paint`,S9(.11),t),c.add(`suit`,$(t,n,.075)),c.add(`suit`,$(n,r,.065)),c.add(`dark`,S9(.08),r)}let u=[.1,2.16,l];c.add(`paint`,S9(.17,16),u,[0,0,0],[.95,1.05,1.1]),c.add(`glass`,new xy(.175,14,8,gT*.15,gT*.7,gT*.32,gT*.3),u,[0,0,0],[.95,1.05,1.12]);let d=c.build(e),f=new K;f.position.set(0,.44,l),d.position.set(0,-.44,-.39999999999999997),f.add(d),t.body.add(f);let p=0;t.steer=e=>{p+=(e-p)*.2,f.rotation.z=p*.28,f.rotation.x=-Math.abs(p)*.05};let m=[];for(let n=0;n<6;n++){let r=new b9;r.add(`glow`,Z(.34,.02,.12,.01),[0,0,0],[0,.6,0]),r.add(`glow`,Z(.34,.02,.12,.01),[0,0,0],[0,-.6,0]),r.add(`dark`,$([0,0,.27],[0,0,-.27],.006,3));let i=r.build(e);i.position.set(0,s,-2.95-n*.55),t.body.add(i),m.push(i)}return t.tracks=e=>{m.forEach((t,n)=>{let r=e*.9-n*.9,i=(n+1)/m.length;t.position.x=Math.sin(r)*.35*i,t.position.y=s+Math.sin(r*1.3)*.18*i-n*.04,t.rotation.z=Math.sin(r)*.5})},t.tracks(0),t.stretch=e=>{for(let t of m)t.visible=!e},t},function(e){let t=vT({lean:.3,float:[1,.14]}),n=new b9,r=.55,i=new hy([[.02,.42],[.7,.4],[1.3,.3],[1.75,.16],[2,.02]].map(([e,t])=>new W(e,t)),48),a=new hy([[2,0],[1.7,-.14],[1.1,-.26],[.5,-.3],[.02,-.3]].map(([e,t])=>new W(e,t)),48);n.add(`paint`,i,[0,r,0]),n.add(`metal`,a,[0,r,0]),n.add(`dark`,C9(2,.06,64),[0,.56,0],[_T,0,0]);for(let e=0;e<8;e++){let t=e/8*gT*2;n.add(`shell`,Z(.05,.03,.9,.01),[Math.sin(t)*1.35,.8200000000000001,Math.cos(t)*1.35],[.2*Math.cos(t),t,0])}n.add(`shell`,Q(.78,.82,.12,36),[0,.99,0]),n.add(`glass`,new xy(.74,28,14,0,gT*2,0,_T),[0,1.03,0]),n.add(`dark`,Z(.5,.36,.34,.08),[0,1.17,-.15]),n.add(`suit`,Z(.36,.34,.26,.1),[0,1.25,.02]),n.add(`shell`,S9(.2,16),[0,1.57,.04],[0,0,0],[1,1.15,1]),n.pair(`dark`,S9(.06,10),[.08,1.6,.21],[0,0,0],[1,.7,.5]),n.add(`dark`,Q(.55,.7,.22,28),[0,.17000000000000004,0]),n.add(`glow`,Q(.62,.62,.05,32,!0),[0,.050000000000000044,0]),n.add(`glow`,S9(.18),[0,.09000000000000002,0],[0,0,0],[1,.4,1]),t.body.add(n.build(e));let o=new b9;for(let e=0;e<12;e++){let t=e/12*gT*2;o.add(e%3?`glow`:`tail`,S9(.075,10),[Math.sin(t)*1.92,0,Math.cos(t)*1.92])}let s=o.build(e);return s.position.y=.5800000000000001,t.body.add(s),t.spinners.push({obj:s,axis:`y`,rate:1.6,gain:2.5}),t}],ST=e=>new o2({uniforms:{uC:{value:e},uT:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec3 vN, vV; varying float vY;
    void main() { vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); vY = position.y; gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC; uniform float uT; varying vec3 vN, vV; varying float vY;
    void main() {
      float rim = pow(1.0 - abs(dot(vN, vV)), 2.0), scan = .75 + .25 * sin(vY * 9.0 - uT * 6.0);
      gl_FragColor = vec4(uC * (.05 + rim * .55) * scan, 1.0);
    }`}),CT=e=>new o2({uniforms:{uC:{value:e},uT:{value:0},uLeft:{value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uC; uniform float uT, uLeft; varying vec2 vUv;
    void main() {
      vec2 d = vUv - .5; float r = length(d) * 2.0, a = atan(d.x, d.y) / 6.2832 + .5;
      // A thin edge at the kill radius that empties round the clock as the time under runs out, a faint fill, and ripples heading in.
      float edge = smoothstep(.9, .97, r) * smoothstep(1.0, .97, r) * (a < uLeft ? 1.0 : .25);
      float ripple = smoothstep(.85, 1.0, fract(r * 3.0 + uT * 1.2)) * step(r, .96) * .25;
      gl_FragColor = vec4(uC * (edge * .9 + ripple + step(r, .97) * .04), 1.0);
    }`}),wT=class{root=new K;ghosts=new Map;ringGeo=new _y(2,2).rotateX(-Math.PI/2);update(e,t,n,r,i){e.skiffs.forEach((e,a)=>{let o=n.indexOf(a),s=e.alive&&e.under>0&&o>=0&&!!t[a],c=this.ghosts.get(a);if(!s){c&&(c.rig.root.visible=c.ring.visible=!1);return}(c||=this.make(a,e.hull,e.color)).view!==o&&this.layer(c,o);let l=t[a],u=r(l.x,l.z);c.rig.root.visible=c.ring.visible=!0,c.rig.root.position.set(l.x,u-.9,l.z),c.rig.root.rotation.set(.06,l.h,0,`YXZ`),c.rig.tracks?.(i*Math.max(8,e.speed)),c.rig.steer?.(e.steer),c.mat.uniforms.uT.value=i;let d=F.radius+P[e.hull].radius;c.ring.position.set(l.x,u+.06,l.z),c.ring.scale.setScalar(d),c.ring.material.uniforms.uT.value=i,c.ring.material.uniforms.uLeft.value=e.under/F.under})}make(e,t,n){let r=new q(n).lerp(new q(0xffffff),.25),i=ST(r),a=new Proxy({},{get:()=>i}),o=xT[t](a);o.root.traverse(e=>{e.castShadow=e.receiveShadow=!1,e.frustumCulled=!1,e.renderOrder=30});let s=new Y(this.ringGeo,CT(r));s.renderOrder=2,s.frustumCulled=!1;let c={rig:o,mat:i,ring:s,view:-1};return this.root.add(o.root,s),this.ghosts.set(e,c),c}layer(e,t){e.view=t,e.rig.root.traverse(e=>e.layers.set(10+t)),e.ring.layers.set(10+t)}clear(){for(let e of this.ghosts.values())e.rig.root.traverse(e=>{e instanceof Y&&e.geometry.dispose()}),e.mat.dispose(),e.ring.material.dispose(),e.rig.root.removeFromParent(),e.ring.removeFromParent();this.ghosts.clear()}},TT=`vec3 hsv(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }`,ET=e=>new o2({uniforms:{uC:{value:e},uT:{value:0},uOn:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:0,vertexShader:`varying vec2 vUv; varying vec3 vN, vV;
    void main() { vUv = uv; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC; uniform float uT, uOn; varying vec2 vUv; varying vec3 vN, vV; ${TT}
    void main() {
      float face = abs(dot(vN, vV)), rim = pow(1.0 - face, 2.0), core = pow(face, 6.0);
      float stream = .6 + .4 * sin(vUv.y * 40.0 + uT * 30.0) * sin(vUv.x * 31.4 + uT * 3.0);
      float foot = mix(1.6, .7, vUv.y);
      // Two full rainbows down its length, sliding from the kite to the floor and round again.
      vec3 band = hsv(fract(vUv.y * 2.0 + uT * .9));
      vec3 col = (band * (rim * 1.1 + core * .55 + .3) + core * .08) * stream * foot;
      gl_FragColor = vec4(col * uOn * .5, 1.0);
    }`}),eE=e=>new o2({uniforms:{uC:{value:e},uT:{value:0},uOn:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uC; uniform float uT, uOn; varying vec2 vUv; ${TT}
    void main() {
      float r = length(vUv - .5) * 2.0;
      // The colour reaching the floor now: whatever band is at the foot of the column.
      vec3 uC = hsv(fract(uT * .9));
      float edge = smoothstep(.86, .95, r) * smoothstep(1.0, .95, r), fill = smoothstep(1.0, .2, r) * (.55 + .2 * sin(uT * 40.0 + r * 20.0));
      gl_FragColor = vec4(uC * (edge * 1.2 + fill * .35) * uOn, 1.0);
    }`}),tE=class{root=new K;rays=new Map;tube=new t0(.1,1,1,48,1,!0).translate(0,.5,0);disc=new _y(2,2).rotateX(-Math.PI/2);update(e,t,n,r,i,a){e.skiffs.forEach((e,o)=>{let s=e.alive&&e.ray>0?1:0,c=this.rays.get(o);if(!c&&!s)return;c||=this.make(o,e.color),c.on=s?Math.min(1,c.on+r*8):Math.max(0,c.on-r*4);let l=c.on>0&&!!t[o];if(c.column.visible=c.spot.visible=l,!l)return;let u=t[o],d=n(u.x,u.z),f=P[e.hull].radius*F.raySize,p=Math.max(.5,u.y+.2-d);c.column.position.set(u.x,d,u.z),c.column.scale.set(f*(.4+.6*c.on),p,f*(.4+.6*c.on)),c.spot.position.set(u.x,d+.07,u.z),c.spot.scale.setScalar(f);for(let e of[c.column.material,c.spot.material])e.uniforms.uT.value=a,e.uniforms.uOn.value=c.on;if(s&&r>0&&Math.random()<.5){let t=Math.random()*Math.PI*2,n=Math.random()*f;i.burst(u.x+Math.sin(t)*n,d+.3,u.z+Math.cos(t)*n,e.color,2,7,.9,.35)}})}make(e,t){let n=new q(t).lerp(new q(0xffffff),.2),r=new Y(this.tube,ET(n)),i=new Y(this.disc,eE(n));r.frustumCulled=i.frustumCulled=!1,r.renderOrder=5,i.renderOrder=2,this.root.add(r,i);let a={column:r,spot:i,on:0};return this.rays.set(e,a),a}clear(){for(let e of this.rays.values())e.column.material.dispose(),e.spot.material.dispose(),e.column.removeFromParent(),e.spot.removeFromParent();this.rays.clear()}},nE=new n0(1,1,14,4,!0).rotateX(-Math.PI/2).translate(0,0,-.5),rE=e=>new o2({uniforms:{uC:{value:e},uT:{value:0},uP:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float vL; varying vec3 vN, vV; void main() { vL = -position.z; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC; uniform float uT, uP; varying float vL; varying vec3 vN, vV;
    void main() {
      float core = pow(abs(dot(vN, vV)), 1.6), dia = .7 + .3 * sin(vL * 26.0 - uT * 50.0);
      vec3 c = mix(vec3(1.6, 1.7, 2.0), uC * 2.0, smoothstep(0.0, .45, vL));
      gl_FragColor = vec4(c * core * dia * pow(clamp(1.0 - vL, 0.0, 1.0), 1.4) * uP, 1.0);
    }`}),iE=class{hull;rig;mats;flames;color;travel=0;roll=0;pitch=0;power=0;squat=0;squatV=0;lastSpeed=0;recoil=0;flash=0;constructor(e,t){this.hull=e,this.color=new q(t),this.mats=oS(t),this.rig=xT[e](this.mats),this.flames=this.rig.jets.map(e=>{let t=new Y(nE,rE(this.color));return t.position.set(...e.p),this.rig.body.add(t),t})}get root(){return this.rig.root}kick(){this.recoil=1}land(){this.squatV-=5}update(e,t,n){let r=this.rig,i=t.boosting||t.padT>0||t.nitro>0,a=t.y>.05,o=Math.min(e,.05),s=e=>1-Math.exp(-o*e);this.travel+=t.speed*o;for(let e of r.wheels)e.spin.rotation.x+=t.speed/e.r*o,e.steer&&(e.steer.rotation.y=-t.steer*.42);r.tracks?.(this.travel),r.stretch?.(t.whipAt>=0);let c=t.vacuum>0?6:1;for(let e of r.spinners)e.obj.rotation[e.axis]+=(e.rate+e.gain*Math.min(1.5,t.speed/P[this.hull].speed))*c*o;for(let e of r.rudders)e.rotation.y=t.steer*.5;r.steer?.(t.steer),r.turret&&(r.turret.rotation.y=t.aim);let l=o>0?(t.speed-this.lastSpeed)/o:0;this.lastSpeed=t.speed,this.squatV+=(-this.squat*160-this.squatV*13)*o,this.squat+=this.squatV*o,this.roll+=(t.steer*r.lean*Math.min(1,t.speed/20)-this.roll)*s(9),this.pitch+=(ef.clamp(-l*.0016,-.08,.1)-t.vy*(r.lean>.3?.022:.012)-this.pitch)*s(9),this.recoil=Math.max(0,this.recoil-o*6);let u=a||r.float[0]>0?0:Math.sin(this.travel*1.9)*.012+Math.sin(this.travel*4.7)*.007;r.body.rotation.set(this.pitch-this.recoil*.05,0,this.roll),r.body.position.set(0,r.float[0]+Math.sin(n*2.6)*r.float[1]+this.squat+u,-this.recoil*.18),r.lean>.5&&r.wheels.length===2&&(r.root.rotation.z=this.roll,r.body.rotation.z=0),this.power+=((i?1:.22)-this.power)*s(10),this.flames.forEach((e,t)=>{let i=r.jets[t],a=.9+Math.sin(n*70+t*2)*.1;e.scale.set(i.r*(.7+this.power*.5),i.r*(.7+this.power*.5),(.35+this.power*3)*a*(.6+i.r*2.2)),e.material.uniforms.uT.value=n,e.material.uniforms.uP.value=this.power}),this.flash=Math.max(0,this.flash-o*7);let d=this.mats.paint,f=this.mats.shell,p=t.invuln>0?.35+.35*Math.sin(n*18):0;d.emissiveIntensity=.05+this.flash*1.4+p,f.emissive.setScalar(this.flash*.7)}dispose(){this.root.traverse(e=>{e instanceof b_&&e.dispose(),e instanceof Y&&e.geometry!==nE&&e.geometry.dispose()}),this.flames.forEach(e=>e.material.dispose()),Object.values(this.mats).forEach(e=>e.dispose()),this.root.removeFromParent()}},aE=[65520,0xff2bd6,0xffffff],oE=class{root=new K;pairs=new Map;off=new W;update(e,t,n,r,i,a,o){e.skiffs.forEach((s,c)=>{let l=s.alive&&s.clones>0&&!!t[c]&&!!n[c],u=this.pairs.get(c);if(!l){u?.seen&&this.hide(u);return}u||=this.make(c,s.hull,s.color),u.seen=!0;let d=t[c],f=n[c],p=(e,t)=>r?H(r,e,t):0,m=F.cloneTime-s.clones,h=s.clones,g=m<.5?1-m/.5:h<.4?1-h/.4:Math.random()<.025?.6:0;u.views.forEach((t,n)=>{let[r,l]=ia(e,s,n?1:-1);this.off.set(r-s.x,l-s.z);let u=g>0&&Math.random()<.35+g*.5,m=u?(Math.random()-.5)*1.6*g:0,h=u?(Math.random()-.5)*1.2*g:0,_=d.x+this.off.x+m,v=d.z+this.off.y+h;t.root.visible=!(u&&Math.random()<.3),t.root.position.set(_,d.y-p(d.x,d.z)+p(_,v),v),t.root.rotation.copy(f.rotation),t.root.scale.set(u?1+Math.random()*.8*g:1,u?1-Math.random()*.4*g:1,1),t.update(i,s,o+c+n*3.1),t.flash=u?1:t.flash,this.tint(t,u?aE[Math.floor(Math.random()*aE.length)]:s.color,u),u&&Math.random()<.4&&a.burst(_,t.root.position.y+1,v,aE[n],3,6,.8,.2)})})}make(e,t,n){let r={views:[0,1].map(()=>{let e=new iE(t,n);return e.root.traverse(e=>{if(!(e instanceof Y))return;e.castShadow=e.receiveShadow=!1;let t=e.material;t.userData.clone||(t.userData.clone=!0,t.transparent=!0,t.opacity=.62,t.depthWrite=!1)}),this.root.add(e.root),e}),seen:!1};return this.pairs.set(e,r),r}tint(e,t,n){e.root.traverse(e=>{if(!(e instanceof Y))return;let r=e.material;r.emissive&&(r.userData.base||(r.userData.base={e:r.emissive.getHex(),i:r.emissiveIntensity}),n?(r.emissive.setHex(t),r.emissiveIntensity=1.6):(r.emissive.setHex(r.userData.base.e),r.emissiveIntensity=Math.max(r.userData.base.i,.35)))})}hide(e){e.seen=!1;for(let t of e.views)t.root.visible=!1}clear(){for(let e of this.pairs.values())for(let t of e.views)t.dispose();this.pairs.clear()}},sE=e=>new o2({uniforms:{uC:{value:e},uT:{value:0},uA:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uC; uniform float uT, uA; varying vec2 vUv;
    void main() {
      vec2 d = vUv - .5; float r = length(d) * 2.0, a = atan(d.x, d.y);
      float streak = pow(fract(a / 6.2832 * 3.0 - uT * 6.67), 6.0);
      float rim = smoothstep(.9, .98, r) * smoothstep(1.0, .98, r);
      gl_FragColor = vec4(uC * (rim * .9 + streak * .22 * smoothstep(.1, .9, r)) * step(r, 1.0) * uA, 1.0);
    }`}),cE=class{root=new K;guns=new Map;update(e,t,n,r,i,a,o,s){e.skiffs.forEach((e,c)=>{let l=n[c]?.rig.turret,u=this.guns.get(c);if(!l||!u&&!(e.spin>0))return;u||=this.make(c,l,e.color);let d=e.alive&&e.spin>0,f=d?(co(e)-le.start)/le.length:1;u.grow=d?f:Math.max(1,u.grow-a*30);let p=(d||u.grow>1.01)&&e.alive;if(u.cannon.visible=p,u.blur.visible=d,!p)return;u.cannon.scale.set(Math.min(1.6,.7+u.grow*.12),Math.min(1.6,.7+u.grow*.12),u.grow),d&&(l.rotation.y=e.aim-(1-i)*F.spinRate*N);let m=t[c];if(d&&m){let t=co(e);if(u.blur.position.set(m.x,r(m.x,m.z)+.1,m.z),u.blur.scale.setScalar(t),u.blur.material.uniforms.uT.value=s,u.blur.material.uniforms.uA.value=Math.min(1,(F.spinTime-e.spin)*4),a>0&&Math.random()<.7){let n=m.h+l.rotation.y;o.burst(m.x+Math.sin(n)*t,m.y+le.y,m.z+Math.cos(n)*t,e.color,2,10,1,.3)}}})}make(e,t,n){let r=new q(n),i=new K,a=new c2({color:4869720,roughness:.35,metalness:.8}),o=new vg({color:r.clone().multiplyScalar(2.2)}),s=new Y(new t0(.17,.2,le.length,20).rotateX(Math.PI/2).translate(0,0,le.length/2),a),c=new Y(new T1(.42,.28,.06),a);c.position.z=le.length,i.add(s,c);for(let e=1;e<=4;e++){let t=new Y(new Cy(.19,.02,6,20),o);t.position.z=le.length*e/5,i.add(t)}i.position.set(0,.33,le.start+.15),i.traverse(e=>{e.castShadow=!0}),t.add(i);let l=new Y(new e0(1,64).rotateX(-Math.PI/2),sE(r.clone().lerp(new q(0xffffff),.3)));l.frustumCulled=!1,l.renderOrder=2,this.root.add(l);let u={cannon:i,blur:l,grow:1};return this.guns.set(e,u),u}clear(){for(let e of this.guns.values())e.cannon.traverse(e=>{e instanceof Y&&(e.geometry.dispose(),e.material.dispose())}),e.cannon.removeFromParent(),e.blur.material.dispose(),e.blur.geometry.dispose(),e.blur.removeFromParent();this.guns.clear()}},lE=.9,uE=240,dE=32,fE=40,pE=class{root=new K;tails=new Map;m=new Tf;q=new tf;turn=[new tf,new tf];one=new G(1,1,1);a=new G;d=new G;z=new G(0,0,1);constructor(){this.turn[0].setFromAxisAngle(new G(0,1,0),.6),this.turn[1].setFromAxisAngle(new G(0,1,0),-.6)}update(e,t,n){e.skiffs.forEach((e,r)=>{let i=t[r],a=t[e.whipAt],o=this.tails.get(r);if(!(e.alive&&e.whipAt>=0)||!i||!a){o&&(this.drop(o),this.tails.delete(r));return}o||=this.make(r,e.color);let s=F.whipReach+F.whipWrap-e.whipT,c=Math.min(1,s/F.whipReach),l=Math.max(0,(s-F.whipReach)/F.whipWrap),u=i.x-Math.sin(i.h)*2.9,d=i.y+1.35,f=i.z-Math.cos(i.h)*2.9,p=a.x,m=a.y+.9,h=a.z,g=p-u,_=h-f,v=Math.hypot(g,_)||1,y=-_/v,b=g/v,x=[];for(let e=0;e<=dE;e++){let t=e/dE*c,r=Math.sin(t*12-n*30)*Math.sin(t*Math.PI)*1.4*(1-l*.7);x.push(new G(u+g*t+y*r,d+(m-d)*t+Math.sin(t*Math.PI)*1.2,f+_*t+b*r))}if(c>=1)for(let e=1;e<=fE;e++){let t=e/fE,n=Math.atan2(-g,-_)+t*Math.PI*2*(1+l*2.5),r=2.6-l*.6;x.push(new G(p+Math.sin(n)*r,m-.5+t*1.2,h+Math.cos(n)*r))}let S=new p0(x);o.string.geometry.dispose(),o.string.geometry=new wy(S,x.length*2,.02,4,!1);let C=Math.min(uE,Math.floor(S.getLength()/lE));for(let e=0;e<C;e++){let t=(e+.5)/C;S.getPointAt(t,this.a),S.getTangentAt(t,this.d),this.q.setFromUnitVectors(this.z,this.d),o.bows.forEach((t,n)=>{this.m.compose(this.a,this.q.clone().multiply(this.turn[n]),this.one),t.setMatrixAt(e,this.m)})}for(let e of o.bows)e.count=C,e.instanceMatrix.needsUpdate=!0})}make(e,t){let n=new Y(new wy,new c2({color:2368811,roughness:.6,metalness:.35})),r=new vg({color:new q(t).multiplyScalar(2.1),transparent:!0}),i=new T1(.34,.02,.12),a=[0,1].map(()=>{let e=new b_(i,r,uE);return e.count=0,e.frustumCulled=!1,e});n.frustumCulled=!1,this.root.add(n,...a);let o={string:n,bows:a};return this.tails.set(e,o),o}drop(e){e.string.geometry.dispose(),e.string.material.dispose(),e.string.removeFromParent(),e.bows[0].geometry.dispose(),e.bows[0].material.dispose();for(let t of e.bows)t.dispose(),t.removeFromParent()}clear(){for(let e of this.tails.values())this.drop(e);this.tails.clear()}},mE=()=>new o2({uniforms:{uT:{value:0},uA:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec2 vUv; varying vec3 vN, vV;
    void main() { vUv = uv; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform float uT, uA; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      // vUv.y is 0 at the props and 1 at the far end; bands slide toward 0, twisting round as they go.
      float twist = vUv.x * 3.0 + vUv.y * 5.0;
      float band = pow(.5 + .5 * sin((vUv.y * 26.0 + uT * 9.0 + twist) * 3.1416), 5.0);
      float streak = pow(.5 + .5 * sin((vUv.x * 18.0 - uT * 2.0 + vUv.y * 40.0) * 3.1416), 12.0);
      float rim = pow(1.0 - abs(dot(vN, vV)), 1.6);
      float fade = smoothstep(1.0, .55, vUv.y) * smoothstep(0.0, .04, vUv.y);
      vec3 col = vec3(.62, .86, 1.0) * (band * .55 + streak * .35 + .05) * (.35 + rim) * fade;
      gl_FragColor = vec4(col * uA, 1.0);
    }`}),hE=class{root=new K;tunnels=new Map;cone=new t0(1,F.vacNear/F.vacFar,1,40,24,!0).translate(0,.5,0).rotateX(Math.PI/2);update(e,t,n,r,i,a){e.skiffs.forEach((e,o)=>{let s=e.alive&&e.vacuum>0&&e.tunnel>1?1:0,c=this.tunnels.get(o);if(!c&&!s)return;c||=this.make(o),c.on=s?Math.min(1,c.on+r*5):Math.max(0,c.on-r*4);let l=t[o];if(c.mesh.visible=c.on>0&&!!l,!c.mesh.visible)return;let u=l.x-Math.sin(l.h)*ce.back,d=l.z-Math.cos(l.h)*ce.back,f=Math.max(1,e.tunnel);if(c.mesh.position.set(u,l.y+ce.y,d),c.mesh.rotation.set(0,l.h+Math.PI,0),c.mesh.scale.set(F.vacFar,Math.min(F.vacFar,3.6),f),c.mesh.material.uniforms.uT.value=a,c.mesh.material.uniforms.uA.value=c.on,s&&r>0)for(let e=0;e<3;e++){let e=Math.random(),t=e*f,r=(F.vacNear+(F.vacFar-F.vacNear)*e)*(Math.random()*2-1),a=-Math.sin(l.h),o=-Math.cos(l.h),s=Math.cos(l.h),c=-Math.sin(l.h),p=u+a*t+s*r,m=d+o*t+c*r;i.puff(p,n(p,m)+.6+Math.random()*1.5,m,1,.6,.35,0,1.5)}})}make(e){let t=new Y(this.cone,mE());t.frustumCulled=!1,t.renderOrder=4,this.root.add(t);let n={mesh:t,on:0};return this.tunnels.set(e,n),n}clear(){for(let e of this.tunnels.values())e.mesh.material.dispose(),e.mesh.removeFromParent();this.tunnels.clear()}},gE=140,_E=.55,vE=1600,yE=new Tf().makeScale(0,0,0),bE=class{root=new K;raids=new Map;o=new em;c=new q;rings;bombs;blasts;constructor(){let e={transparent:!0,depthWrite:!1,blending:2};this.rings=new b_(new vy(.9,1,40).rotateX(-Math.PI/2),new vg({...e,side:2}),vE),this.bombs=new b_(new E1(.45,1.8,4,10),new vg,vE),this.blasts=new b_(new e0(1,32).rotateX(-Math.PI/2),new vg({...e,side:2}),vE);for(let e of[this.rings,this.bombs,this.blasts]){e.frustumCulled=!1;for(let t=0;t<vE;t++)e.setMatrixAt(t,yE),e.setColorAt(t,this.c.set(0xffffff))}this.rings.renderOrder=2,this.blasts.renderOrder=3,this.root.add(this.rings,this.bombs,this.blasts)}update(e,t,n,r,i,a){let o=xa(),s=(F.raidWaves-1)*F.raidGap+F.raidFall+_E;e.skiffs.forEach((i,a)=>{let c=this.raids.get(a);i.raid>0?(c&&c.seed===i.raidSeed||(c={seed:i.raidSeed,t:0,landed:new Set,waves:[...Array(F.raidWaves).keys()].map(n=>{let r=wa(e,i.raidSeed,n),a=new Float32Array(r.length/2);for(let e=0;e<a.length;e++)a[e]=t?H(t,r[e*2],r[e*2+1]):0;return{xz:r,y:a}})},this.raids.set(a,c)),c.t=o-i.raid+n*N):c&&(c.t+=r,c.t>s&&this.raids.delete(a))});let c=0,l=0,u=0;for(let e of this.raids.values())e.waves.forEach((t,n)=>{let r=n*F.raidGap,o=r+F.raidFall,s=t.y.length;if(e.t<r||e.t>o+_E)return;let d=e.t<o,f=(e.t-r)/F.raidFall,p=(e.t-o)/_E;for(let e=0;e<s;e++){let n=t.xz[e*2],r=t.xz[e*2+1],i=t.y[e];if(d){if(c<vE){let t=.6+.4*Math.sin(a*(8+f*26)+e);this.o.position.set(n,i+.1,r),this.o.rotation.set(0,0,0),this.o.scale.setScalar(F.raidR),this.o.updateMatrix(),this.rings.setMatrixAt(c,this.o.matrix),this.rings.setColorAt(c++,this.c.setRGB(1,.12,.08).multiplyScalar((.25+f*.9)*t))}l<vE&&(this.o.position.set(n,i+1+gE*(1-f*f),r),this.o.rotation.set(0,0,0),this.o.scale.setScalar(1.3),this.o.updateMatrix(),this.bombs.setMatrixAt(l,this.o.matrix),this.bombs.setColorAt(l++,this.c.set(Math.sin(a*30+e)>0?0xff3a2a:2762288)))}else if(u<vE){let e=Math.min(1,p*2.2);this.o.position.set(n,i+.15,r),this.o.rotation.set(0,0,0),this.o.scale.setScalar(Math.max(.5,F.raidR*(1-(1-e)**3))),this.o.updateMatrix(),this.blasts.setMatrixAt(u,this.o.matrix),this.blasts.setColorAt(u++,this.c.setRGB(1,.55,.2).multiplyScalar(1.6*(1-p)**1.5))}}let m=n;if(!d&&!e.landed.has(m)){e.landed.add(m);for(let e=0;e<s;e+=Math.max(1,Math.floor(s/70))){let n=t.xz[e*2],r=t.xz[e*2+1],a=t.y[e];i.burst(n,a+1,r,0xffa040,14,22,1.3,.7),i.puff(n,a+1.5,r,3,3.2,1.6,.8,6)}for(let e=0;e<4;e++){let e=Math.floor(Math.random()*s);i.lamp(t.xz[e*2],t.y[e]+4,t.xz[e*2+1],0xff8a3a,2600)}}});for(let[e,t]of[[this.rings,c],[this.bombs,l],[this.blasts,u]]){for(let n=t;n<vE;n++)e.setMatrixAt(n,yE);e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}clear(){this.raids.clear()}},xE=e=>new o2({uniforms:{uC:{value:e},uT:{value:0}},transparent:!0,depthWrite:!1,side:2,toneMapped:!1,vertexShader:`uniform float uT; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      vUv = uv;
      // A little sway: the funnel snakes as it spins.
      vec3 p = position; p.x += sin(uv.y * 4.0 + uT * 3.0) * .12 * uv.y; p.z += cos(uv.y * 3.0 + uT * 2.3) * .12 * uv.y;
      vec4 m = modelViewMatrix * vec4(p, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m;
    }`,fragmentShader:`uniform vec3 uC; uniform float uT; varying vec2 vUv; varying vec3 vN, vV;
    void main() {
      float spin = vUv.x * 6.2832 * 3.0 - vUv.y * 9.0 + uT * 14.0;
      float band = smoothstep(.25, .75, .5 + .5 * sin(spin)), fine = .5 + .5 * sin(spin * 3.7 + vUv.y * 20.0);
      float rim = pow(1.0 - abs(dot(vN, vV)), 1.1);
      float a = (band * .6 + fine * .25 + .3) * (.55 + rim * .45) * smoothstep(1.0, .75, vUv.y) * smoothstep(0.0, .04, vUv.y);
      // Mostly churned-up dust and grit, dark in the bands; just a trace of its owner's colour.
      vec3 dust = mix(vec3(.16, .13, .11), uC * .3, .08) * (.5 + band * .9 + fine * .2);
      gl_FragColor = vec4(dust, min(.95, a * 1.6));
    }`}),SE=class{root=new K;funnels=new Map;cone=new t0(1.5,.3,1,32,12,!0).translate(0,.5,0);update(e,t,n,r,i,a){let o=new Set;e.skiffs.forEach((e,s)=>{e.twisters.forEach((c,l)=>{let u=`${s}:${l}`;o.add(u);let d=this.funnels.get(u);d||(d={mesh:new Y(this.cone,xE(new q(e.color))),spin:Math.random()*6},d.mesh.frustumCulled=!1,d.mesh.renderOrder=5,this.root.add(d.mesh),this.funnels.set(u,d));let f=c.x-c.vx*(1-n)*N,p=c.z-c.vz*(1-n)*N,m=t?H(t,f,p):0;if(d.spin+=r*9,d.mesh.position.set(f,m,p),d.mesh.rotation.set(0,d.spin,0),d.mesh.scale.set(c.r,c.r*4,c.r),d.mesh.material.uniforms.uT.value=a+l,r>0){if(Math.random()<.7){let e=Math.random()*Math.PI*2;i.puff(f+Math.sin(e)*c.r*.6,m+.5,p+Math.cos(e)*c.r*.6,1,c.r*.35,.6,0,4)}Math.random()<.3&&i.burst(f,m+c.r*(.5+Math.random()*2),p,0xcab89a,3,10+c.r,.9,.4)}})});for(let[e,t]of this.funnels)o.has(e)||(t.mesh.material.dispose(),t.mesh.removeFromParent(),this.funnels.delete(e))}clear(){for(let e of this.funnels.values())e.mesh.material.dispose(),e.mesh.removeFromParent();this.funnels.clear()}},CE=.45,wE=[-.44,-.22,0,.22,.44].map(e=>[e,2.15,.15]),TE=class{root=new K;beams=[];a=new G;b=new G;c=new G;fire(e,t,n){let r=e.skiffs[t],i=t=>{let n=e.skiffs[t];return(n.x-r.x)*Math.cos(r.heading)-(n.z-r.z)*Math.sin(r.heading)},a=[...n].sort((e,t)=>i(e)-i(t));a.forEach((e,n)=>{let r=a.length>=wE.length?n%wE.length:Math.round(a.length===1?2:n/(a.length-1)*(wE.length-1)),i=()=>new vg({color:0xfff1cc,transparent:!0,depthWrite:!1,blending:2}),o=new Y(new wy,i()),s=new Y(new wy,i());o.frustumCulled=s.frustumCulled=!1,o.renderOrder=s.renderOrder=6,this.root.add(o,s),this.beams.push({owner:t,light:r,target:e,age:0,mesh:o,glow:s})})}update(e,t,n,r){this.beams=this.beams.filter(i=>{i.age+=n;let a=t[i.owner],o=e.skiffs[i.target],s=t[i.target];if(i.age>CE||!a||!s||!o?.alive)return this.drop(i),!1;let[c,l,u]=wE[i.light],d=a.h;this.a.set(a.x+Math.cos(d)*c+Math.sin(d)*u,a.y+l,a.z-Math.sin(d)*c+Math.cos(d)*u),this.b.set(s.x,s.y+1,s.z);let f=Math.hypot(this.b.x-this.a.x,this.b.z-this.a.z)*.5;this.c.set(this.a.x+Math.sin(d)*f,(this.a.y+this.b.y)/2,this.a.z+Math.cos(d)*f),(this.b.x-this.a.x)*Math.sin(d)+(this.b.z-this.a.z)*Math.cos(d)<0&&this.c.copy(this.a).lerp(this.b,.5);let p=new S0(this.a.clone(),this.c.clone(),this.b.clone()),m=1-i.age/CE,h=.75+Math.random()*.25;for(let[e,t,n]of[[i.mesh,.22,2.4],[i.glow,.7,.45]])e.geometry.dispose(),e.geometry=new wy(p,28,t,6,!1),e.material.color.setRGB(1,.95,.82).multiplyScalar(n*m*h);return n>0&&Math.random()<.5&&r.burst(this.b.x,this.b.y,this.b.z,0xfff1cc,3,9,1,.25),!0})}drop(e){for(let t of[e.mesh,e.glow])t.geometry.dispose(),t.material.dispose(),t.removeFromParent()}clear(){for(let e of this.beams)this.drop(e);this.beams=[]}},EE=70,eD=1.4,tD=()=>new o2({uniforms:{uTime:fS.uTime},side:1,fog:!1,vertexShader:`varying float vY; varying vec2 vUv; void main() { vY = position.y; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; varying float vY; varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      float depth = -vY, k = clamp(depth / ${EE.toFixed(1)}, 0.0, 1.0);
      // Torn concrete and rock at the lip, going black within a few metres; an ember glow far below.
      float strata = .6 + .4 * sin(vY * 2.1 + sin(vUv.x * 37.0) * 1.5);
      vec3 rock = vec3(.05, .046, .042) * strata * exp(-depth * .35);
      vec3 ember = vec3(.9, .2, .05) * smoothstep(.6, 1.0, k) * (.6 + .4 * sin(uTime * 2.0 + vUv.x * 30.0));
      gl_FragColor = vec4(rock + ember * .35, 1.0);
    }`}),nD=class{root=new K;shafts=new Map;geo=new t0(1,1,EE,40,6,!0).translate(0,-35,0);mat=tD();seen=new Set;falls=new Map;fall(e,t,n){this.falls.set(e,{t:0,x:t.x,y:t.y,z:t.z,h:t.h,tilt:n})}pose(e){let t=this.falls.get(e);if(!t)return;let n=t.t;return{pose:{x:t.x,y:t.y-14*n*n,z:t.z,h:t.h+n*1.5},pitch:t.tilt+Math.min(1,n/.8)*1.1}}update(e,t,n){let r=new Set,i=fS.uHoles.value;e.holes.forEach((a,o)=>{r.add(a.id);let s=cn(a,e.time);o<4&&i[o].set(a.x,a.z,s>0?s:-Math.min(1,Math.max(0,(e.time-a.warn)/(a.opens-a.warn))),a.r),s>0&&!this.seen.has(a.id)&&(this.seen.add(a.id),n.puff(a.x,1,a.z,22,a.r*.5,1.4,.4,10),n.burst(a.x,.5,a.z,9076074,60,14,1.3,.9),n.shock(a.x,a.z,1.2));let c=this.shafts.get(a.id);if(s>0?(c||((c=new Y(this.geo,this.mat)).layers.set(5),c.frustumCulled=!1,this.root.add(c),this.shafts.set(a.id,c)),c.scale.set(s*1.14,1,s*1.14),c.position.set(a.x,0,a.z)):c&&(c.removeFromParent(),this.shafts.delete(a.id)),s>0&&t>0&&Math.random()<.4){let e=Math.random()*Math.PI*2;n.burst(a.x+Math.sin(e)*s,.3,a.z+Math.cos(e)*s,7234645,2,3,.8,.8)}});for(let t=e.holes.length;t<4;t++)i[t].set(0,0,0,0);for(let[e,t]of this.shafts)r.has(e)||(t.removeFromParent(),this.shafts.delete(e));for(let e of this.seen)r.has(e)||this.seen.delete(e);for(let[e,n]of this.falls)(n.t+=t)>eD&&this.falls.delete(e)}clear(){for(let e of this.shafts.values())e.removeFromParent();this.shafts.clear(),this.seen.clear(),this.falls.clear();for(let e of fS.uHoles.value)e.set(0,0,0,0)}},rD=22,iD=2,aD=9,oD=6,sD=108,cD=new G(0,1,0),lD=new q(L.forcefield.color),uD=()=>new o2({uniforms:{uT:{value:0},uA:{value:1}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec3 vN, vV, vP; void main() { vP = position; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform float uT, uA; varying vec3 vN, vV, vP;
    void main() {
      float rim = pow(1.0 - abs(dot(vN, vV)), 2.5);
      float buzz = .6 + .4 * sin(vP.y * 9.0 + uT * 40.0) * sin(vP.x * 7.0 - uT * 31.0);
      gl_FragColor = vec4(vec3(${lD.r.toFixed(3)}, ${lD.g.toFixed(3)}, ${lD.b.toFixed(3)}) * rim * buzz * .32 * uA, 1.0);
    }`}),dD=e=>new e1({color:lD.clone().multiplyScalar(2.2),transparent:!0,opacity:e,blending:2,depthWrite:!1}),fD=class{root=new K;cages=new Map;a=new G;b=new G;side=new G;up=new G;make(){let e=new Y(new xy(1,28,18),uD()),t=new f1((e=>{let t=new og;return t.setAttribute(`position`,new _h(new Float32Array(1188),3)),t})(198),dD(.95)),n=new t0(1,1,1,6,1,!0),r=new b_(n,new vg({color:new q(0xe8f7ff).multiplyScalar(3),fog:!1}),sD),i=new b_(n,new vg({color:lD.clone().multiplyScalar(1.4),transparent:!0,opacity:.35,blending:2,depthWrite:!1,fog:!1}),sD);r.count=i.count=0;for(let n of[e,t,r,i])n.frustumCulled=!1,n.layers.enable(5),this.root.add(n);return{shell:e,bolts:t,core:r,glow:i,t:0}}update(e,t,n,r,i){let a=new Set;for(let o of e.projectiles){if(o.kind!==`forcefield`)continue;let s=e.skiffs[o.owner],c=t[o.owner];if(!s?.alive||!c)continue;a.add(o.id);let l=this.cages.get(o.id);l||(l=this.make(),this.cages.set(o.id,l));let u=o.side?o.x-s.x:0,d=o.side?o.z-s.z:0,f=P[s.hull].radius*ge.size,p=c.x+u,m=c.y+.2,h=c.z+d,g=f*ge.squash,_=Math.min(1,o.age*6)*Math.min(1,o.life*2);if(l.shell.position.set(p,m,h),l.shell.scale.set(f,g,f),l.shell.material.uniforms.uT.value=i,l.shell.material.uniforms.uA.value=_,(l.t-=n)<=0){l.t=.045;let n=l.bolts.geometry.getAttribute(`position`);for(let e=0;e<rD;e++){let t=e%4==0,r=Math.random()*Math.PI*2,i=Math.random()*Math.PI*.8+.1,a=r+(Math.random()-.5)*2.2,o=t?Math.PI*.62:i+(Math.random()-.5)*1.6,s=null;for(let l=0;l<=aD;l++){let u=l/aD,d=r+(a-r)*u,g=i+(o-i)*u,_=f*(1+(Math.random()-.5)*.14*Math.sin(u*Math.PI)),v=m+Math.cos(g)*_*ge.squash;t&&l===aD&&(v=c.y);let y=[p+Math.sin(g)*Math.sin(d)*_,Math.max(c.y+.05,v),h+Math.sin(g)*Math.cos(d)*_];if(s){let t=(e*aD+l-1)*2;n.setXYZ(t,...s),n.setXYZ(t+1,...y)}s=y}}n.needsUpdate=!0,this.strike(l,e,o.held??[],t,p,m,h,f,r)}if(l.bolts.material.opacity=.95*_,n>0&&Math.random()<.25){let e=Math.random()*Math.PI*2;r.burst(p+Math.sin(e)*f,m-f*.3,h+Math.cos(e)*f,L.forcefield.color,2,6,.9,.25)}}for(let[e,t]of this.cages)if(!a.has(e)){for(let e of[t.shell,t.bolts,t.core,t.glow])e.removeFromParent(),e.geometry.dispose(),e.material.dispose();this.cages.delete(e)}}strike(e,t,n,r,i,a,o,s,c){let l=0,u=new Tf,d=new tf,f=new G,p=new G,m=new G;for(let h of n.slice(0,oD)){let n=t.skiffs[h],g=r[h];if(!n?.alive||!g)continue;this.b.set(g.x,g.y+1,g.z),this.a.set(i,a,o);let _=this.b.clone().sub(this.a),v=_.length();if(v<.5)continue;_.normalize(),this.a.addScaledVector(_,Math.min(s*.9,v*.5)),this.side.set(-_.z,0,_.x).normalize(),this.up.crossVectors(_,this.side).normalize();let y=this.b.distanceTo(this.a);for(let t=0;t<iD;t++){let n=this.a.clone();for(let r=1;r<=aD;r++){let i=r/aD,a=Math.sin(i*Math.PI)*Math.min(3.5,y*.12)*(t?1.5:1),o=this.a.clone().lerp(this.b,i).addScaledVector(this.side,(Math.random()-.5)*2*a).addScaledVector(this.up,(Math.random()-.5)*2*a);m.copy(o).sub(n);let s=m.length();p.copy(n).add(o).multiplyScalar(.5),d.setFromUnitVectors(cD,m.normalize()),u.compose(p,d,f.set(t?.05:.09,s,t?.05:.09)),e.core.setMatrixAt(l,u),u.compose(p,d,f.set(t?.25:.45,s,t?.25:.45)),e.glow.setMatrixAt(l,u),l++,n=o}}c.burst(this.b.x,this.b.y,this.b.z,L.forcefield.color,5,11,1.2,.3),Math.random()<.4&&c.lamp(this.b.x,this.b.y,this.b.z,L.forcefield.color,600)}e.core.count=e.glow.count=l,e.core.instanceMatrix.needsUpdate=e.glow.instanceMatrix.needsUpdate=!0}clear(){for(let e of this.cages.values())for(let t of[e.shell,e.bolts,e.core,e.glow])t.removeFromParent(),t.geometry.dispose(),t.material.dispose();this.cages.clear()}},pD=class{target;camera=new y4(68,1,.3,3e3);yaw=0;look=new G;trauma=0;fresh=!0;floorY=0;wasLoop=!1;t=Math.random()*100;ballCam=!1;ride;constructor(e){this.target=e}get yawNow(){return this.yaw}addTrauma(e){this.trauma=Math.min(1,this.trauma+e)}snap(){this.fresh=!0}update(e,t,n,r,i){this.t+=n;let a=this.camera;if(this.target<0){let t=this.t*.09,n=Cn(e.config).theme===`bunker`;a.position.set(Math.sin(t)*82,n?20+Math.sin(this.t*.17)*5:40+Math.sin(this.t*.17)*12,Math.cos(t)*82),a.fov=58,a.updateProjectionMatrix(),a.lookAt(Math.sin(t+1.9)*14,0,Math.cos(t+1.9)*14);return}let o=e.skiffs[this.target],s=t[this.target],c=this.ride;if(c){let e=new tf().setFromEuler(new cp(c.pitch,c.pose.h,0,`YXZ`)),t=(t,n,r)=>new G(t,n,r).applyQuaternion(e).add(new G(c.pose.x,c.pose.y,c.pose.z)),r=c.box,i=r?r.max.y:2,o=r?r.min.z:-2.5,s=r?r.max.z:2.5;a.position.copy(t(0,i+.9,o+(s-o)*.15)),a.up.set(0,1,0).applyQuaternion(e),this.look.copy(t(0,i*.5,s+14)),a.fov+=(74-a.fov)*Math.min(1,n*3),a.updateProjectionMatrix(),a.lookAt(this.look),this.fresh=!1;return}a.up.set(0,1,0);let l=this.fresh?1:Math.min(1,n*7),u=s.h,d=0;if(i){let t=e.ball?.holder===o.id,n=t?0:i.x,r=t?gr(o.team)*we(e.config.mode).goal.z:i.z,a=pt(Math.atan2(n-s.x,r-s.z),s.h),c=this.ballCam&&!t&&Math.hypot(n-s.x,r-s.z)>5;u+=c?a:ft(a,-.6,.6)*.5,d=Math.min(9,Math.max(0,i.y-6))*(c?.6:.3)}!o.alive&&!this.fresh?this.yaw+=n*.35:this.yaw+=pt(u,this.yaw)*l;let f=Math.max(0,o.speed/P[o.hull].speed-.9)*1.2,p=o.alive?13+f*2.5:22,m=o.alive?7.2:15,h=o.loop>=0?s.y:H(Cn(e.config),s.x,s.z);this.floorY+=(h-this.floorY)*(this.fresh?1:Math.min(1,n*(o.loop>=0?20:5)));let g=this.floorY+(s.y-this.floorY)*.6,_=new G(s.x-Math.sin(this.yaw)*p,m+g,s.z-Math.cos(this.yaw)*p),v=new G(s.x+Math.sin(this.yaw)*11,1.2+this.floorY+(s.y-this.floorY)*.5+d,s.z+Math.cos(this.yaw)*11),y=o.alive&&o.loop>=0?Cn(e.config).loops[o.loop]:null;if(y){let{fx:e,fz:t,rx:n,rz:r}=bt(y.heading),i=-(y.x*n+y.z*r)>0?y.shift+y.w/2+30:-(y.w/2+30);_.set(y.x+n*i-e*6,y.r*.85+3,y.z+r*i-t*6),v.set(s.x,s.y,s.z)}let b=y||this.wasLoop?5:o.alive?16:3;this.wasLoop=!!y||this.wasLoop&&a.position.distanceTo(_)>3,a.position.lerp(_,this.fresh?1:1-Math.exp(-n*b)),this.look.lerp(v,this.fresh?1:1-Math.exp(-n*(y?12:o.alive?18:3))),this.fresh=!1;let x=68+f*20*(.4+r*.6);a.fov+=(x-a.fov)*Math.min(1,n*5),a.updateProjectionMatrix(),a.lookAt(this.look),this.trauma=Math.max(0,this.trauma-n*1.5);let S=this.trauma*this.trauma*r,C=this.t*30;a.translateX(Math.sin(C*1.7)*S*1.1),a.translateY(Math.sin(C*2.3)*S*.8),a.rotateZ(Math.sin(C*1.1)*S*.06)}},mD=[0xffd27a,0xff8a2a,0xff4a14],hD=new n0(.32,1.3,8,1,!0).translate(0,.65,0);function gD(e){let t=new K,n=new K,r=new Y(new E1(.3,.7,4,10),e.suit);r.position.y=1.05;let i=new Y(new xy(.22,12,10),e.skin);i.position.y=1.72;let a=()=>new Y(new E1(.09,.55,3,6),e.suit),o=[a(),a()],s=[a(),a()];o.forEach((e,t)=>{e.geometry.translate(0,-.3,0),e.position.set(t?.38:-.38,1.45,0)}),s.forEach((e,t)=>{e.geometry.translate(0,-.35,0),e.position.set(t?.15:-.15,.72,0)}),n.add(r,i,...o,...s),t.add(n),t.traverse(e=>{e instanceof Y&&(e.castShadow=!0,e.renderOrder=4)});let c=[];for(let[t,r,i,a,s]of[[0,.8,-.1,1.5,n],[-.3,1.2,0,1,n],[.3,1.2,0,1,n],[0,1.7,0,1.1,n],[0,-.5,0,.7,o[0]],[0,-.5,0,.7,o[1]]])for(let n of[e.flame,e.core]){let o=new Y(hD,n);o.position.set(t,r,i),o.scale.setScalar(n===e.core?a*.55:a),o.renderOrder=3,s.add(o),c.push(o)}return{root:t,body:n,arms:o,legs:s,flames:c}}var _D=class{root=new K;views=new Map;mats={suit:new c2({color:919815,roughness:.95,emissive:new q(9054730),emissiveIntensity:.12,transparent:!0}),skin:new c2({color:1379336,roughness:.9,emissive:new q(0xa0380e),emissiveIntensity:.16,transparent:!0}),flame:new vg({color:new q(3,.9,.15),transparent:!0,opacity:.75,depthWrite:!1,blending:2,side:2}),core:new vg({color:new q(3.2,2.4,.8),transparent:!0,opacity:.8,depthWrite:!1,blending:2,side:2})};emberT=0;update(e,t,n,r){let i=new Set;this.emberT+=r;let a=this.emberT>.04;a&&(this.emberT=0);for(let o of e.drivers){if(o.wait>0)continue;i.add(o.id);let e=this.views.get(o.id);if(e||(e={...gD(this.mats),phase:Math.random()*10},e.root.scale.setScalar(1.35),this.views.set(o.id,e),this.root.add(e.root)),this.pose(e,o,n,r),a){let n=e.root.position.x,r=e.root.position.y,i=e.root.position.z;for(let e=0;e<2;e++)t.puff(n+(Math.random()-.5)*.7,r+.5+Math.random()*1.8,i+(Math.random()-.5)*.7,1,.75+Math.random()*.5,.45,1,5);t.burst(n,r+1+Math.random()*1.5,i,mD[Math.floor(Math.random()*3)],3,5,1.2,.5),Math.random()<.5&&t.puff(n,r+3,i,1,1.2,1.4,.15,3),Math.random()<.6&&t.lamp(n,r+1.4,i,0xff7a2a,500+Math.random()*300)}}for(let[e,t]of this.views)i.has(e)||(this.drop(t),this.views.delete(e))}pose(e,t,n,r){let i=t.px+(t.x-t.px)*n,a=t.pz+(t.z-t.pz)*n;e.phase+=r*16,e.root.position.set(i,t.y,a),e.root.rotation.y=t.heading;let o=Math.sin(e.phase);e.body.rotation.x=.35+Math.sin(e.phase*.5)*.1,e.body.position.y=Math.abs(o)*.12,e.arms.forEach((t,n)=>{t.rotation.set(Math.PI*.85+Math.sin(e.phase*1.3+n*2)*.6,0,(n?-1:1)*(.3+Math.sin(e.phase*.9+n)*.35))}),e.legs.forEach((e,t)=>{e.rotation.x=(t?1:-1)*o*.9});for(let[t,n]of e.flames.entries()){let r=n.userData.s??=n.scale.x;n.scale.set(r*(.8+Math.random()*.4),r*(.6+Math.random()*.9),r*(.8+Math.random()*.4)),n.rotation.set(-.5+Math.sin(e.phase*.7+t)*.25,Math.random()*6.3,Math.sin(e.phase+t*1.7)*.25)}let s=.5+Math.random()*.5;this.mats.suit.emissiveIntensity=.08+s*.1,this.mats.skin.emissiveIntensity=.1+s*.14}drop(e){e.root.removeFromParent(),e.root.traverse(e=>{e instanceof Y&&e.geometry!==hD&&e.geometry.dispose()})}clear(){for(let e of this.views.values())this.drop(e);this.views.clear()}dispose(){this.clear();for(let e of Object.values(this.mats))e.dispose()}},vD=46,yD=.8,bD=7.5,xD=e=>new o2({uniforms:{uC:{value:e},uT:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying float vY; varying vec3 vN, vV; void main() { vY = uv.y; vec4 m = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC; uniform float uT; varying float vY; varying vec3 vN, vV;
    void main() {
      // Soft at the edges of the cone, strongest near the floor, with dust drifting through it.
      float edge = pow(abs(dot(vN, vV)), 1.5), fall = pow(1.0 - vY, 2.2);
      float dust = .85 + .15 * sin(vY * 40.0 - uT * 1.3);
      gl_FragColor = vec4(uC * edge * fall * dust * .015, 1.0);
    }`}),SD=e=>new o2({uniforms:{uC:{value:e}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uC; varying vec2 vUv;
    void main() { float r = length(vUv - .5) * 2.0; float a = smoothstep(1.0, .55, r) * .5 + smoothstep(1.0, .92, r) * smoothstep(.8, .92, r) * .5; gl_FragColor = vec4(uC * a * .07, 1.0); }`}),CD=class{root=new K;items=[];load(e){this.dispose();let t=new t0(yD,bD,vD,28,1,!0).translate(0,vD/2,0),n=new _y(bD*2.2,bD*2.2).rotateX(-Math.PI/2);this.items=e.skiffs.map(e=>{let r=new q(e.color).lerp(new q(0xffffff),.55),i=new Y(t,xD(r)),a=new Y(n,SD(r));return i.frustumCulled=a.frustumCulled=!1,i.renderOrder=4,a.renderOrder=1,this.root.add(i,a),{beam:i,pool:a}})}update(e,t,n,r){e.skiffs.forEach((e,i)=>{let a=this.items[i],o=t[i];if(!a||!o||(a.beam.visible=a.pool.visible=e.alive&&!e.under,!a.beam.visible))return;let s=n(o.x,o.z);a.beam.position.set(o.x,s,o.z),a.beam.rotation.set(.12,i*1.7,0),a.beam.material.uniforms.uT.value=r,a.pool.position.set(o.x,s+.08,o.z)})}dispose(){for(let e of this.items)e.beam.material.dispose(),e.pool.material.dispose(),e.beam.removeFromParent(),e.pool.removeFromParent();this.items[0]&&(this.items[0].beam.geometry.dispose(),this.items[0].pool.geometry.dispose()),this.items=[]}},wD=e=>Number.isInteger(e)?`${e}`:`${Math.floor(e)||``}½`,TD=2.3,ED=.6,eO=e=>`#${e.toString(16).padStart(6,`0`)}`,tO=class{rig=new K;camera=new y4(70,1,.1,3e3);canvas=document.createElement(`canvas`);g;tex;panel;y=0;drawT=0;msg=``;msgT=0;shell;constructor(e){this.camera.layers.enable(5),this.camera.layers.enable(10),this.canvas.width=1024,this.canvas.height=320,this.g=this.canvas.getContext(`2d`),this.tex=new x1(this.canvas),this.tex.colorSpace=xu,this.panel=new Y(new _y(.64,.2),new vg({map:this.tex,transparent:!0,depthTest:!1,fog:!1})),this.panel.position.set(0,-.42,-.8),this.panel.rotation.x=-.45,this.panel.renderOrder=10,this.panel.layers.enable(5),this.shell=new Y(new xy(.5,16,12),new vg({color:0xffffff,side:1,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1})),this.shell.renderOrder=20,this.shell.visible=!1,this.shell.layers.enable(5),this.camera.add(this.shell),this.rig.add(this.camera,this.panel),this.rig.visible=!1,e.add(this.rig)}say(e){this.msg=e,this.msgT=2.2,this.drawT=0}update(e,t,n,r,i=!1,a=0){this.rig.visible=!0,this.shell.visible=a>0,this.shell.material.opacity=a,i&&n?(this.y=n.y+TD,this.rig.position.set(n.x,this.y,n.z)):t&&n&&(this.y+=(n.y+TD-this.y)*Math.min(1,r*(t.alive?14:2)),t.alive?(this.rig.position.set(n.x-Math.sin(n.h)*ED,this.y,n.z-Math.cos(n.h)*ED),this.rig.rotation.set(0,n.h+Math.PI,0)):this.rig.position.y=this.y+4),this.msgT=Math.max(0,this.msgT-r),(this.drawT-=r)<=0&&(this.drawT=.1,t&&this.draw(e,t))}hide(){this.rig.visible=!1}draw(e,t){let n=this.g,r=this.canvas.width,i=this.canvas.height,a=P[t.hull].hp;n.clearRect(0,0,r,i),n.fillStyle=`rgba(11,6,20,.78)`,n.fillRect(0,0,r,i),n.font=`800 44px "Anybody Variable", Arial Black, sans-serif`,n.textBaseline=`middle`;let o=(e,t,r,i)=>{n.fillStyle=`rgba(255,255,255,.12)`,n.fillRect(28,e,440,44),n.fillStyle=r,n.fillRect(28,e,440*Math.max(0,Math.min(1,t)),44),n.fillStyle=`#fff`,n.fillText(i,40,e+25)};o(30,t.hp/a,eO(t.color),`HP ${Math.ceil(Math.max(0,t.hp))}`),o(84,t.wallFuel/pe.fuel,`#8fe9ff`,`BARRIER`);let s=t.weapons[t.slot],c=L[s?.kind??`pulse`];n.fillStyle=eO(c.color),n.textAlign=`right`,n.fillText(c.name,r-30,54),n.font=`700 36px "Martian Mono", monospace`,n.fillStyle=`#fff`,n.fillText(s&&s.kind!==`pulse`?`×${s.ammo}`:`∞`,r-30,110),n.textAlign=`left`,n.font=`800 46px "Anybody Variable", Arial Black, sans-serif`;let l=``,u=`#fff`;if(e.phase===`countdown`){let t=e.phaseT-ve.prepare;l=t<0?`PREPARE`:String(Math.max(1,Math.ceil(ve.countdown-t))),u=`#fff`}else this.msgT>0?(l=this.msg,u=`#ffd84a`):e.config.mode===`escape`?_t(e,t)?(l=`🔑 EXIT OPEN — GET OUT`,u=`#5dff8a`):(l=`EXIT  ${wD(t.kills)} / ${e.config.goal} WRECKS`,u=`#ff8a7a`):l=`WRECKS ${wD(t.kills)}`;n.fillStyle=u,n.textAlign=`center`,n.fillText(l,r/2,230),n.textAlign=`left`,this.tex.needsUpdate=!0}},nO=3500,rO=220,iO=16,aO=160,oO=420,sO=3,cO=new Tf().makeScale(0,0,0),lO=5,uO=9,dO=new G(0,1,0),fO=class{root=new K;va=new G;vb=new G;vd=new G;sp=new Float32Array(nO*3);sv=new Float32Array(nO*3);sc=new Float32Array(nO*3);sl=new Float32Array(nO*2);head=0;points;debris;bits=Array.from({length:rO},()=>({p:new G,v:new G,r:new cp,life:0,s:1}));bitHead=0;beams=[];beamHead=0;shots;ties=[];waves=[];mines;rings;shockHead=0;puffs;pp=new Float32Array(oO*3);pv=new Float32Array(oO*3);pd=new Float32Array(oO*4);pr=new Float32Array(oO);puffHead=0;lamps=[];lampHead=0;o=new em;c=new q;constructor(){let e=new og;e.setAttribute(`position`,new _h(this.sp,3).setUsage(ed)),e.setAttribute(`color`,new _h(this.sc,3).setUsage(ed)),e.setAttribute(`life`,new _h(this.sl,2).setUsage(ed)),this.points=new v1(e,new o2({transparent:!0,depthWrite:!1,blending:2,vertexColors:!0,vertexShader:`
        attribute vec2 life; varying vec3 vC; varying float vA;
        void main() {
          vC = color; vA = life.x;
          vec4 m = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * m;
          gl_PointSize = life.x <= 0.0 ? 0.0 : clamp(life.y * (.35 + life.x) * 190.0 / -m.z, 1.0, 26.0);
        }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main() {
          vec2 q = abs(gl_PointCoord - .5) * 2.0;
          float d = 1.0 - (q.x + q.y);
          if (d <= 0.0 || vA <= 0.0) discard;
          gl_FragColor = vec4(vC * (1.0 + d), d * min(1.0, vA * 2.0));
        }`})),this.points.frustumCulled=!1,this.debris=new b_(new Sy(.55),new vg,rO),this.shots=new b_(new gy(.3),new vg,aO),this.mines=new b_(new my(.85,0),new vg({wireframe:!0}),40),this.rings=new b_(new Cy(1,.09,8,40),new vg({transparent:!0,blending:2,depthWrite:!1}),260);for(let e of[this.debris,this.shots,this.mines,this.rings]){e.frustumCulled=!1;for(let t=0;t<e.count;t++)e.setMatrixAt(t,cO),e.setColorAt(t,this.c.set(0xffffff))}for(let e=0;e<iO;e++){let e=new Y(new t0(.28,.28,1,6,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new vg({transparent:!0,blending:2,depthWrite:!1}));e.visible=!1,e.frustumCulled=!1,this.beams.push({mesh:e,life:0}),this.root.add(e)}let t=new og;t.setAttribute(`position`,new _h(this.pp,3).setUsage(ed)),t.setAttribute(`data`,new _h(this.pd,4).setUsage(ed)),this.puffs=new v1(t,new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 data; varying vec4 vD; void main() { vD = data; vec4 m = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = data.x <= 0.0 ? 0.0 : min(data.y * (1.6 - data.x) * 620.0 / -m.z, 420.0); }`,fragmentShader:`uniform vec3 uTint; varying vec4 vD;
        float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
        float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          vec2 q = gl_PointCoord - .5; float d = length(q) * 2.0; if (d > 1.0 || vD.x <= 0.0) discard;
          float k = n(q * 5.0 + vD.w * 40.0) * .6 + n(q * 11.0 + vD.w * 90.0) * .4, a = smoothstep(1.0, .1, d + (1.0 - k) * .5);
          float hot = vD.z * smoothstep(.45, 1.0, vD.x);
          vec3 c = mix(vec3(.10, .095, .12) + uTint * .05 + k * .05, mix(vec3(1.9, .45, .08), vec3(2.6, 1.9, 1.0), k * hot), hot);
          gl_FragColor = vec4(c, a * min(1.0, vD.x * 1.6) * mix(.16, .8, step(.01, vD.z)));
        }`})),this.puffs.frustumCulled=!1,this.puffs.renderOrder=3,this.puffs.layers.set(5);for(let e=0;e<sO;e++){let e=new C4(0xffffff,0,45,1.6);this.lamps.push(e),this.root.add(e)}this.root.add(this.points,this.debris,this.shots,this.mines,this.rings,this.puffs);let n=()=>({transparent:!0,depthWrite:!1,blending:2,side:2,color:new q(L.shockwave.color).multiplyScalar(2)}),r=new t0(1,1,1,10,1,!0);for(let e=0;e<6;e++){let e=new q(L.railgun.color),t=new Y(r,new vg({color:e.clone().multiplyScalar(3.2),transparent:!0,depthWrite:!1,blending:2})),n=new Y(r,new vg({color:e.clone().multiplyScalar(1.2),transparent:!0,opacity:.35,depthWrite:!1,blending:2,side:2}));for(let e of[t,n])e.visible=!1,e.frustumCulled=!1,this.root.add(e);this.ties.push({core:t,glow:n})}let i=new vy(.965,1,160).rotateX(-Math.PI/2);for(let e=0;e<4;e++){let e=Array.from({length:lO},()=>new Y(i,new vg(n()))),t=new Y(new t0(1,1,1,160,1,!0).translate(0,.5,0),new vg({...n(),opacity:.35}));for(let n of[...e,t])n.visible=!1,n.frustumCulled=!1,this.root.add(n);this.waves.push({rings:e,wall:t})}}burst(e,t,n,r,i,a,o=1,s=.6){this.c.set(r).multiplyScalar(1.5);for(let r=0;r<i;r++){let r=this.head;this.head=(this.head+1)%nO;let i=Math.random()*Math.PI*2,c=Math.random(),l=a*(.25+Math.random());this.sp.set([e,t,n],r*3),this.sv.set([Math.cos(i)*l*(1-c*.6),c*l*.8,Math.sin(i)*l*(1-c*.6)],r*3),this.sc.set([this.c.r,this.c.g,this.c.b],r*3),this.sl[r*2]=s*(.5+Math.random()*.7),this.sl[r*2+1]=o}}puff(e,t,n,r,i,a,o=0,s=3){for(let c=0;c<r;c++){let r=this.puffHead;this.puffHead=(this.puffHead+1)%oO;let c=Math.random()*Math.PI*2,l=s*Math.random();this.pp.set([e+Math.cos(c)*l*.15,t,n+Math.sin(c)*l*.15],r*3),this.pv.set([Math.cos(c)*l,.6+Math.random()*s*.5,Math.sin(c)*l],r*3),this.pd.set([1,i*(.6+Math.random()*.8),o,Math.random()],r*4),this.pr[r]=1/(a*(.7+Math.random()*.6))}}lamp(e,t,n,r,i){let a=this.lamps[this.lampHead];this.lampHead=(this.lampHead+1)%sO,a.position.set(e,t+3,n),a.color.set(r),a.intensity=i*.45}shatter(e,t,n,r,i,a,o){for(let s=0;s<o;s++){let o=this.bits[this.bitHead];this.debris.setColorAt(this.bitHead,this.c.set(s%3?2761272:a).multiplyScalar(s%3?1:1.8)),this.bitHead=(this.bitHead+1)%rO,o.p.set(e,t,n),o.life=1.1+Math.random(),o.s=.5+Math.random()*1.3,o.v.set((Math.random()-.5)*34+r*.5,7+Math.random()*16,(Math.random()-.5)*34+i*.5)}this.debris.instanceColor.needsUpdate=!0}shock(e,t,n){fS.uShock.value[this.shockHead].set(e,t,0,n),this.shockHead=(this.shockHead+1)%6}beam(e,t,n,r,i,a=.9,o=a,s=1){let c=this.beams[this.beamHead];this.beamHead=(this.beamHead+1)%iO,c.life=1,c.mesh.visible=!0,c.mesh.position.set(e,a,t);let l=Math.hypot(n-e,r-t),u=Math.hypot(l,o-a);c.mesh.rotation.set(-Math.atan2(o-a,l),Math.atan2(n-e,r-t),0,`YXZ`),c.mesh.material.color.set(i).multiplyScalar(2.5),c.mesh.scale.set(s,s,u);for(let s=0;s<u;s+=3){let c=s/u;this.burst(e+(n-e)*c,a+(o-a)*c,t+(r-t)*c,i,1,4,.7,.5)}}update(e,t){for(let e of fS.uShock.value)e.z=Math.min(99,e.z+t);let n=Math.exp(-2.6*t);for(let e=0;e<nO;e++){if(this.sl[e*2]<=0)continue;this.sl[e*2]-=t;let r=e*3;this.sv[r]*=n,this.sv[r+2]*=n,this.sv[r+1]-=16*t,this.sp[r]+=this.sv[r]*t,this.sp[r+2]+=this.sv[r+2]*t,this.sp[r+1]+=this.sv[r+1]*t,this.sp[r+1]<.05&&(this.sp[r+1]=.05,this.sv[r+1]*=-.45)}for(let e of this.lamps)e.intensity=e.intensity<1?0:e.intensity*Math.exp(-t*7);let r=Math.exp(-1.8*t);for(let e=0;e<oO;e++){if(this.pd[e*4]<=0)continue;this.pd[e*4]-=t*this.pr[e];let n=e*3;this.pv[n]*=r,this.pv[n+1]*=r,this.pv[n+2]*=r,this.pp[n]+=this.pv[n]*t,this.pp[n+1]+=this.pv[n+1]*t,this.pp[n+2]+=this.pv[n+2]*t}this.puffs.geometry.getAttribute(`position`).needsUpdate=!0,this.puffs.geometry.getAttribute(`data`).needsUpdate=!0;for(let e of[`position`,`color`,`life`])this.points.geometry.getAttribute(e).needsUpdate=!0;this.bits.forEach((e,n)=>{e.life<=0||(e.life-=t,e.v.y-=30*t,e.p.addScaledVector(e.v,t),e.p.y<.2&&(e.p.y=.2,e.v.y*=-.4,e.v.x*=.7,e.v.z*=.7),e.r.x+=e.v.z*t*.3,e.r.z+=e.v.x*t*.3,this.o.position.copy(e.p),this.o.rotation.copy(e.r),this.o.scale.setScalar(e.life>0?e.s*Math.min(1,e.life*2):0),this.o.updateMatrix(),this.debris.setMatrixAt(n,this.o.matrix))}),this.debris.instanceMatrix.needsUpdate=!0;for(let e of this.beams)e.life<=0||(e.life-=t*3.2,e.mesh.visible=e.life>0,e.mesh.scale.x=e.mesh.scale.y=Math.max(.01,e.life*e.life*1.6),e.mesh.material.opacity=Math.max(0,e.life));let i=0,a=0,o=0,s=0,c=0;for(let t of e.projectiles){let n=L[t.kind];if(t.kind===`forcefield`)continue;if(t.kind===`railgun`){let r=this.ties[s++],i=e.skiffs[t.owner],a=e.skiffs[t.target];if(!r||!i||!a)continue;this.va.set(i.x+Math.sin(i.heading)*2,i.y+1.1,i.z+Math.cos(i.heading)*2),this.vb.set(a.x,a.y+1.1,a.z);let o=this.va.distanceTo(this.vb),c=.8+Math.random()*.5;for(let[e,t]of[[r.core,.11],[r.glow,.55]])e.visible=!0,e.position.copy(this.va).lerp(this.vb,.5),e.quaternion.setFromUnitVectors(dO,this.vd.copy(this.vb).sub(this.va).normalize()),e.scale.set(t*c,o,t*c);Math.random()<.6&&this.burst(a.x,a.y+1.1,a.z,n.color,3,9,1.1,.3),Math.random()<.2&&this.lamp(a.x,a.y+1.2,a.z,n.color,300);continue}if(t.kind===`shockwave`){let e=this.waves[o++];if(!e)continue;let r=Math.min(1,t.age/n.life),i=Math.max(.5,n.blast*r),a=1-r*.6;e.rings.forEach((e,n)=>{let o=i-n*uO*(.4+r*.6);e.visible=o>.5,e.position.set(t.x,t.y+.02*n,t.z),e.scale.setScalar(Math.max(.5,o)),e.material.opacity=a*(n?.55*(1-n/lO):1)*(.85+.15*Math.sin(t.age*30+n))}),e.wall.visible=!0,e.wall.position.set(t.x,t.y-.2,t.z),e.wall.scale.set(i,2.8*(1-r*.5),i),e.wall.material.opacity=.4*a;continue}if(t.kind===`ring`){if(c>=this.rings.count)continue;let r=Math.min(1,t.age*6),i=F.ringR*(.55+.45*r)*(1+.08*Math.sin(t.age*40));this.o.position.set(t.x,t.y,t.z),this.o.rotation.set(0,Math.atan2(t.vx,t.vz),t.age*6),this.o.scale.setScalar(i),this.o.updateMatrix(),this.rings.setMatrixAt(c,this.o.matrix),this.rings.setColorAt(c++,this.c.set(e.skiffs[t.owner].color).lerp(new q(n.color),.5).multiplyScalar(1.3));continue}if(t.kind===`burr`){if(a>=this.mines.count)continue;this.o.position.set(t.x,.9+Math.sin(t.age*3)*.15,t.z),this.o.rotation.set(t.age,t.age*1.4,0),this.o.scale.setScalar(Math.min(1,t.age*5)*(1+(Math.sin(t.age*9)>.6?.25:0))),this.o.updateMatrix(),this.mines.setMatrixAt(a,this.o.matrix),this.mines.setColorAt(a++,this.c.set(e.skiffs[t.owner].color).multiplyScalar(2));continue}if(i>=aO)continue;let r=t.kind===`seeker`;this.o.position.set(t.x,t.y,t.z),this.o.rotation.set(0,Math.atan2(t.vx,t.vz),0),this.o.scale.set(r?1.9:.8,r?1.9:.8,r?3.6:6),this.o.updateMatrix(),this.shots.setMatrixAt(i,this.o.matrix),this.shots.setColorAt(i++,this.c.set(t.kind===`pulse`?e.skiffs[t.owner].color:n.color).lerp(new q(0xffffff),.3).multiplyScalar(2.2)),r&&(this.burst(t.x,t.y,t.z,n.color,1,2.5,1.1,.45),this.puff(t.x,t.y,t.z,1,.5,.7,0,.6))}for(;s<this.ties.length;s++)this.ties[s].core.visible=this.ties[s].glow.visible=!1;for(;o<this.waves.length;o++){for(let e of this.waves[o].rings)e.visible=!1;this.waves[o].wall.visible=!1}for(;i<aO;i++)this.shots.setMatrixAt(i,cO);for(;a<this.mines.count;a++)this.mines.setMatrixAt(a,cO);for(;c<this.rings.count;c++)this.rings.setMatrixAt(c,cO);for(let e of[this.shots,this.mines,this.rings])e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}clear(){this.sl.fill(0),this.pd.fill(0);for(let e of this.lamps)e.intensity=0;this.bits.forEach((e,t)=>{e.life=0,this.debris.setMatrixAt(t,cO)}),this.debris.instanceMatrix.needsUpdate=!0;for(let e of this.beams)e.life=0,e.mesh.visible=!1}},pO=class{scene=new um;camera=new y4(32,1,.1,80);on=!1;stands;t=0;pair=0;constructor(){let e=new Y(new e0(40,64).rotateX(-Math.PI/2),new c2({color:1380639,roughness:.34,metalness:.5}));e.receiveShadow=!0,this.scene.background=new q(722452),this.scene.fog=new lm(722452,20,46),this.scene.environmentIntensity=1.1;let t=new x4(0xf2f0ff,1150,50,.75,.8);t.position.set(6,11,8),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.bias=-4e-4,t.shadow.normalBias=.03;let n=new E4(0xc9bbff,3.2);n.position.set(-7,5,-8),this.scene.add(e,t,t.target,n,new s4(0xaab2e0,2103852,1.1)),this.stands=[0,1].map(()=>{let e=new K,t=new vg,n=new Y(new t0(2.8,2.9,.16,72),new c2({color:2367535,roughness:.45,metalness:.7}));n.position.y=.08,n.receiveShadow=!0;let r=new Y(new Cy(2.86,.025,8,96).rotateX(Math.PI/2),t);return r.position.y=.14,e.add(n,r),this.scene.add(e),{root:e,ring:t,key:``,view:null,skiff:null,age:0}}),this.camera.layers.enable(5)}show(e){this.on=e.length>0,this.stands.forEach((t,n)=>{let r=e[n],i=r?`${r.hull}|${r.color}`:``;t.key!==i&&(t.view?.dispose(),t.view=null,t.key=i,r&&(t.skiff=mi({seed:1,mode:`practice`,arena:0,goal:1,players:[{name:``,hull:r.hull,bot:!1}]}).skiffs[0],t.skiff.speed=t.skiff.invuln=0,t.view=new iE(r.hull,r.color),t.view.root.position.y=.16,t.view.root.rotation.y=.6,t.ring.color.set(r.color).multiplyScalar(1.6),t.age=0,t.root.add(t.view.root)))}),e.length&&(this.want=e.length-1)}want=0;update(e,t,n){this.t+=e,this.pair+=(this.want-this.pair)*(1-Math.exp(-e*8));let r=this.pair,[i,a]=this.stands;i.root.position.set(-1.1*r,0,2.6*r),a.root.position.set(1.3,0,-3.6),a.root.visible=!!a.view;for(let t of this.stands)t.view&&t.skiff&&(t.age+=e,t.skiff.steer=Math.sin(this.t*.8)*.6,t.root.rotation.y=this.t*.35+(t===a?.5:0),t.view.root.scale.setScalar(1-.25*Math.exp(-t.age*14)),t.view.update(e,t.skiff,this.t));let o=this.camera,s=t>900&&t>n,c=(s?Math.max(1,1.75/(t/n)):1.5)*(13+6*r);o.position.set(0,3.4+5*r,c),o.lookAt(0,.85,0),o.aspect=t/n,o.setViewOffset(t,n,s?-t*.255:0,s?0:n*.35,t,n)}},mO=3e3,hO=class{mesh;pos=new Float32Array(mO*12);data=new Float32Array(mO*16);col=new Float32Array(mO*12);n=0;colors;constructor(e){this.colors=e.skiffs.map(e=>{let t=new q(e.color);return t.multiplyScalar(Math.min(1,.55/(t.r*.3+t.g*.5+t.b*.2)))});let t=new og;t.setAttribute(`position`,new _h(this.pos,3).setUsage(ed)),t.setAttribute(`data`,new _h(this.data,4).setUsage(ed)),t.setAttribute(`color`,new _h(this.col,3).setUsage(ed));let n=new Uint32Array(mO*6);for(let e=0;e<mO;e++)n.set([0,1,2,0,2,3].map(t=>t+e*4),e*6);t.setIndex(new _h(n,1)),this.mesh=new Y(t,new o2({uniforms:{...fS},transparent:!0,depthWrite:!1,side:2,vertexColors:!0,vertexShader:`
        attribute vec4 data; varying vec4 vD; varying vec3 vC;
        void main() { vD = data; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uTime; varying vec4 vD; varying vec3 vC;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          // Television static: coarse grains that re-roll many times a second, tinted by the owner.
          vec2 cell = floor(vec2(vD.x * 5.0, vD.y * 12.0));
          float frame = floor(uTime * 30.0);
          float n = hash(cell + frame * 1.37), m = hash(cell * 1.91 + frame * 2.13 + 11.0);
          float grain = n * n;
          // A few grains flare white, like snow on a dead channel.
          float snow = step(.92, m);
          // Soft at the very top and bottom, so it reads as a sheet of noise, not a framed panel.
          float body = smoothstep(.0, .12, vD.y) * smoothstep(1.0, .82, vD.y);
          float fresh = exp(-vD.w * 5.0);
          float dying = smoothstep(0.0, .22, vD.z);
          // While it wipes away it breaks up grain by grain.
          float left = mix(step(.55, m), 1.0, dying);
          vec3 c = vC * (.22 + grain * 1.7) + vec3(1.0) * (snow * .55 + fresh * .5);
          gl_FragColor = vec4(c, clamp(.22 + grain * .6 + snow * .3, 0.0, 1.0) * body * left * (.35 + .65 * dying));
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}quad(e,t,n,r,i,a,o,s,c,l,u){if(this.n>=mO)return;let d=pe.height*Math.min(1,.25+l*4)*Math.min(1,.5+u*6),f=this.n++;this.pos.set([t,n,r,i,a,o,i,a+d,o,t,n+d,r],f*12),this.data.set([s,0,l,u,s+c,0,l,u,s+c,1,l,u,s,1,l,u],f*16);for(let t=0;t<4;t++)this.col.set([e.r,e.g,e.b],f*12+t*3)}update(e,t){this.n=0;for(let t of e.wakes){let n=Math.hypot(t.bx-t.ax,t.bz-t.az);this.quad(this.colors[t.owner],t.ax,t.ay??0,t.az,t.bx,t.by??0,t.bz,t.d,n,Math.min(1,(t.dies-e.time)/.35),e.time-t.born)}let n=Cn(e.config);for(let r of e.skiffs){if(!r.alive||!r.laying)continue;let e=t[r.id],i=e.x-Math.sin(e.h)*I.tail,a=e.z-Math.cos(e.h)*I.tail;this.quad(this.colors[r.id],r.wx,H(n,r.wx,r.wz),r.wz,i,H(n,i,a),a,r.wakeDist,Math.hypot(i-r.wx,a-r.wz),1,0)}let r=this.mesh.geometry;r.setDrawRange(0,this.n*6);for(let[e,t]of[[`position`,12],[`data`,16],[`color`,12]]){let n=r.getAttribute(e);n.clearUpdateRanges(),n.addUpdateRange(0,this.n*t),n.needsUpdate=!0}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},gO=.6,_O=1.05,vO=27.8,yO=[{ratio:1,mirror:0,shadow:0},{ratio:1.5,mirror:.5,shadow:2048},{ratio:2,mirror:.75,shadow:4096}];function bO(e,t){e.updateMatrixWorld();let n=e.matrixWorld.elements;t.matrix.set(-n[0],n[4],n[8],n[12],n[1],-n[5],-n[9],-n[13],-n[2],n[6],n[10],n[14],0,0,0,1),t.matrixAutoUpdate=!1,t.updateMatrixWorld(!0),t.projectionMatrix.copy(e.projectionMatrix);let r=new ug(new G(0,1,0),.02).applyMatrix4(t.matrixWorldInverse),i=new bf(r.normal.x,r.normal.y,r.normal.z,r.constant),a=t.projectionMatrix.elements,o=new bf((Math.sign(i.x)+a[8])/a[0],(Math.sign(i.y)+a[9])/a[5],-1,(1+a[10])/a[14]);i.multiplyScalar(2/i.dot(o)),a[2]=i.x,a[6]=i.y,a[10]=i.z+1,a[14]=i.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}var xO=class extends n9{stage;mirror=new Sf(4,4,{type:hc,generateMipmaps:!0,minFilter:sc});cam=new y4;scale=.5;calls=0;triangles=0;constructor(e){super(),this.stage=e,this.needsSwap=!1}render(e,t,n){let{cams:r,scene:i}=this.stage.shot,a=this.stage.previewing?0:this.scale,o=Math.floor(n.width/r.length);e.shadowMap.needsUpdate=!0,this.calls=this.triangles=0;let s=()=>{this.calls+=e.info.render.calls,this.triangles+=e.info.render.triangles};fS.tMirror.value=this.mirror.texture,fS.uMirror.value=+(a>0),r.forEach((t,c)=>{a>0&&(this.mirror.setSize(Math.max(4,Math.floor(o*a)),Math.max(4,Math.floor(n.height*a))),bO(t.camera,this.cam),e.setRenderTarget(this.mirror),e.clear(),e.render(i,this.cam),s());let l=c===r.length-1?n.width-c*o:o;fS.uView.value.set(c*o,0,l,n.height),n.viewport.set(c*o,0,l,n.height),n.scissor.copy(n.viewport),n.scissorTest=!0,e.setRenderTarget(n),e.clear(),e.render(i,t.camera),s()}),n.viewport.set(0,0,n.width,n.height),n.scissor.copy(n.viewport),n.scissorTest=!1}},SO={uniforms:{tDiffuse:{value:null},uTime:{value:0},uViews:{value:1},uRush:{value:new W},uHit:{value:new W},uInk:{value:0},uPx:{value:new W(1/1280,1/720)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uViews, uInk; uniform vec2 uRush, uHit, uPx; varying vec2 vUv;
    float h21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
    void main() {
      float v = min(floor(vUv.x * uViews), uViews - 1.0); vec2 q = vec2(vUv.x * uViews - v, vUv.y), d = q - vec2(.5, .52);
      float rush = v < .5 ? uRush.x : uRush.y, hit = v < .5 ? uHit.x : uHit.y, r = dot(d, d);
      vec3 col = vec3(0.0); float amt = rush * smoothstep(.05, .5, r) * .11;
      #define AT(o) texture2D(tDiffuse, vec2((clamp(o, .002, .998).x + v) / uViews, clamp(o, .002, .998).y))
      if (amt > .0005) { for (int i = 0; i < 7; i++) col += AT(q - d * amt * float(i) / 6.0).rgb; col /= 7.0; } else col = AT(q).rgb;
      float ca = (hit * .012 + rush * .0025) * r * 2.0;
      if (ca > .0002) { col.r = mix(col.r, AT(q + d * ca).r, .8); col.b = mix(col.b, AT(q - d * ca).b, .8); }
      if (uInk > .5) {
        // E-ink: brightness only, lifted and flattened the way a reflective screen shows it, in sixteen steps.
        vec2 o = uPx * vec2(uViews, 1.0) * 1.2;
        #define L(p) dot(AT(p).rgb, vec3(.3, .59, .11))
        float lum = dot(col, vec3(.3, .59, .11));
        float gx = L(q + vec2(o.x, 0.0)) - L(q - vec2(o.x, 0.0)), gy = L(q + vec2(0.0, o.y)) - L(q - vec2(0.0, o.y));
        float edge = smoothstep(.06, .22, length(vec2(gx, gy)) / (lum + .25));
        float g = pow(clamp(lum * 1.12, 0.0, 1.0), .78);
        g = floor(g * 15.0 + h21(gl_FragCoord.xy) * .9) / 15.0;
        vec3 paper = vec3(.86, .85, .81), ink = vec3(.12, .12, .13);
        // Paper: faint fibre and a little tooth, the same every frame (a page does not flicker).
        float fibre = vn(gl_FragCoord.xy * vec2(.9, .08)) * .5 + vn(gl_FragCoord.xy * .35) * .5;
        vec3 c = mix(ink, paper, g) * (.97 + fibre * .05);
        c = mix(c, ink, edge * .85);
        gl_FragColor = vec4(c, 1.0);
        return;
      }
      col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, 1.06);
      col *= 1.0 - smoothstep(.12, .62, r) * .5;
      col += (fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .022;
      gl_FragColor = vec4(col, 1.0);
    }`},CO=class{scene=new um;renderer;cams=[new pD(-1)];poses=[];drift=[];ballPose;ballDrift={x:0,y:0,z:0,h:0};shake=1;views;composer;grade=new o9(SO);key=new E4(0xdfe6ff,1.7);rim=new E4(0xffffff,1.5);sky=new s4(0x9fa8d8,1314840,.4);env;fx=new fO;burning=new _D;spots=new CD;beams=new hT;hullBox=[];holes=new nD;fields=new fD;burrows=new wT;rays=new tE;clones=new oE;spins=new cE;whips=new pE;tunnels=new hE;raids=new bE;tornadoes=new SE;flashBeams=new TE;rise=[];dive=[];vr;showroom=new pO;arena;built=new Map;wakes;ball;vehicles=[];floor;tilt=[];detail=1;sprayT=0;scale=1;slow=0;tried=0;settled=!1;count=0;constructor(e){this.renderer=new e9({antialias:!1,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.15,this.renderer.autoClear=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType(`local`),this.renderer.xr.setFramebufferScaleFactor(.85),this.renderer.xr.addEventListener(`sessionstart`,()=>{this.renderer.xr.setFoveation(1),this.key.castShadow=!1}),this.renderer.xr.addEventListener(`sessionend`,()=>{this.vr.hide(),this.setDetail(this.detail)}),e.appendChild(this.renderer.domElement),this.composer=new l9(this.renderer,new Sf(innerWidth,innerHeight,{type:hc,samples:4})),this.views=new xO(this),this.composer.addPass(this.views),this.composer.addPass(new p9(new W(innerWidth,innerHeight),.38,.6,.9)),this.composer.addPass(new d9),this.composer.addPass(this.grade),this.key.position.set(55,95,38),this.key.castShadow=!0,Object.assign(this.key.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:10,far:260}),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.05,this.rim.position.set(-60,30,-70),this.scene.add(this.sky,this.key,this.rim,this.fx.root,this.burning.root,this.spots.root,this.beams.root,this.holes.root,this.fields.root,this.burrows.root,this.rays.root,this.clones.root,this.spins.root,this.whips.root,this.tunnels.root,this.raids.root,this.tornadoes.root,this.flashBeams.root),this.vr=new tO(this.scene),addEventListener(`resize`,()=>this.resize()),this.setDetail(1)}pace(e){if(e<=0||e>.09||document.hidden){this.slow=this.count=0;return}if(this.slow+=e,++this.count<60)return;let t=this.slow/this.count;if(this.slow=this.count=0,this.tried){let e=t<this.tried*.95;if(this.tried=0,!e){this.settled=!0,this.scale=Math.min(1,this.scale+.12),this.setDetail(this.detail,!1);return}}t>.019&&this.scale>.6&&!this.settled&&(this.tried=t,this.scale=Math.max(.6,this.scale-.12),this.setDetail(this.detail,!1))}setDetail(e,t=!0){let n=yO[e];t&&(this.scale=1,this.tried=0,this.settled=!1),this.detail=e,this.renderer.setPixelRatio(Math.min(devicePixelRatio,n.ratio)*this.scale),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.views.scale=n.mirror,this.key.castShadow=n.shadow>0,n.shadow&&this.key.shadow.mapSize.x!==n.shadow&&(this.key.shadow.mapSize.set(n.shadow,n.shadow),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.resize()}resize(){this.renderer.setSize(innerWidth,innerHeight),this.composer.setSize(innerWidth,innerHeight),this.grade.uniforms.uPx.value.set(1/innerWidth,1/innerHeight),this.cams.forEach((e,t)=>{e.camera.aspect=innerWidth/this.cams.length/innerHeight,e.camera.updateProjectionMatrix(),e.camera.layers.enable(5),e.camera.layers.enable(10+t)})}load(e,t){let n=Cn(e.config);this.arena&&this.arena.arena!==n&&this.arena.root.removeFromParent(),this.wakes?.dispose(),this.vehicles.forEach(e=>e.dispose()),this.fx.clear(),this.burning.clear(),this.beams.clear(),this.holes.clear(),this.fields.clear(),this.burrows.clear(),this.rays.clear(),this.clones.clear(),this.spins.clear(),this.whips.clear(),this.tunnels.clear(),this.raids.clear(),this.tornadoes.clear(),this.flashBeams.clear(),this.rise=[],this.dive=[],this.ball?.dispose(),this.ball=this.ballPose=void 0,this.floor=n,this.tilt=e.skiffs.map(()=>0),this.grade.uniforms.uInk.value=+(n.theme===`paper`);let r=n.reach+25,i=Math.max(3.2,r/190);Object.assign(this.key.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:10,far:Math.max(1100,r*3)}),this.key.position.set(55,95,38).multiplyScalar(i),this.key.shadow.camera.updateProjectionMatrix();let a=this.build(n);this.arena=a.view,this.env=a.env,this.arena.show(),this.scene.environment=this.showroom.scene.environment=this.env.texture,this.scene.environmentIntensity=.75;let o=n.theme===`namib`,s=n.theme===`crown`;this.key.color.set(o?0xfff2dc:s?0xffcf96:0xdfe6ff),this.key.intensity=o?3.1:s?2.5:1.7,this.sky.color.set(o?9418495:s?0xa9b8e6:0x9fa8d8),this.sky.groundColor.set(o?9071178:s?8016438:1314840),this.sky.intensity=o?1.1:s?.95:.4,this.scene.fog=new cm(new q(o?0x9fb4cc:s?0xc98f5e:n.haze).multiplyScalar(o?.7:s?.55:.8),o?8e-4:s?28e-5:.0021),this.rim.color.set(n.tint).lerp(new q(0xffffff),.25),this.wakes=new hO(e),this.vehicles=e.skiffs.map(e=>new iE(e.hull,e.color)),this.drift=e.skiffs.map(()=>({x:0,y:0,z:0,h:0})),this.spots.load(e),e.ball&&(this.ball=new sT(e.config.mode),this.scene.add(this.ball.root)),this.ballDrift={x:0,y:0,z:0,h:0},this.scene.add(this.arena.root,this.wakes.mesh,...this.vehicles.map(e=>e.root)),this.cams=(t.length?t:[-1]).map(e=>new pD(e));let c=Math.max(3e3,n.reach*2+2600);for(let e of[...this.cams.map(e=>e.camera),this.vr.camera])e.far=c,e.updateProjectionMatrix();this.grade.uniforms.uViews.value=this.shot.cams.length,this.resize()}build(e){let t=this.built.get(e);return t||(t={view:new iT(e),env:tC(this.renderer,e)},this.built.set(e,t)),t}ready(e){return this.built.has(e)}prepare(e){this.build(e)}keepOnly(e){for(let[t,n]of this.built)t===this.arena?.arena||e.includes(t)||(n.view.dispose(),n.env.dispose(),this.built.delete(t))}preview(e){this.showroom.show(e),this.grade.uniforms.uViews.value=this.shot.cams.length}get previewing(){return this.showroom.on}get shot(){return this.showroom.on?{scene:this.showroom.scene,cams:[this.showroom]}:this}renderPreview(e){this.showroom.update(e,innerWidth,innerHeight);let t=this.grade.uniforms;t.uTime.value+=e,t.uHit.value.set(0,0),t.uRush.value.set(0,0),this.composer.render(e)}trauma(e,t,n,r=-1){this.cams.forEach((i,a)=>{if(i.target<0||r>=0&&i.target!==r)return;let o=this.poses[i.target],s=r>=0?n:o?n*Math.max(0,1-Math.hypot(o.x-e,o.z-t)/60):0;i.addTrauma(s);let c=this.grade.uniforms.uHit.value;s>.2&&c.setComponent(a,Math.min(1,c.getComponent(a)+s))})}handle(e,t){let n=this.fx,r=this.floor,i=t=>t.id!==void 0&&e.skiffs[t.id]?e.skiffs[t.id].y:r?H(r,t.x,t.z):0;for(let a of t)if(!(`id`in a&&a.type!==`burrow`&&a.type!==`erupt`&&a.type!==`death`&&this.hidden(e,a.id)))switch(a.type){case`burrow`:{let e=i(a);this.dive[a.id]=0,n.puff(a.x,e+.5,a.z,6,1.4,.9,0,4),n.shock(a.x,a.z,.3);break}case`erupt`:{let t=r?H(r,a.x,a.z):0,i=e.skiffs[a.id].color;this.rise[a.id]=1,n.burst(a.x,t+1,a.z,0x9a7a52,160,34,1.8,1.1),n.burst(a.x,t+1.5,a.z,i,70,26,1.4,.8),n.burst(a.x,t+2,a.z,0xffffff,30,20,1.6,.3),n.puff(a.x,t+1,a.z,22,3.4,1.6,.2,10),n.puff(a.x,t+3,a.z,10,2.6,2.4,0,6),n.lamp(a.x,t+3,a.z,i,2400),n.shock(a.x,a.z,2),n.shock(a.x,a.z,1.2),this.trauma(a.x,a.z,.8),this.trauma(a.x,a.z,.5,a.id);break}case`rayOn`:{let t=i(a),r=e.skiffs[a.id].color;n.burst(a.x,t+.5,a.z,r,50,18,1.2,.6),n.puff(a.x,t+.4,a.z,10,1.6,1,0,6),n.lamp(a.x,t+2,a.z,r,1500),n.shock(a.x,a.z,.8),this.trauma(a.x,a.z,.3,a.id);break}case`flash`:{let t=e.skiffs[a.id],r=this.poses[a.id]??{x:a.x,y:t.y,z:a.z,h:t.heading};this.flashBeams.fire(e,a.id,a.hit),n.burst(r.x,r.y+2.2,r.z,0xffffff,120,40,1.6,.5),n.lamp(r.x,r.y+3,r.z,0xffffff,5e3),n.shock(a.x,a.z,2.5),this.trauma(a.x,a.z,.5);for(let e of a.hit)this.trauma(a.x,a.z,.6,e);break}case`twistOn`:{let e=i(a);n.puff(a.x,e+1,a.z,16,2.4,1.4,0,9),n.burst(a.x,e+1,a.z,0xcab89a,50,20,1.2,.6),n.shock(a.x,a.z,1),this.trauma(a.x,a.z,.4);break}case`raidOn`:{let t=i(a),r=e.skiffs[a.id].color;n.burst(a.x,t+1.5,a.z,r,40,18,1.2,.5),n.lamp(a.x,t+3,a.z,r,1200);break}case`raidWave`:this.cams.forEach(e=>e.addTrauma(.55));break;case`vacuumOn`:case`vacuumOff`:{let t=e.skiffs[a.id],r=i(a),o=a.x-Math.sin(t.heading)*3.2,s=a.z-Math.cos(t.heading)*3.2;n.puff(o,r+1,s,10,1.6,.9,0,5),n.burst(o,r+1,s,0xbfe6ff,30,14,1,.4),a.type===`vacuumOn`&&this.trauma(a.x,a.z,.3,a.id);break}case`whipOn`:{let e=i(a);n.puff(a.x,e+.4,a.z,8,1.4,1,0,5);break}case`whipThrow`:{let e=i(a);n.puff(a.x,e+.6,a.z,12,2,1.2,0,7),n.shock(a.x,a.z,.6),this.trauma(a.x,a.z,.35,a.at);break}case`spinOn`:case`spinOff`:{let t=i(a),r=e.skiffs[a.id].color;n.burst(a.x,t+1.6,a.z,r,40,16,1.1,.4),n.lamp(a.x,t+2,a.z,r,900),a.type===`spinOn`&&(n.shock(a.x,a.z,.8),this.trauma(a.x,a.z,.35,a.id));break}case`clonesOn`:case`clonesOff`:{let e=i(a);for(let t of[65520,0xff2bd6])n.burst(a.x,e+1,a.z,t,30,14,1,.35);n.lamp(a.x,e+1.5,a.z,0x9f7bff,700),a.type===`clonesOn`&&this.trauma(a.x,a.z,.2,a.id);break}case`fansOn`:{let t=e.skiffs[a.id],r=i(a),o=a.x-Math.sin(t.heading)*2.4,s=a.z-Math.cos(t.heading)*2.4;n.burst(o,r+1.6,s,t.color,40,16,1.1,.5),n.lamp(o,r+2,s,t.color,900),this.trauma(a.x,a.z,.25,a.id);break}case`rayOff`:n.burst(a.x,i(a),a.z,e.skiffs[a.id].color,20,8,1,.5);break;case`eject`:n.burst(a.x,1.2+i(a),a.z,0xff8a2a,40,14,1.2,.7),n.puff(a.x,1.5+i(a),a.z,6,1.4,1.4,.8,4);break;case`mercy`:{let e=r?H(r,a.x,a.z):0;n.burst(a.x,e+1.2,a.z,0xffffff,50,20,1.2,.6),n.burst(a.x,e+1.2,a.z,0xff6a2a,40,12,1.4,.8),n.puff(a.x,e+1.4,a.z,10,1.8,1.6,.3,5),n.lamp(a.x,e+2,a.z,0xffffff,900),n.shock(a.x,a.z,.5),this.trauma(a.x,a.z,.3,a.by);break}case`burnout`:{let e=r?H(r,a.x,a.z):0;n.puff(a.x,e+1,a.z,12,1.6,2.2,.1,6),n.burst(a.x,e+.8,a.z,0xff5a14,18,6,.9,.6);break}case`roundStart`:n.clear(),this.burning.clear(),this.beams.clear(),this.holes.clear(),this.cams.forEach(e=>e.snap());for(let e of[...this.drift,this.ballDrift])e.x=e.y=e.z=e.h=0;break;case`escape`:{let t=this.poses[a.id],n=this.vehicles[a.id];if(t&&this.beams.start(a.id,t.x,t.y,t.z,t.h,this.tilt[a.id]??0,e.skiffs[a.id].color),n){let{position:e,rotation:t}=n.root,r=[e.clone(),t.clone()];e.set(0,0,0),t.set(0,0,0),n.root.updateMatrixWorld(!0),this.hullBox[a.id]=new Tm().setFromObject(n.root),e.copy(r[0]),t.copy(r[1]),n.root.updateMatrixWorld(!0)}break}case`spawn`:n.burst(a.x,1+i(a),a.z,e.skiffs[a.id].color,40,20),n.shock(a.x,a.z,.6),n.lamp(a.x,3+i(a),a.z,e.skiffs[a.id].color,400),this.cams.forEach(e=>e.target===a.id&&e.snap());break;case`fire`:{let t=L[a.kind],r=a.kind===`pulse`?e.skiffs[a.id].color:t.color;n.burst(a.x,.9+i(a),a.z,r,a.kind===`pulse`?3:14,9,.8,.25),a.echo||this.vehicles[a.id].kick(),a.kind!==`pulse`&&(n.puff(a.x,1+i(a),a.z,4,.7,.8,.4,3),n.lamp(a.x,1.5+i(a),a.z,r,260),this.trauma(a.x,a.z,.22,a.id));break}case`beam`:n.beam(a.ax,a.az,a.bx,a.bz,L.lance.color),n.lamp((a.ax+a.bx)/2,2,(a.az+a.bz)/2,L.lance.color,700);break;case`hit`:if(this.vehicles[a.id].flash=1,a.amount>2&&(n.burst(a.x,1+i(a),a.z,0xffe2b0,12,16,.8,.4),this.trauma(a.x,a.z,Math.min(.5,.1+a.amount/90),a.id)),a.by>=0&&a.by!==a.id&&a.amount>2){let e=Math.min(2,1+a.amount/40),t=1.3+i(a),r=()=>(Math.random()-.5)*1.2;n.puff(a.x+r(),t,a.z+r(),Math.round(4+e*2),2*e,.5,1,3.5*e),n.puff(a.x,t+.6,a.z,2,1.6*e,.9,.2,2.5),n.burst(a.x,t,a.z,0xff9a3a,Math.round(22*e),16*e,1.6,.5),n.burst(a.x,t,a.z,0xffffff,10,8,2.2,.2),n.lamp(a.x,t,a.z,0xff8a3a,600*e)}break;case`death`:{let t=e.skiffs[a.id];if(a.cause===`fall`){let e=this.poses[a.id];e&&this.holes.fall(a.id,e,this.tilt[a.id]??0),n.puff(a.x,1,a.z,12,2.2,1.6,.3,8),n.lamp(a.x,-4,a.z,0xff5a20,1400),this.trauma(a.x,a.z,.4,a.id);break}n.burst(a.x,1+i(a),a.z,t.color,120,42,1.4,1.1),n.burst(a.x,1+i(a),a.z,0xffc070,90,30,1.2,.9),n.puff(a.x,1.2+i(a),a.z,18,2.6,1,1,9),n.puff(a.x,1.5+i(a),a.z,14,3.2,3.2,.01,6),n.lamp(a.x,3+i(a),a.z,0xffa050,2600),n.shatter(a.x,1,a.z,t.vx,t.vz,t.color,34),n.shock(a.x,a.z,1.6),this.trauma(a.x,a.z,.75),this.trauma(a.x,a.z,.6,a.id);break}case`explode`:n.burst(a.x,1+i(a),a.z,L[a.kind].color,60,30,1.2,.8),n.puff(a.x,1+i(a),a.z,12,1.9,.9,1,7),n.puff(a.x,1+i(a),a.z,6,2.2,2,.01,4),n.lamp(a.x,2.5+i(a),a.z,L[a.kind].color,1500),n.shock(a.x,a.z,1.1),this.trauma(a.x,a.z,.5);break;case`breakWake`:n.burst(a.x,1.2+i(a),a.z,e.skiffs[a.owner].color,Math.min(50,8+a.n*5),15,1,.7);break;case`fizzle`:n.burst(a.x,.9+i(a),a.z,e.skiffs[a.owner].color,5,10,.7,.25);break;case`crash`:n.burst(a.x,.8+i(a),a.z,0xffd9a0,34,24,.9,.5),n.puff(a.x,.8+i(a),a.z,5,1.2,1.1,0,4),n.lamp(a.x,1.5+i(a),a.z,0xffc080,500),n.shock(a.x,a.z,.5),this.trauma(a.x,a.z,.45,a.id);break;case`scrape`:n.burst(a.x,.6+i(a),a.z,0xffd080,3,14,.6,.35),this.trauma(a.x,a.z,.035,a.id);break;case`dodge`:n.puff(a.x,1.5+i(a),a.z,8,1,.6,.3,8),n.shock(a.x,a.z,.3),this.trauma(a.x,a.z,.15,a.id);break;case`touch`:n.burst(a.x,e.ball?.y??1,a.z,e.skiffs[a.id].color,Math.min(30,6+a.force*.5),14,.9,.4),this.trauma(a.x,a.z,Math.min(.4,a.force/120),a.id);break;case`kick`:n.burst(a.x,e.ball?.y??1,a.z,e.skiffs[a.id].color,34,24,1.1,.5),n.lamp(a.x,2+i(a),a.z,e.skiffs[a.id].color,500),n.shock(a.x,a.z,.6),this.vehicles[a.id].kick(),this.trauma(a.x,a.z,.32,a.id);break;case`catch`:n.burst(a.x,2+i(a),a.z,e.skiffs[a.id].color,14,10,.9,.4),n.shock(a.x,a.z,.35);break;case`steal`:n.burst(a.x,2+i(a),a.z,0xffffff,30,22,1,.5),n.shock(a.x,a.z,.6),this.trauma(a.x,a.z,.35,a.id),this.trauma(a.x,a.z,.5,a.from);break;case`bounce`:a.on===`floor`?n.shock(a.x,a.z,Math.min(.5,a.force/60)):n.burst(a.x,e.ball?.y??1,a.z,a.on===`frame`?0xffffff:Cn(e.config).tint,Math.min(40,a.force),16,1,.5);break;case`goal`:{let e=V[a.team].color;this.arena?.field?.flash(a.team);for(let[t,r,i]of[[0,0,160],[-9,7,80],[9,9,80],[0,14,80]])n.burst(a.x+t,a.y+r,a.z,t?0xffffff:e,i,46,1.5,1.5);n.puff(a.x,a.y,a.z,16,2.4,1.2,.6,9),n.lamp(a.x,a.y+2,a.z,e,3e3),n.shock(a.x,a.z,2),n.shock(0,0,1.2),this.cams.forEach(e=>e.addTrauma(.5)),this.trauma(a.x,a.z,.6);break}case`hop`:n.puff(a.x,.3+i(a),a.z,6,.9,.7,0,5);break;case`land`:this.vehicles[a.id].land(),n.puff(a.x,.3+i(a),a.z,8,1,.8,0,7),n.shock(a.x,a.z,.3),this.trauma(a.x,a.z,.14,a.id);break;case`cycle`:if(e.ball)for(let e of this.cams)e.target===a.id&&(e.ballCam=!e.ballCam);break;case`pad`:this.trauma(0,0,.18,a.id);break;case`pickup`:n.burst(a.x,2+i(a),a.z,Se(a.kind).color,36,17,1.1,.6),n.lamp(a.x,2+i(a),a.z,Se(a.kind).color,400),n.shock(a.x,a.z,.4)}}hidden(e,t){return(e.skiffs[t]?.under??0)>0&&!this.cams.some(e=>e.target===t)}pitch(e,t,n,r,i){let a=e.skiffs[t],o=this.floor;if(!o)return 0;if(a.loop>=0){let e=o.loops[a.loop],n=a.loopT-(1-r)*(a.speed/e.r)*N;return this.tilt[t]=-n}let s=Math.sin(n.h),c=Math.cos(n.h),l=H(o,n.x,n.z),u=n.y-l<.35?-Math.atan2(H(o,n.x+s*1.8,n.z+c*1.8)-H(o,n.x-s*1.8,n.z-c*1.8),3.6):-Math.atan2(a.vy,Math.max(a.speed,12))*.7,d=this.tilt[t]+pt(ef.clamp(u,-.6,.6),this.tilt[t])*Math.min(1,i*12);return this.tilt[t]=pt(d,0)}render(e,t,n){fS.uTime.value+=n;let r=fS.uTime.value;fS.uDanger.value+=(+(e.shrink<1)-fS.uDanger.value)*Math.min(1,n*2);let i=Math.exp(-n*11);if(this.poses=e.skiffs.map((e,n)=>{let r=this.drift[n];return r.x*=i,r.y*=i,r.z*=i,r.h*=i,{x:e.px+(e.x-e.px)*t+r.x,y:Math.max(0,e.py+(e.y-e.py)*t+r.y),z:e.pz+(e.z-e.pz)*t+r.z,h:e.pheading+pt(e.heading,e.pheading)*t+r.h}}),e.ball&&this.ball){let r=e.ball,a=this.ballDrift;a.x*=i,a.y*=i,a.z*=i,this.ballPose={x:r.px+(r.x-r.px)*t+a.x,y:Math.max(Ce[e.config.mode].ball.rest,r.py+(r.y-r.py)*t+a.y),z:r.pz+(r.z-r.pz)*t+a.z,h:0},this.ball.update(e,r,this.ballPose,n),n>0&&Math.hypot(r.vx,r.vy,r.vz)>26&&r.holder<0&&this.fx.burst(this.ballPose.x,this.ballPose.y,this.ballPose.z,this.ball.color.getHex(),2,3,1.3,.5)}this.sprayT+=n;let a=this.sprayT>.045;a&&(this.sprayT=0),e.skiffs.forEach((i,o)=>{let s=this.vehicles[o],c=this.poses[o],l=this.beams.pose(o),u=l?void 0:this.holes.pose(o),d=l??u;l&&(this.poses[o]=l.pose);let f=d?d.pose:this.poses[o],p=this.dive[o]??-1,m=p>=0&&i.alive&&i.under>0;s.root.visible=i.alive&&(!i.under||m)||!!d,s.root.position.set(f.x,f.y,f.z),s.root.rotation.order=`YXZ`,s.root.rotation.set(d?d.pitch:this.pitch(e,o,c,t,n),f.h,0);let h=this.rise[o]??0;if(h>0){let e=1-h,t=Math.min(1,e+n/_O),r=vO;if(this.rise[o]=1-t,s.root.position.y+=-4.2+32*t-r*t*t,s.root.rotation.x+=-1.3*(1-t)+.35*Math.sin(Math.PI*t)*t,e<.97&&t>=.97){let e=this.floor?H(this.floor,f.x,f.z):0;this.fx.puff(f.x,e+.6,f.z,14,2.4,1.2,0,7),this.fx.shock(f.x,f.z,.8),this.trauma(f.x,f.z,.45)}}if(m){let e=Math.min(1,p+n/gO),t=this.floor?H(this.floor,f.x,f.z):0;if(this.dive[o]=e>=1?-1:e,p<.55&&e>=.55){let e=this.fx;e.puff(f.x,t+.8,f.z,14,2.2,1.4,0,6),e.burst(f.x,t+.6,f.z,0x9a7a52,50,16,1.3,.7),e.shock(f.x,f.z,.5),this.trauma(f.x,f.z,.3,o)}s.root.position.y=t+12*e-18*e*e,s.root.rotation.x=-.35+1.65*ef.smoothstep(e,.12,.55)}else p>=0&&(this.dive[o]=-1);s.update(n,i,r+o);let g=i.boosting||i.padT>0||i.nitro>0;if(i.alive&&i.shoveT>0&&n>0&&(this.fx.puff(c.x,c.y+.6,c.z,2,1.4,.6,0,3),this.fx.burst(c.x,c.y+.4,c.z,0xffd9a0,3,8,.8,.3)),i.alive&&i.nitro>0&&n>0){let e=c.x-Math.sin(c.h)*2.6,t=c.z-Math.cos(c.h)*2.6;this.fx.burst(e,c.y+.9,t,L.nitro.color,4,6,1.6,.35),this.fx.puff(e,c.y+.8,t,1,1.2,.35,1,2)}a&&i.alive&&!i.under&&i.speed>24&&c.y<.4+(this.floor?H(this.floor,c.x,c.z):0)&&this.fx.puff(c.x-Math.sin(c.h)*2.4,.35,c.z-Math.cos(c.h)*2.4,1,g?1.1:.7,.75,0,g?5:3),o<8&&(fS.uLightPos.value[o].set(c.x,1+c.y,c.z,i.alive&&!i.under?g?1:.65:0),fS.uLightDir.value[o].set(Math.sin(c.h),Math.cos(c.h),c.y,P[i.hull].radius),fS.uLightCol.value[o].set(i.color))});for(let t=e.skiffs.length;t<8;t++)fS.uLightPos.value[t].w=0;if(this.ballPose&&this.ball){let t=this.ballPose;fS.uLightPos.value[7].set(t.x,t.y,t.z,.3),fS.uLightDir.value[7].set(0,1,-1-Math.max(0,t.y-2),Ce[e.config.mode].ball.r),fS.uLightCol.value[7].copy(this.ball.color)}this.arena?.update(e,n),this.wakes?.update(e,this.poses),this.burning.update(e,this.fx,t,n),this.spots.update(e,this.poses,(e,t)=>this.floor?H(this.floor,e,t):0,r),this.beams.update(n,this.fx,this.cams.map(e=>e.target),r),this.holes.update(e,n,this.fx),this.fields.update(e,this.poses,n,this.fx,r),this.flashBeams.update(e,this.poses,n,this.fx),this.tornadoes.update(e,this.floor,t,n,this.fx,r),this.raids.update(e,this.floor,t,n,this.fx,r),this.tunnels.update(e,this.poses,(e,t)=>this.floor?H(this.floor,e,t):0,n,this.fx,r),this.whips.update(e,this.poses,r),this.spins.update(e,this.poses,this.vehicles,(e,t)=>this.floor?H(this.floor,e,t):0,t,n,this.fx,r),this.clones.update(e,this.poses,this.vehicles.map(e=>e.root),this.floor,n,this.fx,r),this.rays.update(e,this.poses,(e,t)=>this.floor?H(this.floor,e,t):0,n,this.fx,r),this.burrows.update(e,this.poses,this.cams.map(e=>(this.dive[e.target]??-1)>=0?-1:e.target),(e,t)=>this.floor?H(this.floor,e,t):0,r),this.fx.update(e,n);let o=this.grade.uniforms;if(o.uTime.value=r,o.uHit.value.multiplyScalar(Math.exp(-n*6)),this.cams.forEach((t,r)=>{let i=this.beams.pose(t.target);t.ride=i&&{...i,box:this.hullBox[t.target]},t.update(e,this.poses,n,this.shake,this.ballPose);let a=e.skiffs[t.target],s=o.uRush.value,c=a?.alive?ef.clamp((a.speed-P[a.hull].speed*1.08)/24,0,1)*this.shake:0;s.setComponent(r,s.getComponent(r)+(c-s.getComponent(r))*Math.min(1,n*6))}),this.renderer.xr.isPresenting){fS.uMirror.value=0;let t=this.cams[0]?.target??-1;this.vr.update(e,e.skiffs[t],this.poses[t],n,this.beams.busy(t),this.beams.whiteness),this.renderer.clear(),this.renderer.render(this.scene,this.vr.camera)}else this.composer.render(n),this.pace(n)}},wO=e=>`#${e.toString(16).padStart(6,`0`)}`,TO=e=>`${Math.floor(Math.ceil(e)/60)}:${String(Math.ceil(e)%60).padStart(2,`0`)}`,EO=e=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,ek={pulse:EO(`<path d="M3 8h12M3 16h12"/><path d="M17 8h4M17 16h4" stroke-width="3"/>`),lance:EO(`<path d="M2 20 13 9"/><path d="M13 9 22 13"/><path d="M19 3v6M16 6h6" stroke-width="1.6"/><path d="M2 20l3-1-2-2z" fill="currentColor"/>`),seeker:EO(`<path d="M3 19c4-1 8-5 9-10" stroke-dasharray="2 2.6"/><path d="M12 9l2-5 3 4z" fill="currentColor"/><circle cx="19" cy="17" r="3"/><circle cx="19" cy="17" r=".6" fill="currentColor"/>`),burr:EO(`<circle cx="12" cy="13" r="5"/><path d="M12 4v3M12 19v3M3 13h3M18 13h3M5.6 6.6l2 2M16.4 17.4l2 2M18.4 6.6l-2 2M7.6 17.4l-2 2"/>`),shockwave:EO(`<path d="M12 18a2 2 0 0 0 0-4M12 18a2 2 0 0 1 0-4" /><path d="M7 20c-3-3-3-9 0-12M17 20c3-3 3-9 0-12"/><path d="M3.5 22c-5-5-5-15 0-20M20.5 22c5-5 5-15 0-20" stroke-width="1.6"/>`),railgun:EO(`<circle cx="4" cy="12" r="2.4"/><circle cx="20" cy="12" r="2.4"/><path d="M6.5 12h3l1.5-3 2 6 1.5-3h3"/>`),nitro:EO(`<path d="M12 22c-4 0-6-3-6-6 0-4 4-6 3-11 3 2 4 4 4 6 1-1 2-2 2-4 2 2 3 5 3 8 0 4-3 7-6 7z"/><path d="M12 22c-1.5 0-2.5-1-2.5-2.5 0-2 2.5-3 2.5-5 1.5 1.5 2.5 3 2.5 5 0 1.5-1 2.5-2.5 2.5z" fill="currentColor"/>`),forcefield:EO(`<circle cx="12" cy="12" r="9.5" stroke-dasharray="3 2"/><path d="M13 5l-4 7h4l-2 7 5-8h-4z" fill="currentColor"/>`),ring:EO(`<ellipse cx="9" cy="12" rx="3" ry="7"/><ellipse cx="17" cy="12" rx="3" ry="7"/>`)},tk={wake:`barrier`,wall:`wall`,weapon:`shot`,ram:`ram`,fall:`sinkhole`,erupt:`sandworm`,ray:`beam`,whip:`kite tail`,ring:`fan rings`,spin:`cannon`,vacuum:`propellers`,bomb:`air raid`,twister:`tornado`,shove:`flashbang`};function nk(e,t,n=``){let r=document.createElement(`div`);return r.className=e,r.innerHTML=n,t.append(r),r}var rk=class{id;root;hull;energy;wall;hullN;quota;key;slots;msg;toast;tag;hurt;last={};timers={};meter;ult;keys;hitT=0;constructor(e,t,n,r){this.id=t;let i=n.skiffs[t];this.root=nk(we(n.config.mode)?`panel sport`:`panel`,e),this.keys=navigator.getGamepads().some(e=>e?.connected)?[`A`,`B`,`Y`,`LB`]:r?[`ENTER`,`RIGHT SHIFT`,`/`,`'`]:n.skiffs.filter(e=>!e.brain).length>1?[`F`,`G`,`C`,`E`]:[l(`fire`),l(`hop`),l(`cycle`),l(`ult`)],this.root.style.setProperty(`--me`,wO(i.color)),this.hurt=nk(`hurt`,this.root);let a=nk(`vitals`,this.root);nk(`who`,a,`${i.name} <i>${P[i.hull].name}</i>`);let o=nk(`bar hull`,a);this.hull=nk(`fill`,o),this.hullN=nk(`num`,o);let s=nk(`bar wall`,a);this.wall=nk(`fill`,s),nk(`num`,s,`BARRIER`);let c=nk(`bar energy`,a);if(this.energy=nk(`fill`,c),nk(`num`,c,`BOOST`),P[i.hull].ult&&!we(n.config.mode)){let e=nk(`bar ult`,a);this.ult={bar:e,fill:nk(`fill`,e),num:nk(`num`,e)}}this.tag=nk(`skim`,a,`SKIMMING +ENERGY`),this.quota=nk(`quota`,a),this.quota.hidden=n.config.mode!==`escape`,this.key=nk(`key`,this.root,`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="7"/><path d="M31 32h28M47 32v11M56 32v8" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="square"/></svg><span>EXIT KEY</span>`),this.key.hidden=!0,this.slots=nk(`slots`,this.root),this.msg=nk(`msg`,this.root),this.toast=nk(`toast`,this.root),we(n.config.mode)?.carry&&(this.meter=nk(`meter`,this.root,`<b></b><div><i></i><u></u><s></s></div>`))}set(e,t,n){this.last[e]!==t&&(this.last[e]=t,n())}say(e,t=``,n=1500,r=``){this.msg.innerHTML=`<b></b><span></span>`,this.msg.children[0].textContent=e,this.msg.children[1].textContent=t,this.msg.children[1].className=t?r:``,this.show(this.msg,`msg`,n)}note(e,t,n,r=1900){this.toast.innerHTML=`<b>${e}</b><span>${t}</span>`,this.toast.style.setProperty(`--c`,wO(n)),this.show(this.toast,`toast`,r)}brief(e){let[t,n,r]=this.keys,i=we(e.config.mode);this.note(i.carry?`HOLD ${t}, LET GO TO ${i.verb}`:`${t}: ${i.verb}`,`${n}: jump, again in the air to dodge. ${r}: keep the camera on the ball.`,e.skiffs[this.id].color,6500)}updateMeter(e){let t=this.meter,n=e.skiffs[this.id],r=e.ball?.holder===n.id&&e.phase===`play`;if(this.set(`has`,r,()=>t.classList.toggle(`on`,r)),!r)return;let i=xr(e,n),a=i.need>1,o=e.config.mode===`basketball`,s=o?i.need-B.drop.power:Math.max(0,i.need),c=o?i.need+B.drop.power:B.hook;t.style.setProperty(`--v`,n.charge.toFixed(3)),t.style.setProperty(`--from`,Math.max(0,s).toFixed(3)),t.style.setProperty(`--to`,Math.min(1,c).toFixed(3));let l=Math.abs(i.off)<(o?B.drop.aim:Math.atan2(we(e.config.mode).goal.w,i.d)*1.2),u=a?`TOO FAR OUT`:l?n.chargeT>0?`LET GO IN THE GREEN`:`HOLD ${this.keys[0]}`:i.off>0?`‹ TURN LEFT`:`TURN RIGHT ›`;this.set(`say`,u,()=>{t.children[0].textContent=u}),this.set(`good`,!a&&l,()=>t.classList.toggle(`good`,!a&&l))}show(e,t,n){e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`),clearTimeout(this.timers[t]),this.timers[t]=window.setTimeout(()=>e.classList.remove(`on`),n)}flash(){this.hurt.classList.remove(`on`),this.hurt.offsetWidth,this.hurt.classList.add(`on`)}update(e){let t=e.skiffs[this.id],n=P[t.hull].hp;if(this.set(`hp`,Math.ceil(t.hp),()=>{this.hull.style.transform=`scaleX(${t.hp/n})`,this.hullN.textContent=`HP ${Math.ceil(t.hp)}`,this.root.classList.toggle(`low`,t.hp>0&&t.hp<n*.3)}),this.set(`en`,Math.round(t.energy),()=>{this.energy.style.transform=`scaleX(${t.energy/100})`}),this.set(`wall`,Math.round(t.wallFuel/pe.fuel*100),()=>{this.wall.style.transform=`scaleX(${t.wallFuel/pe.fuel})`}),this.set(`wallOut`,t.wallFuel<pe.fuel&&!t.laying&&t.wallWait>0,()=>this.root.classList.toggle(`walldry`,t.wallFuel<pe.fuel&&!t.laying&&t.wallWait>0)),this.set(`lock`,t.boostLock,()=>this.root.classList.toggle(`locked`,t.boostLock)),this.set(`skim`,t.skimming,()=>this.tag.classList.toggle(`on`,t.skimming)),this.set(`alive`,t.alive,()=>this.root.classList.toggle(`dead`,!t.alive)),this.ult){let e=this.ult,n=this.keys[3],r=t.under>0||t.ray>0||t.fans>0||t.clones>0||t.whip>0||t.whipAt>=0||t.spin>0||t.vacuum>0||t.raid>0||t.twist>0||t.flashT>0,i=t.under>0?t.under/F.under:t.ray>0?t.ray/F.rayTime:t.fans>0?t.fans/F.ringTime:t.clones>0?t.clones/F.cloneTime:t.whip>0||t.whipAt>=0?t.whip/F.whipTime:t.spin>0?t.spin/F.spinTime:t.vacuum>0?t.vacuum/F.vacTime:t.raid>0?t.raid/xa():t.twist>0?t.twist/F.twistTime:t.flashT>0?t.flashT/eo():t.ult;this.set(`ult`,Math.round(i*100),()=>{e.fill.style.transform=`scaleX(${i})`});let a=t.under>0?`UNDERGROUND · ${n} TO BURST OUT · ${Math.ceil(t.under)}`:t.ray>0?`BEAM ON · DRIVE OVER THEM · ${Math.ceil(t.ray)}`:t.fans>0?`FAN RINGS · KEEP THEM BEHIND YOU · ${Math.ceil(t.fans)}`:t.clones>0?`CLONES · ${Math.ceil(t.clones)}`:t.whip>0||t.whipAt>=0?`TAIL HUNTING · ${Math.ceil(t.whip)}`:t.spin>0?`SPINNING CANNON · ${Math.ceil(t.spin)}`:t.vacuum>0?`VACUUM · KEEP THEM BEHIND YOU · ${Math.ceil(t.vacuum)}`:t.raid>0?`AIR RAID · ${Math.ceil(t.raid)}`:t.twist>0?`TORNADOES · ${Math.ceil(t.twist)}`:t.flashT>0?`FLASHBANG · ${Math.ceil(t.flashT)}`:t.ult>=1?`ULTIMATE READY · ${n}`:`ULTIMATE`;this.set(`ultSay`,a,()=>{e.num.textContent=a,e.bar.classList.toggle(`ready`,t.ult>=1&&!r),e.bar.classList.toggle(`under`,r)})}e.config.mode===`escape`&&this.set(`quota`,t.kills,()=>{let n=_t(e,t);this.quota.classList.toggle(`open`,n),this.key.hidden=!n,this.quota.innerHTML=n?`<b>EXIT OPEN</b> GET OUT`:`<b>EXIT</b> ${wD(t.kills)} / ${e.config.goal} WRECKS`}),this.meter&&this.updateMeter(e),e.ball||this.set(`slots`,`${t.slot}|${t.weapons.map(e=>e.kind+e.ammo)}`,()=>{let e=t.weapons.map((e,n)=>{let r=L[e.kind],i=e.kind===`pulse`?`∞`:`×${e.ammo}`;return`<div class="slot ${n===t.slot?`on`:``}" style="--c:${wO(r.color)}"><i class="ico">${ek[e.kind]}</i><b>${r.name}</b><span>${i}</span></div>`}),n=Array.from({length:1+he.maxExtra-t.weapons.length},()=>`<div class="slot empty"><i class="ico"></i><b>EMPTY</b><span>—</span></div>`);this.slots.innerHTML=[...e,...n].join(``)+`<div class="slothint">${this.keys[2]} CHANGE</div>`})}dispose(){Object.values(this.timers).forEach(clearTimeout)}},ik=e=>`${e}${e%100>=11&&e%100<=13?`TH`:[`TH`,`ST`,`ND`,`RD`][e%10]??`TH`}`,ak=class{root;tags;panels=[];score;feed;note;map;scoreKey=``;ping;card;cardKey=``;v=new G;g;constructor(e,t){this.root=e,this.tags=t,this.g=t.getContext(`2d`)}load(e,t){this.clear(),this.root.className=`views${t.length}`,this.root.classList.toggle(`field`,!!e.ball),this.panels=t.map((t,n)=>new rk(this.root,t,e,n>0)),this.score=nk(`score`,this.root),this.feed=nk(`feed`,this.root),this.note=nk(`ffwd`,this.root,`FAST-FORWARDING TO THE END OF THE ROUND`),this.map=document.createElement(`canvas`),this.map.className=`map`,this.map.width=this.map.height=300,this.root.append(this.map)}clear(){this.panels.forEach(e=>e.dispose()),this.panels=[],this.root.innerHTML=``,this.scoreKey=``,this.ping=this.card=void 0,this.cardKey=``,this.g.clearRect(0,0,this.tags.width,this.tags.height)}handle(e,t){let n=(e,t,n,r)=>this.panels.forEach(i=>i.say(e,t,n,r)),r=e.config.mode,i=e.ball?``:r===`practice`?`PRACTICE. NOTHING HERE CAN WRECK YOU.`:r===`survival`?`ROUND ${e.round}. LAST ONE STANDING.`:r===`escape`?`GET ${e.config.goal} KILLS TO OPEN THE EXIT DOORS`:`FIRST TO ${e.config.goal} WRECKS WINS`;for(let r of t)switch(r.type){case`roundStart`:e.ball?r.round===1&&this.panels.forEach(t=>t.brief(e)):this.feed.innerHTML=``,e.ball||n(`PREPARE`,i,ve.prepare*1e3-150,`mission`);break;case`count`:n(String(r.n),e.ball?e.overtime?`OVERTIME. NEXT SCORE WINS.`:e.round>1?`${V[0].name} ${e.score[0]}, ${V[1].name} ${e.score[1]}`:`${we(e.config.mode).name}. ${e.config.goal?`MOST POINTS AT FULL TIME WINS.`:`NO CLOCK. PLAY AS LONG AS YOU LIKE.`}`:i,980,i?`mission`:``);break;case`go`:n(e.ball?`PLAY`:`BREAK`,``,700);break;case`goal`:{let t=V[r.team],i=r.by>=0?e.skiffs[r.by]:null;n(r.points===3?e.config.mode===`football`?`IT IS GOOD`:`THREE POINTS`:r.points===2?`BASKET`:`GOAL`,`${t.name}. ${r.own?i?`${i.name} put it in their own net`:`Nobody touched it`:i.name}`,2600),this.log(`<b style="color:${wO(t.color)}">${t.name} +${r.points}</b><i>${r.own?`own goal`:``}</i>${i?`<b style="color:${wO(i.color)}">${i.name}</b>`:``}`);break}case`steal`:this.panels.find(e=>e.id===r.from)?.say(`LOST IT`,`to ${e.skiffs[r.id].name}`,900),this.panels.find(e=>e.id===r.id)?.say(`KNOCKED LOOSE`,``,900);break;case`shrinkStart`:n(`WALLS CLOSING`,`Head for the middle.`,2200);break;case`roundEnd`:n(r.winner<0?`DRAW`:e.skiffs[r.winner].name,r.winner<0?`Nobody takes the round.`:`TAKES THE ROUND`,3e3);break;case`pickup`:{let e=Se(r.kind);this.panels.find(e=>e.id===r.id)?.note(e.name,r.kind===`repair`?e.hint:``,e.color);break}case`hit`:if(r.amount>2){this.panels.find(e=>e.id===r.id)?.flash();let e=this.panels.find(e=>e.id===r.by&&r.id!==r.by);e&&(e.hitT=1)}break;case`cleared`:{let t=e.skiffs[r.id];this.log(`<b style="color:${wO(t.color)}">${t.name}</b><i>can leave</i><b style="color:#5dff8a">EXIT OPEN</b>`),this.panels.find(e=>e.id===r.id)?.say(`EXIT OPEN`,`Follow the green marker and get out`,2600);break}case`escape`:{let t=e.skiffs[r.id];this.log(`<b style="color:${wO(t.color)}">${t.name}</b><i>escaped ${ik(t.escaped)}</i>`);break}case`mercy`:{let t=e.skiffs[r.by];this.panels.find(e=>e.id===r.by)?.say(`MERCY KILL`,`+½ kill, +${I.mercyRepair} HP`,1600),this.panels.find(e=>e.id===r.of)?.say(`PUT OUT OF YOUR MISERY`,`by ${t.name}`,1600);break}case`burrow`:this.panels.find(e=>e.id===r.id)?.say(`UNDERGROUND`,`Nobody can see you down here. Get under someone and burst out`,1800);break;case`death`:{let t=e.skiffs[r.id],n=r.by>=0?e.skiffs[r.by]:null;this.log(`${n?`<b style="color:${wO(n.color)}">${n.name}</b>`:``}<i>${tk[r.cause]}</i><b style="color:${wO(t.color)}">${t.name}</b>`),this.panels.find(e=>e.id===r.id)?.say(`WRECKED`,n?`by ${n.name}, ${tk[r.cause]}`:`by the ${tk[r.cause]}`,2e3),this.panels.find(e=>e.id===r.by)?.say(`WRECK`,t.name,1100)}}}log(e){let t=nk(`row`,this.feed,e);for(;this.feed.children.length>5;)this.feed.firstChild.remove();setTimeout(()=>t.remove(),6e3)}praise(e){this.panels.forEach(t=>t.say(e,``,700))}coach(e,t,n,r,i){this.card||=nk(`coach`,this.root);let a=`${e}|${r}`;a!==this.cardKey&&(this.cardKey=a,this.card.innerHTML=`<header><b>${t}</b><span>${e}</span></header><p>${n}</p><kbd>${r}</kbd><i></i>`,this.card.classList.remove(`new`),this.card.offsetWidth,this.card.classList.add(`new`)),this.card.style.setProperty(`--v`,i.toFixed(2))}setPing(e,t){this.ping||=nk(`ping`,this.root);let n=t?`RECONNECTING`:`${e} MS`;this.ping.textContent!==n&&(this.ping.textContent=n)}update(e,t,n,r){this.panels.forEach(t=>t.update(e)),this.note.classList.toggle(`on`,r);let i=e.skiffs.map(e=>`${e.kills},${e.rounds},${e.alive}`).join();if(e.ball)this.scoreboard(e);else if(e.skiffs.length>1&&i!==this.scoreKey){this.scoreKey=i;let t=e.config.mode===`survival`;this.score.innerHTML=e.skiffs.map(n=>`<div class="${n.alive?``:`out`}" style="--c:${wO(n.color)}"><b>${n.name}</b><span>${t?Array.from({length:e.config.goal},(e,t)=>`<i class="${t<n.rounds?`won`:``}"></i>`).join(``):wD(n.kills)}</span></div>`).join(``)}this.drawTags(e,t,n),this.drawMap(e)}scoreboard(e){let t=`${e.score}|${Math.ceil(e.clock)}|${e.overtime}`;if(t===this.scoreKey)return;this.scoreKey=t;let[n,r]=V;this.score.className=`score match ${e.config.goal&&e.clock<=10?`late`:``}`,this.score.innerHTML=`<div style="--c:${wO(n.color)}"><b>${n.name}</b><span>${e.score[0]}</span></div><em>${e.overtime?`OVERTIME`:e.config.goal?TO(e.clock):`NO CLOCK`}</em><div style="--c:${wO(r.color)}"><span>${e.score[1]}</span><b>${r.name}</b></div>`}drawTags(e,t,n){let r=Math.min(devicePixelRatio,2),i=this.g,a=t.cams.length;(this.tags.width!==innerWidth*r||this.tags.height!==innerHeight*r)&&(this.tags.width=innerWidth*r,this.tags.height=innerHeight*r),i.setTransform(r,0,0,r,0,0),i.clearRect(0,0,innerWidth,innerHeight);let o=innerWidth/a,s=innerHeight;t.cams.forEach((r,a)=>{let c=e.skiffs[r.target],l=t.poses[r.target],u=this.panels[a];if(!c||!u)return;i.save(),i.beginPath(),i.rect(a*o,0,o,s),i.clip();let d=(e,t,n)=>(this.v.set(e,t,n).project(r.camera),{x:a*o+(this.v.x*.5+.5)*o,y:(.5-this.v.y*.5)*s,front:this.v.z<1});i.font=`500 11px "Martian Mono", monospace`,i.textAlign=`center`;let f=(e,t)=>{let n=a*o+o/2,r=s*.56,c=Math.min(o,s)*.34;i.save(),i.globalAlpha=.85,i.translate(n+Math.sin(e)*c,r-Math.cos(e)*c*.8),i.rotate(e),i.scale(t,t),i.beginPath(),i.moveTo(0,-9),i.lineTo(6,5),i.lineTo(0,2),i.lineTo(-6,5),i.fill(),i.restore()};e.ball&&t.ballPose&&this.drawPlay(e,c.id,t,d,f,r.yawNow,a*o,o);for(let n of e.skiffs){if(n.id===c.id||!n.alive||t.hidden(e,n.id))continue;let r=t.poses[n.id],s=d(r.x,r.y+3.6,r.z);if(i.fillStyle=i.strokeStyle=wO(n.color),s.front&&s.x>a*o+10&&s.x<(a+1)*o-10&&s.y>0){let t=Math.hypot(r.x-l.x,r.z-l.z);i.globalAlpha=Math.max(.45,1-t/160),i.fillText(n.name,s.x,s.y-8),e.ball||(i.fillRect(s.x-18,s.y-3,36*(n.hp/P[n.hull].hp),3),i.globalAlpha*=.3,i.fillRect(s.x-18,s.y-3,36,3))}else c.alive&&!e.ball&&f(l.h-Math.atan2(r.x-l.x,r.z-l.z),1);i.globalAlpha=1}let p=Cn(e.config).exit;if(p&&c.alive&&_t(e,c)){let e=d(p.x,20,p.z);i.fillStyle=`#5dff8a`,e.front&&e.x>a*o+30&&e.x<(a+1)*o-30&&e.y>20&&e.y<s-20?(i.save(),i.font=`900 20px "Anybody Variable", sans-serif`,i.globalAlpha=.6+.4*Math.sin(performance.now()/160),i.fillText(`EXIT ${Math.round(Math.hypot(p.x-l.x,p.z-l.z))}m`,e.x,e.y-14),i.beginPath(),i.moveTo(e.x,e.y),i.lineTo(e.x-10,e.y-12),i.lineTo(e.x+10,e.y-12),i.fill(),i.restore()):f(l.h-Math.atan2(p.x-l.x,p.z-l.z),2.2)}if(c.alive&&!e.ball){let e=d(l.x+Math.sin(l.h)*34,1+l.y,l.z+Math.cos(l.h)*34);u.hitT=Math.max(0,u.hitT-n*5);let t=9+u.hitT*7;i.strokeStyle=u.hitT>0?`#fff`:wO(L[c.weapons[c.slot].kind].color),i.lineWidth=2,i.beginPath();for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.moveTo(e.x+n*t,e.y+r*t),i.lineTo(e.x+n*(t-5),e.y+r*(t-5));i.stroke()}i.restore()}),a>1&&(i.fillStyle=`#0b0614`,i.fillRect(innerWidth/2-2,0,4,s))}drawPlay(e,t,n,r,i,a,o,s){let c=this.g,l=e.skiffs[t],u=n.ballPose,d=n.poses[t],{goal:f,ball:p}=we(e.config.mode),m=e=>e.front&&e.x>o+12&&e.x<o+s-12&&e.y>0&&e.y<innerHeight,h=gr(l.team)*f.z,g=r(0,e.config.mode===`football`?f.h+8:f.h+3,h);if(e.ball.holder!==t){let e=r(u.x,u.y+p.r+1.4,u.z);c.fillStyle=`#fff`,m(e)?(c.beginPath(),c.moveTo(e.x,e.y),c.lineTo(e.x-7,e.y-10),c.lineTo(e.x+7,e.y-10),c.fill()):i(a-Math.atan2(u.x-d.x,u.z-d.z),2)}c.fillStyle=c.strokeStyle=wO(V[l.team].color),e.phase!==`countdown`&&(m(g)?(c.globalAlpha=.9,c.fillText(`SCORE HERE`,g.x,g.y-10),c.beginPath(),c.moveTo(g.x,g.y+2),c.lineTo(g.x-6,g.y-6),c.lineTo(g.x+6,g.y-6),c.fill()):e.ball.holder===t&&i(a-Math.atan2(-d.x,h-d.z),2),c.globalAlpha=1)}drawMap(e){let t=this.map.getContext(`2d`),n=Cn(e.config),r=we(e.config.mode),i=r?1.4:142/n.reach,a=e=>150-e*i,o=e=>150-e*i;t.clearRect(0,0,300,300);let s=e=>{t.beginPath(),n.verts.forEach(([n,r],i)=>i?t.lineTo(a(n*e),o(r*e)):t.moveTo(a(n*e),o(r*e))),t.closePath()};s(1),t.fillStyle=`rgba(12,6,22,.72)`,t.fill(),s(e.shrink),t.strokeStyle=e.shrink<1?`#ff2a1f`:wO(n.tint),t.lineWidth=3,t.stroke(),t.fillStyle=`rgba(255,255,255,.22)`;for(let e of n.pylons)e.hidden||(t.beginPath(),t.arc(a(e.x),o(e.z),e.r*i,0,7),t.fill());t.fillStyle=`rgba(255,255,255,.13)`,t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=1;for(let e of n.ramps)t.save(),t.translate(a(e.x),o(e.z)),t.rotate(-e.heading),t.fillRect(-e.hw*i,-e.hl*i,e.hw*2*i,e.hl*2*i),e.kind===`kicker`&&(t.beginPath(),t.moveTo(-e.hw*i,-e.hl*i),t.lineTo(e.hw*i,-e.hl*i),t.stroke()),t.restore();n.exit&&(t.strokeStyle=e.config.mode===`escape`&&this.panels.some(t=>_t(e,e.skiffs[t.id]))?`#5dff8a`:`#ff4a3a`,t.lineWidth=6,t.beginPath(),t.moveTo(a(n.exit.ax),o(n.exit.az)),t.lineTo(a(n.exit.bx),o(n.exit.bz)),t.stroke()),t.strokeStyle=wO(n.tint),t.lineWidth=3;for(let e of n.loops){let n=Math.cos(e.heading),r=-Math.sin(e.heading),i=Math.sin(e.heading),s=Math.cos(e.heading);t.beginPath(),t.moveTo(a(e.x-i*e.r),o(e.z-s*e.r)),t.lineTo(a(e.x+i*e.r+n*e.shift),o(e.z+s*e.r+r*e.shift)),t.stroke()}if(r){t.lineWidth=1.5,t.strokeStyle=`rgba(255,255,255,.3)`,t.beginPath(),t.moveTo(a(r.field.w),o(0)),t.lineTo(a(-r.field.w),o(0)),t.stroke();for(let e of[-1,1])t.strokeStyle=wO(V[+(e>0)].color),t.lineWidth=6,t.beginPath(),t.moveTo(a(r.goal.w),o(e*r.goal.z)),t.lineTo(a(-r.goal.w),o(e*r.goal.z)),t.stroke()}t.lineWidth=2.5;for(let n of e.skiffs){t.strokeStyle=wO(n.color),t.beginPath();for(let r of e.wakes)r.owner===n.id&&(t.moveTo(a(r.ax),o(r.az)),t.lineTo(a(r.bx),o(r.bz)));t.stroke()}for(let n of e.pickups)n.active&&(t.fillStyle=wO(Se(n.kind).color),t.fillRect(a(n.x)-3,o(n.z)-3,6,6));for(let n of e.skiffs){let e=this.panels.some(e=>e.id===n.id),r=e?11:7;!n.alive||n.under>0&&!e||(t.save(),t.translate(a(n.x),o(n.z)),t.rotate(-n.heading),t.fillStyle=e?`#fff`:wO(n.color),t.beginPath(),t.moveTo(0,-r),t.lineTo(r*.7,r*.8),t.lineTo(-r*.7,r*.8),t.fill(),t.restore())}e.ball&&(t.fillStyle=`#fff`,t.strokeStyle=`#0b0614`,t.lineWidth=3,t.beginPath(),t.arc(a(e.ball.x),o(e.ball.z),7,0,7),t.stroke(),t.fill())}},ok=class extends um{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new T1;e.deleteAttribute(`uv`);let t=new c2({side:1}),n=new c2,r=new C4(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new b_(e,n,6),o=new em;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,sk(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,sk(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,sk(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,sk(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,sk(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,sk(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function sk(e){return new u2({color:0,emissive:0xffffff,emissiveIntensity:e})}var ck=class{canvas;renderer;scene=new um;camera=new y4(30,1,.1,100);turn=new K;rig;mats;env;frame=0;stand=new Y(new e0(1,48).rotateX(-Math.PI/2),new c2({color:1709094,roughness:.6,metalness:.2}));angle=.7;last=0;constructor(e){this.canvas=e,this.renderer=new e9({canvas:e,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(2,devicePixelRatio)),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.1;let t=new C6(this.renderer);this.env=t.fromScene(new ok,.04).texture,t.dispose(),this.scene.environment=this.env;let n=new E4(0xffffff,2.2);n.position.set(4,6,5);let r=new E4(0xb6ff3c,1.2);r.position.set(-5,3,-4),this.scene.add(new s4(0xc8d0ff,1708064,.6),n,r,this.turn),this.stand.position.y=-.01,this.scene.add(this.stand);let i=e=>{this.frame=requestAnimationFrame(i);let t=Math.min(.05,(e-(this.last||e))/1e3);this.last=e,this.angle+=t*.5,this.turn.rotation.y=this.angle,this.fit(),this.renderer.render(this.scene,this.camera)};this.frame=requestAnimationFrame(i)}show(e,t){this.clear(),this.mats=oS(t),this.rig=xT[e](this.mats),this.rig.tracks?.(0),this.rig.steer?.(0);let n=new Tm().setFromObject(this.rig.root),r=n.getSize(new G),i=n.getCenter(new G);this.rig.root.position.set(-i.x,-n.min.y,-i.z),this.turn.add(this.rig.root);let a=Math.hypot(r.x,r.z)/2,o=Math.max(a*2.9,r.y*3.2);this.camera.position.set(0,r.y*.5+o*.28,o),this.camera.lookAt(0,r.y*.3,0),this.stand.scale.setScalar(a*1.1)}fit(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;e&&t&&(this.canvas.width!==Math.round(e*this.renderer.getPixelRatio())||this.canvas.height!==Math.round(t*this.renderer.getPixelRatio()))&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}clear(){this.rig&&=(this.rig.root.removeFromParent(),this.rig.root.traverse(e=>{e instanceof Y&&e.geometry.dispose()}),Object.values(this.mats??{}).forEach(e=>e.dispose()),void 0)}dispose(){cancelAnimationFrame(this.frame),this.clear(),this.env.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}},lk=[{label:`TOP SPEED`,value:e=>e.speed,show:e=>`${Math.round(e*3.6)} km/h`,good:`fast`,bad:`slow`},{label:`0 TO FULL`,value:e=>e.speed/e.accel,show:e=>`${e.toFixed(2)} s`,less:!0,good:`quick off the mark`,bad:`slow to build speed`},{label:`TURNING`,value:e=>e.turn,show:e=>`${Math.round(e*180/Math.PI)}°/s`,good:`turns hard`,bad:`turns wide`},{label:`GRIP`,value:e=>e.grip,show:e=>e.toFixed(1),good:`holds its line`,bad:`slides`},{label:`TOUGHNESS`,value:e=>1/e.armor,show:e=>`${Math.round(e*100)}%`,good:`tough`,bad:`thin hull`},{label:`AIR TIME`,value:e=>2*e.hopSpeed/(I.gravity*e.gravity),show:e=>`${e.toFixed(2)} s`,good:`hangs in the air`,bad:`drops fast`},{label:`WEIGHT`,value:e=>e.mass,show:e=>`×${e.toFixed(1)}`,good:`wins rams, hits the ball hard`,bad:`loses rams`},{label:`WIDTH`,value:e=>e.radius*2,show:e=>`${e.toFixed(1)} m`,less:!0,good:`hard to hit`,bad:`easy to hit`}],uk=(e,t,n)=>e.less?t<n-1e-9:t>n+1e-9,dk=(e,t)=>1+P.filter(n=>uk(e,e.value(n),e.value(P[t]))).length;function fk(e,t){let n=P.map(e.value),r=Math.min(...n),i=Math.max(...n),a=(e.value(P[t])-r)/(i-r);return e.less?1-a:a}function pk(e){let t=lk.map(t=>({a:t,t:fk(t,e),best:dk(t,e),worst:1+P.filter(n=>uk(t,t.value(P[e]),t.value(n))).length})),n=[P[e].turret?`aims itself`:``,P[e].airTurn>=1?`steers in the air`:``].filter(Boolean),r=Math.max(2,Math.ceil(P.length/3));return{good:[...n,...t.filter(e=>e.best<=r&&e.t>.5).sort((e,t)=>t.t-e.t).map(e=>e.a.good)].slice(0,4),bad:t.filter(e=>e.worst<=r&&e.t<.5).sort((e,t)=>e.t-t.t).map(e=>e.a.bad).slice(0,3)}}function mk(e,t){let n=lk.map(n=>({a:n,gap:fk(n,e)-fk(n,t)})).filter(e=>Math.abs(e.gap)>.08).sort((e,t)=>Math.abs(t.gap)-Math.abs(e.gap));return{wins:n.filter(e=>e.gap>0).map(e=>e.a.label),loses:n.filter(e=>e.gap<0).map(e=>e.a.label)}}var hk={mode:0,arena:Math.max(0,vn.findIndex(e=>e.name===`SAHARA`)),players:0,bots:5,skill:1,hull1:0,hull2:2,volume:7,music:1,shake:2,detail:1,steer:1,size:2,versus:1},gk={mode:ns.length,arena:vn.length-1,players:0,bots:5,skill:2,hull1:P.length-1,hull2:P.length-1,volume:10,music:1,shake:2,detail:2,steer:1,size:3,versus:1},_k=`deathtron.settings`,vk=3,yk=e=>`<kbd class="cap${e.length>1?` wide`:``}">${e}</kbd>`,bk=()=>`<aside class="keymap"><div class="km-row"><span class="caps">${yk(l(`gas`))}<br>${yk(l(`left`))}${yk(l(`brake`))}${yk(l(`right`))}</span><b>DRIVE</b></div>`+[[`wall`,`BARRIER`],[`fire`,`SHOOT`],[`hop`,`JUMP`],[`ult`,`ULTIMATE`],[`cycle`,`CHANGE WEAPON`]].map(([e,t])=>`<div class="km-row"><span class="caps">${yk(l(e))}</span><b>${t}</b></div>`).join(``)+`</aside>`,xk=`<div class="logo-pair"><div class="logo"><h1>OSI</h1></div><div class="logo saira"><h1>OSI</h1></div></div>`,Sk=[`ESCAPE`,`LAST STANDING`,`FRENZY`,...ts.map(e=>Ce[e].name)],Ck=[`SLEEPY`,`SHARP`,`VICIOUS`],wk=P.map(e=>`${e.name} ${e.kind}`),Tk={RIDE:`Vehicle info`,"YOUR RIDE":`Vehicle info`,"YOUR VEHICLE":`Vehicle info`,MODE:`Game mode`,ARENA:`Arena`,RIVALS:`Opponents`,BOTS:`Opponents`,DIFFICULTY:`Difficulty`,NAME:`Your name`,"YOUR NAME:":`Your name`,"ROOM CODE":`Room code`,"CREATE LOBBY":`Create lobby`,"JOIN ROOM":`Join a room`,LAUNCH:`Start a match`,PRACTICE:`Practice`,"PLAY ONLINE":`Play online`,"HOW TO DRIVE":`How to drive`,SETTINGS:`Settings`,"START MATCH":`Start match`,TEAMS:`Teams`,"COPY INVITE LINK":`Invite link`,LEAVE:`Leave`};function Ek(e,t=0){if(e.tabs){let n=e.tabs[t].label;return Tk[n]??n.charAt(0)+n.slice(1).toLowerCase()}if(e.head)return e.head;let n=e.label.trim();return Tk[n]??n.charAt(0)+n.slice(1).toLowerCase()}var eA=ns.length,tA=`Eight short lessons, then convicts who fight back. They cannot wreck you.`,nA=e=>e===eA?tA:we(ns[e])?.blurb??[`Get 10 wrecks to be able to exit. Last one left inside loses.`,`One life a round. First to 3 rounds. The walls close in after 50 seconds.`,`Respawns on. First to 10 wrecks.`][e],rA=[`JUST YOU`,`1 ON 1`,`2 ON 2`,`3 ON 3`],iA=e=>P[e].blurb.replace(`ULTIMATE`,`<b class="ult">ULTIMATE</b>`),aA=e=>{let t=pk(e),[n,r]=P[e].blurb.split(`ULTIMATE`);return`${r===void 0?`${n}<hr class="split">`:`${n.trim()}<hr class="split"><b class="ult">ULTIMATE</b>${r}<hr class="split">`}<span class="up">▲ ${t.good.join(`, `)||`no stand-out strength`}</span><br><span class="down">▼ ${t.bad.join(`, `)||`no real weakness`}</span>`};function oA(e,t){let n=P[e],r=pk(e),i=t>=0?P[t]:null,a=lk.map(r=>{let a=P.map((e,t)=>`<i style="--p:${fk(r,t).toFixed(3)}"></i>`).join(``),o=dk(r,e);return`<tr><th>${r.label}</th><td class="strip"><div>${a}${i?`<u style="--p:${fk(r,t).toFixed(3)}"></u>`:``}<s style="--p:${fk(r,e).toFixed(3)}"></s></div></td>
      <td class="mine">${r.show(r.value(n))}</td>${i?`<td class="theirs">${r.show(r.value(i))}</td>`:``}<td class="rank ${o===1?`top`:``}">${o}/${P.length}</td></tr>`}).join(``),o=i?mk(e,t):null;return`<h2>${n.name} <em>${n.kind}</em></h2><p>${iA(e)}</p>
    <p class="traits"><span class="up">▲ ${r.good.join(`, `)||`no stand-out strength`}</span><br><span class="down">▼ ${r.bad.join(`, `)||`no real weakness`}</span></p>
    <table class="board"><tr><th></th><td class="ends"><span>WORST</span><span>BEST</span></td><td class="mine">${n.name}</td>${i?`<td class="theirs">${i.name}</td>`:``}<td class="rank">RANK</td></tr>${a}</table>

    <p class="versus">${o&&i?e===t?`The same ride. May the better driver win.`:`Better than ${i.name}: ${o.wins.join(`, `)||`nothing`}.<br>Worse: ${o.loses.join(`, `)||`nothing`}.`:``}</p>`}var sA=e=>`#${e.toString(16).padStart(6,`0`)}`,cA=class{root;settings;rows=[];at=0;tabAt=0;screen=``;modal;back;open=!1;inGarage=!1;onPreview=()=>{};onChange=()=>{};onSound=()=>{};constructor(e){this.root=e,this.settings={...hk};try{let e=JSON.parse(localStorage.getItem(_k)??`{}`);e.v>=2||delete e.arena,e.v>=3||delete e.mode;for(let t of Object.keys(hk))Number.isInteger(e[t])&&e[t]>=0&&e[t]<=gk[t]&&(this.settings[t]=e[t])}catch{}addEventListener(`resize`,()=>this.alignHint()),addEventListener(`keydown`,e=>{if(!this.open||this.modal||e.target instanceof HTMLInputElement&&![`ArrowUp`,`ArrowDown`,`Enter`,`Escape`].includes(e.code))return;let t={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Enter:`ok`,Space:`ok`,Escape:`back`}[e.code];t&&(e.preventDefault(),e.repeat&&t===`ok`||this.command(t))})}command(e){if(!this.open)return;let t=this.rows[this.at];e===`up`||e===`down`?this.focus((this.at+(e===`up`?-1:1)+this.rows.length)%this.rows.length):e===`left`||e===`right`?this.shift(this.at,e===`left`?-1:1):e===`ok`?t.tabs?(this.onSound(`ok`),t.tabs[this.tabAt].run()):t.run?(this.onSound(`ok`),t.run()):this.shift(this.at,1):e===`back`&&this.back&&(this.onSound(`back`),this.back())}shift(e,t){let n=this.rows[e];if(n.tabs){this.tabAt=(this.tabAt+t+n.tabs.length)%n.tabs.length,this.onSound(`move`),this.draw();return}if(!n.options)return;let r=n.options.length;n.bind?(n.bind.set((n.bind.get()+t+r)%r),this.onSound(`move`),this.draw()):n.key&&(this.choose(n.key,(this.settings[n.key]+t+r)%r),this.onSound(`move`),this.draw())}choose(e,t){this.settings[e]=t;let n={...this.settings,mode:this.settings.mode===eA?hk.mode:this.settings.mode,v:vk};try{localStorage.setItem(_k,JSON.stringify(n))}catch{}this.onChange(e)}focus(e){e!==this.at&&(this.at=e,this.onSound(`move`),this.draw())}all=[];head=``;show(e,t,n,r,i,a=0){this.open=!0,this.screen=e,this.inGarage=e===`garage`,this.head=t,this.all=n,this.at=a,this.back=i,this.root.className=`on ${e}`,this.root.innerHTML=`<div class="sheet"><header>${typeof t==`string`?t:``}</header><div class="rows"></div><div class="hint"></div><i class="hint-line"></i><footer>${r}</footer></div>`,this.draw(),(e===`online`||e===`lobby`)&&this.alignHint()}close(){this.open=this.inGarage=!1,this.onPreview([]),this.root.className=``,this.root.innerHTML=``}draw(){this.rows=this.all.filter(e=>!e.when||e.when()),this.at=Math.min(this.at,this.rows.length-1),typeof this.head==`function`&&(this.root.querySelector(`header`).innerHTML=this.head()),this.onPreview(this.rows[this.at].preview?.()??[]);let e=this.root.querySelector(`.rows`);e.innerHTML=``,this.rows.forEach((t,n)=>{let r=document.createElement(`div`);if(t.cls?.includes(`sep`)){let t=document.createElement(`i`);t.className=`sep-line`,e.append(t)}r.className=`opt ${n===this.at?`at`:``} ${t.run&&!t.options?`act`:``} ${t.cls??``}`,r.setAttribute(`role`,`button`);let i=t.bind?t.bind.get():t.key?this.settings[t.key]:0;if(t.text){let i=t.text,a=document.createElement(`input`);if(i.cls&&a.classList.add(i.cls),r.innerHTML=`<label>${t.label}</label>`,r.classList.add(`text`),a.value=i.get(),a.maxLength=i.max,a.placeholder=i.hold,a.spellcheck=!1,a.autocomplete=`off`,a.setAttribute(`aria-label`,t.label),a.oninput=()=>{a.value=a.value.toUpperCase(),i.set(a.value)},r.append(a),r.onclick=()=>{this.focus(n),this.root.querySelector(`.at input`)?.focus()},i.go&&t.run){let e=document.createElement(`button`);e.className=`go`,e.type=`button`,e.tabIndex=-1,e.textContent=i.go,e.onclick=e=>{e.stopPropagation(),this.at=n,this.onSound(`ok`),t.run()},r.classList.add(`with-go`),r.append(e)}e.append(r),n===this.at&&a.focus()}else t.tabs?(r.innerHTML=t.tabs.map((e,t)=>`<button type="button" tabindex="-1" class="tab ${t===this.tabAt?`on`:``}" data-k="${t}">${e.label}</button>`).join(``),r.querySelectorAll(`.tab`).forEach(e=>{let r=Number(e.dataset.k);e.onmouseenter=()=>{(this.at!==n||this.tabAt!==r)&&(this.at=n,this.tabAt=r,this.onSound(`move`),this.draw())},e.onclick=e=>{e.stopPropagation(),this.at=n,this.tabAt=r,this.onSound(`ok`),t.tabs[r].run()}}),e.append(r)):(r.innerHTML=t.options?`<label>${t.label}</label><button data-d="-1" tabindex="-1" aria-label="previous">‹</button><b class="val">${t.options[i]??t.options[0]}</b><button data-d="1" tabindex="-1" aria-label="next">›</button>`:`<b>${t.label}</b>${t.aside?`<span class="aside">${t.aside}</span>`:``}`,r.onmousemove=()=>this.focus(n),r.onclick=e=>{this.at=n;let r=e.target.dataset.d;t.run&&!r?(this.onSound(`ok`),t.run()):this.shift(n,r?Number(r):1)},e.append(r))});let t=this.rows[this.at],n=t.hint?.(t.tabs?this.tabAt:t.bind?t.bind.get():t.key?this.settings[t.key]:0)??``;this.root.querySelector(`.hint`).innerHTML=n?`<b class="hint-head">${Ek(t,this.tabAt)}</b><div class="hint-body">${n}</div>`:``,this.alignHint(),this.fitHint(),this.alignHint()}fitHint(){let e=this.root.querySelector(`.hint`);if(!e)return;e.style.width=e.style.padding=e.style.fontSize=``;let t=e.querySelector(`.hint-head`),n=e.querySelector(`.hint-body`);if(!t||!n||getComputedStyle(e).position!==`fixed`)return;let r=Math.max(200,Math.min(innerWidth*.42,innerHeight-e.getBoundingClientRect().top-16)),i=Math.min(r,e.offsetWidth),a=1,o=()=>{e.style.width=`${Math.round(i)}px`,e.style.padding=`${Math.round(i*.15)}px`},s=()=>t.offsetHeight+14+n.offsetHeight>i*.7;for(o();s()&&i<r;)i=Math.min(r,i*1.06),o();for(;s()&&a>.6;)a-=.05,e.style.fontSize=`${a*.92}em`}ride(e,t,n,r,i={}){return{label:e,key:t,options:wk,hint:e=>`${aA(e)}<br><kbd>Enter</kbd> compare in the showroom`,run:r,preview:()=>[{hull:this.settings[t],color:n}],...i}}garage(e){let t=this.at,n=e.rival,r=R[+(e.color===R[0])],i=()=>{this.inGarage=!1,e.back(),this.at=Math.min(t,this.rows.length-1),this.draw()},a=[{label:`YOUR VEHICLE`,bind:{get:e.get,set:e.set},options:wk},{label:`AGAINST`,bind:{get:()=>n+1,set:e=>{n=e-1}},options:[`NOBODY`,...wk]},{label:`DONE`,run:i}];for(let t of a)t.preview=()=>[{hull:e.get(),color:e.color},...n>=0?[{hull:n,color:r}]:[]];this.show(`garage`,()=>oA(e.get(),n),a,``,i),this.root.style.setProperty(`--a`,sA(e.color)),this.root.style.setProperty(`--b`,sA(r))}alignHint(){let e=this.root.querySelector(`.hint`);if(!e||getComputedStyle(e).position!==`fixed`)return;let t=this.root.querySelector(`.title .premise`)??this.root.querySelector(`.online header h2`)??this.root.querySelector(`.sheet .rows .opt`),n=this.root.querySelector(`.title .premise`)??this.root.querySelector(`.sheet .rows`);if(!t||!n)return;let r=e.offsetWidth||400,i=this.root.querySelector(`.title .go-row`);if(i){let t=i.getBoundingClientRect();e.style.top=`${Math.round(Math.max(8,t.top+t.height/2-(e.offsetHeight||r)/2))}px`}else e.style.top=`${Math.round(t.getBoundingClientRect().top)}px`;let a=Math.max(n.getBoundingClientRect().right*+!n.classList.contains(`rows`),...[...this.root.querySelectorAll(`.rows .opt`)].map(e=>e.getBoundingClientRect().right));e.style.left=`${Math.round(Math.min(innerWidth-r-24,a+Math.max(36,innerWidth*.045)))}px`,this.drawLine()}drawLine(){let e=this.root.querySelector(`.hint-line`),t=this.root.querySelector(`.hint`),n=this.root.querySelectorAll(`.rows .opt`)[this.at];if(!e)return;if(!t||!n||!t.firstChild||getComputedStyle(t).position!==`fixed`){e.style.display=`none`;return}let r=n.getBoundingClientRect(),i=t.getBoundingClientRect(),a=r.right+6,o=r.top+r.height/2,s=i.left+i.width/2,c=i.top+i.height/2,l=s-a,u=c-o,d=Math.hypot(l,u)-i.width/2;d<8?e.style.display=`none`:Object.assign(e.style,{display:`block`,left:`${a}px`,top:`${o}px`,width:`${d}px`,transform:`rotate(${Math.atan2(u,l)}rad)`})}title(e){this.tabAt=0;let t=this.settings,n=()=>!!we(ns[t.mode]),r=()=>t.mode===eA;this.show(`title`,`${bk()}${xk}<p class="premise">The Office of Sentence Iteration offers every convict one appeal: a vehicle, an arena, and a live audience of millions. Complete the mission in the arena and you walk free.<br>O.S.I thanks you for your service to public morale.</p>`,[{label:`GO`,cls:`tabs-row go-row`,tabs:[{label:`LAUNCH`,run:()=>r()?e.practice():e.start()},...e.online?[{label:`PLAY ONLINE`,run:e.online}]:[]],hint:e=>e===1?`Up to six of you, with bots in the empty seats. Every mode works.`:r()?tA:n()?`${Sk[t.mode]}. Three minutes, most points wins.`:`Everyone starts with Laser Cannons. Everything better is lying on the floor.`},{label:`MODE`,key:`mode`,cls:`sep`,options:[...Sk,`PRACTICE`],hint:nA},{label:`TEAMS`,key:`size`,options:rA,when:n,hint:e=>e?`Bots fill the empty places on both sides.`:`Nobody in goal and no clock. A quiet place to work on your shot.`},{label:`ARENA`,key:`arena`,options:vn.map(e=>e.name),when:()=>!n(),hint:e=>vn[e].blurb},{label:`RIVALS`,key:`bots`,when:()=>!n()&&!r(),options:[`0`,`1`,`2`,`3`,`4`,`5`],hint:()=>t.players?`Bot convicts. An arena holds six in total.`:`Bot convicts. Playing solo, you always get at least one.`},{label:`DIFFICULTY`,key:`skill`,when:()=>!r(),options:[`SLEEPY`,`SHARP`,`VICIOUS`],hint:e=>[`They react late and miss often.`,`A fair fight.`,`They see gaps before you do.`][e]},this.ride(`YOUR VEHICLE`,`hull1`,R[0],()=>e.ride(0)),{label:`SETTINGS`,cls:`sep`,run:e.settings,hint:()=>`Sound, music, steering, camera shake and graphics detail.`}],`<kbd>↑↓</kbd> choose <kbd>←→</kbd> change <kbd>Enter</kbd> go`),this.alignHint()}sound(){return[{label:`VOLUME`,key:`volume`,options:[`OFF`,...Array.from({length:10},(e,t)=>`${(t+1)*10}%`)]},{label:`MUSIC`,key:`music`,options:[`OFF`,`ON`],hint:e=>e?`The soundtrack plays during matches.`:`No soundtrack. Engines, weapons and the announcer still play.`},{label:`STEERING`,key:`steer`,options:[`SMOOTH`,`SHARP`],hint:e=>`${e?`The nose snaps straight to a full turn. Quick, but a tap swings it a long way.`:`Turns build up: a tap of A or D nudges the nose for aiming, holding it turns hard.`} Online, the host picks for everyone.`},{label:`SHAKE`,key:`shake`,options:[`OFF`,`HALF`,`FULL`],hint:()=>`Camera shake and speed blur.`},{label:`DETAIL`,key:`detail`,options:[`LOW`,`HIGH`,`ULTRA`],hint:e=>[`No reflections or shadows. For older machines.`,`The full look at a sensible resolution.`,`Sharper everything. Wants a strong GPU.`][e]}]}sheet(e){this.show(`settings`,`<h2>SETTINGS</h2>`,[...this.sound(),{label:`CONTROLS`,cls:`sep`,run:()=>this.controls(()=>this.sheet(e)),hint:()=>`Change the keys you drive, shoot and jump with.`},{label:`HOW TO DRIVE`,run:()=>this.help(()=>this.sheet(e)),hint:()=>`The controls, keyboard and pad, and how a match works.`},{label:`DONE`,run:e}],``,e)}controls(t,n=0){let r=e=>this.controls(t,e);this.show(`controls`,`<h2>CONTROLS</h2>`,[...e.map(({id:e,label:t},n)=>({label:t,aside:l(e),cls:`bindrow`,run:()=>this.listen(t,t=>{o(e,t),r(n)},()=>r(n)),hint:()=>`Press Enter, then the key you want for ${t.toLowerCase()}. A key already in use swaps with it.`})),{label:`RESET TO DEFAULTS`,cls:`sep`,run:()=>{s(),r(e.length)},hint:()=>`WASD to drive, K to shoot, L to jump, Space for the barrier, C to change weapon, < for the ULTIMATE.`},{label:`BACK`,run:t}],`<kbd>Enter</kbd> change <kbd>Esc</kbd> back`,t,n)}listen(e,t,r){let i=document.createElement(`div`);i.className=`modal`,i.innerHTML=`<div class="modal-box"><b class="hint-head">${e}</b><p>Press the key you want.</p><p class="note">Escape cancels. Escape and M are kept for pause and mute.</p></div>`,document.body.append(i),document.body.classList.add(`modal-open`);let a=()=>{removeEventListener(`keydown`,o,!0),i.remove(),document.body.classList.remove(`modal-open`)},o=e=>{e.preventDefault(),e.stopImmediatePropagation(),e.repeat||(e.code===`Escape`?(a(),r()):n.has(e.code)||(a(),t(e.code)))};setTimeout(()=>addEventListener(`keydown`,o,!0),0)}help(e){this.show(`help`,`<h2>HOW TO DRIVE</h2>
      <table><tr><th></th><th>KEYBOARD</th><th>PAD</th></tr>
      <tr><td>Throttle</td><td>${l(`gas`)}</td><td>RT</td></tr>
      <tr><td>Steer</td><td>${l(`left`)} ${l(`right`)}</td><td>Stick</td></tr>
      <!-- Boost is switched off for now: <tr><td>Boost (with throttle)</td><td>Shift</td><td>LB</td></tr> -->
      <tr><td>Brake, tighter turn, reverse</td><td>${l(`brake`)}</td><td>LT</td></tr>
      <tr><td>Shoot</td><td>${l(`fire`)}</td><td>A / RB</td></tr>
      <tr><td>Jump</td><td>${l(`hop`)}</td><td>B</td></tr>
      <tr><td>Barrier (hold)</td><td>${l(`wall`)}</td><td>X</td></tr>
      <tr><td>Change weapon, ball camera</td><td>${l(`cycle`)}</td><td>Y</td></tr>
      <tr><td>ULTIMATE (all but the MULE)</td><td>${l(`ult`)}</td><td>LB</td></tr>
      <tr><td>Pause, mute</td><td>Esc, M</td><td>Start</td></tr></table>
      <ul><li><b>You only move while you hold the throttle.</b> Let go and you roll to a stop; hold brake when stopped to back up.</li>
      <li><b>Barriers only go down while you hold the key</b>, for up to three seconds at a time. The blue BARRIER bar under your HP drains as you lay; empty it and the barrier stops until you let go. Three seconds after you stop, it refills in one. Each stretch fades two and a half seconds after you lay it, so a long one trails away behind you; let go and the rest pulls back half again as fast. A rival who hits yours square is wrecked, and the kill is yours. Your own barrier never stops you, or your shots.</li>
      <li><b>The SANDWORM has an ULTIMATE.</b> The bar under its HP fills in thirty seconds of play; nothing makes it fill faster. Press ${l(`ult`)} to dive under the floor: for up to twenty-five seconds you go half as fast again, and nobody can see you, hit you or run into you, and you can see where you are through the floor. Press ${l(`ult`)} again to burst up: everyone inside the ring is wrecked.</li>
      <li><b>The SHIV has one too.</b> Press ${l(`ult`)} with a full bar and two clones split off either side of you for eight seconds. They jump, shoot and light a FORCEFIELD when you do, and nothing can hit them.</li>
      <li><b>The WARDEN has one too.</b> Press ${l(`ult`)} with a full bar and its cannon grows eight times as long and spins round for ten seconds. Anyone it sweeps across is wrecked.</li>
      <li><b>The BILGE RAT has one too.</b> Press ${l(`ult`)} with a full bar and for twelve seconds its propellers pull a wind tunnel in behind you, all the way back to the first wall or obstacle in the way. Anyone it touches is dragged to your propellers and wrecked; the only way out is NITRO.</li>
      <li><b>The JAILBREAK has one too.</b> Press ${l(`ult`)} with a full bar to call in an air raid: three waves of bombs fall all over the arena. A red circle marks where each one will land; anyone inside it when it does is wrecked, unless they are inside a FORCEFIELD. Your own bombs cannot hurt you.</li>
      <li><b>The SEARCHLIGHT has one too.</b> Press ${l(`ult`)} with a full bar and five tornadoes spin up under you and tear outward, growing as they go and bouncing round the arena for twelve seconds. Anyone they touch is wrecked.</li>
      <li><b>The CHAIN GANG has one too.</b> Press ${l(`ult`)} with a full bar and its five roof lights go off like a flashbang, once a second, ten times: each time, everyone within 60 m is thrown 100 m straight away from you. Anyone thrown into a wall, a post, a ramp's side or a barrier blows up.</li>
      <li><b>The PAROLE has one too.</b> Press ${l(`ult`)} with a full bar and for three seconds both fans fire rings out behind you. They fly until they hit a wall, a post or a car, and whoever they touch is wrecked.</li>
      <li><b>The KITE has one too.</b> Press ${l(`ult`)} with a full bar and for six seconds its tail hunts anyone within 100 m: it shoots out to the nearest, wraps round them and flings them off in a random direction, then goes after the next. They fly on until they hit something solid and blow up. Once the tail picks you there is no escape, not even NITRO.</li>
      <li><b>So does the VISITOR (the UFO).</b> Press ${l(`ult`)} with a full bar and it rises high off the floor for five seconds, shining a beam straight down. Anyone the beam touches is wrecked; up there, rams, barriers and most shots pass underneath you.</li>
      <li><b>Angle decides everything.</b> Hit a barrier square and you wreck. Clip it shallow and you slide. Jump to clear one.</li>
      <li><b>Shots fly straight through barriers.</b> To get past one, jump it, go round it, or wait for it to fade.</li>
      <li><b>Ramps throw you.</b> Hit a jump fast for more air. Catwalks have sheer sides: go up the ends.</li>
      <!-- Boost is switched off for now: <li><b>Skim</b> along a rival's barrier to refill boost faster.</li> -->
      <li>Carry three weapons on top of your Laser Cannons, which never run dry.</li>
      <li><b>Shockwave</b> sends a ground wave 300 ft out that wrecks everyone it touches. Jump as it reaches you.</li>
      <li><b>In sports</b> nothing can wreck you. Hold brake to stop and reverse. Jump, then jump again in the air to dodge forward.</li>
      <li><b>Basketball and field goals:</b> drive into the ball to carry it. Hold fire, let go in the green. Ram a carrier to knock it loose.</li></ul>`,[{label:`BACK`,run:e}],``,e)}pause(e,t,n,r){this.show(r?`practice`:`pause`,`<h2>${t||r?`PAUSED`:`STILL RUNNING`}</h2>`,[{label:`RESUME`,run:e,hint:()=>t||r?``:`Online matches do not wait.`},...r?[{label:`SKIP THIS LESSON`,run:r.skip,when:()=>!!r.skip},{label:`SKIP TO THE FIGHT`,run:r.spar,when:()=>!!r.spar},{label:`ENEMIES`,bind:r.fight,options:[`DRIVE ABOUT`,`FIGHT BACK`],when:()=>!!r.fight&&!r.skip,hint:()=>`They cannot wreck you either way.`},{label:`START LESSONS OVER`,run:r.restart,when:()=>!!r.restart},{label:`ARENA`,key:`arena`,options:vn.map(e=>e.name),hint:e=>vn[e].blurb},this.ride(`YOUR VEHICLE`,`hull1`,R[0],r.ride)]:t?[{label:`RESTART MATCH`,run:t}]:[],...this.sound(),{label:t||r?`MAIN MENU`:`LEAVE ROOM`,run:n}],``,e)}online(e,t,n=``,r=null,i=!1){let a=(r??[]).map(e=>({label:`${e.code} · ${e.host}`,aside:`${e.players}/6 PLAYERS`,cls:`room`,run:()=>t.enter(e.code),head:`Room ${e.code}`,hint:()=>`${Sk[ns.indexOf(e.mode)]??e.mode}${e.arena?` in ${e.arena}`:``}. ${e.players} of 6 here${e.playing?`, mid-match: you join when it ends`:`, waiting to start`}.`}));i||(this.tabAt=0);let o=i?Math.min(this.at,4+a.length):0;this.show(`online`,`${xk}<h2>PLAY ONLINE</h2><p class="note">${n}</p>`,[{label:`YOUR NAME:`,text:{get:()=>e.name,set:t=>{e.name=t},max:13,hold:e.fallback,cls:`cyan`},hint:()=>`Optional. Leave it empty and you play as ${e.fallback}.`},this.ride(`YOUR VEHICLE`,`hull1`,R[0],t.ride),{label:`LOBBIES`,cls:`tabs-row sep`,tabs:[{label:`OPEN ROOMS`,run:t.refresh},{label:`JOIN LOBBY VIA CODE`,run:t.join},{label:`CREATE LOBBY`,run:t.create}],hint:e=>[`Every open room on the server, waiting rooms first. Pick one below to join it.`,`Have a code from a friend? Type it in and you are in their lobby.`,`Make your own lobby. You get a four-letter code to share.`][e]},...a,{label:r===null?`LOOKING FOR ROOMS...`:r.length?`CLICK TO REFRESH`:`NO OPEN ROOMS. CLICK TO REFRESH`,run:t.refresh,head:`Open rooms`,cls:`room room-last${r&&!r.length?` room-empty`:``}`,hint:()=>`Every open room on the server, waiting rooms first. Pick one to join it.`},{label:`BACK`,run:t.back}],``,t.back,o)}lobby(e,t,n){let r=e.players.find(t=>t.id===e.you),i=!!r?.host,a=e.settings,o=!!we(a.mode),s=e=>t.settings(Object.assign(a,e)),c=e.players.map(t=>`<tr class="${t.id===e.you?`me`:``}"><td>${t.id===e.you?`<span class="pre">YOUR NAME:</span> `:``}${t.name}${t.id===e.you?` <button class="chg" type="button" tabindex="-1">CHANGE</button>`:``}</td><td>${t.id===e.you?`<span class="pre">VEHICLE:</span> `:``}${P[t.hull].name} ${P[t.hull].kind}${t.id===e.you?` <button class="chg veh" type="button" tabindex="-1">CHANGE</button>`:``}</td>${o?`<td style="color:${sA(V[t.team].color)}">${V[t.team].name}</td>`:``}<td>${t.away?`RECONNECTING`:t.host?`HOST`:``}</td></tr>`).join(``),l=i?[{label:`START MATCH`,run:t.start,when:()=>!e.playing,hint:()=>e.players.length===1?`Nobody else is here yet. Bots will keep you company.`:`Everyone goes at once.`},{label:`MODE`,bind:{get:()=>ns.indexOf(a.mode),set:e=>s({mode:ns[e]})},options:Sk,hint:nA},{label:`TEAMS`,bind:{get:()=>a.size-1,set:e=>s({size:e+1})},options:rA.slice(1),when:()=>o,hint:()=>`Bots fill the empty places on both sides.`},{label:`ARENA`,bind:{get:()=>a.arena,set:e=>s({arena:e})},options:vn.map(e=>e.name),when:()=>!o,hint:e=>vn[e].blurb},{label:`BOTS`,when:()=>!o,bind:{get:()=>a.bots,set:e=>s({bots:e})},options:[`0`,`1`,`2`,`3`,`4`,`5`],hint:()=>`They only take seats nobody is using.`},{label:`DIFFICULTY`,bind:{get:()=>a.skill,set:e=>s({skill:e})},options:Ck},{label:`STEERING`,bind:{get:()=>a.steer??0,set:e=>s({steer:e})},options:[`SMOOTH`,`SHARP`],hint:e=>`Everyone in the match steers this way. ${e?`The nose snaps straight to a full turn.`:`Turns build up: a tap nudges the nose, holding it turns hard.`}`}]:[],u=e.playing?`A match is running. You are in the next one.`:i?``:`${Sk[ns.indexOf(a.mode)]}${o?`, ${rA[a.size].toLowerCase()}`:` in ${vn[a.arena].name}, ${a.bots} bots`}, ${a.steer?`sharp`:`smooth`} steering. Waiting for the host to start.`;this.show(`lobby`,`<h2>ROOM <em>${e.code}</em></h2><table>${c}</table><p class="note">${u}</p>`,[...l,{label:`YOUR SIDE`,bind:{get:()=>r?.team??0,set:e=>t.side(e)},options:V.map(e=>e.name),when:()=>o&&!e.playing,hint:()=>`Three a side at most.`},{label:`COPY INVITE LINK`,run:t.copy,hint:()=>t.link},{label:`LEAVE`,run:t.leave}],``,t.leave,n?this.at:0),this.root.querySelector(`.lobby .chg:not(.veh)`)?.addEventListener(`click`,()=>{this.onSound(`ok`),t.rename()}),this.root.querySelector(`.lobby .chg.veh`)?.addEventListener(`click`,()=>{this.onSound(`ok`),t.vehicle()})}pickVehicle(e,t,n){this.modal?.remove();let r=e,i=document.createElement(`div`);i.className=`modal`,i.innerHTML=`<div class="modal-box"><b class="hint-head">YOUR VEHICLE</b><canvas class="portrait"></canvas><div class="pick"><button type="button" class="prev">‹</button><div class="pick-name"></div><button type="button" class="next">›</button></div><div class="modal-buttons"><button type="button" class="ok">SAVE</button><button type="button" class="no">CANCEL</button></div></div>`;let a=i.querySelector(`.pick-name`),o=new ck(i.querySelector(`canvas`)),s=()=>{a.innerHTML=`<b>${P[r].name}</b><span>${P[r].kind}</span><i>${r+1} / ${P.length}</i>`,o.show(r,t)},c=e=>{r=(r+e+P.length)%P.length,this.onSound(`move`),s()},l=()=>{o.dispose(),i.remove(),document.body.classList.remove(`modal-open`),this.modal=void 0,this.draw()},u=()=>{this.onSound(`ok`),l(),n(r)},d=()=>{this.onSound(`back`),l()};i.querySelector(`.prev`).onclick=()=>c(-1),i.querySelector(`.next`).onclick=()=>c(1),i.querySelector(`.ok`).onclick=u,i.querySelector(`.no`).onclick=d,i.onclick=e=>{e.target===i&&d()},i.tabIndex=-1,i.onkeydown=e=>{e.stopPropagation(),e.key===`ArrowLeft`||e.key===`a`||e.key===`A`?c(-1):e.key===`ArrowRight`||e.key===`d`||e.key===`D`?c(1):e.key===`Enter`?(e.preventDefault(),u()):e.key===`Escape`&&(e.preventDefault(),d())},document.body.append(i),document.body.classList.add(`modal-open`),this.modal=i,s(),setTimeout(()=>i.focus())}prompt(e,t,n,r,i,a=`SAVE`){this.modal?.remove();let o=document.createElement(`div`);o.className=`modal`,o.innerHTML=`<div class="modal-box"><b class="hint-head">${e}</b><input maxlength="${r}" spellcheck="false" autocomplete="off"><div class="modal-buttons"><button type="button" class="ok">${a}</button><button type="button" class="no">CANCEL</button></div></div>`;let s=o.querySelector(`input`);s.value=t,s.placeholder=n,s.oninput=()=>{s.value=s.value.toUpperCase()};let c=()=>{o.remove(),document.body.classList.remove(`modal-open`),this.modal=void 0},l=()=>{this.onSound(`ok`),i(s.value.trim()),c()},u=()=>{this.onSound(`back`),c()};o.querySelector(`.ok`).onclick=l,o.querySelector(`.no`).onclick=u,o.onclick=e=>{e.target===o&&u()},o.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`?(e.preventDefault(),l()):e.key===`Escape`&&(e.preventDefault(),u())},document.body.append(o),document.body.classList.add(`modal-open`),this.modal=o,setTimeout(()=>{s.focus(),s.select()})}results(e,t,n,r,i){this.show(`results`,`<h2 style="color:${t}">${e}</h2>${n}`,r?[{label:`PLAY AGAIN`,run:r},{label:`MAIN MENU`,run:i}]:[{label:`LEAVE ROOM`,run:i,hint:()=>`Back to the lobby in a few seconds.`}],``,r?i:void 0)}},lA=e=>document.getElementById(e),uA=6,dA=new CO(lA(`stage`)),fA=new ak(lA(`hud`),lA(`tags`)),pA=new cA(lA(`ui`)),mA=new at,hA=new ut,gA=new dt,_A,vA=[],yA=`title`,bA=0,xA=null,SA=null,CA=0,wA=0,TA=1,EA=0,ej=performance.now(),tj=new URLSearchParams(location.search),nj=`deathtron.name`,rj={name:``,fallback:as(),code:(tj.get(`room`)??``).toUpperCase().replace(/[^A-Z]/g,``).slice(0,4)};try{let e=localStorage.getItem(nj)??``;rj.name=e===`PILOT`?``:e}catch{}var ij=()=>Math.random()*2**31|0;function aj(e){sj(mi(e),e.players.flatMap((e,t)=>e.bot?[]:[t]))}function oj(){mA.playMusic(Cn(_A.config).theme===`snow`)}function sj(e,t){_A=e,vA=t,dA.load(_A,vA),document.body.classList.toggle(`ink`,Cn(e.config).theme===`paper`),vA.length?fA.load(_A,vA):fA.clear(),CA=wA=EA=0,hA.reset()}var cj=``;function lj(e={mode:ns[pA.settings.mode],arena:pA.settings.arena}){let t=e.mode;cj=`${t}:${e.arena}`,we(t)?aj(_r(t,ij(),0,[0,1].map(e=>({name:xe[4+e],hull:e*3,team:e,bot:!0})),2,2,xe)):aj({seed:ij(),mode:`frenzy`,arena:e.arena,goal:9999,players:de(5).map((e,t)=>({name:xe[t],hull:e,bot:!0,skill:2}))})}var uj=0;function dj(){clearTimeout(uj),uj=window.setTimeout(()=>{if(yA!==`title`||we(ns[pA.settings.mode]))return;let e=vn.length,t=pA.settings.arena,n=[t,(t+1)%e,(t-1+e)%e].map(e=>vn[e]);dA.keepOnly(n);let r=n.find(e=>!dA.ready(e));r&&(dA.prepare(r),dj())},1500)}function fj(e=!0){gj(),SA=null,mA.stopMusic(),yA=`title`,hA.active=!1,e&&lj(),dj(),pA.title({start:Tj,online:()=>_j(),practice:()=>mj(),settings:()=>pA.sheet(()=>fj(!1)),help:()=>pA.help(()=>fj(!1)),ride:e=>pj(e?`hull2`:`hull1`,()=>fj(!1),e?pA.settings.hull1:pA.settings.players?pA.settings.hull2:void 0)})}function pj(e,t,n=(pA.settings[e]+1)%P.length){pA.garage({get:()=>pA.settings[e],set:t=>pA.choose(e,t),rival:n,color:R[e===`hull1`?0:1],back:t})}function mj(e=0){aj({seed:ij(),mode:`practice`,arena:pA.settings.arena,goal:0,safe:!0,players:[{name:`YOU`,hull:pA.settings.hull1,bot:!1},...Array.from({length:Math.min(3,Math.max(1,pA.settings.bots))},(t,n)=>({name:xe[n],hull:(pA.settings.hull1+n*3+3)%P.length,bot:!0,skill:pA.settings.skill,passive:e<Cs.length}))]}),SA=new Ts(0,e),oj(),Ej()}function hj(){let e=SA.lesson,t=navigator.getGamepads().some(e=>e?.connected);e?fA.coach(`${SA.at+1} OF ${Cs.length}`,e.title,e.text,t?e.pad:e.keys.replace(/\{(\w+)\}/g,(e,t)=>l(t)),SA.share):fA.coach(`PRACTICE`,`FIGHT`,_A.skiffs[1].brain?.passive?`They are only driving about. Turn the fight back on from the pause menu.`:`They shoot back now, but they cannot wreck you. Calm them down or change ride from the pause menu.`,t?`START`:`ESC`,1)}function gj(){xA?.close(),xA=null}function _j(e=``){gj(),yA!==`title`&&(yA=`title`,hA.active=!1,lj()),Sj(e)}var vj=`wss://deathtron-server-mo3clq3rmq-ue.a.run.app/api/ws`,yj=vj.replace(/^ws/,`http`).replace(/\/api\/ws$/,`/api/rooms`),bj=null,xj=()=>{};function Sj(e,t=!1){let n={create:()=>Cj(``),back:()=>fj(!1),join:()=>pA.prompt(`JOIN LOBBY`,rj.code,`ENTER CODE HERE`,4,e=>{rj.code=e.replace(/[^A-Z0-9]/g,``),rj.code.length===4?Cj(rj.code):_j(`That code needs four letters.`)},`JOIN`),ride:()=>pj(`hull1`,()=>xA?.room?wj(xA.room):Sj(xA?`Connecting...`:``)),enter:e=>{rj.code=e,Cj(e)},refresh:()=>{bj=null,Sj(e,!0)}};xj=n.join,pA.online(rj,n,e,bj,t),bj===null&&fetch(yj,{cache:`no-store`}).then(e=>e.ok?e.json():[]).catch(()=>[]).then(t=>{bj=Array.isArray(t)?t:[],pA.screen===`online`&&!xA&&pA.online(rj,n,e,bj,!0),setTimeout(()=>{bj=null},4e3)})}async function Cj(e){e===``&&rj.code&&tj.has(`room`)&&(rj.code=``);let t=rj.name.trim()?os(rj.name):rj.fallback,n=pA.settings.hull1;try{rj.name.trim()?localStorage.setItem(nj,t):localStorage.removeItem(nj)}catch{}let r=new ys(vj,Number(tj.get(`lag`))/2||0);_j(`Connecting...`),xA=r,r.onError=e=>{xA===r&&_j(e)},r.onClose=()=>{xA===r&&(r.room&&(rj.code=r.room.code),_j(`Lost the connection. JOIN ROOM puts you back in.`))},r.onRoom=e=>{xA===r&&wj(e)},r.onStart=()=>{xA===r&&r.world&&(sj(r.world,[r.seat]),oj(),Ej())};try{await(e?r.join(e,t,n):r.create(t,n))}catch(e){xA===r&&_j(e.message)}}function wj(e){let t=xA;if(e.playing&&t.world||e.playing&&e.players.some(t=>t.id===e.you&&t.playing))return;let n=yA===`lobby`,r={mode:e.settings.mode,arena:e.settings.arena};if(n?`${r.mode}:${r.arena}`!==cj&&!pA.inGarage&&lj(r):(yA=`lobby`,hA.active=!1,lj(r)),pA.inGarage)return;let i=`${location.origin}${location.pathname}?room=${e.code}`;pA.lobby(e,{vehicle:()=>{let e=t.room?.players.find(e=>e.id===t.room?.you);pA.pickVehicle(e?.hull??pA.settings.hull1,R[Math.max(0,t.room?.players.indexOf(e)??0)],e=>{pA.choose(`hull1`,e),t.setHull(e)})},rename:()=>pA.prompt(`YOUR NAME`,rj.name,rj.fallback,13,e=>{rj.name=e;try{e?localStorage.setItem(nj,os(e)):localStorage.removeItem(nj)}catch{}t.setName(e.trim()?os(e):rj.fallback)}),link:i,settings:e=>t.setSettings(e),hull:e=>t.setHull(e),side:e=>t.setSide(e),start:()=>t.start(),leave:()=>fj(!1),ride:()=>{let n=()=>t.room?.players.find(e=>e.id===t.room.you),r=e.players.findIndex(t=>t.id===e.you),i=e.players.find(t=>t.id!==e.you);pA.garage({get:()=>n()?.hull??0,set:e=>{let r=n();r&&(r.hull=e),t.setHull(e)},rival:i?.hull??((n()?.hull??0)+1)%P.length,color:R[Math.max(0,r)],back:()=>{t.room&&wj(t.room)}})},copy:()=>{navigator.clipboard?.writeText(i).catch(()=>{})}},n)}function Tj(){if(pA.settings.mode===eA){mj();return}SA=null;let e=pA.settings,t=e.players+1,n=ns[e.mode];if(we(n)){let r=[e.hull1,e.hull2].slice(0,t).map((n,r)=>({name:t===1?`YOU`:`P${r+1}`,hull:n,team:r&&e.versus?1:0}));aj(_r(n,ij(),e.size?B.seconds:0,r,e.size,e.skill,xe)),oj(),Ej();return}let r=Math.min(uA-t,t===1?Math.max(1,e.bots):e.bots);aj({seed:ij(),mode:n,arena:e.arena,goal:n===`frenzy`||n===`escape`?10:3,players:[...[e.hull1,e.hull2].slice(0,t).map((e,n)=>({name:t===1?`YOU`:`P${n+1}`,hull:e,bot:!1})),...de(r,Math.random,[e.hull1,e.hull2].slice(0,t)).map((t,n)=>({name:xe[n],hull:t,bot:!0,skill:e.skill}))]}),oj(),Ej()}function Ej(){!xA&&_A.config.safe&&(_A.skiffs[0].hull!==pA.settings.hull1||_A.config.arena!==pA.settings.arena)?mj(SA?.at):(pA.close(),yA=`play`,hA.active=!0,hA.reset(),mA.holdMusic(!1))}function eM(){yA!==`play`||dA.renderer.xr.isPresenting||(yA=`pause`,hA.active=!1,xA||mA.holdMusic(!0),tM())}function tM(){pA.pause(Ej,xA||_A.config.safe?null:Tj,fj,_A.config.safe?{skip:SA?.lesson?()=>{SA.skip(_A),Ej()}:void 0,spar:SA?.lesson?()=>mj(Cs.length):void 0,restart:SA?()=>mj():void 0,fight:SA?{get:()=>+!_A.skiffs[1].brain?.passive,set:e=>ws(_A,e===1)}:void 0,ride:()=>pj(`hull1`,tM)}:void 0)}function nM(e){if(yA=`results`,hA.active=!1,dA.renderer.xr.getSession()?.end().catch(()=>{}),_A.ball){rM(e);return}let t=_A.config.mode===`survival`,n=_A.config.mode===`escape`,r=e=>`#${e.toString(16).padStart(6,`0`)}`,i=e=>e.escaped||99,a=[..._A.skiffs].sort((e,r)=>(n?i(e)-i(r):0)||(t?r.rounds-e.rounds:0)||r.kills-e.kills||e.deaths-r.deaths),o=a.map(e=>`<tr style="color:${r(e.color)}"><td>${e.name}</td><td>${P[e.hull].name}</td>${t?`<td>${e.rounds}</td>`:``}${n?`<td>${e.escaped?ik(e.escaped):`LOCKED IN`}</td>`:``}<td>${wD(e.kills)}</td><td>${e.mercies}</td><td>${e.deaths}</td></tr>`).join(``),s=_A.skiffs[e>=0?e:a[0].id],c=vA.map(e=>_A.skiffs[e]).find(e=>e.escaped)??_A.skiffs[vA[0]],l=n?vA.length===1&&c?c.escaped===1?`YOU ESCAPED FIRST`:c.escaped?`YOU ESCAPED ${ik(c.escaped)}`:`LOCKED IN`:`${s.name} ESCAPED FIRST`:s.name===`YOU`?`PARDON GRANTED`:`${s.name} WALKS FREE`;pA.results(l,r(n&&c?c.color:s.color),`<table><tr><th>CONVICT</th><th>RIDE</th>${t?`<th>ROUNDS</th>`:``}${n?`<th>OUT</th>`:``}<th>WRECKS</th><th>MERCY</th><th>LOST</th></tr>${o}</table>`,xA?null:Tj,fj)}function rM(e){let t=e=>`#${e.toString(16).padStart(6,`0`)}`,n=V[e],[r,i]=_A.score,a=vA.some(t=>_A.skiffs[t].team===e),o=vA.length>1&&new Set(vA.map(e=>_A.skiffs[e].team)).size>1,s=[..._A.skiffs].sort((t,n)=>(t.team===e?0:1)-(n.team===e?0:1)||n.points-t.points||n.touches-t.touches).map(e=>`<tr style="color:${t(e.color)}"><td>${e.name}</td><td>${P[e.hull].name}</td><td>${e.points}</td><td>${e.touches}</td></tr>`).join(``);pA.results(o||!vA.length?`${n.name} WINS`:a?`YOUR SIDE WINS`:`${n.name} WINS`,t(n.color),`<p class="final"><span style="color:${t(V[0].color)}">${V[0].name} ${r}</span> <span style="color:${t(V[1].color)}">${i} ${V[1].name}</span></p><table><tr><th>PILOT</th><th>RIDE</th><th>POINTS</th><th>TOUCHES</th></tr>${s}</table>`,xA?null:Tj,fj)}function iM(){mA.volume=pA.settings.volume/10,mA.music=pA.settings.music===1,dA.shake=pA.settings.shake/2,hA.sharp=pA.settings.steer===1,TA!==pA.settings.detail&&dA.setDetail(TA=pA.settings.detail),mA.apply()}function aM(e){if(e.length){if(dA.renderer.xr.isPresenting&&vA.length){let t=vA[0],n=e=>_A.skiffs[e]?.name??``;for(let r of e)r.type===`death`&&r.id===t?dA.vr.say(r.by>=0?`WRECKED BY ${n(r.by)}`:`WRECKED`):r.type===`death`&&r.by===t?dA.vr.say(`WRECK  ${n(r.id)}`):r.type===`mercy`&&r.by===t?dA.vr.say(`MERCY KILL`):r.type===`cleared`&&r.id===t?dA.vr.say(`EXIT OPEN`):r.type===`pickup`&&r.id===t&&dA.vr.say(Se(r.kind).name)}if(dA.handle(_A,e),yA!==`title`&&yA!==`lobby`&&mA.handle(_A,e,vA),vA.length){fA.handle(_A,e);for(let t of e)!xA&&t.type===`death`&&(vA.includes(t.id)||vA.includes(t.by))&&(wA=.07)}}}pA.onChange=e=>{iM(),(e===`arena`||e===`mode`)&&yA===`title`&&lj(),yA===`title`&&dj()},pA.onSound=e=>mA.ui(e),pA.onPreview=e=>dA.preview(e);for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>mA.unlock());addEventListener(`keydown`,e=>{e.repeat||e.target instanceof HTMLInputElement||(e.code===`KeyM`&&(mA.muted=!mA.muted,mA.apply()),e.code===`Escape`&&!e.defaultPrevented&&eM())}),addEventListener(`blur`,eM),document.addEventListener(`visibilitychange`,()=>{document.hidden&&eM()});var oM=document.createElement(`button`);oM.className=`vr-enter`,oM.textContent=`ENTER VR`,oM.hidden=!0,document.body.appendChild(oM),hA.xr=()=>dA.renderer.xr.getSession()?.inputSources,navigator.xr?.isSessionSupported(`immersive-vr`).then(e=>{oM.hidden=!e}).catch(()=>{}),oM.addEventListener(`click`,async()=>{mA.unlock();try{let e=await navigator.xr.requestSession(`immersive-vr`,{optionalFeatures:[`local-floor`]});await dA.renderer.xr.setSession(e),oM.hidden=!0,e.addEventListener(`end`,()=>{oM.hidden=!1}),yA===`title`||yA===`results`?Tj():yA===`pause`&&Ej()}catch(e){console.warn(`VR session failed`,e)}}),iM(),fj(),rj.code&&(_j(),xj()),dA.renderer.setAnimationLoop(function(e){let t=Math.min(.1,(e-ej)/1e3);ej=e;for(let e of gA.poll())pA.open?pA.command(e===`start`?`ok`:e):e===`start`&&eM();if(dA.previewing){dA.renderPreview(t);return}if(yA===`finish`){for(let e=0;e<1500&&_A.phase!==`matchEnd`&&_A.tick<bA;e++)wo(_A,{});(_A.phase===`matchEnd`||_A.tick>=bA)&&nM(_A.winner),dA.render(_A,1,0),mA.engine(null,vA);return}let n=yA!==`pause`||!!xA,r=xA?.world?xA:null,i=!r&&yA===`play`&&_A.config.mode===`survival`&&_A.phase===`play`&&vA.every(e=>!_A.skiffs[e].alive);if(r){for(r.sync(),CA+=r.scale(t);CA>=N;){CA-=N;let e=r.tick(yA===`play`?hA.read(0,1):fi);hA.endTick(),_A=r.world,aM(e)}_A=r.world;let{events:e,drifts:n}=r.drain();for(let e of n){let t=e.id===-1?dA.ballDrift:dA.drift[e.id];t.x+=e.x,t.y+=e.y,t.z+=e.z,t.h+=e.h}aM(e)}else if(n)for((wA-=t)<=0&&(CA+=t*(i?2.5:1));CA>=N;){CA-=N;let e={};yA===`play`&&vA.forEach((t,n)=>{e[t]=hA.read(n,vA.length)}),hA.endTick();let t=wo(_A,e);aM(t),SA?.watch(_A,t)&&(mA.ui(`ok`),fA.praise(SA.lesson?`GOOD`:`READY`))}let a=vA.some(e=>dA.beams.busy(e));yA===`play`&&_A.phase===`matchEnd`&&(EA+=t)>1.4&&!a?nM(_A.winner):yA===`play`&&!xA&&_A.config.mode===`escape`&&vA.length&&vA.every(e=>_A.skiffs[e].escaped)&&_A.phase!==`matchEnd`&&!a&&(yA=`finish`,hA.active=!1,bA=_A.tick+36e3),dA.render(_A,CA/N,n?t:0),mA.engine(yA===`play`?_A:null,vA),vA.length&&fA.update(_A,dA,t,i),r&&fA.setPing(r.ahead,r.waiting),SA&&hj()});