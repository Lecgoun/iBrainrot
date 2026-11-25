// More original ambient chatter, part 2. Merged into CHAT_LINES without duplicates.
(function (add) {
  add('ambient', [
    // viewer personas
    'as a professional couch driver I approve', 'as a certified backseat driver: brake', 'as someone who has never raced: easy', 'speaking as a pit crew member: hurry up',
    'as a tyre: ouch', 'as a wall: hello', 'as a kerb: you are welcome', 'as an apex: you missed me', 'as the safety car: I am coming', 'as a marble: rolling',
    'as a soap bar: please be gentle', 'as the plinko ball: wheee', 'as the subway surfers guy: run', 'as the minecraft guy: jump', 'as the aura meter: hmm',
    'speaking from experience: dont do that', 'speaking from experience: do that', 'trust me I watched a video once', 'trust me I own a steering wheel toy',
    'I am an engineer (I fixed my printer once)', 'I am a coach (of my cat)', 'I am a race driver (in my dreams)', 'I have a racing license (a library card)',
    'retired sim racer here, he is doing great', 'retired sim racer here, he is doing terrible', 'ex-pro here: that was normal', 'ex-pro here: that was not normal',
    // weather & time
    'raining outside, perfect stream weather', 'sunny outside, still inside', 'snowing outside, racing inside', 'it is hot in my room', 'it is freezing in my room',
    'the heater is on and so is he', 'fan on max watching this', 'blanket and racing', 'tea and racing', 'hot chocolate and racing', 'sunday morning racing',
    'midnight snack racing', 'dawn patrol', 'night owl crew', 'early bird crew', 'timezone gang', 'what time is it for you guys', 'it is tomorrow here',
    'it is yesterday here', 'it is lunch time here', 'it is bed time here', 'past my bedtime', 'before my alarm', 'alarm in 4 hours, staying anyway',
    // school / work life
    'my homework can wait', 'my exam is tomorrow and I am here', 'studying with this on (not studying)', 'teacher if you see this, hi', 'boss if you see this, hi',
    'my coworker is watching over my shoulder', 'meeting muted, race unmuted', 'pretending to type', 'excel open, race open', 'my code is compiling',
    'my code broke so I am watching this', 'deploy failed, watching racing', 'it works on my machine (the car does not)', 'debugging my life',
    'on break', 'off work finally', 'last day of school vibes', 'first day of holidays', 'summer holidays racing', 'winter holidays racing', 'sick day racing',
    // hardware & setup chatter
    'what monitor is that', 'is that 144hz', 'is that 4k', 'my screen is 60hz and I can tell', 'the stream quality is crispy', 'the stream quality is a potato',
    'my internet is buffering', 'buffering at the worst time', 'stream froze on the overtake', 'my wifi missed the crash', 'did anyone else lag',
    'audio is perfect', 'audio is too loud', 'audio is too quiet', 'game audio louder please', 'the music is louder than the car', 'the car is louder than the music',
    'headphones on', 'speakers on', 'subwoofer shaking', 'my desk is vibrating', 'my phone is overheating', 'my laptop fan is screaming',
    // more reactions to nothing
    'interesting', 'fascinating', 'riveting', 'thrilling', 'electrifying', 'magnificent', 'outstanding', 'unbelievable', 'incredible', 'remarkable',
    'questionable', 'suspicious', 'concerning', 'alarming', 'worrying', 'hmm', 'hmmm', 'hmmmmm', 'mhm', 'ok', 'okay', 'oki', 'k', 'sure',
    'noted', 'logged', 'recorded', 'archived', 'documented', 'saved for later', 'screenshotted', 'clipped', 'framed', 'printed on a shirt',
    'wow', 'woah', 'whoa', 'omg', 'oh my', 'oh no', 'oh yes', 'oh dear', 'oh boy', 'oh man', 'oh brother', 'oh snap', 'oh wow', 'oh well',
    'yikes', 'oof', 'ouch', 'eek', 'ack', 'ugh', 'meh', 'pfft', 'lol', 'lmao', 'lmfao', 'rofl', 'haha', 'hahaha', 'hehe', 'kek', 'xd', 'XD',
    // overlay specifics
    'the subway surfers guy has been running for 3 hours', 'does the subway surfers guy ever rest', 'the minecraft parkour is getting harder',
    'the parkour guy is better at parkour than him at racing', 'the soap cutting sound is so good', 'imagine the soap is his rival',
    'the kinetic sand is cleaner than his lines', 'the hydraulic press could fix his car', 'the marble race is closer than his race',
    'the green marble is my driver now', 'the red marble has aura', 'the blue marble is an npc', 'the yellow marble is a menace', 'go marbles go',
    'plinko gods hear me', 'plinko ball hit the 0x, sad', 'plinko ball hit the 100x, scream', 'the plinko pegs are loud', 'one more plinko drop',
    'the bouncing logo is my spirit animal', 'the logo is having a better day than him', 'the logo has never hit the corner in my lifetime',
    'the falling sand looks like a sunset', 'the ring escape ball is stuck like him behind that car', 'the ring opened and the ball escaped, freedom',
    'the reels are about cats again', 'the reels are about cooking again', 'the reels are about cars, the algorithm knows', 'reel of a dog driving, peak',
    'the story narrator has a nice voice', 'the story is crazier than the race', 'wait go back to the story', 'the story ending was wild', 'story time W',
    'the radio is bumping', 'radio station change pls', 'the phonk is making him faster', 'lofi is making him slower', 'eurobeat would fix this race',
    // more aura variations
    'that move was worth 500 aura', 'that move cost 500 aura', 'aura transferred to the guy behind', 'aura stolen', 'aura heist', 'aura refund denied',
    'aura tax', 'aura inflation', 'aura recession', 'aura stock market crash', 'aura to the moon', 'buy aura now', 'sell aura now', 'hold your aura',
    'diamond hands aura', 'paper hands aura', 'aura dividend', 'aura savings account', 'aura credit card', 'aura bankruptcy', 'aura millionaire',
    // reactions to chat itself
    'that message was so real', 'that message was so fake', 'who said that', 'why did you say that', 'thank you for saying that', 'I agree with you',
    'I disagree with you', 'agree to disagree', 'you are wrong but I respect it', 'you are right and I hate it', 'based', 'not based', 'cringe', 'not cringe',
    'peak comedy', 'that joke was bad', 'that joke was good', 'I laughed', 'I did not laugh', 'I exhaled through my nose', 'mild chuckle', 'audible laugh',
    'chat you are funny today', 'chat you are boring today', 'chat carrying the stream', 'chat sleeping', 'wake up chat', 'chat is awake now',
    // physics & science jokes
    'newton is crying', 'gravity is optional', 'friction left the chat', 'momentum is a lie', 'physics engine moment', 'physics took a break',
    'the laws of physics are suggestions', 'that defied physics', 'that obeyed physics too well', 'centripetal force said no', 'inertia won',
    'downforce is on vacation', 'aero is working', 'aero is not working', 'the wing is doing nothing', 'the wing is doing everything', 'dirty air moment',
    // more racing banter
    'mirror check', 'he never checks his mirrors', 'he only checks his mirrors', 'eyes in the back of his head', 'he can feel them coming',
    'pressure from behind', 'pressure from the front', 'pressure from chat', 'pressure from himself', 'pressure makes diamonds', 'pressure makes mistakes',
    'he is under pressure', 'he is applying pressure', 'he is cracking', 'he is not cracking', 'ice in his veins', 'lava in his veins', 'soup in his veins',
    'cold tyres warning', 'tyres are warm now', 'tyres are on fire', 'tyres are crying', 'tyres need a holiday', 'tyre whisperer', 'tyre destroyer',
    'fuel on the edge', 'fuel is fine', 'fuel is a mystery', 'fuel maths by chat', 'chat did the maths, it does not add up', 'maths is hard',
    'lap 1 chaos survived', 'lap 2 calm', 'mid race lull', 'final stint stress', 'last 10 laps', 'last 5 laps', 'last 3 laps', 'final corner nerves',
    'start was good', 'start was bad', 'start was average', 'he jumped the start (no)', 'reaction time of a sloth', 'reaction time of a cat',
    'restart coming', 'double file restart', 'single file restart', 'restart chaos incoming', 'restarts are scary', 'restart king',
    'green flag racing', 'yellow flag racing', 'white flag soon', 'checkered flag dreams', 'flag collector', 'he has seen every flag today',
    // more questions to driver
    'do you ever get nervous', 'do you practice every day', 'do you have a favourite track', 'what is your favourite car', 'do you race in real life',
    'how did you get into sim racing', 'how much did your rig cost', 'can I see the rig', 'can you show the pedals', 'show the wheel pls',
    'what settings do you use', 'what fov do you use', 'do you use a spotter', 'do you use a coach', 'do you watch replays', 'do you study the fast guys',
    'how many hours a week', 'how many races today', 'what is the goal today', 'goal: survive', 'goal: top 10', 'goal: podium', 'goal: vibes',
    // sports crossover (generic)
    'this is like a football match', 'this is like a tennis rally', 'this is like a boxing match', 'this is like chess at 200 kph', 'this is like a marathon',
    'this is like a sprint', 'this is like a relay', 'this is like ping pong', 'this is like bowling (he hit the pins)', 'this is like golf (he found the sand)',
    'this is like curling (smooth)', 'this is like ice skating (sliding)', 'this is like surfing (the curbs)', 'this is like rally (off road)',
    'commentator voice: and he goes for it', 'commentator voice: oh he has done it', 'commentator voice: what a move', 'commentator voice: unbelievable scenes',
    'commentator voice: and it is a disaster', 'commentator voice: lights out and away we go (soon)', 'commentator voice: he is under investigation',
    // collective chat moods
    'chat is nervous', 'chat is hyped', 'chat is sleepy', 'chat is hungry', 'chat is confused', 'chat is in love', 'chat is in pain', 'chat is chilling',
    'chat is feral', 'chat is wholesome', 'chat is unhinged', 'chat is silent', 'chat is screaming', 'chat is crying', 'chat is laughing', 'chat is vibing',
    'collective gasp', 'collective sigh', 'collective scream', 'collective cheer', 'collective silence', 'collective brain cell', 'we share one brain cell',
    'whose turn is it to use the brain cell', 'I have the brain cell now', 'give back the brain cell', 'the brain cell is lost', 'the brain cell is in the gravel',
    // little stories
    'my uncle once drove like that', 'my driving instructor would faint', 'I failed my driving test 3 times and still drive better', 'I dont have a license but',
    'my car broke today so I am watching virtual cars', 'I parked my real car in a ditch today, relatable', 'I just bought a wheel because of this stream',
    'I started sim racing because of him', 'I stopped sim racing because of him', 'I watch this instead of real racing', 'real racing is boring after this',
    'my first race was like this', 'my last race was like this', 'my every race is like this', 'nobody races like this', 'everybody races like this',
    // chat nonsense chains
    'and then', 'and then what', 'and then he crashed', 'and then he won', 'and then he woke up', 'plot twist', 'big plot twist', 'nobody saw that coming',
    'everybody saw that coming', 'I called it', 'I knew it', 'I said it', 'screenshot this', 'remember this moment', 'history in the making', 'for the history books',
    'write this down', 'put it in the museum', 'hall of fame', 'hall of shame', 'wall of fame', 'wall of shame', 'the wall has a fame too',
    // tiny lines
    'yo', 'sup', 'hey', 'hi', 'hello', 'oi', 'heya', 'hiya', 'howdy', 'ahoy', 'greetings', 'salutations', 'evening', 'morning', 'night', 'gm', 'gn',
    'ty', 'thx', 'np', 'yw', 'idk', 'idc', 'ikr', 'fr', 'frfr', 'ong', 'tbh', 'ngl', 'imo', 'imho', 'btw', 'brb', 'afk', 'back', 'here', 'present',
    'ye', 'yep', 'yup', 'yes', 'yesss', 'nah', 'nope', 'no', 'noo', 'nooo', 'maybe', 'perhaps', 'possibly', 'probably', 'definitely', 'absolutely',
    'true', 'false', 'facts only', 'big if true', 'small if false', 'source?', 'trust me bro', 'source: trust me', 'citation needed', 'peer reviewed',
    // more brainrot phrases (original)
    'my brain is buffering', 'brain at 1 percent', 'brain update failed', 'brain needs a reboot', 'brain.exe stopped working', 'thinking emoji but in words',
    'I am a simple chatter, I see marbles I type', 'I came here for the soap', 'I stayed for the race', 'I left my brain at the door', 'brain rot level max',
    'certified brainrot enjoyer', 'brainrot connoisseur', 'brainrot sommelier', 'this brainrot is vintage', 'fresh brainrot', 'aged brainrot', 'organic brainrot',
    'brainrot with a side of racing', 'racing with a side of brainrot', 'the perfect ratio of brainrot to racing', 'too much racing not enough brainrot',
    'add more brainrot', 'brainrot overload', 'brainrot underload', 'brainrot at stable levels', 'brainrot levels critical', 'brainrot containment failed',
    // more misc racing commentary
    'he is in no man\'s land', 'all alone out there', 'lonely race', 'nobody near him', 'a pack of cars ahead', 'train of cars', 'conga line',
    'drafting train', 'freight train of cars', 'he is the caboose', 'he is the locomotive', 'he is in the middle of the sandwich', 'three cars fighting',
    'four wide?!', 'side by side for ages', 'they have been fighting for 5 laps', 'someone make a move', 'make a move already', 'just pass him',
    'he is taking his time', 'patience is a virtue', 'patience is a waste of time', 'slow and steady', 'fast and furious', 'fast and curious',
    'the gap is 0.1', 'the gap is 1 second', 'the gap is 10 seconds', 'the gap is a lap', 'the gap is emotional', 'mind the gap',
    // emotions about the car
    'I feel bad for the car', 'the car deserves better', 'the car is suffering', 'the car is thriving', 'the car is vibing', 'the car is in pain',
    'the car wants to go home', 'the car is on holiday', 'the car is working overtime', 'the car is underpaid', 'the car is a hero', 'the car is a legend',
    'give the car a medal', 'give the car a break', 'give the car new tyres', 'give the car a wash', 'give the car a name', 'the car is called steve now',
    'steve is doing great', 'steve is struggling', 'go steve go', 'we love you steve', 'steve deserves a podium', 'rest well steve',
    // more random observations
    'the sky in this game is pretty', 'the grass looks real', 'the crowd is not moving', 'the crowd is cardboard', 'the trees are flat', 'the clouds look fake',
    'the lighting is gorgeous', 'the reflections are wild', 'the dashboard is so detailed', 'the mirrors work', 'the wipers work', 'the lights work',
    'he turned the headlights on', 'he forgot the headlights', 'flash the lights at him', 'honk at him (no horn)', 'wave at him', 'wave at the marshals',
    'the marshals are frozen', 'the pit lane is busy', 'the pit lane is empty', 'pit lane speed limit is pain', 'pit limiter on', 'pit limiter off oops',
    // compliments to chat
    'love this chat', 'chat you are the best', 'chat you are the worst (affectionate)', 'chat makes my day', 'best chat on the internet', 'chat is my family now',
    'group hug chat', 'virtual high five', 'fist bump', 'salute', 'respect to everyone here', 'good vibes only', 'positive energy', 'spread the aura',
    'aura for everyone', 'free aura giveaway', 'everyone gets 100 aura', 'aura raffle', 'winner of the aura raffle: chat', 'aura shared is aura doubled',
    // farewell-ish
    'see you at the next caution', 'see you on the next lap', 'see you in the gravel', 'see you on the podium', 'see you in my dreams', 'see you never (jk)',
    'leaving but keeping the stream on mute', 'going to sleep with this playing', 'falling asleep to the marbles', 'dreaming of plinko', 'goodnight soap',
  ]);
  add('ambient', [
    // last batch: mixed and specific
    'imagine winning this', 'imagine losing this', 'imagine being the guy behind him', 'imagine being the guy in front', 'imagine the replay',
    'imagine the onboard', 'imagine the telemetry', 'imagine the pit wall', 'imagine the team radio', 'imagine the post race interview',
    'post race interview: I gave it everything', 'post race interview: the car was fine', 'post race interview: chat distracted me', 'post race interview: no comment',
    'press conference energy', 'he is going to blame the setup', 'he is going to blame the tyres', 'he is going to blame chat', 'he is going to blame himself',
    'he is going to rage quit', 'he is not going to rage quit', 'he would never rage quit', 'rage quit speedrun', 'calm quit', 'happy quit', 'no quit',
    'never give up', 'never surrender', 'never back down', 'never brake', 'always brake', 'sometimes brake', 'brake responsibly', 'race responsibly',
    'please race responsibly (he does not)', 'this stream is not driving advice', 'do not try this at home', 'do try this at home (in the sim)',
    'kids, this is why you practice', 'kids, this is why you dont practice', 'lesson of the day: brake', 'lesson of the day: patience', 'lesson of the day: send it',
    'today we learned nothing', 'today we learned everything', 'educational content', 'documentary content', 'comedy content', 'horror content',
    'premium content', 'free content', 'exclusive content', 'behind the scenes', 'directors cut', 'extended edition', 'remastered', 'remake',
    'sequel when', 'prequel when', 'spin-off when', 'the movie when', 'the series when', 'season 2 when', 'netflix call him', 'documentary crew needed',
    'cinematic', 'very cinematic', 'oscar worthy', 'golden globe lap', 'emmy for the pit crew', 'best supporting actor: the wall', 'best actor: the marbles',
    'credits roll', 'post credits scene', 'stay for the end credits', 'the end?', 'to be continued', 'cliffhanger', 'next episode', 'previously on',
    'chat recap: crash, overtake, crash', 'quick recap please', 'tldr?', 'tldr: chaos', 'summary: he is trying', 'summary: vibes', 'summary: brainrot',
    'scientifically proven: marbles are fun', 'studies show: brake later', 'experts say: lift', 'doctors hate this one trick: braking', 'one weird trick: apex',
    'life hack: dont crash', 'life hack: overtake on the straight', 'life hack: pit when everyone pits', 'life hack: watch the marbles', 'pro tip: breathe',
    'pro tip: finish the race', 'pro tip: start the race', 'pro tip: drive the car', 'pro tip: steering helps', 'pro tip: use the pedals', 'pro tip: have fun',
    'fun fact: the wall never moves', 'fun fact: the apex is always there', 'fun fact: tyres are round', 'fun fact: chat never sleeps', 'fun fact: aura is fake',
    'fun fact: aura is real', 'fun fact: marbles cannot drive', 'fun fact: neither can he (jk)', 'fun fact: this is fun', 'fun fact: I am bored', 'fun fact: no',
    'random thought: what if cars had feelings', 'random thought: what if the wall was soft', 'random thought: what if tyres were donuts',
    'random thought: what if chat drove', 'random thought: what if the marbles raced iRacing', 'random thought: what if he won', 'shower thought: racing is just fast parking',
    'shower thought: the finish line is also a start line', 'shower thought: pit crews are speed mechanics', 'shower thought: overtaking is just passing with style',
    'shower thought: the safety car is the fastest slow car', 'shower thought: a lap is a loop', 'shower thought: the apex is a vibe', 'deep thought: why',
    'existential crisis lap', 'what is the meaning of racing', 'why do we race', 'to go fast', 'to have fun', 'to suffer', 'for the aura', 'for the content',
    'for the chat', 'for the marbles', 'for the plinko', 'for glory', 'for honour', 'for the team', 'for the fans', 'for nobody', 'for everybody',
  ]);
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });
