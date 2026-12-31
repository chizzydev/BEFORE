// Small, deterministic reconstructions of four published examples. No live accounts.
const Before = {
  stock(extra) {
    const base = 107, paired = 125, waiting = 18, limit = 181;
    const possible = paired + waiting + 6 + Number(extra);
    const price = 135 + (possible >= 150 ? 46 : 52);
    const orders = base + paired + (price <= limit ? waiting : 0);
    return {possible, price, orders, total:orders >= 250 ? orders*135 + possible*(price-135) : null};
  },
  bell(step) {
    const covered = step===2;
    return {decision:['Pending','Approved','Approved'][step],period:covered?'Filled':'Open',count:2+Number(covered)};
  },
  patient(start) {
    // Relative times are illustrative. The incoming test result, if any, arrives last.
    const phase = start<40 ? 0 : start<60 ? 1 : 2;
    return {phase, owner:['Maya','None','Jordan'][phase], result:['Maya','Refused','Jordan'][phase]};
  },
  workout(skip,short) {
    const rounds=Array.from({length:20},(_,i)=>i===9&&skip?[0,0,0]:[2,1,i===19&&short?1:3]);
    const sets=rounds.flat().filter(n=>n>0).length;
    const reps=rounds.flat().reduce((a,n)=>a+n,0);
    return {rounds,sets,reps,kg:reps*32};
  }
};
if(typeof module!=='undefined') module.exports=Before;
