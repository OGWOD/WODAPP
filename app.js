const oneDay = 24 * 60 * 60 * 1000;
const modeStorageKey = "og-wod-program-mode";

const crossfitPhases = [
  ["Foundation", "Positions, tempo, repeatable mechanics", "Build clean positions and sustainable pacing before the loading climbs.", "RPE 6-7"],
  ["Volume", "More quality work at moderate load", "Add working sets and skill volume while keeping reps sharp.", "RPE 7"],
  ["Build", "Heavier sets, cleaner transitions", "Move heavier loads with deliberate rest and faster WOD transitions.", "RPE 7-8"],
  ["Intensity", "Low-rep strength and higher-output metcons", "Practice confident heavy sets and dense conditioning without sloppy reps.", "RPE 8"],
  ["Peak", "Test-ready strength and skill exposure", "Touch near-peak loads and higher-skill options with controlled volume.", "RPE 8-9"],
  ["Test + Reset", "Benchmark, express, recover", "Test progress, bank quality reps, and leave room to start the next cycle well.", "Test or RPE 6-8"],
];

const hyroxPhases = [
  ["Aerobic Base", "Low-heart-rate running, station positions, controlled strength", "Set durable movement standards and build easy aerobic volume.", "Zone 2 + RPE 6"],
  ["Strength Base", "Lower-body strength and steady station volume", "Add strength density while keeping running relaxed and repeatable.", "Zone 2 + RPE 6-7"],
  ["Threshold Build", "Longer threshold reps and station pacing", "Learn the fastest pace you can sustain without redlining.", "Threshold + RPE 7"],
  ["Strength Endurance", "Compromised running and heavier sled patterns", "Carry strength into race-style fatigue with clean footwork and bracing.", "Threshold + RPE 7-8"],
  ["Interval Power", "Fast repeats, sharp transitions, higher station density", "Raise top-end repeatability while preserving station mechanics.", "Intervals + RPE 8"],
  ["Race Specific", "Run-station combinations and pacing discipline", "Practice the feel of Hyrox without needing full race volume every day.", "Race pace + RPE 8"],
  ["Peak Simulation", "Benchmark stations and controlled race chunks", "Touch peak efforts, prove pacing, and avoid junk fatigue.", "Race pace + RPE 8-9"],
  ["Taper + Test", "Freshness, speed, and benchmark testing", "Reduce volume, sharpen rhythm, and test the station or run focus.", "Test + RPE 6-8"],
];

const crossfitProgressions = [
  { sets: "5 x 5 tempo reps at RPE 6-7", skill: "5 x 4 strict negatives or banded reps", unilateral: "3 x 8 per side", wodAdd: "Move smoothly and leave 2 reps in reserve." },
  { sets: "6 x 4 at RPE 7", skill: "6 x 4 strict reps or controlled progressions", unilateral: "4 x 8 per side", wodAdd: "Match round times from start to finish." },
  { sets: "5 x 3 at RPE 7-8", skill: "8 min of small quality sets", unilateral: "5 x 6 per side with a pause", wodAdd: "Push the middle third, then hold on cleanly." },
  { sets: "6 x 2 at RPE 8", skill: "cluster skill reps with full control", unilateral: "6 x 5 per side heavy and crisp", wodAdd: "Scale load before movement quality drops." },
  { sets: "Build to a heavy single or double, then 2 back-off sets", skill: "test one max-quality set, then back-off volume", unilateral: "challenging 5 per side, then easy back-off work", wodAdd: "Choose ambitious but repeatable scaling." },
  { sets: "Retest a heavy 3, 2, or 1, then 3 x 5 easy speed reps", skill: "retest best clean variation", unilateral: "3 x 8 per side moderate and smooth", wodAdd: "Treat the result as your next cycle baseline." },
];

const hyroxProgressions = [
  { sets: "4 x 6 at RPE 6 with slow eccentrics", carry: "4 x 40 m moderate farmer carry", sled: "6 x 15 m light sled or wall-drive technique", station: "short technique sets with full control", runLow: "200 m low-heart-rate run", runThreshold: "500 m controlled threshold run", runInterval: "300 m fast but relaxed run", wodAdd: "Stay smooth and build confidence in standards." },
  { sets: "5 x 5 at RPE 6-7", carry: "5 x 40 m farmer carry", sled: "8 x 15 m light-moderate sled efforts", station: "repeatable station sets with short rests", runLow: "250 m low-heart-rate run", runThreshold: "600 m controlled threshold run", runInterval: "300 m interval run", wodAdd: "Add small volume without chasing fatigue." },
  { sets: "5 x 4 at RPE 7", carry: "5 x 50 m farmer carry", sled: "6 x 20 m moderate pushes and pulls", station: "threshold station sets after short runs", runLow: "300 m low-heart-rate run", runThreshold: "700 m threshold run", runInterval: "400 m interval run", wodAdd: "Hold repeatable threshold effort rather than sprinting early." },
  { sets: "6 x 3 at RPE 7-8", carry: "6 x 50 m heavy posture carry", sled: "8 x 20 m moderate-heavy sled efforts", station: "dense station sets with quick transitions", runLow: "300 m low-heart-rate run", runThreshold: "800 m threshold run", runInterval: "400 m hard interval run", wodAdd: "Keep posture and breathing organized under fatigue." },
  { sets: "6 x 2 at RPE 8", carry: "6 x 60 m heavy carry", sled: "10 x 15 m powerful sled efforts", station: "race-pace stations with deliberate transitions", runLow: "350 m low-heart-rate run", runThreshold: "800 m strong threshold run", runInterval: "500 m fast interval run", wodAdd: "Move fast, then recover quickly into the next station." },
  { sets: "Build to a strong triple, then 2 back-off sets", carry: "race-load carries with quick turns", sled: "6 x 25 m race-load sled efforts", station: "compromised station sets immediately after running", runLow: "400 m low-heart-rate run", runThreshold: "1 km race-pace run", runInterval: "500 m race-pace interval", wodAdd: "Practice race rhythm and transitions deliberately." },
  { sets: "Heavy double or station benchmark, no misses", carry: "race-load carry benchmark: best sustainable 100 m", sled: "race-load sled benchmark with crisp turns", station: "peak simulation sets with full race discipline", runLow: "400 m easy run", runThreshold: "1 km race-pace run", runInterval: "600 m controlled interval", wodAdd: "Prove pacing and record useful benchmarks." },
  { sets: "3 x 5 moderate, fast, and fresh", carry: "3 easy carries, race posture only", sled: "4 x 15 m smooth sled technique", station: "short sharp stations, stop before fatigue", runLow: "250 m easy run", runThreshold: "600 m controlled run", runInterval: "300 m sharp stride", wodAdd: "Reduce fatigue, keep speed, and test one clean benchmark." },
];

const crossfitDays = [
  {
    day: "Monday",
    title: "Front Squat + Leg Engine",
    strengthFocus: "Front squat",
    warmup: ["2 min easy row or bike", "2 rounds: 10 air squats, 8 inchworms, 8 lunges, 10 band pull-aparts", "2 rounds: 8 empty-bar front squats, 8 front-rack rotations, 6 squat jumps"],
    strength: ["8 min squat mobility and front-rack prep", "18 min front squat progression: {sets}", "4 min midline: hollow hold plus dead bugs"],
    wodFormat: "AMRAP",
    wodDuration: 14,
    wodName: "Quad Lock",
    wod: ["{wodTime} AMRAP", "10 wall balls", "8 box jumps", "6 toes-to-bar or hanging knee raises"],
    score: "Total rounds plus reps completed before the cap.",
    stimulus: "A classic CrossFit leg-and-midline burner with squat pattern fatigue under breathing stress.",
    carryover: "Wall balls use the quads, glutes, trunk brace, and upright torso from the front squat.",
    scaling: "Use a wall-ball load you can keep unbroken early. Step-ups are fine if jump quality drops.",
  },
  {
    day: "Tuesday",
    title: "Press + Pulling Capacity",
    strengthFocus: "Strict press and pull-up",
    warmup: ["2 min ski, row, or jumping jacks", "2 rounds: 10 scap push-ups, 10 face pulls, 8 ring rows, 20-sec hollow hold", "2 rounds: 8 empty-bar strict presses, 6 kip swings, 6 burpees"],
    strength: ["7 min shoulder and scap prep", "15 min strict press progression: {sets}", "8 min pull-up skill: {skill}"],
    wodFormat: "Intervals",
    wodDuration: 16,
    wodName: "Shoulder Tax",
    wod: ["4 rounds, every 4:00", "250 m row or 12/10 calorie bike", "10 push press", "Max burpees in remaining time"],
    score: "Total burpees across all 4 rounds.",
    stimulus: "High-output intervals with shoulder stamina and repeatable power.",
    carryover: "Push press overloads the shoulders and triceps from strict press while adding hip drive.",
    scaling: "Pick a push press load that stays unbroken every round.",
  },
  {
    day: "Wednesday",
    title: "Deadlift + Grip Capacity",
    strengthFocus: "Deadlift",
    warmup: ["2 min easy bike or run", "2 rounds: 10 glute bridges, 8 good mornings, 8 RDLs, 20-sec dead hang", "2 rounds: 6 empty-bar deadlifts, 8 lateral hops, 6 shuttle accelerations"],
    strength: ["8 min posterior-chain prep", "18 min deadlift progression: {sets}", "4 min farmer hold or carry"],
    wodFormat: "For time",
    wodDuration: 12,
    wodName: "Hinge Sprint",
    wod: ["3 rounds for time, cap {wodTime}", "12 light-moderate deadlifts", "12 lateral bar hops", "200 m run"],
    score: "Completion time, or reps finished at the cap.",
    stimulus: "Fast and simple posterior-chain conditioning.",
    carryover: "The WOD deadlift uses the hamstrings, glutes, lats, trunk, and grip from the strength work.",
    scaling: "Use a load you can complete in 1 or 2 sets with sharp positions.",
  },
  {
    day: "Thursday",
    title: "Clean Skill + Squat Speed",
    strengthFocus: "Clean technique",
    warmup: ["2 min easy machine", "2 rounds: 8 pass-throughs, 8 muscle cleans, 8 front squats, 8 tall cleans", "2 rounds: 5 clean pulls, 5 hang power cleans, 5 front-rack lunges"],
    strength: ["8 min barbell clean warm-up", "16 min clean complex: {sets}", "6 min speed front squats: 6 x 2 crisp reps"],
    wodFormat: "EMOM",
    wodDuration: 18,
    wodName: "Fast Rack",
    wod: ["{wodTime} EMOM", "Min 1: 10/8 calorie machine", "Min 2: 8 hang power cleans", "Min 3: 12 sit-ups"],
    score: "Successful rounds completed, plus load used.",
    stimulus: "A barbell EMOM that rewards crisp cycling and controlled breathing.",
    carryover: "Hang power cleans repeat the pull, hip extension, rack position, and upper-back demand from clean work.",
    scaling: "Use a clean load you can finish in 25 seconds or less.",
  },
  {
    day: "Friday",
    title: "Back Squat + Benchmark Prep",
    strengthFocus: "Back squat",
    warmup: ["2 min row or bike", "2 rounds: 10 Cossack shifts, 10 air squats, 8 bootstrappers, 8 broad jumps", "2 rounds: 8 empty-bar back squats, 8 kettlebell swings, jump rope practice"],
    strength: ["7 min hip and ankle prep", "19 min back squat progression: {sets}", "4 min heavy walkout or brace practice"],
    wodFormat: "Chipper",
    wodDuration: 20,
    wodName: "Leg Battery",
    wod: ["For time, cap {wodTime}", "40 double-unders or 80 singles", "30 kettlebell swings", "20 walking lunges", "10 pull-ups or ring rows"],
    score: "Completion time, or reps finished at the cap.",
    stimulus: "A mixed-modal chipper with leg endurance, posterior-chain snap, and grip.",
    carryover: "Lunges and swings use the quads, glutes, hips, and trunk brace trained by the back squat.",
    scaling: "Keep swings to 2 sets or less and choose a repeatable pulling option.",
  },
  {
    day: "Saturday",
    title: "Gymnastics + Mixed Modal",
    strengthFocus: "Gymnastics skill",
    warmup: ["2 min easy jump rope or jog", "2 rounds: 10 wrist rocks, 8 scap pull-ups, 8 scap push-ups, 20-sec hollow hold", "2 rounds: 6 ring rows, 6 push-ups, 8 light DB snatches, 6 box step-overs"],
    strength: ["8 min wrist, shoulder, and hollow-to-arch prep", "14 min skill progression: {skill}", "8 min accessory: tempo ring rows plus slow push-ups"],
    wodFormat: "AMRAP",
    wodDuration: 20,
    wodName: "Skill Under Sweat",
    wod: ["{wodTime} steady AMRAP", "200 m run", "12 dumbbell snatches", "10 box step-overs", "8 hand-release push-ups"],
    score: "Rounds plus reps before the cap.",
    stimulus: "A longer mixed-modal piece where shoulders and midline stay active without sloppy skill work.",
    carryover: "Push-ups, snatches, and ring rows reinforce pressing, pulling, shoulder stability, and trunk control.",
    scaling: "Use a dumbbell that allows steady sets of 6 per arm.",
  },
  {
    day: "Sunday",
    title: "Single-Leg Strength + Aerobic Flush",
    strengthFocus: "Single-leg strength",
    warmup: ["2 min easy bike or walk-run", "2 rounds: 8 reverse lunges per side, 10 glute bridges, 8 dead bugs, 8 ring rows", "2 rounds: 8 goblet squats, 6 step-ups per side, 6 controlled burpees"],
    strength: ["6 min lunge prep and glute activation", "16 min unilateral strength: {unilateral}", "8 min trunk work: side plank, bird dog, suitcase march"],
    wodFormat: "Quality AMRAP",
    wodDuration: 20,
    wodName: "Flush and Build",
    wod: ["{wodTime} easy quality AMRAP", "12 calorie bike or 200 m walk-run", "10 goblet squats", "8 strict ring rows", "6 controlled burpees"],
    score: "Rounds plus reps, with movement quality as the priority.",
    stimulus: "Restorative aerobic work that keeps legs, trunk, and upper back moving.",
    carryover: "Goblet squats and burpees use the glutes, quads, adductors, and midline trained by unilateral work.",
    scaling: "Stay conversational and reduce reps if movement quality fades.",
  },
];

const hyroxDays = [
  {
    day: "Monday",
    title: "Squat Strength + Ski Erg",
    strengthFocus: "Squat strength",
    warmup: ["3 min easy ski", "2 rounds: 10 air squats, 8 lunges per side, 10 band rows, 20-sec wall sit", "2 rounds: 8 goblet squats, 8 ski pulls, 6 squat jumps"],
    strength: ["8 min hips, ankles, and trunk prep", "18 min squat strength: {sets}", "4 min sled-drive accessory: {sled}"],
    wodFormat: "Station Intervals",
    wodDuration: 18,
    wodName: "Ski Legs",
    wod: ["{wodTime} alternating EMOM", "Min 1: {runLow}", "Min 2: 14/11 calorie ski", "Min 3: 12 wall balls or goblet squats"],
    score: "Total ski calories plus completed wall-ball reps.",
    stimulus: "Hyrox station density with legs and lungs working together while the run stays controlled.",
    carryover: "Wall balls and goblet squats use the quads, glutes, trunk brace, and upright posture from squatting.",
    scaling: "Use a wall-ball or goblet load that allows unbroken sets.",
  },
  {
    day: "Tuesday",
    title: "Low-HR Run + Carry Skill",
    strengthFocus: "Loaded carry posture",
    warmup: ["3 min brisk walk into easy jog", "2 rounds: 8 calf raises, 8 step-ups per side, 8 dead bugs, 20-sec suitcase hold", "4 x 20-sec relaxed strides"],
    strength: ["10 min easy run drills", "12 min carry strength: {carry}", "8 min trunk stiffness: side plank, suitcase march, dead bug"],
    wodFormat: "Aerobic Build",
    wodDuration: 20,
    wodName: "Zone Carry",
    wod: ["{wodTime} continuous quality", "{runLow}", "100 m farmer carry", "20 m walking lunge", "Repeat at nasal-breathing effort"],
    score: "Rounds completed while staying conversational.",
    stimulus: "Low-heart-rate aerobic work with grip and trunk fatigue for the engine needed between stations.",
    carryover: "Farmer carries train grip, traps, obliques, and posture required for loaded Hyrox stations.",
    scaling: "Use carry loads that challenge posture without forcing frequent stops.",
  },
  {
    day: "Wednesday",
    title: "Hinge Strength + Row Threshold",
    strengthFocus: "Deadlift and posterior chain",
    warmup: ["3 min easy row", "2 rounds: 10 glute bridges, 8 good mornings, 8 plank taps, 8 easy row pulls", "2 rounds: 6 empty-bar deadlifts, 8 med-ball high pulls, 6 broad jumps"],
    strength: ["8 min hinge prep", "18 min deadlift strength: {sets}", "4 min posterior-chain accessory"],
    wodFormat: "Threshold",
    wodDuration: 16,
    wodName: "Row Hold",
    wod: ["4 rounds, cap {wodTime}", "500 m row at {runThreshold}", "12 kettlebell swings", "10 burpee broad jumps"],
    score: "Slowest round time and total finish time.",
    stimulus: "Threshold engine work with posterior-chain fatigue. Rowing and swings should be strong, not frantic.",
    carryover: "Rowing, swings, and burpee broad jumps use hamstrings, glutes, lats, and trunk tension from deadlifts.",
    scaling: "Row at a pace you can repeat. Shorten to 350 m if needed.",
  },
  {
    day: "Thursday",
    title: "Sled Skill + Run Intervals",
    strengthFocus: "Sled push and pull mechanics",
    warmup: ["3 min easy run or bike", "2 rounds: 10 calf pogos, 8 reverse lunges, 10 band rows, 20-sec plank", "4 x 15 m wall drive or light sled march"],
    strength: ["8 min sled body-position practice", "14 min sled skill: {sled}", "8 min rope or band pull practice"],
    wodFormat: "Intervals",
    wodDuration: 20,
    wodName: "Sled Split",
    wod: ["5 rounds, every 4:00", "{runInterval}", "20 m sled push or heavy plate push", "20 m sled pull or banded backward march"],
    score: "Slowest round split and sled load used.",
    stimulus: "Race-specific compromised running: sharp run, then patient sled posture.",
    carryover: "Sled push and pull use calves, quads, glutes, trunk, lats, and grip from the skill-strength block.",
    scaling: "If no sled is available, use plate pushes and banded backward marches.",
  },
  {
    day: "Friday",
    title: "Lunge Strength + Wall Ball Skill",
    strengthFocus: "Unilateral leg strength",
    warmup: ["3 min easy bike or jog", "2 rounds: 8 reverse lunges, 10 air squats, 8 rotations, 10 med-ball front squats", "2 rounds: 8 wall-ball shots, 10 m bear crawl, 6 step-ups"],
    strength: ["8 min lunge and ankle prep", "16 min unilateral strength: {sets}", "6 min wall-ball station skill: {station}"],
    wodFormat: "Race Chipper",
    wodDuration: 20,
    wodName: "Wall Ball Finish",
    wod: ["For time, cap {wodTime}", "{runThreshold}", "50 m sandbag walking lunge", "40 wall balls", "500 m ski or row"],
    score: "Completion time, or reps completed at the cap.",
    stimulus: "A Hyrox finish-line feel with loaded legs before a big wall-ball set and one last machine push.",
    carryover: "Sandbag lunges and wall balls use quads, glutes, adductors, trunk brace, and leg stamina.",
    scaling: "Reduce wall balls to 25-30 if sets of 10 are not realistic.",
  },
  {
    day: "Saturday",
    title: "Race Pace Combo",
    strengthFocus: "Full-station skill",
    warmup: ["3 min easy jog, then 3 min easy machine", "2 rounds: 8 burpees, 8 kettlebell swings, 8 ring rows, 8 goblet squats", "3 x 30-sec race-pace pickups"],
    strength: ["10 min station technique review", "12 min mixed strength density: {station}", "8 min transition practice: breathe, walk in, start smoothly"],
    wodFormat: "Race Simulation",
    wodDuration: 20,
    wodName: "Mini Hyrox",
    wod: ["{wodTime} AMRAP at race effort", "400 m run", "15/12 calorie ski", "20 m burpee broad jump", "100 m farmer carry"],
    score: "Rounds plus reps, and note whether running pace stayed stable.",
    stimulus: "A compact race simulation combining running, machine work, loaded carry, and bodyweight stations.",
    carryover: "The station block reinforces grip, trunk, leg drive, and transition skills for the race simulation.",
    scaling: "Use race-realistic standards, but reduce distance before quality collapses.",
  },
  {
    day: "Sunday",
    title: "Recovery Run + Mobility Strength",
    strengthFocus: "Durability and tissue prep",
    warmup: ["2 min easy walk, then 2 min easy jog", "2 rounds: 8 calf raises, 8 hamstring sweeps, 8 Cossack shifts, 20-sec dead hang", "3 relaxed strides or 3 min easy bike"],
    strength: ["10 min durability circuit", "12 min easy strength: {station}", "8 min mobility for hips, ankles, t-spine, and lats"],
    wodFormat: "Low Heart Rate",
    wodDuration: 20,
    wodName: "Easy Engine",
    wod: ["{wodTime} continuous Zone 2", "Easy run, bike, row, or ski", "Every 5 min: 10 step-ups plus 10 band rows"],
    score: "Average heart rate or perceived effort, not speed.",
    stimulus: "Recovery-focused aerobic volume that supports the next training week.",
    carryover: "Step-ups and band rows maintain hips, calves, upper back, and trunk for running and station posture.",
    scaling: "Keep this easy enough to finish fresher than you started.",
  },
];

const rehabDays = [
  {
    day: "Monday",
    title: "Quad Strength + Knee Control",
    strengthFocus: "Quads and knee tracking",
    strength: ["10 min supported split squat or leg press: 3 x 10 per side at easy-moderate load", "8 min terminal knee extensions: 3 x 15 per side, slow lockout", "7 min bodyweight box squat to a high box: 3 x 10 with 3-sec lower", "5 min seated leg extension: 2 x 12 light-moderate, pain-free range"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Knee Support Finish",
    wod: ["6 min calf raises: 3 x 12 standing or machine", "4 min tibialis raises: 2 x 15", "6 min gentle stretch: quad stretch, calf stretch, hip flexor stretch", "4 min easy walk between stations as needed"],
    score: "Record loads, range of motion, and knee comfort from 0-10.",
    stimulus: "Controlled quad strength and joint-friendly knee tracking. The session should feel productive, never sharp or irritated.",
    carryover: "Quads, calves, glutes, and tibialis all help support knee position and absorb load around arthritic knees.",
    scaling: "Keep pain at mild discomfort or lower. Shorten range, reduce load, or use hand support if symptoms increase.",
  },
  {
    day: "Tuesday",
    title: "Glutes + Posterior Chain",
    strengthFocus: "Glutes, hamstrings, and hips",
    strength: ["9 min hip thrust or glute bridge machine: 4 x 8-10", "8 min Romanian deadlift with dumbbells: 3 x 10 light-moderate", "7 min cable pull-through or hamstring curl: 3 x 12", "6 min side-lying hip abduction or cable abduction: 3 x 12 per side"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Hip Support Finish",
    wod: ["6 min lateral band walks: 3 x 10 steps each way", "4 min bodyweight sit-to-stand: 2 x 10 smooth reps", "6 min stretch: hamstring stretch, figure-four glute stretch, adductor rock-back", "4 min easy bike or treadmill walk if comfortable"],
    score: "Record loads and whether knees felt more stable after glute work.",
    stimulus: "Build hip strength so the knees are not doing all the work. Focus on smooth hip hinge and level pelvis.",
    carryover: "Stronger glutes and hamstrings help control femur position, reduce knee collapse, and support walking, stairs, and squatting.",
    scaling: "Use machines or hand support when balance is limiting. Keep hinge range comfortable and spine neutral.",
  },
  {
    day: "Wednesday",
    title: "Calves + Balance",
    strengthFocus: "Calves, ankles, and foot control",
    strength: ["8 min seated calf raise: 4 x 10-12", "8 min standing calf raise: 3 x 10 with slow lower", "8 min step-up to low box: 3 x 8 per side with hand support", "6 min single-leg balance near support: 4 x 20-sec per side"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Lower-Leg Support",
    wod: ["5 min tibialis raises: 3 x 12", "5 min sled push light or incline treadmill walk if available", "6 min stretch: calf wall stretch, soleus stretch, gentle ankle rocks", "4 min easy recumbent bike"],
    score: "Record calf loads, balance time, and any knee stiffness after step-ups.",
    stimulus: "Improve lower-leg strength and ankle control so the knees receive smoother forces during walking and stairs.",
    carryover: "Calves and tibialis help control shin angle and shock absorption, reducing stress spikes at the knee joint.",
    scaling: "Lower the step height, use rails, or swap step-ups for leg press if balance or knee symptoms are limiting.",
  },
  {
    day: "Thursday",
    title: "Machine Strength + Mobility",
    strengthFocus: "Joint-friendly weighted strength",
    strength: ["9 min leg press: 4 x 10 in comfortable range", "7 min hamstring curl: 3 x 12", "7 min hip abduction machine: 3 x 12-15", "7 min cable row or chest-supported row: 3 x 12 for posture"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Mobility Support",
    wod: ["5 min bodyweight calf raises and supported mini-squats", "5 min core: dead bug and Pallof press", "8 min stretch: quads, hip flexors, calves, glutes", "3 min relaxed walk to finish"],
    score: "Record machine settings, loads, and pain-free range for repeatability.",
    stimulus: "A conventional-gym strength day that builds leg support without requiring complex balance or impact.",
    carryover: "Leg press, curls, and hip abduction train quads, hamstrings, and glutes that help stabilize arthritic knees.",
    scaling: "Use a shorter range of motion and lighter load if knees feel compressed or irritated.",
  },
  {
    day: "Friday",
    title: "Step Strength + Glute Med",
    strengthFocus: "Stairs, hips, and knee alignment",
    strength: ["8 min low step-up: 3 x 8 per side, slow and supported", "8 min reverse sled drag or backward treadmill walk: easy-moderate", "7 min goblet box squat: 3 x 8 to high box", "7 min cable hip abduction: 3 x 12 per side"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Stair Confidence",
    wod: ["5 min lateral band walks", "5 min standing calf raise: 2 x 15", "6 min stretch: hip flexor, quad, calf, glute", "4 min easy bike flush"],
    score: "Record step height and whether knee tracking stayed smooth.",
    stimulus: "Build confidence for stairs and daily knee loading with slow, controlled reps.",
    carryover: "Step-ups, backward walking, and hip abduction strengthen quads, glutes, calves, and hip stabilizers around the knee.",
    scaling: "Start with a very low step or replace step-ups with supported split squats if stairs flare symptoms.",
  },
  {
    day: "Saturday",
    title: "Full-Leg Strength Circuit",
    strengthFocus: "Quads, glutes, calves, and trunk",
    strength: ["10 min circuit: leg press 10 reps, calf raise 12 reps, rest 60 sec x 3", "8 min circuit: hip thrust 10 reps, hamstring curl 12 reps x 3", "7 min supported split squat or sit-to-stand: 3 x 8 per side", "5 min core: side plank and dead bug"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Joint Support Circuit",
    wod: ["5 min easy bike or treadmill walk", "5 min tibialis raise and lateral band walk superset", "8 min long stretch: calves, quads, hamstrings, glutes", "2 min breathing reset"],
    score: "Record total rounds, loads, and how knees feel later that day.",
    stimulus: "A full lower-body support session with enough rest to keep reps clean and joints calm.",
    carryover: "The circuit trains the main knee-support muscles together: quads, glutes, hamstrings, calves, and trunk.",
    scaling: "Move station to station without rushing. Keep all reps slow and pain-free.",
  },
  {
    day: "Sunday",
    title: "Stretch + Easy Strength",
    strengthFocus: "Mobility and light support work",
    strength: ["8 min easy recumbent bike or treadmill walk", "8 min bodyweight sit-to-stand: 3 x 8", "7 min glute bridges: 3 x 12", "7 min light cable or band terminal knee extension: 3 x 15 per side"],
    wodFormat: "50 min rehab session",
    wodDuration: 20,
    wodName: "Recovery Strength",
    wod: ["6 min calf raises and tibialis raises", "10 min stretch flow: calves, hamstrings, quads, hip flexors, glutes", "6 min balance and gentle ankle mobility", "4 min easy walk"],
    score: "Record stiffness before and after the session.",
    stimulus: "Low-stress movement to maintain consistency, reduce stiffness, and keep support muscles active.",
    carryover: "Gentle quad, calf, glute, and ankle work supports knee comfort without adding heavy fatigue.",
    scaling: "Keep this very easy. Skip any movement that causes sharp or increasing pain.",
  },
];

const programs = {
  crossfit: { kicker: "6-week CrossFit cycle", workoutLabel: "WOD", cycleDays: 42, storageKey: "og-wod-crossfit-start", phases: crossfitPhases, days: crossfitDays, progressions: crossfitProgressions },
  hyrox: { kicker: "8-week Hyrox cycle", workoutLabel: "Race Work", cycleDays: 56, storageKey: "og-wod-hyrox-start", phases: hyroxPhases, days: hyroxDays, progressions: hyroxProgressions },
  rehab: { kicker: "Ongoing knee rehab program", workoutLabel: "Mobility + Support", noCycle: true, noWarmup: true, days: rehabDays },
};

const elements = {
  programKicker: document.querySelector("#programKicker"),
  modeInputs: document.querySelectorAll('input[name="programMode"]'),
  cycleStartField: document.querySelector("#cycleStartField"),
  cycleStart: document.querySelector("#cycleStart"),
  trainingDate: document.querySelector("#trainingDate"),
  cycleLabel: document.querySelector("#cycleLabel"),
  sessionTitle: document.querySelector("#sessionTitle"),
  sessionIntent: document.querySelector("#sessionIntent"),
  phaseLabel: document.querySelector("#phaseLabel"),
  progressLabel: document.querySelector("#progressLabel"),
  progressFill: document.querySelector("#progressFill"),
  sessionGrid: document.querySelector(".session-grid"),
  warmupCard: document.querySelector(".warmup-card"),
  warmupContent: document.querySelector("#warmupContent"),
  strengthFocus: document.querySelector("#strengthFocus"),
  strengthContent: document.querySelector("#strengthContent"),
  workoutHeading: document.querySelector("#workoutHeading"),
  wodDuration: document.querySelector("#wodDuration"),
  wodFormat: document.querySelector("#wodFormat"),
  wodContent: document.querySelector("#wodContent"),
  weekTheme: document.querySelector("#weekTheme"),
  weekDays: document.querySelector("#weekDays"),
  prevDay: document.querySelector("#prevDay"),
  nextDay: document.querySelector("#nextDay"),
  todayButton: document.querySelector("#todayButton"),
};

let activeMode = localStorage.getItem(modeStorageKey) || "crossfit";

function activeProgram() {
  return programs[activeMode] || programs.crossfit;
}

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function mondayFor(date) {
  const copy = new Date(date);
  const day = copy.getUTCDay();
  const offset = day === 0 ? -6 : 1 - day;
  copy.setUTCDate(copy.getUTCDate() + offset);
  return copy;
}

function cycleDayBetween(start, end, cycleDays) {
  const rawDay = Math.floor((end - start) / oneDay);
  return ((rawDay % cycleDays) + cycleDays) % cycleDays;
}

function hydrate(text, progression, minutes) {
  let hydrated = text.replaceAll("{wodTime}", `${minutes} min`);
  Object.entries(progression).forEach(([key, value]) => {
    hydrated = hydrated.replaceAll(`{${key}}`, value);
  });
  return hydrated;
}

function renderBlock(container, sections) {
  container.innerHTML = "";
  sections.forEach((section) => {
    const block = document.createElement("div");
    block.className = "item-block";
    const heading = document.createElement("strong");
    heading.textContent = section.title;
    block.appendChild(heading);

    if (Array.isArray(section.body)) {
      const list = document.createElement("ul");
      section.body.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
      });
      block.appendChild(list);
    } else {
      const paragraph = document.createElement("p");
      paragraph.textContent = section.body;
      block.appendChild(paragraph);
    }

    container.appendChild(block);
  });
}

function getSession(date) {
  const program = activeProgram();
  if (program.noCycle) {
    const rawDay = Math.floor(date / oneDay);
    const utcDay = date.getUTCDay();
    const dayIndex = utcDay === 0 ? 6 : utcDay - 1;
    const template = program.days[dayIndex];
    const phase = {
      name: "Ongoing rehab",
      theme: "Repeatable knee-support strength, stretching, and joint-friendly gym work",
      intent: "Build quads, calves, glutes, hamstrings, and hip control to support both knees without needing a fixed cycle.",
      load: "Pain-aware strength",
    };
    return { program, cycleDay: rawDay, weekIndex: 0, dayIndex, phase, template, progression: { wodAdd: "Progress by adding small load, range, or control only when symptoms stay calm." }, minutes: template.wodDuration };
  }
  const start = parseDate(elements.cycleStart.value);
  const cycleDay = cycleDayBetween(start, date, program.cycleDays);
  const weekIndex = Math.floor(cycleDay / 7);
  const dayIndex = cycleDay % 7;
  const phaseData = program.phases[weekIndex];
  const template = program.days[dayIndex];
  const progression = program.progressions[weekIndex];
  const minutes = Math.min(20, template.wodDuration + Math.floor(weekIndex / 3));
  const phase = {
    name: `Week ${weekIndex + 1} - ${phaseData[0]}`,
    theme: phaseData[1],
    intent: phaseData[2],
    load: phaseData[3],
  };
  return { program, cycleDay, weekIndex, dayIndex, phase, template, progression, minutes };
}

function render() {
  const session = getSession(parseDate(elements.trainingDate.value));
  const progress = session.program.noCycle ? 100 : Math.round(((session.cycleDay + 1) / session.program.cycleDays) * 100);
  const strengthItems = session.template.strength.map((item) => hydrate(item, session.progression, session.minutes));
  const workoutItems = session.template.wod.map((item) => hydrate(item, session.progression, session.minutes));

  document.body.dataset.program = activeMode;
  elements.cycleStartField.hidden = Boolean(session.program.noCycle);
  elements.warmupCard.hidden = Boolean(session.program.noWarmup);
  elements.sessionGrid.classList.toggle("rehab-grid", Boolean(session.program.noWarmup));
  elements.programKicker.textContent = session.program.kicker;
  elements.cycleLabel.textContent = session.program.noCycle ? `Ongoing - ${session.template.day}` : `Week ${session.weekIndex + 1} - Day ${session.dayIndex + 1}`;
  elements.sessionTitle.textContent = session.template.title;
  elements.sessionIntent.textContent = session.phase.intent;
  elements.phaseLabel.textContent = `${session.phase.name}: ${session.phase.theme}`;
  elements.progressLabel.textContent = session.program.noCycle ? "Runs continuously" : `${progress}% complete`;
  elements.progressFill.style.width = `${progress}%`;
  elements.strengthFocus.textContent = session.template.strengthFocus;
  elements.workoutHeading.textContent = session.program.workoutLabel;
  elements.wodDuration.textContent = session.program.noCycle ? `${session.minutes} minutes` : `Cap ${session.minutes} minutes`;
  elements.wodFormat.textContent = session.template.wodFormat;
  elements.weekTheme.textContent = session.phase.load;

  if (!session.program.noWarmup) {
    renderBlock(elements.warmupContent, [
      { title: "Targeted prep", body: session.template.warmup },
      { title: "Why it fits", body: `Warms the joints and muscle groups used in ${session.template.strengthFocus.toLowerCase()} and ${session.template.wodName}.` },
    ]);
  }
  renderBlock(elements.strengthContent, [
    { title: session.program.noCycle ? "Main strength work" : "30-minute structure", body: strengthItems },
    { title: "Cycle emphasis", body: session.phase.theme },
  ]);
  renderBlock(elements.wodContent, [
    { title: session.template.wodName, body: workoutItems },
    { title: "Score", body: session.template.score },
    { title: "Stimulus", body: session.template.stimulus },
    { title: "Strength carryover", body: session.template.carryover },
    { title: "Scaling", body: `${session.template.scaling} ${session.progression.wodAdd}` },
  ]);
  renderWeek(session.weekIndex, session.dayIndex);
}

function renderWeek(weekIndex, activeDayIndex) {
  const program = activeProgram();
  elements.weekDays.innerHTML = "";
  program.days.forEach((template, dayIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `day-card${dayIndex === activeDayIndex ? " active" : ""}`;
    button.innerHTML = `<span>${template.day}</span><strong>${template.title}</strong><small>${template.strengthFocus} / ${template.wodFormat}</small>`;
    button.addEventListener("click", () => {
      if (program.noCycle) {
        shiftTrainingDate(dayIndex - activeDayIndex);
        return;
      }
      const start = parseDate(elements.cycleStart.value);
      const selectedDate = new Date(start);
      selectedDate.setUTCDate(start.getUTCDate() + weekIndex * 7 + dayIndex);
      elements.trainingDate.value = formatDate(selectedDate);
      render();
    });
    elements.weekDays.appendChild(button);
  });
}

function setMode(mode) {
  activeMode = programs[mode] ? mode : "crossfit";
  localStorage.setItem(modeStorageKey, activeMode);
  elements.modeInputs.forEach((input) => {
    input.checked = input.value === activeMode;
  });

  const program = activeProgram();
  const currentDate = parseDate(elements.trainingDate.value);
  if (!program.noCycle) {
    elements.cycleStart.value = localStorage.getItem(program.storageKey) || formatDate(mondayFor(currentDate));
  }
  render();
}

function shiftTrainingDate(days) {
  const date = parseDate(elements.trainingDate.value);
  date.setUTCDate(date.getUTCDate() + days);
  elements.trainingDate.value = formatDate(date);
  render();
}

function init() {
  const today = new Date();
  const utcToday = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  elements.trainingDate.value = formatDate(utcToday);

  elements.modeInputs.forEach((input) => {
    input.addEventListener("change", () => setMode(input.value));
  });
  elements.cycleStart.addEventListener("change", () => {
    if (!activeProgram().noCycle) {
      localStorage.setItem(activeProgram().storageKey, elements.cycleStart.value);
    }
    render();
  });
  elements.trainingDate.addEventListener("change", render);
  elements.prevDay.addEventListener("click", () => shiftTrainingDate(-1));
  elements.nextDay.addEventListener("click", () => shiftTrainingDate(1));
  elements.todayButton.addEventListener("click", () => {
    elements.trainingDate.value = formatDate(utcToday);
    render();
  });

  setMode(activeMode);
}

init();
