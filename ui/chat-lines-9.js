// Original chat reactions for the extra race events: off-tracks, flags, fuel, rev limiter, stalls,
// the final minutes and the pit stop timer. Merged into CHAT_LINES without duplicates.
(function (add) {
  add('offTrack', [
    'grass inspection in progress', 'bro is mowing the lawn', 'THAT IS NOT THE TRACK', 'off road DLC unlocked', 'scenic route',
    'he took the shortcut through the field', 'track limits are a suggestion apparently', 'the grass called, it wants its car back',
    'touring the countryside rn', 'farming simulator crossover', 'gardening arc', 'he is checking on the cows', 'all four wheels on holiday',
    'tarmac is over there king', 'wrong game, this is not rally', 'he wanted a closer look at the gravel', 'free lawn care',
    'nature documentary episode 1', 'the kerb said no and the grass said yes', 'GRASS', 'outside outside outside',
    'he is collecting dirt for his garden', 'okay we are back. probably', 'did he just discover a new corner', 'off-roading for content',
    'the run-off area is not a parking spot', 'he went to touch grass. literally',
  ]);
  add('blueFlag', [
    'BLUE FLAG lmao', 'the leaders are here to say hi', 'move move move', 'get out of the way bro', 'we are getting lapped chat',
    'faster car behind, act natural', 'let him by king', 'the rear view mirror is very busy', 'being lapped is a lifestyle',
    'he is a moving chicane now', 'blue flag speedrun', 'we are the traffic now', 'politely yield', 'the fast guys are coming through',
    'it is giving backmarker', 'hold your line, do not do anything weird', 'that guy is on a different planet', 'we are just here for vibes',
    'lapped but happy', 'blue flag = free lesson', 'look at him go (not us, the other guy)', 'do not defend. DO NOT DEFEND',
  ]);
  add('blackFlag', [
    'BLACK FLAG', 'it is so over', 'principal\'s office', 'he is in trouble', 'stewards are typing...', 'that is a penalty if I have ever seen one',
    'drive through of shame', 'the stewards woke up and chose violence', 'nooooo not the black flag', 'pack it up', 'detention',
    'he is getting a talking to', 'race control said NO', 'reported to the authorities', 'that is going on his permanent record',
    'chat we need a lawyer', 'appeal it', 'free him', 'FREE MY MAN', 'the audacity of race control',
  ]);
  add('meatball', [
    'meatball flag lol', 'the car is held together by vibes', 'bits are falling off', 'he is shedding parts like a snake',
    'repairs needed. duct tape ready', 'pit crew get the tape', 'that car needs a hug', 'it is giving scrapyard', 'the bumper is just a suggestion now',
    'meatball? I\'m hungry now', 'mechanics are crying', 'a whole car part just left the chat', 'insurance claim incoming', 'fix it in post',
    'box for repairs bro', 'the car is in its flop era',
  ]);
  add('lowFuel', [
    'fuel saving arc begins', 'running on fumes', 'the tank is empty like my fridge', 'lift and coast king', 'did anyone do the fuel maths',
    'it is fuel saving time', 'he is going to run out on the last lap isn\'t he', 'coast it home', 'pray for fuel', 'fumes and dreams',
    'trust the fuel calculator', 'short shift and pray', 'that is not enough fuel', 'fuel light = suspense', 'please make it please make it',
    'draft someone for free fuel', 'he is driving on hope now',
  ]);
  add('limiter', [
    'BRAP BRAP BRAP', 'he is on the limiter', 'SHIFT', 'shift up bro', 'the engine is screaming', 'maximum revs minimum thoughts',
    'he is cooking the engine', 'that gearbox is decorative', 'bouncing off the limiter like a pro', 'rev limiter ASMR', 'SHIFT SHIFT SHIFT',
    'his ears are ringing', 'the engine is begging', 'it is giving lawnmower at max', 'more gears please', 'he forgot there are more gears',
    'the limiter is just a beat now', 'certified engine killer',
  ]);
  add('stalled', [
    'HE STALLED IT', 'engine said no', 'turn it off and on again', 'the car is sleeping', 'bro forgot the clutch', 'ignition button speedrun',
    'stall arc', 'everyone act like we didn\'t see that', 'that is so embarrassing (I love it)', 'restart restart restart', 'the engine took a nap',
    'driving school moment', 'L stall', 'he is having a moment', 'nobody clip that. CLIP THAT',
  ]);
  add('finalMinutes', [
    'FINAL FIVE MINUTES', 'LOCK IN', 'this is the endgame', 'double aura time', 'everything on the line', 'no mistakes now',
    'hands are sweating', 'I can\'t watch', 'I\'m watching through my fingers', 'chat is so loud rn', 'it is giving final boss music',
    'five minutes of pure stress', 'send everything', 'manifesting a podium', 'this is where legends are made', 'GO GO GO',
    'nobody breathe', 'hype hype hype', 'every corner counts now', 'I\'ve been waiting all race for this',
  ]);
  add('pitStall', [
    'pit stop timer started', 'stopwatch ready', 'crew go go go', 'fresh tyres pls', 'let\'s see how fast these guys are',
    'counting...', 'chat count with me', 'tyre change speedrun', 'fill it up', 'no wheel nut left behind',
  ]);
  add('pitFast', [
    'WHAT A STOP', 'the crew is HIM', 'formula one crew', 'that was instant', 'blink and you missed it', 'pit crew of the year',
    'speedrun pit stop', 'give the crew a raise', 'the tyres changed themselves', 'that crew had their coffee', 'elite pit stop',
  ]);
  add('pitOk', [
    'decent stop', 'solid stop', 'not bad not bad', 'acceptable pit stop', 'that\'ll do', 'clean stop, no drama', 'average crew experience',
  ]);
  add('pitSlow', [
    'were they making a sandwich', 'slowest pit stop in history', 'the crew fell asleep', 'did they change the engine too',
    'I aged during that stop', 'they forgot a wheel didn\'t they', 'the crew is on lunch break', 'that stop had an intermission',
    'he could have walked there faster', 'pit crew was doing a tiktok', 'that was a whole season', 'bring snacks next time',
  ]);
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });
