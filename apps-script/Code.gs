const MENU = [["4 fromages","Mascarpone, gorgonzola, emmental, parmesan",10.5,11.5,19],["Mari E monti","Anchois, épinards, fruits de mer, parmesan",11.5,12.5,21],["Marguerita","Tomate, fromage, origan",8,9,16],["Capricciosa","Olives, jambon, champignons, artichaut, œuf, anchois",11,12,20],["Al Pollo","Mozzarella, poulet croquant, roquette, parmesan",10,11,20],["Romana","Jambon",8.5,9.5,17],["Fruits de Mer","Fruits de mer",11,12,20],["Méditerranéenne","Thon, saumon, fruits de mer, scampis",11.5,12.5,22],["Inverno","Salami, poivrons",9,10,18],["Merguez","Olives, oignons, merguez",10,11,20],["Provençale","Poivrons, oignons, champignons",9,10,18],["Napolitaine","Anchois, olives",9,10,18],["Courgette","Courgettes, oignons, câpres, thon, olives",10,11,20],["Carbonara","Lardons, crème, œuf, parmesan",10,11,20],["Bolognaise","Sauce bolognaise",9,10,18],["Vivaldi","Jambon, oignons, champignons, artichaut, poivrons, œuf",11,12,20],["Mimi","5 ingrédients au choix",11.5,12.5,22],["Champignons","Jambon, champignons",9,10,18],["Parmigiana","Aubergines, parmesan",10,11,20],["Chèvre chaud","Chèvre, pignons, miel, roquette",11,12,20],["Piccante","Salami piquant",8.5,9.5,17],["Toscana","Jambon, tomates cerises, mascarpone, olives",10,11,20],["Fantasia","Jambon, courgettes, poivrons, aubergines, oignons, olives, gorgonzola",11,12,20],["Hawaïenne","Jambon, ananas",9,10,18],["Italienne","Jambon, aubergines, bolognaise",10,11,20],["Estate","Oignons rouges, mascarpone, tomates cerises, basilic",10,11,20],["Cacciatore","Jambon, salami piquant",9,10,18],["Spaghetti","Jambon, salami piquant, champignons, bolognaise, spaghetti",11,12,21],["Rustica","Pommes de terre, merguez, poivrons, oignons",10,11,20],["4 saisons","Jambon, olives, champignons, artichaut",10,11,19],["Caprese","Lardons, tomates fraîches, parmesan",10,11,20],["Nordique","Saumon, courgettes, oignons, mascarpone",11.5,12.5,21],["Thon","Thon, oignons",10,11,19],["Chef","Jambon, champignons, thon, salami doux, 4 fromages",11,12,20],["Paesana","Aubergines, thon, oignons, olives",10,11,20],["Calzone","Jambon, champignons",null,10,null],["Saumon","Saumon fumé, câpres",11.5,12.5,21],["Burrata","Mozzarella, burrata, roquette, tomates cerises, parmesan, balsamique",13,13,22],["Genovese","Aubergines, salami piquant, ricotta, pesto de pistache, basilic",11,12,21],["Rucola","Mozzarella, aubergines, câpres, roquette, parmesan",10,11,20],["Sole Mio","Jambon, œuf, champignons",10,11,19],["Scampis","Scampis, oignons, anchois",11.5,12.5,21],["Végétarienne","Artichaut, champignons, épinards, olives",10,11,19],["Dora","Jambon, champignons, œuf, merguez, courgettes",11,12,20],["Arena","Tomates cerises, fromage, roquette, parmesan, olives",10,11,20],["Bianca","Pommes de terre, gorgonzola, lardons, oignons, crème, parmesan",10,11,20],["Pesto E Pistacchio","Fromage, jambon, burrata, pesto de pistache",13,13,22],["Nutella","Nutella, sucre glace",null,8.5,null],["Pasticcio","Crème, bolognaise, jambon, champignons, parmesan",12],["Spaghetti bolognaise","Sauce bolognaise",11],["Tagliatelle carbonara","Crème, lardons, œufs",12],["Tagliatelle saumon","Tomates cerises, saumon, crème tomate, oignons",13],["Tagliatelle scampi","Tomates cerises, scampis, crème tomate, oignons",13],["Rigatoni 4 fromages","Sauce aux 4 fromages",12],["Penne crème jambon","Crème, jambon, parmesan",11],["Penne Vivaldi","Crème tomate, jambon, champignons",12],["Spaghetti Végétarien","Tomate, légumes du jour",12],["Roulade aubergine","Crème tomate, aubergines, mozzarella",12],["Cannelloni à la viande","Crème tomate, viande, mozzarella",12.5],["Cannelloni ricotta épinard","Ricotta, épinards",12.5],["Duo de pâtes au choix","Deux choix à préciser",14],["Duo pâtes","Penne crème jambon et spaghetti bolognaise",13],["Rigatoni Arrabbiata","Tomates cerises, sauce tomate, câpres, olives, piment, oignons",12],["Tortelloni ricotta épinard al gorgonzola","Crème bolognaise, gorgonzola, ricotta, épinards",13],["Spaghetti Fruits de mer","Crème tomate, fruits de mer",13],["Penne Fiorentina","Crème tomate, jambon, épinards",12],["Rigatoni Al Forno Gratiné","Crème tomate, jambon, petits pois, gratiné",12],["Rigatoni Al Pollo","Crème tomate, champignons, oignons, poulet",12],["Pesto E Scampi","Spaghetti, crème, courgettes, scampis, pesto de pistache",14],["Pesto","Crème et pesto de pistache",12],["Spaghetti Al Tartufo","Crème de truffe, pleurotes, huile de truffe",14]];

const ZONE='Europe/Brussels';
function props_(){return PropertiesService.getScriptProperties();}
function setup_(){
  const p=props_(), pin=p.getProperty('ADMIN_PIN');
  if(!/^\d{4,10}$/.test(pin||'')) throw Error('Définir ADMIN_PIN dans les propriétés du script (6 chiffres recommandés).');
  if(!p.getProperty('SHEET_ID')){
    const book=SpreadsheetApp.create('Bpost Food — commandes privées');
    const sheet=book.getSheets()[0];sheet.setName('Commandes');sheet.appendRow(['Vendredi','Référence','Commande JSON']);
    p.setProperty('SHEET_ID',book.getId());
  }
  const salt=Utilities.getUuid()+Utilities.getUuid();
  p.setProperties({PIN_SECRET:salt,PIN_HASH:mac_(pin,salt)});
  p.deleteProperty('ADMIN_PIN');p.deleteProperty('ADMIN_SESSION');p.deleteProperty('ADMIN_ATTEMPTS');
}
function mac_(s,k){return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s,k));}
function equal_(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
function sheet_(){const id=props_().getProperty('SHEET_ID');if(!id)throw Error('Configuration requise.');return SpreadsheetApp.openById(id).getSheetByName('Commandes');}
function locked_(fn){const l=LockService.getScriptLock();l.waitLock(10000);try{return fn();}finally{l.releaseLock();}}
function week_(now){now=now||new Date();const parts=Utilities.formatDate(now,ZONE,'yyyy-MM-dd HH:mm').split(' '), d=new Date(parts[0]+'T00:00:00Z'), day=d.getUTCDay();d.setUTCDate(d.getUTCDate()+(5-day+7)%7);const id=d.toISOString().slice(0,10), chinese=d.getUTCDate()<=7, time=parts[1].split(':').map(Number), limit=chinese?715:1015;return {id,chinese,limit,open:day!==5||time[0]*60+time[1]<limit};}
function payUrl_(){const url=props_().getProperty('PAYMENT_URL')||'';return /^https:\/\/[^\s]+$/i.test(url)?url:'';}
function doGet(){return HtmlService.createHtmlOutputFromFile('Index').setTitle('Bpost Food').addMetaTag('viewport','width=device-width, initial-scale=1, viewport-fit=cover');}
function paymentSettings_(){const p=props_(),phone=(p.getProperty('WERO_PHONE')||'').trim(),iban=(p.getProperty('BANK_IBAN')||'').replace(/\s/g,'').toUpperCase(),name=(p.getProperty('BANK_NAME')||'').trim();return {phone:/^(?:\+32|0032|0)4\d{8}$/.test(phone.replace(/\s/g,''))?phone:'',iban:/^BE\d{14}$/.test(iban)&&name?iban:'',name};}
function getConfig(){const p=paymentSettings_();return {week:week_(),wero:!!p.phone,transfer:!!p.iban};}
function cleanItems_(items){
 if(!Array.isArray(items)||items.length<1||items.length>20)throw Error('Panier invalide (maximum 20 plats).');
 return items.map(x=>{
  const i=MENU.findIndex(m=>m[0]===x.name);if(i<0)throw Error('Plat inconnu.');
  const m=MENU[i], pasta=i>=48, sizes=pasta?{'Portion':m[2]}:{'Petite':m[2],'Moyenne':m[3],'Familiale':m[4]};
  if(!Object.prototype.hasOwnProperty.call(sizes,x.size)||!Number.isFinite(sizes[x.size]))throw Error('Taille indisponible.');
  const ex=pasta?{'Bolognaise':500,'Crème tomate':500,'4 fromages':500}:m[0]==='Nutella'?{}:{'Ingrédient supplémentaire (à préciser)':x.size==='Familiale'?250:150,'Scampis':250,'Burrata':400};
  if(!Array.isArray(x.extras)||new Set(x.extras).size!==x.extras.length||x.extras.some(e=>!Object.prototype.hasOwnProperty.call(ex,e)))throw Error('Supplément inconnu.');
  const note=String(x.note||'').trim();if(note.length>160)throw Error('Précisions trop longues.');
  return {name:m[0],size:x.size,extras:x.extras,note,price:Math.round(sizes[x.size]*100)+x.extras.reduce((a,b)=>a+ex[b],0)};
 });
}
function rows_(){const sh=sheet_();return sh.getLastRow()<2?[]:sh.getRange(2,1,sh.getLastRow()-1,3).getValues().map((r,i)=>({row:i+2,order:JSON.parse(r[2])}));}
function receipt_(o){const p=paymentSettings_();return {id:o.id,name:o.name,payment:o.payment,items:o.items,total:o.total,recipient:o.payment==='Wero'?p.phone:o.payment==='Virement'?p.iban:'',recipientName:o.payment==='Virement'?p.name:'',reference:'PIZZA '+o.id.slice(0,8).toUpperCase()};}
function submitOrder(request){return locked_(()=>{
 const s=week_(),id=String(request.id||''),name=String(request.name||'').trim();
 if(!/^[a-f0-9-]{36}$/i.test(id)||!name||name.length>80||!['Wero','Virement','Liquide'].includes(request.payment))throw Error('Commande invalide.');
 const existing=rows_().find(r=>r.order.id===id);
 if(existing){if(existing.order.name!==name||existing.order.week!==request.week)throw Error('Référence déjà utilisée.');return receipt_(existing.order);}
 if(!s.open||s.chinese||request.week!==s.id)throw Error('Commandes fermées ou nouvelle semaine. Actualise la page.');
 const p=paymentSettings_();
 if(request.payment==='Wero'&&!p.phone||request.payment==='Virement'&&!p.iban)throw Error('Mode de paiement non configuré. Choisis un autre mode.');
 const items=cleanItems_(request.items),total=items.reduce((a,b)=>a+b.price,0);
 if(total!==request.total)throw Error('Le tarif a changé. Vérifie ton panier.');
 const o={id,week:s.id,name,payment:request.payment,items,total,paid:false,created:new Date().toISOString()};
 sheet_().appendRow([s.id,id,JSON.stringify(o)]);return receipt_(o);
});}
function adminLogin(pin){return locked_(()=>{
 const p=props_(),now=Date.now(),state=JSON.parse(p.getProperty('ADMIN_ATTEMPTS')||'{}');
 if(state.until>now)throw Error('Accès temporairement bloqué. Réessaie dans 15 minutes.');
 const secret=p.getProperty('PIN_SECRET'),hash=p.getProperty('PIN_HASH');if(!secret||!hash)throw Error('Administration non configurée.');
 const ok=typeof pin==='string'&&/^\d{4,10}$/.test(pin)&&equal_(mac_(pin,secret),hash);
 if(!ok){const n=state.until&&state.until<=now?1:(state.count||0)+1;p.setProperty('ADMIN_ATTEMPTS',JSON.stringify({count:n,until:n>=5?now+900000:0}));throw Error(n>=5?'Trop de tentatives. Accès bloqué 15 minutes.':'PIN incorrect.');}
 p.deleteProperty('ADMIN_ATTEMPTS');const token=Utilities.getUuid()+Utilities.getUuid();p.setProperty('ADMIN_SESSION',JSON.stringify({hash:mac_(token,secret),expires:now+1800000}));return token;
});}
function requireAdmin_(token){const p=props_(),s=JSON.parse(p.getProperty('ADMIN_SESSION')||'{}'),secret=p.getProperty('PIN_SECRET');if(typeof token!=='string'||token.length!==72||!secret||!s.expires||s.expires<=Date.now()||!equal_(s.hash,mac_(token,secret)))throw Error('Session expirée. Reconnecte-toi.');s.expires=Date.now()+1800000;p.setProperty('ADMIN_SESSION',JSON.stringify(s));}
function adminOrders(token,week){return locked_(()=>{requireAdmin_(token);week=week||week_().id;if(!/^\d{4}-\d{2}-\d{2}$/.test(week))throw Error('Date invalide.');return rows_().map(r=>r.order).filter(o=>o.week===week);});}
function adminPaid(token,id,paid){return locked_(()=>{requireAdmin_(token);const r=rows_().find(x=>x.order.id===id);if(!r||typeof paid!=='boolean')throw Error('Commande inconnue.');r.order.paid=paid;sheet_().getRange(r.row,3).setValue(JSON.stringify(r.order));return r.order;});}
function adminLogout(token){return locked_(()=>{requireAdmin_(token);props_().deleteProperty('ADMIN_SESSION');return true;});}

function adminDelete(token,id){return locked_(()=>{requireAdmin_(token);const r=rows_().find(x=>x.order.id===id);if(!r)throw Error('Commande introuvable.');if(r.order.paid)throw Error('Annule d’abord la confirmation du paiement et vérifie le remboursement si nécessaire.');sheet_().deleteRow(r.row);return true;});}
