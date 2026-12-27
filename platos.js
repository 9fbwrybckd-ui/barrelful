const PAPA=['Papa o papines',['Papas fritas','Papines']];
const LADO=['Acompañamiento',['Fideos salteado','Arroz graneado con verduras']];
// Platos y precios tal como están en la carta que mandó Barrelful
const P=[
{id:'pollo',en:'cil',n:'Pollo al cilindro',d:'Pollo ahumado al cilindro, fideos salteado o arroz graneado con verduras, papas fritas o papines y ensalada colslaw.',img:'img/pollo.webp',alt:'Pollo entero ahumado al cilindro',tam:[['1/8 económico, sin ensalada',18],['1/8 económico, con ensalada',22],['1/4 de pollo, con ensalada',32]],op:[LADO,PAPA]},
{id:'personal',en:'cil',n:'Mixto personal',d:'Cerdo ahumado, pollo ahumado al cilindro y chorizo, con 3 guarniciones a elección, salsa barbacoa y chimichurri.',p:50,tres:['Papas fritas','Papines','Arroz graneado','Fideos salteado','Ensalada']},
{id:'mixto',en:'cil',n:'Mixto al cilindro',d:'Cerdo ahumado, dos presas de pollo ahumado al cilindro, 1 chorizo, papa frita o papines, arroz graneado, fideos salteado, ensalada, salsa barbacoa y chimichurri.',p:85,op:[PAPA]},
{id:'chaufa',en:'cil',n:'Arroz chaufa',d:'Carne de cerdo ahumado, huevo revuelto, arroz entero, pimentón, cebolla, cebollín, jengibre, ajo y salsas de la casa.',p:28},
{id:'churrasco',en:'par',n:'Churrasco',d:'Chuleta de res, arroz con queso, papa frita o papines, platanito frito, ensalada fresca y chimichurri.',img:'img/churrasco.webp',alt:'Churrasco con arroz con queso y papas',p:46,op:[PAPA]},
{id:'bife',en:'par',n:'Bife chorizo',d:'Bife chorizo, arroz con queso, papa frita o papines, platanito frito, ensalada fresca y chimichurri.',p:50,op:[PAPA]},
{id:'carnes',en:'par',n:'Mixto de carnes',d:'Bife chorizo, pollo ahumado, chorizo, arroz con queso, papas fritas o papines, platanito frito, ensalada fresca y chimichurri.',p:65,op:[PAPA]}];
// Cambios del panel. ponytail: viven en este navegador (es una muestra); en la version final van a una base de datos con clave
const CLAVE='barrelful_panel';
const leerPanel=()=>{try{const x=JSON.parse(localStorage[CLAVE]||'{}');return x&&typeof x=='object'?x:{}}catch{return{}}};
const okPrecio=n=>Number.isInteger(n)&&n>0&&n<10000;
const BASE=P.map(p=>p.tam?p.tam.map(t=>t[1]):[p.p]);
function aplicar(){const g=leerPanel();P.forEach((p,i)=>{const c=g[p.id]||{};p.off=!!c.off;BASE[i].forEach((b,k)=>{const n=okPrecio(c.p?.[k])?c.p[k]:b;p.tam?p.tam[k][1]=n:p.p=n})});return g}
