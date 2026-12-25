const fs=require('node:fs'),vm=require('node:vm');
let box={};vm.runInNewContext(fs.readFileSync('work/validation/model.js','utf8')+';this.states={fromLog, free, applyEvent,options}',box);
const {fromLog,free,applyEvent,options}=box.states;
let log=['hold-catalog','send-catalog','decline-catalog','hold-catalog','send-catalog'];
const v=fromLog(2,log);
console.log('First offer definitively declined. Second offer awaiting reply.',v);
console.log('An old acceptance is replayed.',applyEvent(2,v,'accept-catalog'));
console.log('Unknown payment outcome followed by duplicate submission',fromLog(4,['verify','fund','receipt','window','submit','submit']));
console.log('Process owner tries to learn from self-review.',fromLog(3,['replay','unsafe','publish','adopt']));
