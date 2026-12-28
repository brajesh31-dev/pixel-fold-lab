export const size=8,cellCount=64,palette=['Ivory','Cobalt','Coral','Ink'];
export function validate(pixels){if(!Array.isArray(pixels)||pixels.length!==cellCount||!pixels.every(x=>Number.isInteger(x)&&x>=0&&x<4))throw Error('Expected exactly 64 palette indexes');return pixels}
export function orderIndices(order){if(!['row','column'].includes(order))throw Error('Unknown traversal');return Array.from({length:cellCount},(_,i)=>order==='row'?i:(i%size)*size+Math.floor(i/size))}
export function traverse(pixels,order){validate(pixels);return orderIndices(order).map(i=>pixels[i])}
export function restore(sequence,order){validate(sequence);const out=Array(cellCount);orderIndices(order).forEach((i,j)=>{out[i]=sequence[j]});return out}
export function runs(sequence){validate(sequence);const out=[];for(let i=0;i<sequence.length;i++){const last=out.at(-1),value=sequence[i];if(last&&last.value===value)last.length++;else out.push({start:i,length:1,value})}return out}
export function encode(pixels,order='row',method='packed'){const seq=traverse(pixels,order);if(method==='packed'){const out=new Uint8Array(16);for(let j=0;j<16;j++)out[j]=(seq[j*4]<<6)|(seq[j*4+1]<<4)|(seq[j*4+2]<<2)|seq[j*4+3];return out}
 if(method==='rle')return Uint8Array.from(runs(seq).map(r=>((r.length-1)<<2)|r.value));throw Error('Unknown coding method')}
export function decode(bytes,order='row',method='packed'){if(!(bytes instanceof Uint8Array))throw Error('Expected byte array');let seq=[];
 if(method==='packed'){if(bytes.length!==16)throw Error('Packed payload must be 16 bytes');for(const b of bytes)seq.push((b>>6)&3,(b>>4)&3,(b>>2)&3,b&3)}
 else if(method==='rle'){if(!bytes.length||bytes.length>64)throw Error('Invalid RLE byte count');for(const b of bytes){const count=(b>>2)+1;if(seq.length+count>64)throw Error('Run exceeds 64 cells');for(let j=0;j<count;j++)seq.push(b&3)}if(seq.length!==64)throw Error('Runs do not fill 64 cells')}
 else throw Error('Unknown coding method');
 return restore(seq,order)}
export function compare(pixels,order='row'){const sequence=traverse(pixels,order),packed=encode(pixels,order,'packed'),rle=encode(pixels,order,'rle');return {sequence,runs:runs(sequence),packed,rle}}
export function initial(pixels){validate(pixels);return{original:[...pixels],pixels:[...pixels],previous:null}}
export function paint(state,index,value){if(!Number.isInteger(index)||index<0||index>=64||!Number.isInteger(value)||value<0||value>3)throw Error('Invalid cell or palette index');if(state.pixels[index]===value)return state;const pixels=[...state.pixels];pixels[index]=value;return {...state,pixels,previous:state.pixels}}
export function undo(state){return state.previous===null?state:{...state,pixels:state.previous,previous:null}}
export function reset(state){return {...state,pixels:[...state.original],previous:null}}
