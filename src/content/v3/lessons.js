// 46 bite-sized lessons in the 8 topics of the CBR exam plan for category B.
// L(skill, topic, title, cards, abroad, terms). Each card: [heading, text, scene]
export const TOPICS = [
  { id: 'use', name: 'Use of the road', nl: 'Gebruik van de weg', q: 10, sign: 'A1' },
  { id: 'prio', name: 'Priority and giving way', nl: 'Voorrang en voor laten gaan', q: 10, sign: 'B6' },
  { id: 'special', name: 'Special roads and manoeuvres', nl: 'Bijzondere wegen en manoeuvres', q: 7, sign: 'G1' },
  { id: 'safe', name: 'Safe driving and emergencies', nl: 'Veilig rijden en noodsituaties', q: 5, sign: 'J37' },
  { id: 'signs', name: 'Signs and instructions', nl: 'Verkeerstekens en aanwijzingen', q: 8, sign: 'J21' },
  { id: 'resp', name: 'Responsible and eco driving', nl: 'Verantwoord en milieubewust rijden', q: 4, sign: 'C22e' },
  { id: 'law', name: 'Legislation', nl: 'Wetgeving', q: 3, sign: 'E9' },
  { id: 'vehicle', name: 'Vehicle knowledge', nl: 'Voertuigkennis', q: 3, sign: 'E8c' },
];
const J = (o) => ({ J: o }), B = (o) => ({ B: o }), R = (o) => ({ R: o }), P = (o) => ({ P: o }), S = (...c) => ({ S: c }), A = (a) => ({ A: a });
export const LESSONS = [];
const L = (id, topic, title, cards, abroad, terms) => LESSONS.push({ id, topic, title, cards: cards.map(([h, t, v]) => ({ h, t, v })), abroad, terms });

// ---------- Use of the road
L('pos', 'use', 'Your place on the road', [
  ['Keep right', 'Always drive as far to the right as you reasonably can. This also counts on an empty road with several lanes: use the left lanes only to overtake or to turn left.', R({ l: 'u-u-u|h', me: '2 280', o: ['0 90 car red', '1 170 truck white'] })],
  ['Who belongs where', 'Cars use the carriageway. Cyclists use the cycle path if there is one, and otherwise the carriageway. Pedestrians use the pavement or footpath.', R({ l: 'd-uck', me: '1 290', o: ['2 170 bike', '3 110 ped orange'] })],
  ['Moving across for a turn', 'Before you turn left, check mirrors and blind spot, indicate, and move towards the centre line. For a right turn, move to the right. This early move is called voorsorteren.', J({ me: 'SW', o: [] })],
], 'If you learned to drive on the left, practise the picture above until it feels automatic: keep right, overtake left.', [['rijbaan', 'carriageway'], ['voorsorteren', 'getting in lane early']]);
L('lane', 'use', 'Lane lines and cycle lanes', [
  ['Broken or solid', 'You may cross a broken line if it is safe. You may not cross a solid line. If there are two lines side by side, the line nearest to you decides.', R({ l: 'd[u', me: '1 300', o: ['1 120 tractor'] })],
  ['Cycle lane with a broken line', 'A lane with a bicycle symbol and a broken line may be used by cars, but only if you do not hinder cyclists.', R({ l: 'd-u-c', me: '1 300', o: ['2 150 bike'] })],
  ['Cycle lane with a solid line', 'With a solid line you must stay out of the cycle lane. You may never stop in a cycle lane or on the road beside it.', R({ l: 'd-u|c', me: '1 300', o: ['2 150 bike'] })],
  ['Lanes marked BUS or LIJNBUS', 'LIJNBUS is only for scheduled buses. BUS is for all buses. Trams may be on both. Cars must stay out, even when the lane is empty.', R({ l: 'd-u|b', me: '1 300', bt: 'BUS' })],
], 'A red strip without a bicycle symbol has no legal status in the Netherlands. Cyclists still use it, so treat it with care.', [['fietsstrook', 'cycle lane'], ['doorgetrokken streep', 'solid line']]);
L('speed', 'use', 'Speed limits', [
  ['Four numbers to know', '50 in built-up areas, 80 outside, 100 on an autoweg, and 130 on a motorway. On almost all motorways signs lower this to 100 between 6:00 and 19:00.', A('speeds')],
  ['Slower places', 'In an erf the maximum is 15 km/h. A 30 zone applies to every street in the zone until the end sign. A car with a trailer up to 3,500 kg may drive 90 on motorways and autowegen.', A('speeds2')],
  ['A place name is a speed sign', 'The blue sign with a town name starts the built-up area, so 50 km/h applies from there. The same sign with a red line ends it.', S('H1', 'H2')],
  ['When limits conflict', 'If two limits apply at once, the lowest one counts. A number on a blue square is only advice.', S('A1', 'A4')],
], 'The limits often change with the time of day. Read the small plate under the sign as well.', [['maximumsnelheid', 'speed limit'], ['adviessnelheid', 'advisory speed'], ['bebouwde kom', 'built-up area']]);
L('adapt', 'use', 'Distance and stopping', [
  ['The two-second rule', 'Keep at least two seconds behind the vehicle ahead. In rain, mist or behind a vehicle you cannot see past, keep much more.', A('gap:2')],
  ['Stopping = reacting + braking', 'An alert driver needs about one second to react. At 50 km/h you travel about 14 metres before you even touch the brake.', A('stop:50,80')],
  ['Double speed, four times the braking', 'When your speed doubles, your reaction distance doubles, but your braking distance becomes four times as long.', A('stop:50,100')],
  ['Stop within what you can see', 'You must always be able to stop within the distance that you can see and that is clear. In mist or before a bend, that can be far below the limit.', P({ sky: 'fog', o: ['car 0 3 red brake'], v: 40 })],
], 'The limit is a maximum, not a target. Exam questions often want a lower speed than the sign allows.', [['remweg', 'braking distance'], ['stopafstand', 'stopping distance']]);
L('overtake', 'use', 'Overtaking', [
  ['Overtake on the left', 'Overtaking is done on the left. Check that nobody is overtaking you, indicate, keep good side distance, and move back to the right.', R({ l: 'd-u', me: '1 320 L', o: ['1 180 tractor'] })],
  ['When you may pass on the right', 'You may pass on the right when a driver ahead has moved left and indicates left, when traffic is in queues, and when you are right of a line of broad blocks.', R({ l: 'd-u+u', me: '2 280', o: ['1 170 car red', '1 90 car white', '1 260 van grey'] })],
  ['Never at a zebra', 'Never overtake a vehicle just before or on a pedestrian crossing. It may be hiding someone who is crossing.', R({ l: 'ku-uk', z: 120, me: '2 300', o: ['1 200 van white still', '1.6 137 ped orange right'] })],
  ['The no-overtaking sign', 'With this sign motor vehicles may not overtake each other. You may still overtake a cyclist or a moped if there is room and no solid line.', S('F1', 'F2')],
], 'Leave cyclists plenty of side space. About 1.5 metres is the usual advice, and dense cycle traffic makes this a common exam topic.', [['inhalen', 'overtaking'], ['inhaalverbod', 'no overtaking']]);
L('stop', 'use', 'Where you may not stop', [
  ['Stopping is not parking', 'Letting someone in or out, or loading goods straight away, counts as stopping. Standing still any longer is parking.', R({ l: 'd-uk', me: '1 240', o: ['2 200 ped orange'] })],
  ['No stopping here', 'Do not stop on a junction, a level crossing, a cycle lane or the road beside it, in a tunnel, beside a bus lane, or on a zebra and within 5 metres of it.', R({ l: 'd-uk', z: 90, me: '1 230', x: '<path d="M300 128V205M292 128h16M292 205h16" stroke="#d3121d" stroke-width="4"/><text x="312" y="172" font-size="20" font-weight="800" fill="#16181d">5 m</text>' })],
  ['Solid yellow line', 'A solid yellow line at the edge means no stopping. A broken yellow line means no parking.', R({ l: 'd-uyk', me: '1 260' })],
  ['Bus stops', 'Keep the marked area at a bus stop free. Without markings, stay 12 metres away from the sign on both sides. You may only stop there to let passengers in or out.', R({ l: 'd-uk', me: '1 300', s: [['L3', 300, 120, 0.5]], o: ['1 130 bus'] })],
], null, [['stilstaan', 'stopping'], ['verboden stil te staan', 'no stopping']]);
L('park', 'use', 'Where you may not park', [
  ['Five metres from a junction', 'Do not park within 5 metres of a junction. Others need to see past you.', J({ me: 'SN', o: [], x: '<g transform="translate(236 300)"><rect x="-11" y="-20" width="22" height="42" rx="6" fill="#d9232e" stroke="#0005"/></g><path d="M262 250V280M255 250h14M255 280h14" stroke="#d3121d" stroke-width="4"/><text x="276" y="272" font-size="18" font-weight="800" fill="#16181d">5 m</text>' })],
  ['Other forbidden places', 'Do not park in front of a driveway, double-parked, in a loading bay, along a broken yellow line, or on the carriageway of a priority road outside a built-up area.', R({ l: 'd-uYk', me: '1 260' })],
  ['One stripe or two', 'One red stripe: no parking. Two red stripes: no stopping. The signs count for the side of the road where they stand.', S('E1', 'E2')],
  ['Which way round?', 'You may park on either side of a two-way road, so also facing the traffic. Pulling in and out still means giving way to everyone.', R({ l: 'kpd-upk', me: '3 260', o: ['1 200 car red still flip', '4 160 car white still'] })],
], 'In many countries you must park facing the direction of traffic. In the Netherlands you do not have to.', [['parkeren', 'parking'], ['uitrit', 'driveway or exit']]);
L('zone', 'use', 'Blue zones and special bays', [
  ['Blue zone', 'In a blue zone you may only park in marked bays. Bays with a blue line need a parking disc behind the windscreen.', S('E10')],
  ['Setting the disc', 'Set the disc to your arrival time. You may round it up to the next half hour. Arrive at 14:08 and you set it to 14:30.', A('disc:14:30')],
  ['Bays for one group', 'Read the plate under the P. The bay is only for that group: disabled permit holders, permit holders, or electric cars that are charging.', S('E6', 'E9', 'E8c')],
  ['Loading bay', 'You may not park in a loading bay. It is only for loading or unloading goods straight away.', S('E7')],
], null, [['parkeerschijf', 'parking disc'], ['vergunninghouders', 'permit holders'], ['laden en lossen', 'loading and unloading']]);

// ---------- Priority
L('right', 'prio', 'Traffic from the right goes first', [
  ['No signs? Look right', 'At a junction without priority signs or lights, drivers from the right go first. The size of the road does not matter.', J({ me: 'SN', o: ['EW car red'] })],
  ['Cyclists are drivers too', 'A cyclist from the right also goes first. So do a moped rider and a horse rider. Pedestrians are not drivers, so this rule is not for them.', J({ me: 'SN', o: ['EW bike'] })],
  ['Traffic from the left waits', 'You go before traffic from your left at an equal junction. Check that they really stop.', J({ me: 'SN', o: ['WE car yellow'] })],
  ['Paved before unpaved', 'A driver on an unpaved road gives way to drivers on a paved road, even when coming from the right.', J({ me: 'SN', un: 'E', o: ['EW tractor'] })],
], 'Giving way to a bicycle from the right surprises many drivers from abroad. It is one of the most tested rules.', [['voorrang', 'priority'], ['gelijkwaardig kruispunt', 'junction of equal roads'], ['onverharde weg', 'unpaved road']]);
L('sharks', 'prio', 'Priority roads and shark teeth', [
  ['Shark teeth', 'White triangles on the road that point at you mean: give way to all drivers on the crossing road, from the left and the right.', J({ me: 'SN', gw: 'NS', o: ['WE car red', 'EW bike'] })],
  ['Stop sign', 'At this sign you must stop completely, even if the road looks empty. Then you give way.', S('B7', 'B6')],
  ['Your road has priority', 'The yellow diamond means you are on a priority road. A triangle with a thick arrow gives you priority at the next junction only.', S('B1', 'B3', 'B5')],
  ['Two drivers facing shark teeth', 'If you and the driver opposite both have shark teeth, first give way to the priority road. Between you two the normal rules apply.', J({ me: 'SW', gw: 'NS', o: ['NS car red'] })],
], null, [['haaientanden', 'shark teeth'], ['voorrangsweg', 'priority road']]);
L('turn', 'prio', 'Turning: straight on goes first', [
  ['Straight on, same road', 'When you turn, you let traffic on the same road that goes straight on go first. That is oncoming traffic and traffic beside or just behind you.', J({ me: 'SW', o: ['NS car red'] })],
  ['The cyclist beside you', 'Turning right? The cyclist on your right who goes straight on goes first. Check your mirror and look over your right shoulder.', J({ me: 'SE', o: ['SN bike'] })],
  ['Short turn before long turn', 'You turn left and an oncoming car turns right into the same road. The car turning right goes first.', J({ me: 'SW', o: ['NW car yellow'] })],
  ['Pedestrians too', 'Pedestrians who walk straight on along the same road also go before a driver who turns.', J({ me: 'SE', o: ['ER ped'] })],
], 'Busy cycle paths make the right turn the riskiest turn in the Netherlands. Look twice.', [['afslaan', 'turning off'], ['rechtdoor', 'straight on'], ['dode hoek', 'blind spot']]);
L('tram', 'prio', 'Trams and buses', [
  ['Trams go first', 'At a junction without priority signs, a tram goes first, from the left as well as from the right.', J({ me: 'SN', tr: 'E', o: ['WE tram'] })],
  ['A turning tram goes first too', 'The rule "straight on goes first" is not for trams. A tram that turns off goes before you.', J({ me: 'SN', tr: 'N', o: ['NE tram'] })],
  ['But signs count for trams', 'If the tram has shark teeth or a red light, it must wait like everyone else.', J({ me: 'SN', gw: 'EW', tr: 'E', o: ['WE tram'] })],
  ['Buses leaving a stop', 'Inside a built-up area, let a bus go first when it indicates to leave its stop. Outside built-up areas the bus must wait.', R({ l: 'd-uk', me: '1 330', o: ['1.35 150 bus red L'], s: [['L3', 316, 90, 0.45]] })],
], null, [['tram', 'tram'], ['bushalte', 'bus stop']]);
L('emerg', 'prio', 'Emergency vehicles and processions', [
  ['Blue lights and siren', 'A vehicle with blue lights and a siren is a priority vehicle. Everyone must let it pass, whatever the signs say.', J({ me: 'SN', o: ['WE amb yellow siren'] })],
  ['Make room calmly', 'Slow down, move aside and do not brake suddenly. You may not drive through a red light to make room.', P({ bg: 'town', mir: 'van', mirblue: 1, v: 40, o: ['car -1 4 red'] })],
  ['Only lights is not enough', 'Blue lights without a siren, or an amber light, do not make it a priority vehicle. Still, be careful.', J({ me: 'SN', o: ['WE police'] })],
  ['Do not cut through', 'You may not drive through a military column or a funeral procession of motor vehicles.', R({ l: 'd-u', me: '1 340', o: ['0 60 car black', '0 130 car black', '0 200 car black', '0 270 car black'] })],
], null, [['voorrangsvoertuig', 'priority vehicle'], ['uitvaartstoet', 'funeral procession']]);
L('ped', 'prio', 'Pedestrians and crossings', [
  ['Zebra crossings', 'Let pedestrians go first when they are on a zebra or clearly about to step onto it.', P({ bg: 'town', z: 2, o: ['ped .75 2.1 orange'], s: ['L2 1.15 2'], v: 30 })],
  ['The white cane', 'A blind person with a white cane goes first everywhere, also where there is no crossing.', P({ bg: 'town', o: ['blind .75 2.2 purple'], v: 40 })],
  ['No zebra', 'Without a zebra, pedestrians who want to cross your road must wait. Stay ready to stop, above all for children and older people.', P({ bg: 'town', o: ['ped .85 2.6 green', 'child .8 2.3 red'], v: 50 })],
  ['Passengers at a stop', 'If passengers get on or off a tram or bus straight onto the road, give them the room to do so.', R({ l: 'dtk', me: '0 330', o: ['1 170 tram still', '0.55 170 ped orange left'] })],
], null, [['zebrapad', 'zebra crossing'], ['voetganger', 'pedestrian'], ['blindenstok', 'white cane']]);
L('manoeuvre', 'prio', 'Special manoeuvres and exits', [
  ['Everyone else goes first', 'Pulling away, reversing, turning round, changing lanes, and leaving or entering a driveway are special manoeuvres. You let all other traffic go first, pedestrians too.', R({ l: 'kpd-upk', me: '4 260', o: ['3 340 bike', '3 120 car red', '5 200 ped orange'] })],
  ['The continuous pavement', 'If the pavement simply runs on across the side road, that side road is an exit. Drivers leaving it give way to everyone, even when they come from the right.', J({ me: 'SN', arms: 'NES', exit: 'E', o: ['EW car red'] })],
  ['Changing lanes', 'Indicating does not give you priority. Mirrors, blind spot, indicate, and go only when nobody has to brake.', A('blind')],
], 'Look at the paving, not only at the signs. A kerb across the side road tells you who gives way.', [['bijzondere manoeuvre', 'special manoeuvre'], ['uitrit', 'exit'], ['wegrijden', 'pulling away']]);
L('round', 'prio', 'Roundabouts', [
  ['Entering', 'Almost every Dutch roundabout has shark teeth at the entrance. Give way to traffic on the roundabout, including cyclists.', B({ o: ['50 car red', '140 car white'] })],
  ['No shark teeth?', 'Without shark teeth or a give-way sign the basic rule applies: traffic from the right goes first, so drivers on the roundabout wait for those entering.', B({ nogw: 1, o: ['60 car red'] })],
  ['Leaving', 'Indicate right before you leave. Cyclists on the ring who go straight on go first, unless they have shark teeth.', B({ cyc: 1, me: 'out', o: ['312 bike'] })],
  ['Turbo roundabouts', 'Choose your lane before you enter and stay in it. The raised lane dividers stop you from changing lanes.', S('D1', 'J9')],
], 'Inside towns cyclists on the ring usually have priority. Outside towns they often have shark teeth. Look at the markings every time.', [['rotonde', 'roundabout'], ['richting aangeven', 'to indicate']]);

// ---------- Special roads
L('motor', 'special', 'Motorway and autoweg', [
  ['Motorway', 'Only for motor vehicles that can drive at least 60 km/h. The limit is 130, but usually 100 between 6:00 and 19:00.', S('G1', 'G2')],
  ['Autoweg', 'Only for motor vehicles that can drive at least 50 km/h. The limit is 100. Expect junctions, traffic lights and oncoming traffic.', S('G3', 'G4')],
  ['Never on these roads', 'No stopping, turning round or reversing. The hard shoulder is only for emergencies.', R({ l: 'u-u|h', me: '1 280', o: ['2 120 car red still'] })],
  ['Rush-hour lanes', 'A green arrow opens the extra lane. A red cross closes it. Without a sign above it, treat it as a hard shoulder.', R({ l: 'u-u-u', me: '1 320', m: ['100r', '100r', '^'] })],
], null, [['autosnelweg', 'motorway'], ['vluchtstrook', 'hard shoulder'], ['spitsstrook', 'rush-hour lane']]);
L('merge', 'special', 'Joining and leaving a motorway', [
  ['Joining', 'Use the whole acceleration lane to reach the speed of the traffic. Look for a gap, indicate, check your blind spot and merge. You give way.', R({ l: 'u-u+u', me: '2 330 L', o: ['1 90 truck white', '1 300 car red'] })],
  ['Leaving', 'Indicate in good time. Move onto the exit lane at your normal speed and slow down there, not on the motorway.', R({ l: 'u-u+u', me: '1 330 R', o: ['1 120 car red'] })],
  ['Zip merging', 'When a lane ends, use it to the end and take turns to merge, one by one.', S('L5')],
  ['Help others in', 'If you are on the motorway, make room for joining traffic when it is safe. You do not have to, but it keeps traffic flowing.', R({ l: 'u-u+u', me: '1 330 L', o: ['2 200 truck white'] })],
], null, [['invoegen', 'merging'], ['uitvoegen', 'leaving via an exit lane'], ['ritsen', 'zip merging']]);
L('erf', 'special', 'Erf, 30 zones and cycle streets', [
  ['Erf', 'In this living street you drive at most 15 km/h. Pedestrians may use the whole width and children may play there.', P({ bg: 'town', s: ['G5 1.1 2'], o: ['child -.2 2.6 red', 'child .35 3 green', 'ball 0 2.2'], v: 15, mid: 0 })],
  ['Parking in an erf', 'You may only park in marked spaces. Look for a P on a tile or a sign.', S('G5', 'E4')],
  ['Leaving an erf', 'You usually leave across a continuous pavement. That is an exit, so you give way to everyone.', J({ me: 'SW', arms: 'ESW', exit: 'S', o: ['EW bike', 'WE car red'] })],
  ['Cycle street', 'On a fietsstraat cyclists are the main users and cars are guests. Stay behind cyclists until you can pass with enough room.', P({ bg: 'town', o: ['bike -.15 2.2 green', 'bike .3 2.5 red'], v: 25, mid: 0 })],
], 'Inside an erf the normal priority rules still apply, so a cyclist from the right goes first.', [['erf / woonerf', 'living street'], ['fietsstraat', 'cycle street']]);
L('rail', 'special', 'Level crossings, bridges and trams', [
  ['Red flashing lights', 'Stop when the red lights flash, even if the barriers are still up. Wait until the lights go out: a second train may come.', P({ rail: 2, xl: 1, v: 0 })],
  ['One cross or two', 'A single cross means one track. A double cross means two or more tracks.', S('J12', 'J13')],
  ['Countdown posts', 'Outside built-up areas, posts with red stripes count down to the crossing: 240, 160 and 80 metres.', A('beacon')],
  ['Never stop on the track', 'Only drive on when you can clear the crossing completely. In a queue, wait before the tracks.', R({ l: 'd-u', rail: 190, me: '1 270', o: ['1 118 car red still', '1 50 car white still'] })],
], null, [['overweg', 'level crossing'], ['overwegbomen', 'barriers'], ['brug', 'bridge']]);
L('works', 'special', 'Tunnels, road works and overhead signs', [
  ['In a tunnel', 'Switch on dipped headlights, keep more distance and do not stop or turn round. If you break down, use a lay-by, switch off the engine, leave the key and go to an emergency exit.', P({ bg: 'none', sky: 'night', lanes: [-1.5, -0.5, 0.5], o: ['car 0 3 red', 'truck -1 4 white'], s: ['L13 1.2 2'], v: 80 })],
  ['Yellow lines win', 'At road works, yellow lines replace the white ones. Follow the yellow.', R({ l: 'u-u', yl: 1, me: '1 300', o: ['0 150 car red'], s: [['J16', 330, 100, 0.6]] })],
  ['Red cross', 'A red cross above your lane means the lane is closed. Leave it at once. You may never drive under a red cross.', R({ l: 'u-u-u', me: '2 330 L', m: ['70r', '70r', 'X'] })],
  ['Numbers above the road', 'A number in a red ring is a maximum. A number without a ring is advice.', R({ l: 'u-u', me: '1 300', m: ['50r', '50r'] })],
], null, [['werk in uitvoering', 'road works'], ['rood kruis', 'red cross'], ['tunnel', 'tunnel']]);
L('turnback', 'special', 'Reversing and turning round', [
  ['Reversing', 'Reverse at walking pace, look behind you, and give way to everyone. A camera or sensors do not replace looking.', A('adas:park')],
  ['Turning round', 'Choose a place with good visibility. It is forbidden on motorways and autowegen, where a sign bans it, and where you would cross a solid line.', S('F7')],
  ['Opening your door', 'Use the hand furthest from the door. Your body turns, so you see the cyclist coming.', A('door')],
], 'The far-hand trick is known abroad as the "Dutch reach".', [['achteruitrijden', 'reversing'], ['keren', 'turning round']]);

// ---------- Safe driving
L('light', 'safe', 'Which lights, when', [
  ['Dipped headlights', 'Use them at night and by day when visibility is seriously reduced. Daytime running lights alone are not enough: your rear lights may be off.', A('lights:dip')],
  ['High beam', 'Only at night. Dip it for oncoming traffic, when you follow another vehicle closely, and when you could dazzle others.', A('lights:high')],
  ['Front fog lights', 'Allowed in fog, snow or rain that seriously reduces visibility.', A('fog:150')],
  ['Rear fog light', 'Only in fog or snow, and only when you can see less than 50 metres. Never for rain.', A('fog:40')],
], null, [['dimlicht', 'dipped headlights'], ['groot licht', 'high beam'], ['mistachterlicht', 'rear fog light']]);
L('belt', 'safe', 'Seat belts and children', [
  ['Everyone wears a belt', 'Belts are compulsory in the front and in the back.', A('belt')],
  ['Shorter than 1.35 metres', 'Children under 18 who are shorter than 1.35 m need an approved child seat that fits their height and weight.', A('child:front')],
  ['Rear-facing seat and airbag', 'Never put a rear-facing seat in front of an active airbag. Switch the airbag off first.', A('child:rear')],
  ['Head restraint', 'Set the top of the head restraint level with the top of your head. It protects your neck.', A('head')],
], 'The Dutch line is 1.35 m. Many other countries use 1.50 m.', [['autogordel', 'seat belt'], ['kinderzitje', 'child seat']]);
L('breakdown', 'safe', 'Breaking down', [
  ['Get safe first', 'Try to reach an exit, car park or lay-by. Otherwise stop as far right as you can on the hard shoulder and turn the wheels to the right.', P({ bg: 'mway', lanes: [-2.5, -1.5, -0.5], walk: 0, o: ['car .25 2.6 red', 'truck -1 4 white'], v: 0 })],
  ['Out on the right', 'Switch on the hazard lights. Everyone gets out on the right side and waits behind the crash barrier. Then call for help.', R({ l: 'u-u|h', me: '2 220', o: ['0 100 car red', '1 330 truck white'] })],
  ['Warning triangle', 'If your car stands where others cannot see it in time, put a triangle about 30 metres away. You do not need it when your hazard lights work.', A('tri')],
  ['Hazard lights', 'Also use them to warn drivers behind you when you suddenly meet a queue.', A('lamp:haz')],
], 'You do not have to carry a triangle or a safety vest in the Netherlands, but it is wise.', [['pech', 'breakdown'], ['gevarendriehoek', 'warning triangle'], ['alarmlichten', 'hazard lights']]);
L('crash', 'safe', 'At an accident', [
  ['Three steps', 'Make the place safe, call 112 if people are hurt, and then help. Do not move victims unless they are in danger.', A('acc')],
  ['Always stop', 'If you are involved in an accident, you must stop and give your details. Driving away is a crime.', A('insure')],
  ['The accident form', 'Fill in the European accident form together. Your signature confirms the facts, not who is to blame.', A('form')],
  ['Leave the helmet on', 'Do not take off the helmet of a motorcyclist who is breathing. The neck may be injured.', P({ o: ['fallen .3 2.2 black', 'car -1 4 red'], v: 0 })],
], null, [['ongeval', 'accident'], ['schadeformulier', 'accident form']]);
L('weather', 'safe', 'Bad weather and skidding', [
  ['Aquaplaning', 'The tyres float on water and the steering feels light. Take your foot off the accelerator, hold the wheel straight and do not brake.', A('aqua')],
  ['Skidding', 'Take your foot off the accelerator and press the clutch. Look and steer where you want to go.', A('skid')],
  ['Emergency stop with ABS', 'Brake as hard as you can and keep the pedal down. You can still steer. The pedal may shake, and that is normal.', A('lamp:abs')],
  ['Wind', 'Side wind hits hard when you pass a lorry, leave a wood or drive onto a bridge. Slow down and hold the wheel with both hands.', S('J31')],
], null, [['slippen', 'skidding'], ['aquaplaning', 'aquaplaning'], ['zijwind', 'side wind']]);

// ---------- Signs
L('families', 'signs', 'Read a sign by its shape', [
  ['Triangle: warning', 'A triangle with the point up warns you of danger ahead.', S('J21', 'J20', 'J27')],
  ['Red circle: not allowed', 'A round sign with a red edge forbids something.', S('A1', 'C6', 'F1')],
  ['Blue circle: you must', 'A round blue sign is an order.', S('D2', 'D5r', 'G11')],
  ['Rectangle: information', 'Blue rectangles inform you or start a type of road.', S('G1', 'L8', 'E4')],
], 'A white plate under a sign changes its meaning. "Uitgezonderd" means "except".', [['uitgezonderd', 'except for'], ['onderbord', 'sub-plate']]);
L('prohibit', 'signs', 'No entry and no overtaking', [
  ['Closed or one-way', 'An empty red circle closes the road from both sides. The red disc with a white bar closes it from your side only.', S('C1', 'C2', 'C3')],
  ['Closed for whom?', 'The picture shows who may not enter. The car sign is for all motor vehicles with more than two wheels. Car plus motorcycle means all motor vehicles.', S('C6', 'C12', 'C7')],
  ['Narrow road', 'Round with a red arrow: you wait for oncoming traffic. Blue square with a white arrow: oncoming traffic waits for you.', S('F5', 'F6')],
  ['Emission zones', 'Since 2026 one new sign marks both types of zone. The plate below shows which vehicles are restricted, for example older diesel cars.', S('C22e')],
], null, [['gesloten verklaring', 'road closed to…'], ['milieuzone', 'low-emission zone']]);
L('orders', 'signs', 'Blue orders and special paths', [
  ['Which way to go', 'Follow the arrow. With two arrows you may choose between them.', S('D4', 'D5r', 'D6r')],
  ['Passing an island', 'One arrow: pass on that side. Two arrows: either side is fine.', S('D2', 'D3')],
  ['Cycle paths', 'Round with a bicycle: cyclists must use it. The rectangle "Fietspad": cyclists may use it. With a moped: mopeds must use it too.', S('G11', 'G13', 'G12a')],
], null, [['verplicht', 'compulsory'], ['bromfiets', 'moped'], ['snorfiets', 'light moped, 25 km/h']]);
L('warnings', 'signs', 'Warning signs', [
  ['Slow down first', 'A warning sign asks you to look further ahead and be ready to brake.', P({ bg: 'town', s: ['J21 1.15 1.9'], v: 50 })],
  ['Easy to mix up', 'Tram, train and gate look alike at speed. The gate has barriers, the train does not.', S('J14', 'J11', 'J10')],
  ['Priority or danger', 'The cross means a dangerous junction where normal rules apply. The thick arrow means you have priority.', S('J8', 'B3')],
  ['Road surface', 'Slippery, loose stones and bad surface all mean less grip and more distance.', S('J20', 'J25', 'J1')],
], null, [['gevaar', 'danger'], ['slipgevaar', 'slippery road'], ['drempel', 'speed bump']]);
L('info', 'signs', 'Zones and information signs', [
  ['Zone means everywhere', 'A sign with "zone" counts for all streets until the end-of-zone sign, also after a junction.', S('A1z', 'E10')],
  ['Start and end', 'A red or black diagonal line ends the rule.', S('A5', 'H2', 'F8')],
  ['Good to recognise', 'Dead end, a lane that ends, and an emergency lay-by.', S('L8', 'L5', 'L14')],
], null, [['einde', 'end'], ['doodlopende weg', 'dead-end road']]);
L('lightsig', 'signs', 'Traffic lights and road markings', [
  ['Yellow means stop', 'Stop at yellow. You may only drive on if you are so close that you cannot stop safely.', P({ bg: 'town', tl: 'y', tz: 2, v: 45 })],
  ['Flashing yellow', 'The lights do not control the junction now. Follow signs, shark teeth or the basic rules.', P({ bg: 'town', tl: 'y*', tz: 2, v: 40 })],
  ['Lights beat signs', 'With working traffic lights the priority signs do not count. When you turn, oncoming traffic going straight on still goes first.', J({ me: 'SW', gw: 'EW', tl: { S: 'g', N: 'g', E: 'r', W: 'r' }, o: ['NS car red'] })],
  ['Hatched areas', 'Do not drive on hatched areas or on the solid triangle at a split.', R({ l: 'd_t_u', me: '2 300', x: '<rect x="172" y="0" width="56" height="400" fill="#5b6068"/><path d="M172 0V400M228 0V400" stroke="#fff" stroke-width="3.5"/><path d="M172 60l56-40M172 130l56-40M172 200l56-40M172 270l56-40M172 340l56-40M172 400l56-30" stroke="#fff" stroke-width="7"/>' })],
], null, [['verkeerslicht', 'traffic light'], ['verdrijvingsvlak', 'hatched area'], ['stopstreep', 'stop line']]);
L('officer', 'signs', 'Police and traffic controllers', [
  ['Who is the boss?', 'An officer beats the lights. Lights beat priority signs. Signs beat the general rules.', A('rank')],
  ['Arms stretched sideways', 'Traffic from the front and from behind the officer must stop.', A('off_side')],
  ['One arm straight up', 'Stop for traffic from all directions. If you are already on the junction, clear it.', A('off_up')],
  ['Palm towards you', 'Stop for traffic coming from the front.', A('off_front')],
], null, [['aanwijzing', 'instruction'], ['verkeersregelaar', 'traffic controller']]);

// ---------- Responsible
L('alcohol', 'resp', 'Alcohol and drugs', [
  ['Two limits', '0.2 promille during your first five years with a licence, 0.5 after that. For new drivers that means no alcohol at all.', A('alc:lim')],
  ['Time is the only cure', 'Your body needs about one to one and a half hours per glass. Coffee, food or a shower do not speed this up.', A('alc:3')],
  ['Refusing is no escape', 'You must cooperate with a breath test. Refusing is a crime.', A('alc:1')],
], 'A foreign licence exchanged for a Dutch one can also count as a beginner licence, with the 0.2 limit.', [['beginnend bestuurder', 'novice driver'], ['rijden onder invloed', 'driving under the influence']]);
L('fit', 'resp', 'Medicine and tiredness', [
  ['The yellow sticker', 'Some medicines slow your reactions. Read the leaflet and ask the pharmacist before you drive.', A('med')],
  ['Tired is dangerous', 'Yawning, heavy eyes or drifting in your lane? Stop at the first safe place.', A('tired')],
  ['What really helps', 'Take a break of at least 15 minutes every two hours. A short nap helps. Open windows and loud music do not.', P({ bg: 'mway', sky: 'dusk', lanes: [-2.5, -1.5, -0.5, 0.5], o: ['car -1 5 red'], v: 100 })],
], null, [['vermoeidheid', 'tiredness'], ['bijsluiter', 'medicine leaflet']]);
L('phone', 'resp', 'Phones and distraction', [
  ['Do not hold it', 'While driving you may not hold a phone, tablet or any other mobile device. It does not matter what you use it for.', A('phone')],
  ['Hands-free distracts too', 'A hands-free call is allowed, but your attention drops. Set your navigation before you leave.', P({ bg: 'town', o: ['child .5 2.4 red', 'car -1 4 white'], v: 50 })],
  ['How far in three seconds?', 'At 50 km/h you travel about 42 metres in three seconds. That is the time of one quick look at a message.', A('stop:50,80')],
], 'The phone rule is also for cyclists.', [['afleiding', 'distraction'], ['handsfree', 'hands-free']]);
L('eco', 'resp', 'Eco-driving and emissions', [
  ['Shift up early', 'Change up between 2,000 and 2,500 revs, and drive in the highest gear that runs smoothly.', A('rpm')],
  ['Look ahead and roll', 'See a red light? Take your foot off early and stay in gear. The engine then uses almost no fuel.', P({ bg: 'town', tl: 'r', tz: 4, o: ['car 0 3.4 red brake'], v: 45 })],
  ['Less drag, less weight', 'Take off an unused roof box, keep the tyres at the right pressure, and switch off the engine during longer waits.', A('roof')],
  ['Electric cars', 'Slowing down gently charges the battery. Cold weather and high speed shorten the range.', A('ev')],
], null, [['het nieuwe rijden', 'eco-driving'], ['bandenspanning', 'tyre pressure']]);
L('hazard', 'resp', 'Spotting danger early', [
  ['Look for clues', 'A ball means a child. A person in a parked car means a door may open. Exhaust smoke means a car may pull out.', P({ bg: 'town', o: ['van .45 2.6 white', 'car .45 3.8 red', 'ball -.1 2.2'], v: 30, mid: 0 })],
  ['Brake, release or carry on', 'Direct danger: brake. Possible danger: take your foot off the accelerator. Nothing there: carry on and keep looking.', P({ bg: 'town', o: ['bike .3 2.4 green', 'car .5 3.8 grey'], v: 50 })],
  ['Hidden views', 'Vans, hedges and buses hide people. Slow down until you can see.', P({ bg: 'town', o: ['bus .55 2.6 red', 'ped -.35 3 orange'], v: 40 })],
  ['Keep your eyes moving', 'Look far ahead, near, in the mirrors, and at your speed. Check the mirrors every few seconds.', P({ o: ['car 0 4 red', 'front -1 6 white'], mir: 'car', v: 80 })],
], null, [['gevaarherkenning', 'hazard perception'], ['anticiperen', 'anticipating']]);

// ---------- Legislation
L('licence', 'law', 'Your driving licence', [
  ['What category B allows', 'A car up to 3,500 kg with at most eight passengers besides the driver.', A('cat')],
  ['How long it is valid', 'A car licence is normally valid for ten years. You must be able to show it when you drive.', A('lic')],
  ['Beginner licence', 'During the first five years serious offences are registered. After two of them, the CBR can order a test of your driving.', A('alc:lim')],
], null, [['rijbewijs', 'driving licence'], ['beginnersrijbewijs', 'beginner licence']]);
L('register', 'law', 'Registration, insurance and APK', [
  ['Registration card', 'The kentekencard shows the car and its registered keeper. Speeding fines from a camera go to the keeper.', A('keken')],
  ['Compulsory insurance', 'Every car needs WA insurance. It pays for damage you cause to others, not for your own damage.', A('insure')],
  ['APK for petrol and electric', 'The first inspection is after 4 years, then at 6 and 8 years, and after that every year.', A('apk:p')],
  ['APK for diesel and gas', 'The first inspection is after 3 years, and then every year.', A('apk:d')],
], null, [['kentekencard', 'registration card'], ['WA-verzekering', 'third-party insurance'], ['APK', 'vehicle inspection']]);
L('duty', 'law', 'Your duties as a driver', [
  ['No danger, no hindrance', 'You may never cause danger or needlessly hinder others. This rule applies even when you have priority.', J({ me: 'SN', gw: 'EW', o: ['EW car red'] })],
  ['Documents to carry', 'Take your driving licence and the registration card. Proof of insurance is not compulsory in the Netherlands.', A('lic')],
  ['Car not in use', 'You can suspend the registration at the RDW. The car must then stay off the public road.', A('keken')],
], 'Police check insurance digitally. If you drive abroad, take your green card with you.', [['schorsen', 'suspending the registration'], ['RDW', 'vehicle authority']]);

// ---------- Vehicle
L('tyres', 'vehicle', 'Tyres', [
  ['Tread', 'The legal minimum is 1.6 mm. More tread clears more water, so replace tyres earlier.', A('tread')],
  ['What wear tells you', 'Worn edges: pressure too low. Worn middle: pressure too high. One side worn: wheels out of line.', A('wear:all')],
  ['Pressure', 'Check it often and with cold tyres. The right pressure is in the manual or on a sticker in the car. Add pressure for a heavy load.', A('lamp:tyre')],
  ['Winter tyres', 'They are not compulsory in the Netherlands. They grip better below about 7 degrees.', S('J36')],
], 'Germany and other countries do demand winter tyres in winter conditions.', [['profieldiepte', 'tread depth'], ['band', 'tyre']]);
L('dash', 'vehicle', 'Warning lights and checks', [
  ['Colours', 'Red: stop as soon as it is safe. Yellow or orange: have it checked soon. Green or blue: something is switched on.', A('lamps3')],
  ['Red lights to know', 'Oil pressure, coolant temperature, battery charging and brakes.', A('lamp:oil,temp,batt,brake')],
  ['Which beam is on?', 'Blue is high beam. Green with sloping lines is dipped beam. The rear fog light is yellow.', A('lamp:high,dip,fogR')],
  ['Before you leave', 'Clear all windows, mirrors, lights and number plates of ice and snow. A small peephole is not allowed.', P({ sky: 'dusk', snow: 1, v: 0 })],
], null, [['oliedruk', 'oil pressure'], ['koelvloeistof', 'coolant']]);
L('adas', 'vehicle', 'Driver-assistance systems', [
  ['New in the exam', 'Since April 2026 the exam covers driver-assistance systems. They help you, but you stay responsible at all times.', A('adas:acc')],
  ['Adaptive cruise control', 'Keeps your speed and your distance to the car ahead. It can miss stationary vehicles, sharp bends and cars that cut in.', A('adas:acc')],
  ['Lane keeping assist', 'Steers gently to keep you between the lines. Poor lines, rain or snow can stop it. Keep both hands on the wheel.', A('adas:lane')],
  ['Emergency braking and blind spot', 'Emergency braking reduces a crash but cannot always prevent it. A blind spot light never replaces looking over your shoulder.', A('adas:aeb')],
], 'Every brand uses other names. Learn what a system does, not what it is called.', [['ADAS', 'driver-assistance systems'], ['noodremsysteem', 'emergency braking system']]);
L('load', 'vehicle', 'Loads and trailers', [
  ['Load behind the car', 'A load may stick out at most 1 metre behind a car. Lights and number plate must stay visible.', A('load')],
  ['Tie it down', 'Put heavy things low and against the back seat. A loose bag becomes a projectile when you brake.', A('roof')],
  ['Light trailer', 'With licence B you may always tow a trailer of up to 750 kg maximum mass.', A('trail:3000 kg,750 kg')],
  ['Heavier trailer', 'Above 750 kg, car and trailer together may be at most 3,500 kg. Use the maximum permitted mass, not the actual weight.', A('trail:2000 kg,1500 kg')],
], null, [['aanhanger', 'trailer'], ['toegestane maximummassa', 'maximum permitted mass'], ['lading', 'load']]);
