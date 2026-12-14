from pathlib import Path
from mflux.models.ideogram4_6 import Ideogram46
weights=next((Path.home()/'.cache/huggingface/hub/models--ideogram-ai--Ideogram-4.6-dev/snapshots').iterdir())
model=Ideogram46(str(weights),quantize=4,low_memory=True)
import os
out=Path(os.getenv('MARINE_OUTPUT','.'))
for name,seed,prompt in [
 ('ferry',844,'Straight-on photograph of the SIDE WALL ONLY of a classic Chao Phraya Bangkok passenger express ferry cabin. Edge-to-edge row of five large rectangular dark open windows with slender brushed aluminum mullions, glimpses of orange seats and silhouettes inside, warm cabin lights reflecting in the glass, narrow ivory painted metal panels above and below the windows with a thin bright orange stripe. Perfectly horizontal and symmetrical architectural facade. No roof, no bow, no full boat, no people outside.'),
 ('motor',317,'Closeup photographic texture of the side panel of a vintage high-performance cast aluminum marine engine block. Edge-to-edge graphite and dark gunmetal mechanical surface, raised machined steel ribs and fins, bolt heads and seams, recessed dark cavities, light grease patina, realistic workshop lighting. Only the rectangular flat metal casting face, no whole engine or background.')]:
 if (out/(name+'.png')).exists():continue
 img=model.generate_image('Photorealistic orthographic elevation, texture for a 3D model. '+prompt+' Fill the whole rectangular frame. No text or logos, no sky or surrounding scene.',seed=seed,width=1024,height=512)
 img.save(out/(name+'.png'))
