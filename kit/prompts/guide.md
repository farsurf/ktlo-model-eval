# Keep the Lights On: player's guide

## 0. How Players Play

Before every run the screen goes black and shows two lines: "Keep the lights on until help arrives" and "Finding the
missing scientist will help". What a player is after: to live until help arrives (help comes on a later counting day:
the more nights the team lives through, and the higher its day multiplier, the sooner), with the generator fuelled and
growing, since its light is what keeps the team alive; and to finish the Serum Plan, whose four steps include finding
the missing scientist, Dr. Reyes.

How a run goes, as the game's design intends it:
- Moment to moment (5-30 s): smash a car, kill a zombie, open a container, pour a can into the generator, put a battery
  on the charger. That brings fuel, batteries and gear, and the light grows.
- Each day (4.5 min): by day, go out: smash cars for fuel and batteries, break furniture for wood, go into restaurants and
  shops for food, fight profession zombies for their gear, do the next Serum step. When the radio says dark is near,
  head back: pour the fuel in, put empty batteries on the charger, let the wood and parts you carry out at the Dismantler. At
  night only the lit camp is safe: refuel, cook,
  craft, fight the raids; going out means a flashlight and the Night Giant.
- Over the run: generator level 1 to 6, workbench level 1 to 4, the Serum Plan's four steps, beds for the multiplier.
- Rainy days (from the 5th real day, see 17): the generator burns 6 times as fast all that day and night; at levels 1-5
  a tank full at dawn is nearly empty by the next dawn, and one not full runs dry in the night. A car opened in the rain
  still drops its batteries and parts, but its gas cans come out waterlogged: no fuel until a day in a Fuel Locker
  (workbench level 2) dries them, so no help that day. Players get through rain on fuel kept back from dry days (dry
  cans, charged batteries) and a tank topped up at dawn. Fuel poured into a full tank goes to the next level, not into
  the tank, so it is no reserve.
- A blackout at night (from night 2, see 3): the Night Giant comes for the camp as a Blood Moon Giant, faster than your
  sprint. It cannot be hurt; a lit flashlight held on it for a moment freezes it for 1-5 s, shorter each time that night
  (see 13). Use each freeze to pour fuel in (the relit camp holds it back) or to get through a doorway, which it cannot
  pass (stay more than 2 grids inside: its arm reaches in, see 15).

Choices players weigh: fuel into the generator or kept for other uses; how far to go by day (farther shops have better
food and stronger profession zombies better gear, but if you cannot get back before dark you spend the night out
there); what the bag carries (fuel, wood, parts, food and gear all compete for its slots); when to do the next Serum step
(early raises the multiplier sooner; guards too strong for you waste the time); whether to go out at night.

Stronger gear makes tasks faster: a better smashing tool opens a car in fewer hits, a better weapon kills in fewer
swings, a better flashlight holds more charge and some stun the Giant longer (see 13). Players get it from profession
zombies, the workbench and the traders.

In a team, players split the work: fuel (cars, batteries, pouring), scavenging (far containers), supplies (food,
cooking), guarding (raids, Serum sites) and support (reviving, farming, escorting Dr. Reyes).

## 1. Goal and Run Endings

### The Goal
Survive in the quarantined town, maintain generator power, expand the camp, and complete the Serum Plan until evacuation. If the generator runs out of fuel, the camp lights, electric grid, and defenses shut down, exposing survivors to lethal darkness and the Night Giant.

### How a Run Ends

#### Team Defeat (Total Wipe)
A run ends in defeat when all living survivors in the room are downed at the same time and no self-revive abilities, player interventions, or powered medical pods remain. Upon wipe, the final summary screen displays:
- Days survived (`You lasted {n} days` or `You lasted 1 day`).
- Total survival duration in real minutes and seconds (`{m}:{s}`).
- Cause of downfall:
  - `Downed by the {name}`: Downed by an enemy or raider.
  - `Caught by the Night Giant`: Captured by the Night Giant.
  - `Starved`: Hunger meter reached 0 and drained all remaining health.
  - `A snare got you`: Triggered a lethal snare trap.
  - `Struck by lightning`: Hit by outdoor lightning during a thunderstorm.
  - `You went down`: Other miscellaneous hazards.

#### Evacuation by Helicopter
Evacuation offers the primary victory condition:
- **Arrival**: After a long survival, a rescue helicopter comes at dawn. The game does not tell survivors when; its first arrival is a surprise.
- **Evacuation Vote**:
  - The pilot lands over the camp and delivers news of the outside world.
  - A team prompt appears: `Board the tanker or stay here?` with choices `Board` or `Stay`.
  - Every connected survivor votes.
  - Decision rule: Majority vote.
  - Tie rule: A tie vote resolves to `Stay` (`evac_tie_rule = stay`).
- **Boarding Outcome**:
  - If `Board` wins, the run concludes with a cinematic departure (`Out at sea, the tanker's lights come into view.`).
  - Medals awarded: 3 medals on standard difficulty (8 medals on hard difficulty), plus 1 bonus medal the first time a team boards an airlift.
  - If the Serum Plan is complete, Dr. Reyes loads the completed cure aboard (`Is that the serum? Bring it on board, the fleet needs it.`).
  - If incomplete, the pilot departs with the crew (`No serum yet? Finish it, and I'll come back for it.`).
- **Staying Outcome**:
  - If `Stay` wins, the team remains in endless survival mode. The helicopter departs and comes back much later.

### The Serum Plan (Main Quest)
The Serum Plan has four steps, shown on the camp Serum Progress Board. At each site the guards and the key holder wear a band on the left upper arm in the colour of that site's door. The four steps may be done in any order. Each of the three things counts the moment it is let go at the Lab Area at the edge of the camp light, whether Dr. Reyes is back or not: its device stands there, and when Dr. Reyes is back she sets up the Lab Bench in the same place. Completing each step grants a permanent +1 bonus to the Counting Day multiplier (up to +4 total) and advances the main story:

1. **Step 1: Dr. Reyes**
   - **Location**: Elementary School (Ring 2), inside the school library behind a locked red door (`key_red`).
   - **Guards**: 5 Runner zombies patrolling the playground in an arc.
   - **Execution**: Eliminate all 5 playground runners. Once the playground is cleared, the Janitor Zombie exits the building holding the red door key. Defeat the Janitor Zombie to obtain `key_red`.
   - **Escort**: Open the library door. Dr. Reyes will greet you (`Thank you! Lead the way. I'll stay close.`) and follow the rescuer at walking speed (keeping 2–3 grids distance). If the player moves further than 15 grids away, Dr. Reyes squats in place (`Too fast! I'll hide here and wait.`) until a player re-enters within 5 grids.
   - **Installation**: Guide Dr. Reyes into the camp safe zone. She permanently sets up the camp Lab Bench at the edge of the light, checks off Step 1 on the progress board, and adds +1 to the day multiplier.
2. **Step 2: Sample Cooler**
   - **Location**: Dock Aquarium (Ring 4), inside the cold storage room behind a locked blue door (`key_blue`).
   - **Execution**: Clear the aquarium security guards outside the room. The Aquarium Guard Zombie emerges with `key_blue`. Unlock the blue door to retrieve the `Sample Cooler`.
   - **Transport**: The Sample Cooler cannot fit into any backpack (`drag_only`). It must be dragged by hand back to camp across the ground and let go at the Lab Area (the Lab Bench once Dr. Reyes is back).
   - **Reward**: Checked off on the board; +1 day multiplier.
3. **Step 3: Portable Centrifuge**
   - **Location**: Fairground Manager's Office (Ring 4), a one-room hut beside the haunted house, behind a locked yellow door (`key_yellow`).
   - **Execution**: Clear the 2 Bloater guards on the open ground in front of the office. The Fairground Manager Zombie then comes out of the office with `key_yellow`; defeat it. Unlock the yellow door: the `Portable Centrifuge` stands in the room behind it.
   - **Transport**: Too heavy for backpacks (`drag_only`). Must be dragged by hand back to camp and let go at the Lab Area (the Lab Bench once Dr. Reyes is back).
   - **Reward**: Checked off on the board; +1 day multiplier.
4. **Step 4: Culture Reagents**
   - **Location**: Children's Hospital Isolation Ward (Ring 6), behind a locked grey door (`key_grey`).
   - **Execution**: The ward corridor is patrolled by 6 Armored Zombies and the Head Nurse Zombie (who continuously heals surrounding zombies for 3 HP/s in a 20-unit radius). Eliminate the guards and defeat the Head Nurse Zombie to obtain `key_grey`.
   - **Transport**: The Culture Reagents crate fits inside a backpack (`take_categories`). Pick it up or store it in a bag, return to camp, and let it out of the bag at the Lab Area (the Lab Bench once Dr. Reyes is back).
   - **Reward**: Checked off on the board; +1 day multiplier.

When the last of the four steps is done, whichever it is, Dr. Reyes finishes the cure (`It's done. The serum works. I'm going to try the radio.`) and contacts external command.

---

## 2. Day, Night, and Time Cycles

### Real-Time Schedule
- **Real Day Total**: 270 seconds (4.5 real minutes).
  - **Daytime**: 180 real seconds. Full visibility; solar racks charge; zombies have standard daytime perception; camp floodlights stay dim (`flood_day_factor = 0`).
  - **Night Warning (Dusk)**: Triggers at 20 seconds before nightfall (Day 2:40 mark). Overhead notice: `It's nearly dark.` Sky darkens.
  - **Nightfall Transition**: Takes 2.5 seconds. Camp floodlights ramp up to full power; streetlights within the powered grid illuminate in warm yellow.
  - **Nighttime**: 90 real seconds. Pitch darkness outside lighted areas; Night Giant hunts; night zombie packs spawn.
  - **Dawn Transition**: Takes 0.8 seconds. Streetlights turn off; bird calls sound; morning radio report broadcasts.

### Day Multiplier and Counting Days
- **Counting Day vs. Real Day**: Game milestones, enemy scaling, and medals track the **Counting Day**, not elapsed real days.
- **Dawn Advance**: At the dawn of every real day, the counting day increments by the team's active multiplier:
  $$\text{Counting Day}_{\text{new}} = \text{Counting Day}_{\text{old}} + \text{Multiplier}$$
- **Multiplier Calculation**:
  - Base Multiplier: 1.
  - +1 per completed Serum Plan step (Dr. Reyes, Sample Cooler, Centrifuge, Culture Reagents; max +4).
  - +1 per constructed camp bed (Old Wooden Bed Frame, Cot, Bunk Bed, Powered Care Bed; max +4).
  - Maximum Multiplier Cap: 9 (`multiplier_max = 9`).

### Radio Broadcasts and Calendar Events
A camp emergency radio sits in camp from spawn. Broadcasts convey critical timing information:
- **Day 1 (Spawn + 5s)**: Military channel announcement: `Helicopters arrive in 72 hours. Stay in the light.`
- **First Morning Counting Day > 3**: Military channel announcement: `Evacuation postponed. Stay where you are.` Afterward, the military frequency goes permanently silent with static.
- **Daily Dawn Greeting**: The civilian DJ broadcasts: `Morning, everybody. Another night behind us.`
- **Day Medals**:
  - The HUD shows the day of the next medal: `Next: Day {n}`.

---

## 3. The Camp and the Safe Zone

### Camp Center
The camp is established in Ring 0 (Community Park). It contains:
- The Generator at its direct center.
- Electric Stove (comes pre-installed with the generator; heats raw food; shuts down during blackouts).
- Charging Post (comes pre-installed; charges player flashlights; shuts down during blackouts).
- Emergency Radio (broadcasts warnings; holds weather/event modification cards).
- Serum Progress Board (tracks the 4 steps of the cure).
- Workbench (crafting station).

### Safe Zone Light Pool
- **Illumination**: Generated by an overhead white floodlight (1100 candela spot from a height of 14–24.9 meters).
- **Radius**: Dictated strictly by Generator Level:
  - Level 1: 25 map units.
  - Level 2: 35 map units.
  - Level 3: 45 map units.
  - Level 4: 55 map units.
  - Level 5: 65 map units.
  - Level 6: 80 map units.
- **Safe Zone Rules**:
  - Natural health regeneration is **2.0 HP per second** (starts after 5 seconds without taking damage).
  - Cold bar drains are paused and completely restored.
  - Electric stove and charging post operate.
  - The Night Giant and second monsters will not enter the safe zone pool on standard nights.
  - Spawning of night zombie packs inside the pool is suppressed.
- **Outside the Safe Zone**:
  - Natural health regeneration is reduced to **0.3 HP per second** (also requires 5 seconds without damage).
  - Exposure to freezing weather (if cold mechanics apply) drains the cold bar.

### Electrified Perimeter Fence
- Runs along the outer boundary line of the camp safe zone.
- Normal zombies that contact the energized fence receive a shock knockback and cannot cross. (Exception: if a player inside the camp attacks a zombie outside, that zombie may breach the perimeter in aggro chase).
- Raiders can cut a 2-meter section of fence (`fence_cut_span_m = 2`) using cutters.
- Repairing breaches:
  - Can be repaired instantly by spending **2 Wood** from the camp's balance (the workbench signs) at the cut section (takes 2.0 seconds).
  - Breached fence sections automatically repair at dawn if the generator is actively running.
  - During a blackout, the entire fence loses electrical charge and provides zero protection.

### The Power Grid
- **Grid Radius**: Extends significantly beyond the camp safe zone:
  - Level 1: 167 map units (covers Ring 1).
  - Level 2: 277 map units (covers Ring 2).
  - Level 3: 397 map units (covers Ring 3).
  - Level 4: 517 map units (covers Ring 4, including strongholds).
  - Level 5: 667 map units (covers Ring 5).
  - Level 6: 817 map units (covers Ring 6 to the quarantine cordon).
- **Grid Functions**:
  - Streetlights along roads turn on with dim warm-yellow lamps. These illuminate routes and highlight connected blocks on the tablet map, but **do not count as safe zones** (they do not repel monsters or grant 2 HP/s regen).
  - Disperses the dense chemical fog wall at the frontier boundary as the generator levels up.
  - Powers grid-connected white floodlights inside conquered strongholds, subway stations, and fairground zones. These lights mimic camp floodlights and repel monsters while the camp generator runs.
  - **Haunted House Maze Exception**: The Haunted House and its interior maze in the fairground never count as safe zone space. Beginning 20 seconds before nightfall (`dusk`), the Night Giant can spawn directly inside the maze corridors even if the district is connected to the grid.

### Blackout (Fuel Reaches 0)
When the fuel tank hits 0, the generator shuts down. Notice: `The generator stopped. You are no longer safe.`
- **Total Power Outage**: Safe zone floodlights, grid streetlights, electrified fence, electric stove, charging post, and connected stronghold lights turn off immediately.
- **Tablet Map Shutdown**: The tablet map loses its sync signal and becomes a pitch-black screen (`map_dark_color = #050505`).
- **Healing Disabled**: Natural health regeneration drops to **0 HP/sec map-wide** (both inside and outside camp). Health can only be recovered through bandages, medkits, or healing foods.
- **Guaranteed Blood Moon Giant**: The Night Giant instantly spawns in an enraged Blood Moon state 30 map units outside the camp (on all nights except Night 1).
- **Restarting**: Pouring any valid fuel item restarts the generator. Lights restore sequentially across 1.0 second (`relight_sec = 1`).

---

## 4. Generator Mechanics and Upgrades

### Fuel Tank vs. Upgrade Progress
The generator has two distinct gauges:
1. **Fuel Tank**: Measures stored fuel units available for burning. When Fuel > 0, the generator runs. When Fuel = 0, a blackout occurs.
2. **Upgrade Progress**: Measures fuel invested toward reaching the next generator tier.
3. **Pouring Allocation Rule**:
   - Any fuel added (via cans, barrels, or batteries) **fills the Fuel Tank first**.
   - If the Fuel Tank is full, all remaining fuel from that item is credited to **Upgrade Progress**.
   - Once Upgrade Progress meets the level's requirement, the generator immediately advances to the next tier.
   - Upon upgrading, the tank capacity expands, but the **current fuel inside remains unchanged**, and Upgrade Progress resets to 0.
   - **Level 1 Exception**: Upgrading from Level 1 to Level 2 is the only upgrade that automatically refills the fuel tank to its new maximum capacity (40 units). All subsequent upgrades do not refill the tank.
   - **Level 6 Cap**: At Level 6, there is no further tier (`upgrade_cost = -1`). Any fuel poured beyond the 120-unit tank capacity is discarded (`sign_max`).

### Generator Level Statistics (Solo Base)
Distances here are in map units; 1 map unit is 0.36 m, and the positions and distances in your state are metres.

| Level | Generator Name | Tank Capacity | Upgrade Cost | Safe Radius (map units, metres) | Grid Radius (map units, metres) | Base Burn Rate | Tower Cap |
|---|---|---|---|---|---|---|---|
| **1** | Compact Portable Generator | 20 units | 6 units | 25 units (9 m) | 167 units (60 m) | 0.011 units/s | 0 |
| **2** | Gas Generator Set | 40 units | 11 units | 35 units (13 m) | 277 units (100 m) | 0.021 units/s | 2 |
| **3** | Mid-size Generator Set | 60 units | 30 units | 45 units (16 m) | 397 units (143 m) | 0.032 units/s | 4 |
| **4** | Twin Generator Set | 80 units | 50 units | 55 units (20 m) | 517 units (186 m) | 0.042 units/s | 6 |
| **5** | Trailer Power Station | 100 units | 255 units | 65 units (23 m) | 667 units (240 m) | 0.053 units/s | 8 |
| **6** | Industrial Power Plant | 120 units | Max (-1) | 80 units (29 m) | 817 units (294 m) | 0.037 units/s | 8 |

#### Level 1 Special Fuel Rule
The Level 1 generator starts 100% full (20/20 fuel). **It burns zero fuel for the entirety of Day 1 and Night 1**. Even if players upgrade the generator to Level 2 or Level 3 during Day 1, fuel consumption remains 0 until dawn of Day 2.

### Multiplayer Scaling
The live game adjusts generator requirements, tank volume, and world parameters based on initial survivor count:

| Players | Generator Upgrade Scale | Tank Capacity Scale | Spawn Small Cans | Lv 5–6 Cost Mult | Burn Mult (Lv 4+) | Raid Count Mult |
|---|---|---|---|---|---|---|
| **1** | 1.00 | 1.00 (20–120) | 6 | 0.70 (cost 178.5) | 1.00 | 0.60 |
| **2** | 1.00 | 1.25 (25–150) | 6 | 1.00 (cost 255) | 1.00 | 0.80 |
| **3** | 1.17 | 1.50 (30–180) | 8 | 1.00 (cost 298.3) | 1.00 | 1.00 |
| **4** | 1.33 | 1.75 (35–210) | 8 | 1.00 (cost 339.1) | 1.00 | 1.20 |
| **5** | 1.50 | 2.00 (40–240) | 9 | 1.00 (cost 382.5) | 1.00 | 1.40 |

### Fuel Burn Multipliers
Actual fuel consumption per second is computed dynamically:
$$\text{Drain Rate} = \text{Base Drain} \times \text{Player Scaling} \times \text{Weather Mult} \times (1 + 0.3 \times \text{Leftover Raiders})$$
- **Clear Weather**: `Weather Mult = 1.0`.
- **Rain / Thunderstorm**: `Weather Mult = 6.0`. The generator sputters, shakes, and releases steam clouds (`damp`).
- **Level 6 Rain Canopy / Rain Cover Mod**: Halves the weather penalty in excess of 1.0. Under rain (6.0), the effective weather factor becomes `1.0 + (5.0 / 2) = 3.5`.
- **Leftover Raiders Penalty**: Each raider alive around the camp at dawn adds a compounding +30% (+0.3) increase to the generator's fuel consumption rate until slain.

### Overhead Signs and Low Fuel Warnings
- **Overhead Sign**: Floating above the generator:
  - If tank has room for $\ge 1$ gas can: `Level {level} fuel tank: {x}/100`.
  - If tank is 100% full: `Level {level} progress: {x}/100`.
  - When reaching max tier: `Generator Level 6`.
- **Floating Numbers**:
  - `+{x} Fuel`: Portions directed into the fuel tank.
  - `+{x} Upgrade`: Portions directed into upgrade progress.
- **Low Tank Warning**: When current fuel drops below 20% of capacity (`low_fuel_fraction = 0.2`), camp floodlights flicker visibly at 3 Hz (dimming by 60%), and the camp icon on the HUD flashes red.

### Camp Growth by Level
Upgrading the generator automatically places decorative and structural camp furniture:
- Level 2: Park Bench placed at radius 4.3m (-150°).
- Level 3: Picnic Table placed at radius 4.6m (160°).
- Level 4: Canvas Tent placed at radius 5.6m (-105°).
- Level 5: Shipping Container placed at radius 5.3m (105°).
- Level 6: Wooden Construction Hoarding perimeter placed at radius 7.4m.

---

## 5. Fuel Sources and Energy Management

### Complete Fuel Table

| Fuel Item | Fuel Value | Bag Slots | Acquisition Method | Properties & Restrictions |
|---|---|---|---|---|
| **Small Gas Can** (`gas_can_small`) | 1 unit | 1 slot | Smashing sedans, pickups, buses; raiders (50%); burner zombies (40%). | Most common fuel. Held in one hand or stored in bag. |
| **Waterlogged Gas Can** (`gas_can_wet`) | 0 units | 1 slot | Smashing cars during rain. | Cannot be poured or refined. Must dry in a Fuel Locker for 1 real day to become a Small Gas Can. |
| **Spare Jerrycan** (`spare_jerrycan`) | 3 units | 1 slot | House driveways (30% chance), garages (3–4 cans), auto repair shops. | Green metal can. Can also be loaded as flamethrower ammo. |
| **Biodiesel** (`biodiesel`) | 2 units | 1 slot | Refined in Biodiesel Still. | Recipe: 2 Wood, 4 Food, 2 Old Boots, or 6 Feathers $\rightarrow$ 1 Biodiesel jug. The wood is wood pieces brought to the still (let out of the bag beside it, or dragged on); wood already chewed by the Dismantler cannot be burned. |
| **Gasoline Barrel** (`gas_barrel`) | 6 units | 1 slot (or drag) | Gas station pumps, tanker trucks, wooden, iron and army chests, mechanic zombies (5%). | Steel drum. Usable as flamethrower ammo. Can be dragged or bagged. |
| **Diesel Barrel** (`diesel_barrel`) | 30 units | Drag only | Field oil wells, camp pump jacks, refinery zones, forklift zombies (100%), large industrial buildings. | Heavy yellow drum. **Cannot enter bags**. **Cannot be used in flamethrowers** (diesel does not ignite). |
| **Charged Car Battery** (`battery_charged`) | 3 units | 1 slot | Charged on Solar Rack for 1 full daytime. | Grey battery with green LED. Poured into generator for 3 units, reverting to Empty Battery. |
| **Empty Car Battery** (`battery_empty`) | 0 units | 1 slot | Smashing cars (see the vehicle table), auto parts stores, garages, warehouse clubs, truck stops, junkyards, post office mail trucks. | Placed on solar rack to recharge. |
| **Charged Lithium Pack** (`lithium_charged`) | 5 units | 1 slot | Charged on Solar Rack over 2 full daytimes. | Adds 5 units to generator. No camp device takes a battery in this version. |
| **Empty Lithium Pack** (`lithium_empty`) | 0 units | 1 slot | Smashing Electric Cars (100%), RV Trader (60 cash, +30 each time), car dealership. | Placed on solar rack to recharge. |

### Pumping and Extraction Sites
- **Gas Station Pumps**: Gas station underground tanks hold 5 Gasoline Barrels once per match. Survivors must hold [E] for 8.0 seconds (`pump_sec = 8`) at a pump to extract 1 barrel. Pumping produces loud noise (50 map unit radius), drawing nearby zombies.
- **Tanker Trucks**: Fixed 2–3 spawned per map. Requires cutting open with a Hydraulic Cutter (35 bites) or Gas Saw (38 cuts). Once open, yields 6 Gasoline Barrels pumped at 8 seconds each. Pumping draws zombies within 60 units.
- **Field Oil Wells**: Found in industrial districts. Requires 1 Gasoline Barrel (`gas_barrel`) to start the motor. Once started, generates 1 Diesel Barrel (30 units) every 90 seconds. Holds a maximum of 1 barrel in its output pad; dragging the barrel away starts the next cycle. Makes engine noise (50 map unit radius) every 10 seconds.
- **Camp Pump Jack (Workbench Lv4)**: Crafts a camp pump jack producing 1 Diesel Barrel every 480 seconds. If its spout directly faces the generator (`jack_pour_m = 2.5m`), it auto-pours barrels into the generator without player labor.

### Solar Charging Equipment
- **Solar Panels** (a Solar Rack's cost): found on the roofs and canopies of buildings; holding E (`Remove Panel`) on the ground below one drops it there as a Solar Panel.
- **Solar Charging Rack (Workbench Lv1)**: Built inside camp (`camp_only`). Holds 1 battery or lithium pack. Charges an empty car battery in 1 full daytime (180s); charges a lithium pack in 2 daytimes. Charging speed is halved (0.5x) in any weather but clear: rain, a thunderstorm or a blizzard.
- **Battery Cabinet (Workbench Lv3)**: Stores up to 10 batteries. Automatically collects finished batteries from adjacent solar racks. Pressing E on the cabinet (`Plug In All`) puts all stored charged batteries into the camp generator at once, while it can take fuel; what it cannot take stays in the cabinet. The empties go back onto the empty racks around it; any left over land in front of it.

---

## 6. Vehicles and Breaking Cars

### Vehicle Statistics and Smashing Costs

| Vehicle Type | Spawn Share | Crowbar Hits | Fire Axe Hits | Hydraulic Cutter | Gas Saw Hits | Small Gas Cans | Parts Drop | Battery Drop | Alarm Chance |
|---|---|---|---|---|---|---|---|---|---|
| **Sedan / Hatchback** | 57% | 13 | 5 | 1 bite (0.6s) | 2 cuts (0.2s) | 3 | 30% (1 small) | 50% (1 empty battery) | 30% |
| **Pickup / SUV / Van** | 30% | 20 | 8 | 2 bites (1.2s) | 3 cuts (0.3s) | 5 | 60% (1 small) | 80% (1 empty battery) | 30% |
| **Electric Car (EV)** | 5% | 10 | 4 | 1 bite (0.6s) | 1 cut (0.1s) | 0 | 100% (4 small) | 100% (1 lithium pack) | 30% |
| **Box Truck / Bus** | 8% | Immune (-1) | Immune (-1) | 35 bites (21s) | 38 cuts (3.8s) | 12 | 100% (2–3 small) | 100% (3 empty batteries) | 0% |
| **Tanker Truck** | 2–3 fixed | Immune (-1) | Immune (-1) | 35 bites (21s) | 38 cuts (3.8s) | 0 (opens pump) | 0 | 0 | 0% |

*Note: The tutorial car in Ring 1 always drops 1 Empty Battery + 3 Small Parts upon opening.*

### Car Alarms
- 30% of sedans, pickups, and EVs are equipped with anti-theft alarms.
- The alarm triggers on the very first hit from any tool or weapon.
- When tripped, headlights flash and the horn blares until the car is opened, at most 15 seconds, creating a continuous 60-unit noise radius that alerts all idle and patrolling zombies in the surrounding blocks.

### Wet Weather Penalty
Opening any vehicle while rain or a thunderstorm is active replaces all standard Small Gas Can drops with **Waterlogged Gas Cans** (`gas_can_wet`). These provide 0 fuel until dried in a Fuel Locker.

### Drivable Car (`your_car`)
- **Car Key Spawn**: 15% base chance on match start (+10% for every consecutive run without a car; guaranteed on the 6th run). Found in Rings 1–3 (50% in a container, 50% on a zombie drop).
- **Vehicle Spawn**: Spawns in the ring directly outside the key's location (Rings 2–4). It replaces an ordinary sedan, pickup, or EV, and never spawns as an alarmed car.
- **Driving Stats**:
  - Speed: **55 map units/s** (compared to 36 sprint speed and 16 walk speed).
  - Tank Duration: 90 seconds of driving per tank.
  - Durability: 100.
  - Ramming Damage: Traveling at or above half speed (27.5 map units/s) knocks down light zombies upon impact.
- **Controls**: Press [E] to enter or exit (`get_in` / `get_out`). [WASD] steers and accelerates.

---

## 7. Exploring Town, Buildings, and Containers

### Town Ring Structure
1 map unit is 0.36 m; the positions and distances in your state are metres. A ring beyond the fog wall cannot be reached: the fog wall stands at the edge of the generator's grid radius (section 4), nobody walks through it, and it moves out when the generator goes up a level.

| Ring | Distance from the camp (map units, metres) | District Type | Danger | Zombie Quota | Dominant Zombie Mix | Notable Landmarks |
|---|---|---|---|---|---|---|
| **0** | 0–25 units (0–9 m) | Community Park | None | 0 | None | Generator, Camp Stations, Radio. |
| **1** | 25–167 units (9–60 m) | Suburban Houses | Low | 5 | 100% Walkers | 36 cars, Courier Depot, residential kitchens. |
| **2** | 167–277 units (60–100 m) | Houses & Small Shops | Low-Mid | 12 | 70% Walkers, 30% Runners | 99 cars, 1 Gas Station, Garages, Elementary School (Dr. Reyes). |
| **3** | 277–397 units (100–143 m) | Main Street | Mid | 21 | 50% Walkers, 35% Runners, 15% Howlers | 95 cars, 1–2 Gas Stations, Auto Repair Shop, Fast Food, Diners, Police Station. |
| **4** | 397–517 units (143–186 m) | Downtown | Mid-High | 30 | 45% Walkers, 35% Runners, 20% Howlers | 115 cars, Offices, Bank, Dock Aquarium (Cooler), Fairground (Centrifuge). |
| **5** | 517–667 units (186–240 m) | Industrial + Hospital | High | 55 | 10% Walkers, 35% Runners, 20% Howlers, 25% Bloaters, 10% Armored | 145 cars, 1 Gas Station, 1 Oil Well, Factories, General Hospital. |
| **6** | 667–817 units (240–294 m) | Outer Military Cordon | Very High | 75 | 10% Walkers, 35% Runners, 25% Howlers, 15% Bloaters, 15% Armored | 173 cars, Military Checkpoints, Junkyard, Children's Hospital (Reagents). |

### Building Navigation and Barriers
- **Boarded Doors**: Wooden planks blocking doors require breaking with a melee weapon or car-smashing tool (`Swing` or `Cut`).
- **Locked Doors**: Require specific keys (e.g. Red, Blue, Yellow, Grey keys for Serum sites) or lockpicks.
- **Barricades and Fences**: Low obstacles can be vaulted or climbed over with [Space] (`Climb Over`). Windows can be traversed with [Space] (`Climb Through`).
- **Quarantine Zone**: Cordon signs at Ring 6 mark the outer boundary: `QUARANTINE ZONE: Declared dangerous by the government. Enter at your own risk.`

### Container Roster and Loot Tables

| Container | Tier | Open Time | Key Loot Pool | Unique Features |
|---|---|---|---|---|
| **Wooden Chest** (`toolbox`) | 1 | 2.0 s | Fire Axe, Courier Bag, Security Flashlight, Pike Pole, Revolver + Ammo, Gas Barrel, Bandage. | Found in Rings 2–3. Yields early weapons and bags. |
| **Iron Chest** (`locker`) | 2 | 3.0 s | Leather Jacket, Gas Barrel, Pike Pole, Revolver + Ammo, Bandage, Courier Bag, Fire Axe. | Found in Rings 2–4. Opened via timer or lockpick. |
| **Army Chest** (`arms_crate`) | 3 | 4.0 s | Hunting Rifle + Ammo, Revolver + Ammo, Police Flashlight, Courier Bag, Gas Barrel, Leather Jacket, Pike Pole. | Found in Rings 3–5. High firearm and armor drops. |
| **Reinforced Chest** (`supply_crate`) | 4 | 5.0 s | Hunting Rifle + Ammo, Flak Vest, Hydraulic Cutter, Military Pack, Medkit, Diesel Barrel, Defense Blueprint. | Found in Rings 4–6. Heavy survival gear and blueprints. |
| **Gold Chest** (`safe`) | 5 | 5.0 s | Hydraulic Cutter, Flak Vest, Barbed Wire Blueprint, Police Flashlight, Military Pack, Medkit, Diesel Barrel, Sledgehammer, Circuit Board. | High-value security containers in offices and banks. |
| **Red Chest** (`red_safe`) | 6 | 6.0 s | Gas Cutoff Saw, Throwing Knives, Riot Shield, Spiked Armor or Riot Shotgun; plus a Circuit Board every time. | Relic chest. First opener takes relic; becomes a standard Gold Chest for teammates. |
| **Airdrop Crate** | Special | 3.0 s | Restocks 50% of original store shelf inventory + 1 mixed seed pack at supermarkets. | Parachutes outside food shops every 2 real days. Smashed, the empty crate scatters 2 wood pieces. |
| **Parcels** | Special | 2.0 s | Courier Bag (10%), Bandage (25%), Chips (15%), Cash 5 (25%), Small Part (25%). | Located in Courier Depots (Ring 1) and Post Offices (Ring 3). |
| **Reefer Truck** | Special | 4.0 s | Frozen Meat $\times$ starting survivor count. | Stalled refrigerated trucks on named streets; opens at rear door. |
| **Sundries** | Misc | 2.0 s | Small Part (35%), Iron Junk (15%), Old Boot (50%). | Kitchen cabinets in rings 2–3 (besides any food the house cabinet holds, see Food Sites below), park restroom stalls, cemetery graves. The sundries roll itself never gives food. |
| **Iron First-aid Tin** | Item | 2.0 s (in your hands) | Opens to a Bandage (70%) or a Medkit (30%), which you then use to heal. | Not food. Found in house and apartment bathroom medicine cabinets, large and split-level houses' bedroom cabinets, clinics, pharmacies and the church's first-aid box. |

A chest gives one thing from its list, each alike ("+" items come together). There are no chests in ring 1. Every place of a type holds the same number of chests: large and split-level houses 1, gear places and one-off landmarks 1, daytime raider camps 2, military checkpoints, the research institute and the national guard armory 3; ordinary homes, food shops, the pharmacy and clinic, gun counters and the fire station none.


### Food Sites (where food is found)
From the game's food sites table (data/food_sites.txt). "Players" is the number of survivors the run started with.

| Site | Rings | How many | Food | Notes |
|---|---|---|---|---|
| **Vending Machine** | 1 | 2 × players | Chips, Energy Drink (2 per machine) | Every real day, once the generator lights ring 2 (where the depot is), a delivery robot from the depot refills an emptied machine (by day; the robot cannot be caught). |
| **House Fridge** | 1–3 | 1 per house | Fruit, Tomato, Egg, Canned Food, Crackers or Raw Steak: 1, in every house | Not inside the fridge: the item lies out on the kitchen counter or table, in view of an outside door; the fridge stands open and empty. One-off (23 per map). Ring 3 houses may hold a walker. |
| **House Cabinet** | 1–3 | 1 per house | Canned Food, Crackers or Chips: 1, at 40% per house | One-off (about 9.2 per map); in rings 2–3 it also holds 1 sundry. Ring 3 houses may hold a walker. |
| **House Living Room** | 1–3 | 1 per house | Chips, Crackers or Fruit: 1, ready to eat, in every house | Lies with the fridge item, on the kitchen counter or table in view of an outside door. One-off, never restocked. |
| **House Bedroom Cabinet** | 1–3 | 1 per large or split-level house | Canned Food, Crackers, Bandage or First-aid Tin: 1 | One-off. |
| **Apartment Fridge** | 2–5 | 1 per flat | Canned Food, Crackers, Egg or Raw Steak: 1, in a random flat of half the blocks | About 7 per map. |
| **Roadside Snack Bag** | 1–3 | 6 × players (1 × in ring 1, 2 × in ring 2, 3 × in ring 3) | Chips (1) | Regrows 18 real days after it is taken. |
| **Front-yard Fruit Bush** | 1–2 | 6 × players (4 × in the ring 1 front yards nearest the camp, 2 × in ring 2) | Fruit (1) | Regrows 1 real day after it is picked. |
| **Front-garden Vegetable Bed** | 1–3 | 6 × players (1 × in ring 1, 2 × in ring 2, 3 × in ring 3) | Tomato (1) | Regrows 18 real days after it is picked. |
| **Delivery Depot** | 2 | 1 | Delivery robots start here (starting players every 2 real days) | Its counter gives each player a pickup code. 2 walkers. |
| **Stranded Delivery Robots** | 1 | 12 when one person plays (AI partners not counted; a stand-in is the person; none with 2 or more people) | Cold Meal Box (1 each) | From the start, on ring 1's sidewalk, spread round the camp. One-off. |
| **Fast Food Diner** | 1–2 | 3 | Burger, Fries, Raw Patty, Seasoning (6 on the shelves) | 1–2 walkers and a cook zombie; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Convenience Store** | 2–3 | 3 | Chips, Canned Food, Energy Drink (10) | 3–4 walkers and a guard; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Pizza Shop / Food Truck** | 2–4 | 2 | Raw Pizza, Energy Drink, Seasoning (8) | 2–3 zombies and a cook; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Supermarket** | 3–4 | 2 | Canned Food, Raw Steak, Raw Patty, Raw Pizza, Fruit, Seasoning (20), seeds | 6–8 zombies incl. a runner, and a butcher; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Farmers Market** | 2 | 1, when it is the small region | Fruit, Tomato, Corn, Egg, Raw Steak (18) | 3 walkers; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Warehouse Store** | 5 | 1 | Big Can, Family Roast Chicken (30) | 10–14 zombies incl. a bloater; every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |
| **Military Supply Point** | 6 | 1 | Big Can, Raw Steak (10) | 4–6 soldiers (armored zombies for now); every real day, while no one is inside, its shelves refill and its guards come back; an airdrop crate also lands outside every 2 real days. |

Zombies drop no food. Raw meat needs cooking (see 10).
---

## 8. Inventory, Hotbar, and Item Management

### Hotbar Layout
- **10 Slots**: Bound to keys [1] through [9] and [0].
- **Permitted Slot Items**: Backpack, tools, melee weapons, firearms, flashlights, headlamps, medical consumables, throwables, and building blueprints.
- **Starting Hotbar Loadout**:
  - Slot 1: Schoolbag (capacity 5).
  - Slot 2: Crowbar (active weapon in hands at spawn).
  - Slot 3: Old Flashlight (spawns with 50% battery).
  - Slots 4–10: Empty.

### Backpack Line
Only one backpack can be equipped at a time. Picking up or purchasing a higher-tier backpack replaces the existing bag immediately: all carried items transfer automatically, and the old bag disappears:
- **Schoolbag**: Tier 1, **5 slots**. Default spawn bag.
- **Courier Bag**: Tier 2, **15 slots**. Dropped by Courier zombies, wooden, iron and army chests.
- **Insulated Bag**: Tier 3, **20 slots**. Keeps all stored food completely fresh (stops food aging). Dropped in refinery safes and Raider Chief loot.
- **Military Pack**: Tier 4, **25 slots**. Dropped by Soldier zombies, reinforced chests, gold chests.
- *Side-Grade Bags*: Takeout Thermal Bag (10 slots), Tool Belt Bag (12 slots), Nurse Bag (16 slots), Hunting Pack (18 slots).

### Counted Resources
The following are counts, not objects in the hotbar or backpack (the camp's wood and parts balances take no slot; the objects they come from do):
- **Cash**: Spent at the RV Trader.
- **Wood**: The camp's shared balance, used for the workbench, barricades, repairs, and crafting. Wood is **not** picked up as a number. A broken fence, pallet, piece of furniture or crate scatters wood pieces: objects that take **1 bag slot** each (or are dragged) and count only once the camp's **Dismantler** has chewed them (see Section 18, The Dismantler). Wood pieces that are never brought back count for nothing.
- **Parts**: The camp's shared balance, used for the workbench, tools, repairs, and ammo crafting. Parts are **not** picked up as a number. What you find are objects (a Small Part, an appliance, a Large Car Part, ...): each takes **1 bag slot** (or is dragged) and counts only once the camp's **Dismantler** has chewed it (see Section 18, The Dismantler).
- **Ammunition**: Pistol Ammo, Shotgun Shells, Rifle Ammo, Armor-Piercing (AP) Rounds.
- **Keys**: Quest and door keys are stored in a dedicated key ring without consuming inventory space.

The camp's wood and parts are one balance for the whole team, shown on the two signs on the workbench's front (`WOOD`, `PARTS`).

### Consumable Stacking
- Items categorized as `healing` (Bandages, Medkits) and `throwable` (Fire Cans, Bombs, Knives, Flares) stack infinitely within a single hotbar slot with a count label (`{name} x{n}`).
- Consuming or using an item deducts 1 from the stack; the slot only clears when count reaches 0.

### Tool and Weapon Replacement Lines
Tools, breaking instruments and weapons of one fighting style belong to upgrade chains where acquiring a higher tier automatically discards the inferior one:
- **Smash Line (Car Breakers)**:
  $$\text{Crowbar} \longrightarrow \text{Heavy Pry Bar} \longrightarrow \text{Fire Axe} \longrightarrow \text{Hydraulic Cutter} \longrightarrow \text{Gas Saw}$$
- **Knife Line**: Utility Knife $\rightarrow$ Kitchen Knife.
- **Baton Line**: Baton $\rightarrow$ Shock Baton.
- **Poison Line**: Toxic Shiv $\rightarrow$ Acid Gloves.
- **Handgun Line**: Pistol $\rightarrow$ Revolver $\rightarrow$ Infected Revolver.
- **Shotgun Line**: Hunting Shotgun $\rightarrow$ Riot Shotgun $\rightarrow$ Infected Shotgun.
- If you own a Crowbar and take a Fire Axe, the Fire Axe occupies that slot and the Crowbar vanishes.
- Duplicate or lower-tier items of a line you hold cannot be picked up: `Take` leaves them on the ground (`No room`).
- A class's signature weapon (Firefighter's Axe, Cowboy's Revolver, Night Baton) is on no line: it stays beside the line's items, and they never replace it. A class that starts with an ordinary weapon (the Mechanic's Heavy Pry Bar) holds it on its line like any other.
- Weapons on no line (pike pole, sledgehammer, rifle, crossbow and the rest) are carried side by side, one of each.

### Operating the Backpack
Equip the backpack into your hands (select its hotbar slot):
- **Storing an Item**: Aim at a ground object within 1.8m and press [F] (`Store`). The item enters the bag. If full, overhead text warns: `Bag full`.
- **Taking out an Item**: Aim at open air and press [F] (`Unstore`). The topmost item pops out in an arc and lands on the ground in front of your feet (LIFO: Last-In, First-Out).
- **Fast Refueling at Generator**: Stand within 2.0 meters of the generator with fuel in your backpack and press [F] repeatedly without aiming. Each press instantly pours 1 fuel item into the generator without interrupting your movement.
- **Feeding Camp Stations**: Stand beside the Dismantler, Electric Stove, Biodiesel Still, Fuel Locker, or Oil Well and press [F] to insert inputs directly. Each press puts the bag's top item into the nearest station within 2.0 meters that takes that item; if none there takes it, it drops on the ground.
- **The generator takes fuel only**: a Small Part, an Empty Lithium Pack or food let out beside it does not go into it and adds nothing to its upgrade progress.
- **Dropping Hotbar Gear**: Press [Backspace] (`Drop`) to drop the currently equipped tool or weapon. **The Schoolbag and Crowbar cannot be dropped** (`undroppable`).

---

## 9. Dragging Mechanics

### Draggable Objects
Items too heavy for inventory slots or moved without bagging must be dragged:
- Gasoline Barrels (6 fuel units).
- Diesel Barrels (30 fuel units).
- Empty and Charged Car Batteries.
- Sample Cooler and Portable Centrifuge (Serum quest items).
- Downed survivor bodies.

### Drag Controls and Rules
- Hold Left Mouse Button [LMB] (or RT / touch drag) on the target object.
- Small items (batteries, small jugs) are carried in front of the chest (`drag_front_m = 0.45m`).
- Heavy barrels, coolers, and centrifuges are dragged directly behind the survivor.
- Downed teammates are dragged by their arms, trailing 1.2m behind the rescuer (`body_drag_behind_m = 1.2m`).
- While dragging an object, survivor movement speed is restricted, and weapons cannot be swung.
- **Instant Refuel via Dragging**: Dragging any fuel barrel, jerrycan, or battery directly into contact with the generator body immediately pours or installs the fuel without needing to release mouse drag.

---

## 10. Hunger, Food, and Cooking

### The Hunger Meter
- Displayed permanently on the middle-left of the HUD.
- Maximum capacity: **200 hunger points** (`hunger_max = 200`).
- Left icon: Cutlery fork-and-knife. Right indicator: A running figure that flashes red when sprinting.
- **Hunger Drain Rates**:
  - Standing Idle: **0.263 points/sec** (empties in 760 seconds / 12.6 minutes).
  - Walking: **0.340 points/sec** (empties in 580 seconds / 9.6 minutes).
  - Sprinting: **0.720 points/sec** (empties in 270 seconds / 4.5 minutes).
  - **Sprint Toggle Penalty**: If the sprint toggle switch is left active, standing still drains hunger at the full sprint rate (0.720 pts/s).
  - Jumping does not inflict bonus hunger drain.
  - Hunger reduction buffs from all gear and effects compound to a strict maximum cap of **-10%**.

### Starvation Penalties
When hunger reaches 0:
- The survivor takes **1 HP damage per second** (`starve_damage = 1`, ticking once per second).
- Starvation does not slow down walk or sprint speeds.
- Overhead warnings:
  - When hunger hits 0: `You are hungry`.
  - When health drops below 50% while starving: `You're starving`.

### Raw Meat Health Penalties
Eating unheated raw meats inflicts an immediate health penalty and triggers an overhead warning: `Cook meat before you eat it`.

| Raw Food Item | Raw Hunger | Cooked Name | Cooked Hunger | Raw HP Penalty | Heal Value | Special Effects |
|---|---|---|---|---|---|---|
| **Raw Patty** | +20 | Cooked Patty | +40 | -10 HP | 0 | Fast food / supermarket. |
| **Raw Pizza** | +25 | Baked Pizza | +50 | -10 HP | 0 | Pizza shop / supermarket. |
| **Raw Steak** | +30 | Cooked Steak | +60 | -15 HP | 0 | Supermarkets, freezers. |
| **Raw Family Chicken** | +50 | Roast Family Chicken | +150 | -15 HP | 0 | Warehouse store / forklift drop. Largest portion. |
| **Frozen Meat** | +25 | Cooked Meat | +60 | -10 HP | 0 | Reefer trucks. |

### Complete Food Catalog

| Food Item | Raw Hunger | Heated Hunger | Heal | Source | Notes & Special Effects |
|---|---|---|---|---|---|
| **Chips** | +25 | — | 0 | Vending, stores, glovebox | Ready to eat. |
| **Crackers** | +25 | — | 0 | Kitchen cabinets, fridges | Ready to eat. |
| **Fries** | +25 | — | 0 | Fast-food counters | Ready to eat. |
| **Fruit** | +25 | — | 0 | Store shelves, residential trees | Ready to eat. |
| **Tomato** | +25 | — | 0 | Garden box, vegetable gardens | Soup pot eligible. |
| **Corn** | +50 | — | 0 | Garden box (2 days), markets | Soup pot eligible. |
| **Pumpkin** | +100 | — | 0 | Garden box (rarest crop) | Soup pot eligible. |
| **Chili** | +25 | — | 0 | Seed drops, street gardens | Grants +20% move speed for 20s. |
| **Canned Food** | +25 | +50 | 0 | Cabinets, store shelves | Heated on stove. Soup pot eligible. |
| **Bulk Canned Food** | +25 | +100 | 0 | Warehouse stores | Large catering tin. |
| **Cold Burger** | +25 | +50 | 0 | Fast-food warmers | Heated on stove. |
| **Egg** | +25 | +50 | 0 | Chicken coop (1 per 3 days) | Cooked: Fried Egg. |
| **Bass / Catfish / Carp / Trout** | +25 | +50 | 0 | Lakes, canals, ponds | Caught via fishing rod. |
| **Electric Eel** | +12 | — | 0 | Canals (rare) | Grants +20% move speed for 20s. |
| **Shark** | +50 | +100 | 0 | Docks | Large catch. |
| **Energy Drink** | +25 | — | +15 HP | Vending machines, stores | Instant heal. |
| **Honey** | +50 | — | +10 HP | Camp Bee Box (1 per 2 days) | Instant heal. Soup pot eligible. |
| **Melon** | +50 | — | +15 HP | Garden box (2% seed chance) | Instant heal. |
| **Hot Soup** | — | +100 | 0 | Camp Soup Pot | Imparts warmth buff. |
| **Hearty Soup** | — | +100 | +15 HP | Camp Soup Pot (meat recipe) | Imparts warmth buff. |
| **Honey Meat Stew** | — | +50 | +15 HP | Soup Pot (Honey + Meat + Any) | Imparts warmth buff. |
| **Cold Meal Box** | +25 | +50 | 0 | Delivery robots; the camp pickup locker | Heat it on the camp's Electric Stove first: +50 instead of +25. |

### Delivery Robots
- A delivery robot is a small six-wheeled box with a lamp on a pole and a cold meal box inside. It never fights and zombies ignore it; it keeps out of the camp light.
- Seeing a player within 15 units it speeds off along its sidewalk at 12: slower than a walk (16), a third of a sprint (36). Touch it and it stops (its lamp turns yellow); hold E 2 seconds ("Open Lid") and its meal box comes out in front of it. A stopped robot nobody opens drives on after 30 seconds; one not caught within 20 seconds shakes you off and ignores players for a few seconds.
- A run with one person (alone or with AI partners; a partner is not counted, but an AI standing in for the person's own character is that person) starts with 12 stranded robots standing on ring 1's sidewalk round the camp, each with a meal box; once opened, one stands empty where it is. From real day 1, every 2 real days, the depot sends out one robot per starting player round a lit ring; they head home 30 seconds before dusk. Each real day, once ring 2 is lit, the depot also sends a robot to refill each emptied vending machine in ring 1; it cannot be caught.

### Cooking and Seasoning
- **Camp Electric Stove**: Takes **2.0 seconds** to heat any placed food item. Heated items pop out in front of the stove. Shuts down during blackouts.
- **Open Flames**: Dropping raw meat into burning fuel patches, campfires, or hitting it with a Burning Axe cooks it instantly in the field.
- **Seasoning**: Seasoning shakers found in diners can be applied to food. Seasoned food sparkles with yellow particles and provides an extra **+25 hunger points**, whether eaten raw or heated.

---

## 11. Health, Healing, Downed State, and Reviving

### Survivor Health
- Base Max Health: **100 HP**.
- Natural Regeneration:
  - Camp Safe Zone: **2.0 HP/sec**.
  - Outside Safe Zone: **0.3 HP/sec**.
  - Regen Delay: Regeneration only begins after surviving **5.0 continuous seconds** without taking any damage.
  - Blackout Penalty: Natural regeneration is completely disabled across the entire map during blackouts.

### Medical Items

| Medical Item | HP Restored | Application Time | Hotbar Stacking | Revive Capable |
|---|---|---|---|---|
| **Bandage** (`bandage`) | +50 HP | 2.0 s on self | Infinite stack | Yes (3.0s hold on downed player) |
| **Medkit** (`medkit`) | +100 HP | 2.0 s on self | Infinite stack | Yes (3.0s hold on downed player) |

### The Downed State
When health drops to 0 HP, a survivor collapses into the downed state:
- **No Bleedout Timer**: Downed survivors remain on the ground indefinitely until revived or all teammates are downed (`DOWNED_SECONDS = none`).
- **Downed Visuals**: Screen switches to a dark grayscale filter (`grayscale(1) brightness(0.8)`).
- **Spectating**: Downed players can cycle through living teammates' perspectives using [◀] and [▶].
- **Inventory Drop**: Backpack items spill onto the ground at the knockdown location. **Hotbar items and wallet balances are safely retained**.
- **SOS Indicators**: A 46px red SOS icon floats above the downed player's head. If off-screen, an edge beacon with a directional pointer appears 58px from the screen boundary.

### Reviving a Teammate
1. A living survivor must carry a Bandage or Medkit, in the hotbar or the bag; nothing has to be held in the hands (a Bandage is used before a Medkit).
2. Approach within 1.8 meters of the downed player.
3. Hold [E] (`Revive`) for **3.0 continuous seconds**.
4. The medical item is consumed, and the downed survivor stands up restored to health (+50 HP from a Bandage, +100 HP from a Medkit).
5. **Dragging / Transporting**: Living players can hold [LMB] to drag a downed teammate by the arms or store their body into an upgraded backpack, carry them back to camp safety, and perform the revival inside the safe zone.

### Military Medical Pod (Workbench Lv5, not in this version yet)
A constructed camp medical pod automatically revives the most recently downed teammate. It operates on Circuit Boards, costing:
$$1 \longrightarrow 2 \longrightarrow 4 \longrightarrow 8 \longrightarrow 16 \longrightarrow 16 \text{ boards per subsequent revival}$$

---

## 12. Weapons, Tools, and Combat Systems

### Combat Rules
- **Attack Arc**: Melee swings hit targets within a **70-degree frontal cone** (`melee_cone_deg = 70`).
- **Vertical Reach Step**: Melee attacks only connect if the target's feet are within **0.6 meters vertically** of the attacker's feet (`melee_step_m = 0.6m`).
- **Headshot Multipliers**: Firearms deal bonus damage on headshots:
  - Pistols, Shotguns: 1.5x headshot damage.
  - Revolvers: 2.0x headshot damage.
  - Hunting Rifles: 2.5x headshot damage.
- **Armor Negation**: Monster attacks (Night Giant and Second Monsters) completely ignore player armor values. Armor only mitigates damage from common zombies and raiders.

### How Players Fight (melee)
- Swinging does not stop you: you walk, run and turn while you swing.
- The way that works: **back away while you swing**. Swing as it comes into reach; a hit makes it falter for a moment,
  and you keep stepping back, so it never gets close enough to strike. A walker (8) and a melee raider (bat, machete,
  sledge, Squad Leader: 12) are slower than your walk (16) and cannot catch you this way; a runner (23) is faster but
  still loses a step on every hit. Crossbow and shotgun raiders shoot from range, so stepping back does not help against
  them. Done well,
  a lone runner falls in 5 crowbar hits and you take 0–1 bites. When you run out of room, circle round it as you back off.
- **Standing still and trading hits** costs far more: against one runner about 2–3 bites (40–60 HP).
- **An enemy coming at you comes before the job in your hands.** Whatever you are doing (opening a car, picking
  things up, carrying, building), stop it the moment one comes at you: fight it backing away, or walk away from it,
  and go back to the job once it is down or left behind. Every walker in reach bites once a second for 10, so two of
  them take 20 HP a second, a full bar in 5 seconds; a few seconds spent finishing the job first cost most of your health.
- Take them **one at a time**. Two or more at once cost more even backing off (three runners: about 2–3 bites);
  walk away from walkers (they cannot catch you) until one is ahead of the rest, then turn on that one;
  sprinting (36) gets you away from runners (23), and the lit camp's fence throws ordinary zombies back.
- An enemy that is not coming at you (one standing, or a raider crouched at the generator taking fuel) you walk up to and
  hit. A raider at the generator fights back only against someone right beside it, and otherwise goes on taking fuel.

### Smash Tool Upgrade Line

| Tool | Damage | Swing Interval | Car Power | Sedan Hits | Truck Hits | Special Properties |
|---|---|---|---|---|---|---|
| **Crowbar** | 15 | 0.60 s | 1.0 | 13 | Immune (-1) | Starting tool. Cannot be dropped. |
| **Heavy Pry Bar** | 22 | 0.60 s | 1.7 | 8 | Immune (-1) | Mechanic zombie drop. |
| **Fire Axe** | 25 | 0.55 s | 2.6 | 5 | Immune (-1) | Firefighter zombie drop / wooden chest / iron chest. |
| **Hydraulic Cutter** | 30 | 0.60 s (hold) | 13.0 | 1 | 35 bites | Rescue zombie drop. Hold LMB to shear. |
| **Gas Cutoff Saw** | 8 | 0.10 s (hold) | 6.5 | 2 | 38 cuts | Red chest relic. Hold LMB for continuous cutting. |

### Melee Weapons Roster

| Weapon | Damage | Interval | Range | Car Power | Special Effects & Sources |
|---|---|---|---|---|---|
| **Kitchen Knife** | 22 | 0.45 s | Short | 0 | Fast swing. Cook zombie drop. |
| **Baton** | 20 | 0.60 s | Short | 0 | 0.5s stun. Security Guard zombie drop. |
| **Pike Pole** | 30 | 0.50 s | Medium | 0 | Two-handed thrust. Fire station, hardware stores. |
| **Sledgehammer** | 55 | 1.00 s | Short | 3.25 | Heavy knockback. Worker zombie / gold chest. |
| **Ice Pick** | 45 | 0.60 s | Medium | 2.6 | Applies chill slow. Cold zone chests. |
| **Burning Axe** | 40 | 0.60 s | Short | 2.6 | Sets targets on fire; cooks dropped raw food. Raider Chief drop. |
| **Toxic Shiv** | 8 | 0.15 s | Short | 0 | Rapid poison attack. Rat swarm nest box. |
| **Shock Baton** | 35 (10) | 0.50 s | Medium | 0 | Overheats to 10 dmg when meter fills. Military Gear Box (helicopter crash). |
| **Shock Hammer** | 52 | 1.00 s | Short | 3.25 | Discharges electric shock when charge bar is full. Lab workshop. |
| **Utility Knife** | 19 | 0.45 s | Short | 0 | Courier zombie drop. |

### Firearms and Ranged Weapons

| Firearm | Damage | Fire Interval | Range | Mag Size | Ammo Box Type | Noise Radius | Reload Time |
|---|---|---|---|---|---|---|---|
| **Pistol** | 25 | 0.35 s | Long (60m) | 8 rounds | `pistol_ammo` | 60 units | 5.0 s |
| **Revolver** | 45 | 0.50 s | Long (60m) | 6 rounds | `pistol_ammo` | 60 units | 5.0 s |
| **Hunting Shotgun** | 12 $\times$ 8 (96) | 0.80 s | Medium (25m) | 2 shells | `shotgun_ammo` | 80 units | 5.0 s |
| **Riot Shotgun** | 12 $\times$ 8 (96) | 0.70 s | Medium (25m) | 6 shells | `shotgun_ammo` | 80 units | 5.0 s |
| **Hunting Rifle** | 80 | 1.20 s | Long (60m) | 5 rounds | `rifle_ammo` | 80 units | 5.0 s |
| **Crossbow** | 40 | 1.50 s | Long (60m) | 1 bolt | Self-loading | 10 units | 1.5 s draw |
| **Lab Shotgun** | 10 $\times$ 8 (80) | 0.80 s | Medium (25m) | 4 energy | Auto-recharge | 80 units | 6.0 s auto |

- **Shotgun Spread**: Fires 8 pellets within a 6-degree cone (`pellet_spread_deg = 6`).
- **Crossbow Mechanics**: Bolts follow an arcing trajectory influenced by gravity (`bolt_speed_m_s = 45m/s`, `gravity = 9.8m/s²`). Near silent (noise radius 10).
- **Reloading**: Firearms reload empty magazines in 5.0 seconds. Press [R] (`Reload`) to reload manually.
- **Ammo Bench (Workbench Lv4)**: Converts Parts into ammunition:
  - 3 Parts $\rightarrow$ 8 Pistol Ammo.
  - 3 Parts $\rightarrow$ 6 Rifle Ammo.
  - 20 Parts $\rightarrow$ 6 Shotgun Shells.

### Throwables

| Throwable | Damage | Radius | Fuse / Duration | Special Properties |
|---|---|---|---|---|
| **Fire Can** (`fire_can`) | 18 per second to what stands in it | 4-5 round patches: the middle one 3 m in radius, the others 1.6-2.2 m | 20 s fire on landing | Found in containers; not made at the workbench. Never hurts players. |
| **Extinguisher** (`extinguisher`) | 0 | 4.0 m | 4.0 s foam cloud | Slows enemies in cloud by 50%. |
| **Firecracker Bomb** (`firecracker_bomb`) | 80 | 3.0 m | Instant on blast | Draws nearby zombies to noise. |
| **Dynamite** (`dynamite`) | 200 | 5.0 m | 3.0 s fuse | Breaches subway bars and obstacles. |
| **Throwing Knives** (`throwing_knives`) | 20 | Single | Instant throw | Silent ranged kill. |

### Field Tools
- **Hammer (`hammer`)**: Used to maintain camp defenses. One hammer blow restores an active defense structure (spikes, barbed wire) to 100% durability. Can also deconstruct/relocate furniture.
- **Hand-crank Charger (`hand_charger`)**: Carried in inventory. Allows manual emergency recharging of flashlights away from camp light (slow).
- **Lockpick (`lockpick`)**: Opens locked building doors and Tier 2 iron chests silently without noise.

---

## 13. The Flashlight and Lighting Tools

### Flashlight Upgrade Line

| Lighting Item | Battery Capacity | Beam Width | Giant Stun Duration | Special Features |
|---|---|---|---|---|
| **Old Flashlight** | 50% | Narrow warm yellow | 2.5 s | Starting equipment. Dented plastic casing. |
| **Security Flashlight** | 60% | Bright white | 3.0 s | Guard zombie drop / wooden chest. Ribbed metal body. |
| **Police Flashlight** | 100% | Wide bright white | 2.5 s | Police zombie / army chest / gold chest drop. |
| **Tactical Flashlight** | 100% | Wide tactical beam | 3.5 s (strobe) | Riot cop drop. Strobe stun. |
| **UV Flashlight** | 100% | Purple UV beam | 5.0 s (smoke) | Researcher drop. Drains 3x battery in UV mode. |
| **Headlamp** | 50% | Forward cone | 0 s (no stun) | Hands-free lighting; allows two-handed tool use. |
| **Fire Headlamp** | 75% | Bright wide cone | 0 s (no stun) | Firefighter drop; hands-free. |
| **Site Headlamp** | 100% | High-power cone | 0 s (no stun) | Construction worker drop; hands-free. |

### Battery Drain and Recharging
- **Active Drain**: An active flashlight drains battery at **0.4% per second** (`flashlight_drain_pct_s = 0.4%/s`). A 100% battery provides 250 seconds of continuous light. Turned off, drain is 0%.
- **Camp Recharging**: Standing inside the powered camp safe zone recharges all flashlights in your hotbar at **5.0% per second** (`flashlight_camp_charge_pct_s = 5%/s`). A dead battery hits 100% in 20 seconds. Recharging shuts down during blackouts.
- **Hand-crank Charger**: Allows emergency field recharging when isolated from camp.

### Stun Mechanics on the Night Giant
- Directing a flashlight beam onto the Night Giant for **0.3 continuous seconds** (`light_hold_sec = 0.3s`) triggers a freeze stun (giant shields its face, roars, and stops moving).
- **First Stun Duration**: 2.5 seconds (or weapon-specific duration: 3.5s for Tactical, 5.0s for UV).
- **Diminishing Returns**: Each successive stun on the giant during the same night is reduced by **0.4 seconds** (`stun_step_sec = 0.4s`).
- **Minimum Stun Floor**: A stun will never be reduced below **1.0 second** (`stun_min_min = 1.0s`).
- **Nightly Reset**: The stun decay counter completely resets at the dawn of every new day (`stun_resets_each_night = 1`).

### UV Flashlight Dual Mode
Press [T] (`Toggle UV`) to alternate between standard white light and ultraviolet light:
- Standard Mode: Normal flashlight drain (0.4%/s); standard beam.
- UV Mode: Drains battery at 3x rate (1.2%/s). Causes the Night Giant to emit dense smoke and inflicts a 5.0s freeze stun. Also stuns Wailers and Bulldozers for 4.0s.

---

## 14. Enemies, Guards, and Raiders

### Perception Rules
- **Daytime Sight**: Standard zombies detect survivors visually up to **40 map units** away in clear line-of-sight.
- **Hearing Radii**:
  - Footstep Sprint: Attracts zombies within immediate vicinity.
  - Melee Hit: 10 map units.
  - Crossbow Shot: 10 map units.
  - Gas Station Pumping / Oil Well Stroke: 50 map units.
  - Pistol / Revolver Shot: 60 map units.
  - Car Alarm Blaring: 70 map units.
  - Shotgun / Hunting Rifle Shot: 80 map units.

### Common Zombie Roster

| Zombie | HP | Dmg | Speed | Body Mult | Rings | Cash Drop | Guaranteed / Common Drops | Special Behaviors & Combat Traits |
|---|---|---|---|---|---|---|---|---|
| **Walker** | 50 | 10 | 8 | 1.0 | 1–6 | 30% ($1–3) | ID Lanyard (16.7%) | Shuffling basic zombie, the weakest. |
| **Runner** | 75 | 20 | 23 | 1.0 | 2–6 | 30% ($1–3) | Small Part (20%), Sneaker (20%) | Sprints at targets. Bites, then circles at 2–3 grids for 1s. Max 2 runners bite simultaneously. |
| **Howler** | 125 | 25 | 26 | 1.0 | 3–6 | 30% ($3–5) | Air Horn (20%), Bandage (15%) | 1.5x sight range. Emits a 1s scream calling all zombies within 30 map units. |
| **Bloater** | 400 | 40 | 20 | 1.0 | 5–6 | 100% ($5–8) | 2 Small Parts (100%), Belt (25%) | Immune to knockback. Collapses on death into a poison stink cloud that slows players for 3s. |
| **Armored** | 600 | 45 | 16 | 0.5 | 5–6 | 100% ($8–12) | 3 Small Parts (100%), Armor Plate (20%) | Body armor halves all torso damage (takes 50%). Headshots deal full 100% damage. |

### Profession Zombies and Relic Drops
Every survivor who damages a profession zombie receives a private relic drop roll upon its defeat: 25% chance for each of its 3 signature relic items. If a survivor fails 5 consecutive relic rolls, the 6th kill is guaranteed to drop a relic (`pity_after_misses = 5`). If an item is already owned, an alternate currency or consumable fallback drops.

| Profession Zombie | HP | Dmg | Speed | Rings | Relic Choice 1 | Relic Choice 2 | Relic Choice 3 | Badge (20%: lights its codex card only, never an item) |
|---|---|---|---|---|---|---|---|---|
| **Courier** | 75 | 20 | 24 | 1–2 | Courier Bag | Bike Light | Utility Knife | Courier Badge |
| **Security Guard** | 75 | 18 | 8 | 1–3 | Security Flashlight | Baton | Security Vest | Guard ID |
| **Cook** | 75 | 15 | 8 | 1–4 | Kitchen Knife | Heat-proof Apron | Takeout Thermal Bag | Chef Pin |
| **Mechanic** | 75 | 20 | 22 | 2–3 | Heavy Pry Bar | Tool Belt Bag | Headlamp | Mechanic Tag |
| **Police** | 125 | 25 | 24 | 3 | Police Flashlight | Pistol | Police Ballistic Vest | Police Badge |
| **Firefighter** | 320 | 40 | 14 | 3 | Fire Axe | Turnout Gear (fire immune) | Fire Headlamp | Firefighter Badge |
| **Nurse** | 50 | 10 | 8 | 3–5 | Nurse Vest | Nurse Bag | Pen Light | Nurse Pin |
| **Worker** | 400 | 40 | 14 | 4 | Sledgehammer | Hard Hat | Site Headlamp | Safety Card |
| **Hunter** | 75 | 20 | 22 | 4–5 | Hunting Shotgun | Camo Vest | Hunting Pack | Hunting License |
| **Rescue Team** | 420 | 45 | 16 | 5 | Hydraulic Cutter | Rescue Headlamp | Rescue Suit | Rescue Armband |
| **Researcher** | 50 | 10 | 8 | 5 | UV Flashlight | Hazmat Suit | Lab Shotgun | Lab Keycard |
| **Soldier** | 600 | 45 | 16 | 6 | Military Pack | Hunting Rifle | Flak Vest | Dog Tag |
| **Riot Cop** | 600 | 45 | 16 | 6 | Riot Shield | Riot Shotgun | Tactical Flashlight | Riot Patch |

*Note: Nurse zombies passively heal surrounding zombies for 2 HP/sec. Researcher zombies release a 3s toxic cloud upon death. Riot cops hold shields that completely block frontal bullet impacts.*

### Keyholder Bosses (Serum Quest Sites)
- **Janitor Zombie (`janitor`)**: 75 HP, 10 dmg. Elementary school library. Hides behind the locked red door until all 5 playground runners are eliminated. Drops `key_red` (100%).
- **Aquarium Guard Zombie (`aquarium_guard`)**: 75 HP, 18 dmg. Dock aquarium cold room. Emerges after peripheral guards are cleared. Drops `key_blue` (100%).
- **Fairground Manager Zombie (`park_manager`)**: 75 HP, 10 dmg. Fairground manager's office. Hides behind the locked yellow door until the 2 Bloater guards outside are eliminated. Drops `key_yellow` (100%).
- **Head Nurse Zombie (`head_nurse`)**: 100 HP, 10 dmg. Children's hospital isolation ward. Does not hide; walks the corridor behind 6 Armored Zombies. Emits a pale-green ground pulse every few seconds that heals surrounding zombies for 3 HP/s out to 20 map units. Drops `key_grey` (100%).

### Raiders and Raider Outposts
Raiders are armed hostile survivors operating from daytime outposts (abandoned strip malls, gas stations) and launching coordinated night assaults against the camp generator:
- **Bat Raider**: 100–150 HP, 7 dmg, 12 speed. Basic melee raider.
- **Machete Raider**: 100–150 HP, 15 dmg, 12 speed. Fast bladed fighter.
- **Sledge Raider**: 100–150 HP, 30 dmg, 12 speed. Heavy door and fence breaker.
- **Crossbow Raider**: 100–150 HP, 15 dmg, 16 speed. Fires arcing bolts from distance.
- **Shotgun Raider**: 120 HP, 25 dmg, 14 speed. Deadly at short range.
- **Squad Leader**: 180 HP, 12 speed. In the first night raid he carries a bat (7 dmg); from the second raid on a machete (20 dmg). One leads each raid direction. Guaranteed drop: 1 Circuit Board (`circuit_board`) + 50% Small Gas Can.
- **Raider Surrender**: When reduced to 0 HP, raiders put their hands up, drop their loot and any fuel they stole (as small gas cans), yell (`Okay, okay! Stop! I give up!`), and run off the map.
- **Raider Chief (Stronghold Boss)**: 3000 HP, 60 dmg, 20 speed. Located in the Abandoned Mall Stronghold HQ (door requires 4 circuit boards). Summons 2 raider reinforcements every 30 seconds. Drops Chief Goggles, 3 Crew Tokens, Burning Crossbow, Cash ($6–8), 50% Burning Axe, 20% Insulated Bag.

---

## 15. The Night Giant

### Physical Profile
- **Height**: 3 grids tall (5.4 meters; `height_grid = 3`).
- **Width**: 1.2 grids broad across shoulders (`body_radius_grid = 0.6`). **Cannot pass through standard doorways** (door opening width is 0.7 grid).
- **Step Height**: Only 0.16 meters (`step_up_m = 0.16m`). **Cannot climb stairs, walls, or ladders**. It can step over road kerbs and nothing higher.
- **Reach**: Arms reach 2 grids horizontally (`reach_grid = 2`), allowing it to strike survivors through open doorways and broken windows. Can reach targets up to 4 grids vertically above ground (`reach_height_grid = 4`).

### Absolute Invulnerability
The Night Giant has no health pool (`hp = -1`) and is completely immune to all firearm, melee, explosive, and trap damage. It cannot be killed by any means.

### Spawn Behavior and Schedule
- **Night 1 (Reveal Only)**: At nightfall, the giant approaches the perimeter of the camp light, is struck by the floodlight, shields its face with an arm, emits smoke, and retreats into alley shadows (`giant_reveal`). It never attacks on Night 1.
- **Night 2 Onward**: Active hunting begins (`giant_active`).
  - Base spawn chance: **60%** (`appear_base_chance = 0.60`).
  - Grows by **+5% per 10 counting days** (`appear_per_10_days = 0.05`).
  - Maximum spawn cap: **90%** (`appear_cap = 0.90`).
  - Blackout nights: **100% spawn chance**.

### Pursuit Speed and Acceleration
- Base Pursuit Speed: **35 map units/s**.
- Acceleration: Accelerates by **+0.4 map units/s for every second of continuous chase** (`speed_per_chase_sec = 0.4`).
- Maximum Speed Cap: **55 map units/s** (`speed_cap = 55`).
- *Player Comparison*: Survivor walking speed is 16; sprint speed is 36. A sprinting player can temporarily outpace the giant's base speed (36 vs 35), but the giant will accelerate and overtake the survivor after approximately 2.5 seconds of unbroken pursuit unless stunned or turned.

### Damage Output
- Damage Formula:
  $$\text{Damage} = 25 \times \left(1 + \frac{\text{Counting Day}}{40}\right)$$
- Armor Piercing: Giant strikes completely bypass player armor ratings.
- Blood Moon Multiplier: Deals 1.6x damage on Blood Moon nights (`blood_moon_damage_mult = 1.6`).
- **Late-Run Lethal Rule**: From the helicopter's first arrival onward, any single hit from an enraged Blood Moon Giant is guaranteed to deal damage equal to or greater than the target survivor's maximum health pool, resulting in an instant down.

### What Holds the Giant Back
- **Camp Safe Zone**: The giant will not cross into the white light pool of the camp floodlight during normal nights.
- **Flashlight Stuns**: Shining a flashlight on the giant's face for 0.3s freezes it in place for 2.5s (5.0s for UV). Stuns diminish by 0.4s per repetition down to a 1.0s floor, resetting each morning.
- **Flares**: Throwing a road flare creates a light pool that holds the giant back for 20 seconds.
- **Floodlight Towers**: A tower's white circle (20 map units, 7.2 m radius) joins the camp safe zone: on standard nights the giant does not enter it.
- **Doorways**: It cannot pass a doorway (its shoulders are 1.2 grids wide; a door is 0.7). Its arm reaches 2 grids in through doors and windows.

---

## 16. Special Nights and Events

### Blood Moon Nights
- **First Blood Moon**: Fixed to occur on **Night 5** (if no special zone is selected).
- **Recurring Blood Moon**: From Night 6 onward, every night has a baseline **10% random chance** (`blood_moon_chance = 0.10`) of being a Blood Moon.
- **Blackout Guarantee**: Any night where the generator fuel hits 0 automatically converts into an immediate Blood Moon.
- **Warnings**:
  - Morning Radio: `Red moon tonight. It will be worse out there.`
  - Dusk Warning: `Blood moon rising. Get back to the light now.`
- **Blood Moon Modifiers**:
  - Night Giant spawn chance is **100%**.
  - Giant initial movement speed begins at **45 map units/s** (instead of 35) and deals **1.6x base damage**.
  - From the helicopter's first arrival onward, Blood Moon Giant hits are lethal.
  - **Tower Limitation**: All constructed Floodlight Towers across the entire map combine to repel the Blood Moon Giant **only once for 20 seconds total** (`tower_blood_hold_sec = 20`). Whichever tower first confronts the giant expends this protection for the night; subsequent towers will be ignored. Only the camp's central floodlight holds the giant back continuously.

### Raider Night Raids
- **Schedule**: First raid occurs on **Night 4**. Repeats every 4 real days (Day 4, 8, 12, 16...). The day radio warns
  about 20 s after that morning's dawn, so you have the whole day to get ready.
- **Pre-Raid Warnings**:
  - Day Radio: `Someone's been asking where your generator is... They're coming tonight.`
  - Nightfall Radio: `They're here. Get back to the generator.`
  - Visual: `A line of headlights is coming toward your light...`
- **Raid Mechanics**:
  - Raiders assault the camp from 2 directions simultaneously (expands to 3 prongs from Raid 5 onward).
  - Each assault team is spearheaded by a Squad Leader carrying a guaranteed Circuit Board.
  - **Size**: min(8, floor((2 + raid number) × player factor)), at least 2; the factor is 0.6 solo, 0.8 for 2 players,
    1.0 for 3, 1.2 for 4, 1.4 for 5. Every direction has its Squad Leader, so the smallest raid is just the 2 Squad Leaders.
  - **Types by raid**: bat raiders from the 1st raid, machete and crossbow from the 2nd, sledge from the 4th, shotgun from the 5th.
  - Sledge and bat raiders cut 2-meter gaps through the electric fence.
  - Half of the raiders go first for the generator and crouch beside it, each taking 0.2 fuel units a second from the
    tank (`Just a little more fuel... come on...`); driven off, they drop what they took. The rest come at the survivors.
  - **Leftover Penalty**: Any raiders left alive around the generator at dawn increase generator fuel consumption by **+30% each** until driven off; they stop stealing but stay by the generator, by day too (`RAID_LEFTOVER_MULT = 1 + 0.3 * Leftover_Raiders`). Overhead warning: `Someone's still hanging around your generator.`

### Second Monsters (Special Zone Awakenings)
If the run includes a special district, the district's unique monster awakens on Night 5:
- **The Wailer (Cold Harbour Zone)**: Speed 45 units/s. Emits piercing cries across the town. Freezes when lit by flashlights for 2.0s (UV light 4.0s). Survivors can evade detection by standing completely motionless in darkness.
- **The Bulldozer (Refinery Zone)**: Walking speed 30 units/s. Charges at 70 units/s dealing 60 damage, smashing through barricades and flipping parked cars. Summons Howler reinforcements. Flashlight stuns it for 2.0s only while walking.
- **The Leaper (Hospital Zone)**: Damage 35, speed 30 units/s. Pounces through broken walls and windows up to 70 units/s. Immune to light and flashlights.

### Major Random Events (Day 3 Schedule)
On real Day 3, a random world event triggers:
- **Helicopter Crash (`heli_crash`)**: A military transport goes down in town. Crash site is guarded by Elite Soldiers and Hazmat Soldiers. Unlocks the Military Gear Box (drops Experimental Rail Rifles, Shock Batons, Tasers, and Exo Armor).
- **Rat Swarm (`rat_swarm`)**: Sewer grates burst open, releasing swarms of fast green, blue, and purple rats led by the 2000 HP Rat King. Defeating the swarm yields sewer keys and opens the Rat Nest Box (Toxic Shiv, Jump Shoes, Hazmat Suit).
- **Chemical Leak (`chem_leak`)**: Factory chemical pipeline ruptures. Area clouds with toxic gas and mutant crabs. Yields Glow Crystals used at lab workshops to craft Capacitor Armor and Shock Hammers.
- **Fairground (`fairground`)**: The fairground gates open. Survivors can navigate the Haunted House maze to reach the Haunted Prize Box (Vampire Cloak, Haunted Scythe, Ricochet Discs).

---

## 17. Weather and Environmental Hazards

### Weather Generation
Weather conditions are randomly rolled at dawn each real day and transition smoothly over 5 seconds:
- **Clear Skies**: 1.0x generator fuel burn; 1.0x solar charging rate. Full sunlight.
- **Rain (30% chance from Day 5)**:
  - Generator fuel drain increases by **6.0x** (`generator_mult_rain = 6.0`).
  - Solar charging speed is halved (**0.5x**).
  - Smashed vehicles drop **Waterlogged Gas Cans** instead of normal gas cans.
  - Visibility reduces; sky turns dark grey (`#7d8995`).
- **Thunderstorm (after counting day 8; from real day 7 more storm days the later the run, up to 95% of days)**:
  - Same 6.0x generator fuel burn and 0.5x solar charging penalties as rain.
  - **Lightning Strikes**: Every 10 s each survivor outdoors may get a thundercloud over their head: 45% at counting day 8, more each later day, up to 95% (doubled on a car roof). A rumble sounds under the cloud as it forms; the strike lands 3 s later where the cloud is, so standing still outdoors gets you hit and stepping away avoids it. A survivor struck by lightning takes 30 damage (`cause_lightning`).
  - Strikes hit only survivors outdoors (a roof at least 1 m above you counts as indoors). A cloud gives 3 s warning. A **Lightning Rod** within 20 m draws the strike.

---

## 18. Crafting, Stations, and Trading

### The Dismantler (Parts and Wood for the Camp)
The Dismantler is a green machine with a hopper on top. It stands in the camp from the start, next to the workbench, about 3 m from the generator. It chews salvage into the camp's shared Parts or Wood (0.5 s each):
- **Feeding it**: stand within 2.0 meters of it with the backpack in your hands and press [F] without aiming (the bag's top item goes in if the Dismantler takes it), or drag the object onto it.
- **What it gives**: Wood piece: 1 Wood. Small Part: 1 Part. Iron Junk: 1 Part. Desk Fan, Household Radio: 3 Parts each. Microwave: 4 Parts. Washing Machine: 5 Parts. Large Car Part: 5–8 Parts. Helicopter Debris Part, Cinema Projector: 8 Parts each. Cardboard: 2 Wood.
- A Military Circuit Board let out into it is not chewed: it counts as one of the workbench's Circuit Boards, the same as handing it to the workbench.
- Taken out of the bag anywhere else, these objects only drop on the ground and count for nothing.

### Workbench Progression and Blueprints
The camp Workbench upgrades through 4 tiers in this version (Tier 5 comes later). Its tier does not depend on the generator's level:
- **Upgrade to Tier 2**: 5 Wood, 1 Part.
- **Upgrade to Tier 3**: 15 Wood, 10 Parts.
- **Upgrade to Tier 4**: 30 Wood, 20 Parts, 2 Circuit Boards.
- **Upgrade to Tier 5** (not in this version yet): 50 Wood, 50 Parts, 1 Core.

#### Complete Blueprint Catalog

| Item / Structure | Tier | Wood | Parts | Boards | Cores | Other Requirement | Limit | Function & Effects |
|---|---|---|---|---|---|---|---|---|
| **Tablet Map** | 1 | 3 | 0 | 0 | 0 | — | 1 | Opens with the map key: the camp, the lit grid, found sites, markers, teammates and the places you have been. Dark during blackouts. |
| **Old Bed Frame** | 1 | 20 | 0 | 0 | 0 | — | 1 | Adds **+1 to Day Multiplier**. |
| **Lure Cage** | 1 | 5 | 0 | 0 | 0 | Wind-up alarm clock (bait) | 10 | Place outside camp. Traps and downs 1 walker per day; cash drop only. |
| **Pickup Locker** | 1 | 5 (none in a solo run) | 0 | 0 | 0 | Depot pickup code | 10 | Delivery robot drops 1 Cold Meal Box every 4 days. |
| **Chicken Coop** | 1 | 5 (none in a solo run) | 0 | 0 | 0 | — | Starting players (max 3) | Houses 1 hen. Yields 1 Egg + 1 Feather every 3 days. |
| **Solar Rack** | 1 | 2 (none in a solo run) | 0 | 0 | 0 | 1 Solar Panel | 8 | Charges 1 battery/day (2 days for lithium). Half speed in any weather but clear. |
| **Camp Radio** | 2 | 0 | 5 | 0 | 0 | — | 1 | Displays day/night countdown timer; holds radio cards. |
| **Cot** | 2 | 0 | 5 | 0 | 0 | — | 1 | Adds **+1 to Day Multiplier**. |
| **Walkie Locator** | 2 | 0 | 3 | 0 | 0 | — | 1 | Displays directional needle pointing to quest targets. |
| **Garden Box** | 2 | 10 | 0 | 0 | 0 | — (no seed pack needed) | 20 | Sows itself; yields 6 crops 2 days after it is built or harvested (tomato 59%, corn 29%, pumpkin 10%, melon 2%). |
| **Fuel Locker** | 2 | 0 | 5 | 0 | 0 | — | Unlimited | Dries waterlogged gas cans into usable cans in 1 real day. |
| **Shelf** | 2 | 0 | 2 | 0 | 0 | — | Unlimited | Storage and a low wall: walkers and runners go round it; raiders and the Night Giant step over it. |
| **Barricade Wall** | 2 | 20 | 0 | 0 | 0 | — | Unlimited | Solid wooden wall. Walkers/runners path around; raiders take 4s to climb. |
| **Wooden Gate** | 2 | 20 | 0 | 0 | 0 | — | Unlimited | Wall section with latching door. Raiders cannot climb when shut. |
| **Snare Trap** | 2 | 0 | 3 | 0 | 0 | — | 8 | Deals 100 damage and roots targets. Reset by holding [E] for 5s. |
| **Soup Pot** | 3 | 15 | 10 | 0 | 0 | — | 1 | Combines 3 ingredients into hot soups and hearty stews. |
| **Radio Scanner** | 3 | 15 | 10 | 0 | 0 | — | 1 | Scans and marks undiscovered landmarks on map for parts. |
| **Energy Dispenser** | 3 | 15 | 10 | 0 | 0 | — | 1 | Hold 5s to charge. Grants +20% move speed for 10s. No use limit, no battery. |
| **Biodiesel Still** | 3 | 12 | 12 | 0 | 0 | — | 1 | Refines 2 wood (wood pieces brought to it), 4 food, 2 boots, or 6 feathers $\rightarrow$ 1 Biodiesel (2 units). |
| **Floodlight Tower** | 3 | 6 | 6 | 0 | 0 | — | 10 | Its white circle has a radius of 20 map units (7.2 m); it stands only where that circle touches the camp safe zone, and the circle then joins the safe zone and works as it does. No battery; dark in a blackout. |
| **Bunk Bed** | 3 | 10 | 10 | 0 | 0 | — | 1 | Adds **+1 to Day Multiplier**. |
| **Lightning Rod** | 3 | 0 | 8 | 0 | 0 | — | Unlimited | Attracts thunderstorm lightning bolts safely away from survivors. |
| **Map Marker** | 3 | 6 | 2 | 0 | 0 | — | Unlimited | Drops a permanent beacon visible on the tablet map. |
| **Battery Cabinet** | 3 | 10 | 10 | 0 | 0 | — | 3 | Stores 10 batteries; one interaction plugs them all into the camp generator. |
| **Ammo Bench** | 4 | 20 | 30 | 1 | 0 | — | 1 | Crafts pistol, shotgun, and rifle ammo from parts. |
| **Camp Pump Jack** | 4 | 25 | 35 | 1 | 0 | — | 2 | Generates 1 Diesel Barrel (30 units) every 480s; auto-pours if facing tank. |
| **Powered Care Bed**| 4 | 20 | 30 | 1 | 0 | — | 1 | Adds **+1 to Day Multiplier**. |
| **Sewer Link** | 4 | 15 | 25 | 1 | 0 | — | Unlimited | Establishes instant teleport link between camp and manholes. |
| **Medical Pod** (not in this version yet) | 5 | 40 | 40 | 0 | 1 | — | 1 | Auto-revives downed players using circuit boards. |
| **Flare Radio** (not in this version yet) | 5 | 40 | 40 | 0 | 1 | 1 Circuit Board | 1 | Skips night completely; preserves multiplier progression. |
| **Weather Jammer** (not in this version yet) | 5 | 40 | 40 | 0 | 1 | 1 Circuit Board | 1 | Suppresses rain and thunderstorms for 3 days (3-day cooldown). |
| **Recycler** (not in this version yet) | 5 | 40 | 40 | 0 | 1 | — | 1 | Converts 1 Core $\rightarrow$ 8 Boards; converts 1 Board $\rightarrow$ 10 Parts. |

### Specialized Defenses
- **Spike Barricade**: Placed via Defense Blueprints. Deals 15 contact damage/sec to colliding enemies. Has 20 hit durability (`wear = 20`). One hit from a Hammer restores full durability.
- **Barbed Wire**: Slows crossing enemies by 50% and deals 10 contact damage/sec. Has 20 hit durability. Restored by Hammer.
- **Shock Post**: Requires 1 power. Shocks crossing enemies for 30 contact damage + stun.

### RV Trader
- Parked outside the camp perimeter starting from Day 1 (`rv_trader_permanent`).
- Trades items exclusively for Cash ($):
  - Sells spare weapons, ammunition boxes, tools, seed packets, and empty lithium packs ($60 base, +$30 per purchase).
  - Interacting with the folding table opens the trade UI.
  - Prices fluctuate across days. If a transaction fails due to a price refresh, the notice states: `The price just changed. Try again.`

### Trophy Trader
- Arrives on the morning of **Day 2**, returns on **Day 5**, and thereafter visits every 3–4 real days. Stands beside the Serum Progress Board and departs at dusk.
- Operates on a 4-step sequence, requesting specific enemy trophies in exchange for selecting 1 of 3 Relic Cards:
  1. **Trade 1: ID Lanyard (`id_lanyard`)** (Dropped by Walkers 16.7%).
     - Card choices: Fire Axe, Courier Bag, or Security Flashlight.
  2. **Trade 2: Runner Sneaker (`runner_sneaker`)** (Dropped by Runners 20%).
     - Card choices: Leather Jacket, Pike Pole, or Revolver.
  3. **Trade 3: Air Horn (`air_horn`)** (Dropped by Howlers 20%).
     - Card choices: Hunting Rifle, Police Flashlight, or Military Pack.
  4. **Trade 4: Bloater Belt (`bloater_belt`)** (Dropped by Bloaters 25%).
     - Card choices: Tactical Police Flashlight, Flak Vest, or Hydraulic Cutter.

---

## 19. Multiplayer, Rooms, and Teammate Interaction

### Scaling Across Team Size
As team size scales from 1 to 5 players:
- Generator upgrade costs scale up (1.0x $\rightarrow$ 1.5x).
- Fuel tank capacity expands (1.0x $\rightarrow$ 2.0x).
- Initial car gas can spawns increase from 6 to 9 cans.
- Zombie spawn quotas, raid wave sizes, and shop guard counts increase proportionally.

### Sharing and Dropping Gear
- Any item in hand can be dropped directly onto the ground using [Backspace] (`Drop`).
- Items drop 0.8 meters in front of the survivor's feet (`drop_front_m = 0.8m`) and show their item label in white text to all teammates within 14 meters.
- Medical items, ammo, food, and fuel can be freely exchanged.

### Pings and Markers
- **Quick Mark [Q]**: Aiming at an object or location and pressing [Q] places an in-world marker visible to all teammates.
- **Screen Edge Beacons**: Faraway marks, downed teammates, and quest objectives display an edge pointer triangle on the border of the screen (`marker_edge_px = 48px`).

### Communication and Emotes
Press the Emote key to open the communication wheel:
- `Wave`: Friendly greeting gesture.
- `Point`: Directs team attention toward aimed direction.
- `Thumbs Up`: Confirmation gesture.
- `Dance`: Morale gesture.

---

## 20. Head-Up Display (HUD) and Controls

### On-Screen Interface Layout
- **Top Bar**:
  - `Day {n} x{multiplier}`: Current counting day and active multiplier.
  - `Next: Day {n}`: Milestone for the next day medal.
  - Subtitle Box: Shows radio lines (`Morning, everybody...`) and weather forecasts.
  - Clock: Displays countdown until dusk (`Dark in {t}`) or dawn (`Light in {t}`).
- **Upper Right**:
  - Health Bar: Hidden while at 100% HP. Appears upon taking damage.
    - Green fill: HP > 60%.
    - Orange fill: HP between 25% and 60%.
    - Red fill: HP < 25%.
    - Disappears 1 second after returning to 100% full health.
- **Middle Left (Primary Gauge)**:
  - Hunger Meter: Permanent orange-yellow bar with a cutlery fork-and-knife icon on the left.
  - Running Figure: Flashes at the right end of the bar while sprinting.
  - Cutlery icon flashes red when hunger hits 0.
- **Middle Right**:
  - Generator Widget: Displays Generator Level, fuel tank gauge, and upgrade progress bar.
  - Flashes red when fuel drops below 20%. Disappears entirely during blackouts.
- **Bottom Bar**:
  - Hotbar (10 numbered slots): Displays held items, ammo counts, flashlight charge meters, and stack sizes.
  - Head Reticle: Displays target interaction prompt (`[E] Open`, `[E] Take`, `[F] Store`, `Smash 7/13`).
  - Backpack Overhead Counter: When the backpack is equipped, a floating counter above the player's head shows current capacity (`{n}/{cap}`) and the icon of the next item that will pop out.

### Action Interface and Controls Reference

| Action | PC Keyboard & Mouse | Gamepad Controller | Touchscreen Interface |
|---|---|---|---|
| **Move** | [W], [A], [S], [D] | Left Analog Stick | Virtual Left Thumbstick |
| **Sprint** | Hold [Left Shift] / Toggle | Press [L3] (Click Left Stick) | Sprint Toggle Button |
| **Jump** | [Space] | [A] Button | Jump Button |
| **Primary Action** (Swing, Shoot, Cut, Hold) | Left Mouse Button [LMB] | Right Trigger [RT] | Attack / Action Button |
| **Interact** (Take, Open, Pump Gas, Revive) | Press or Hold [E] | [X] Button | Interact Button (Contextual) |
| **Backpack Action** (Store item, Pop item, Fast Refuel) | Press [F] | [Y] Button | Bag Action Button |
| **Secondary Action** (Reload gun, Rotate blueprint) | Press [R] | [B] Button | Secondary Action Button |
| **Drop Held Tool** | [Backspace] | D-Pad Down | Drop Button |
| **Toggle UV Mode** (UV Flashlight) | [T] | D-Pad Left | Mode Toggle Icon |
| **Quick Ping / Mark** | [Q] | Right Bumper [RB] | Mark Icon |
| **Camera Rotate** | Hold Right Mouse Button [RMB] & drag | Right Analog Stick | Swipe Right Screen Half |
| **Camera Zoom** | Mouse Scroll Wheel | D-Pad Up / Down | Pinch to Zoom |
| **Hotbar Select** | Number Keys [1]–[9], [0] | Left/Right Bumpers [LB]/[RB] | Tap Hotbar Slot |
| **Drag Object** | Hold Left Mouse Button [LMB] on target | Hold Right Trigger [RT] on target | Press & Hold Drag Icon |
| **Vault / Climb** | [Space] facing obstacle | [A] Button facing obstacle | Climb Prompt Button |
| **Emote Menu** | [G] or Emote Button | D-Pad Right | Emote Icon |
