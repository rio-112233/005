// The loom's book: every word the game accepts, 3 to 7 letters, plain common English.
// One string, split at load; the prefix set below lets the word finder prune its search.
const WORD_TEXT = `
able about above accept access ace acid across act action active activity actually add address admit
adopt adult advice affect afraid after afternoon again against age agency agent ago agree ahead aid
aim air airport alarm album alcohol ale alert alike alive all alley allow almost alone along aloud
alpha already also alter although always amateur amazing amber among amount ample analysis anchor
ancient and anger angle angry animal announce annual another answer ant antique anxiety any apart
ape apology appear apple application apply appoint april apron apt arc arch are area arena argue
arise arm armed armor army around arrange arrest arrive arrow art article artist ash ashamed aside
ask asleep aspect assault assert assess asset assign assist assume assure ate athlete atlas
atmosphere attach attack attempt attend attention attitude attract auction audience august author
autumn average avoid awake award aware away awe awful awkward axe axis baby bachelor back background
bacon badge bag bake balance ball ban banana band bank bar bare bark barn base basic basis basket
bat bath battle bay beach beam bean bear beard beast beat beauty because become bed bee beef before
beg begin behave behind being belief bell belong below belt bench bend benefit berry beside best bet
better between beyond bicycle bid big bill bin bird birth bit bite bitter black blade blame blank
blast blaze blend bless blind block blood blow blue board boat body boil bold bolt bomb bond bone
bonus book boost boot border born borrow boss both bother bottle bottom bound bow bowl box boy brain
branch brave bread break breath breeze brick bridge brief bright bring broad broken bronze broom
brother brown brush bubble bucket bud budget bug build bulb bulk bullet bun bunch burden burn burst
bury bus bush business busy but butter button buy buyer buzz bye cab cable cage cake calculate call
calm camera camp can canal cancel cancer candle canvas cap capable capital captain capture car
carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause cease
ceiling celebrate cell cent center century certain chain chair chalk chance change chaos chapter
charge charity chart chase cheap check cheese chef cherry chest chicken chief child chip choice
choose chop church circle citizen city civil claim class clean clear clerk clever click client cliff
climb clock close cloth cloud club coach coal coast coat code coffee coin cold collapse collar
collect college color column comb combo come comfort comic command comment common company compare
compete complete complex compose computer concept concern concert conclude condition conduct confess
confidence confirm conflict congress connect consent consider consist constant consult contact
contain content contest context control cook cool copper copy core corn corner correct cost cotton
couch could count country county couple courage course court cousin cover cow coy crack craft crash
crazy cream create credit creek crew crime crisis crisp critic crop cross crowd crown crucial cruel
cruise crush cry culture cup cure curious current curtain curve custom cut cycle dad daily dairy
daisy dam damage dance danger dare dark data date daughter dawn day dead deal dear death debate debt
decade decide decision deck declare decline deep deer defeat defend define degree delay deliver
demand democracy den dense deny depart depend deposit depth deputy derive describe desert design
desk despite detail detect develop device devote dew diagram dial diamond diary did die diet differ
difficult dig digital dim din dinner dip direct dirt dirty disagree disappear disaster discount
discover discuss disease dish dismiss display distance distinct district divide divorce dizzy do
doctor document dog doll dolphin domain donate door dose dot double doubt down dozen draft drag
drain drama draw dream dress drift drink drive drop drum dry duck due dug dull dump during dust duty
each eager eagle ear early earn earth easily east easy eat echo edge edit educate eel effect effort
egg eight either elbow elder elect elegant element elephant elite elm else embark ember emerge emit
emotion employ empty enable end enemy energy engage engine enjoy enough ensure enter entire entry
envelope equal equip era error escape essay essential estate estimate ethics eve even evening event
every evidence evil exact exam example exceed except exchange excite excuse exercise exhaust exhibit
exist exit expand expect expense expert explain explode export expose express extend extra eye
fabric face fact factor fail fair faith fall false familiar family famous fan fancy far farm fashion
fast fat fate father fault favor fear feather feature february fee feed feel fellow fence fever few
field fierce fifteen fifth fifty fig fight figure file fill film fin final finance find fine finger
finish fir fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flight
float flood floor flour flow flower fluent fly focus fog fold folk follow food fool foot for force
forest forget fork form formal former forth fortune forward found four fox frame free freeze
frequent fresh friend frog from front frost fruit fuel full fun fund funny fur future gain game gap
garden gas gate gather gave gear gem gender gene general gentle genuine gesture get ghost giant gift
gig gin giraffe girl give glad glance glass glide global glory glove glow goal goat god gold golden
golf good govern grab grace grade grain grand grant grape graph grasp grass grave gray great green
greet grief grin grip grocery ground group grow growth guard guess guest guide guilt guitar gum gun
gut guy gym habit hair half hall ham hand handle hang happen happy hard harm harvest has hat hate
have hawk hay head heal health hear heart heat heaven heavy height hello help hen her here hero hers
herself hey hid hidden high hill him hint hip hire his history hit hobby hog hold hole holiday
hollow home honest honor hook hop hope horizon horn horse hospital host hot hotel hour house how
however hub hue hug huge hum human humor hunt hurry hurt husband hut ice icon idea ideal identify
idle ignore ill image imagine impact import improve inch income indeed index indoor industry infant
inform injury ink inn inner input inquiry insect inside insist inspect inspire install instance
instead instrument insult intact intake integer intend intense interest internal into invent invest
invite involve ion iron island issue item itself jacket jam jar jaw jay jazz jeans jet jewel job jog
join joint joke journal journey joy judge jug juice jump jungle junior jury just keen keep key kick
kid kill kin kind king kiss kit kitchen kiwi knee knew knife knit knock knot know lab label labor
lack lad ladder lady lag lake lam lamp land lane language lap large largely last late laugh launch
law lawn lay layer lazy lead leaf league leak lean leap learn least leather leave lecture left leg
legal lemon lend length lens less lesson let letter level liar liberty library license lid lie life
lift light lightning like likely limb limit line link lion lip liquid list listen lit little live
load loan local locate lock log lone long look loom loop loose lord lose loss lot loud love low
lower luck lunch lung machine mad magazine magic mail main major make male mall man manage mango
manner manual many map march margin marine mark market marriage married marry mask mass master mat
match mate math matter may maybe mayor meal mean measure meat media meet melon member memory men
mental mention menu mercy mere merit mess met metal meter method middle might mild mile milk mill
mind mine minor minute mirror miss mission mistake mix mob mode model modern modest mom moment money
monitor monkey month moon moral more morning most mother motion motor mount mountain mouse mouth
move movie much mud mug multiple mum muscle museum music must mutual my myself nail name nap narrow
nation native natural nature near neat neck need needle negative neglect neighbor neither nerve nest
net network neutral never new news next nice night nil nine no noble nod noise none noon nor normal
north nose not note nothing notice notion novel now nuclear number nurse nut oak oar oat object
oblige obtain obvious occasion occupy occur ocean odd off offer officer often oil old olympic on
once one only onto open opera opinion oppose opt option or orange orb order ore organ origin other
ought our out outcome outer output outside oven over owl own owner pace pack pad page pain paint
pair pal palace pale pan panel panic paper par parent park part party pass past pat path patient
pattern pause pay pea peace peach peak peanut pear pearl pen pencil penguin people pep pepper per
perfect perform perhaps period permanent permit person pet phase phone photo phrase pick picture pie
piece pig pilot pin pink pipe pit pitch place plain plan plane planet plant plastic plate play
player pleasant please plenty plot plum plus ply pocket pod poem poet point police policy pond pool
poor pop popular port pose position possess post pot potato pound pour power praise pray precise
predict prefer prepare present press pretty prevent price pride priest prime prince print prior
prison private prize pro probably problem proceed process produce product profile profit program
progress project promise prompt proof proper property propose protect proud prove provide pry public
pull pulse pump punch pupil purchase pure purpose push put puzzle quality quarter queen question
quick quiet quit quite quote rabbit race radio rag rail rain rainbow raise ram ran range rank rap
rapid rare rarely rat rate rather raw ray reach react read ready real reason recall receive recent
recipe record recover red reduce refer reflect reform refuse regard region regret regular relate
relax release relief rely remain remark remedy remember remind remote remove rent repair repeat
replace reply report represent require rescue research reserve resist resolve resort resource
respect respond rest result return reveal revenue review reward rhythm rib rice rich rid riddle ride
rig right rim ring rip rise risk river road roast rob rock rod role roll roof room root rope rose
rot rough round route row royal rub rude rug rule rum run rural rush rut sad safe sag sail salad
sale salt salty same sample sand sap sat satisfy sauce save saw say scale scan scare scene scheme
school science scope score scout scrap screen screw sea seal search season seat second secret
section secure see seed seek seem select self sell send sense sent sentence separate series serve
set settle seven several severe sew shade shadow shake shall shame shape share shark sharp she sheep
sheet shelf shell shift shine ship shirt shock shoe shoot shop shore short should shoulder shout
show shuffle shut shy sick side sigh sight sign silent silk sill silly silver similar simple since
sing single sink sip sir sister sit site six size ski skill skin skirt sky slam slap slave sled
sleep slice slid slide slight slim slip slit slope slow slug sly small smart smell smile smoke
smooth snack snake snap snip snow so soap soar soccer social sock soft soil solar sold soldier sole
solid solo solve some sometimes son song soon sore sorry sort soul sound soup sour source south
space span spar spare spark speak spear special speed spell spelling spend sphere spice spill spin
spirit spit split spoil spoke spoon sport spot spray spread spring sprung spur spy squad square
squash squeeze stab stable stack staff stage stain stair stake stand star stare start state station
stay steady steak steal steam steel steep steer stem step stick still sting stir stock stomach stone
stood stool stop store storm story stove straight strand strange strap straw streak stream street
stress stretch strict stride strike string strip stroke strong struggle stuck student study stuff
stupid style subject submit success such sudden suffer sugar suggest suit sum summer sun super
supply support suppose sure surface surge surprise surround survey survive suspect sustain swallow
swear sweat sweep sweet swell swift swim swing switch symbol symptom system table tackle tail take
tale talk tall tank tap tape target task taste tax tea teach team tear tech tell ten tend tennis
tent term test text than thank that the their them then there therefore these they thick thin thing
think third this those though thought thousand thread threat three throat through throw thumb
thunder thus ticket tide tie tiger tight tile tiles time timer tin tip tire title to today toe
together told tomato tomorrow ton tone tongue tonight too tool tooth top total touch tough tour
toward towel tower town toy trace track trade trail train trait tramp travel tray tread treat tree
trend trial tribe trick tricky tried trip troop truck true trunk trust truth try tube tulip tune
tunnel turn twelve twenty twice twin twist two type ugly ultimate unable uncle under union unit
until up upon upper upset urban urge us use used useful user usual usually vacation vague valid
valley value van various vary vast vegetable vehicle venture verb verse very vet via victim victory
view village vine vintage violin virtual virus visible vision visit visual vital voice volume vote
wage wait wake walk wall want war warm warn wash waste watch water wave way weak wealth weapon wear
weather weave web wedding week weird welcome well west wet whale what wheel when where which while
whisper white who whole whose why wide wife wild will win wind window wine wing winner winter wipe
wire wise wish with within without witness wolf woman wonder wood wool word work world worry worth
would wound wrap write writer wrong yard yarn year yell yellow yes yet yield you young your youth
zebra zero zone zoo
`;

// Letters the loom draws from, weighted toward common letters; vowels are common
// enough that a fresh grid almost always holds words.
const LETTER_BAG = 'EEEEEEEEAAAAIIIIOOOOUUUUNNNRRRTTLLSSDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';

export const WORDS = new Set(WORD_TEXT.split(/\s+/).filter((w) => w.length >= 3));

const PREFIXES = new Set();
for (const word of WORDS) {
  for (let i = 1; i < word.length; i += 1) PREFIXES.add(word.slice(0, i));
}

export function isWord(text) {
  return WORDS.has(text);
}

export function isPrefix(text) {
  return PREFIXES.has(text);
}

/** A random letter from the weighted bag. */
export function drawLetter(random) {
  return LETTER_BAG[Math.floor(random() * LETTER_BAG.length)];
}

/** A random word from the book, for seeding a grid that always has a word in it. */
export function drawWord(random) {
  const list = [...WORDS].filter((w) => w.length >= 5);
  return list[Math.floor(random() * list.length)];
}
