import hiteshPrompt from "../prompts/hiteshPrompt.js";
import piyushPrompt from "../prompts/piyushPrompt.js";

import {
hiteshFewShots,
piyushFewShots
}
from "./fewShots.js";

const MAX_HISTORY = 10;

export const buildMessages = (

persona,

history,

question

)=>{

const systemPrompt =
persona==="hitesh"

? hiteshPrompt

: piyushPrompt;

const fewShots =
persona==="hitesh"

? hiteshFewShots

: piyushFewShots;

const recentHistory =
history.slice(-MAX_HISTORY);

return [

{
role:"system",

content:systemPrompt
},

...fewShots,

...recentHistory,

{
role:"user",

content:question
}

];
};