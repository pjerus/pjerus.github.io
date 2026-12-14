from pathlib import Path
from mflux.models.ideogram4_6 import Ideogram46
weights=next((Path.home()/'.cache/huggingface/hub/models--ideogram-ai--Ideogram-4.6-dev/snapshots').iterdir())
model=Ideogram46(str(weights),quantize=4,low_memory=True)
import os
out=Path(os.getenv('MARINE_OUTPUT','.'))
for i,(name,prompt) in enumerate([
 ('longtail','Close-up material of a Thai long-tail boat hull. Horizontal rich varnished teak wood planks, a broad ornate central horizontal decorative band with sweeping handpainted turquoise, scarlet, cobalt blue, yellow, fine gold Thai flame patterns and stripes running left to right. Visible wood grain and fine nail heads. Brilliant saturated traditional maritime craftsmanship.'),
 ('pier','Thai riverside pier ticket booth facade, front orthographic architectural elevation. Faded teal painted slatted timber walls with a row of large shuttered open ticket counter windows glowing with warm golden light inside. Brass grilles, striped cloth valances, old timber beams, Thai river market character. Entire facade straight on.'),
 ('barge','Extreme closeup side panel of industrial cargo barge, horizontal deep navy blue and sea green painted welded steel plates, orange rust streaks, worn paint, vertical reinforcing ribs, rivets and scratches. Thick cream horizontal stripe near the top. Weathered red antifouling paint along the bottom edge.')]):
 if (out/(name+'.png')).exists():continue
 image=model.generate_image('Photorealistic orthographic seamless wide rectangular game texture, perfectly flat elevation with horizontal lines. '+prompt+' Absolutely edge-to-edge surface only. No boat silhouette, background, sky, ground, water, text, logos, people or surrounding scene.',seed=951+i,width=1024,height=512)
 image.save(out/(name+'.png'))
