import {osc} from './osc.js';
// steps — one clear job in THE CLOCKWORK CUSTOMS.
export const stepTone=(ctx,t,loud)=>osc(ctx,loud?180:120,t,.08);
