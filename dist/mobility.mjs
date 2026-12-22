const move = (name, side, cue, setup = '') => ({ name, side, cue, setup });

export const moves = {
  circles: move('Supported hip circles', true, 'Hold the wall. Lift your knee and draw a small circle from the hip.', 'Wall'),
  switches: move('90/90 switches', false, 'Sit with knees bent and feet wide. Let both knees roll to one side, then the other.', 'Floor'),
  lifts: move('Seated hip rotation lifts', true, 'Sit tall with knees bent. Keep your knee in place as you lift the foot slightly.', 'Floor'),
  adductor: move('Adductor rock-backs', true, 'From hands and knees, extend one leg out to the side. Gently send your hips back.', 'Floor'),
  cossack: move('Supported Cossack shifts', true, 'Hold a stable support. Bend the working knee and shift your hips over that foot.', 'Wall'),
  squat: move('Squat weight shifts', false, 'Sit into a comfortable squat. Shift your weight slowly from foot to foot.', 'Wall'),
  ankle: move('Knee-to-wall rocks', true, 'Guide your knee toward the wall over your middle toes. Keep your heel down.', 'Wall'),
  calf: move('Straight-knee calf stretch', true, 'Step the working foot back. Keep that knee straight and the heel grounded.', 'Wall'),
  bentCalf: move('Bent-knee calf rocks', true, 'Keep the back heel down as you gently bend the back knee.', 'Wall'),
  heel: move('Slow heel raises', false, 'Rise on both toes. Pause briefly and lower both heels with control.', 'Wall'),
  balance: move('Single-leg toe taps', true, 'Stand on the named leg. With your free foot, tap forward, sideways and back.', 'Wall'),
  swing: move('Front-to-back leg swings', true, 'Use the wall. Swing the working leg gently from the hip without arching your back.', 'Wall'),
  sideSwing: move('Side-to-side leg swings', true, 'Face the wall. Swing the working leg across your body and out to the side.', 'Wall'),
  hinge: move('Bodyweight good mornings', false, 'Soften your knees and send your hips back. Stand tall between reps.'),
  hipFlexor: move('Half-kneeling hip-flexor rocks', true, 'Kneel on the named side. Tuck your pelvis slightly and rock forward a few inches.', 'Floor'),
  hamstring: move('Half-kneeling hamstring rocks', true, 'Extend the named leg in front. Send your hips back and hinge with a long spine.', 'Floor'),
  high: move('Supported high-step taps', true, 'Hold the wall. Lift the named foot to a low target, tap lightly and lower slowly.', 'Wall and low step'),
  step: move('Low step-ups', true, 'Step up with the named foot. Pause, then lower slowly using a steady support.', 'Wall and low step'),
  lateral: move('Lateral step-and-reach', true, 'Step toward the named side. Bend that knee slightly and reach forward as your hips move back.'),
  lunge: move('Lunge with rotation', true, 'Step the named foot forward. Rotate your chest gently toward the front leg.'),
  march: move('Glute bridge march', false, 'Lift your hips from the floor. Alternate lifting one foot a little at a time.', 'Floor'),
  arms: move('Arm circles and swings', false, 'Make easy circles in both directions, then swing your arms across your chest.'),
  thread: move('Thread the needle', true, 'From hands and knees, slide the named arm underneath you, then rotate upward.', 'Floor'),
  scap: move('Wall scapular push-ups', false, 'Keep elbows straight. Let your chest move toward the wall, then push away.', 'Wall'),
  wrists: move('Wrist circles', false, 'With hands relaxed, draw small circles in each direction.'),
  fingers: move('Finger opening and closing', false, 'Open your hands wide, then make a soft fist. Repeat at an easy pace.'),
  quad: move('Supported standing quad stretch', true, 'Use the wall for balance. Bring the named heel toward your seat and keep knees close.', 'Wall'),
  cat: move('Cat-cow', false, 'On hands and knees, slowly round your back, then gently lift your chest.', 'Floor'),
  fold: move('Standing hip fold', false, 'Soften both knees. Fold from the hips to a comfortable depth and come back up.'),
  bridge: move('Glute bridge', false, 'Lie with knees bent. Press both feet down and lift your hips, then lower slowly.', 'Floor'),
  runSwingRight: move('Single-leg swings · Right', false, 'Swing your right leg forward and back. Tap your toes behind you for balance.'),
  runSwingLeft: move('Single-leg swings · Left', false, 'Swing your left leg forward and back. Tap your toes behind you for balance.'),
  openGates: move('Alternating open the gates', false, 'Lift one knee and circle it outward. Take three light steps in place, then switch sides.'),
  bodyweightSquat: move('Bodyweight squats', false, 'Stand with feet shoulder-width and toes slightly out. Keep heels down and knees tracking over your toes.'),
  overheadReach: move('Overhead arm extensions', false, 'Reach one arm overhead as the other reaches down and slightly back. Alternate with control.'),
  footRocks: move('Foot rocks', false, 'Rock back onto your heels to lift your toes, then rise onto the balls of your feet.'),
  lateralLunges: move('Side-to-side lunges', false, 'Shift from side to side with heels down. Let the bent knee track over your toes.'),
  singleLegRdl: move('Alternating single-leg Romanian deadlifts', false, 'Keep a soft bend in your standing knee and hinge at the hip as the other leg reaches back. Alternate sides.'),
  kickBacks: move('Kick backs', false, 'Stand tall and reach one leg back from the hip. Lower it and alternate sides.'),
  legExtensions: move('Leg extensions', false, 'Lift one knee, straighten the leg in front, then lower it with control. Alternate sides.'),
  curlUp: move('Curl-up', false, 'Lie with knees bent and feet planted. Exhale as you lift your shoulder blades a little, then lower slowly.', 'Floor'),
  deadBug: move('Dead bug', false, 'Start on your back with arms up and knees over your hips. Lower opposite arm and leg, then switch. Keep your ribs down.', 'Floor'),
  reverseCrunch: move('Reverse crunch', false, 'With knees bent, slowly curl your pelvis off the floor. Lower your hips with control.', 'Floor'),
  heelTaps: move('Alternating heel taps', false, 'From tabletop legs, lower one heel to the floor while keeping your knee bent. Return, then switch.', 'Floor'),
  hollow: move('Tucked hollow hold', false, 'Lift your shoulder blades and knees, reaching toward your heels. Keep your lower back gently on the floor.', 'Floor'),
  plank: move('Forearm plank', false, 'Put elbows under shoulders. Brace gently and keep a straight line from shoulders to heels.', 'Floor'),
  sidePlank: move('Knee-supported side plank', true, 'Rest on the named forearm with knees bent. Lift your hips and keep your shoulders stacked.', 'Floor'),
  birdDog: move('Bird dog', true, 'From hands and knees, extend the named leg and the opposite arm. Keep your hips level.', 'Floor'),
  bearTap: move('Bear shoulder taps', true, 'Hover your knees just above the floor. Tap the opposite shoulder with the named hand without shifting your hips.', 'Floor'),
  bicycle: move('Slow bicycle crunch', false, 'Turn one shoulder toward the opposite knee as you extend the other leg. Lower and switch sides slowly.', 'Floor'),
  mountain: move('Slow mountain climbers', false, 'From a high plank, draw one knee forward. Place the foot back down before changing sides.', 'Floor'),

  // Standing poses for the daily hold workouts.
  squatHold: move('Squat hold', false, 'Sit your hips back and down. Keep your heels heavy and your chest lifted.'),
  chairHold: move('Overhead squat hold', false, 'Bend into a shallow squat and reach both arms up beside your ears. Keep your ribs down.'),
  sumoHold: move('Wide squat hold', false, 'Step wide with toes turned out. Sink straight down with knees pointing over your toes.'),
  sumoCalf: move('Wide squat on tiptoes', false, 'Sink into a wide squat, then lift both heels. Stay tall and lower the heels if you wobble.'),
  calfHold: move('Tiptoe hold', false, 'Rise onto the balls of both feet. Squeeze your calves and look at one fixed point.'),
  hingeHold: move('Half-hinge hold', false, 'Soften your knees and push your hips back until your chest tips forward. Keep your back long.'),
  goalpost: move('Goalpost arms hold', false, 'Lift your elbows to shoulder height with hands up. Draw your shoulder blades together.'),
  armsWide: move('Wide arms hold', false, 'Reach both arms out at shoulder height. Stretch through your fingertips and keep your neck long.'),
  splitHold: move('Split squat hold', true, 'Step the named foot forward and bend both knees. Keep the back knee off the floor.'),
  lungeReach: move('Lunge with overhead reach', true, 'Step the named foot forward and bend that knee. Reach both arms up without arching your back.'),
  lungeTwist: move('Lunge twist hold', true, 'Lunge with the named foot in front. Turn your chest toward that leg and keep your hips steady.'),
  sideLungeHold: move('Side lunge hold', true, 'Step wide and bend the named knee. Keep the other leg straight and both feet flat.'),
  warrior: move('Side-facing lunge hold', true, 'Turn the named foot out and bend that knee. Reach your arms out wide and look over your front hand.'),
  triangle: move('Triangle reach hold', true, 'With legs straight and wide, slide the named hand down that leg. Reach the other arm up.'),
  curtsy: move('Curtsy hold', true, 'Step the named foot behind and across the other leg. Bend both knees and face forward.'),
  sideBend: move('Standing side bend', true, 'Reach the named arm overhead and lean away from it. Keep both feet evenly pressed down.'),
  kneeHold: move('Knee-up balance', true, 'Lift the named knee to hip height. Stand tall and keep the standing knee soft.'),
  frontLeg: move('Front leg lift hold', true, 'Lift the named leg straight in front, only as high as you can without leaning back.'),
  sideLeg: move('Side leg lift hold', true, 'Lift the named leg out to the side. Keep your toes forward and your hips level.'),
  backLeg: move('Back leg lift hold', true, 'Reach the named leg behind you. Squeeze your seat and keep your lower back still.'),
  airplane: move('Airplane balance', true, 'Tip forward as the named leg floats back. Spread your arms and keep your hips square.'),
  tree: move('Tree balance', true, 'Rest the named foot on your other calf or inner thigh, never on the knee. Stand tall.'),
  figureFour: move('Figure-four squat hold', true, 'Cross the named ankle over your other thigh. Sit back a little and hold a wall if needed.'),
  quadHold: move('Standing quad hold', true, 'Bring the named heel toward your seat and hold the foot. Keep your knees close together.'),
  tandem: move('Heel-to-toe stand', true, 'Place the named foot directly in front of the other, heel to toe. Balance with a soft gaze.')
};

const routine = (id, title, setup, exercises, minutes = 8) =>
  ({ id, title, setup, exercises: exercises.split(' '), minutes });

export const mobilityDurations = [8, 12, 15];

function mobilityRoutine(id, title, focus, base, extra12, extra15) {
  const session = routine(id, title, 'Wall and floor', base);
  const extended = [...session.exercises, ...extra12.split(' ')];
  return { ...session, focus, variants: { 8:session.exercises, 12:extended, 15:[...extended, ...extra15.split(' ')] } };
}

// The ids keep their original 'daily-' prefix so saved history still finds its titles.
export const mobility = [
  mobilityRoutine('daily-reach', 'Reach & Rotate', 'Shoulders, upper back and hips',
    'arms scap ankle lunge cat thread hipFlexor hamstring', 'switches lifts adductor bridge', 'wrists calf quad'),
  mobilityRoutine('daily-hinge', 'Hinge & Open', 'Shoulders, hamstrings and ankles',
    'arms swing calf hinge scap quad thread hamstring', 'cat lunge hipFlexor switches', 'fold adductor ankle'),
  mobilityRoutine('daily-lateral', 'Side-to-Side Flow', 'Upper back, inner thighs and hips',
    'arms sideSwing lateral cossack squat cat thread adductor', 'wrists balance circles switches', 'scap lunge hipFlexor'),
  mobilityRoutine('daily-balance', 'Footwork & Reach', 'Shoulders, feet and balance',
    'heel ankle balance scap swing lunge cat thread', 'arms calf bentCalf bridge', 'wrists lateral hamstring'),
  mobilityRoutine('daily-rotation', 'Spine & Hip Rotation', 'Spine, shoulders and hip flexors',
    'arms circles lateral lunge cat thread hipFlexor switches', 'scap lifts adductor march', 'wrists hamstring quad'),
  mobilityRoutine('daily-control', 'Hips & Shoulder Control', 'Shoulders, hips and ankles',
    'arms ankle cossack scap cat thread lifts adductor', 'wrists lunge hipFlexor switches', 'bridge balance hamstring'),
  mobilityRoutine('daily-stretch', 'Full-Body Stretch', 'Upper back, hips and calves',
    'arms calf quad fold cat thread hipFlexor hamstring', 'scap ankle adductor switches', 'bridge bentCalf lifts')
];

export const holdLevels = [
  { name:'Easy', seconds:5 },
  { name:'Normal', seconds:10 },
  { name:'Hard', seconds:20 }
];
const holdWorkout = (id, title, focus, exercises) =>
  ({ id, title, focus, setup:'Standing · No equipment', exercises:exercises.split(' '), holds:true });

// One per weekday, Monday first. Each is done twice, once per side.
export const daily = [
  holdWorkout('hold-lighthouse', 'Lighthouse', 'Balance and steady hips',
    'calfHold kneeHold sideLeg squatHold tree backLeg sideBend hingeHold'),
  holdWorkout('hold-drawbridge', 'Drawbridge', 'Thighs, hamstrings and hips',
    'hingeHold splitHold frontLeg chairHold lungeTwist quadHold airplane sumoHold'),
  holdWorkout('hold-crosswind', 'Crosswind', 'Inner thighs, waist and shoulders',
    'sumoHold sideBend warrior triangle curtsy sideLeg goalpost sideLungeHold'),
  holdWorkout('hold-tightrope', 'Tightrope', 'Feet, ankles and balance',
    'tandem calfHold tree frontLeg airplane kneeHold figureFour squatHold'),
  holdWorkout('hold-bedrock', 'Bedrock', 'Leg strength',
    'squatHold splitHold sumoCalf curtsy chairHold sideLungeHold hingeHold calfHold'),
  holdWorkout('hold-archer', 'Archer', 'Shoulders, spine and hips',
    'armsWide warrior lungeReach lungeTwist triangle goalpost figureFour sideBend'),
  holdWorkout('hold-low-tide', 'Low Tide', 'Easy full-body reset',
    'quadHold tandem sideBend hingeHold tree sumoHold lungeReach backLeg')
];

export const climbing = [
  routine('climb-hips', 'Hips & High Steps', 'Wall, floor and low step', 'heel ankle high step cossack squat switches adductor'),
  routine('climb-shoulders', 'Shoulders, Wrists & Reach', 'Wall and floor', 'arms scap wrists fingers lunge thread cat adductor bridge switches'),
  routine('climb-full', 'Full-Body Climbing Mobility', 'Wall and floor', 'arms circles ankle scap lateral lunge thread cat')
];
export const strong = [
  routine('strong-basics', 'Core Basics', 'Floor space', 'curlUp deadBug heelTaps reverseCrunch hollow plank', 4),
  routine('strong-stability', 'Core Stability', 'Floor space', 'deadBug heelTaps birdDog plank sidePlank hollow reverseCrunch mountain', 6),
  routine('strong-circuit', 'Ab Circuit', 'Floor space', 'curlUp deadBug reverseCrunch bicycle heelTaps birdDog plank sidePlank bearTap mountain')
];
const preRunMoves = 'runSwingRight runSwingLeft openGates bodyweightSquat overheadReach footRocks lateralLunges singleLegRdl kickBacks legExtensions';
const switchSeconds = 5;
const preRunCount = preRunMoves.split(' ').length;
const preRunMinutes = (preRunCount * 30 + (preRunCount - 1) * switchSeconds) / 60;
export const preRun = routine('pre-run', 'Pre-Run Warm-Up', 'Standing · No equipment', preRunMoves, preRunMinutes);

function holdTimeline(routine, seconds) {
  const count = routine.exercises.length;
  return ['Left','Right'].flatMap((side, round) => routine.exercises.flatMap((key, index) => {
    const label = { key, side:moves[key].side ? side : '', number:index + 1, count, round:round + 1 };
    // Extra time to settle in at the start and to change sides.
    return [{ ...label, type:'transition', seconds:index ? switchSeconds : 10 }, { ...label, type:'move', seconds }];
  }));
}

// option is the session length in minutes or, for hold workouts, the seconds per hold.
export function timeline(routine, option) {
  if (routine.holds) return holdTimeline(routine, option);
  const minutes = option;
  if (routine.id === preRun.id) {
    const phases = [];
    // Saved five-minute warm-ups resume with their original exercise indices.
    const includeSwitches = minutes !== 5;
    routine.exercises.forEach((key, index) => {
      const label = { key, side:'', number:index+1, count:routine.exercises.length };
      if (includeSwitches && index > 0) {
        phases.push({ ...label, type:'transition', seconds:switchSeconds });
      }
      phases.push({ ...label, type:'move', seconds:30 });
    });
    return phases;
  }

  const phases = [{ type:'ready', seconds:10 }];
  const exercises = routine.variants?.[minutes] ?? routine.exercises;
  const target = minutes * 60;
  const gaps = exercises.length - 1;
  const exerciseSeconds = exercises.reduce((seconds, key) => seconds + (moves[key].side ? 60 + switchSeconds : 30), 0);
  const gapSeconds = target - phases[0].seconds - exerciseSeconds;
  if (gapSeconds < gaps * 5 || gapSeconds > gaps * 10) {
    throw new Error(`No ${minutes}-minute timing for ${routine.id}`);
  }
  const secondsPerGap = Math.floor(gapSeconds / gaps);
  const longerGaps = gapSeconds % gaps;
  exercises.forEach((key, index) => {
    const label = { key, number:index + 1, count:exercises.length };
    if (index) phases.push({ ...label, type:'transition', seconds:secondsPerGap + (index <= longerGaps ? 1 : 0), side:moves[key].side ? 'Left' : '' });
    if (moves[key].side) {
      phases.push({ ...label, type:'move', seconds:30, side:'Left' });
      phases.push({ ...label, type:'switch', seconds:5, side:'Right' });
      phases.push({ ...label, type:'move', seconds:30, side:'Right' });
    } else phases.push({ ...label, type:'move', seconds:30, side:'' });
  });
  return phases;
}
