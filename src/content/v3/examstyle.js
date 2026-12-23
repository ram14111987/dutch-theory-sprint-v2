// Mock exam 5. Original questions built the way the public CBR samples work: one short question, two or three
// brief answers, and often two nearly equal situations where one detail decides. The white car is the candidate.
import { ordQ, priQ } from './questions.js';
export const STYLE = [];
const J = (o) => ({ J: { ...o, me: o.me + ' own' } }), B = (o) => ({ B: { ...o, w: 1 } }), R = (o) => ({ R: { ...o, w: 1 } }), P = (o) => ({ P: o }), S = (...c) => ({ S: c }), A = (a) => ({ A: a });
let n = 0;
const add = (o) => STYLE.push({ id: 'x5-' + String(++n).padStart(2, '0'), ...o });
const q = (sk, t, [ok, ...no], why, v) => add({ sk, k: 'one', t, a: [ok, ...no], ok: [0], why, v });
const yn = (sk, t, yes, why, v) => add({ sk, k: 'one', yn: 1, t, a: ['Yes', 'No'], ok: [yes ? 0 : 1], why, v });
const num = (sk, t, x, unit, why, v) => add({ sk, k: 'num', t, n: x, unit, why, v });
// ans: A, B, both or neither. third: the last option on screen
const ab = (sk, t, ans, why, x, y, w = 'in situation', third = ans === 'neither' ? 'neither' : 'both') => { const pl = w.startsWith('in ') ? w + 's' : w + 's';
  add({ sk, k: 'one', fix: 1, t, a: [`only ${w} A`, `only ${w} B`, third === 'both' ? `${pl} A and B` : `${w.replace(/ .*/, '')} neither of them`], ok: [{ A: 0, B: 1 }[ans] ?? 2], why, v: { AB: [x, y] } }); };
// the priority rules engine decides the answer
const abPri = (sk, t, why, j1, j2) => { const y = [j1, j2].map((j) => priQ(sk, j).ok[0] === 0); ab(sk, t, y[0] && y[1] ? 'both' : y[0] ? 'A' : y[1] ? 'B' : 'neither', why, J(j1), J(j2)); };
const ord = (sk, j) => { const o = ordQ(sk, { ...j, me: j.me + ' own', nb: 1 }); add({ ...o, pic: 1, t: 'What is the correct order? Tap 1, 2 and 3 in the picture.' }); };

// use of the road
ab('stop', 'Where may you stop briefly to unload a heavy box?', 'A', 'One stripe bans parking only, and unloading straight away is not parking. Two stripes ban stopping.', S('E1'), S('E2'), 'at sign');
ab('lane', 'In which situation may you cross the line to overtake the tractor?', 'B', 'Look at the line nearest to you. In B it is broken. In A it is solid.', P({ own: '.14 1.8', mid: 0, ln: [[-0.56, '-'], [-0.44, '|']], o: ['tractor 0 3 green'] }), P({ own: '.14 1.8', mid: 0, ln: [[-0.56, '|'], [-0.44, '-']], o: ['tractor 0 3 green'] }));
ab('lane', 'In which situation may you use the red cycle lane if you hinder nobody?', 'B', 'With a broken line you may use the cycle lane without hindering cyclists. A solid line closes it to cars.', P({ bg: 'town', own: '.14 1.8', cyc: 1, ln: [[0.5, '|']], o: ['front -1 3 red'] }), P({ bg: 'town', own: '.14 1.8', cyc: 1, ln: [[0.5, '-']], o: ['front -1 3 red'] }));
ab('speed', 'No other speed is shown. On which road is 100 km/h the maximum?', 'B', 'Sign B is an autoweg: 100 km/h. Sign A is a motorway: 130 km/h unless signs show less.', S('G1'), S('G3'), 'on road');
ab('overtake', 'In which situation may you pass the red car on the right?', 'A', 'In A the car has moved left and indicates left, so you may pass on the right. In B it is just driving slowly in the left lane, and there is no queue.', R({ l: 'd-u_uk', me: '2 320', o: ['1 170 car red L still'] }), R({ l: 'u-u|h', me: '1 320', o: ['0 170 car red'] }));
yn('stop', 'You have just passed the zebra and stop 3 metres after it. Is this allowed?', false, 'You must stay 5 metres away from a zebra, before it and after it.', R({ l: 'd-uk', z: 290, me: '1 225' }));
yn('park', 'The sign stands on the right side of the road. May you park on the left side?', true, 'A no-parking sign only counts for the side of the road where it stands. In the Netherlands you may park facing the traffic.', P({ bg: 'town', own: '.14 1.8', s: ['E1 .8 2.4'] }));
yn('stop', 'May you stop here to let your passenger get out?', true, 'At a bus stop you may stop only to let passengers get in or out straight away.', P({ bg: 'town', own: '.25 1.7 R', s: ['L3 .8 2.3'] }));
yn('zone', 'You arrive in the blue zone at 14:02 and set your disc like this. Is this correct?', true, 'You may round up to the next half hour. After 14:02 that is 14:30.', A('disc:14:30'));
num('adapt', 'What is the smallest safe gap to the car ahead in good weather?', 2, 'seconds', 'Two seconds is the rule in good weather. In rain or fog you need more.', P({ o: ['car 0 3 red'], v: 80 }));

// priority
abPri('turn', 'In which situation must you let the cyclist go first?', 'In A the cyclist goes straight on along your road. In B the cyclist makes the long turn and waits for your short turn.', { me: 'SE', o: ['SN bike'] }, { me: 'SE', o: ['NE bike'] });
abPri('right', 'In which situation must you let the red car go first?', 'In B the red car comes from an unpaved road and must wait. In A both roads are paved, so traffic from the right goes first.', { me: 'SN', o: ['EW car red'] }, { me: 'SN', un: 'E', o: ['EW car red'] });
abPri('tram', 'In which situation must you let the tram go first?', 'Without priority signs a tram always goes first: from the left, and also when it turns off in front of you.', { me: 'SN', tr: 'E', o: ['WE tram'] }, { me: 'SN', tr: 'N', o: ['NE tram'] });
abPri('ped', 'In which situation must you let the pedestrian cross?', 'Look at the white cane in B. A blind pedestrian always goes first. In A there is no zebra and you do not turn off, so the pedestrian waits.', { me: 'SN', o: ['NR ped'] }, { me: 'SN', o: ['NR blind orange'] });
ord('turn', { me: 'SW', o: ['NS bike', 'EW car red'] });
ord('sharks', { me: 'SE', gw: 'NS', o: ['WE car red', 'NE bike'] });
add({ sk: 'turn', k: 'tap', t: 'Who must you let go first? Tap the road user.', n: 1, why: 'The yellow van makes the short turn and goes before your long turn. The red car has shark teeth and waits.', v: J({ me: 'SW', gw: 'EW', o: ['NW van yellow', 'EW car red'] }) });
abPri('emerg', 'In which situation must you let the police car go first?', 'You are on the priority road. Only blue lights and siren together make it a priority vehicle, as in A.', { me: 'SN', gw: 'EW', o: ['WE police white siren'] }, { me: 'SN', gw: 'EW', o: ['WE police'] });
ab('round', 'You leave the roundabout. Where must you let the cyclist go first?', 'B', 'In A the shark teeth are on the cycle path, so the cyclist waits. In B there are none, and the cyclist goes straight on.', B({ cyc: 1, cgw: 1, me: 'out', o: ['312 bike'] }), B({ cyc: 1, me: 'out', o: ['312 bike'] }));
ab('manoeuvre', 'In which situation must you let the red car go first?', 'A', 'In B the pavement runs on across the side road. That is an exit, so the red car waits.', J({ me: 'SN', arms: 'NES', o: ['EW car red'] }), J({ me: 'SN', arms: 'NES', exit: 'E', o: ['EW car red'] }));

// special roads
ab('motor', 'In which situation may you use the lane on the right?', 'neither', 'A rush-hour lane is open only with a green arrow. In A there is no sign, so it is a hard shoulder. In B the red cross closes it.', R({ l: 'u-u|u', me: '1 320', m: ['100r', '100r', ''], o: ['0 170 car red'] }), R({ l: 'u-u|u', me: '1 320', m: ['100r', '100r', 'X'], o: ['0 170 car red'] }));
ab('motor', 'On which road may you ride a moped?', 'neither', 'Mopeds may not use a motorway or an autoweg.', S('G3'), S('G1'), 'on road');
ab('rail', 'In which situation may you drive onto the crossing?', 'A', 'You may only drive on if you can clear the tracks completely. In B there is no room behind the red car.', R({ l: 'd-u', rail: 215, me: '1 300', o: ['1 50 car red still'] }), R({ l: 'd-u', rail: 215, me: '1 300', o: ['1 155 car red still', '1 90 car white still'] }));
num('motor', 'How fast must a vehicle be able to drive to be allowed on this road?', 50, 'km/h', 'This is an autoweg: at least 50 km/h. For a motorway it is 60 km/h.', S('G3'));
ab('turnback', 'In which situation may you turn round here?', 'neither', 'In A the line is solid. In B the line nearest to you is solid. You may not cross it in either situation.', P({ own: '.14 1.8 L', mid: 0, ln: [[-0.5, '|']] }), P({ own: '.14 1.8 L', mid: 0, ln: [[-0.56, '-'], [-0.44, '|']] }));
q('merge', 'The left lane is free. What is the best thing to do?', ['move to the left lane', 'brake firmly', 'speed up and stay in this lane'], 'You make room for the lorry that wants to join. You do not have to, but it is the safest choice here.', P({ bg: 'mway', lanes: [-1.5, -0.5, 0.5, 1.5], cl: 3, o: ['truck 1 2.6 white L f:1.2,3.4'], v: 100 }));
yn('manoeuvre', 'You leave a parking space. The red car is driving too fast. Must you still let it go first?', true, 'Pulling away is a special manoeuvre. You let all other traffic go first, whatever its speed.', R({ l: 'kd-upk', me: '3 170', o: ['2 330 car red'] }));

// safe driving
ab('light', 'It is foggy. In which situation may you use the rear fog light?', 'B', 'The rear fog light is allowed only when you can see less than 50 metres.', A('fog:80q'), A('fog:40q'));
yn('belt', 'Your daughter is nine years old and 1.40 metres tall. Must she use a child seat?', false, 'Height decides, not age. From 1.35 metres a normal seat belt is enough.', A('belt'));
yn('breakdown', 'You have broken down on the hard shoulder and your hazard lights work. Must you also place a warning triangle?', false, 'With working hazard lights the triangle is not compulsory. On a motorway, wait behind the barrier.', R({ l: 'u-u|h', me: '2 240', o: ['0 110 car red', '1 340 truck white'] }));
q('weather', 'What is the most important advantage of ABS?', ['you can keep steering while you brake hard', 'your braking distance is always shorter', 'your car can no longer skid'], 'ABS keeps the wheels from locking, so you can still steer. The braking distance is not always shorter.', A('lamp:abs'));
q('breakdown', 'The traffic ahead slows down for a queue. What is best?', ['brake and switch on your hazard lights', 'move quickly to the left lane', 'only release the accelerator'], 'The gap closes fast, so you must brake. Hazard lights warn the traffic behind you.', P({ bg: 'mway', lanes: [-2.5, -1.5, -0.5, 0.5], cl: 4, o: ['car 0 2.7 red brake f:0,6', 'car -1 3.2 white brake f:-1,6.5', 'truck 0 4.6 yellow f:0,8'], v: 100 }));

// signs
ab('prohibit', 'You ride a motorcycle. Where may you ride on?', 'A', 'Sign A is for motor vehicles with more than two wheels. Sign B is for all motor vehicles, so also for motorcycles.', S('C6'), S('C12'), 'at sign');
ab('prohibit', 'Where must you wait for oncoming traffic?', 'B', 'The red arrow is the one that waits. In B that is your direction. In A oncoming traffic waits.', S('F6'), S('F5'), 'at sign');
add({ sk: 'prohibit', k: 'multi', fix: 1, t: 'More than one answer can be right. Where may you not drive in with a car?', a: ['at sign A', 'at sign B', 'at sign C', 'at sign D'], ok: [1, 3], why: 'B is closed to all motor vehicles and D is a one-way road closed from this side. A is only for cyclists and C only for lorries.', v: { S: ['C14', 'C12', 'C7', 'C2'], lt: 1 } });
ab('warnings', 'You reach the junction. Where must you let traffic from the right go first?', 'B', 'Sign A gives you priority. Sign B only warns of a dangerous junction, so the basic rule counts.', S('B3'), S('J8'), 'at sign');
ab('info', 'You are outside a built-up area. Where may you drive 60 km/h?', 'B', 'Sign A is a maximum. Sign B is only advice.', S('A1'), S('A4'), 'at sign');
ab('officer', 'You see the officer from the front. In which situation must you stop?', 'both', 'In A traffic from the front and from behind stops. In B everybody stops.', A('off_side'), A('off_up'));
ab('lightsig', 'In which situation must you give way because of the shark teeth?', 'A', 'In A the flashing yellow light does not control the traffic, so the shark teeth count. In B the green light counts.', P({ bg: 'town', tl: 'y*', tz: 2.1, st: 1.7, nm: 1, v: 30 }), P({ bg: 'town', tl: 'g', tz: 2.1, st: 1.7, nm: 1, v: 30 }));
ab('orders', 'Where must a cyclist use the cycle path?', 'A', 'The round sign is an order. The rectangular sign marks an optional path.', S('G11'), S('G13'), 'at sign');

// responsible
q('hazard', 'What is the biggest danger here?', ['a child who runs after the ball', 'the van that may drive away', 'the ball under your car'], 'A ball on the road often means a child follows. The van hides the pavement, so brake straight away.', P({ bg: 'town', mid: 0, cl: 3, o: ['van .55 2.6 white', 'car .55 3.8 red', 'ball -.05 1.9 white f:.7,2.8'], v: 30 }));
yn('hazard', 'Is it necessary to slow down for the oncoming car?', false, 'You have a good view, the oncoming car stays in its own lane and nobody is near the road. You carry on and keep looking.', P({ cl: 4, o: ['front -1 2.6 red f:-1,9'], v: 70 }));
yn('alcohol', 'You got your first licence four years ago. You have 0.3 promille of alcohol in your blood. May you drive?', false, 'During the first five years the limit is 0.2 promille.', A('alc:1'));
add({ sk: 'eco', k: 'multi', t: 'More than one answer can be right. What makes your car use more energy?', a: ['an empty roof box', 'open windows at high speed', 'rolling towards a red light in gear'], ok: [0, 1], why: 'A roof box and open windows cause more air resistance. Rolling in gear saves energy.', v: A('roof') });

// legislation
yn('licence', 'This minibus has nine passenger seats besides the driver. May you drive it with licence B?', false, 'Licence B allows at most eight passenger seats besides the driver.', P({ bg: 'town', o: ['van 0 2.4 white'], v: 0 }));
yn('register', 'You hit a tree. Does the compulsory WA insurance pay for the damage to your own car?', false, 'WA pays only for damage you cause to others.', P({ o: ['tree .8 2.2', 'cone .3 1.9'], v: 0 }));
yn('register', 'Your petrol car is five years old. Must it have a valid APK?', true, 'A petrol car has its first APK after four years.', A('keken'));

// vehicle
ab('tyres', 'Which tyre had too little air?', 'A', 'Too little air wears the edges, as in A. Too much air wears the middle, as in B.', A('tyre1:L'), A('tyre1:M'), 'tyre');
ab('dash', 'At which light must you stop as soon as it is safe?', 'B', 'Red means stop as soon as it is safe. Yellow means have it checked soon.', A('lamp:eng'), A('lamp:oil'), 'at light');
ab('load', 'The numbers are the maximum permitted masses. Which combination may you drive with licence B?', 'both', 'In A they are 3,500 kg together. In B the trailer is not above 750 kg, and that is always allowed.', A('trail:2000 kg,1500 kg'), A('trail:3000 kg,750 kg'), 'combination');
