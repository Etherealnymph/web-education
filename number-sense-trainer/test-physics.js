const test=require('node:test');
const assert=require('node:assert/strict');
const F=require('./physics');
const P=require('./puzzles');
const get=(id,v=0)=>F.get(F.ref(id,v));
const near=(a,b)=>assert.ok(Math.abs(a/b-1)<1e-10, a+' ≠ '+b);
const variants=F.catalog.flatMap(q=>q.variants);

test('every scene round-trips through a compact save, with positive targets, reachable scales and consistent units',()=>{
  assert.equal(F.catalog.length,100);
  assert.equal(variants.length,308);
  assert.equal(new Set(F.catalog.map(q=>q.id)).size,F.catalog.length);
  for(const {id,variants} of F.catalog)assert.equal(new Set(variants.map(q=>F.format(q.answer))).size,variants.length,id);
  for(const q of variants){
    assert.equal(F.get(JSON.parse(JSON.stringify(F.ref(q.id,q.v)))),q);
    assert.ok(q.title && q.topic && q.art && q.unit && q.why && q.hint && q.body);
    assert.ok(!q.source || F.sources[q.source]?.[1].startsWith('https://'));
    assert.ok(Number.isFinite(q.answer)&&q.answer>0);
    if(q.range)assert.ok(q.range[0]<q.answer&&q.answer<q.range[1]);
    if(q.topic==='visual')assert.ok(q.alt);
    if(q.lab)assert.ok(q.lab.label&&Number.isFinite(q.lab.exponent));
    for(const unit of F.choices(q.unit)){
      const [min,max]=F.scale(q,unit);
      const n=F.convert(q.answer,q.unit,unit);
      assert.ok(n>=10**min && n<=10**max,q.id+' '+n+' '+unit);
      const parsed=F.parse(n+' '+unit,q.unit,q.unit);
      near(parsed.value,q.answer);
      assert.equal(parsed.unit,unit);
      assert.equal(F.grade(q,parsed.value).points,100);
      const pasted=F.parse(F.format(n)+' '+unit,q.unit,q.unit);
      assert.equal(F.grade(q,pasted.value).points,100,q.id+' '+unit);
    }
  }
  for(const invalid of [null,{},F.ref('missing'),F.ref('__proto__'),F.ref('tree',-1),F.ref('tree',.5),F.ref('tree',9),F.ref('tree','0')])
    assert.equal(F.get(invalid),null);
});

test('benchmarks include both magnetic quantities and keep field strength distinct from voltage',()=>{
  assert.deepEqual(get('egg').range,[53,63]);
  near(get('tree').answer,10.2);
  near(get('coil').answer,4*Math.PI/10/Math.sqrt(5));
  near(get('fieldH').answer,1000/Math.sqrt(5));
  near(get('oxide').answer,5e8);
  near(get('sunEscape').answer,617.6);
  near(get('scope').answer,250);
  near(get('loop').answer,Math.PI*.4);
  near(get('battery').answer,19);
  near(get('thunder').answer,2.058);
  near(get('rc').answer,100);
  near(get('rain').answer,800);
  near(get('iceberg').answer,8.3);
  near(get('moon').answer,768800000/299792458);
  near(get('brake').answer,40);
  assert.deepEqual(get('heatR',2).bands,[2,4,0]);
  for(const q of variants.filter(q=>q.art==='resistor')){
    const [a,b,n]=q.bands;
    const ohms=(10*a+b)*10**n;
    near(ohms,q.id==='heatR'?q.lab.amount**2/q.answer:q.lab.amount*1000);
  }
});

test('SI prefixes, pasted units, Unicode powers and scientific notation; invalid values never score',()=>{
  for(const s of ['60','６０ 克','.06kg','0.06 千克','6e-2 kg','6 × 10⁻² kg','6*10^-2kg','6E+1g','+６０．０g'])
    near(F.parse(s,'g','g').value,60);
  for(const s of ['5×10^8 V/m','5e8','500MV/m','0.5 V/nm','5 MV/cm','500000 kV/m',
    '500 V/um','500V/µm','500 V/μm','500 kV/mm','5e8N/C','0.5 GV/m','5000 kV/cm'])
    near(F.parse(s,'V/m','V/m').value,5e8);
  near(F.parse('26 meV','eV','eV').value,.026);
  for(const s of ['1µT','1μT','1uT','10^-6 T','10⁻⁶T','.01 G','1000 nT','1e-3mT'])
    near(F.parse(s,'mT','mT').value,.001);
  near(F.parse('60','km/h','m/s').value,60/3.6);
  near(F.parse('1 g/cm³','g/cm³','kg/m³').value,1000);
  near(F.parse('1 mΩ','Ω','Ω').value,.001);
  near(F.parse('1 MΩ','Ω','Ω').value,1e6);
  near(F.parse('1.35 kW/m2','W/m²','W/m²').value,1350);
  near(F.parse('9.8m/s^2','m/s²','m/s²').value,9.8);
  near(F.parse('2m3','L','L').value,2000);
  near(F.parse('0.5kOhm','Ω','Ω').value,500);
  near(F.parse('500ml','L','L').value,.5);
  near(F.parse('1eV','J','J').value,1.602176634e-19);
  for(const s of ['-2','0','-0','',' ','1 2','1/0','1e','1e-','1e800','1e-900','Infinity','1A','50 g kg','1.0.0','1.2.3g','0x20','1constructor','1__proto__','<img>'])
    assert.ok(F.parse(s,'g','g').error,'unexpected acceptance '+s);
  for(const x of [0,-1,NaN,Infinity])assert.throws(()=>F.grade(get('fall'),x));
  assert.throws(()=>F.convert(5,'s','kg'));
});

test('scores are symmetric, monotone and independent of unit and time',()=>{
  for(const q of variants){
    const [lo,hi]=q.range||[q.answer,q.answer];
    assert.equal(F.grade(q,q.answer).points,100);
    let previous=101;
    for(const [ratio,points] of [[1,100],[1.1,97],[2,81],[2.01,81],[10,50],[100,25],[1000,13],[1e9,0]]){
      const high=F.grade(q,hi*ratio),low=F.grade(q,lo/ratio);
      assert.equal(high.points,low.points);
      assert.equal(high.points,points);
      assert.equal(high.ok,ratio<=2);
      assert.equal(low.ok,ratio<=2);
      assert.ok(high.points<=previous);
      previous=high.points;
    }
  }
});

test('eight distinct questions, deterministic daily packs, rotation and full coverage',()=>{
  const first=F.deck('intro');
  assert.deepEqual(first.map(q=>q.id),['egg','tree','fall','thunder','coil','battery','oxide','sunEscape']);
  assert.deepEqual(F.deck('intro',{egg:{plays:30}}),first);
  assert.deepEqual(F.deck('today',{},'2026-09-30'),F.deck('today',{egg:{plays:200}},'2026-09-30'));
  assert.notDeepEqual(F.deck('today',{},'2026-09-30'),F.deck('today',{},'2026-10-01'));
  for(const route of Object.keys(F.routes)){
    const book={}, rng=P.seeded('physics test '+route);
    for(let i=0;i<20;i++){
      const list=F.deck(route,book,'2026-09-30',rng);
      assert.equal(list.length,8);
      assert.equal(new Set(list.map(q=>q.id)).size,8);
      if(route==='today'||route==='mix')assert.equal(new Set(list.map(q=>F.get(q).topic)).size,8);
      for(const r of list){
        const q=F.get(r);
        if(Object.hasOwn(F.topics,route)){
          assert.equal(q.topic,route);
          if(get(q.id,1))assert.notEqual(q.v,book[q.id]?.last);
        }
        book[r.id]={plays:(book[r.id]?.plays||0)+1,last:r.v};
      }
    }
    if(Object.hasOwn(F.topics,route))
      assert.equal(Object.keys(book).length,F.catalog.filter(q=>q.topic===route).length);
  }
});

test('lab readings keep units, discrete counts and physical limits for each variation',()=>{
  const labs=variants.filter(q=>q.lab);
  assert.equal(labs.length,271);
  assert.equal(new Set(labs.map(q=>q.id)).size,82);
  for(const q of labs){
    assert.ok(q.lab.amount>0&&Number.isFinite(q.lab.amount));
    assert.equal(typeof q.lab.unit,'string');
    const readings=F.experiment(q);
    assert.equal(readings.length,4);
    assert.equal(new Set(readings.map(r=>r.input)).size,4);
    for(const row of readings){
      near(row.input/q.lab.amount,row.factor);
      near(row.output/q.answer,row.factor**q.lab.exponent);
      if(['张','枚','层','匝'].includes(q.lab.unit))assert.ok(Number.isInteger(row.input));
      if(q.id==='earthEscape')assert.ok(row.input>=1);
    }
    const base=readings.find(r=>r.factor===1);
    near(base.input,q.lab.amount);
    near(base.output,q.answer);
  }
  const doubled=id=>F.experiment(get(id)).find(r=>r.factor===2);
  near(doubled('oxide').input,40);
  near(doubled('oxide').output,2.5e8);
  near(doubled('solarFlux').output,340.25);
  near(doubled('coil').input,2);
  near(doubled('gold').ratio,8);
  near(doubled('sunEscape').ratio,Math.SQRT2);
});

test('follow-up choices are unique and include the correct scaled value',()=>{
  for(const q of variants.filter(q=>q.lab)){
    const rng=P.seeded(q.id);
    for(let i=0;i<5;i++){
      const p=F.prediction(q,rng);
      near(p.answer,Math.pow(p.change,q.lab.exponent));
      near(F.experiment(q).find(r=>r.factor===p.change).ratio,p.answer);
      assert.ok(p.choices.includes(p.answer));
      assert.equal(new Set(p.choices.map(x=>F.format(x*q.answer))).size,3);
    }
  }
});
