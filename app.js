const sections = [...document.querySelectorAll("main > section")];
const form = document.querySelector("#capsule-form");
const vault = document.querySelector("#capsules");
const statusMessage = document.querySelector("#status");
const completedKey = "tonight-12-result";
const ritual = document.querySelector("#ritual");
const capsuleContent = document.querySelector("#capsule-content");
const capsuleLock = document.querySelector("#capsule-lock");
const storageKey = "tonight-capsules-v1";

function localDate(date) {
  const two = number => String(number).padStart(2, "0");
  return [date.getFullYear(), two(date.getMonth() + 1), two(date.getDate())].join("-");
}

function readCapsules() {
  try {
    const capsules = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(capsules) ? capsules : [];
  } catch {
    return [];
  }
}

function renderCapsules() {
  vault.replaceChildren();
  for (const capsule of readCapsules()) {
    const article = document.createElement("article");
    article.className = "record";
    const heading = document.createElement("h2");
    const description = document.createElement("p");
    const unlocked = capsule.date <= localDate(new Date());
    heading.textContent = (capsule.duo ? "共同封藏 · " : "") + (unlocked ? capsule.mood : "封藏中");
    description.textContent = unlocked ? [capsule.memory, capsule.friend].filter(Boolean).join("\n\n") : capsule.date + " 开启";
    article.append(heading, description);
    vault.append(article);
  }
}

const capsuleImport = document.querySelector("#capsule-import");
const duoNote = document.querySelector("#duo-note");
let sharedDraft = null;
form.elements.mode.addEventListener("change", () => {
  duoNote.hidden = form.elements.mode.value !== "duo" || Boolean(sharedDraft);
});

function capsuleLink(data) {
  return "#capsule?shared=" + encodeURIComponent(JSON.stringify(data));
}

function renderCapsuleLink(params) {
  sharedDraft = null;
  form.elements.mode.disabled = false;
  if (form.elements.date.readOnly) form.elements.date.value = "";
  form.elements.date.readOnly = false;
  capsuleImport.replaceChildren();
  form.hidden = false;
  form.elements.mode.value = params.has("duo") ? "duo" : "solo";
  try {
    const data = JSON.parse(params.get("shared"));
    if (data?.duo !== true || !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
        typeof data.memory !== "string" || data.memory.length > 1000 ||
        typeof data.mood !== "string" || typeof data.id !== "string" ||
        (data.friend != null && (typeof data.friend !== "string" || data.friend.length > 1000))) throw new Error();
    if (data.friend) {
      const alreadySaved = readCapsules().some(item => item.id === data.id);
      if (!alreadySaved) localStorage.setItem(storageKey,JSON.stringify([data,...readCapsules()]));
      add(capsuleImport,"p","共同封藏已保存到当前浏览器。", "lead");
      form.hidden = true;
    } else {
      sharedDraft = data;
      form.elements.mode.value = "duo";
      form.elements.mode.disabled = true;
      form.elements.date.value = data.date;
      form.elements.date.readOnly = true;
      add(capsuleImport,"p","好友已写下第一份记忆。写下你的那份，和 TA 一起封坛。", "lead");
    }
  } catch {
    if (params.has("shared")) add(capsuleImport,"p","封藏链接无法读取或保存。","note");
  }
  duoNote.hidden = form.elements.mode.value !== "duo" || Boolean(sharedDraft);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!completedType()) return;
  const data = new FormData(form);
  const memory = data.get("memory").trim();
  const date = data.get("date");
  if (!memory || date <= localDate(new Date())) {
    statusMessage.textContent = "请写下一段记忆，并选择未来的开启日期。";
    return;
  }

  try {
    const mood = data.get("mood");
    if (data.get("mode") === "duo" && !sharedDraft) {
      capsuleImport.replaceChildren();
      add(capsuleImport,"p","邀请链接含有你的记忆，请只发给共同封藏的好友。","note");
      share(capsuleImport,"复制共同封藏邀请",capsuleLink({duo:true,id:crypto.randomUUID(),memory,mood,date}));
      form.hidden = true;
      link(capsuleImport,"返回封藏入口","#capsule");
      return;
    }
    const capsule = sharedDraft ? {...sharedDraft,friend:memory} : {mood,memory,date};
    localStorage.setItem(storageKey, JSON.stringify([capsule,...readCapsules().filter(item => !capsule.id || item.id !== capsule.id)]));
    if (sharedDraft) {
      capsuleImport.replaceChildren();
      add(capsuleImport,"p","两份记忆已封坛。把共同封藏链接发回给好友，TA 打开后就能保存。","lead");
      share(capsuleImport,"复制共同封藏链接",capsuleLink(capsule));
      form.hidden = true;
    }
    form.reset();
    ritual.classList.remove("sealed");
    void ritual.offsetWidth;
    ritual.classList.add("sealed");
    statusMessage.textContent = "已封藏，将于 " + date + " 开启。";
    renderCapsules();
  } catch {
    statusMessage.textContent = "当前浏览器无法保存胶囊，请检查网站存储设置。";
  }
});

const quizBody = document.querySelector("#quiz-body");
const quizHeading = document.querySelector("#quiz-heading");
const matchBody = document.querySelector("#match-body");
const barBody = document.querySelector("#bar-body");
const { questions, types } = quizData;
const names = Object.keys(types);
let answers = [];
let step = 0;
let result = null;
let partner = null;
let pendingPair = null;

function winner(votes) {
  const totals = new Map();
  for (const vote of votes) totals.set(vote, (totals.get(vote) || 0) + 1);
  return [...votes].reverse().reduce((best, vote) =>
    totals.get(vote) > totals.get(best) ? vote : best);
}

function add(parent, tag, label, className) {
  const element = document.createElement(tag);
  element.textContent = label;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function link(parent, label, target, primary = false) {
  const element = add(parent, "a", label, primary ? "button" : "secondary");
  element.href = target;
  return element;
}

function button(parent, label, action, className = "secondary") {
  const element = add(parent, "button", label, className);
  element.type = "button";
  element.addEventListener("click", action);
  return element;
}

function restart(other = null) {
  answers = [];
  step = 0;
  result = null;
  const target = other ? "#quiz?from=" + names.indexOf(other) : "#quiz";
  if (location.hash === target) renderQuiz();
  else location.hash = target;
}

function renderRecipe(parent, name, placement) {
  const index = names.indexOf(name);
  const profile = types[name];
  const [, , ingredients, , shape, garnish] = profileDetails[index];
  const drink = (window.drinkData || []).find(item => item.name === profile.drink);
  const card = add(parent, "article", "", "record cocktail result-profile");
  drawProfile(card, index, true, profile.drink);
  const recipe = add(card, "div", "");
  add(recipe, "p", placement, "eyebrow");
  add(recipe, "h2", profile.drink);
  const details = add(recipe, "dl", "", "recipe-fields");
  const cup = {high:"高球杯",rocks:"古典杯",stem:"马天尼杯"}[shape] || "适配酒杯";
  const decoration = {"莓":"蓝莓","花":"食用花","瓣":"玫瑰花瓣","豆":"咖啡豆","橙":"橙皮卷","柠":"柠檬片","菠":"菠萝角","桃":"桃片","梅":"青梅","瓜":"薄切瓜片"}[garnish] || "对应风味原料";
  const fields = drink ? [
    ["基酒或主要产品", drink.base],
    ["主配方", drink.recipe],
    ["制作方式", drink.method],
    ["风味关键词", (drink.tags || []).join(" · ")],
    ["杯型与装饰建议", cup + " · " + decoration]
  ] : [
    ["基酒或主要产品", ingredients.split("、")[0]],
    ["配方信息", "该酒款配方资料待补充"],
    ["风味关键词", profile.flavor],
    ["杯型与装饰建议", cup + " · " + decoration]
  ];
  for (const [label, value] of fields) {
    add(details, "dt", label); add(details, "dd", value || "待补充");
  }
  if (drink && /待确认|尚未检索到|未载明/.test(drink.recipe + drink.method)) {
    add(recipe, "p", "此款仍有配方细节待打样确认，页面不擅自补写用量。", "note");
  }
  const extension = add(card, "details", "", "recipe-extension");
  add(extension,"summary","风味延伸体验");
  add(extension,"p", "可在调酒台继续查看同风味酒款，并根据口感偏好选择适合自己的呈现方式。");
}

function renderDrinkBar(params) {
  if (!barBody) return;
  barBody.replaceChildren();
  const own = readName(params.get("type")) || completedType();
  if (own) {
    const drink = (window.drinkData || []).find(item => item.name === types[own].drink);
    add(barBody, "p", "本次专属酒格 · " + own, "eyebrow");
    if (drink) renderDrinkCard(barBody, drink, "与你匹配");
  } else {
    add(barBody, "p", "完成酒格测试后，这里会优先展示与你匹配的专属调酒。", "lead");
    link(barBody, "先测出我的酒格", "#quiz", true);
  }
  add(barBody, "h2", "完整酒单", "menu-heading");
  add(barBody, "p", "按四种风味方向浏览全部调酒；点开卡片即可查看配方与制作方式。", "note");
  const grid = add(barBody, "div", "", "drink-grid");
  for (const drink of (window.drinkData || [])) renderDrinkCard(grid, drink, drink.group);
  add(barBody, "h2", "调制偏好", "menu-heading");
  const controls = add(barBody, "div", "", "mix-controls");
  const chosen = add(controls, "select", "", "mix-select");
  chosen.setAttribute("aria-label", "选择一款酒单配方");
  for (const drink of (window.drinkData || [])) {
    const option = document.createElement("option"); option.value = drink.name; option.textContent = drink.name; chosen.append(option);
  }
  const texture = document.createElement("select"); texture.className = "mix-select"; texture.setAttribute("aria-label", "选择入口口感");
  for (const value of ["轻盈气泡","柔滑细腻","饱满厚实","丰富变化"]) { const option=document.createElement("option"); option.textContent=value; texture.append(option); }
  const preview = add(barBody, "article", "", "record mix-preview");
  const update = () => {
    const drink = (window.drinkData || []).find(item => item.name === chosen.value);
    preview.replaceChildren();
    if (!drink) return;
    add(preview, "p", "你的调制草案", "eyebrow");
    add(preview, "h3", drink.name);
    add(preview, "p", "基酒：" + drink.base + " · 口感方向：" + texture.value);
    add(preview, "p", drink.recipe);
    add(preview, "p", drink.method, "note");
  };
  chosen.addEventListener("change", update); texture.addEventListener("change", update);
  controls.append(texture); update();
}

function renderDrinkCard(parent, drink, label) {
  const card = add(parent, "details", "", "drink-card");
  add(card, "summary", drink.name + " · " + (label || drink.group));
  add(card, "p", "基酒：" + drink.base + "　｜　风味：" + drink.flavor, "eyebrow");
  add(card, "p", (drink.tags || []).join(" · "), "drink-tags");
  add(card, "h3", "主配方"); add(card, "p", drink.recipe);
  add(card, "h3", "风味原料"); add(card, "p", drink.ingredients || "按配方所列原料");
  add(card, "h3", "制作方式"); add(card, "p", drink.method || "待补充");
  if (/待确认|尚未检索到|未载明/.test(drink.recipe + drink.method)) add(card, "p", "该款配方细节仍待打样确认。", "note");
}

function renderQuiz() {
  quizBody.replaceChildren();
  quizBody.classList.remove("arrive");
  void quizBody.offsetWidth;
  quizBody.classList.add("arrive");
  quizHeading.textContent = result || "跨年夜的你";
  if (result) {
    const profile = types[result];
    const index = names.indexOf(result);
    const [appearance] = profileDetails[index];
    const [tendency, explanation, story] = personalityCopy[result];
    const character = add(quizBody, "article", "", "record result-profile");
    drawProfile(character, index, false, result);
    const bio = add(character,"div","");
    add(bio, "p", appearance, "eyebrow");
    add(bio, "p", story, "profile-story");
    const insight = add(bio, "details", "", "profile-insight");
    add(insight, "summary", "情绪特点与行为倾向");
    add(insight, "strong", tendency);
    add(insight, "p", explanation);
    renderRecipe(quizBody, result, "本次专属调酒");
    const alternate = names.find(name => name !== result && types[name].group === profile.group && types[name].drink !== profile.drink);
    if (alternate) renderRecipe(quizBody, alternate, "同风味另一种表达");
    const actions = add(quizBody, "div", "", "actions");
    const matchHash = partner ? "#match?pair=" + names.indexOf(partner) + "," + names.indexOf(result) : pendingPair ? "#match?pair=" + pendingPair : "#match";
    link(actions, partner || pendingPair ? "看你们的匹配度" : "邀请酒搭子", matchHash, true);
    link(actions, "打开专属调酒台", "#bar?type=" + names.indexOf(result));
    link(actions, "封藏这一刻", "#capsule");
    button(actions, "重新测试", () => restart(partner));
    quizHeading.focus({ preventScroll: true });
    return;
  }

  const question = questions[step];
  add(quizBody, "p", "第 " + (step + 1) + " / " + questions.length + " 题", "eyebrow");
  const progress = document.createElement("progress");
  progress.max = questions.length;
  progress.value = step + 1;
  progress.setAttribute("aria-label", "答题进度");
  quizBody.append(progress);
  const title = add(quizBody, "h2", question.text, "question");
  title.tabIndex = -1;
  const frame = sceneFrame(question);
  if (frame) quizBody.append(frame);
  drawScene(quizBody, step);
  const options = add(quizBody, "div", "", "options options-" + question.scene);
  question.options.forEach((option, index) => {
    const choice = button(options, "", () => {
      answers[step] = index;
      if (step + 1 < questions.length) step += 1;
      else {
        result = winner(questions.map((item, i) => item.scores[answers[i]]));
        try { localStorage.setItem(completedKey, result); } catch {}
      }
      renderQuiz();
    }, "option");
    drawOption(choice, step, index);
    const copy = add(choice, "span", "", "option-copy");
    add(copy, "span", "ABCD"[index], "option-letter");
    add(copy, "span", option);
    if (answers[step] === index) choice.classList.add("selected");
  });
  if (step > 0) button(quizBody, "上一题", () => { step -= 1; renderQuiz(); });
  const rules = add(quizBody, "details", "", "note rules");
  add(rules, "summary", "计分规则");
  add(rules, "p", "每个选项为对应的酒格加 1 分。最高分并列时，以最后一次选中的并列酒格为准。");
  title.focus({ preventScroll: true });
}

function readName(index) {
  return /^\d+$/.test(index ?? "") ? names[Number(index)] : undefined;
}

function share(parent, title, hash) {
  const url = new URL(location.pathname + location.search + hash, location.origin);
  const box = add(parent, "div", "", "share");
  const field = document.createElement("input");
  field.value = url.href;
  field.readOnly = true;
  field.setAttribute("aria-label", title);
  box.append(field);
  button(box, title, async () => {
    try {
      await navigator.clipboard.writeText(url.href);
      message.textContent = "链接已复制。";
    } catch {
      field.select();
      message.textContent = "请复制已选中的链接。";
    }
  }, "button");
  const message = add(parent, "p", "", "note");
  message.setAttribute("role", "status");
}

function completedType() {
  let own = result;
  try { own ||= localStorage.getItem(completedKey); } catch {}
  return names.includes(own) ? own : null;
}

function renderMatch(params) {
  matchBody.replaceChildren();
  const pair = params.get("pair")?.split(",") ?? [];
  const [first, second] = pair.map(readName);
  const from = readName(params.get("from"));
  const own = completedType();
  if (!own) {
    add(matchBody, "p", from ? "朋友邀请你测试酒搭子。答完 12 题，即可解锁你们的匹配结果。" : "答完 12 道跨年酒格题，即可解锁酒搭子匹配。", "lead");
    button(matchBody, "去做酒格测试", () => {
      pendingPair = pair.length === 2 && first && second ? pair.join(",") : null;
      if (from) restart(from);
      else location.hash = "#quiz";
    }, "button");
    return;
  }

  if (pair.length === 2 && first && second) {
    const group = [types[first].group, types[second].group].sort().join("");
    const [title, description] = matchProfiles[group];
    const portraits = add(matchBody,"div","","match-portraits");
    drawProfile(portraits,names.indexOf(first),false,first);
    drawProfile(portraits,names.indexOf(second),false,second);
    add(matchBody, "h2", title, "match-title");
    add(matchBody, "p", first+"（"+types[first].flavor+"） × "+second+"（"+types[second].flavor+"）", "eyebrow");
    add(matchBody, "p", description, "lead");
    share(matchBody, "复制匹配结果链接", "#match?pair=" + pair.join(","));
    link(matchBody, "和这位好友共同封藏", "#capsule?duo=1");
    return;
  }

  const invitedBy = from;
  if (invitedBy) {
    add(matchBody, "p", "你的朋友测出了「" + invitedBy + "」。点下面查看你们的酒型组合。", "lead");
    link(matchBody, "查看我和好友的匹配度", "#match?pair=" + names.indexOf(invitedBy) + "," + names.indexOf(own), true);
    return;
  }

  add(matchBody, "p", "你的酒格是「" + own + "」。把邀请链接发给朋友，对方答完就能比较酒格，并把结果链接发给你。", "lead");
  share(matchBody, "复制邀请链接", "#match?from=" + names.indexOf(own));
  const code = index => "JG" + String(index + 1).padStart(2, "0");
  add(matchBody, "p", "你的匹配码  "+code(names.indexOf(own)), "eyebrow");
  const join = add(matchBody,"form","","share");
  const input = add(join,"input","");
  input.required = true;
  input.placeholder = "输入朋友的匹配码";
  input.setAttribute("aria-label","朋友的匹配码");
  add(join,"button","查看匹配","button");
  const feedback = add(matchBody,"p","","note");
  feedback.setAttribute("role","status");
  join.addEventListener("submit",event=>{
    event.preventDefault();
    const match = /^JG(0[1-9]|1[0-6])$/i.exec(input.value.trim());
    if (!match) { feedback.textContent = "请输入有效的 JG 匹配码。"; return; }
    location.hash = "#match?pair="+names.indexOf(own)+","+(Number(match[1])-1);
  });
}

function showPage() {
  const [route, query] = location.hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  const page = sections.find(section => section.id === route) || sections[0];
  for (const section of sections) section.hidden = section !== page;
  if (page.id === "quiz") {
    const nextPartner = readName(params.get("from")) || null;
    if (nextPartner !== partner) { answers = []; step = 0; result = null; }
    partner = nextPartner;
    renderQuiz();
  }
  if (page.id === "match") renderMatch(params);
  if (page.id === "bar") renderDrinkBar(params);
  if (page.id === "capsule") {
    const unlocked = Boolean(completedType());
    capsuleContent.hidden = !unlocked;
    capsuleLock.hidden = unlocked;
    if (!unlocked) {
      capsuleLock.replaceChildren();
      add(capsuleLock, "p", "答完 12 道跨年酒格题，即可开启数字封藏。", "lead");
      link(capsuleLock, "去做酒格测试", "#quiz", true);
      window.scrollTo(0, 0);
      return;
    }
    ritual.classList.remove("arriving", "sealed");
    void ritual.offsetWidth;
    ritual.classList.add("arriving");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    form.elements.date.min = localDate(tomorrow);
    renderCapsuleLink(params);
    renderCapsules();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", showPage);
showPage();