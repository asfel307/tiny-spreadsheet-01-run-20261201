import{readdirSync as A,readFileSync as B,writeFileSync as C,mkdirSync as D}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const NV='#NUM!',DV='#DIV/0!',VL='#VALUE!',RF='#REF!',NA='#N/A',D0=Date.UTC(1899,11,30);
const T=c=>{throw{e:c}},X=v=>v&&v.e;
let s,p,R,F,L,V,E2;
const RR=/^\$?([A-Za-z])\$?(\d+)$/,NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const ri=m=>(+m[2]-1)*26+m[1].toUpperCase().charCodeAt(0)-65;
function num(v){
if(typeof v!='string')return v==null?0:typeof v=='number'?v:v?1:0;
let t=v.trim();
NR.test(t)||T(VL);
return t.endsWith('%')?+t.slice(0,-1)/100:+t;
}
function txt(v){
if(X(v))throw v;
return v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
}
function boo(v){
if(typeof v!='string')return!!v;
return/^true$/i.test(v)?true:/^false$/i.test(v)?false:T(VL);
}
function cc(a,b){
if(typeof a=='boolean')a=+a,b=+b;
if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b);
}
function z(t){return t=='number'?0:t=='string'?'':false}
function ws(){while(s[p]<=' ')p++}
function wd(){let w=s.slice(p).match(/^[A-Za-z0-9$]+/)[0];p+=w.length;return w}
function prim(){
ws();
let c=s[p];
if(c=='('){p++;let v=pr(0);ws();if(s[p]==')')p++;return v}
if(c=='"'||c>='0'&&c<='9'){
let m=s.slice(p).match(/^(?:"((?:[^"]|"")*)"|\d+(\.\d+)?)/);
p+=m[0].length;
if(c=='"')return[1,m[1].replace(/""/g,'"')];
return[0,+m[0]];
}
if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){
let w=wd();
let m=RR.exec(w);
if(m){
let i=ri(m);
R.push(i);
ws();
if(s[p]==':'){
p++;ws();
let w2=wd();
let j=ri(RR.exec(w2));
let r0=Math.min(i,j)/26|0,r1=Math.max(i,j)/26|0,c0=Math.min(i%26,j%26),c1=Math.max(i%26,j%26);
for(let r=r0;r<=r1;r++)for(let k=r*26+c0;k<=r*26+c1;k++)R.push(k);
return[3,r0,c0,r1,c1];
}
return[3,i/26|0,i%26,i/26|0,i%26];
}
let u=w.toUpperCase();
ws();
if(s[p]=='('){
p++;
let a=[];for(ws();s[p]!=')';ws(),s[p]==','&&p++)a.push(pr(0));p++;
return[4,u,a];
}
return u=='TRUE'?[2,true]:u=='FALSE'?[2,false]:[4,0];
}
return[4,0];
}
function pr(m){
let l=un();
for(;;){
ws();
let o=s[p];
let q='111233445'['=<>&+-*/^'.indexOf(o)]|0;
if(!q||q<m)break;
if((o=='<'||o=='>')&&s[p+1]=='='||o=='<'&&s[p+1]=='>')o+=s[p+1];
p+=o.length;
let r=pr(q+1);
l=q==1?[5,o,l,r]:[o,l,r];
}
return l;
}
function un(){
ws();
let c=s[p];
if(c=='-'||c=='+'){p++;let v=un();return c=='-'?[7,v]:v}
let l=prim();
for(ws();s[p]=='%';ws()){p++;l=[6,l]}
return l;
}
function tb(t){if(t[0]!=3)T(VL);return t.slice(1)}
function EA(a,f,g,k){
for(let x of a){
if(x[0]==3){for(let r=x[1];r<=x[3];r++)for(let c=x[2];c<=x[4];c++)f(cv(r*26+c))}
else{try{g(ev(x))}catch(e){if(!k)throw e}}
}
}
function fn(f,a){
let AC=(l,h=1/0)=>{if(a.length<l||a.length>h)T(VL)};
let EV=i=>ev(a[i]),IT=i=>Math.trunc(num(EV(i)));
let K={SUM:0,AVERAGE:1,MIN:2,MAX:3,COUNT:4,CONCAT:5}[f];
if(K!==undefined){
AC(1);
let sm=0,c=0,mn=1/0,mx=-1/0,o='';
let pn=v=>{if(K<2)sm+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};
EA(a,v=>{
if(K==5){o+=txt(v);return}
if(X(v))throw v;
if(K==4){if(typeof v=='number')c++;return}
if(typeof v=='number')pn(v);
},v=>{
if(K==5){o+=txt(v);return}
if(K==4){if(v!=null){try{num(v);c++}catch(e){}}return}
pn(num(v));
},K==4);
return K==5?o:K==4?c:K==2?c?mn:0:K==3?c?mx:0:!isFinite(sm)?T(NV):K==0?sm:!c?T(DV):sm/c;
}
if(f=='IF'){
AC(2,3);
return boo(EV(0))?EV(1):a.length>2?EV(2):false;
}
if(f=='VLOOKUP'){
AC(3,4);
if(EV(0)==null)T(NA);
let b=tb(a[1]);
let co=IT(2);
let ap=a.length>3?boo(EV(3)):true;
if(co<1)T(VL);
if(co>b[3]-b[1]+1)T(RF);
let m=fn('MATCH',[a[0],[3,b[0],b[1],b[2],b[1]],[0,ap?1:0]]);
return fn('INDEX',[a[1],[0,m],[0,co]]);
}
if(f=='INDEX'){
AC(2,3);
let b=tb(a[0]),h=b[2]-b[0]+1,w=b[3]-b[1]+1;
let rw=IT(1),cl2=a.length>2?IT(2):1;
if(a.length==2&&h==1&&w>1){cl2=rw;rw=1}
if(rw<1)T(VL);
if(rw>h)T(RF);
if(cl2<1)T(VL);
if(cl2>w)T(RF);
return cv((b[0]+rw-1)*26+b[1]+cl2-1);
}
if(f=='MATCH'){
AC(2,3);
let v=EV(0);
if(v==null)T(NA);
let b=tb(a[1]);
let ty=a.length>2?IT(2):1;
ty=ty<0?-1:ty>0?1:0;
if(b[2]>b[0]&&b[3]>b[1])T(NA);
let L=[];
for(let r=b[0];r<=b[2];r++)for(let c=b[1];c<=b[3];c++)L.push(cv(r*26+c));
let k=-1,tv=typeof v;
for(let i=0;i<L.length;i++){
let u=L[i];
if(u==null||X(u)||typeof u!=tv)continue;
let d=cc(v,u);
if(ty==0){if(d==0){k=i;break}}
else{if(ty==1?d<0:d>0)break;k=i}
}
if(k<0)T(NA);
return k+1;
}
if(f=='LEFT'||f=='RIGHT'){
AC(1,2);
let v=txt(EV(0));
let n=a.length>1?IT(1):1;
if(n<0)T(VL);
return f=='LEFT'?v.slice(0,n):v.slice(-n||v.length);
}
if(f=='LEN'){
AC(1,1);
return txt(EV(0)).length;
}
if(f=='DATE'){
AC(3,3);
let y=IT(0),m=IT(1),d=IT(2);
if(y<1900||y>9999)T(NV);
let r=(Date.UTC(y,m-1,d)-D0)/864e5;
if(r<61||r>2958465)T(NV);
return r;
}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){
AC(1,1);
let v=Math.floor(num(EV(0)));
if(v<61||v>2958465)T(NV);
let d=new Date(D0+v*864e5);
return f[0]=='Y'?d.getUTCFullYear():f[0]=='M'?d.getUTCMonth()+1:d.getUTCDate();
}
T('#NAME?');
}
function ev(n){
switch(n[0]){
case 0:case 1:case 2:return n[1];
case 3:if(n[1]!=n[3]||n[2]!=n[4])T(VL);{let v=cv(n[1]*26+n[2]);if(X(v))throw v;return v}
case 6:return num(ev(n[1]))/100;
case 7:return-num(ev(n[1]));
case '&':return txt(ev(n[1]))+txt(ev(n[2]));
case 5:{let a=ev(n[2]),b=ev(n[3]),o=n[1];
a??=z(typeof b);
b??=z(typeof a);
let ta=typeof a,tb=typeof b,c=ta==tb?cc(a,b):ta=='number'||tb=='boolean'?-1:1;
return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
case '+':case '-':case '*':case '/':case '^':{let o=n[0],a=num(ev(n[1])),b=num(ev(n[2]));
let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:Math.pow(a,b);
if(o=='/'&&!b)T(DV);
if(o=='^'&&!a&&b<=0)T(b?DV:NV);
if(!isFinite(r))T(NV);
return r}
case 4:return fn(n[1],n[2]);
}
}
function cv(i){
if(F[i]){
if(!(i in V))try{V[i]=ev(F[i])}catch(e){V[i]=e};
return V[i];
}
return L[i]??null;
}
function fmt(v){
return v==null?'0':typeof v=='number'?(isFinite(v)?''+v:NV):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v.e;
}
function rc(i,j,w){
if(w[j])return 0;
w[j]=1;
for(let k of E2[j]||[])if(k==i||rc(i,k,w))return 1;
return 0;
}
function solve(text){
L=[];F=[];V=[];
let FM=[],RE={};
for(let m of text.matchAll(/([A-Z])(\d+)\t([^\n]*)/g)){
let i=ri([0,m[1],m[2]]),ct=m[3];
if(ct[0]=='='){
s=ct.slice(1);p=0;R=[];
F[i]=pr(0);RE[i]=R;FM.push(i);
}
else L[i]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
}
E2={};
for(let i of FM)E2[i]=RE[i];
for(let i of FM)if(rc(i,i,{}))V[i]={e:'#CIRC!'};
let out='';
for(let i of FM)out+=String.fromCharCode(65+i%26)+(i/26+1|0)+'\t'+fmt(cv(i))+'\n';
return out
}
for(let d of A(I)){
D(O+'/'+d,{recursive:true})
C(O+'/'+d+'/values.txt',solve(B(I+'/'+d+'/workbook.txt','utf8')))
}