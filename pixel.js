const choiceIcons = {
  seats: ["lamp","door","sofa","window"],
  menu: ["blueberry","rose","orange","cucumber"],
  serve: ["orange","camera","rose","clock"],
  game: ["dice","cards","board","star"],
  cards: ["heart","music","blueberry","dice"],
  countdown: ["camera","music","orange","star"],
  toast: ["rose","orange","blueberry","cucumber"],
  memory: ["dice","door","rose","orange"]
};

function pixelIcon(kind) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  canvas.className = "sprite";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  const fill = (color,x,y,w,h) => { ctx.fillStyle = color; ctx.fillRect(x,y,w,h); };
  const pink="#ff70ab", aqua="#7ff5e8", gold="#ffc16a", light="#fff0d8", purple="#704bad", dark="#271538";
  if (["blueberry","rose","orange","cucumber"].includes(kind)) {
    const color = {blueberry:"#8559ec",rose:pink,orange:"#ed8d53",cucumber:"#93edaa"}[kind];
    const [x,y,w,h] = {blueberry:[7,11,18,15],rose:[4,9,24,10],orange:[6,15,20,12],cucumber:[9,5,14,23]}[kind];
    fill(light,x,y,w,h); fill(purple,x+2,y+2,w-4,h-3); fill(color,x+2,y+4,w-4,h-6);
    fill(light,x+3,y+3,2,h-5);
    if (kind==="rose") { fill(light,15,19,2,8); fill(light,11,27,10,2); fill("#af2967",13,11,6,3); }
    if (kind==="blueberry") { fill("#5c43a9",19,7,5,5); fill(aqua,21,7,2,1); fill("#9b71ff",24,9,3,3); }
    if (kind==="orange") { fill(light,12,17,8,6); fill(gold,23,12,5,4); }
    if (kind==="cucumber") { fill("#53b57f",17,9,5,13); fill(light,13,7,2,2); fill(light,15,14,2,2); fill(light,12,20,2,2); }
  } else if (kind==="camera") {
    fill(pink,4,10,24,16); fill(light,8,7,9,4); fill(dark,12,12,11,11); fill(aqua,15,15,5,5); fill(light,23,12,3,2);
  } else if (kind==="dice" || kind==="board" || kind==="cards") {
    fill(purple,5,7,20,21); fill(kind==="dice"?light:aqua,8,5,18,20);
    for(const [x,y] of [[11,8],[20,8],[15,14],[11,20],[20,20]]) fill(dark,x,y,3,3);
  } else if (kind==="music") {
    fill(aqua,12,6,3,17); fill(aqua,22,5,3,15); fill(pink,12,6,13,4); fill(pink,6,20,9,5); fill(aqua,17,18,8,5);
  } else if (kind==="door" || kind==="window") {
    fill(pink,7,3,18,27); fill(dark,9,5,14,23); fill(aqua,11,7,10,10);
    fill(purple,15,7,2,10); fill(purple,11,11,10,2); fill(gold,19,21,2,2);
  } else if (kind==="sofa") {
    fill(pink,5,11,22,8); fill(purple,3,17,26,10); fill(pink,6,19,20,5); fill(aqua,6,27,3,2); fill(aqua,23,27,3,2);
  } else if (kind==="lamp") {
    fill(gold,10,7,12,7); fill(light,7,13,18,4); fill(pink,15,17,2,9); fill(pink,11,26,10,2);
  } else if (kind==="clock") {
    fill(aqua,5,7,22,18); fill(dark,8,9,16,14); fill(light,15,10,2,7); fill(light,15,15,6,2);
  } else if (kind==="heart") {
    fill(pink,6,9,8,10); fill(pink,18,9,8,10); fill(pink,9,13,14,9); fill(pink,13,22,6,4);
  } else {
    fill(gold,14,4,4,24); fill(gold,5,13,22,5); fill(light,12,11,8,9);
  }
  return canvas;
}

function sceneFrame(question) {
  const scene = document.createElement("div");
  scene.className = "scene scene-" + question.scene;
  const contents = {
    chat: ["跨年小群", "还有 1 小时见面", "选择一条未发送的消息"],
    talk: ["朋友", "这一年过得也太累了。", "你会怎么接？"],
    game: ["本局结束", "下轮准备中", ""],
    phone: ["", "23:40", "12 月 31 日"],
    countdown: ["跨年现场", "00:00", "新年快乐"],
    booth: ["零点后 · 卡座", "♪  ♫  ♪", ""]
  }[question.scene];
  if (contents) {
    for(const [i,content] of contents.entries()){
      if(!content) continue;
      const item = document.createElement(i===1?"strong":"span");
      item.textContent=content;
      scene.append(item);
    }
  } else if (question.scene==="serve") {
    for(const icon of choiceIcons.menu) scene.append(pixelIcon(icon));
  } else return null;
  return scene;
}