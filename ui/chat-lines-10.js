// Original chat reactions to your music (Spotify or any player): new songs, skips, pauses, fake song
// requests and general vibes. {title} and {artist} are filled in with what's actually playing.
// Merged into CHAT_LINES without duplicates; templates go to CHAT_GEN.musicTemplates.
(function (add) {
  add('songChange', [
    'W song', 'L song', 'oh this one is a banger', 'who put this on', 'SKIP', 'no skip, this goes hard', 'certified banger alert',
    'the aux has been taken', 'new song just dropped (into the playlist)', 'vibe check passed', 'vibe check FAILED', 'tune', 'TUNE',
    'turn it up', 'volume up chat', 'this song goes hard in sector 2', 'perfect qualifying music', 'perfect crashing music', 'this is the overtake song',
    'he is about to lock in, I can feel it', 'the music choice is elite today', 'who is the DJ, I want to speak to them', 'DJ iBrainrot cooking',
    'chat rate this song 1-10', '10/10', '7/10 song, 11/10 vibes', '3/10 skip it', 'aura +500 for this song', 'aura -200 for this song',
    'add to playlist IMMEDIATELY', 'this playlist is unhinged and I love it', 'what genre is this', 'genre: brainrot', 'genre: send it',
    'is this the race music or the crash music', 'my ears say yes', 'my ears say no', 'this song has main character energy', 'NPC song',
    'the song changed and so did my mood', 'new song new me', 'lap times about to improve with this one', 'he drives faster to this song I swear',
    'the bass in this one is illegal', 'this beat is going to cause an incident', 'tyres warming up to this song', 'pit crew vibing to this',
    'the pace car is bopping its head', 'race control approves this song', 'stewards investigating this song', 'nobody skip please', 'skip skip skip',
    'banger after banger', 'playlist on shuffle and it is choosing violence', 'shuffle said lock in', 'shuffle said nap time', 'what a transition',
    'the transition was smooth like his lines (not)', 'this song is pure sim racing energy', 'this is a night race song', 'this is a rain race song',
    'this song makes me want to buy a wheel', 'this song makes me want to sell my wheel', 'apex music', 'kerb hopping music', 'mid-corner music',
    'chat we are vibing', 'chat is vibing harder than the car', 'everybody clap', 'everybody headbang', 'everybody pretend you know this song',
    'I know every word of this (I don\'t)', 'my mom would like this one', 'my dad would hate this one', 'this song is older than my rig', 'this song is newer than my PC',
    'the algorithm is cooking', 'the algorithm is lost', 'spotify wrapped is going to be wild this year', 'he will not admit how many times he played this',
    'song of the stream', 'song of the year', 'song of the lap', 'song of the stint', 'clip it with this music', 'this song + this overlay = peak',
    'the subway surfers guy is dancing to this', 'the marbles are racing to the beat', 'the plinko balls approve', 'even the soap is vibing',
    'my brain cells are dancing (both of them)', 'listening with my eyes closed (I am not driving)', 'he better not crash during the drop',
    'the drop is coming, hold on', 'wait for the drop', 'THE DROP', 'that drop was weaker than his braking', 'this intro is long like a safety car period',
    'music check: passed', 'sound engineer give this man a raise', 'the speakers are crying', 'headphones users we eating', 'speaker users we suffering',
    'this one is for the clean lap', 'this one is for the comeback', 'this one is for the haters', 'this one is for the pit crew', 'dedicating this song to turn 1',
    'chat what do we think', 'chat be honest', 'chat stop lying this is mid', 'chat stop lying this is fire', 'it is giving road trip', 'it is giving final lap',
  ]);
  add('songSkip', [
    'SKIPPED lmao', 'skipped faster than his brake point', 'that song did not even get a chance', 'rest in peace to that song', 'he said NOPE',
    'skip speedrun', 'the skip button is getting a workout', 'not even 30 seconds', 'song got lapped', 'black flag for that song', 'song disqualified',
    'that song got the blue flag', 'that song hit the wall', 'next next next', 'DJ is panicking', 'skip skip skip skip', 'the shuffle is fighting him',
    'that song was a DNF', 'unlucky song', 'the song owed him money', 'he skipped my favourite song', 'I liked that one :(', 'skipping like a stone on a lake',
    'commitment issues with songs', 'he can commit to a corner but not a song', 'one more skip and I call the stewards', 'pit stop for the playlist',
    'shuffle roulette', 'the skip was cleaner than his last lap', 'song got the meatball flag',
  ]);
  add('sameArtist', [
    'same artist again lol', 'he only listens to one artist', 'fan behaviour', 'certified superfan', 'the playlist is just this artist isn\'t it',
    'artist marathon', 'is this a concert now', 'again??', 'consistency king', 'loyalty', 'stan behaviour detected', 'one artist stint',
    'he has this artist on repeat', 'no other artists exist apparently', 'dedication', 'monogamous music taste', 'the artist should sponsor this stream',
    'double stint same artist', 'back to back', 'the same artist pulled a second stint',
  ]);
  add('musicPause', [
    'who paused the music', 'MUSIC STOPPED', 'it got so quiet', 'awkward silence', 'the silence is deafening', 'turn it back on', 'music please',
    'he needs to focus, respect', 'locked in mode: no music', 'the vibes left the building', 'pause = he is about to do something serious',
    'silence before the storm', 'I can hear the engine now', 'engine ASMR time', 'the DJ went on a break', 'DJ fell asleep', 'no music = no aura',
    'bring the music back', 'quiet stint', 'library mode activated', 'shh he is concentrating', 'did the internet die', 'music paused, chat panic',
    'it\'s too quiet... suspicious', 'now I can hear myself think. I don\'t like it',
  ]);
  add('musicResume', [
    'WE ARE BACK', 'music is back', 'vibes restored', 'the DJ returned', 'and we are vibing again', 'YESSS', 'the silence is over', 'finally',
    'aura restored', 'music back, lap times down', 'resume the vibes', 'back to the banger', 'unpaused and unhinged', 'the beat drops back in',
    'chat can breathe again', 'he missed the music too', 'the party is back on', 'okay NOW we race', 'music on, brain off', 'thank you DJ',
    'restart restart', 'green flag for the music', 'music: green green green', 'we survived the silence', 'back on the playlist',
  ]);
  add('songRequest', [
    '!sr eurobeat but faster', '!sr the pit lane elevator music extended', '!sr 10 hours of rev limiter', '!sr something for turn one',
    '!sr anything but this', '!sr the song from the loading screen', '!sr caution period lullaby', '!sr phonk for the last lap',
    '!sr lofi beats to crash to', '!sr the plinko song', '!sr marble race anthem', '!sr subway surfers theme but metal', '!sr apex predator remix',
    '!sr song for getting lapped', '!sr victory music pls', '!sr sad violin for the incident', '!sr hype music final lap', '!sr drum and bass for qualifying',
    '!sr synthwave night drive', '!sr music to save fuel to', '!sr the meatball flag song', '!sr chill music he is stressed', '!sr music that makes him faster',
    '!sr 8-bit victory theme', '!sr cafe jazz for the pit stop', '!sr the slowest song ever for the safety car', '!sr airhorn remix',
    '!sr the song from my dream', '!sr surprise me', '!sr whatever the pace car listens to', '!sr bass boosted grass noises', '!sr opera for the crash',
    '!sr something with a key change', '!sr the 3am playlist', '!sr kazoo cover of anything', '!sr music for being on the limiter',
    '!sr the overtake song again', '!sr a song for the pit crew', '!sr ambient tyre squeal', '!sr anything with cowbell', '!sr the comeback arc theme',
    'song request: something with more bass', 'requesting a banger for the restart', 'can we get a song request queue', 'mods add song requests pls',
  ]);
  add('songVibe', [
    'this song is carrying the stream', 'still vibing to this', 'the music is so good today', 'who made this playlist, I need it',
    'the song and the driving are in sync', 'he brakes on the beat', 'turned my volume up for this', 'background music elite', 'music 10/10 driving 6/10',
    'the beat matches the lap times', 'the music is louder than the engine', 'playlist link?', 'what is this song called', 'song name?',
    'the beat in this is insane', 'perfect music for chaos', 'perfect music for brainrot', 'this playlist goes hard', 'vibing in chat rn',
    'the music makes the crashes funnier', 'the music makes the overtakes cooler', 'head bopping in my chair', 'my cat is dancing to this',
    'music and racing, name a better duo', 'I came for the racing, I stayed for the music', 'is this the same song still', 'this song never ends and I love it',
    'okay this song is growing on me', 'not my genre but it works', 'the playlist knows what it is doing', 'music is the real MVP',
    'whoever chose this song, aura +1000', 'chat is a dance floor now', 'the overlay and the music are in sync', 'this is my study playlist now',
    'my neighbours can hear this', 'volume at 100 and it\'s still not enough', 'this song has a lot of aura', 'the vibes are immaculate',
    'peak sim racing content', 'he should race to this every time', 'save this playlist', 'this is the soundtrack of the season',
  ]);
  // Templates with the real song info.
  window.CHAT_GEN.musicTemplates = Array.from(new Set([...(window.CHAT_GEN.musicTemplates || []),
    '{title} goes hard', '{title} is a banger', '{title}?? taste', '{title} in sector 2 is crazy', '{title} = instant aura', 'not {title} again',
    '{title} is my whole personality', '{title} on the last lap would be insane', 'skip {title}', 'NO DON\'T SKIP {title}', '{title} hits different at 3am',
    'the fact that {title} is playing right now', '{title} during a race is a choice', '{title} and a clean lap, name a better duo',
    'I knew {title} would come on', 'who requested {title}', '{title} slaps', '{title} 10/10', '{title} 2/10 (I\'m lying it\'s a 10)',
    '{artist} fan detected', '{artist} on the stream?? W', '{artist} is the official iBrainrot artist now', '{artist} supremacy', 'we love {artist} in this chat',
    '{artist} carried this lap', '{artist} would be proud of that overtake', '{artist} would not be proud of that crash', 'more {artist} pls',
    '{artist} playlist incoming', 'chat say hi to {artist}', '{artist} > every other artist', 'how many {artist} songs does he have',
    '{artist} - {title}, legendary', '{title} by {artist} is pure brainrot fuel', '{artist} cooked with {title}', '{title} by {artist} goes with the subway surfers',
    'is {artist} in the chat?', '{artist} pls sponsor', 'first time hearing {artist}, I\'m a fan now', '{artist} music and sim racing, perfect',
    '{title} is the overtake song', '{title} is the crash song', '{title} is the pit stop song', '{title} for the restart pls',
    'adding {title} to my playlist', 'okay {title} is actually good', '{title} has more aura than the driver', '{title} is the reason he is fast',
    'chat {title} or {artist}\'s other stuff?', 'POV: {title} starts and you lock in', 'when {title} comes on everybody shuts up',
    '{title} on shuffle is a blessing', 'not {artist} again lmao', '{artist} back to back', 'he has {artist} on repeat',
  ]));
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });
