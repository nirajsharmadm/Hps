export type Notice={id:string;en:string;hi:string;date:string};
export type Lead={id:string;parent:string;grade:string;status:'New'|'Contacted'};
export type Content={notices:Notice[];leads:Lead[];admissions:boolean;headline:string;headlineHi:string};
export const key='hps-demo-v1';
export const base=process.env.NEXT_PUBLIC_BASE_PATH || '';
export const defaults:Content={notices:[{id:'1',en:'Sample: Admission enquiry window',hi:'नमूना: प्रवेश पूछताछ की अवधि',date:'2027-01-15'},{id:'2',en:'Sample: Parent orientation programme',hi:'नमूना: अभिभावक परिचय कार्यक्रम',date:'2027-02-10'}],leads:[{id:'L1',parent:'Demo Parent A',grade:'Class 1',status:'New'},{id:'L2',parent:'Demo Parent B',grade:'Class 5',status:'Contacted'}],admissions:true,headline:'Where young minds meet endless possibilities.',headlineHi:'जहाँ नन्हे मन असीम संभावनाओं से मिलते हैं।'};
export function read():Content{try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):defaults}catch{return defaults}}
export function save(c:Content){localStorage.setItem(key,JSON.stringify(c));window.dispatchEvent(new Event('hps-update'))}
