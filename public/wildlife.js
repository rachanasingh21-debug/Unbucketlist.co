/* Wild things to spot near each journey (EXPLORE): little flags on the map and chips on each destination page.
   [emoji, name, lat, lng, where, why it's special, best time] */
window.WILDLIFE = {
 apricot:[
  ['🐫','Bactrian camel',34.585,77.47,'Hunder dunes, Nubra','Double-humped camels, descended from Silk Road caravans, wander the dunes.','Year-round'],
  ['🐿️','Himalayan marmot',34.27,77.6,'Around Khardung La','Plump marmots sun themselves by their burrows as the snow melts.','Apr–Sep'],
  ['🐐','Ladakh urial',34.25,77.2,'Sham valley slopes','A rare wild sheep of the Indus valley, often seen on the hills near Likir and Alchi.','Winter–spring'],
  ['🦅','Golden eagle',34.7,76.6,'Over the Shyok valley','Watch the ridgelines: golden eagles hunt marmots and hares here.','Year-round']],
 nepal:[
  ['🌺','Rhododendron forest',28.4,83.75,'Ghorepani to Tadapani','Nepal’s national flower turns the hillsides red and pink in spring.','Mar–May'],
  ['🐒','Grey langur',28.44,83.84,'Bamboo and Sinuwa forests','Long-tailed langurs feed in the bamboo along the Modi Khola.','Year-round'],
  ['🐦','Himalayan monal',28.48,83.86,'Above Deurali','Nepal’s national bird: the male flashes metallic green, blue and copper.','Mar–May'],
  ['🐐','Himalayan tahr',28.52,83.88,'Cliffs below ABC','Shaggy wild goats graze on impossibly steep ledges.','Year-round']],
 kyrgyzstan:[
  ['🦅','Golden eagle',42.45,78.3,'With an eagle hunter near Karakol','Kyrgyz berkutchi still hunt with golden eagles, a craft kept alive for centuries.','Year-round'],
  ['🐴','Kyrgyz horses',42.2,75.8,'Kochkor and the high pastures','Horses are everywhere here, and so is kumis, fermented mare’s milk.','May–Oct'],
  ['🐐','Siberian ibex',42.4,78.65,'Above Altyn-Arashan','Big-horned ibex keep to the crags above the hot springs.','Year-round'],
  ['🐦','Ruddy shelduck',42.2,77.4,'The Issyk-Kul shore','Orange ducks that nest by the lake, sacred in Buddhist lore.','Apr–Oct']],
 ladakh:[
  ['🐦','Black-necked crane',32.8,78.95,'Around Hanle','Ladakh’s state bird. Only a few dozen pairs breed in India, almost all on this plateau.','May–Sep'],
  ['🫏','Kiang (Tibetan wild ass)',32.98,78.42,'Near Tso Moriri','Herds of wild asses run across the open Changthang plateau.','Jun–Sep'],
  ['🐫','Bactrian camel',34.585,77.47,'Hunder dunes, Nubra','Double-humped camels, descended from Silk Road caravans, wander the dunes.','Year-round'],
  ['🐿️','Himalayan marmot',34.05,78.05,'On the way to Pangong','Plump, fearless marmots pop out of burrows beside the road.','May–Sep'],
  ['🐦','Bar-headed goose',32.92,78.28,'Tso Moriri','They fly over the Himalaya to breed on these lakes.','May–Sep']],
 bali:[
  ['🐒','Long-tailed macaque',-8.829,115.085,'Uluwatu temple','Cheeky monkeys guard the cliff temple: keep your sunglasses close.','Year-round'],
  ['🐢','Green turtle',-8.34,115.67,'Amed reefs','Turtles graze on the reef off Amed and the Japanese wreck.','Year-round'],
  ['🐠','Coral reef fish',-8.33,115.66,'Jemeluk bay','Clear, calm water and coral close to the shore.','Apr–Oct'],
  ['🐬','Spinner dolphin',-8.13,115.02,'Off Lovina','Pods of dolphins feed off the north coast at sunrise.','Year-round']],
 zanskar:[
  ['🐆','Snow leopard',33.4,77.0,'Zanskar valley','Zanskar is snow leopard country; signs are common, sightings rare.','Winter'],
  ['🐐','Himalayan ibex',33.22,77.3,'Around Phugtal','Ibex climb the cliffs around the cave monastery.','Year-round'],
  ['🐿️','Himalayan marmot',32.85,77.28,'Shinku La meadows','Marmots whistle from their burrows near the pass.','Jun–Sep'],
  ['🦅','Lammergeier',33.47,76.9,'Over Padum','The bearded vulture, with a three-metre wingspan, drops bones to crack them.','Year-round']],
 gurez:[
  ['🐻','Himalayan brown bear',34.68,75.0,'Upper Gurez and Tulail','Gurez is one of the last homes of the Himalayan brown bear.','Jun–Sep'],
  ['🦌','Kashmir musk deer',34.6,74.8,'Forests around Razdan','A shy, fanged deer of the birch and fir forests.','Year-round'],
  ['🐟','Brown trout',34.65,73.98,'Kishanganga at Keran','The Kishanganga runs clear and fast, famous for trout.','Jun–Sep'],
  ['🐦','Kashmir flycatcher',34.53,74.35,'Lolab valley','A small bird that breeds almost only in Kashmir’s forests.','May–Aug']],
 spiti:[
  ['🐆','Snow leopard',32.33,78.01,'Kibber','Kibber is one of the best places in India to look for one, mostly in winter.','Jan–Mar'],
  ['🐐','Himalayan ibex',31.96,78.03,'Pin valley','Herds of ibex come down the slopes of Pin valley.','Year-round'],
  ['🐑','Blue sheep (bharal)',32.3,78.05,'Around Langza and Kibber','The snow leopard’s favourite prey, grazing on the high slopes.','Year-round'],
  ['🐦','Chukar partridge',32.09,78.38,'Near Tabo','Pakistan’s national bird calls from every rocky slope.','Year-round']],
 ziro:[
  ['🐟','Paddy-field fish',27.55,93.83,'Apatani rice fields','The Apatani raise fish in their flooded rice fields, a farming system centuries old.','Jun–Sep'],
  ['🐐','Mithun',27.6,93.9,'Around the villages','The semi-wild gaur-like bovine at the heart of Arunachal life.','Year-round'],
  ['🐒','Capped langur',27.65,93.97,'Talley valley','Golden-grey langurs in the fir and bamboo forests.','Year-round']],
 mongolia:[
  ['🐎','Przewalski’s horse',47.68,105.88,'Hustai National Park','The last truly wild horse, returned to Mongolia from zoos in the 1990s.','Year-round'],
  ['🐫','Bactrian camel',47.36,103.63,'Elsen Tasarkhai','Ride the two-humped camels of the Mini Gobi.','Year-round'],
  ['🦅','Cinereous vulture',47.5,105.5,'Over the steppe','One of the largest birds of prey on Earth soars over the grasslands.','Year-round'],
  ['🐭','Siberian marmot',46.8,102.0,'Orkhon valley','Marmots stand watch by their burrows on the open steppe.','Apr–Sep']],
 kazakhstan:[
  ['🐐','Siberian ibex',43.35,79.07,'Charyn canyon','Ibex move along the canyon walls at dawn and dusk.','Year-round'],
  ['🦌','Maral deer',42.94,78.33,'Kolsai lakes','Big red deer of the Tian Shan forests.','Year-round'],
  ['🌷','Wild tulips',43.2,77.0,'Foothills of the Tian Shan','Kazakhstan is where the tulip comes from; they still grow wild here.','Apr–May'],
  ['🐻','Tian Shan brown bear',43.05,76.98,'Around Big Almaty Lake','A pale-clawed brown bear of these mountains.','May–Oct']],
 taiwan:[
  ['🐒','Formosan rock macaque',24.16,121.62,'Taroko Gorge','Taiwan’s only native monkey lives on the gorge walls.','Year-round'],
  ['🐦','Taiwan blue magpie',23.51,120.8,'Alishan forests','A long-tailed, bright blue bird found only in Taiwan.','Year-round'],
  ['🦋','Purple crow butterflies',23.86,120.92,'Central hills','Millions of purple butterflies winter in Taiwan’s valleys.','Nov–Mar'],
  ['🐦','Mikado pheasant',23.48,120.95,'High forests near Alishan','A rare pheasant on Taiwan’s 1,000-dollar note.','Year-round']],
 hongkong:[
  ['🐬','Chinese white dolphin',22.27,113.85,'Off Tai O','Pink dolphins live in the waters around Lantau.','Year-round'],
  ['🦅','Black kite',22.24,114.24,'Over the Dragon’s Back','Kites ride the updrafts along the ridge.','Year-round'],
  ['🐄','Feral cattle',22.25,113.9,'Lantau','Cattle and water buffalo roam the island’s lanes and beaches.','Year-round']],
 odisha:[
  ['🐬','Irrawaddy dolphin',19.68,85.43,'Chilika at Satapada','Chilika is home to most of India’s Irrawaddy dolphins.','Nov–Feb'],
  ['🦩','Greater flamingo',19.73,85.3,'Chilika lagoon','Asia’s largest brackish lagoon hosts over a million winter birds.','Nov–Feb'],
  ['🐢','Olive ridley turtle',19.86,86.1,'Coast near Konark','The coast of Odisha sees mass turtle nesting each winter.','Jan–Mar'],
  ['🐦','Bar-headed goose',19.7,85.38,'Nalabana island, Chilika','Geese that fly over the Himalaya winter on the lagoon.','Nov–Feb']],
 nagaland:[
  ['🐦','Great hornbill',25.6,94.15,'The hornbill of the festival','Revered by the Naga tribes; its feathers crown their headgear.','Year-round'],
  ['🐦','Blyth’s tragopan',25.57,94.32,'Around Pfutsero and Glory Peak','Nagaland’s state bird, a rare pheasant of the high forests.','Year-round'],
  ['🐐','Mithun',25.65,94.02,'Khonoma','The semi-wild bovine at the heart of Naga feasts.','Year-round'],
  ['🦅','Amur falcon',25.7,94.0,'Doyang and the Naga hills','Huge flocks rest here on a migration from Siberia to Africa.','Oct–Nov']],
 mizoram:[
  ['🐒','Hoolock gibbon',23.3,92.75,'Forests near Thenzawl','India’s only ape; listen for its whooping call at dawn.','Year-round'],
  ['🐦','Mrs Hume’s pheasant',23.68,92.61,'Reiek hills','Mizoram’s state bird, a long-tailed pheasant of the hills.','Year-round'],
  ['🦋','Kaiser-i-Hind butterfly',23.73,92.72,'Hills around Aizawl','A rare emerald swallowtail of the north-east.','Spring']],
 andaman:[
  ['🐠','Coral reef fish',12.03,92.94,'Elephant Beach, Havelock','Clear water and coral a short swim from the beach.','Nov–May'],
  ['🐢','Hawksbill turtle',11.83,93.03,'Off Neil','Turtles feed on the reefs around the islands.','Year-round'],
  ['🐋','Dugong',11.95,93.05,'Seagrass beds off Havelock','The islands’ state animal: a shy sea cow that grazes on seagrass.','Year-round'],
  ['🐦','Andaman woodpecker',11.49,92.71,'Chidiya Tapu','Chidiya Tapu means bird island: many birds here live nowhere else.','Year-round']],
 kutch:[
  ['🫏','Indian wild ass',23.32,71.85,'Little Rann, Dasada','The last population of the Indian wild ass lives only here.','Oct–Mar'],
  ['🦩','Flamingo',23.9,69.9,'Wetlands of the Great Rann','Kutch hosts one of the largest flamingo breeding sites in Asia.','Nov–Mar'],
  ['🦊','Desert fox',23.85,69.7,'Around the White Rann','Look for foxes and jackals at dusk on the salt flats.','Winter'],
  ['🐦','Common crane',23.35,71.9,'Little Rann','Thousands of cranes winter on the Rann’s wetlands.','Dec–Feb']],
 russia:[
  ['🐺','Siberian husky',61.7,30.67,'Karelia','Ride a husky sledge through the snowy pine forest.','Dec–Mar'],
  ['🦌','Reindeer',61.8,30.8,'Karelian farms','Reindeer farms dot the forests of the north.','Winter'],
  ['🐦','Bohemian waxwing',59.94,30.31,'St Petersburg parks','Winter flocks strip the rowan berries in the city’s gardens.','Winter'],
  ['🦭','Ladoga ringed seal',61.4,31.0,'Lake Ladoga','A freshwater seal found only in Europe’s largest lake.','Year-round']],
 srilanka:[
  ['🐆','Sri Lankan leopard',6.37,81.52,'Yala','Yala has one of the highest densities of leopards anywhere.','Feb–Jul'],
  ['🐘','Asian elephant',6.4,81.45,'Yala','Herds come to the waterholes in the dry season.','Year-round'],
  ['🐒','Toque macaque',7.856,80.65,'Dambulla','Monkeys found only in Sri Lanka, with a cowlick of hair.','Year-round'],
  ['🐦','Sri Lanka junglefowl',6.87,81.05,'The hills around Ella','The national bird, found nowhere else.','Year-round']],
 meghalaya:[
  ['🐒','Hoolock gibbon',25.24,91.68,'Forests near Nongriat','India’s only ape lives in the forests of the Khasi hills.','Year-round'],
  ['🦋','Butterflies',25.24,91.69,'Around the root bridges','Clouds of butterflies at the streams and pools.','Feb–May'],
  ['🐟','Mahseer',25.18,92.01,'Umngot river','Big golden mahseer in the clear river at Shnongpdeng.','Year-round'],
  ['🌿','Pitcher plant',25.4,91.9,'The Khasi hills','Meghalaya’s own carnivorous plant grows in the wet hills.','Year-round']],
 bhutan:[
  ['🐦','Black-necked crane',27.46,90.18,'Phobjikha valley','The cranes arrive from Tibet each autumn and are welcomed with a festival.','Nov–Feb'],
  ['🐐','Takin',27.47,89.64,'Motithang reserve, Thimphu','Bhutan’s national animal, looks like a goat crossed with a cow.','Year-round'],
  ['🐦','White-bellied heron',27.58,89.86,'Rivers near Punakha','One of the rarest herons on Earth feeds on these rivers.','Year-round'],
  ['🐒','Golden langur',26.9,90.0,'Southern foothills','A golden monkey found only in Bhutan and nearby Assam.','Year-round']],
};
