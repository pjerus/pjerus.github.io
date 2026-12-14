Open index.html directly. To rebuild drive.js with Three.js 0.180.0 and esbuild installed, run
esbuild source.js --loader:.webp=dataurl --bundle --minify --outfile=drive.js

## Bangkok route

Choose Start driving for the Yaowarat gate and river bridge. The Night market shortcut takes you one block east. Use the Long-tail ride shortcut or board from the bridge. Steer with WASD, the arrows, or the touch controls. Return to tuk-tuk restores the parked position.

This fictional street layout compresses the distance between the landmarks. The gate and temples use original 3D geometry. Photo references for the silhouettes and colors were [Chinatown gate bangkok](https://commons.wikimedia.org/wiki/File:Chinatown_gate_bangkok.jpg) and [Wat Arun from Chao Phraya River at sunset](https://commons.wikimedia.org/wiki/File:Wat_Arun_from_Chao_Phraya_River_at_sunset.jpg).

The night market is east of the first junction. The river continues in both directions. The South khlong and North khlong shortcuts start a guided circuit. Each canal returns to the river at a second opening on the same bank. The southern entrances are at x = -32 and 96. The northern entrances are at x = 160 and 288. Use the steering or throttle controls to leave cruise mode. On the downstream return the camera turns toward the Grand Palace, Wat Pho and Wat Arun. The three landmark shortcuts start with stationary views from the water. Traffic lights alternate every six seconds. Manual drivers control their own brakes. Use Return to tuk-tuk or Reset to exit the boat. The storefronts and train are fictional interpretations.

## Boat camera and river art

During a long-tail ride, select Side view or press C to change cameras. The river has moving cargo barges and passenger ferries. Boat traffic is scenic and does not simulate hull collisions.

The MFLUX textures are stored in longtail.webp, pier.webp and barge.webp. The game runs without MFLUX. To regenerate these assets with the local Ideogram 4.6 environment, run marine.py in an empty output directory with the model already cached. Convert the resulting PNGs with cwebp at 768 by 384 and quality 78 before rebuilding the bundle.

The boat camera cycles through chase, side and engine views with C or the view button. The Grand Palace shortcut starts on the river facing a stylized Chakri-inspired hall and Wat Phra Kaew. Their arrangement is fictional. Architectural references include the [official palace plan](https://www.royalgrandpalace.th/download/plan_v_2025_eng.pdf) and the [Phra Sri Rattana Chedi](https://www.royalgrandpalace.th/en/discover/architecture/1/phra-sri-rattana-chedi).

Use ferry_art.py with the same MFLUX environment to regenerate the two ferry and engine textures. Convert ferry.png and motor.png to WebP at 768 by 384 and quality 79. The animated engine upgrade retains the existing handling and speed.

## Street life and floating market

Choose Ferry pier for a view of the arriving express ferry. Three passengers cross the gangplank before the ferry departs. Reset returns to the start. The regular ferry route also runs during free play.

Choose Floating market for alternating views of the women selling boat noodles and fruit. Press Pilot boat or steer to take the controls. Both khlong routes pass vendor boats. The vendors are scenery, with no purchase interaction.

The street art and flyers use locally drawn textures. The vendor fabric, boat noodle sign and fruit baskets use the local MFLUX script khlong_art.py. Convert the three generated PNGs to 640 by 320 WebP files at quality 76 before rebuilding.


## River geography

The west bank holds Wat Arun. Wat Pho faces it from the east bank, just downstream of the Grand Palace and Wat Phra Kaew. In game coordinates, upstream is positive X and the east bank is negative Z. This is a compressed interpretation of Bangkok. Wat Pho’s four tiled chedis draw on the [temple’s architectural guide](https://watpho.com/th/architecture/detail/262).
