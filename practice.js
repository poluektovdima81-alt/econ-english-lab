import {CARDS,TASKS as LEGACY,NOTES} from './data.js';

const hash=s=>[...s].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,7);
const norm=s=>s.toLowerCase().replace(/ё/g,'е').trim();
function alternatives(card,reverse){
 const pool=CARDS.filter(c=>c.id!==card.id&&norm(c.ru)!==norm(card.ru)&&norm(c.en)!==norm(card.en));
 pool.sort((a,b)=>(a.topic===card.topic?-1:0)-(b.topic===card.topic?-1:0)||hash(card.id+a.id)-hash(card.id+b.id));
 const seen=new Set([norm(reverse?card.en:card.ru)]),out=[];
 for(const c of pool){const label=reverse?c.en:c.ru;if(seen.has(norm(label)))continue;seen.add(norm(label));out.push(label);if(out.length===3)break;}
 return out;
}
export const QUIZZES=CARDS.flatMap(c=>[false,true].map(reverse=>{
 const answer=reverse?c.en:c.ru,choices=alternatives(c,reverse),pos=hash(c.id+(reverse?'r':'f'))%4;choices.splice(pos,0,answer);
 return {id:`${reverse?'qr':'q'}-${c.id}`,mode:'quiz',topic:c.topic,level:reverse?2:1,prompt:reverse?c.ru:c.en,choices,correct:pos,cardId:c.id,translation:reverse?'Выбери английский перевод.':'Выбери русский перевод.',explanation:NOTES[c.en]||`${c.en} — ${c.ru}.`,example:c.example,reverse};
}));
const nuanced=[
 ['must','language','What does “must” express?',['A necessary conclusion','A possibility','An exception'],0,'Must означает необходимость. May выражает возможность.'],
 ['least','language','“At least as well off” allows…',['only higher utility','equal or higher utility','only equal utility'],1,'At least as well off допускает равенство и улучшение.'],
 ['if','language','“A only if B” means…',['A ⇒ B','B ⇒ A','A ⇔ B'],0,'Only if вводит необходимое условие: A ⇒ B.'],
 ['inferior','demand','The term “inferior good” describes…',['poor quality','a negative income effect on demand','a good with zero utility'],1,'Inferior описывает падение спроса при росте дохода при прочих равных.'],
 ['conditions','math','“Necessary but not sufficient” means…',['Enough to guarantee the result','Required, but not enough to guarantee the result','Neither required nor enough'],1,'Необходимое условие обязательно, но само по себе не гарантирует результат.'],
 ['afford','budget','She “could have afforded” B, but chose A. B was…',['outside the budget set','inside the budget set','necessarily preferred to A'],1,'Could have afforded: B был доступен по бюджету. Это не утверждение о желании купить B.'],
 ['prefer','revealed','A is directly revealed preferred to B when…',['B was chosen while A was affordable','A was chosen while B was affordable','A costs more than B at all prices'],1,'Непосредственное выявленное предпочтение идёт от выбранного набора к доступному отвергнутому.'],
 ['holding','indices','“Holding quantities constant” means…',['changing quantities','keeping quantities unchanged','setting quantities to zero'],1,'Hold constant — сохранять неизменным.']
].map(([id,topic,prompt,choices,correct,explanation])=>({id:`q-nuance-${id}`,mode:'quiz',topic,level:3,prompt,choices,correct,explanation,translation:'Выбери точный смысл выражения.'}));

export const MATCHES=[];
for(const topic of [...new Set(CARDS.map(c=>c.topic))]){
 const seen=new Set(),list=CARDS.filter(c=>{if(c.topic!==topic||seen.has(norm(c.ru)))return false;seen.add(norm(c.ru));return true;});
 const groups=[];for(let i=0;i<list.length;i+=4)groups.push(list.slice(i,i+4));
 if(groups.at(-1)?.length===1&&groups.length>1)groups.at(-1).unshift(groups.at(-2).pop());
 for(const group of groups){if(group.length<2)continue;MATCHES.push({id:`m-${group.map(c=>c.id.replace('v-','')).join('_')}`,mode:'match',topic,level:group.some(c=>c.level===2)?2:1,pairs:group.map(c=>({id:c.id,en:c.en,ru:c.ru})),prompt:'Соедини слова и переводы',explanation:'Выбери слово и его перевод. Правильные пары подсвечиваются зелёным.'});}
}
export const TASKS=[...LEGACY,...QUIZZES,...nuanced,...MATCHES];

export function matchSelection(board,side,id){
 const b=structuredClone(board);
 if(!['left','right'].includes(side)||b.done.includes(id))return {...b,outcome:'ignored'};
 b[side]=b[side]===id?null:id;b.wrong=null;
 if(!b.left||!b.right)return {...b,outcome:'selected'};
 if(b.left===b.right){b.done.push(b.left);b.left=null;b.right=null;return {...b,outcome:'correct'};}
 b.mistakes++;b.wrong=[b.left,b.right];b.left=null;b.right=null;return {...b,outcome:'wrong'};
}
