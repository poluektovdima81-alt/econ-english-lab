export const TOPICS = [
 {id:'choice',n:'01',name:'Выбор и полезность',short:'Выбор',desc:'Потребитель, предпочтения и кривые безразличия',color:'#c5ddce'},
 {id:'budget',n:'02',name:'Бюджет и оптимум',short:'Бюджет',desc:'Цены, ограничения и оптимальный набор',color:'#e8d7b7'},
 {id:'demand',n:'03',name:'Спрос и его изменения',short:'Спрос',desc:'Нормальные блага, эффекты дохода и замещения',color:'#cad8ed'},
 {id:'revealed',n:'04',name:'Выявленные предпочтения',short:'WARP / SARP',desc:'Доступность наборов и логика выбора',color:'#d8d0e9'},
 {id:'indices',n:'05',name:'Цены и благосостояние',short:'Индексы',desc:'Индексы цен, валюта и сравнение положения',color:'#edcfbd'},
 {id:'math',n:'06',name:'Математика оптимизации',short:'Математика',desc:'Производные, касание и условия максимума',color:'#c9dfe0'},
 {id:'language',n:'07',name:'Язык условий',short:'Конструкции',desc:'Must, may, subject to и другие важные связки',color:'#e2ddbd'}
];
const blocks = {
choice:`consumer|потребитель|A {{consumer}} chooses a bundle.
consume|потреблять|People {{consume}} goods and services.
consumption|потребление|Income affects {{consumption}}.
good / commodity|благо / товар|Coffee is a {{good}}.
consumption bundle|потребительский набор|A {{consumption bundle}} contains two units of x and three units of y.
quantity|количество|The {{quantity}} of coffee is positive.
unit|единица товара|The price is five dollars per {{unit}}.
whole units|целые единицы|The good must be purchased in {{whole units}}.
utility|полезность|The consumer wants to increase {{utility}}.
utility function|функция полезности|The {{utility function}} is u(x,y) = x + y.
maximize utility|максимизировать полезность|Consumers try to {{maximize utility}}.
preferences|предпочтения|Her {{preferences}} do not change over time.
prefer|предпочитать|I {{prefer}} bundle A to bundle B.
strictly prefer|строго предпочитать|They {{strictly prefer}} A to B.
weakly prefer|слабо предпочитать|They {{weakly prefer}} A to B: A is at least as good.
indifferent between|безразличен при выборе между|The consumer is {{indifferent between}} A and B.
indifference curve|кривая безразличия|Every bundle on an {{indifference curve}} gives the same utility.
indifference curve map|карта кривых безразличия|An {{indifference curve map}} represents preferences.
marginal utility|предельная полезность|The {{marginal utility}} of x is the partial derivative of u with respect to x.
marginal rate of substitution|предельная норма замещения|The {{marginal rate of substitution}} describes a consumer's trade-off between goods.
diminishing MRS|убывающая предельная норма замещения|Strictly convex preferences are associated with a {{diminishing MRS}} in the usual smooth two-good case.
monotonic preferences|монотонные предпочтения|With {{monotonic preferences}}, more of a good does not make the consumer worse off.
strictly convex preferences|строго выпуклые предпочтения|With {{strictly convex preferences}}, a mixture of distinct indifferent bundles is strictly preferred.
quasi-linear utility function|квазилинейная функция полезности|A {{quasi-linear utility function}} can have the form u(x,y) = x + ln(y).
quasiconcave utility function|квазивогнутая функция полезности|A {{quasiconcave utility function}} has convex upper contour sets.
perfect substitutes|совершенные заменители|Goods with utility u(x,y) = x + y are {{perfect substitutes}}.
perfect complements|совершенные дополнители|Goods with utility u(x,y) = min(x,y) are {{perfect complements}}.
satiation|насыщение|At {{satiation}}, more consumption need not improve utility.
bliss point|точка насыщения|The {{bliss point}} is the consumer's most preferred bundle.`,
budget:`price|цена|The {{price}} of x is two dollars.
own price|собственная цена товара|Demand can depend on the good's {{own price}}.
relative price|относительная цена|The {{relative price}} of x is px divided by py.
income|доход|The consumer's {{income}} is 20 dollars.
budget|бюджет|She has a weekly {{budget}} of 100 dollars.
budget constraint|бюджетное ограничение|The {{budget constraint}} is 2x + y ≤ 20.
budget line|бюджетная линия|The {{budget line}} is 2x + y = 20.
budget set|бюджетное множество|The {{budget set}} contains all affordable bundles.
afford|иметь возможность купить|She can {{afford}} bundle A at these prices.
affordable bundle|доступный по бюджету набор|An {{affordable bundle}} costs no more than income.
could have afforded|мог бы позволить себе купить|He chose A although he {{could have afforded}} B.
spend|тратить|They {{spend}} ten dollars on coffee.
expenditure|расходы|Total {{expenditure}} equals px × x + py × y.
total expenditures|общие расходы|Her {{total expenditures}} are 50 dollars.
without changing total expenditures|не меняя общую сумму расходов|She can improve utility {{without changing total expenditures}}.
exhaust the budget|полностью израсходовать бюджет|Under standard nonsatiation assumptions, an optimum will {{exhaust the budget}}.
spend the entire income|потратить весь доход|With strictly increasing preferences, consumers {{spend the entire income}}.
feasible bundle|допустимый набор|A {{feasible bundle}} satisfies all constraints.
feasible set|множество допустимых решений|The {{feasible set}} contains all permitted choices.
allowance|регулярная денежная выплата|Her uncle gives her a weekly {{allowance}}.
subsidy|субсидия|A {{subsidy}} reduces the price paid by the consumer.
half price|половина цены|Students can buy the tickets at {{half price}}.
price subsidy|субсидия, снижающая цену|A {{price subsidy}} changes the budget line's slope.
optimum|оптимум|The {{optimum}} is the best feasible choice.
optimal choice|оптимальный выбор|Prices affect the consumer's {{optimal choice}}.
optimal bundle|оптимальный набор|The {{optimal bundle}} maximizes utility within the budget set.
interior solution|внутреннее решение|An {{interior solution}} has positive quantities of both goods.
corner solution|угловое решение|A {{corner solution}} may have x = 0.
equilibrium|равновесие|At market {{equilibrium}}, quantity demanded equals quantity supplied.
utility-maximizing bundle|набор, максимизирующий полезность|The {{utility-maximizing bundle}} is affordable.`,
demand:`demand|спрос|Income can affect {{demand}}.
demand function|функция спроса|A {{demand function}} relates quantity to prices and income.
quantity demanded|величина спроса|The {{quantity demanded}} is four units.
income offer curve|линия «доход — потребление»|The {{income offer curve}} traces optimal bundles as income changes.
income-consumption curve|линия «доход — потребление»|An {{income-consumption curve}} keeps prices fixed.
price-consumption curve|линия «цена — потребление»|The {{price-consumption curve}} traces optimal bundles as one price changes.
Engel curve|кривая Энгеля|An {{Engel curve}} relates demand for one good to income at fixed prices.
normal good|нормальное благо|Demand for a {{normal good}} increases with income.
inferior good|низшее благо|Demand for an {{inferior good}} decreases as income rises.
Giffen good|благо Гиффена|Demand for a {{Giffen good}} rises as its own price rises, other things being equal.
substitution effect|эффект замещения|The {{substitution effect}} captures the response to a change in relative prices with compensation.
income effect|эффект дохода|The {{income effect}} captures the effect of a change in purchasing power.
total effect|общий эффект|The {{total effect}} combines income and substitution effects.
price elasticity of demand|ценовая эластичность спроса|The {{price elasticity of demand}} measures responsiveness to price.
income elasticity of demand|эластичность спроса по доходу|The {{income elasticity of demand}} is positive for a normal good.
elastic demand|эластичный спрос|With {{elastic demand}}, the absolute price elasticity exceeds one.
inelastic demand|неэластичный спрос|With {{inelastic demand}}, the absolute price elasticity is below one.
willingness to pay|готовность платить|Her {{willingness to pay}} is five dollars.
reservation price|резервная цена|The {{reservation price}} is the highest price the buyer is willing to pay.`,
revealed:`revealed preference|выявленное предпочтение|The theory of {{revealed preference}} uses observed choices.
directly revealed preferred|непосредственно выявленно предпочитаемый|A is {{directly revealed preferred}} to B if A was chosen when B was affordable.
indirectly revealed preferred|косвенно выявленно предпочитаемый|A is {{indirectly revealed preferred}} to C through a chain of choices.
weak axiom of revealed preference|слабая аксиома выявленных предпочтений|The {{weak axiom of revealed preference}} is abbreviated WARP.
strong axiom of revealed preference|сильная аксиома выявленных предпочтений|The {{strong axiom of revealed preference}} is abbreviated SARP.
generalized axiom of revealed preference|обобщённая аксиома выявленных предпочтений|The {{generalized axiom of revealed preference}} is abbreviated GARP.
satisfy an axiom|удовлетворять аксиоме|A consumer's choices can {{satisfy an axiom}}.
violate an axiom|нарушать аксиому|Inconsistent choices may {{violate an axiom}}.
consistent with WARP|согласуется со слабой аксиомой выявленных предпочтений|This behavior is {{consistent with WARP}}.
transitivity|транзитивность|{{Transitivity}} links preferences across three bundles.`,
indices:`price index|индекс цен|A {{price index}} compares prices across periods.
Laspeyres price index|индекс цен Ласпейреса|The {{Laspeyres price index}} uses the old bundle as weights.
Paasche price index|индекс цен Пааше|The {{Paasche price index}} uses the current bundle as weights.
weights|веса|Old quantities are the {{weights}} in the Laspeyres price index.
old quantities|количества из старого набора|The Laspeyres index uses {{old quantities}}.
current prices|текущие цены|We value the old bundle at {{current prices}}.
base period|базисный период|Prices are compared with the {{base period}}.
current period|текущий период|The new bundle is observed in the {{current period}}.
cost-of-living index|индекс стоимости жизни|A {{cost-of-living index}} compares the cost of attaining a fixed utility level.
hold constant|сохранять неизменным|When studying an Engel curve, {{hold constant}} all prices.
vary|изменять / изменяться|We {{vary}} income while keeping prices fixed.
relative to|относительно|The index measures current prices {{relative to}} old prices.
exchange rate|валютный курс|The {{exchange rate}} is two dollars per euro.
exchange rate fluctuations|колебания валютного курса|The contract protects her against {{exchange rate fluctuations}}.
futures contract|фьючерсный контракт|A {{futures contract}} fixes terms for a future transaction.
cash in a contract|получить выплату по контракту|She can {{cash in a contract}} when she arrives.
better off|в лучшем положении|A higher attainable utility level makes her {{better off}}.
worse off|в худшем положении|A lower utility level makes her {{worse off}}.
exactly as well off|в точно таком же положении|With unchanged utility, she is {{exactly as well off}}.
at least as well off|в положении как минимум не хуже|If the old bundle remains feasible, an optimizing consumer is {{at least as well off}}.`,
math:`optimization|оптимизация|{{Optimization}} means finding the best feasible solution.
objective function|целевая функция|Utility is the {{objective function}} in this problem.
constraint|ограничение|The budget is a {{constraint}} on choice.
constrained optimization|оптимизация при ограничениях|Consumer choice is a problem of {{constrained optimization}}.
Lagrangian|функция Лагранжа|The {{Lagrangian}} combines the objective and constraints.
Lagrange multiplier|множитель Лагранжа|A {{Lagrange multiplier}} is attached to a constraint.
first-order conditions|условия первого порядка|The {{first-order conditions}} involve first derivatives.
second-order conditions|условия второго порядка|The {{second-order conditions}} involve second derivatives.
necessary condition|необходимое условие|A {{necessary condition}} must hold at an optimum under the stated assumptions.
sufficient condition|достаточное условие|A {{sufficient condition}} guarantees the conclusion.
guarantee|гарантировать|These assumptions {{guarantee}} a maximum.
local maximum|локальный максимум|A {{local maximum}} is best among nearby feasible points.
global maximum|глобальный максимум|A {{global maximum}} is best among all feasible points.
stationary point|стационарная точка|At an unconstrained {{stationary point}}, the gradient is zero.
linear|линейный|The budget constraint is {{linear}}.
nonlinear|нелинейный|The utility function may be {{nonlinear}}.
convex|выпуклый|A {{convex}} set contains the segment between any two of its points.
concave|вогнутый|The function ln(x) is {{concave}} on x > 0.
derivative|производная|The {{derivative}} of x squared is 2x.
partial derivative|частная производная|A {{partial derivative}} changes one variable while holding the others fixed.
gradient|градиент|The {{gradient}} is the vector of first partial derivatives.
Hessian matrix|матрица Гессе|The {{Hessian matrix}} contains second partial derivatives.
tangency|касание|{{Tangency}} alone need not guarantee a utility maximum.
tangent to|касательный к|At a smooth interior optimum, an indifference curve is {{tangent to}} the budget line.
slope|наклон / угловой коэффициент|The budget line's {{slope}} is -px/py.
intercept|точка пересечения с осью|The vertical {{intercept}} is m/py.
horizontal axis|горизонтальная ось|The {{horizontal axis}} represents good x.
vertical axis|вертикальная ось|The {{vertical axis}} represents good y.
straight line|прямая линия|A linear equation describes a {{straight line}}.
horizontal line|горизонтальная прямая|A constant y gives a {{horizontal line}}.
vertical line|вертикальная прямая|A constant x gives a {{vertical line}}.
equation|уравнение|An {{equation}} uses an equality sign.
inequality|неравенство|An {{inequality}} may use the symbol ≤.
variable|переменная|Income is the changing {{variable}} here.
parameter|параметр|The coefficient a is a fixed {{parameter}}.
constant|постоянная величина|We treat price as a {{constant}}.
coefficient|коэффициент|In 2x, the {{coefficient}} is 2.
ratio|отношение|The price {{ratio}} is px/py.
numerator|числитель|In m/px, m is the {{numerator}}.
denominator|знаменатель|In m/px, px is the {{denominator}}.
natural logarithm|натуральный логарифм|The {{natural logarithm}} is written ln.
positive|положительный|A {{positive}} quantity is greater than zero.
nonnegative|неотрицательный|A {{nonnegative}} quantity can equal zero.
equal amounts|одинаковые количества|The consumer buys {{equal amounts}} of both goods.`,
language:`suppose that|предположим, что|{{Suppose that}} income is 20 dollars.
assume that|допустим, что|{{Assume that}} prices are positive.
assuming that|при условии, что|We compare the bundles {{assuming that}} preferences are unchanged.
is given by|задаётся выражением|The utility function {{is given by}} u(x,y) = x + y.
subject to|при ограничении / при условии соблюдения|Maximize utility {{subject to}} the budget constraint.
must|обязательно должен / необходимо следует|The chosen bundle {{must}} be feasible.
may / might|может / возможно|A tangency {{may}} fail to be a maximum.
can|может / способен|The consumer {{can}} afford bundle A.
cannot|не может|She {{cannot}} afford a bundle that costs more than her income.
always|всегда|A positive number is {{always}} greater than zero.
never|никогда|A strictly positive number is {{never}} zero.
necessarily|обязательно / с необходимостью|A stationary point is not {{necessarily}} a maximum.
whenever|всякий раз, когда|This rule applies {{whenever}} both prices are positive.
whether|ли|Decide {{whether}} the statement is true.
unless|если не / если только не|We cannot compute expenditure {{unless}} prices are given.
if ... then|если … то|{{If}} prices double, then the price index equals two.
only if|только если|An interior optimum can occur {{only if}} both quantities are positive.
if and only if|тогда и только тогда, когда|An integer is even {{if and only if}} it is divisible by two.
more than / less than|больше, чем / меньше, чем|Five is {{more than}} three.
at least|как минимум / не меньше|The quantity is {{at least}} two, so x ≥ 2.
at most|как максимум / не больше|The quantity is {{at most}} two, so x ≤ 2.
both goods|оба товара|The consumer buys positive quantities of {{both goods}}.
only one good|только один товар|At this corner, she buys {{only one good}}.
none of good x|ни одной единицы товара x|The consumer buys {{none of good x}}.
which of the following|какой из следующих вариантов|{{Which of the following}} statements is correct?
closest to|ближе всего к|Choose the number {{closest to}} the calculated index.
cannot tell without|нельзя определить без|We {{cannot tell without}} information about preferences.
other things being equal|при прочих равных условиях|Demand rises, {{other things being equal}}.
an increase in|увеличение|{{An increase in}} income may change demand.
a decrease in|уменьшение|{{A decrease in}} price expands the budget set.
double|удвоиться / удвоить|If all prices {{double}}, the price index is two.
triple|утроиться / утроить|If income and all prices {{triple}}, the budget set is unchanged.`};

const harder = /quasi|convex|substitution|elasticity|Giffen|Hessian|Lagrang|conditions|axiom|transitivity|indirectly|cost-of-living|stationary|multiplier|sufficient|necessary|only if|unless|whenever|necessarily/;
export const CARDS = Object.entries(blocks).flatMap(([topic,rows])=>rows.split('\n').map((row,i)=>{
 const [en,ru,marked]=row.split('|'); const hit=marked.match(/\{\{(.*?)\}\}/); const target=hit[1];
 return {id:`v-${topic}-${i+1}`,topic,en,ru,marked,example:marked.replace(/\{\{|\}\}/g,''),target,level:harder.test(en)?2:1};
}));

export const NOTES = {
 'inferior good':'Inferior здесь описывает реакцию спроса на доход, а не низкое качество товара.',
 'subject to':'В задаче оптимизации subject to вводит ограничение. Это не «предмет» и не тема занятия.',
 'must':'Must — утверждение необходимости. May и might обозначают только возможность.',
 'may / might':'Возможность не означает неизбежность: may нельзя заменять на must или always.',
 'at least as well off':'Гарантируется положение «не хуже». Строгое улучшение возможно, но не следует автоматически.',
 'quasiconcave utility function':'Выпуклым предпочтениям соответствует квазивогнутая полезность. Не путай convex и quasiconcave.',
 'marginal rate of substitution':'В этой программе MRS — положительная величина MUx/MUy. Наклон кривой безразличия равен −MRS.',
 'first-order conditions':'Условия первого порядка сами по себе не гарантируют глобальный максимум. Нужны дополнительные предпосылки.',
 'whole units':'Неделимость требует сравнения допустимых целых наборов. Нельзя всегда просто округлить непрерывное решение.',
 'only if':'A only if B: A ⇒ B. B — необходимое условие A.',
 'if and only if':'A if and only if B: A ⇔ B. Условие работает в обе стороны.',
 'positive':'Positive означает строго больше нуля; nonnegative допускает ноль.'
};

const gap = (id,topic,level,prompt,answers,translation,explanation)=>({id,mode:'gaps',topic,level,prompt,answers,translation,explanation});
const edit = (id,topic,level,prompt,answers,translation,explanation)=>({id,mode:'errors',topic,level,prompt,answers,translation,explanation});
const problem = (id,topic,level,prompt,choices,correct,explanation,translation,numeric)=>({id,mode:'problems',topic,level,prompt,choices,correct,explanation,translation,...numeric});

export const MANUAL = [
gap('g-1','budget',1,'She maximizes utility ___ her budget constraint.',['subject to'],'Она максимизирует полезность при своём бюджетном ограничении.','Subject to вводит ограничение, при котором решается задача.'),
gap('g-2','budget',1,'The bundle costs $12 and her income is $15. She can ___ it.',['afford'],'Набор стоит 12 долларов при доходе 15. Она может его купить.','Afford означает располагать достаточными средствами, а не хотеть купить.'),
gap('g-3','language',1,'The quantity is ___ zero: x > 0.',['greater than','more than'],'Количество строго больше нуля.','Greater than / more than — больше, чем. Знак > не включает равенство.'),
gap('g-4','indices',1,'Her utility has not fallen. She is ___ as well off as before.',['at least'],'Её полезность не снизилась. Её положение как минимум не хуже прежнего.','At least допускает равенство и улучшение.'),
gap('g-5','language',2,'A tangency ___ be a maximum, but this is not guaranteed.',['may','might','can'],'Точка касания может быть максимумом, но это не гарантировано.','May, might и can здесь выражают возможность. Must изменило бы смысл.'),
gap('g-6','demand',2,'Demand for an inferior good falls ___ income rises.',['when','as','if'],'Спрос на низшее благо падает, когда растёт доход.','When, as и if подходят в данном общем утверждении при прочих равных.'),
gap('g-7','math',2,'The gradient contains first ___ derivatives.',['partial'],'Градиент состоит из первых частных производных.','Partial derivative — производная по одной переменной при фиксированных остальных.'),
gap('g-8','revealed',2,'A was chosen when B was affordable. A is directly revealed preferred ___ B.',['to'],'A был выбран, когда B был доступен. A непосредственно выявленно предпочитается B.','Конструкция: preferred to, а не preferred than.'),
gap('g-9','math',3,'Satisfying the first-order conditions is not ___ sufficient for a global maximum.',['necessarily','always'],'Выполнение условий первого порядка не обязательно достаточно для глобального максимума.','Not necessarily снимает утверждение об обязательности; оно не означает «никогда».'),
gap('g-10','language',3,'A choice is affordable ___ its cost does not exceed income.',['if and only if'],'Выбор доступен тогда и только тогда, когда его стоимость не превышает доход.','В этом определении обе стороны эквивалентны: нужен оборот if and only if.'),
gap('g-11','indices',3,'The Laspeyres index values the ___ bundle at current and base-period prices.',['old','base-period','base period'],'Индекс Ласпейреса оценивает старый набор в текущих и базисных ценах.','И в числителе, и в знаменателе количества старые; меняются цены.'),
gap('g-12','demand',3,'At an interior optimum for quasi-linear utility x + 2 ln(y), extra income is spent ___ good x.',['on'],'При внутреннем оптимуме дополнительный доход тратится на x.','Spend money on a good — тратить деньги на товар. Условие внутреннего решения существенно.'),

edit('e-1','budget',1,'She can afford a bundle that costs more than her income.',['She cannot afford a bundle that costs more than her income.','She can afford a bundle that costs no more than her income.','She can afford a bundle that costs less than or equal to her income.'],'Она может купить набор, который стоит больше её дохода.','В бюджетной задаче без заимствований стоимость не должна превышать доход. Исправь can на cannot или more than на no more than.'),
edit('e-2','language',1,'A positive quantity can equal zero.',['A positive quantity cannot equal zero.','A nonnegative quantity can equal zero.','A positive quantity can be greater than zero.'],'Положительное количество может равняться нулю.','Positive: x > 0. Nonnegative: x ≥ 0. Оба предложенных способа исправления допустимы.'),
edit('e-3','choice',1,'An indifference curve contains bundles with different utility levels.',['An indifference curve contains bundles with the same utility level.','An indifference curve contains bundles with equal utility levels.','An indifference curve contains bundles with identical utility levels.'],'Кривая безразличия содержит наборы с разными уровнями полезности.','На одной кривой безразличия полезность одинакова.'),
edit('e-4','math',1,'The horizontal axis is vertical.',['The horizontal axis is horizontal.','The vertical axis is vertical.'],'Горизонтальная ось расположена вертикально.','Horizontal — горизонтальный, vertical — вертикальный.'),
edit('e-5','demand',1,'Demand for a normal good falls when income rises, other things being equal.',['Demand for a normal good rises when income rises, other things being equal.','Demand for an inferior good falls when income rises, other things being equal.','Demand for a normal good increases when income rises, other things being equal.'],'Спрос на нормальное благо падает при росте дохода, прочее неизменно.','Можно заменить falls на rises / increases либо normal на inferior.'),
edit('e-6','language',1,'She prefers bundle A than bundle B.',['She prefers bundle A to bundle B.','She prefers bundle A over bundle B.'],'Она предпочитает набор A набору B.','Стандартная конструкция — prefer A to B. Вариант prefer A over B тоже принимается.'),
edit('e-7','indices',2,'The Laspeyres price index uses current quantities as weights.',['The Laspeyres price index uses old quantities as weights.','The Laspeyres price index uses base-period quantities as weights.','The Paasche price index uses current quantities as weights.'],'Индекс Ласпейреса использует текущие количества в качестве весов.','Ласпейрес использует старый набор; Пааше — текущий.'),
edit('e-8','choice',2,'With perfect complements u(x,y) = min(x,y), extra x always increases utility when x > y.',['With perfect complements u(x,y) = min(x,y), extra x never increases utility when x > y.','With perfect complements u(x,y) = min(x,y), extra x does not increase utility when x > y.'],'Для min(x,y) дополнительный x всегда повышает полезность, когда x > y.','Когда x > y, минимум равен y. Увеличение x при фиксированном y не повышает полезность.'),
edit('e-9','math',2,'For positive prices, the slope of the budget line is px/py.',['For positive prices, the slope of the budget line is -px/py.','For positive prices, the absolute slope of the budget line is px/py.'],'При положительных ценах наклон бюджетной линии равен px/py.','При x по горизонтали и y по вертикали наклон равен −px/py. Его модуль равен px/py.'),
edit('e-10','demand',2,'An inferior good is necessarily a low-quality good.',['An inferior good is not necessarily a low-quality good.','An inferior good is a good whose demand falls as income rises.'],'Низшее благо обязательно имеет низкое качество.','Inferior описывает зависимость спроса от дохода, а не физическое качество.'),
edit('e-11','revealed',2,'A is revealed preferred to B if B was chosen while A was affordable.',['B is revealed preferred to A if B was chosen while A was affordable.','A is revealed preferred to B if A was chosen while B was affordable.'],'A выявленно предпочитается B, если выбрали B, когда A был доступен.','Направление отношения идёт от выбранного набора к доступному отвергнутому.'),
edit('e-12','budget',2,'An interior solution has zero consumption of at least one of the two goods.',['An interior solution has positive consumption of both goods.','A corner solution has zero consumption of at least one of the two goods.'],'Внутреннее решение имеет нулевое потребление хотя бы одного из двух товаров.','Interior — обе координаты положительны. Corner — решение на границе.'),
edit('e-13','math',3,'Every stationary point is a global maximum.',['Not every stationary point is a global maximum.','A stationary point is not necessarily a global maximum.','Some stationary points are not global maxima.'],'Любая стационарная точка является глобальным максимумом.','Нулевой градиент сам по себе не гарантирует максимум: возможны минимум и другие случаи.'),
edit('e-14','indices',3,'If the old bundle remains feasible after a price change, a utility maximizer must be strictly better off.',['If the old bundle remains feasible after a price change, a utility maximizer must be at least as well off.','If the old bundle remains feasible after a price change, a utility maximizer may be strictly better off.'],'Если старый набор остался допустимым, положение обязательно строго улучшится.','Гарантируется «не хуже». Строгое улучшение — лишь возможность; принимаются оба исправления.'),
edit('e-15','choice',3,'Convex preferences are represented by a convex utility function.',['Convex preferences are represented by a quasiconcave utility function.','Convex preferences can be represented by a quasiconcave utility function.'],'Выпуклые предпочтения представляются выпуклой функцией полезности.','В стандартном представлении предпочтений нужна квазивогнутость полезности, а не её выпуклость.'),
edit('e-16','demand',3,'For quasi-linear utility x + ln(y), any income increase always raises only x, even when x = 0 initially.',['For quasi-linear utility x + ln(y), an income increase raises only x at an interior optimum.','For quasi-linear utility x + ln(y), an income increase raises only x when the optimum remains interior.'],'Для квазилинейной полезности любой рост дохода всегда увеличивает только x, даже если изначально x = 0.','Для отсутствия эффекта дохода на y нужно внутреннее решение. При низком доходе может расти только y.'),
edit('e-17','language',3,'A only if B means that B implies A.',['A only if B means that A implies B.','A if B means that B implies A.'],'A only if B означает, что из B следует A.','Only if задаёт необходимое условие: A ⇒ B. Можно также убрать only и получить другую верную конструкцию.'),
edit('e-18','math',3,'The first-order conditions alone always guarantee a utility maximum.',['The first-order conditions alone do not always guarantee a utility maximum.','The first-order conditions alone do not guarantee a utility maximum.','The first-order conditions alone may not guarantee a utility maximum.'],'Одни условия первого порядка всегда гарантируют максимум полезности.','Нужны дополнительные предпосылки и проверка допустимости. Это смысловая ошибка, которую простая проверка ключевых слов может пропустить.'),

problem('p-1','budget',1,'A bundle costs $14. Income is $12. Can the consumer afford it?',['Yes','No'],1,'14 > 12: набор недоступен. Afford — иметь достаточно средств, а не предпочитать набор.','Набор стоит 14 долларов при доходе 12. Может ли потребитель купить его?'),
problem('p-2','choice',1,'Two bundles lie on the same indifference curve. The consumer is…',['indifferent between them','strictly better off with both','unable to afford either'],0,'Same indifference curve означает одинаковый уровень полезности.','Два набора лежат на одной кривой безразличия. Как потребитель относится к ним?'),
problem('p-3','language',1,'A quantity is at least 3. Which condition is correct?',['x > 3','x ≥ 3','x ≤ 3'],1,'At least включает нижнюю границу: x ≥ 3.','Количество как минимум равно трём. Какое неравенство подходит?'),
problem('p-4','indices',1,'The consumer is at least as well off. Which outcome is allowed?',['Only a strict improvement','Equal utility or higher utility','Only lower utility'],1,'At least as well off включает и равенство, и улучшение.','Положение потребителя как минимум не хуже прежнего. Какие исходы допустимы?'),
problem('p-5','demand',1,'Income rises. At fixed prices, demand for good x falls. Good x is…',['normal','inferior','necessarily low-quality'],1,'Inferior good — спрос падает с ростом дохода при прочих равных.','Доход растёт, а спрос на x при фиксированных ценах падает. Что это за благо?'),
problem('p-6','math',1,'The quantity of y stays at 2 while x increases. With x on the horizontal axis, the path is…',['a vertical line','a horizontal line','a line with slope 2'],1,'При постоянном y движение идёт горизонтально.','Количество y остаётся равным двум, а x растёт. Как выглядит траектория?'),
problem('p-7','revealed',1,'A was chosen when B was affordable. Which bundle is directly revealed preferred?',['A to B','B to A','Neither'],0,'Выбранный A выявленно предпочитается доступному B.','Выбрали A, хотя B был доступен. Каково направление выявленного предпочтения?'),
problem('p-8','budget',2,'Prices are px = 2 and py = 3. Income is 18. Bundle (3,4) is…',['affordable and exhausts the budget','unaffordable','affordable with money left'],0,'2 × 3 + 3 × 4 = 18. Affordable — доступен, exhausts — полностью расходует бюджет.','Цены 2 и 3, доход 18. Доступен ли набор (3,4)?'),
problem('p-9','choice',2,'Utility is min(x, 2y). Income is 18 and both prices are 1. How many units of x are demanded?',null,null,'В оптимуме x = 2y. Бюджет x + y = 18 даёт y = 6 и x = 12.','Полезность min(x,2y), доход 18, обе цены равны 1. Найди спрос на x.',{answer:12,tolerance:0,unit:'единиц x'}),
problem('p-10','math',2,'The budget is 3x + 2y = 24. What is its slope when x is on the horizontal axis?',null,null,'y = 12 − 1.5x. Наклон равен −px/py = −3/2.','Бюджет 3x + 2y = 24. Найди наклон при x по горизонтали.',{answer:-1.5,tolerance:0.00001,unit:'наклон'}),
problem('p-11','indices',2,'Old prices are (2,1), current prices are (3,2), and the old bundle is (2,4). Calculate the Laspeyres price index.',null,null,'Стоимость старого набора: сейчас 3×2 + 2×4 = 14; раньше 2×2 + 1×4 = 8. Индекс 14/8 = 1.75.','Старые цены (2,1), новые (3,2), старый набор (2,4). Рассчитай индекс Ласпейреса.',{answer:1.75,tolerance:0.005,unit:'индекс, не проценты'}),
problem('p-12','demand',2,'At an interior optimum, utility is x + 3 ln(y). Both prices equal 1. Income rises from 10 to 12. What happens?',['Only x rises','Only y rises','Both rise'],0,'FOC: 3/y = 1, значит y = 3. При доходах 10 и 12 решение внутреннее; x растёт с 7 до 9.','При полезности x+3ln(y), ценах 1 и 1 доход растёт с 10 до 12. Что изменится?'),
problem('p-13','revealed',2,'At prices (2,1), A=(2,2) is chosen with income 6. B=(1,3) costs 5. What does this reveal?',['A is revealed preferred to B','B is revealed preferred to A','WARP is necessarily violated'],0,'B доступен, но выбран A. Одного этого наблюдения недостаточно для нарушения WARP.','При ценах (2,1) и доходе 6 выбран A=(2,2), хотя B=(1,3) стоит 5. Какой вывод следует?'),
problem('p-14','language',2,'“A only if B.” Which implication is correct?',['A ⇒ B','B ⇒ A','A ⇔ B'],0,'Only if вводит необходимое условие. Из A следует B.','Какую импликацию означает A only if B?'),
problem('p-15','budget',3,'Jam costs 4 and juice costs 2. Marginal utilities are 12 and 2, respectively. At positive consumption of both, which small change can raise utility at unchanged expenditure?',['More jam, less juice','Less jam, more juice','No change can help'],0,'MU/p: для джема 12/4 = 3, для сока 2/2 = 1. Небольшой перенос расходов в пользу джема повышает полезность.','Цены джема и сока 4 и 2, предельные полезности 12 и 2. Как перераспределить расходы?'),
problem('p-16','revealed',3,'A=(1,4) is chosen at prices (2,1). B=(3,1) is chosen at prices (1,2). Income equals expenditure in each observation. Is WARP violated?',['Yes','No','Cannot tell without utility'],1,'В первом наблюдении A стоит 6, B — 7. Во втором B стоит 5, A — 9. Ни один отвергнутый набор не был доступен: нарушения нет.','Наборы A=(1,4) и B=(3,1) выбраны при ценах (2,1) и (1,2). Доход равен расходам. Нарушается ли WARP?'),
problem('p-17','math',3,'A feasible point satisfies the first-order conditions. No curvature assumptions are stated. What can you conclude?',['It must be the global maximum','It may be a maximum; more information is needed','It can never be a maximum'],1,'FOC без дополнительных условий не дают гарантии максимума. May выражает возможность, must — необходимость.','Допустимая точка удовлетворяет FOC, но предпосылки о форме функции отсутствуют. Какой вывод допустим?'),
problem('p-18','indices',3,'A contract guarantees enough euros to buy the originally planned bundle. After an exchange-rate change, that bundle remains feasible. What is guaranteed for an optimizing consumer with unchanged preferences?',['Strictly higher utility','At least the old utility level','Strictly lower utility'],1,'Прежний набор доступен, значит можно сохранить прежнюю полезность. Возможность перераспределить расходы не гарантирует строгое улучшение.','Контракт обеспечивает евро на прежний набор. Он остаётся доступен после изменения курса. Что гарантируется?'),
problem('p-19','demand',3,'Utility is x + 2 ln(y), prices are px=1 and py=2, and income rises from 1 to 1.5. What happens?',['Only x rises','Only y rises','Both rise'],1,'Внутренний оптимум требует y=1 и расходов 2. Доход ниже 2, поэтому x=0, y=m/2. Растёт только y. Это исключение к шаблонному правилу о квазилинейности.','Полезность x+2ln(y), цены 1 и 2, доход растёт с 1 до 1.5. Что меняется?'),
problem('p-20','choice',3,'Utility is ln(x)+ln(y), income is 10, px=1 and py=6. Good y is indivisible and x>0. Which y maximizes utility?',['0','1','2'],1,'y должен быть положительным из-за ln(y), а 2 единицы стоят 12 > 10. Единственный допустимый целый y — 1; x=4. Непрерывный спрос 10/12 нельзя использовать как запрет покупки.','При ln(x)+ln(y), доходе 10 и ценах 1 и 6 товар y неделим. Каков оптимальный y?'),
problem('p-21','language',3,'“The consumer may buy more x.” Which paraphrase preserves the claim?',['Buying more x is possible','Buying more x is necessary','The consumer always buys more x'],0,'May — возможно. Два других варианта добавляют необходимость, которой в исходной фразе нет.','Как перефразировать The consumer may buy more x без изменения смысла?')
];

export const CLOZES = CARDS.map(c=>({id:`g-${c.id}`,mode:'gaps',topic:c.topic,level:c.level,prompt:c.marked.replace(/\{\{.*?\}\}/,'___'),answers:[c.target,...(c.en==='may / might'?['might','can']:[])],translation:c.ru,explanation:NOTES[c.en]||`${c.target} — ${c.ru}.`,cardId:c.id}));
export const TASKS = [...CARDS.map(c=>({...c,mode:'cards'})),...MANUAL,...CLOZES];

export const CHECKER_GUIDE = [
 {title:'Формат ответа ≠ смысл ответа',tag:'Формат',text:'Здесь регистр, крайние пробелы, повторные пробелы и конечная пунктуация не влияют на результат. В числах подходят точка, запятая и обычная дробь: −1,5 и −3/2. В чужом LMS эти правила могут отличаться.',example:'Subject to. → subject to'},
 {title:'Отрицание нельзя потерять',tag:'Логика',text:'Проверка по ключевым словам может не заметить not, cannot или never. В этом тренажёре отрицания сохраняются при сравнении: “can afford” и “cannot afford” дают разный смысл.',example:'may ≠ must · at least ≠ exactly'},
 {title:'У верной фразы бывает несколько форм',tag:'Варианты',text:'В заданиях заранее заданы допустимые ответы. Например, may и might могут подходить одинаково. Но это не языковая модель: правильный свободный перефраз может отсутствовать в списке. После проверки можно посмотреть образец и отметить такой ответ как самопроверку.',example:'prefer A to B / prefer A over B'},
 {title:'Число, процент и индекс — разные ответы',tag:'Числа',text:'Если спрашивается индекс 1.75, число 175 не подходит. Для округления используется допуск, показанный рядом с полем. Знаки < и ≤, ноль и положительное число тоже не взаимозаменяемы.',example:'1.75 = 7/4 · 1.75 ≠ 175'},
 {title:'Шаблон может скрыть недостающее условие',tag:'Экономика',text:'Квазилинейность даёт отсутствие эффекта дохода на нелинейный товар при внутреннем решении. FOC не гарантируют глобальный максимум без дополнительных предпосылок. Для неделимого товара нужно сравнивать целые наборы.',example:'interior solution · additional assumptions'},
 {title:'Самопроверка видна в прогрессе',tag:'Честный учёт',text:'Кнопка «Мой вариант тоже верный» фиксирует отдельную самопроверку. Она не увеличивает точность автоматических проверок и назначает раннее повторение. Сначала сравни свой смысл с образцом и объяснением.',example:'Самопроверка → повторение завтра'}
];
