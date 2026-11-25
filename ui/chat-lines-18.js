// Final top-up of original lines and generator pieces. Merged without duplicates.
(function (add) {
  add('lostPosition', ['that one stung', 'that one hurt', 'that was personal', 'he took it personally', 'we take this personally', 'no hard feelings (hard feelings)',
    'rude but fair', 'fair but rude', 'clinical pass on him', 'he got picked off', 'picked off like a grape', 'easy prey', 'sitting duck', 'he was a target',
    'chat saw it coming', 'nobody saw it coming', 'the guy behind was faster all along', 'faster car behind, it was only a matter of time']);
  add('caution', ['caution flag waving', 'flags out', 'yellow flags everywhere', 'the marshals are busy', 'stop the race? no just yellow', 'neutralized',
    'the race is neutralized', 'race on pause', 'pause button pressed', 'everyone take five', 'tea and biscuits', 'a moment of calm', 'quiet laps',
    'formation behind the pace car', 'tidy line behind the pace car', 'keep it tidy under yellow', 'no passing under yellow', 'hold position',
    'positions frozen', 'freeze', 'ice age', 'the race is in the freezer', 'chill lap', 'chilly lap', 'frosty', 'calm waters', 'still waters',
    'brainrot window open', 'brainrot window is wide open', 'peak overlay time', 'the overlay is the race now', 'watch the reels chat', 'caution content',
    'caution = commercial break', 'and now a word from our sponsors (marbles)', 'commercial break', 'we will be right back', 'stay tuned', 'dont go anywhere']);
  add('green', ['and they are racing', 'racing resumes', 'action resumes', 'go go go again', 'push again', 'attack again', 'full gas', 'full power',
    'power on', 'throttle down', 'hammer down', 'gas gas gas', 'floor it', 'let it rip', 'unleash it', 'release the brakes', 'brakes off (not literally)',
    'the race is alive again', 'back to life', 'the field wakes up', 'everyone wakes up', 'alarm went off', 'rise and shine', 'good morning racing',
    'reels closed', 'marbles minimized', 'brainrot minimized', 'racing maximized', 'focus maximized', 'eyes on the road']);
  add('pitIn', ['pit road speed', 'watch the speed limit', 'pit stop time chat', 'into pit road', 'pit road we go', 'down pit road', 'service time', 'garage time']);
  add('checkered', ['and that is it', 'race in the bag', 'over and done', 'finish line crossed', 'crossed the line', 'across the line', 'line crossed', 'done deal']);
  add('bestLap', ['quickest lap so far', 'quickest of the day', 'he is flying now', 'lap time drop', 'massive improvement', 'huge improvement', 'step change',
    'big step forward', 'that lap was clean and quick', 'quick and tidy', 'quick quick quick', 'rapid', 'very rapid', 'blisteringly fast', 'blistering']);
  add('raceStart', ['and the race begins', 'the race has begun', 'start your engines', 'engines started', 'drivers ready', 'ready to rumble', 'let the games begin',
    'may the best driver win', 'may the aura be with you', 'good luck have chaos']);
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });

(function (G) {
  const more = (k, arr) => { G[k] = G[k] || []; for (const x of arr) if (!G[k].includes(x)) G[k].push(x); };
  const tpl = (type, arr) => { G.templates[type] = G.templates[type] || []; for (const x of arr) if (!G.templates[type].includes(x)) G.templates[type].push(x); };
  more('openers', ['so basically ', 'let me be honest ', 'can we agree ', 'wait wait wait ', 'okay hear this ', 'unpopular opinion: ', 'controversial: ',
    'just realised ', 'shower thought: ', 'daily reminder: ', 'random but ', 'I swear ', 'I think ', 'I feel like ']);
  more('subjects', ['the leader\'s gearbox', 'the car in P3', 'the lapped car', 'the fastest car on track', 'the slowest car on track', 'the pit wall',
    'the timing screen', 'the delta bar', 'the fuel calculator', 'the tyre temps', 'the weather', 'the track temperature', 'the sunset', 'the night sky',
    'the rain clouds', 'the safety rating', 'the iRating', 'the license']);
  more('predicates', ['is doing its best', 'is trying its hardest', 'is not trying at all', 'is speedrunning chaos', 'is the plot twist', 'is the villain',
    'is the hero', 'is the comic relief', 'is the side quest', 'is the final boss', 'is lowkey terrifying', 'is highkey adorable', 'is pure vibes',
    'is pure chaos', 'is pure brainrot', 'is pure aura', 'is the GOAT today', 'is the NPC today', 'is underperforming', 'is overperforming']);
  more('tails', [' I guess', ' or something', ' idk', ' probably', ' maybe']);
  more('replies', ['you cooked', 'you are cooking', 'let him cook', 'he cooked with that one', 'this is the one']);
  more('emotes', ['🥳', '😮', '🤣', '😬', '🫣', '😇', ';)', ':P']);
  tpl('lostPosition', ['P{pos}, we go again', 'P{pos} for now', 'P{pos} temporarily']);
  tpl('overtake', ['P{pos} and pushing', 'P{pos}, next please', 'P{pos} with style']);
  tpl('incident', ['{total}x and it is only lap {lap}', '{amount}x, ouch']);
  tpl('caution', ['yellow, P{pos}, lap {lap}', 'lap {lap}: brainrot time']);
  more('musicTemplates', ['{title} on repeat please', '{title} again later please', 'saving {title} for the victory lap', '{title} is a racing song now',
    '{artist} is now part of the team', 'the {artist} stint', '{title} by {artist} for the restart', '{title} supremacy']);
})(window.CHAT_GEN);
