// Original chat lines for the newer race events. Merged into CHAT_LINES without duplicates.
(function (add) {
  add('alongside', [
    'SIDE BY SIDE', 'door to door', 'wheel to wheel', 'he\'s right there', 'car right next to him', 'don\'t blink', 'nobody blink',
    'hold your breath', 'holding my breath', 'tension', 'TENSION', 'the tension is unreal', 'my heart', 'heart rate 200',
    'suspense', 'thriller movie', 'edge of my seat', 'I\'m on the edge of my seat', 'popcorn moment', 'give him room', 'give him space',
    'careful careful', 'easy easy', 'steady hands', 'don\'t turn in', 'don\'t touch', 'no touching', 'keep it clean', 'respect the space',
    'battle!!', 'BATTLE', 'battle mode', 'duel', 'it\'s a duel', 'showdown', 'standoff', 'staring contest at 200 km/h',
    'who blinks first', 'who lifts first', 'chicken game', 'game of nerves', 'nerves of steel test', 'clean racing please',
    'spotter is screaming', 'car left car left', 'car right car right', 'still there still there', 'clear? not yet', 'NOT CLEAR',
    'this is the best part', 'proper racing', 'real racing right here', 'this is what we came for', 'peak racing', 'racing!!',
    'side by side for a whole lap?', 'they\'re glued together', 'magnets', 'twin cars', 'synchronized driving', 'mirror image',
    'he\'s defending', 'he\'s attacking', 'who\'s got the inside', 'who\'s got the line', 'line battle', 'drag race incoming',
    '👀👀👀', '😬😬😬', '😰', '🫣', 'I can\'t look', 'I have to look', 'peeking', 'chat is silent', 'chat holding its breath', '...',
  ]);

  add('whiteFlag', [
    'LAST LAP', 'last lap!!', 'white flag', 'WHITE FLAG', 'final lap', 'this is it', 'one more lap', 'one lap left', 'bring it home',
    'BRING IT HOME', 'lock in for one lap', 'last lap lock in', 'don\'t throw it away now', 'no mistakes', 'zero mistakes please',
    'pray', 'praying', '🙏🙏🙏', 'chat pray', 'everyone pray', 'final lap prayers', 'this is the moment', 'legacy lap',
    'last lap drama incoming', 'last lap chaos?', 'last lap lunge?', 'last lap divebomb incoming', 'protect the position',
    'defend like your life depends on it', 'attack or defend?', 'last chance', 'final chance', 'now or never', 'NOW OR NEVER',
    'everything on the line', 'all or nothing', 'final boss lap', 'boss music', 'cue the boss music', 'dramatic music please',
    'my hands are shaking', 'I can\'t handle this', 'I need to sit down (I am sitting)', 'chat is stressed', 'peak stress',
    'last lap nerves', 'just finish it', 'cross the line please', 'flag is right there', 'almost there', 'so close', 'nearly',
    'clean last lap please', 'no wall please', 'stay off the wall', 'avoid the wall', 'the wall is watching', 'the wall wants one more',
  ]);

  add('cleanStreak', [
    'CLEAN STREAK', 'COMBO', 'combo x5', 'clean combo', 'streak!', 'on a streak', 'hot streak', 'unstoppable', 'consistency king',
    'five clean laps!!', 'clean machine', 'flawless run', 'no mistakes in ages', 'perfect run', 'he\'s locked in fr', 'locked in mode',
    'zen master', 'calm and clean', 'safety rating farm', 'SR printer', 'SR going brrr', 'licence upgrade incoming', 'model driver',
    'clean king', 'the cleanest driver alive', 'not a single x', 'zero x streak', 'immaculate', 'pristine', 'spotless', 'surgical',
    'he\'s on autopilot', 'cruise control (fast)', 'metronome', 'like clockwork', 'tick tock clean', 'the streak continues',
    'don\'t jinx it', 'NOBODY JINX IT', 'chat don\'t jinx it', 'jinx incoming', 'shh don\'t say anything', 'knock on wood', '🪵',
    'streak in danger?', 'keep the combo alive', 'protect the streak', 'streak protector', 'streak goals', 'new streak record?',
  ]);

  add('milestone', [
    'lap milestone!', 'party time', '🎉🎉🎉', 'happy lap anniversary', 'another 10 laps', 'ten more laps done', 'progress!', 'milestone',
    'we made it this far', 'halfway?', 'how many left', 'still going', 'the journey continues', 'chapter complete', 'level complete',
    'checkpoint reached', 'checkpoint!', 'save point', 'autosave', 'game saved', 'progress saved', 'achievement: 10 laps', 'badge earned',
    'lap counter go up', 'number go up', 'laps laps laps', 'lap marathon', 'endurance king', 'still alive', 'survived 10 more laps',
    'confetti', 'throw confetti', '🎊', 'party horn', 'pop the cork (too early)', 'celebrate the small wins', 'small win', 'W lap count',
  ]);
})((k, arr) => { window.CHAT_LINES[k] = Array.from(new Set([...(window.CHAT_LINES[k] || []), ...arr])); });

// Live-data templates for the new events
Object.assign(window.CHAT_GEN.templates, {
  alongside: ['side by side for P{pos}', 'P{pos} on the line', 'battle for P{pos} 👀', 'P{pos} is not safe'],
  whiteFlag: ['last lap in P{pos}', 'P{pos} on the last lap, bring it home', 'one lap to keep P{pos}', 'P{pos} with {total}x, last lap'],
  cleanStreak: ['{laps} clean laps in a row', '{laps} lap streak 🔥', '{laps} clean laps, don\'t jinx it', 'streak: {laps}'],
  milestone: ['lap {lap}!!', 'lap {lap} party', '{lap} laps done', 'lap {lap} and still {total}x'],
});
