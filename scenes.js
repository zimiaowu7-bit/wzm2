(() => {
  const ink='#21152e', plum='#563157', pink='#fb75a4', gold='#ffc780', teal='#60d9c9', white='#fff0d2', rust='#b15d58';
  const skin=['#dd9868','#f2b784','#ab705b','#f8c69c'], hair=['#34223a','#71414a','#302443','#85404b'], shirts=[teal,pink,'#aa92e3',gold];
  const names=['群聊草稿','卡座俯视图','朋友的消息','今夜酒单','第一轮上酒','桌游结算','真心话大冒险','手机锁屏','倒数瞬间','零点后的卡座','新年第一杯','记忆留影'];
  function render(canvas,paint,animated) {
    const c=canvas.getContext('2d'); if(!c)return;
    const width=canvas.width,height=canvas.height;
    const detailed=canvas.classList.contains('pixel-choice') || canvas.classList.contains('pixel-profile') || canvas.classList.contains('pixel-scene');
    if(detailed){canvas.width=width*2;canvas.height=height*2;c.scale(2,2)}
    const pixel=detailed?2:1;
    const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x*pixel)/pixel,Math.round(y*pixel)/pixel,w,h)};
    const label=(s,x,y,k=white,n=9)=>{c.fillStyle=k;c.font='bold '+n+'px monospace';c.fillText(s,x,y)};
    const poly=(pts,k)=>{let yy=pts.map(p=>p[1]);for(let y=Math.min(...yy);y<Math.max(...yy);y++){let hit=[];for(let i=0;i<pts.length;i++){let [a,b]=pts[i],[d,e]=pts[(i+1)%pts.length];if((b<=y&&e>y)||(e<=y&&b>y))hit.push(a+(y-b)*(d-a)/(e-b))}hit.sort((a,b)=>a-b);for(let i=0;i+1<hit.length;i+=2)rect(Math.ceil(hit[i]),y,Math.ceil(hit[i+1])-Math.ceil(hit[i]),1,k)}};
    const box=(x,y,w,h,k)=>{rect(x+2,y,w-4,h,ink);rect(x,y+2,w,h-4,ink);rect(x+2,y+2,w-4,h-4,k)};
    const star=(x,y,k)=>{rect(x,y-2,1,5,k);rect(x-2,y,5,1,k)};
    const person=(x,y,i)=>{rect(x-6,y+8,13,10,ink);rect(x-5,y+8,11,9,shirts[i]);rect(x-4,y,9,8,skin[i]);rect(x-5,y-2,10,4,hair[i]);rect(x-5,y,2,6,hair[i]);rect(x+2,y+3,1,1,ink);rect(x-1,y+3,1,1,ink);
      rect(x+2,y+3,.5,.5,white);rect(x-1,y+3,.5,.5,white);
      rect(x,y+6,3,.5,rust);rect(x-2,y+5,1,.5,pink);rect(x+3,y+5,1,.5,pink);
      rect(x-3,y-1,5,.5,'#c88b8b88');rect(x-3,y,4,.5,'#f0b9aa55');
      rect(x-4,y+9,1,6,'#ffe2c366');rect(x+4,y+9,1,7,'#21152e77');
      rect(x-2,y+9,5,.5,white);rect(x,y+10,.5,6,'#21152e77');rect(x+1,y+12,1,1,gold)};
    const drink=(x,y,i,t=0)=>{ // base coordinates at upper left
      if(i===1){poly([[x,y+2],[x+23,y+2],[x+12,y+14]],'#c0cddd');poly([[x+4,y+5],[x+19,y+5],[x+12,y+12]],'#ff9db7');rect(x+11,y+13,2,10,white);rect(x+6,y+23,12,2,white);rect(x+12,y+3,5,2,pink);rect(x+15,y+1,3,2,'#e34c7b')}
      else {const h=i===2?15:22,top=y+23-h;box(x+3,top,17,h,'#c5d9da');rect(x+6,top+2,11,h-4,'#47475c');rect(x+6,top+5,11,h-7,['#79478d','', '#d98b4c','#8ed4be'][i]);rect(x+5,top+1,2,h-4,white);if(i===0){for(let j=0;j<3;j++){box(x+9+j*3,top-2-j%2*2,6,6,'#6968b7');rect(x+11+j*3,top-j%2*2,1,1,'#c2baf8')}}if(i===2){box(x+7,top+3,7,7,'#d6cbb1');rect(x+15,top-1,6,2,'#ffa84c');rect(x+19,top,2,5,'#fa804c')}if(i===3){rect(x+15,top-2,4,13,'#449b77');rect(x+16,top-1,2,10,'#c7ed96');for(let j=0;j<3;j++)rect(x+8+j*2,top+6+(j*3+Math.floor(t))%10,1,1,white)}}};
    const seat=(x,y,i)=>{box(x,y,19,15,shirts[i]);rect(x+3,y+3,13,5,plum);rect(x+4,y+10,11,2,white)};
    const card=(x,y,i)=>{box(x,y,16,22,white);rect(x+3,y+3,10,1,shirts[i]);rect(x+3,y+18,10,1,shirts[i]);label(['A','K','Q','J'][i],x+5,y+15,plum,9)};
    const camera=(x,y)=>{box(x,y,22,13,'#9da9c3');rect(x+3,y-2,8,3,ink);box(x+7,y+2,10,9,plum);rect(x+10,y+5,4,3,teal);rect(x+17,y+3,2,2,white)};
    const scene={rect,box,poly,label,star,person,drink,seat,card,camera};
    let start=performance.now(),frame=-1;
    const motion=animated&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run=now=>{const t=motion?(now-start)/170:36;const f=Math.floor(t);
      if(f!==frame){c.clearRect(0,0,canvas.width,canvas.height);paint(scene,t);
        if(detailed){
          c.globalAlpha=.12;
          for(let y=0;y<height;y+=.5) for(let x=0;x<width;x+=.5){
            const grain=(Math.imul(x*2+33,1597334677)^Math.imul(y*2+121,3812015801))>>>0;
            if(grain%41<3){c.fillStyle=grain%2?'#ffe4b0':'#190e24';c.fillRect(x,y,.5,.5)}
          }
          c.globalAlpha=1;
          for(let i=0;i<4;i++){c.fillStyle=i%2?'#f681a3':'#7fc8c1';c.fillRect(width-5-i*2,4+i*3,1,.5)}
        }
        frame=f}
      if(motion&&canvas.isConnected&&(!canvas.dataset.once||t<32))requestAnimationFrame(run)};
    if(motion){paint(scene,0);requestAnimationFrame(run)}else run(start);
  }
  function canvas(parent,w,h,name,cls,before=false){const el=document.createElement('canvas');el.width=w;el.height=h;el.className=cls;el.setAttribute('role','img');el.setAttribute('aria-label',name);before?parent.prepend(el):parent.append(el);return el}
  function room(g,t){const {rect,box,star}=g;
    rect(0,0,192,72,'#302540');rect(0,0,192,25,'#393147');for(let i=0;i<10;i++)rect(i*21,17,15,1,'#594051');
    for(let x of [4,148]){box(x,4,40,31,'#775174');rect(x+3,8,34,5,'#9a6881');rect(x+3,13,34,7,'#c9848d');for(let j=0;j<8;j++)rect(x+3+4*j,22-(j*5%8),4,10+(j*5%8),'#493758');rect(x+19,6,2,27,ink);rect(x+2,22,36,2,ink)}
    for(const x of [4,148]){
      rect(x+2,8,36,1,'#ca9c83');rect(x+2,32,36,1,'#bb826f');
      for(let j=1;j<7;j++){rect(x+2+j*5,6,.5,27,'#ad797e');rect(x+2+j*5+.5,6,.5,27,'#412940')}
      for(let y of [12,17,26])rect(x+2,y,36,.5,'#c48183');
    }
    for(const x of [47,143]){
      rect(x,0,.5,8,gold);box(x-4,7,9,13,'#d65a68');rect(x-2,9,1,9,'#ffab91');rect(x+1,9,1,9,'#9a394d');
      rect(x-2,19,5,1,gold);rect(x,20,1,4,gold);
    }
    rect(0,37,192,35,'#583545');for(let i=0;i<6;i++){rect(0,40+i*6,192,1,'#704152');rect((i*19)%47,41+i*6,18,1,'#875364')}rect(0,35,192,2,'#ca7580');
    for(let y=40;y<72;y+=6)for(let x=(y%4)*8;x<192;x+=29){rect(x,y,1,5,'#422d4066');rect(x+2,y+2,5,.5,'#905666')}
    rect(1,38,190,.5,'#e9a188');star(13,12,white);if(Math.floor(t)%5<3)star(175,10,gold)
  }
  function table(g){g.poly([[43,43],[146,43],[165,69],[26,69]],ink);g.poly([[46,44],[144,44],[159,65],[32,65]],'#925251');g.rect(50,47,88,1,'#b66d58');g.rect(47,59,89,1,'#a76156')}
  function phone(g,x,y,w,h){g.box(x,y,w,h,'#80779b');g.rect(x+4,y+4,w-8,h-9,'#453450');g.rect(x+w/2-5,y+2,10,1,ink);g.rect(x+w/2-5,y+h-4,10,1,white)}
  function mural(step,g,t){const {rect,box,star,drink,person,card,label,seat,camera}=g;const bob=Math.floor(t/4)%2;
    room(g,t);
    if(step===0){phone(g,54,3,84,67);box(62,13,48,12,'#776487');rect(67,17,32,2,white);rect(67,21,19,1,white);box(81,27,48,12,'#4a8a86');rect(86,31,34,2,white);rect(86,35,20,1,white);box(61,47,70,12,'#503f60');rect(67,52,20,1,white);if(bob)rect(90,50,1,5,teal);return}
    if(step===1){box(65,24,61,28,'#b26e5c');[[45,30],[84,6],[129,30],[85,53]].forEach(([x,y],i)=>{seat(x,y,i);label('ABCD'[i],x+7,y+10,white,7)});drink(85,25,2);return}
    if(step===2){person(67,38,1);person(117,42,0);box(53,4,67,26,'#ead6b6');rect(60,12,45,2,plum);rect(60,18,32,2,plum);rect(67,28,5,6,ink);for(let i=0;i<3;i++)rect(131+i*5,32-bob*(i===1),2,2,teal);return}
    if(step===3||step===4){table(g);for(let i=0;i<4;i++){let x=44+i*28,y=30+(i%2*3);if(step===3)box(x-3,17,28,46,'#5f4155');drink(x,y-(step===4?bob*(i%2):0),i,t)}return}
    if(step===5||step===6){table(g);for(let i=0;i<4;i++)card(55+i*20,34+(i%2)*(2+bob),i);if(step===5){box(66,4,60,19,plum);label('RESULT',78,17,gold);box(126,51,11,11,white);rect(129,54,2,2,ink);rect(132,57,2,2,ink)}return}
    if(step===7){phone(g,69,2,54,68);label('23:40',76,30,white,13);rect(82,35,27,1,pink);box(76,44,40,10,'#685270');rect(81,48,22,1,white);return}
    if(step===8||step===9){box(69,3,59,25,plum);if(step===8)label(['03','02','01','00'][Math.min(3,Math.floor(t/3))],87,22,gold,17);else for(let i=0;i<12;i++)rect(76+i*4,21-(i*3+Math.floor(t))%13,2,3+(i*3+Math.floor(t))%13,shirts[i%4]);for(let i=0;i<4;i++)person(59+i*24,39+(i%2?bob*2:0),i);table(g);if(step===8)for(let i=0;i<14;i++)rect(31+(i*19)%134,4+(i*7+Math.floor(t))%29,2,2,shirts[i%4]);return}
    if(step===10){table(g);for(let i=0;i<4;i++){let x=57+i*19+(i<2?bob:-bob),y=28+(i%3)*3;rect(x+8,y+17,5,16,skin[i]);drink(x,y,i,t)}star(95,26,white);return}
    for(let i=0;i<4;i++){const x=27+i*35;box(x,15+(i%2)*4,31,38,white);rect(x+3,20+(i%2)*4,25,23,plum);if(i===0)card(x+8,21,i);if(i===1||i===3)drink(x+3,20,i,t);if(i===2)person(x+14,24,i);rect(x+6,47+(i%2)*4,13,1,rust)}
  }
  window.drawScene=(parent,step)=>{const el=canvas(parent,192,72,names[step],'pixel-scene');render(el,(g,t)=>mural(step,g,t),true);return el};
  function prop(g,id,x,y,i){
    const {rect,box,star,label,poly}=g;
    if(id==='camera'){g.camera(x-10,y-6);return}
    if(id==='cup'){g.drink(x-12,y-12,i);return}
    if(id==='seat'){g.seat(x-9,y-7,i);return}
    if(id==='cards'){g.card(x-10,y-10,i);g.card(x-2,y-7,(i+1)%4);return}
    if(id==='car'){box(x-13,y-4,26,10,teal);box(x-7,y-9,15,8,'#7296ac');rect(x-9,y+5,5,4,ink);rect(x+6,y+5,5,4,ink);rect(x+9,y,4,2,gold);return}
    if(id==='bbq'){for(let j=0;j<3;j++){rect(x-9+j*8,y-8,1,18,gold);for(let k=0;k<3;k++)box(x-12+j*8,y-8+k*4,7,5,['#b55b48','#d48763','#935146'][k])}return}
    if(id==='song'){for(let j=0;j<2;j++){let xx=x-8+j*10;rect(xx,y-9,2,15,teal);rect(xx,y-9,7,3,teal);box(xx-4,y+4,7,5,pink)}return}
    if(id==='photo'){box(x-12,y-10,24,20,white);rect(x-9,y-7,18,12,plum);g.person(x-4,y-6,i);return}
    if(id==='note'){box(x-10,y-11,20,23,'#d3ad97');for(let j=0;j<4;j++)rect(x-6,y-6+j*4,10-j%2*3,1,plum);return}
    box(x-13,y-8,26,15,shirts[i]);rect(x-8,y+5,4,4,shirts[i]);
    if(id==='heart'){poly([[x-8,y-4],[x-3,y-6],[x,y-3],[x+3,y-6],[x+8,y-4],[x+8,y],[x,y+5],[x-8,y]],'#a53f69')}
    else if(id==='spark')star(x,y-1,white);
    else label(id==='laugh'?'HA':id==='hello'?'HI':id==='truth'?'!':'···',x-7,y+3,ink,8);
  }
  const choiceProps=[
    ['cup','photo','hello','spark'],['seat','seat','seat','seat'],['heart','laugh','spark','hello'],
    ['cup','cup','cup','cup'],['cup','camera','truth','photo'],['cards','laugh','note','spark'],
    ['truth','song','cup','cards'],['car','bbq','cup','note'],['camera','song','cup','hello'],
    ['cup','car','heart','bbq'],['photo','heart','laugh','spark'],['cards','cup','heart','cup']
  ];
  window.drawOption=(parent,step,i)=>{
    const el=canvas(parent,112,48,names[step]+' '+ 'ABCD'[i],'pixel-choice',true);
    el.setAttribute('aria-hidden','true');
    render(el,g=>{
      const {rect,box,star,label}=g;
      rect(0,0,112,48,['#443356','#42304d','#304452','#49384c'][i]);
      for (const x of [21,84]){
        box(x,3,21,26,'#764757');
        rect(x+3,6,15,18,'#503748');
        for(let j=0;j<3;j++){rect(x+4+j*5,6,1,18,'#ab715d');rect(x+3,8+j*6,15,1,'#ab715d')}
      }
      rect(0,36,112,12,'#614254');rect(0,36,112,2,'#996074');
      for(let j=0;j<7;j++)rect(j*17+3,43+j%2,12,.5,'#a77870');
      box(3,3,16,13,'#21152e');label('ABCD'[i],8,13,white,8);star(99,10,shirts[i]);
      const id=choiceProps[step][i];
      if(step===3){g.drink(44,10,i);return}
      if(step===1){
        box(43,19,29,18,'#a6695e');
        if(i===0){rect(54,3,4,7,gold);g.poly([[53,10],[59,10],[77,39],[32,39]],'#9b6f6a')}
        if(i===1){rect(77,21,27,26,'#29283d');rect(88,25,2,6,teal)}
        if(i===2){box(29,15,17,29,'#7e537f');box(30,31,22,13,'#9e6590')}
        if(i===3){box(64,3,39,19,'#a7658b');rect(83,4,2,17,ink);star(95,8,white)}
        g.seat([49,73,30,64][i],[27,23,26,22][i],i);return
      }
      g.person(34,21,i);
      prop(g,id,67,24,i);
      if([2,8,10,11].includes(step))g.person(91,24,(i+1)%4);
    },false);
    return el;
  };
  window.drawProfile=(parent,i,isDrink,name)=>{
    const el=canvas(parent,72,64,name,'pixel-profile');
    render(el,g=>{
      const {rect,poly,box,star,label}=g;
      const [, , ,color,shape,garnish]=profileDetails[i];
      rect(0,0,72,64,isDrink?'#31243f':'#30334e');
      box(15,4,42,40,'#524053');
      for(let x=18;x<56;x+=6){rect(x,7,1,33,'#785656');rect(x+1,7,.5,33,'#987365')}
      for(let y=10;y<42;y+=7)rect(17,y,39,1,'#815861');
      for(const x of [9,62]){rect(x,2,.5,8,gold);box(x-3,9,7,10,'#bf4e67');rect(x-1,11,2,6,'#ef8485');rect(x,18,1,4,gold)}
      rect(0,49,72,15,'#644456');rect(0,49,72,2,'#986078');
      star(10,13,teal);star(60,9,gold);rect(19,53,34,3,'#372a42');
      if(isDrink){
        if(shape==='stem'){poly([[19,20],[53,20],[38,39],[34,39]],white);poly([[23,24],[49,24],[37,36],[35,36]],color);rect(35,36,2,12,white);rect(28,47,16,2,white)}
        else{const y=shape==='high'?12:26;box(23,y,26,49-y,'#bad6d3');rect(26,y+6,20,41-y,color);rect(27,y+4,2,39-y,white);box(33,y+9,10,10,'#c9bfba');rect(35,y+11,4,2,white)}
        const top=shape==='high'?12:shape==='rocks'?26:20;
        if(garnish==='莓'){box(37,top-5,6,6,'#6557aa');box(43,top-3,6,6,'#8477c3')}
        else if(garnish==='瓣'||garnish==='花'){star(43,top,'#fa91b2');rect(46,top-3,3,2,gold)}
        else if(garnish==='豆'){box(34,top-1,7,4,'#58303d');box(40,top+1,5,3,'#6a3840')}
        else{box(44,top-6,9,10,color);rect(46,top-3,3,5,gold)}
        return;
      }
      const coat=['#df844f','#9375cc','#4bc2b0','#f880b5','#c35483','#e87b79','#e9be76','#e6a588','#7d588f','#498080','#ae755a','#698acc','#56baaa','#bd586e','#536d9b','#9aa46e'][i];
      const face=skin[i%4], h=hair[i%4];
      box(23,28,25,19,coat);rect(26,43,7,9,ink);rect(39,43,7,9,ink);rect(22,50,11,3,white);rect(39,50,11,3,white);
      box(25,12,22,20,face);rect(25,13,3,12,h);rect(27,11,18,5,h);rect(28,16,i%2?7:13,3,h);
      if([0,1,3,6,8,9,12].includes(i)){rect(i===3?43:28,7,9,6,h);rect(i===3?48:26,10,4,i===8||i===9?21:8,h)}
      if([2,14,15].includes(i)){box(24,7,24,10,coat);rect(i===2?18:37,15,15,2,coat)}
      rect(32,22,2,2,ink);rect(41,22,2,2,ink);rect(35,27,5,1,rust);rect(32.5,22,1,.5,white);rect(41.5,22,1,.5,white);
      rect(30,25,2,.5,'#ed8b89');rect(42,25,2,.5,'#ed8b89');
      rect(26,31,2,9,'#ffdbbd55');rect(29,34,7,1,'#fff1cb66');
      rect(36,33,1,10,'#2d1b4955');rect(37,36,1,1,gold);rect(37,40,1,1,gold);
      rect(25,50,5,.5,'#f5a88c');rect(41,50,5,.5,'#f5a88c');
      if(i===13){g.box(29,19,9,7,ink);g.box(38,19,9,7,ink);rect(32,21,4,3,face);rect(41,21,4,3,face);rect(42,26,3,1,pink)}
      if(i===5)rect(30,25,4,2,pink);
      if(i===4)star(43,15,pink);
      if(i===8)rect(27,30,19,3,'#b78fa8');
      prop(g,['spark','laugh','cards','song','camera','cup','cup','truth','note','cup','photo','cup','hello','heart','car','bbq'][i],54,39,i%4);
    },false);
  };
  window.sealScene=parent=>{const frame=document.createElement('figure');frame.className='seal-film';parent.append(frame);const el=canvas(frame,192,80,'数字封藏仪式，入坛、覆布、系绳、钤印','pixel-scene');el.dataset.once='yes';const cap=document.createElement('figcaption');frame.append(cap);let stage=-1;
    render(el,(g,t)=>{room(g,t);const {rect,box,poly,label,star}=g;const phase=Math.min(3,Math.floor(t/7));if(stage!==phase){cap.textContent=['入坛 · 注入今夜的记忆','覆布 · 盖上红绸','系绳 · 束紧坛口','钤印 · 记忆已封藏'][phase];stage=phase}
      const jar=[[82,30],[110,30],[110,36],[117,44],[118,57],[115,65],[109,71],[84,71],[77,65],[74,56],[75,44],[82,36]];
      poly(jar,ink);poly([[84,33],[108,33],[108,37],[114,45],[115,56],[112,63],[106,68],[86,68],[80,63],[78,55],[79,46],[84,37]],'#b46946');rect(81,45,4,15,'#d98e5b');rect(86,63,18,2,'#d69060');rect(109,45,3,14,'#85492e');box(80,27,32,8,'#8c523b');
      if(phase===0){rect(94,5,3,22,teal);star(91,25,gold);rect(84,30,23,2,'#f1c677')}
      if(phase>=1){let offset=phase===1?Math.max(0,15-(t-7)*3):0;poly([[81,25-offset],[108,25-offset],[117,39-offset],[108,36-offset],[102,41-offset],[96,36-offset],[88,40-offset],[77,37-offset]],'#cb4b58');rect(83,26-offset,24,2,'#f27b71')}
      if(phase>=2){rect(80,32,32,2,gold);rect(81,35,30,1,'#ffd6a0');rect(104,34,3,9,gold);rect(107,40,3,4,gold)}
      if(phase>=3){box(87,43,19,18,'#f4cc8f');rect(90,46,13,12,'#ae424d');label('封',91,55,white,9);star(120,27,gold);star(70,40,teal)}
    },true);return frame};
})();