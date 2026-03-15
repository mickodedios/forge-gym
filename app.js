/* ============================================
   FORGE GYM — APP.JS
   ============================================ */

// ── EXERCISE DATA ───────────────────────────
const exercises = [
  // CHEST
  {
    id: 1, name: "Barbell Bench Press", muscle: "chest", difficulty: "intermediate",
    sets: "4", reps: "6–8", rest: "3 min",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    desc: "The king of chest exercises. Builds mass and strength across the entire pectoral region while also engaging the triceps and front deltoids.",
    steps: [
      "Lie flat on bench, grip bar slightly wider than shoulder-width with thumbs wrapped around bar.",
      "Unrack the bar and lower it slowly to mid-chest, elbows at roughly 45–75° from torso.",
      "Press explosively upward, exhaling at the top. Keep feet flat, back slightly arched.",
      "Lock out elbows at the top without letting the bar drift toward your face."
    ],
    tips: ["Keep shoulder blades retracted and depressed throughout", "Drive through the bar like you're trying to push yourself through the bench", "Don't bounce the bar off your chest — controlled touch only"]
  },
  {
    id: 2, name: "Incline Dumbbell Press", muscle: "chest", difficulty: "beginner",
    sets: "3", reps: "10–12", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    desc: "Targets the upper chest and front delts with greater range of motion than barbell variations. Excellent for developing the clavicular pec head.",
    steps: [
      "Set bench to 30–45°. Sit at edge, rest dumbbells on thighs before kicking them up.",
      "Press dumbbells up, palms facing forward or slightly inward. Don't let them touch at the top.",
      "Lower slowly with elbows at 45–60°, feeling a stretch across the upper chest.",
      "Press back up powerfully, squeezing pecs at the top."
    ],
    tips: ["A 30° incline hits the upper chest; 45° brings in more front delt", "Neutral grip (palms facing each other) can reduce shoulder stress", "Control the eccentric — the lowering phase builds muscle"]
  },
  {
    id: 3, name: "Cable Fly", muscle: "chest", difficulty: "beginner",
    sets: "3", reps: "12–15", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=80",
    desc: "Isolates the pectorals with constant cable tension through the full range of motion. Great for creating the mind-muscle connection and finishing a chest session.",
    steps: [
      "Set cable pulleys to shoulder height (mid-fly), high (decline fly), or low (incline fly).",
      "Grab handles, step forward so arms are slightly behind body, slight bend in elbows.",
      "Bring hands together in a wide arc as if hugging a tree, squeezing pecs hard at the peak.",
      "Slowly return to start position, feeling full stretch across the chest."
    ],
    tips: ["Think 'hugging' motion, not 'pushing'", "Keep a consistent bend in the elbows throughout", "Pause and squeeze at the peak contraction for maximum tension"]
  },
  {
    id: 4, name: "Weighted Dips", muscle: "chest", difficulty: "advanced",
    sets: "4", reps: "8–10", rest: "2 min",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
    desc: "A compound movement that heavily loads the lower chest and triceps. Adding weight makes this one of the most effective mass-builders for the chest.",
    steps: [
      "Grip parallel bars, lock arms out. Lean torso forward to emphasize chest over triceps.",
      "Lower your body by bending elbows, letting them flare slightly outward.",
      "Descend until upper arms are parallel to the floor or lower, feeling a chest stretch.",
      "Press back up to full extension, squeezing chest and triceps."
    ],
    tips: ["Forward lean = more chest; upright torso = more triceps", "Add weight via dip belt once bodyweight becomes easy", "Don't cut the range of motion short — depth is key for chest activation"]
  },

  // BACK
  {
    id: 5, name: "Deadlift", muscle: "back", difficulty: "advanced",
    sets: "4", reps: "4–6", rest: "4 min",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
    desc: "The ultimate posterior chain exercise. The deadlift builds the entire back, glutes, hamstrings, and traps simultaneously — no other exercise compares for raw strength.",
    steps: [
      "Stand with bar over mid-foot, hip-width stance. Grip just outside legs (double overhand or mixed).",
      "Hinge at hips, bend knees until shins touch bar. Back flat, chest tall, lats engaged.",
      "Take a deep breath, brace core hard, then push the floor away — don't 'pull' the bar up.",
      "As bar passes knees, drive hips forward to full lockout. Squeeze glutes at top.",
      "Lower the bar under control, hinging at hips first before bending knees."
    ],
    tips: ["The bar should stay in contact with your legs the entire lift", "Think 'leg press' not 'back pull' on the way up", "A belt helps brace intra-abdominal pressure at heavy loads"]
  },
  {
    id: 6, name: "Pull-Ups", muscle: "back", difficulty: "intermediate",
    sets: "4", reps: "8–12", rest: "2 min",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80",
    desc: "The gold standard of back training. Pull-ups build a wide, powerful lat spread and develop grip strength, biceps, and rear delts as secondary muscles.",
    steps: [
      "Grip bar shoulder-width or slightly wider, palms facing away (pronated).",
      "Dead hang first, then depress and retract shoulder blades before pulling.",
      "Pull your chest toward the bar, driving elbows down and back.",
      "Control the descent back to full extension — don't drop."
    ],
    tips: ["If you can't do full pull-ups, use band assistance or a lat pulldown first", "Avoid swinging — strict form builds more muscle", "Add weight via belt once you can do 12+ clean reps"]
  },
  {
    id: 7, name: "Barbell Bent-Over Row", muscle: "back", difficulty: "intermediate",
    sets: "4", reps: "8–10", rest: "2 min",
    image: "https://images.unsplash.com/photo-1563205850-e79bf2b5f04b?w=600&q=80",
    desc: "A foundational compound back movement that builds thickness across the entire back — particularly the lats, rhomboids, traps, and rear delts.",
    steps: [
      "Stand with feet hip-width. Hinge to roughly 45° torso angle, overhand grip just outside hips.",
      "Brace core hard, keep back flat with natural arch. Row bar toward lower sternum/upper abs.",
      "Drive elbows back and squeeze shoulder blades together at the top.",
      "Lower under control to full extension."
    ],
    tips: ["Don't row to your belly button — aim for lower chest/upper abs", "Keep your torso angle consistent throughout the set", "A slight knee bend reduces lower back stress"]
  },
  {
    id: 8, name: "Seated Cable Row", muscle: "back", difficulty: "beginner",
    sets: "3", reps: "12–15", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?w=600&q=80",
    desc: "Excellent for building mid-back thickness with constant tension. The neutral grip and seated position remove lower back strain, making it ideal for all levels.",
    steps: [
      "Sit with feet on platform, slight knee bend. Grip cable attachment, sit tall.",
      "Pull handle toward lower abdomen, leading with elbows driving back.",
      "Squeeze shoulder blades together hard at the peak contraction.",
      "Return to full arm extension with a slight forward lean — don't round the back."
    ],
    tips: ["Use a V-bar handle for neutral grip to maximize lat engagement", "Think about pulling your elbows — not the handle", "Pause at the peak contraction before returning"]
  },

  // SHOULDERS
  {
    id: 9, name: "Overhead Press", muscle: "shoulders", difficulty: "intermediate",
    sets: "4", reps: "6–8", rest: "3 min",
    image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80",
    desc: "The foundational pressing movement for building strong, broad shoulders. The overhead press targets all three deltoid heads along with the upper traps and triceps.",
    steps: [
      "Stand with bar in front rack position, just in front of clavicle. Grip just outside shoulder width.",
      "Brace core tight, glutes squeezed. Press bar overhead in a straight vertical path.",
      "As bar passes face, push head through 'the window' — don't crane neck back.",
      "Lock out at the top, shrug traps up slightly. Lower under control."
    ],
    tips: ["This can also be done seated with dumbbells to reduce lower back involvement", "Don't press in front — vertical bar path is most efficient", "A weightlifting belt helps protect the lower back at heavy loads"]
  },
  {
    id: 10, name: "Lateral Raises", muscle: "shoulders", difficulty: "beginner",
    sets: "4", reps: "15–20", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80",
    desc: "The single best exercise for building shoulder width. Lateral raises isolate the medial deltoid head responsible for that wide, capped shoulder look.",
    steps: [
      "Stand tall, dumbbells at sides. Slight bend in elbows, palms facing in.",
      "Raise dumbbells out to the sides with a slight forward lean, leading with the elbows.",
      "Stop when arms are parallel to the floor or just slightly above. Pinky slightly higher than thumb.",
      "Lower slowly with control — the eccentric is crucial for growth."
    ],
    tips: ["Use lighter weight than you think — ego loading here leads to traps, not delts", "The 'pinky up' cue helps rotate the shoulder for better medial delt activation", "Cable lateral raises provide constant tension superior to dumbbells"]
  },
  {
    id: 11, name: "Face Pulls", muscle: "shoulders", difficulty: "beginner",
    sets: "3", reps: "15–20", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80",
    desc: "An essential exercise for rear delt development and shoulder health. Face pulls also strengthen the external rotators, counterbalancing heavy pressing and reducing injury risk.",
    steps: [
      "Set cable to face height with rope attachment. Step back so there's tension on the cable.",
      "Pull rope toward your face, hands splitting to either side of your head.",
      "Elbows should be high and flared outward at the peak. Squeeze rear delts hard.",
      "Slowly return to start with arms fully extended."
    ],
    tips: ["This is also a shoulder health/prehab exercise — do it every session", "Pull the rope 'apart' as well as toward your face for rear delt activation", "Never skip rear delts — they prevent the 'rounded shoulder' look"]
  },
  {
    id: 12, name: "Arnold Press", muscle: "shoulders", difficulty: "intermediate",
    sets: "3", reps: "10–12", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1590507621108-433608c97823?w=600&q=80",
    desc: "Popularized by Arnold Schwarzenegger, this press variation hits all three deltoid heads by incorporating a rotation through the pressing motion.",
    steps: [
      "Hold dumbbells in front of face, palms facing you (reverse grip). Elbows tucked in.",
      "Begin pressing while simultaneously rotating palms to face forward.",
      "Complete the rotation by the time arms are half-extended, press to full lockout.",
      "Reverse the rotation on the way down, returning to starting position."
    ],
    tips: ["The rotation is what makes this exercise hit all delt heads", "Use a weight 20–30% lighter than your regular dumbbell press", "Sit upright against a bench for better isolation"]
  },

  // ARMS
  {
    id: 13, name: "Barbell Curl", muscle: "arms", difficulty: "beginner",
    sets: "4", reps: "10–12", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80",
    desc: "The most iconic arm exercise. The barbell curl allows maximum bicep loading with a stable bar path, making it excellent for building overall bicep size and strength.",
    steps: [
      "Stand with barbell, underhand grip shoulder-width apart. Arms fully extended.",
      "Brace core, keep elbows at sides. Curl the bar up by contracting biceps.",
      "Don't swing the torso — keep upper arms stationary throughout.",
      "Squeeze hard at peak contraction, then lower slowly to full extension."
    ],
    tips: ["EZ bar reduces wrist strain if straight bar is uncomfortable", "Slow the eccentric to 3 seconds for maximum tension", "Supinate (twist outward) at the top to maximize bicep peak contraction"]
  },
  {
    id: 14, name: "Tricep Rope Pushdown", muscle: "arms", difficulty: "beginner",
    sets: "3", reps: "12–15", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?w=600&q=80",
    desc: "A staple tricep isolation exercise that targets all three tricep heads. The rope allows hands to spread at the bottom for better lateral head activation.",
    steps: [
      "Attach rope to high cable. Grip rope with neutral hands, elbows tucked at sides.",
      "Keep upper arms stationary. Push rope down until arms are fully extended.",
      "Spread the rope apart slightly at the bottom, squeezing triceps hard.",
      "Return to starting position with elbows bent at 90° or slightly higher."
    ],
    tips: ["Keep elbows pinned to your sides — don't let them flare out", "Spreading the rope at the bottom maximizes lateral head contraction", "Experiment with different handles: rope, V-bar, straight bar"]
  },
  {
    id: 15, name: "Skull Crushers", muscle: "arms", difficulty: "intermediate",
    sets: "3", reps: "10–12", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=600&q=80",
    desc: "The best exercise for the long head of the tricep, which makes up the bulk of arm mass. Skull crushers allow for maximum stretch and loading of the long head.",
    steps: [
      "Lie on bench, hold EZ bar or dumbbells with arms fully extended above chest.",
      "Keeping upper arms stationary and vertical, lower the weight toward your forehead.",
      "Stop just above the forehead or slightly behind the head for greater stretch.",
      "Extend arms back to lockout by straightening elbows."
    ],
    tips: ["Lower to behind the head (not forehead) for greater long head stretch", "Use EZ bar to reduce wrist strain", "Can be done with dumbbells for independent arm movement"]
  },
  {
    id: 16, name: "Hammer Curl", muscle: "arms", difficulty: "beginner",
    sets: "3", reps: "12–15", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
    desc: "A curl variation using neutral grip that targets the brachialis and brachioradialis, adding overall arm thickness and forearm development.",
    steps: [
      "Hold dumbbells with neutral grip (palms facing each other). Arms at sides.",
      "Curl one or both dumbbells up while keeping the neutral grip throughout the movement.",
      "Don't rotate the wrist — thumbs stay pointing upward the entire time.",
      "Lower with control to full extension."
    ],
    tips: ["Alternating hammer curls allow more focus per arm", "This hits the brachialis, which pushes the bicep up for a bigger peak", "Also great for forearm and grip development"]
  },

  // CORE
  {
    id: 17, name: "Plank", muscle: "core", difficulty: "beginner",
    sets: "3", reps: "45–90 sec", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=600&q=80",
    desc: "The foundational isometric core exercise. The plank builds anti-extension core strength, spine stability, and trains the deep abdominal muscles essential for all lifts.",
    steps: [
      "Start on forearms and toes, body forming a straight line from head to heels.",
      "Engage your core, glutes, and quads. Don't let hips sag or pike upward.",
      "Gaze at the floor, keeping neck neutral. Breathe steadily.",
      "Hold for the target duration. If form breaks, stop and rest."
    ],
    tips: ["Squeeze glutes and quads as hard as you can — it stabilizes the position", "Try not to hold your breath — slow steady breathing is key", "Progress to weighted planks or plank variations as you get stronger"]
  },
  {
    id: 18, name: "Cable Crunch", muscle: "core", difficulty: "beginner",
    sets: "3", reps: "15–20", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1571945192497-12e5c5f40bf9?w=600&q=80",
    desc: "The most effective weighted ab exercise. Cable crunches allow progressive loading of the rectus abdominis for building ab muscle thickness and definition.",
    steps: [
      "Kneel below a high cable with rope attachment, hold ends beside ears.",
      "With hips staying fixed, crunch your upper body downward — 'pull elbows to knees'.",
      "Really round the back and crunch hard at the bottom.",
      "Slowly return to starting position, feeling abs stretch at the top."
    ],
    tips: ["This is how you actually BUILD abs — weighted progressive overload", "Keep hips still — all movement should be at the waist", "Think about 'pulling your ribcage down to your pelvis'"]
  },
  {
    id: 19, name: "Hanging Leg Raise", muscle: "core", difficulty: "intermediate",
    sets: "3", reps: "12–15", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80",
    desc: "One of the most challenging ab exercises, targeting the lower rectus abdominis and hip flexors while also building grip strength from the hanging position.",
    steps: [
      "Hang from a pull-up bar with a firm overhand grip. Body should be straight.",
      "Engage core and tuck pelvis slightly. Raise legs by contracting abs, not just hip flexors.",
      "Bring thighs to at least parallel — ideally to 90° or higher for full range.",
      "Lower with control — don't swing. Eliminate momentum entirely."
    ],
    tips: ["Think 'round your lower back' to recruit abs over hip flexors", "Bend knees first if straight-leg raises are too difficult", "Slow and controlled always beats fast and swingy"]
  },
  {
    id: 20, name: "Ab Wheel Rollout", muscle: "core", difficulty: "advanced",
    sets: "3", reps: "8–12", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?w=600&q=80",
    desc: "One of the most difficult core exercises that trains anti-extension strength across the entire core — the abs, obliques, lats, and lower back must all fire to prevent collapse.",
    steps: [
      "Kneel on padded surface. Hold ab wheel with both hands directly beneath shoulders.",
      "Brace core as hard as possible. Roll the wheel forward, extending body toward floor.",
      "Go as far forward as you can while maintaining a rigid body. Don't let hips sag.",
      "Pull back to start using core strength — not momentum."
    ],
    tips: ["Start by rolling to a wall — it limits range for beginners", "The eccentric (rolling forward) builds the most strength", "Full rollouts require enormous core strength — earn them over time"]
  },

  // LEGS
  {
    id: 21, name: "Barbell Back Squat", muscle: "legs", difficulty: "intermediate",
    sets: "4", reps: "6–8", rest: "3 min",
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?w=600&q=80",
    desc: "The king of lower body exercises. The back squat builds quad, hamstring, and glute mass while also building core strength and full-body stability.",
    steps: [
      "Set bar on upper traps/rear delts. Grip bar just outside shoulders, chest tall.",
      "Step back, feet shoulder-width. Toes pointed slightly outward.",
      "Break at hips and knees simultaneously, sit back and down, keeping chest up.",
      "Descend to at least parallel (hip crease below knee). Drive through the floor to stand.",
      "Breathe in at top, hold during descent and push phase, exhale as you rise."
    ],
    tips: ["Push your knees out over your toes — don't let them cave inward", "'Sit between your legs' rather than sitting back — this is not a good morning", "High bar squats favor quads; low bar squats shift load to glutes/posterior chain"]
  },
  {
    id: 22, name: "Romanian Deadlift", muscle: "legs", difficulty: "intermediate",
    sets: "3", reps: "10–12", rest: "2 min",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80",
    desc: "The premier hamstring and glute exercise. The RDL provides an unmatched hamstring stretch under load, making it the best exercise for building the posterior chain.",
    steps: [
      "Stand with barbell at hip height or hold dumbbells in front of thighs.",
      "Hinge at hips, pushing them backward while lowering the bar along your legs.",
      "Feel a deep hamstring stretch at the bottom — go until your back begins to round.",
      "Drive hips forward powerfully to return to upright, squeezing glutes at lockout."
    ],
    tips: ["The barbell should 'shave your legs' all the way down and up", "Soft knee bend throughout — this is a hip hinge, not a squat", "The hamstring stretch is the key — don't cut the range short"]
  },
  {
    id: 23, name: "Leg Press", muscle: "legs", difficulty: "beginner",
    sets: "4", reps: "10–15", rest: "2 min",
    image: "https://images.unsplash.com/photo-1535914254981-b5012eebbd15?w=600&q=80",
    desc: "A machine compound movement that allows heavy quad loading without spinal stress. Great for building quad mass and allows easy foot placement variation to target different areas.",
    steps: [
      "Sit in machine, back flat against pad. Place feet shoulder-width on platform.",
      "Unlock the safeties and lower the sled by bending knees toward chest.",
      "Go as deep as range allows without lower back peeling off the seat.",
      "Press through heels to full extension — don't lock knees out completely."
    ],
    tips: ["High foot placement targets glutes/hamstrings; low placement hits quads more", "Never lock knees — keep slight tension in the joint", "Feet wider with toes out hits inner quads and adductors"]
  },
  {
    id: 24, name: "Walking Lunges", muscle: "legs", difficulty: "beginner",
    sets: "3", reps: "12 per leg", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=600&q=80",
    desc: "A unilateral exercise that improves balance, targets quads, hamstrings, and glutes, and corrects muscle imbalances between legs.",
    steps: [
      "Stand tall with dumbbells or barbell. Step forward with one leg, landing on heel.",
      "Lower back knee toward the floor until front thigh is parallel to ground.",
      "Ensure front knee stays over (but not beyond) front toes.",
      "Push through the front heel to rise, then step forward with the other leg."
    ],
    tips: ["Keep torso upright — don't lean excessively forward", "The longer the stride, the more glute emphasis; shorter stride targets quads more", "Add dumbbells for progressive overload, or a barbell for max loading"]
  },

  // GLUTES
  {
    id: 25, name: "Hip Thrust", muscle: "glutes", difficulty: "beginner",
    sets: "4", reps: "12–15", rest: "2 min",
    image: "https://images.unsplash.com/photo-1583454155184-870a1f63aebc?w=600&q=80",
    desc: "The most effective glute isolation exercise. Hip thrusts place peak tension on the glutes at full hip extension, making them the top exercise for glute size and strength.",
    steps: [
      "Sit against a bench, barbell over hips (use a pad). Plant feet hip-width, heels near glutes.",
      "Drive hips upward by squeezing glutes, extending until body forms a straight line.",
      "Hold at the top for 1–2 seconds, really squeezing glutes hard.",
      "Lower under control and repeat — don't touch floor between reps."
    ],
    tips: ["Chin should be tucked — don't hyperextend the neck", "Push through heels and outer edges of feet", "Partial reps with heavier weight can be effective for strength"]
  },
  {
    id: 26, name: "Bulgarian Split Squat", muscle: "glutes", difficulty: "advanced",
    sets: "3", reps: "10–12 per leg", rest: "2 min",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=600&q=80",
    desc: "The most challenging single-leg exercise, building quad and glute strength while also developing balance, stability, and correcting left-right imbalances.",
    steps: [
      "Place rear foot on bench behind you, front foot forward with space to lunge.",
      "Hold dumbbells at sides or barbell on back. Keep torso upright.",
      "Descend until rear knee nearly touches floor and front thigh is parallel.",
      "Drive through the front heel to rise. Complete all reps on one leg before switching."
    ],
    tips: ["This is brutally difficult — respect it and start light", "Front foot placement determines emphasis: further = more glutes, closer = more quads", "The rear foot on the bench is for balance, not to push — all work done by front leg"]
  },
  {
    id: 27, name: "Cable Kickback", muscle: "glutes", difficulty: "beginner",
    sets: "3", reps: "15–20 per leg", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    desc: "A targeted isolation exercise for the glutes that allows constant cable tension through the full range of motion. Excellent for finishing a glute workout.",
    steps: [
      "Attach ankle cuff to low cable. Face the machine, slight forward lean, hands on frame.",
      "Kick the cuffed leg back and up, squeezing the glute hard at the peak extension.",
      "Keep the movement controlled — the power comes from glute contraction, not momentum.",
      "Return to start with full control and repeat."
    ],
    tips: ["Slight forward lean is natural — just don't collapse your back", "Point toes slightly downward at peak extension to maximize glute squeeze", "This is a finisher exercise — use lighter weight and higher reps"]
  },

  // BONUS
  {
    id: 28, name: "Farmer's Carry", muscle: "core", difficulty: "intermediate",
    sets: "3", reps: "40m walk", rest: "90 sec",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    desc: "A loaded carry that builds grip strength, core stability, trap mass, and overall athleticism. One of the most functional exercises available.",
    steps: [
      "Pick up heavy dumbbells, kettlebells, or trap bar. Stand tall.",
      "Walk with purpose — steady pace, upright posture, shoulders back.",
      "Breathe steadily. Don't let the weight pull you to one side.",
      "Set down carefully, rest, and repeat."
    ],
    tips: ["Go heavy — this should be hard to hold for the target distance", "Keep shoulders packed (depressed, not shrugged)", "Farmer carries build traps better than almost any direct trap exercise"]
  },
  {
    id: 29, name: "Box Jump", muscle: "legs", difficulty: "intermediate",
    sets: "4", reps: "5–6", rest: "2 min",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80",
    desc: "A plyometric power exercise that trains explosive lower body strength, fast-twitch muscle fiber development, and athletic performance.",
    steps: [
      "Stand arm's-length from the box, feet shoulder-width, slight bend in knees.",
      "Swing arms back and dip slightly, then explode — swinging arms forward as you jump.",
      "Land softly on the box with both feet, knees slightly bent to absorb impact.",
      "Step back down (never jump back down — injury risk). Reset and repeat."
    ],
    tips: ["Land soft — loud landings = poor technique and joint stress", "Start with a lower box height and build up progressively", "This is a power exercise — rest adequately between sets"]
  },
  {
    id: 30, name: "Battle Ropes", muscle: "core", difficulty: "intermediate",
    sets: "4", reps: "30 sec on / 30 sec off", rest: "60 sec",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&q=80",
    desc: "A high-intensity conditioning tool that builds upper body endurance, explosive power, and cardiovascular fitness while shredding core stability.",
    steps: [
      "Hold rope ends with a firm grip, feet shoulder-width, athletic stance.",
      "Alternate arms rapidly, creating continuous powerful waves in the ropes.",
      "Keep core braced and maintain athletic posture throughout the interval.",
      "Rest for equal time, then repeat."
    ],
    tips: ["Intensity matters — half-effort waves give half results", "Try double waves, lateral slams, and circles for variety", "Combine with other exercises for brutal conditioning circuits"]
  }
];

// ── STATE ─────────────────────────────────────
let currentFilter   = 'all';
let currentDiff     = 'all';
let currentSearch   = '';
let activeExercise  = null;

// ── RENDER CARDS ──────────────────────────────
function getFiltered() {
  return exercises.filter(ex => {
    const muscleMatch = currentFilter === 'all' || ex.muscle === currentFilter;
    const diffMatch   = currentDiff   === 'all' || ex.difficulty === currentDiff;
    const searchMatch = currentSearch === '' ||
      ex.name.toLowerCase().includes(currentSearch) ||
      ex.muscle.toLowerCase().includes(currentSearch);
    return muscleMatch && diffMatch && searchMatch;
  });
}

function renderCards() {
  const grid    = document.getElementById('exercisesGrid');
  const noRes   = document.getElementById('noResults');
  const filtered = getFiltered();

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
    return;
  }
  noRes.style.display = 'none';

  grid.innerHTML = filtered.map((ex, i) => `
    <div class="exercise-card fade-in-up" style="animation-delay:${i * 0.06}s"
         onclick="openModal(${ex.id})">
      <div class="card-img">
        <img src="${ex.image}" alt="${ex.name}" loading="lazy" />
        <span class="card-muscle-tag">${ex.muscle}</span>
        <span class="card-diff ${ex.difficulty}">${ex.difficulty}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${ex.name}</h3>
        <p class="card-desc">${ex.desc}</p>
        <div class="card-meta">
          <span><i class="fa-solid fa-layer-group"></i> ${ex.sets} sets</span>
          <span><i class="fa-solid fa-rotate"></i> ${ex.reps} reps</span>
          <span><i class="fa-solid fa-clock"></i> ${ex.rest} rest</span>
        </div>
        <div class="card-cta">
          <span>View Exercise</span>
          <i class="fa-solid fa-arrow-right"></i>
        </div>
      </div>
    </div>
  `).join('');

  // observe for fade-in
  observeCards();
}

// ── INTERSECTION OBSERVER ──────────────────────
function observeCards() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in-up').forEach(el => obs.observe(el));
}

// ── MODAL ─────────────────────────────────────
function openModal(id) {
  const ex = exercises.find(e => e.id === id);
  if (!ex) return;
  activeExercise = ex;

  const stepsHTML = ex.steps.map((s, i) => `
    <div class="modal-step">
      <div class="step-num">${i + 1}</div>
      <p>${s}</p>
    </div>`).join('');

  const tipsHTML = ex.tips.map(t => `
    <div class="modal-tip">
      <i class="fa-solid fa-bolt"></i>
      <span>${t}</span>
    </div>`).join('');

  document.getElementById('modalInner').innerHTML = `
    <img class="modal-hero-img" src="${ex.image}" alt="${ex.name}" />
    <div class="modal-content">
      <div class="modal-badges">
        <span class="modal-badge">${ex.muscle}</span>
        <span class="modal-badge">${ex.difficulty}</span>
      </div>
      <div class="modal-header">
        <h2 class="modal-title">${ex.name}</h2>
      </div>
      <div class="modal-stats-row">
        <div class="modal-stat"><div class="ms-val">${ex.sets}</div><div class="ms-lbl">Sets</div></div>
        <div class="modal-stat"><div class="ms-val">${ex.reps}</div><div class="ms-lbl">Reps</div></div>
        <div class="modal-stat"><div class="ms-val">${ex.rest}</div><div class="ms-lbl">Rest</div></div>
      </div>
      <p class="modal-desc">${ex.desc}</p>
      <div class="modal-section-title">How to Perform</div>
      <div class="modal-steps">${stepsHTML}</div>
      <div class="modal-section-title">Pro Tips</div>
      <div class="modal-tips">${tipsHTML}</div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  activeExercise = null;
}

// ── FILTERS ────────────────────────────────────
document.getElementById('muscleGrid').addEventListener('click', e => {
  const btn = e.target.closest('.muscle-btn');
  if (!btn) return;
  document.querySelectorAll('.muscle-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = btn.dataset.filter;
  renderCards();
  document.getElementById('exercises').scrollIntoView({ behavior: 'smooth' });
});

document.querySelectorAll('.diff-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentDiff = btn.dataset.diff;
    renderCards();
  });
});

document.getElementById('searchInput').addEventListener('input', e => {
  currentSearch = e.target.value.toLowerCase().trim();
  renderCards();
});

// ── MODAL EVENTS ───────────────────────────────
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── NAVBAR SCROLL ─────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER ─────────────────────────────────
document.getElementById('hamburger').addEventListener('click', function() {
  this.classList.toggle('open');
  document.getElementById('mobileNav').classList.toggle('open');
});

function closeMobile() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
}

// ── CUSTOM CURSOR ──────────────────────────────
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor grow on hover
document.querySelectorAll('a, button, .exercise-card, .muscle-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
    follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    follower.style.borderColor = 'rgba(230,51,41,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.borderColor = 'rgba(230,51,41,0.5)';
  });
});

// ── INIT ───────────────────────────────────────
renderCards();

// Observe tip cards and program cards
setTimeout(() => {
  document.querySelectorAll('.tip-card, .program-card').forEach((el, i) => {
    el.classList.add('fade-in-up');
    el.style.animationDelay = i * 0.1 + 's';
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    obs.observe(el);
  });
}, 100);

console.log('%c FORGE 🏋️ ', 'background:#e63329;color:#fff;font-size:20px;padding:8px 16px;border-radius:4px;font-weight:bold;');
console.log('%c Exercise Library Loaded — ' + exercises.length + ' exercises ready', 'color:#e63329;font-size:12px;');
