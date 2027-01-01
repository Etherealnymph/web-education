/* 程序绘制的题图。320 × 190 的局部坐标，所有标注都来自受控的题库参数。 */
(() => {
  'use strict';
  const cream='#fff6d7', gold='#ffce67', orange='#f38445', ink='#103b46',
    mint='#8be6cb', blue='#53c3d5', dark='#167280', leaf='#3baf90', red='#fa795f';
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,fill,stroke='none',width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line=(d,color=cream,w=2)=>path(d,'none',color,w);
  const rect=(x,y,w,h,fill,r=0,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,fill,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const ellipse=(x,y,rx,ry,fill,stroke='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const group=(transform,content)=>`<g transform="${transform}">${content}</g>`;
  const move=(x,y,content,s=1)=>group(`translate(${x} ${y}) scale(${s})`,content);
  const label=(x,y,str,color=cream,size=15)=>`<text x="${x}" y="${y}" font-weight="650" text-anchor="middle" font-size="${size}" fill="${color}">${str}</text>`;
  const dashed=(d,color=mint,w=1.5)=>`<g stroke-dasharray="4 5">${line(d,color,w)}</g>`;
  const arrow=(x,y,X,Y,color=gold)=>line(`M${x} ${y}L${X} ${Y}`,color,2.5)+
    group(`translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})`,path('M0 0 -10 -5 -8 0 -10 5Z',color));
  const span=(x,y,w,msg)=>line(`M${x} ${y-4}v8m0-4h${w}m0-4v8`,gold,1.5)+label(x+w/2,y-7,msg,gold);
  const height=(x,y,h,msg)=>line(`M${x-4} ${y}h8m-4 0v${h}m-4 0h8`,gold,1.5)+label(x+19,y+h/2+5,msg,gold,18);
  const ground=ellipse(158,164,131,9,'#052e395c');
  const water=(y=124)=>path(`M25 ${y}q12 -7 24 0${'t24 0'.repeat(10)}v32H25Z`,'#369fb799')+
    line(`M25 ${y}q12 -7 24 0${'t24 0'.repeat(10)}`,'#a6fbf4',2)+line(`M45 ${y+14}h28m7 0h5m119 -2h35m5 0h12`,mint);
  const cloud=(x,y)=>move(x,y,path('M-48 2a19 19 0 0 1 21-24 28 28 0 0 1 53 4A22 22 0 0 1 48 10H-35Q-47 10-48 2','#c3e5db')+
    path('M-48 3q20 6 30-10 20 7 27-5 27 12 40 6l-1 16H-35Q-47 10-48 3','#75b6b5'));
  const box=(x,y,w,h,d,a=gold,b=orange,top=cream)=>move(x,y,
    path(`M0 0h${w}v${h}H0Z`,a)+path(`M${w} 0l${d} -${d*.62}v${h}l-${d} ${d*.62}Z`,b)+path(`M0 0l${d} -${d*.62}h${w}l-${d} ${d*.62}Z`,top));
  const ball=(x,y,r=15)=>dot(x,y,r,'url(#physBall)')+ellipse(x-r*.33,y-r*.43,r*.28,r*.18,'#fff9d688');
  const wheel=x=>dot(x,0,18,ink,cream,2)+dot(x,0,9,'#a0c9c4')+dot(x,0,4,dark);
  const car=path('M-95-3v-24l32-9 26-30h65l35 31 28 9 8 22Z',gold,ink)+
    path('M-51 -37l19-23h19v23Zm46 0v-23h29l27 23Z',dark)+path('M-94-18H96l3 14H-95Z',orange)+
    line('M-5-31v8m10-5h8M82-22h11',cream,4)+wheel(-57)+wheel(60);
  const person=dot(0,7,7,cream)+path('M-8 17q8-5 16 0l1 23H-9Z',gold)+
    line('M-5 41l-2 17M5 41l2 17',cream,4)+line('M-8 19l-4 14M8 19l4 14',gold,4);
  const defs=`<defs>
    <radialGradient id="physShell" cx="28%" cy="20%" r="85%"><stop stop-color="#fffce3"/><stop offset=".53" stop-color="#ffda99"/><stop offset=".85" stop-color="#e89855"/><stop offset="1" stop-color="#a85330"/></radialGradient>
    <radialGradient id="physBall" cx="30%" cy="25%" r="77%"><stop stop-color="#ffe789"/><stop offset=".7" stop-color="#fe9746"/><stop offset="1" stop-color="#d75431"/></radialGradient>
    <radialGradient id="physSun"><stop stop-color="#fff5a0"/><stop offset=".75" stop-color="#ffc649"/><stop offset="1" stop-color="#fa752f"/></radialGradient>
    <linearGradient id="physMetal"><stop stop-color="#184f61"/><stop offset=".25" stop-color="#488da0"/><stop offset=".65" stop-color="#195069"/><stop offset="1" stop-color="#102e47"/></linearGradient>
    <linearGradient id="physCopper" x2="0" y2="1"><stop stop-color="#ffe49a"/><stop offset=".5" stop-color="#ff9745"/><stop offset="1" stop-color="#bb4b26"/></linearGradient>
  </defs>`;
  function image(q,solved){
    const {n=6}=q;
    switch(q.art) {
      case 'egg':
        return ground+ellipse(153,150,101,15,'#09354277')+
          path('M54 123Q65 165 153 165T252 123Z','#ce7446')+ellipse(153,122,99,27,'#fff6d7')+
          ellipse(153,123,81,18,'#edb575')+ellipse(154,131,62,11,'#bc7243')+
          group('rotate(13 150 84)',path('M150 12C118 12 96 72 96 95C96 127 119 143 150 143S204 127 204 95C204 72 182 12 150 12Z','url(#physShell)')+
          repeat(26,i=>dot(119+(i*29%61),51+(i*17%70),.7+i%3*.35,'#ac561b50'))+
          line('M117 65Q123 43 137 33','#ffffff7a',6))+
          dashed('M207 60H228l10-12')+label(272,49,(solved?window.Physics.format(q.answer,3):'?')+' '+q.unit,gold,solved?16:21)+
          line('M63 56h16m-8 -8v16M225 92h10m-5-5v10',cream,2);
      case 'tree': {
        const h=144/n;
        return ground+line('M37 164h233',mint,2)+path('M105 164l8-123h5l9 123z','#d78549')+
          path('M115 20 69 83l17-4-34 43 63-9 67 9-36-44 15 5Z','#1a8066')+
          path('M115 20 74 76l18-4-27 34 50-9 52 8-31-36 18 7Z','#51be86')+
          path('M115 20 84 63l28-8 31 8Z','#acf0ac')+
          path('M115 28 94 70l15-4-27 36 27-6-21 20 27-4Z','#299867')+
          move(206,164-h,person,h/60)+height(40,20,144,'?')+dashed('M206 '+(164-h)+'h32')+
          label(253,158-h,'1.70 m');
      }
      case 'shadow': {
        const width=212;
        return ground+line('M30 156h263',mint)+path('M42 156l8-108h16l8 108Z',cream)+
          path('M45 128l25-17 2 19-28 15ZM48 85l19-13 2 14-23 14Z',red)+
          rect(43,35,30,18,gold,2)+path('M38 35l20-15 20 15Z',red)+line('M58 156h212',gold,5)+dashed('M58 20 270 156')+
          line(`M58 180v-${136/n}`,cream,4)+line(`M58 180h${width/n}`,gold,5)+dashed(`M58 ${180-136/n}l${width/n} ${136/n}`)+
          label(144,182,q.shadow+' m',gold)+label(178,147,'?',gold,19);
      }
      case 'floors':
        return ground+rect(94,20,122,144,dark,2,cream)+rect(216,20,29,144,ink)+rect(87,16,164,6,cream,1)+
          repeat(n,i=>repeat(4,j=>rect(104+j*28,24+i*144/n,17,144/n-7,(i+j)%3?gold:mint,1)))+
          height(66,20,144,'?')+line('M50 165h224',mint);
      case 'gauge':{
        const y=157-6.5*n;
        return ground+rect(106,161,108,8,blue,4)+rect(120,18,80,145,'#bcfff619',7,mint)+
          path(`M124 ${y-4}Q160 ${y+4} 196 ${y-4}V157H124Z`,'#39b9ce')+
          line(`M124 ${y-4}Q160 ${y+4} 196 ${y-4}`,cream,2)+
          repeat(21,i=>line(`M122 ${157-i*6.5}h${i%5?12:23}`,cream,1.6))+
          line('M114 18h90M186 30v114','#ebfff788',4)+label(105,162,'0')+arrow(252,y,203,y)+label(267,y+6,'?',gold,19);
      }
      case 'aquarium':{
        const level=151-n*12;
        return ground+rect(57,31,206,120,'#93fff512',3,cream)+rect(59,level,202,150-level,'#2eabbc',1)+
          line('M59 '+level+'h202',mint,3)+repeat(11,i=>line(`M58 ${31+i*12}h${i%5?9:17}`,cream,1.5))+
          path('M146 124l-17-11v22Z',orange)+ellipse(161,124,21,11,gold)+dot(173,122,2.5,ink)+
          repeat(3,i=>dot(186+i*7,115-i*11,2+i,'none',cream,1.4))+
          line('M211 149q-12-18-3-24m4 24q0-22 13-28m-4 28q2-13 10-15',mint,4)+
          rect(51,149,218,8,ink,3)+rect(52,26,216,6,cream,2);
      }
      case 'scope':
        return rect(21,16,278,155,'#092f3d',12,blue)+rect(40,29,240,108,'#0f424b',3)+
          repeat(11,i=>line(`M${40+24*i} 29v108`,'#48868c',1))+repeat(5,i=>line(`M40 ${29+27*i}h240`,'#48868c',1))+
          line('M40 83h240',mint,1)+line('M40 83'+repeat(240,i=>`L${41+i} ${(83-39*Math.sin(Math.PI*2*(i+1)/(n*24))).toFixed(2)}`),gold,3)+
          label(160,160,q.ms+' ms / 格')+dot(45,155,5,mint)+dot(275,155,6,orange);
      case 'spring':{
        const spring=(x,l)=>line(`M${x} 25v9`+repeat(8,i=>`l${i%2?30:-30} ${l/8}`)+'v9',cream,3)+line(`M${x-40} ${43+l}h52`,mint,2);
        return rect(53,17,197,8,blue,2)+spring(108,32)+spring(230,32+n*10)+
          line('M160 45v104',cream)+repeat(11,i=>line(`M152 ${45+i*10}h16`,cream,1.6))+
          dashed(`M120 75h80M168 ${75+n*10}h22`)+rect(181,75+10*n,69,34,gold,5)+label(215,98+10*n,q.m+' kg',ink);
      }
      case 'strobe':
        return line('M34 129h252',mint)+repeat(25,i=>line(`M${40+i*10} 130v${i%5?7:13}`,cream,1.5))+
          repeat(5,i=>ball(40+n*10*i,97,12)+dashed(`M${40+n*10*i} 110v17`))+arrow(40,57,277,57);
      case 'bridge':
        return water(148)+line('M47 157V51M275 157V51',cream,8)+line('M47 51Q161 142 275 51',mint,4)+
          repeat(11,i=>line(`M${66+19*i} ${51+182*((i+1)/12)*(1-(i+1)/12)}V135`,gold,1.5))+
          rect(16,134,290,9,cream,3)+(solved&&q.n?'':move(149,134-18*228/(194*n),car,228/(194*n)))+
          (q.n?span(47,36,228,'? m'):'');
      case 'blocks':{
        const w=q.w||4,h=q.h||3,d=q.d||2;
        return ground+move(160-(w*37+d*20)/2,155,repeat(d,k=>repeat(h,j=>repeat(w,i=>
          box(37*i+20*(d-k-1),-j*31-12.4*(d-k-1)-31,35,29,19,(i+j)%2?gold:'#ffc056')))));
      }
      case 'ripple':
        return repeat(q.n?Math.floor(82/(n*10)):4,i=>dot(160,84,(i+1)*(q.n?n*10:16),'none',i%2?mint:blue,2.6))+
          dot(160,84,4,gold)+(q.n?line('M160 84h100',gold)+repeat(11,i=>line(`M${160+10*i} 79v10`,gold,1.5))+label(160,180,'每格 10 cm'):'');
      case 'lever':
        return ground+path('M160 111l-24 51h48Z',orange)+dot(160,118,5,cream)+
          rect(31,106,258,9,cream,4)+repeat(9,i=>line(`M${48+i*28} 106v8`,ink,2))+
          rect(137-28*q.l,68,46,38,gold,4)+label(160-28*q.l,92,q.m+' kg',ink,13)+
          rect(137+28*q.r,68,46,38,mint,4)+label(160+28*q.r,94,'?',ink,21);

      case 'paper':
        return ground+group('rotate(-13 160 90)',repeat(4,i=>rect(98-i*3,27-i*3,123,147,i===3?cream:'#baded3',4,ink,1.3))+
          line('M103 51h55',orange,6)+repeat(6,i=>line(`M103 ${71+i*11}h${i===5?52:89}`,'#79acac',2)))+
          group('rotate(34 242 102)',rect(231,40,15,107,gold,2)+rect(231,40,15,15,red,2)+path('M231 147l7.5 20 7.5-20Z',cream));
      case 'bottle':
        return ground+rect(106,29,55,23,cream,3)+rect(103,18,61,21,orange,5)+repeat(7,i=>line(`M${109+i*8} 23v10`,gold))+
          path('M108 44Q79 56 79 77v70q0 14 15 14h78q15 0 15-14V77q0-21-27-33Z','#bfffff29',cream,3)+
          path('M84 79Q113 64 147 79T182 78v68q0 10-10 10H94q-10 0-10-10Z',blue)+
          line('M93 80v51m5 12v2','#deffef',4)+repeat(4,i=>line(`M155 ${98+i*13}h19`,cream,2))+
          path('M231 73Q202 111 207 123a25 25 0 0 0 49 0Q260 110 231 73',mint)+line('M217 117q-3 9 6 13',cream,4);
      case 'room':
        return ground+box(65,60,149,100,46,dark,ink,mint)+rect(78,75,60,49,blue,2,cream,3)+
          line('M108 75v49m-30-25h60',cream,3)+rect(158,77,39,83,gold,2)+dot(187,120,3,ink)+
          line('M205 92h38q19-1 13-13t-16-1M210 103h57q17 2 12 11t-14 0',cream,3);
      case 'cube':
        return ground+box(79,57,112,104,64)+line('M92 72h31M92 79v11M234 21v22m-11-11h22',cream,4);
      case 'tank':
        return ground+box(37,98,181,52,66,cream,blue,mint)+path('M49 95 105 61h167l-54 34Z','#28aabb')+
          repeat(4,i=>line(`M${62+i*41} 94l47-29`,cream,2))+line('M101 118v-19q0-14 12-14M137 118v-19q0-14 12-14M101 108h36',dark,4);
      case 'stack':
        return ground+repeat(3,k=>repeat(3+k*3,i=>move(77+k*82,147-i*12,
          rect(-40,-3,80,14,orange,4)+ellipse(0,9,40,10,orange)+ellipse(0,-3,40,10,gold,cream,1.5)+
          ellipse(0,-3,29,6,'none',orange))));
      case 'rain':
        return cloud(147,53)+repeat(20,i=>line(`M${88+i%10*17} ${72+Math.floor(i/10)*27+i%2*7}l-7 12`,blue,3))+
          path('M37 157 90 123h160l37 34Z',orange)+line('M37 157h250',cream,6);
      case 'roll':
        return ground+ellipse(156,89,85,69,orange)+ellipse(134,86,80,69,gold,cream)+
          repeat(6,i=>ellipse(134,86,44+6*i,36+5*i,'none','#b6642340',1.5))+
          ellipse(134,86,36,32,ink,cream,7)+path('M139 149q62 3 108-43l38 11q-20 40-102 49Z',cream);
      case 'ice':
        return path('M76 85 135 22 167 59 193 40 248 85l-44 73-71 9Z',cream)+
          path('M76 85 135 22 136 61 167 59 193 40 181 74 248 85l-44 73-71 9Z',mint)+
          path('M76 85h172l-44 73-71 9Z',blue)+path('M76 85h88l-31 82Z',dark)+water(85)+water(120);
      case 'drop':
        return ground+line('M56 157h197',mint,3)+[25,42,79,136].map((y,i)=>`<g opacity="${q.id==='throw'?1-i*.2:.4+i*.2}">${ball(150,y,16)}</g>`).join('')+
          height(79,26,130,'h')+(q.id==='throw'?arrow(210,145,210,35):arrow(210,35,210,145));
      case 'car':
        return ground+move(166,131,car,1.15)+line('M24 100h30M18 115h18M45 129h7',mint,3)+arrow(130,30,249,30);
      case 'pendulum':
        return line('M90 18h140',cream,5)+dashed('M160 18v137M84 124Q160 184 236 124')+
          line('M160 18 206 141',gold,3)+dot(160,18,8,orange)+ball(206,141,21)+label(160,91,'L')+
          arrow(129,123,104,111);
      case 'dive':
        return water(49)+path('M25 81H289V165H25Z','#3293b877')+height(66,50,109,'h')+
          repeat(5,i=>dot(161+i*11,128-i*15,3+i%3,'none',mint,2))+ball(151,148,13)+
          arrow(113,148,132,148)+arrow(189,148,170,148);
      case 'turn':
        return ellipse(155,98,119,71,'none','#0d3a46',29)+`<g stroke-dasharray="10 12">${ellipse(155,98,119,71,'none',cream,2)}</g>`+
          dot(155,98,5,gold)+move(155,35,car,.46)+arrow(155,50,155,89)+label(169,73,'a');
      case 'lift':
        return line('M140 0v27m12-27v27',mint,3)+rect(85,27,122,134,ink,6,blue,6)+
          move(146,55,person,1.65)+arrow(248,130,248,43)+label(269,85,'a');
      case 'ball':
        return ball(121,94,52)+line('M52 75H20M46 94H9M58 116H25M120 43q-7 50 50 62M71 108q54 3 55 36',cream,3)+arrow(192,90,281,90);
      case 'cart':
        return ground+[0,1].map(i=>move(35+i*149,94,rect(0,0,98,39,i?mint:gold,7)+move(20,43,wheel(0),.73)+move(78,43,wheel(0),.73))).join('')+
          arrow(103,78,189,78)+line('M28 151h263',cream,3);
      case 'coil': {
        const wind=repeat(14,i=>ellipse(60+15*i,94,19,48,'none','url(#physCopper)',6));
        return line('M18 139H60M255 45h45',orange,5)+
          path('M60 46H255V142H60Z','#11394b66')+wind+
          dashed('M18 94H296',cream,1.8)+dot(155,94,6,cream,ink)+arrow(155,94,216,94,cream)+
          rect(165,55,27,26,ink,6)+label(178,75,q.id==='fieldH'?'H':'B',cream,18)+
          (q.l?span(60,32,195,'L = '+q.l+' m')+label(162,171,'D = '+q.d+' m    ·    '+q.i+' A',gold):'');
      }
      case 'capacitor': {
        const can=line('M-17 94v57M17 94v47',cream,6)+ellipse(0,103,45,11,ink)+
          rect(-45,4,90,100,'url(#physMetal)')+ellipse(0,4,45,12,'#badbd8',cream)+
          line('M-21 -4 20 12M21-4-20 12',dark)+path('M14 16l18-3v98l-18 3Z','#c6e6df')+
          repeat(3,i=>line(`M18 ${35+i*27}l10-2`,ink,3))+label(-15,69,'C',cream,29);
        if (!q.d) return ground+move(158,18,can,1.07)+label(79,146,'+',gold,24)+label(231,146,'−',mint,24);
        return ground+move(77,23,can)+dashed('M112 47 166 25M112 110 166 158')+
          rect(162,34,36,115,orange,3)+rect(198,34,51,115,'#fff9cd33')+rect(249,34,36,115,blue,3)+
          repeat(3,i=>label(180,59+i*40,'+',cream,20)+label(267,59+i*40,'−',cream,20)+arrow(204,52+i*40,243,52+i*40))+
          label(222,23,q.voltage+' V',cream)+label(222,170,q.d+' nm',gold);
      }
      case 'loop':
        return ellipse(153,92,92,66,'none','url(#physCopper)',9)+dot(153,92,5,cream)+arrow(153,92,221,29)+label(221,24,'B')+
          arrow(116,151,152,158,cream)+label(133,177,'I');
      case 'wire':
        return repeat(4,i=>ellipse(160,94,34+i*24,17+i*12,'none',mint,1.5))+
          rect(147,16,26,147,'url(#physCopper)',6)+ellipse(160,16,13,6,cream)+arrow(160,125,160,56,cream)+label(185,55,'I')+
          arrow(83,111,108,124)+arrow(243,72,211,61);
      case 'compass':
        return ground+dot(160,91,78,ink,gold,6)+dot(160,91,65,'none',blue,1.5)+
          repeat(32,i=>group(`rotate(${i*11.25} 160 91)`,line(`M160 20v${i%4?5:11}`,cream)))+
          label(160,49,'N',cream)+label(160,145,'S',cream)+group('rotate(32 160 91)',path('M160 30l14 61h-28Z',red)+path('M160 152l14-61h-28Z',cream))+
          dot(160,91,6,gold,ink);
      case 'plates':
        return line('M16 91h64M239 91h66',cream,4)+rect(75,27,19,128,orange,3)+rect(226,27,19,128,blue,3)+
          repeat(5,i=>arrow(103,42+i*25,216,42+i*25,mint))+label(48,72,'+',gold,26)+label(274,72,'−',cream,26)+span(94,174,132,'d');
      case 'resistor': {
        const colors=['#212226','#8b3c20','#df312d','#fa7818','#fff02a','#218045','#3370c7','#8838ac','#929393','#fff'];
        const [a,b,p]=q.bands;
        return ground+line('M12 92H310',cream,8)+rect(67,61,187,62,'#edb576',22)+rect(88,67,140,50,'#f7d095',15)+
          [...q.bands.map(d=>colors[d]),'#b5862b'].map((color,i)=>rect(95+i*32+(i===3?18:0),63,14,58,color,4)).join('')+
          arrow(103,37,216,37)+label(161,28,'I')+
          (solved?label(160,151,''+a+b+' × '+10**p+' Ω',gold,18):'');
      }
      case 'rc':
        return line('M69 79V37H253V82M253 103V151H69V101',cream,4)+line('M48 79h42M57 101h24',gold,5)+
          rect(120,25,83,24,orange,3)+line('M224 82h58M224 103h58',blue,6)+label(162,44,'R',ink)+label(208,97,'C')+
          label(34,79,'+',gold,20)+arrow(111,66,158,66);
      case 'charges':
        if(q.id==='elementary')return dot(160,94,57,blue,cream,3)+line('M132 94h56',cream,10);
        return ball(72,91,33)+label(72,101,'+',cream,31)+ball(246,91,33)+label(246,101,'+',cream,31)+
          span(72,153,174,'r')+arrow(35,92,6,92)+arrow(283,92,312,92);

      case 'kettle':
        return ground+line('M210 57q80-3 51 55-12 20-40 12',gold,12)+
          path('M81 145 109 60 192 60 226 146Q230 160 207 160H99Q75 160 81 145Z',cream)+
          path('M97 98 51 51h35l24 25Z',cream)+rect(104,48,96,13,orange,6)+
          path('M157 48q-31-29 5-22',gold)+rect(126,76,46,67,blue,19)+repeat(3,i=>line(`M152 ${92+i*16}h12`,cream))+
          line('M62 39q-15-11-6-27M76 37q10-11 3-22',mint,3);
      case 'battery':
        return ground+rect(43,49,222,97,'#173d46',15,cream,5)+rect(265,78,17,38,gold,4)+
          repeat(5,i=>rect(54+i*41,60,35,75,i<4?mint:'#347667',6))+
          path('M165 61 130 106h23l-15 28 47-47h-26Z',gold,ink,2.5)+label(256,32,'+',gold,20)+label(49,32,'−',cream,22);
      case 'lamp':
        return repeat(10,i=>group(`rotate(${i*36} 160 78)`,line('M160 5v12',gold,3)))+
          path('M139 132q1-15-13-28a47 47 0 1 1 68 0q-13 12-13 28Z','url(#physSun)',cream,2)+
          line('M151 133v-24l-10-37 19 17 19-17-10 37v24',orange,3)+rect(137,127,46,36,cream,9)+
          repeat(3,i=>line(`M136 ${138+i*9}l48 -3`,dark,3));
      case 'mountain':
        return ground+path('M22 154 102 46 151 122 216 25 307 154Z',leaf)+path('M216 25 194 154 307 154Z',dark)+
          path('M216 25 176 85 207 70 226 91 242 75 266 96Z',cream)+path('M102 46 69 90 94 80 114 97 129 87Z',cream)+
          move(137,119,person,.67)+dashed('M155 143q61-20 44-34t18-18');
      case 'panel':
        return ground+rect(152,106,14,60,cream)+rect(114,162,90,7,cream,3)+dot(245,44,32,'url(#physSun)')+
          group('translate(79 40) skewX(-22)',rect(0,0,198,104,blue,3,cream,4)+
          repeat(6,i=>repeat(3,j=>rect(3+32*i,4+32*j,30,30,'#285482',4)+line(`M${18+i*32} ${6+j*32}v25`,'#83b5ce',1))));
      case 'waterfall':
        return path('M16 48H162L214 160H16Z',leaf)+path('M74 55H169L201 160H115Z',dark)+
          path('M24 40H123Q202 40 210 150L160 152Q156 52 119 52H24Z',blue)+line('M54 41h65q71 0 77 106M30 48h85q47 0 55 87',mint,3)+
          water(138)+height(246,43,95,'h');
      case 'storm':
        return cloud(132,58)+cloud(193,68)+path('M161 62 112 121h33l-23 54 79-79h-41l22-34Z',gold,cream,2)+
          repeat(3,i=>line(`M${69+i*16} 94l-16 26M${219+i*16} 91l-16 26`,blue,3));
      case 'sonar':
        return path('M82 48h155l-28 26H102Z',orange)+rect(119,21,70,27,cream,4)+rect(135,27,36,13,blue,3)+
          water(66)+path('M25 153q62-33 104-9t88-3q38-21 72 10v20H25Z',leaf)+
          arrow(150,74,150,141)+arrow(176,137,176,77,mint);
      case 'antenna':
        return ground+line('M122 158 160 57 198 158M136 119l57 30M183 119l-55 30M147 92h26',cream,5)+
          dot(160,56,10,gold)+repeat(3,i=>line(`M${135-i*21} ${35-i*8}q-${26+i*9} ${21+i*8} 0 ${42+i*16}M${185+i*21} ${35-i*8}q${26+i*9} ${21+i*8} 0 ${42+i*16}`,i===2?mint:gold,4));
      case 'tuning':
        return line('M124 25V94a36 36 0 0 0 72 0V25M160 130v36',cream,12)+
          repeat(3,i=>line(`M${99-i*17} ${38-i*6}q-14 ${22+i*6} 0 ${44+i*12}M${221+i*17} ${38-i*6}q14 ${22+i*6} 0 ${44+i*12}`,gold,3));
      case 'fiber':
        return line('M30 148C123 148 120 44 229 44',blue,34)+line('M30 148C123 148 120 44 229 44',ink,26)+
          line('M30 151 54 136 90 135 90 110 129 103 132 69 174 70 185 42 229 49',gold,3)+
          arrow(228,49,285,49)+ellipse(30,148,8,17,mint);
      case 'prism':
        return path('M152 24 60 157H246Z','#98e3d255',cream,2)+line('M12 72 111 84l85 10',cream,5)+
          [red,orange,gold,mint,blue,'#bda1ff'].map((color,i)=>line(`M194 94L300 ${97+12*i}`,color,4)).join('');
      case 'lens':
        return path('M151 15Q97 95 151 175Q205 95 151 15Z','#67d6e577',mint,3)+
          repeat(3,i=>line(`M16 ${43+52*i}H151L243 95L301 ${95+(1-i)*33}`,gold))+dot(243,95,5,cream)+span(151,176,92,'f');
      case 'mirror':
        return rect(155,24,10,132,blue,4,cream)+move(65,62,person,1.55)+
          '<g opacity=".54">'+move(255,62,person,1.55)+'</g>'+dashed('M66 70H255')+span(65,177,190,solved?window.Physics.format(q.answer)+' m':'?');
      case 'string':
        return rect(36,56,13,74,orange,4)+rect(270,56,13,74,orange,4)+line('M49 93H270',cream)+
          line('M49 93Q160-30 270 93',gold,4)+dashed('M49 93Q160 216 270 93')+span(49,177,221,'L');
      case 'atom':
        if(q.id==='electron')return dot(160,94,46,blue,cream,3)+line('M137 94h46',cream,8)+dashed('M62 94H14M260 94h46M160 25V8M160 163v19');
        return [0,60,120].map(angle=>group(`rotate(${angle} 160 95)`,ellipse(160,95,92,32,'none',mint,2)+dot(252,95,7,cream))).join('')+
          ball(160,95,22)+dot(148,90,10,orange)+dot(166,107,12,red);
      case 'molecule':
        return line('M160 70 86 132M160 70 234 132',cream,13)+dot(160,70,45,red)+dot(86,132,30,cream)+dot(234,132,30,cream)+
          label(160,80,'O',cream,32)+label(86,140,'H',dark,23)+label(234,140,'H',dark,23);
      case 'sun':
        return repeat(24,i=>group(`rotate(${i*15} 148 95)`,line(`M148 21v-${i%2?7:16}`,gold,2.3)))+
          dot(148,95,67,'url(#physSun)')+repeat(7,i=>line(`M${102+i*8} ${89+i*7}q20 13 34 -7`,'#fff4b850',2))+
          (q.id==='sunEscape'?arrow(193,47,282,18,cream)+label(260,56,solved?q.answer+' km/s':'v ?',cream,solved?15:17):'');
      case 'orbit': case 'earth': case 'moon':
        return dot(144,98,61,blue,cream,2)+
          path('M90 69 113 49 132 39 157 42 156 57 141 65 143 75 117 86 124 96 114 105 95 89Z M119 104 146 99 161 115 141 139 138 154 128 144 129 123Z M161 61 179 53 199 79 183 87 178 110 164 94 171 82Z',mint)+
          path('M184 52A61 61 0 0 1 104 144Q202 161 184 52','#0d406a77')+
          (q.art==='orbit'?group('rotate(-17 144 98)',line('M199 66C289 76 294 140 144 140S8 76 89 66',gold)+dot(244,125,8,cream)):'')+
          (q.art==='moon'?dot(264,41,24,cream)+dot(254,37,6,'#d6ceb0')+dot(272,49,4,'#d6ceb0')+dashed('M202 73 243 52'):'');
      case 'mars': case 'jupiter':
        return q.art==='mars'?dot(159,96,72,'url(#physBall)')+ellipse(126,100,16,12,'#ad442977')+ellipse(191,127,23,12,'#ad442955')+ellipse(167,66,12,10,'#ad442955'):
          group('rotate(-15 160 95)',dot(160,95,73,'#e38b5e')+
            ['#ffe095','#ffe6bc','#b56040','#ffe6bc','#bd6138','#ffe095','#fcb376','#ffe6bc'].map((color,i)=>{
              const y=40+i*15,w=Math.sqrt(71**2-(95-y)**2);
              return line(`M${160-w} ${y}q${w} 10 ${2*w} 0`,color,9);
            }).join('')+ellipse(183,116,24,12,'#a64027',gold,3));
      default: throw Error('缺少题图 '+q.art);
    }
  }
  // Answer overlays use the same coordinates as the question.

  function guides(q){
    const {n}=q;
    const tag=(x,y,str,w=65)=>rect(x-w/2,y-14,w,23,ink,5)+label(x,y+3,str,gold,14);
    const result=window.Physics.format(q.answer)+' '+q.unit;
    switch(q.art){
      case 'tree':
        return repeat(n-1,i=>move(206,164-(i+2)*144/n,person,144/n/60))+
          repeat(n+1,i=>line(`M225 ${164-i*144/n}h8`,gold))+
          dashed('M115 20h122')+tag(260,88,n+' 人',50)+tag(49,91,result,74);
      case 'shadow':
        return repeat(n,i=>line(`M${58+i*212/n} 150v13`,cream,2.5))+tag(172,142,result);
      case 'floors':
        return repeat(n,i=>label(270,97/n+164-(i+1)*144/n,i+1,cream,12))+tag(66,92,result,67);
      case 'gauge':
        return tag(256,157-6.5*n,result,80);
      case 'aquarium':
        return dashed(`M263 ${151-n*12}h19`)+height(280,151-n*12,n*12,'')+tag(205,14,(10*n)+'%',54);
      case 'scope':
        return rect(40,29,n*24,108,'#ffe89624')+span(40,29,n*24,'')+
          tag(40+n*12,15,n*q.ms+' ms',54);
      case 'spring':
        return line(`M160 75v${n*10}`,gold,4)+tag(267,76+n*5,n+' cm',61);
      case 'strobe':
        return span(40,159,n*10,'')+tag(40+n*5,177,n+' 格',47);
      case 'bridge':
        return repeat(n,i=>move(47+(i+.5)*228/n,134-18*228/(194*n),car,228/(194*n)))+
          tag(160,28,result,71);
      case 'blocks':
        return tag(160,21,q.w+' × '+q.d+' × '+q.h,108);
      case 'ripple':
        return span(160+10*n,113,10*n,'')+tag(160+15*n,133,n*10+' cm',64);
      case 'lever':
        return span(160-q.l*28,135,q.l*28,'')+span(160,135,q.r*28,'')+
          tag(160-q.l*14-12,153,q.l+' 格',47)+tag(172+q.r*14,153,q.r+' 格',47)+tag(160+q.r*28,87,result,64);
      default: return '';
    }
  }
  window.PhysicsArt=(q,solved=false)=>{
    const overlay=solved&&q.topic==='visual'?`<g class="phy-guides">${guides(q)}</g>`:'';
    return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${defs}${image(q,solved)}${overlay}</svg>`;
  };
})();
