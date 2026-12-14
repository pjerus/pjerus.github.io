from pathlib import Path
from mflux.models.ideogram4_6 import Ideogram46
weights=next((Path.home()/'.cache/huggingface/hub/models--ideogram-ai--Ideogram-4.6-dev/snapshots').iterdir())
model=Ideogram46(str(weights),quantize=4,low_memory=True)
import os
out=Path(os.getenv('MARINE_OUTPUT','.'))
for name,seed,prompt in [
 ('noodles',624,'A detailed hand painted vintage Thai noodle vendor sign board, edge to edge panoramic rectangular distressed deep crimson wooden panel, beautiful illustration of a steaming white ceramic bowl of Thai boat noodle soup with brown broth, noodles, pork, meatballs and basil on the left, on the right large elegant cream and yellow Thai lettering reading ก๋วยเตี๋ยวเรือ, ornate thin cream and gold border. Only the sign, no background.'),
 ('vendor',925,'Flat textile texture of traditional indigo blue Thai cotton blouse fabric worn by Bangkok floating market women. A rich deep indigo base with evenly distributed delicate tiny ivory jasmine flowers and leaves in a fine batik print. Full frame seamless cloth pattern, absolutely flat, no folds, no person.'),
 ('produce',517,'Straight down overhead photograph of four round tightly packed woven bamboo baskets of vivid yellow mangoes, green limes, pink dragon fruits and red rambutans on a Thai floating market produce boat. Four baskets in a single horizontal row, rich natural colors, filled with fresh produce. Full frame produce only, no people no letters.')]:
 if (out/(name+'.png')).exists():continue
 img=model.generate_image('Orthographic game texture. '+prompt,seed=seed,width=1024,height=512)
 img.save(out/(name+'.png'))
