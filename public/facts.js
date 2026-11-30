/* Storytelling facts per place, from public sources (UNESCO, Wikipedia, national tourism sites).
   k = the big number/word on the card, t = the line under it. q = the pull-quote card. */
window.FACTS = {
 apricot:{q:'A valley in white blossom',f:[
  {k:'Mid-April',t:'Apricot trees flower across the Sham valley, Dha-Hanu and Turtuk for about two weeks.'},
  {k:'Brokpa',t:'The people of Dha-Hanu, with their own language, flower headdresses and harvest festivals.'},
  {k:'1971',t:'Turtuk was part of Pakistan until 1971; it opened to visitors only in 2010.'},
  {k:'5,359 m',t:'Khardung La, the pass between Leh and Nubra, one of the highest roads in the world.'}]},
 nepal:{q:'Inside a ring of 7,000 m peaks',f:[
  {k:'4,130 m',t:'Annapurna Base Camp sits in the Annapurna Sanctuary, a glacial basin ringed by peaks.'},
  {k:'8,091 m',t:'Annapurna I, the tenth-highest mountain on Earth, first climbed in 1950.'},
  {k:'3,210 m',t:'Poon Hill, the classic sunrise viewpoint over Dhaulagiri and the Annapurnas.'},
  {k:'1986',t:'The Annapurna Conservation Area, Nepal’s largest protected area, was set up.'}]},
 kyrgyzstan:{q:'Ninety per cent mountains',f:[
  {k:'~90%',t:'Of Kyrgyzstan lies in the Tian Shan and Pamir mountains.'},
  {k:'Issyk-Kul',t:'One of the largest mountain lakes in the world; its name means warm lake, and it never freezes.'},
  {k:'Shyrdak',t:'Felt carpets, made by hand by Kyrgyz women and listed by UNESCO as heritage in urgent need.'},
  {k:'Berkutchi',t:'Eagle hunters still train golden eagles to hunt foxes and hares.'}]},
 ladakh:{q:'The land of high passes',f:[
  {k:'5,359 m',t:'Khardung La, once billed as the highest motorable road in the world.'},
  {k:'Hanle',t:'India’s first dark-sky reserve (2022), home to one of the world’s highest observatories.'},
  {k:'134 km',t:'Pangong Tso’s length; about two-thirds of it lies in Tibet.'},
  {k:'~300 mm',t:'Rain in a year. Ladakh is a high-altitude cold desert.'}]},
 bali:{q:'The island of a thousand temples',f:[
  {k:'Subak',t:'Bali’s co-operative rice-water system, a UNESCO World Heritage cultural landscape since 2012.'},
  {k:'3,031 m',t:'Mount Agung, the island’s highest and holiest volcano, watching over Sidemen.'},
  {k:'1942',t:'The USAT Liberty sank off Tulamben, near Amed; it is now one of Asia’s best-known wreck dives.'},
  {k:'Kecak',t:'The chanting fire dance, created in the 1930s, performed at sunset at Uluwatu.'}]},
 zanskar:{q:'The valley that was cut off',f:[
  {k:'5,091 m',t:'Shinku La, the pass that brought Zanskar its first all-season road link.'},
  {k:'~2,500 years',t:'The caves at Phugtal are thought to have sheltered monks for over two millennia.'},
  {k:'Chadar',t:'In winter the frozen Zanskar river was the only way out, and is now a famous trek.'},
  {k:'Padum',t:'Zanskar’s small capital, at about 3,600 m.'}]},
 gurez:{q:'A valley at the end of the road',f:[
  {k:'2,400 m',t:'Gurez sits in the Kishanganga valley, ringed by peaks.'},
  {k:'Shina',t:'The people of Gurez speak Shina and are related to the Dards of Gilgit.'},
  {k:'Habba Khatoon',t:'The pyramid-shaped peak is named for a 16th-century Kashmiri poet-queen.'},
  {k:'Kishanganga',t:'The river that becomes the Neelum, flowing past Keran along the line of control.'}]},
 spiti:{q:'The middle land',f:[
  {k:'996 CE',t:'Tabo monastery was founded; its painted walls are among the oldest in the Himalaya.'},
  {k:'~4,500 m',t:'Komic is among the highest villages in Asia reachable by road.'},
  {k:'Fossils',t:'Langza’s hills are full of marine fossils from when this was the bed of the Tethys Sea.'},
  {k:'Chandratal',t:'The moon lake, at 4,300 m, below Kunzum La.'}]},
 ziro:{q:'Rice, fish and music in a green bowl',f:[
  {k:'Apatani',t:'The tribe’s wet-rice and fish farming is on UNESCO’s tentative World Heritage list.'},
  {k:'2012',t:'The first Ziro Festival of Music, now one of India’s favourite outdoor festivals.'},
  {k:'~1,500 m',t:'The height of the Ziro valley, cool all year.'},
  {k:'Talley',t:'A wildlife sanctuary of fir, bamboo and orchids above the valley.'}]},
 mongolia:{q:'The land of the eternal blue sky',f:[
  {k:'~2 /km²',t:'Mongolia is the least densely populated country in the world.'},
  {k:'1220',t:'Chinggis Khaan made Kharkhorin the capital of the Mongol Empire.'},
  {k:'Takhi',t:'Przewalski’s horses were extinct in the wild until reintroduced at Hustai in 1992.'},
  {k:'Ger',t:'A felt tent a family can put up in an hour; many Mongolians still live in one.'}]},
 kazakhstan:{q:'Where apples and tulips began',f:[
  {k:'Almaty',t:'The name means father of apples: the wild apple ancestor grows in these hills.'},
  {k:'154 km',t:'The length of the Charyn canyon, sometimes compared to the Grand Canyon.'},
  {k:'1911',t:'An earthquake flooded a forest to make Kaindy lake; the spruce trunks still stand in the water.'},
  {k:'2,511 m',t:'Big Almaty Lake, the turquoise reservoir above the city.'}]},
 taiwan:{q:'A mountain island on the sea',f:[
  {k:'3,952 m',t:'Yushan, the highest peak in north-east Asia, rises behind Alishan.'},
  {k:'Taroko',t:'A marble gorge carved by the Liwu river, Taiwan’s best-known national park.'},
  {k:'~270',t:'Peaks over 3,000 m on an island smaller than Kerala.'},
  {k:'1912',t:'The Alishan forest railway opened to bring cedar down the mountain.'}]},
 hongkong:{q:'Mostly green, mostly hills',f:[
  {k:'~40%',t:'Of Hong Kong is country park: hiking trails, beaches and ridges.'},
  {k:'34 m',t:'The Tian Tan Buddha on Lantau, one of the world’s largest seated bronze Buddhas.'},
  {k:'2005',t:'Macau’s historic centre became a UNESCO World Heritage Site.'},
  {k:'Egg tart',t:'Macau’s pastel de nata came from Portugal and took on a life of its own.'}]},
 odisha:{q:'Dance at the Sun Temple',f:[
  {k:'13th c.',t:'The Konark Sun Temple, carved as a giant chariot of the sun god; a UNESCO site since 1984.'},
  {k:'1,100 km²',t:'Chilika, Asia’s largest brackish-water lagoon.'},
  {k:'1986',t:'The first Konark Dance Festival, held every December in an open-air theatre by the temple.'},
  {k:'Pattachitra',t:'Cloth scroll painting; nearly every home in Raghurajpur is a studio.'}]},
 nagaland:{q:'The festival of festivals',f:[
  {k:'2000',t:'The first Hornbill Festival, now held every year from 1 to 10 December.'},
  {k:'16+',t:'Naga tribes gather at Kisama Heritage Village, each with its own morung.'},
  {k:'Khonoma',t:'India’s first green village: it banned hunting in 1998.'},
  {k:'1944',t:'The Battle of Kohima, one of the turning points of the war in Asia.'}]},
 mizoram:{q:'Christmas, the Mizo way',f:[
  {k:'~87%',t:'Of Mizoram is Christian, and Christmas is the year’s biggest celebration.'},
  {k:'Puan',t:'The handwoven Mizo wraparound, woven on back-strap looms.'},
  {k:'Vantawng',t:'Mizoram’s highest waterfall, a two-tier drop near Thenzawl.'},
  {k:'91%+',t:'Mizoram has one of the highest literacy rates in India.'}]},
 andaman:{q:'Islands in clear water',f:[
  {k:'570+',t:'Islands in the Andaman and Nicobar chain; only a few dozen are inhabited.'},
  {k:'Radhanagar',t:'Often named among the best beaches in Asia.'},
  {k:'1906',t:'The Cellular Jail was finished; it is now a national memorial.'},
  {k:'Coral',t:'Some of India’s best reefs, a short boat ride from the jetty.'}]},
 kutch:{q:'A desert of salt',f:[
  {k:'7,500 km²',t:'The Great Rann of Kutch, one of the largest salt deserts in the world.'},
  {k:'Full moon',t:'The salt glows silver-blue on full-moon nights in winter.'},
  {k:'1026 CE',t:'The Modhera Sun Temple was built; Rani ki Vav, a UNESCO stepwell, is nearby.'},
  {k:'Ajrakh',t:'Block printing with natural dyes, a craft carried on in Ajrakhpur.'}]},
 russia:{q:'Winter, as it should be',f:[
  {k:'3 million+',t:'Objects in the Hermitage collection, one of the largest museums in the world.'},
  {k:'1935',t:'The Moscow metro opened, with stations built as palaces for the people.'},
  {k:'Sapsan',t:'The high-speed train covers Moscow to St Petersburg in about four hours.'},
  {k:'Ruskeala',t:'An old marble quarry flooded into a canyon of turquoise water.'}]},
 srilanka:{q:'A whole country in a week',f:[
  {k:'5th c.',t:'King Kashyapa built his palace on top of the Sigiriya rock; a UNESCO site.'},
  {k:'Nine Arch',t:'A colonial-era railway bridge near Ella, built without steel.'},
  {k:'Yala',t:'One of the best places in the world to see a leopard.'},
  {k:'1588',t:'The Portuguese first fortified Galle; the Dutch rebuilt it in the 17th century.'}]},
 meghalaya:{q:'The abode of clouds',f:[
  {k:'~11,000 mm',t:'Rain a year in Sohra and Mawsynram, among the wettest places on Earth.'},
  {k:'Living bridges',t:'Khasi people train the roots of rubber fig trees across streams; some are centuries old.'},
  {k:'3,500',t:'Steps down to Nongriat and the double-decker root bridge.'},
  {k:'Nartiang',t:'A field of standing stones raised by the Jaintia kings.'}]},
 bhutan:{q:'Gross National Happiness',f:[
  {k:'1692',t:'The year Tiger’s Nest monastery was built on a cliff 900 m above the Paro valley.'},
  {k:'Carbon negative',t:'Bhutan absorbs more carbon than it emits; forests cover about 70% of the land.'},
  {k:'1637',t:'Punakha Dzong was built where two rivers meet; it was once the capital.'},
  {k:'Archery',t:'Bhutan’s national sport. Teams shoot at targets 145 m away.'}]},
};
