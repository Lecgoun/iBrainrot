// More original reactions: incidents, cautions and green flags. Merged into CHAT_LINES without duplicates.
(function (add) {
  add('incident', [
    // impact sounds & shock
    'CRASH', 'BOOM', 'KABOOM', 'KAPOW', 'BANG', 'WHAM', 'SMASH', 'CRUNCH', 'THUD', 'CLANG', 'CRUNCH TIME', 'BONK', 'BONKED', 'SPLAT', 'KERPLUNK',
    'OH NO', 'OH NOOO', 'OH NOOOOO', 'NOT AGAIN', 'AGAIN??', 'BRO', 'BROOO', 'BROOOOO', 'MAN', 'DUDE', 'BRUH', 'BRUHHH', 'BRUH MOMENT', 'WHAT',
    'WHAT WAS THAT', 'WHAT HAPPENED', 'WHO DID THAT', 'WHY THO', 'HOW THO', 'EXPLAIN', 'EXPLAIN YOURSELF', 'I DEMAND AN EXPLANATION', 'EXCUSE ME',
    'incident!!', 'incident points', 'more incident points', 'incident points collector', 'collecting incidents like pokemon', 'gotta catch em all (incidents)',
    'incident speedrun', 'incident world record', 'incident of the day', 'incident of the year', 'incident highlight reel', 'blooper reel', 'gag reel',
    // the wall
    'hello wall', 'the wall says hi', 'the wall missed you', 'the wall loves you', 'kissed the wall', 'hugged the wall', 'married the wall', 'wall wedding',
    'the wall wins again', 'wall 1 driver 0', 'wall undefeated', 'the wall is the real champion', 'the wall has more aura', 'respect the wall',
    'the wall did not move', 'the wall never moves', 'he thought the wall would move', 'wall magnet', 'he is attracted to walls', 'wall collector',
    'barrier said hello', 'tyre wall said hello', 'armco said hello', 'concrete said hello', 'the fence said hello', 'everything said hello',
    // gravel & grass
    'gravel trap', 'beached', 'beached whale', 'stuck in the gravel', 'gravel collector', 'he is building a sandcastle', 'beach day', 'sandbox mode',
    'grass is greener', 'mowed the lawn', 'gardener mode', 'farmer mode', 'landscaping', 'he planted a tree', 'agriculture DLC', 'went to the farm',
    'off road adventure', 'rally mode', 'dakar mode', 'off road king', 'rallycross', 'he chose violence and grass', 'grass and regret',
    // spins
    'spin', 'spun', 'spun out', 'pirouette', 'ballerina', 'figure skating', 'triple axel', 'he did a 360', 'he did a 720', 'beyblade', 'fidget spinner',
    'helicopter', 'washing machine', 'tumble dryer', 'merry go round', 'tea cups ride', 'carousel', 'spinning top', 'tornado mode', 'whirlpool',
    'facing the wrong way', 'wrong way', 'going backwards', 'reverse racing', 'he is racing the other way now', 'wrong direction speedrun',
    // contact
    'contact', 'CONTACT', 'rubbing is racing', 'that was not rubbing', 'that was a hug', 'that was a tackle', 'that was rugby', 'that was bowling',
    'strike', 'spare', 'bowling strike', 'he bowled them over', 'pinball', 'bumper cars', 'demolition derby', 'destruction derby', 'mad max',
    'who hit who', 'he hit him', 'he got hit', 'he got punted', 'punted', 'punt', 'love tap', 'not a love tap', 'divorce tap', 'bump and run',
    'he got sandwiched', 'sandwich', 'car sandwich', 'he was the filling', 'squished', 'squashed', 'pancaked', 'flattened', 'accordion',
    // car damage
    'the car is broken', 'the car is destroyed', 'the car is in pieces', 'parts everywhere', 'debris', 'debris everywhere', 'bodywork gone',
    'front wing gone', 'rear wing gone', 'bumper gone', 'wheel gone', 'there goes the wheel', 'the wheel is off', 'three wheeler', 'unicycle',
    'the suspension is broken', 'toe is gone', 'alignment is gone', 'steering is bent', 'the car pulls left now', 'the car pulls right now',
    'meatball incoming', 'repairs needed', 'tow truck needed', 'call the mechanic', 'call the insurance', 'insurance claim', 'insurance is crying',
    'that will be expensive', 'repair bill incoming', 'the team boss is angry', 'the sponsor is angry', 'the sponsor left', 'the livery is ruined',
    // aura
    'aura -1000', 'aura -2000', 'aura -5000', 'aura -9999', 'aura deleted', 'aura destroyed', 'aura obliterated', 'aura vaporized', 'aura gone',
    'negative aura', 'aura debt', 'aura bankruptcy', 'aura in the gravel', 'aura in the wall', 'aura went flying', 'aura left the building',
    // chat reactions
    'clip it', 'CLIP IT', 'clip that', 'clipped', 'clip of the year', 'sending this to everyone', 'this is going viral', 'memes incoming',
    'F', 'F in chat', 'FFFFF', 'F F F', 'press F', 'pay respects', 'rip', 'RIP', 'rest in pieces', 'rip car', 'rip iRating', 'rip safety rating',
    'moment of silence', 'pour one out', 'gone too soon', 'never forget', 'we will remember', 'in loving memory of the car', 'funeral for the car',
    'chat is dying', 'chat is crying laughing', 'chat cant breathe', 'chat is wheezing', 'I am wheezing', 'I am crying', 'tears of laughter',
    'LMAO', 'LMFAO', 'LOL', 'LOLOL', 'HAHAHA', 'AHAHAHA', 'HAHAHAHAHA', 'KEKW', 'XD', 'I cant', 'I literally cant', 'stop', 'stop it', 'make it stop',
    // roasts
    'skill issue', 'massive skill issue', 'skill issue detected', 'git gud', 'practice more', 'tutorial needed', 'driving school', 'learner plates',
    'L plates', 'L driver', 'who gave him a license', 'revoke his license', 'license revoked', 'license suspended', 'back to rookie',
    'rookie mistake', 'beginner mistake', 'amateur hour', 'amateur night', 'not his finest moment', 'not his best', 'not ideal', 'suboptimal',
    'that was not the plan', 'that was not in the plan', 'plan failed', 'plan b failed too', 'there was no plan', 'the plan was vibes',
    'he forgot to brake', 'brakes? optional', 'he braked with his face', 'he braked with the wall', 'wall brakes', 'emergency brake: wall',
    'he was looking at chat', 'he was watching the marbles', 'he was watching the reels', 'distracted driving', 'the overlay distracted him', 'blame the overlay',
    'the subway surfers guy distracted him', 'the soap distracted him', 'the plinko distracted him', 'chat distracted him', 'we did this', 'our fault',
    // excuses
    'lag', 'it was lag', 'netcode', 'blame the netcode', 'ghost car', 'invisible car', 'the other guy came from nowhere', 'he did not see him',
    'he was not there', 'he was there', 'racing incident', 'just a racing incident', 'racing incident (it was not)', 'stewards will review',
    'under investigation', 'the stewards are watching', 'penalty incoming', 'no penalty', 'warning given', 'black and white flag', 'naughty step',
    // encouragement
    'its okay', 'shake it off', 'keep going', 'still in it', 'not over yet', 'recover', 'recovery drive', 'recovery mode', 'limp it home',
    'bring it home', 'just finish', 'finish the race', 'finishing is winning', 'to finish first you must first finish', 'damage limitation',
    'it could be worse', 'it could be much worse', 'at least he is alive', 'the driver is okay', 'everyone is okay', 'thumbs up from the driver',
    'he is fine', 'the car is not fine', 'the ego is not fine', 'the iRating is not fine', 'nothing is fine', 'this is fine', 'everything is fine (fire)',
    // dramatic
    'tragedy', 'catastrophe', 'disaster', 'calamity', 'apocalypse', 'armageddon', 'the end of days', 'chaos', 'pure chaos', 'utter chaos', 'mayhem',
    'carnage', 'devastation', 'destruction', 'annihilation', 'obliteration', 'total destruction', 'scorched earth', 'ground zero', 'crater',
    'he is on the news', 'breaking news', 'live from the crash site', 'reporters on the scene', 'helicopter footage', 'drone footage', 'dashcam footage',
    'national news', 'international news', 'they are talking about it on tv', 'documentary about this crash', 'museum exhibit: this crash',
    // more variety
    'speedbump', 'pothole', 'that kerb launched him', 'kerb launch', 'he went airborne', 'flight mode', 'airplane mode', 'took off', 'landing',
    'crash landing', 'rough landing', 'smooth landing (no)', 'touchdown', 'field goal', 'home run', 'slam dunk', 'goal', 'own goal', 'own goal king',
    'it was the car', 'it was the setup', 'it was the tyres', 'it was the brakes', 'it was the wind', 'it was the sun', 'it was the moon', 'it was fate',
    'destiny', 'it was written', 'it was meant to be', 'the universe said no', 'the gods said no', 'the racing gods are angry', 'sacrifice to the racing gods',
    'he angered the kerb gods', 'he angered the wall gods', 'he angered the gravel gods', 'he angered chat', 'chat curse activated', 'the curse strikes again',
    'that is going in the compilation', 'top 10 crashes', 'number 1 on the list', 'crash compilation 2026', 'sim racing fails', 'fails of the week',
    'I need to see that again', 'replay', 'REPLAY', 'show the replay', 'in slow motion please', 'slow mo', 'super slow mo', 'frame by frame',
    'the replay is worse', 'the replay is funnier', 'the replay is sadder', 'the replay is a horror movie', 'the replay is a comedy',
  ]);
  add('caution', [
    // brainrot time
    'brainrot time', 'BRAINROT TIME', 'caution means content', 'caution = reels', 'caution = marbles', 'caution = plinko', 'caution = snacks',
    'yellow flag yellow flag', 'YELLOW', 'yellow!!', 'full course yellow', 'FCY', 'caution caution', 'CAUTION', 'safety car', 'SAFETY CAR', 'pace car',
    'pace car time', 'parade lap', 'parade time', 'slow down', 'slow it down', 'everybody slow down', 'calm down everybody', 'chill time', 'break time',
    'snack break', 'toilet break', 'stretch break', 'water break', 'coffee break', 'tea break', 'nap time', 'intermission', 'half time', 'time out',
    // what caused it
    'who crashed', 'who caused it', 'what happened', 'debris on track', 'someone stopped', 'someone is in the wall', 'someone is in the grass',
    'someone spun', 'big crash somewhere', 'multi car pileup', 'chain reaction', 'someone forgot to brake', 'not him for once', 'was it him?',
    'it was not him', 'it was him lol', 'he caused it', 'he did not cause it', 'innocent', 'guilty', 'suspicious', 'alibi?', 'he has an alibi',
    // strategy
    'pit now', 'pit pit pit', 'box this lap', 'free pit stop', 'cheap pit stop', 'stay out', 'stay out and gain', 'track position', 'gamble',
    'strategy time', 'strategy call', 'chat strategy', 'chat says pit', 'chat says stay out', 'chat is split', 'pit or not pit', 'to pit or not to pit',
    'fuel and tyres', 'just fuel', 'just tyres', 'splash and dash', 'quick stop', 'wave around', 'lucky dog', 'free pass', 'lap back',
    // restart nerves
    'restart is coming', 'restart nerves', 'restart chaos incoming', 'restart is scary', 'double file restart', 'pick your lane', 'inside or outside',
    'choose wisely', 'the choose cone', 'restart king time', 'he is good at restarts', 'he is bad at restarts', 'restart is the real race',
    'how many laps of caution', 'one to go', 'two to go', 'green next lap', 'still yellow', 'still caution', 'long caution', 'short caution',
    // relax vibes
    'relax', 'breathe', 'hydrate', 'stretch your hands', 'shake out your arms', 'reset your mind', 'reset your focus', 'calm before the storm',
    'peaceful', 'serene', 'zen mode', 'meditation lap', 'yoga lap', 'spa lap', 'therapy lap', 'quiet time', 'library rules', 'shhh',
    'elevator music', 'lobby music', 'waiting room vibes', 'hold music', 'your call is important to us', 'please hold', 'loading screen',
    // overlay time
    'watch the soap now', 'watch the sand now', 'marble race time', 'plinko time', 'reel time', 'subway surfers time', 'parkour time',
    'the overlay is the main event now', 'overlay hour', 'brainrot hour', 'content time', 'the real show begins', 'the marbles are racing',
    'who is winning the marble race', 'go purple marble', 'plinko 100x please', 'soap cutting so satisfying', 'kinetic sand time',
    'story time', 'tell us a story', 'the story is getting good', 'the reels are funny now', 'scroll scroll scroll', 'more reels',
    // chat activities
    'chat say hi during the caution', 'chat roll call', 'where is everyone from', 'chat favourite marble?', 'chat favourite track?', 'chat favourite car?',
    'chat would you rather', 'chat this or that', 'chat rank the overlay windows', 'chat rate his driving so far', 'chat rate the race so far',
    'caution poll: pit or stay', 'caution poll: best marble', 'caution poll: best reel', 'caution poll: will he win', 'caution poll: crash count',
    // memes
    'yellow flag, yellow mood', 'banana flag', 'mustard flag', 'cheese flag', 'lemon flag', 'yellow is my favourite colour now', 'yellow aura',
    'caution is the best part', 'caution is the worst part', 'caution is boring', 'caution is exciting', 'caution is content', 'caution arc',
    'caution again??', 'another caution', 'third caution', 'caution fest', 'caution party', 'caution city', 'caution land', 'yellow land',
    'the safety car is the leader now', 'safety car is P1', 'safety car has aura', 'safety car driver is HIM', 'safety car is so fast', 'safety car is slow',
    'the pace car is pacing', 'pace car vibes', 'pace car is my favourite car', 'pace car livery is clean', 'pace car should race', 'free the pace car',
    'bunch up', 'the field bunched up', 'gap gone', 'all gaps erased', 'reset button', 'everybody is equal now', 'fresh start', 'clean slate',
    'his lead is gone', 'the leader is sad', 'the backmarkers are happy', 'the chaos is coming', 'brace for impact', 'here we go again',
  ]);
  add('green', [
    // go go go
    'GO', 'GO GO GO', 'GOOOO', 'GOGOGOGO', 'GREEN', 'GREEN GREEN GREEN', 'GREEN FLAG', 'green flag!!', 'we are green', 'racing again', 'back to racing',
    'lights out', 'and away we go', 'here we go', 'here we go again', 'lets race', 'lets go racing', 'race on', 'game on', 'its on', 'it is on',
    'send it', 'SEND IT', 'full send', 'full throttle', 'pedal to the metal', 'foot down', 'flat out', 'no lifting', 'max attack', 'attack mode',
    'lock in', 'LOCK IN', 'locked in', 'focus', 'focus up', 'eyes forward', 'hands on the wheel', 'feet on the pedals', 'brain on', 'brainrot off',
    'brainrot paused', 'reels paused', 'marbles paused', 'plinko paused', 'back to the race', 'the race is back', 'race mode', 'serious mode',
    // restart
    'good restart', 'great restart', 'bad restart', 'terrible restart', 'restart master', 'restart king', 'nailed the restart', 'botched the restart',
    'he jumped them', 'he got jumped', 'clean restart', 'messy restart', 'chaos restart', 'restart chaos', 'everybody behave', 'nobody crash please',
    'turn 1 after restart = lottery', 'survive turn 1', 'survive the restart', 'survived', 'he survived', 'we survived', 'made it through',
    // hype
    'here comes the action', 'the action is back', 'buckle up', 'seatbelts on', 'hold on tight', 'grab your popcorn', 'popcorn time', 'showtime',
    'it is showtime', 'main event', 'round 2', 'part 2', 'second half', 'the race resumes', 'resume', 'unpause', 'play', 'press start',
    'player 1 ready', 'ready set go', '3 2 1 go', 'countdown done', 'launch', 'launch control', 'blast off', 'liftoff', 'takeoff', 'engines on',
    // aura
    'aura +250', 'aura refreshed', 'aura recharged', 'aura restored', 'aura reset', 'new aura', 'fresh aura', 'aura time', 'survived the caution aura',
    // chat
    'chat back to racing mode', 'chat lock in', 'chat focus', 'chat stop talking about marbles', 'chat the race is on', 'eyes on the race chat',
    'okay serious now', 'serious face', 'game face', 'race face', 'focus face', 'determined', 'motivated', 'hungry', 'ready', 'prepared',
    // strategy
    'track position matters now', 'tyres warm?', 'warm your tyres', 'cold tyres careful', 'tyres are cold', 'first lap on cold tyres', 'careful turn 1',
    'gap is reset', 'everyone is close', 'tight pack', 'big pack', 'pack racing', 'drafting time', 'slipstream time', 'tow time', 'train time',
    // misc
    'the yellow is gone', 'goodbye yellow', 'bye safety car', 'safety car is in', 'pace car pulled off', 'the pace car left', 'thank you pace car',
    'we miss the caution already', 'bring back the caution', 'caution was more fun', 'no more caution please', 'green for the rest of the race please',
    'clean racing from here', 'no more crashes', 'no more incidents', 'please stay green', 'stay green', 'green forever', 'eternal green',
  ]);
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });
