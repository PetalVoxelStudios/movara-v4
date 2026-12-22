// Prices in INR. Leave null until confirmed. WhatsApp needs international digits only.
const contactNumber='', prices={}, sizes={}, policies={};
const perfumes=[
['Golden Orchid',0,'Soft florals','Black currant and soft spice settle into powdery florals and warm amber wood.', ['Sweet fruit, soft spice, black currant, florals, amber wood, powdery notes'],'#ede0cd'],
['Blood Line',1,'Dark fruit','Plum and dark berries give way to glowing amber, with a quiet trail of vanilla and wood.', ['Berry, plum','Fruity notes, amber','Musk, vanilla, a hint of wood'],'#44161c'],
['Aqua Essence',2,'Marine spice','Lavender and cardamom meet cool water. A thread of cinnamon leads into vanilla and amber.', ['Lavender, spicy cardamom','Aqua, cinnamon','Vanilla, amber'],'#133e46'],
['Green Snake',3,'Botanical','A flash of bergamot and pepper cuts through green galbanum. Iris softens the earthy patchouli underneath.', ['Galbanum, currant buds, bergamot, pepper','Iris, lemongrass','Patchouli, mild floral'],'#183426'],
['Lowkey Leather',4,'Leather & woods','Supple leather and warm wood, lifted by bright citrus and grounded in patchouli.', ['Leather, wood, patchouli, citrus'],'#341e14'],
['Crimson Smoke',5,'Warm spice','Aromatic cinnamon and saffron rise through tobacco, with a soft finish of cream and musk.', ['Cinnamon, saffron, tobacco, spice, musk, cream'],'#351d16'],
['Vanterra',6,'Creamy gourmand','White musk and coconut soften the peach at the heart. Chocolate and vanilla linger on the skin.', ['White musk, coconut','Peach, mid floral','Chocolate, vanilla'],'#eee0cf'],
['Fruity Lush',7,'Fruity floral','Tart raspberry and peony open onto lychee and vanilla, edged with red currant and cashmere wood.', ['Raspberry, peony, sweet tonka','Lychee, vanilla, juicy notes','Red currant, orange blossom, cashmere wood'],'#f3d2c9'],
['Drift',2,'Fresh aromatic','Raspberry and bergamot brighten lavender and clary sage. Water and leather meet in the dry-down.', ['Raspberry, citrus bergamot','Cardamom, lavender, clary sage','Leather, wolfwood, aqua'],'#16384b'],
['Naughty Berry',1,'Fruit & caramel','Peach wrapped in caramel, a spiced berry heart and a soft, powdery finish.', ['Caramel, peach','Berries, spice','Balsamic, powdery notes'],'#58212b']
].map(([name,bg,family,line,notes,tone],i)=>({name,bg,family,line,notes,tone,i,id:name.toLowerCase().replaceAll(' ','-'),light:[0,6,7].includes(i)}))
