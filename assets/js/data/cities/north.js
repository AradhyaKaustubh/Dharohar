// Cities and towns of the north: Jammu and Kashmir, Ladakh, Himachal Pradesh,
// Punjab, Chandigarh, Haryana and Uttarakhand. Same shape as DH.destinations.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free or not known.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([
  // Jammu and Kashmir
  {
    id: "jammu",
    name: "Jammu",
    native: "जम्मू",
    state: "jammu-kashmir",
    lat: 32.7266, lng: 74.8570,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Jammu is the old Dogra capital on the Tawi, a city of temples where the plains meet the first ridges of the Shivaliks. Most people only pass through on the way to Katra or Srinagar, which leaves its palaces and bazaars to the locals.",
    arrive: "Jammu Airport at Satwari is about 6 km from the centre, and Jammu Tawi railway station has direct trains from Delhi and most big cities.",
    getAround: "Autos and app cabs cover the city, and the old town around Raghunath Bazaar is easiest on foot.",
    attractions: [
      { name: "Raghunath Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built by the Dogra rulers in the 19th century; phones and bags go in the lockers outside." },
      { name: "Bahu Fort and Bawe Wali Mata Temple", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The Kali temple inside the fort walls is busiest on Tuesdays and Sundays." },
      { name: "Bagh-e-Bahu", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Terraced gardens below the fort looking over the Tawi, with a fish-shaped aquarium at the entrance." },
      { name: "Mubarak Mandi Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The old Dogra royal complex, partly restored; the Dogra Art Museum inside has fine Basohli paintings." },
      { name: "Amar Mahal Palace Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A French-style palace on a bluff over the Tawi, with Pahari miniatures and a gold throne." },
      { name: "Peer Kho Cave Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A natural Shiva lingam in a cave on the bank of the Tawi." },
      { name: "Ranbireshwar Temple", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built by Maharaja Ranbir Singh in 1883, with a row of crystal lingams in the inner hall." },
      { name: "Raghunath Bazaar", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Dry fruit, Bhaderwah rajma and kalari cheese; the food stalls are busiest after dark." }
    ],
    food: [
      { name: "Kalari kulcha", where: "Street stalls around Raghunath Bazaar", note: "Kalari is a local cheese fried in its own fat until crisp, then folded into a kulcha." },
      { name: "Rajma chawal", where: "Dhabas around Raghunath Bazaar and Gandhi Nagar", note: "Jammu swears by the small red rajma from Bhaderwah, slow-cooked and eaten with plain rice." },
      { name: "Kachalu chaat", where: "Chaat stalls in Gandhi Nagar", note: "A sour, spicy chaat of boiled kachalu, a local tuber, with tamarind and chilli." }
    ],
    experiences: [
      { name: "Old city walk from Raghunath Temple to Mubarak Mandi", slot: "morning", hrs: 2, tags: ["heritage", "markets"], note: "Start at the temple, cut through Raghunath Bazaar and finish at the palace gate before the heat builds." },
      { name: "Ropeway across the Tawi", slot: "afternoon", hrs: 1, tags: ["nature"], note: "The Jammu ropeway runs from Peer Kho over the river towards Mahamaya, with a wide view of the city." }
    ],
    dayTrips: [
      { name: "Mansar and Surinsar lakes", hrs: 7, tags: ["nature", "spiritual"], note: "Two forest lakes east of the city; Mansar, about 60 km out, has a Sheshnag shrine and a path all the way round." },
      { name: "Gharana Wetland", hrs: 4, tags: ["wildlife", "nature"], note: "Near the border at RS Pura, about 35 km out; bar-headed geese come in from Central Asia in winter." },
      { name: "Akhnoor Fort", hrs: 4, tags: ["heritage"], note: "A riverside fort on the Chenab about 30 km west, built in the early 19th century." }
    ],
    wiki: "Bahu Fort"
  },
  {
    id: "gulmarg",
    name: "Gulmarg",
    native: "گلمرگ",
    state: "jammu-kashmir",
    lat: 34.0490, lng: 74.3921,
    idealDays: 2,
    bestTime: "December to March for snow, May to September for meadows",
    blurb: "Gulmarg is a wide, bowl-shaped meadow at about 2,650 metres, ringed by pine forest and the Pir Panjal peaks. In winter it is India's best-known ski slope, and in summer the same slopes turn green and fill with ponies and day-trippers from Srinagar.",
    arrive: "Srinagar Airport is about 55 km away, and Baramulla is the nearest railway station on the Kashmir valley line, though most people come up by road through Tangmarg.",
    getAround: "The village is small enough to walk; ponies and sledge-pullers wait at every turn, so fix the price and the route before you start.",
    attractions: [
      { name: "Gulmarg Gondola, Phase 1 to Kongdori", hrs: 2, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Tickets are sold online and sell out in season; go early, as both the queues and the clouds build by noon." },
      { name: "Gulmarg Gondola, Phase 2 to Apharwat", hrs: 2, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "The upper leg climbs to nearly 4,000 metres and stops in high wind, so keep Phase 1 as your fallback." },
      { name: "St Mary's Church", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A small stone church from 1902, built for the British who spent their summers here." },
      { name: "Maharani Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Shiva temple on a knoll in the middle of the meadow, built by the Dogra queen; the song 'Jai Jai Shiv Shankar' was filmed here." },
      { name: "Gulmarg Golf Course", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "One of the highest golf courses in the world; you can walk its edges even if you don't play." },
      { name: "Khilanmarg", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A smaller meadow about 6 km uphill by pony or on foot, with views of Nanga Parbat on a clear day." },
      { name: "Alpather Lake", hrs: 4, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A glacial lake below Apharwat peak, frozen until about June, reached by pony or a hard walk from the Phase 2 station." },
      { name: "Baba Reshi Shrine", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The forest shrine of the 15th-century Sufi saint Baba Payam-ud-Din Reshi, near Tangmarg." },
      { name: "Drung Waterfall", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Near Tangmarg on the way up; in January it freezes into columns of ice." }
    ],
    food: [
      { name: "Kahwa", where: "Tea stalls along the main market road", note: "Green tea with saffron, cardamom and almonds, poured from a brass samovar." },
      { name: "Kashmiri breads with butter", where: "Bakeries in Tangmarg town", note: "Pick up girda and kulcha on the drive up; the bakeries open before dawn." },
      { name: "Rogan josh and rice", where: "Restaurants around the Gulmarg market", note: "A red, slow-cooked mutton curry coloured with Kashmiri chilli; welcome after a day in the snow." }
    ],
    experiences: [
      { name: "Ski or snowboard lesson", slot: "morning", hrs: 3, tags: ["adventure"], note: "The Indian Institute of Skiing and Mountaineering runs courses, and private instructors work from the base near the Gondola." },
      { name: "Sledge ride down the snow", slot: "afternoon", hrs: 1, tags: ["adventure"], note: "Sledge-pullers take you down the gentler slopes; agree the price for the full ride first." }
    ],
    dayTrips: [],
    wiki: "Gulmarg Gondola"
  },
  {
    id: "pahalgam",
    name: "Pahalgam",
    native: "پہلگام",
    state: "jammu-kashmir",
    lat: 34.0322, lng: 75.3226,
    idealDays: 3,
    bestTime: "April to October",
    blurb: "Pahalgam sits where two mountain streams meet to form the Lidder, in a valley of pine forest, meadows and shepherds' huts. It is a base for walks and drives up the side valleys, and the base camp town for the Amarnath Yatra in July and August.",
    arrive: "Srinagar Airport is about 95 km away, and Anantnag is the nearest railway station on the Kashmir valley line.",
    getAround: "Outside cars are usually not allowed up to Aru, Betaab and Chandanwari, so hire a local union taxi from the stand, where the rates are posted.",
    attractions: [
      { name: "Betaab Valley", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Named after the 1983 film shot here; a stream and meadow about 15 km up the Chandanwari road." },
      { name: "Chandanwari", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The road ends here at the start of the Amarnath trail; a snow bridge over the stream often lasts into summer." },
      { name: "Aru Valley", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A village and meadow 12 km up the Lidder, where the walks to Lidderwat and the Kolahoi glacier begin." },
      { name: "Mamleshwar Temple", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A small stone Shiva temple about a kilometre from the market, with a spring-fed tank in front; one of the oldest in the valley." },
      { name: "Lidder riverside walk", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Walk the bank downstream from the main market; the river is fast and icy, so stay out of it." },
      { name: "Pahalgam Golf Course", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A wide, open course under the pines on the Aru road, pleasant for a walk even if you don't play." },
      { name: "Pahalgam main market", hrs: 1, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Shawls, walnut-wood boxes and dried fruit, with dhabas serving rajma rice and tea until late." }
    ],
    food: [
      { name: "Grilled trout", where: "Restaurants along the main market", note: "Trout from the Lidder and the farms nearby, simply grilled or fried with spices." },
      { name: "Noon chai with Kashmiri bread", where: "Bakeries and tea stalls in the main market", note: "Pink salted tea with a girda or a sweet kulcha; the local breakfast." }
    ],
    experiences: [
      { name: "Trout fishing on the Lidder", slot: "morning", hrs: 3, tags: ["nature"], note: "Fishing needs a licence from the state Fisheries Department; ask your hotel to arrange it." },
      { name: "Rafting on the Lidder", slot: "afternoon", hrs: 2, tags: ["adventure", "nature"], note: "Gentle runs start near Yanner, a few kilometres down the valley; the river is fullest from April to June." }
    ],
    dayTrips: [
      { name: "Martand Sun Temple and Achabal", hrs: 6, tags: ["heritage"], note: "The 8th-century sun temple ruins at Mattan sit on a plateau over the valley; Achabal's Mughal garden is a short drive on." },
      { name: "Lidderwat", hrs: 9, tags: ["nature", "adventure"], note: "A long day hike from Aru to a meadow camp on the way to Kolahoi; start at first light." }
    ],
    wiki: "Betaab Valley"
  },
  {
    id: "sonamarg",
    name: "Sonamarg",
    native: "سونمرگ",
    state: "jammu-kashmir",
    lat: 34.3015, lng: 75.2925,
    idealDays: 2,
    bestTime: "May to September",
    blurb: "Sonamarg, the meadow of gold, is a long strip of grassland along the Sindh river, with glaciers and pine slopes right above the road. It is the last real stop in the Kashmir valley before the road climbs over the Zojila into Ladakh.",
    arrive: "Srinagar Airport is about 85 km away, and Srinagar railway station is the nearest railhead.",
    getAround: "Taxis from the Sonamarg stand do the run to Zojila and Baltal, and ponies take you up to Thajiwas; agree the rate before you set off.",
    attractions: [
      { name: "Thajiwas Glacier", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "About 3 km from the taxi stand by pony or on foot; snow lingers near the glacier well into June." },
      { name: "Sindh riverbank", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Sit on the boulders at the edge of the meadow; the water is glacier-cold even in July." },
      { name: "Zojila Pass and Zero Point", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The road to Drass climbs to about 3,500 metres on a narrow ledge; taxis stop at the snowfield beyond the pass for snow play." },
      { name: "Baltal", hrs: 2, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A flat meadow about 15 km on, used as base camp for the shorter Amarnath route; quiet outside the yatra weeks." },
      { name: "Nilagrad", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A stream near Baltal whose water runs a rusty red; locals bathe in it for its supposed healing power." },
      { name: "Shitkadi trailhead", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The start of the Kashmir Great Lakes trail; walk the first hour up through maple and pine for a taste of it." }
    ],
    food: [
      { name: "Rajma chawal and Kashmiri tea", where: "Dhabas along the main road in Sonamarg", note: "Simple and filling; eat before you head up to Zojila." },
      { name: "Kahwa", where: "Tea stalls along the main road", note: "Saffron and almond green tea, good after a cold morning at the glacier." }
    ],
    experiences: [
      { name: "Rafting on the Sindh", slot: "afternoon", hrs: 2, tags: ["adventure", "nature"], note: "Operators near the meadow run short stretches in summer; the river is fastest in June." }
    ],
    dayTrips: [
      { name: "Naranag temples", hrs: 5, tags: ["heritage", "spiritual"], note: "Ruined 8th-century stone temples to Shiva near Kangan, at the start of the Gangabal trek." }
    ],
    wiki: "Zoji La"
  },
  {
    id: "katra",
    name: "Katra",
    native: "कटरा",
    state: "jammu-kashmir",
    lat: 32.9916, lng: 74.9319,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Katra is the base town for the Vaishno Devi shrine, and almost everything in it, from the hotels to the shops, runs around the yatra. The path to the holy cave starts at the edge of town and stays busy day and night.",
    arrive: "Jammu Airport is about 50 km away, and Shri Mata Vaishno Devi Katra station has direct trains from Delhi and trains on to Srinagar.",
    getAround: "Get your yatra registration card at the counters in town or at the station before you start, then take an auto to Banganga where the walk begins.",
    attractions: [
      { name: "Banganga", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The first stop on the path, where pilgrims dip their feet in the stream; your yatra card is checked here." },
      { name: "Charan Paduka", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A small temple about 1.5 km up, built around a rock said to carry the goddess's footprints." },
      { name: "Ardhkuwari", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The halfway point; the narrow Garbh Joon cave here works on a token system, and the wait can run to hours." },
      { name: "Vaishno Devi Bhawan", hrs: 4, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The cave shrine is about 12 km above Banganga, and most people take five to seven hours to walk up, so plan the whole day; ponies, palkis and a helicopter to Sanjichhat cut the effort." },
      { name: "Bhairon Nath Temple", hrs: 1.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Pilgrims believe the yatra is complete only after this temple; a ropeway from the Bhawan saves the steep climb." },
      { name: "Katra main bazaar", hrs: 1, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "Dry fruit, Bhaderwah rajma, chunris and shawls; most shops stay open late for pilgrims coming down." },
      { name: "Baba Dhansar", hrs: 2, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Shiva shrine by a spring-fed stream and waterfall, about 15 km from Katra on the Reasi side." }
    ],
    food: [
      { name: "Rajma chawal", where: "Dhabas around Katra main bazaar", note: "Most food here is vegetarian; eat a proper meal before the walk, not halfway up." },
      { name: "Kalari kulcha", where: "Stalls in Katra bazaar", note: "Crisp fried local cheese in a soft kulcha, the Jammu region's favourite snack." },
      { name: "Thali and tea", where: "Shrine Board bhojanalayas along the yatra path", note: "Cheap, clean vegetarian meals at fixed prices at the board's eateries on the way up." }
    ],
    experiences: [
      { name: "Night walk up the yatra path", slot: "evening", hrs: 4, tags: ["spiritual"], note: "Many families start after dinner to reach the Bhawan by dawn; the path is lit and busy all night." }
    ],
    dayTrips: [
      { name: "Shiv Khori", hrs: 8, tags: ["spiritual", "nature"], note: "A long cave shrine to Shiva about 80 km from Katra, reached by a walk of about 3 km from Ransoo." },
      { name: "Reasi and the Chenab Bridge", hrs: 5, tags: ["heritage", "nature"], note: "Reasi has the hilltop Bhimgarh Fort and the Dera Baba Banda shrine on the Chenab, and the world's highest railway arch bridge is a short drive beyond." }
    ],
    wiki: "Vaishno Devi Temple"
  },
  {
    id: "patnitop",
    name: "Patnitop",
    native: "पटनीटॉप",
    state: "jammu-kashmir",
    lat: 33.0908, lng: 75.3264,
    idealDays: 2,
    bestTime: "April to June for walks, December to February for snow",
    blurb: "Patnitop is a forested saddle at about 2,000 metres on the old Jammu to Srinagar highway, with deodar woods, meadows and wide views over the Chenab valley. Since the Chenani-Nashri tunnel took the through traffic away, it has become a quieter place for walks and snow.",
    arrive: "Jammu Airport is about 110 km away, and Udhampur is the nearest railway station, about 50 km down the road.",
    getAround: "Hire a taxi in Udhampur or Kud for Sanasar and Nathatop, since buses are few once you leave the highway.",
    attractions: [
      { name: "Naag Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A small, old wooden temple to the serpent deity, a short walk from the main road." },
      { name: "Sanasar", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A cup-shaped meadow about 17 km away with a small lake, and paragliding when the wind allows." },
      { name: "Nathatop", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A grassy ridge about 10 km up, with snow slopes in winter and views of the Pir Panjal." },
      { name: "Madhatop", hrs: 1.5, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A slope a few kilometres from Patnitop used for skiing and snow play in winter." },
      { name: "Shiv Garh", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The highest point around Patnitop, about 11 km away; go on a clear morning for the view." },
      { name: "Kud", hrs: 1, slot: "afternoon", tags: ["food", "markets"], cost: 0, closed: null, note: "The small highway town below Patnitop, known all over Jammu for its patisa." }
    ],
    food: [
      { name: "Patisa", where: "Sweet shops in Kud, on the old highway", note: "Flaky, ghee-rich patisa packed in boxes for the drive home." },
      { name: "Rajma chawal", where: "Dhabas around the Patnitop market", note: "Hot and cheap; the right lunch on a cold, misty day." }
    ],
    experiences: [
      { name: "Paragliding at Sanasar", slot: "morning", hrs: 1, tags: ["adventure"], note: "Tandem flights run over the meadow in season; check that the operator is registered with the tourism department." }
    ],
    dayTrips: [
      { name: "Sudhmahadev and Mantalai", hrs: 6, tags: ["spiritual", "heritage", "nature"], note: "Sudhmahadev has an old Shiva temple with a broken trident on display, and Mantalai, a little further, is where Shiva and Parvati are said to have married." }
    ],
    wiki: "Patnitop"
  },
  {
    id: "gurez",
    name: "Gurez",
    native: "گریز",
    state: "jammu-kashmir",
    lat: 34.6342, lng: 74.8161,
    idealDays: 2,
    bestTime: "June to September",
    blurb: "Gurez is a high valley on the Kishanganga river, cut off for much of the winter, where the Shina-speaking Dard people still build their houses from logs. The pyramid-shaped Habba Khatoon peak, named after the Kashmiri poet-queen, stands over the main village of Dawar.",
    arrive: "Srinagar Airport is about 125 km away, and Srinagar is the nearest railway station; the road crosses the Razdan Pass from Bandipora.",
    getAround: "Shared sumos run from Bandipora to Dawar, but a hired car is easier for the side trips; carry cash, as ATMs and mobile signal are patchy.",
    attractions: [
      { name: "Razdan Pass", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "At about 3,300 metres on the road in from Bandipora; the snow here closes the valley in winter." },
      { name: "Tragbal", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A pine ridge on the Bandipora road where you look down on the Wular Lake on a clear day." },
      { name: "Dawar village", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The valley's main village, with log-and-timber houses, a small bazaar and the river just below." },
      { name: "Habba Khatoon peak", hrs: 1, slot: "any", tags: ["nature"], cost: 0, closed: null, note: "Best seen from the riverbank in Dawar, where the peak rises straight out of the valley floor." },
      { name: "Habba Khatoon spring", hrs: 1, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A spring at the foot of the peak where the poet is said to have rested; a short walk from Dawar." },
      { name: "Kishanganga riverbank", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Clear and fast; the river crosses the Line of Control a little downstream, where it is called the Neelum." }
    ],
    food: [
      { name: "River trout", where: "Homestays and small eateries in Dawar", note: "Ask your host; trout from the Kishanganga is the local treat." },
      { name: "Noon chai with local bread", where: "Homestays in Dawar and the villages around it", note: "Salted pink tea, usually with a thick bread baked that morning." }
    ],
    experiences: [
      { name: "Evening with a Shina homestay family", slot: "evening", hrs: 2, tags: ["food", "heritage"], note: "Several families around Dawar take guests; ask about the folk songs, which are sung in Shina." }
    ],
    dayTrips: [
      { name: "Tulail Valley", hrs: 7, tags: ["nature", "heritage"], note: "The upper valley east of Dawar, about 40 km of rough road past log villages; few visitors get this far." }
    ],
    wiki: "Gurez"
  },

  // Ladakh
  {
    id: "kargil",
    name: "Kargil",
    native: "کرگل",
    state: "ladakh",
    lat: 34.5593, lng: 76.1256,
    idealDays: 2,
    bestTime: "May to October",
    blurb: "Kargil is a river town on the Suru, halfway between Srinagar and Leh, and most travellers only stop here for the night. Stay a day longer and you get an old caravan town, the war memorial at Drass and the road south into the Suru valley.",
    arrive: "Kargil has no regular flights, so most people fly into Leh, about 220 km away, or Srinagar, about 200 km; the nearest railway station is Srinagar.",
    getAround: "Shared taxis leave the main bus stand for Drass, Mulbekh and the Suru valley; hire a whole car if you want to stop along the way.",
    attractions: [
      { name: "Munshi Aziz Bhat Museum", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A family collection from the old Central Asian caravan trade, from saddles to silk, kept in their old serai near the bazaar." },
      { name: "Kargil main bazaar", hrs: 1, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Dried apricots, apricot oil and local woollens; the lanes behind the main road are the oldest." },
      { name: "Hundurman Broq", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "An old village of stone and mud houses built into a cliff near the Line of Control, with a small museum of things left after the wars." },
      { name: "Kargil War Memorial, Drass", hrs: 4, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "About 60 km west, facing Tololing and Tiger Hill; the soldiers who show you round tell the 1999 story better than any plaque." },
      { name: "Mulbekh Maitreya", hrs: 3, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A 9-metre Maitreya Buddha carved into a rock face beside the road, about 40 km towards Leh." },
      { name: "Shergol cave monastery", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A small white monastery stuck to the cliff above Shergol village, a few kilometres before Mulbekh." }
    ],
    food: [
      { name: "Dried apricots", where: "Shops in Kargil main bazaar", note: "Kargil's apricots dry on rooftops in August; buy the sweet-kernel kind." },
      { name: "Thukpa and momos", where: "Eateries along the main bazaar", note: "Warm, cheap and quick after a long day on the road." },
      { name: "Butter tea and khambir", where: "Homestays in the Suru valley", note: "Salty tea churned with butter and thick local bread, the usual breakfast in the villages." }
    ],
    experiences: [
      { name: "Apricot season in the villages", slot: "afternoon", hrs: 2, tags: ["food", "nature"], note: "In late July and August, rooftops around Kargil turn orange with apricots drying in the sun; walk the village lanes near town." }
    ],
    dayTrips: [
      { name: "Suru Valley to Panikhar and Parkachik", hrs: 9, tags: ["nature"], note: "The road south passes Sankoo and Panikhar to close views of the Nun and Kun peaks and the Parkachik glacier." },
      { name: "Lamayuru", hrs: 8, tags: ["heritage", "spiritual"], note: "One of the oldest monasteries in Ladakh, above the eroded moonland hills, about 110 km towards Leh." }
    ],
    wiki: "Mulbekh Monastery"
  },
  {
    id: "nubra-valley",
    name: "Nubra Valley",
    native: "नुब्रा घाटी",
    state: "ladakh",
    lat: 34.5512, lng: 77.5507,
    idealDays: 2,
    bestTime: "May to September",
    blurb: "Nubra is the valley where the Shyok and Nubra rivers meet, a wide desert of sand, sea buckthorn and villages, reached over the Khardung La from Leh. Diskit and Hunder are the main stops, with two-humped Bactrian camels grazing in the dunes between them.",
    arrive: "Fly into Kushok Bakula Rimpochee Airport at Leh and drive about 120 km over the Khardung La; there is no railway in Ladakh.",
    getAround: "Hire a taxi from the Leh union for the whole loop, since public buses are few and slow.",
    attractions: [
      { name: "Khardung La", hrs: 1, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The pass at about 5,300 metres on the way from Leh; stop for photos and tea, but don't linger at that height." },
      { name: "Diskit Monastery", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The oldest and largest monastery in Nubra, built on a ridge above the village in the 14th century." },
      { name: "Maitreya Buddha, Diskit", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A 32-metre statue below the monastery, looking down the Shyok valley." },
      { name: "Hunder sand dunes", hrs: 2, slot: "evening", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Camel rides on the Bactrian camels run in the late afternoon, when the sand cools and the light turns gold." },
      { name: "Samstanling Monastery, Sumur", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A large, quiet monastery above Sumur on the Nubra river side, founded in the 1840s." },
      { name: "Panamik hot springs", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Sulphur springs near the far end of the Nubra river road; you can soak your feet in the warm channels." },
      { name: "Yarab Tso", hrs: 1.5, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A small, still lake held sacred by villagers, a short climb above Sumur; keep quiet and don't touch the water." }
    ],
    food: [
      { name: "Sea buckthorn juice", where: "Stalls in Diskit and Hunder", note: "Tart orange juice from the thorny shrub that grows wild along the rivers." },
      { name: "Thukpa and skyu", where: "Homestays in Hunder and Sumur", note: "Noodle soup and thumb-pressed pasta stew; ask your host a few hours ahead." }
    ],
    experiences: [
      { name: "Night sky over Hunder", slot: "evening", hrs: 1.5, tags: ["nature"], note: "Step out of your camp after dinner; the sky above the dunes is dark and clear on most summer nights." }
    ],
    dayTrips: [
      { name: "Turtuk", hrs: 8, tags: ["heritage", "nature"], note: "A Balti village about 80 km down the Shyok, with apricot orchards, stone houses and a small museum run by the old Yabgo royal family." }
    ],
    wiki: "Diskit Monastery"
  },
  {
    id: "pangong-tso",
    name: "Pangong Tso",
    native: "पैंगोंग त्सो",
    state: "ladakh",
    lat: 33.9077, lng: 78.4573,
    idealDays: 2,
    bestTime: "June to September",
    blurb: "Pangong Tso is a long, narrow lake at about 4,250 metres that runs from Ladakh into Tibet, its water shifting from turquoise to deep blue as the light changes. The villages on its western shore are tiny, and nights get cold even in July.",
    arrive: "Fly into Kushok Bakula Rimpochee Airport at Leh and drive about 160 km over the Chang La; there is no railway in Ladakh.",
    getAround: "Come with a taxi from Leh for the whole trip, since there is no public transport along the shore.",
    attractions: [
      { name: "Chang La", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The high pass on the drive from Leh; the Army tea stall at the top is a welcome stop." },
      { name: "Tangtse", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The last big village before the lake, with a small monastery and old rock carvings near the road." },
      { name: "Lukung", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The first place the road meets the lake; most day-trippers stop here and turn back." },
      { name: "Spangmik", hrs: 2, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The main village for camps and homestays; walk the shore at sunset as the colours change." },
      { name: "Man and Merak", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Quieter villages further down the shore, with homestays and far fewer cars." },
      { name: "Rezang La War Memorial, Chushul", hrs: 4, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Beyond Merak at Chushul, honouring the soldiers who fought the 1962 battle of Rezang La." }
    ],
    food: [
      { name: "Maggi and butter tea", where: "Shacks at Lukung and Spangmik", note: "The lakeside staple; it tastes better at 4,000 metres." },
      { name: "Thukpa and a Ladakhi dinner", where: "Homestays in Spangmik, Man and Merak", note: "Home-cooked and hot, usually with rice, dal and greens from the family's garden." }
    ],
    experiences: [
      { name: "Sunrise on the shore", slot: "morning", hrs: 1, tags: ["nature"], note: "Wake before six and walk to the water; the lake and the hills are quiet and the colours are softest." },
      { name: "Stargazing by the lake", slot: "evening", hrs: 1.5, tags: ["nature"], note: "There are no town lights for miles; wear every warm layer you brought." }
    ],
    dayTrips: [],
    wiki: "Pangong Tso"
  },
  {
    id: "hanle",
    name: "Hanle",
    native: "हानले",
    state: "ladakh",
    lat: 32.7715, lng: 78.9832,
    idealDays: 2,
    bestTime: "May to October; moonless nights are best for the sky",
    blurb: "Hanle is a scatter of hamlets on the high Changthang plateau near the Tibet border, with a 17th-century monastery and one of the world's highest observatories. The area is a protected dark sky reserve, and on a clear new-moon night the sky is about as dark as it gets in India.",
    arrive: "Fly into Kushok Bakula Rimpochee Airport at Leh and drive about 250 km south-east along the Indus; there is no railway in Ladakh.",
    getAround: "Come in a taxi from Leh for the whole trip; within Hanle, the hamlets are a short drive apart.",
    attractions: [
      { name: "Indian Astronomical Observatory", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The Himalayan Chandra Telescope stands on Mt Saraswati at about 4,500 metres; ask at the gate about visiting." },
      { name: "Hanle Monastery", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built on a ridge in the 17th century under King Sengge Namgyal, and run by the Drukpa order." },
      { name: "Hanle wetlands", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The marshes along the Hanle river draw black-necked cranes and other birds in summer; keep your distance." },
      { name: "Punguk and Bhok hamlets", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Homestays run by families, some trained as astronomy ambassadors who show guests the sky through telescopes." },
      { name: "Changthang grasslands", hrs: 2, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "On the drive in, look for kiang, the Tibetan wild ass, and Changpa herders with their pashmina goats." },
      { name: "Chumathang hot springs", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Hot water bubbles up on the bank of the Indus on the way from Leh; a good place to stretch your legs." }
    ],
    food: [
      { name: "Butter tea and tsampa", where: "Homestays in Punguk and Bhok", note: "Roasted barley flour mixed into salty butter tea, the Changpa breakfast." },
      { name: "Thukpa", where: "Homestays and the few dhabas in Hanle", note: "Noodle soup with vegetables or mutton; evenings are freezing, so eat early and hot." }
    ],
    experiences: [
      { name: "Stargazing with a local astronomy guide", slot: "evening", hrs: 2, tags: ["nature"], note: "Book through your homestay; new-moon weeks are best, and it drops well below freezing at night even in summer." }
    ],
    dayTrips: [
      { name: "Umling La", hrs: 9, tags: ["adventure", "nature"], note: "One of the highest roads anyone can drive, at about 5,800 metres; check that it is open to visitors before you set out." }
    ],
    wiki: "Hanle Monastery"
  },
  {
    id: "zanskar",
    name: "Zanskar",
    native: "ज़ांस्कर",
    state: "ladakh",
    lat: 33.4639, lng: 76.8786,
    idealDays: 3,
    bestTime: "June to September",
    blurb: "Zanskar is a remote valley on the far side of the Pensi La, where Padum is the only town and monasteries sit on cliffs above barley fields. Snow cuts it off for half the year, and even in summer it takes a long day's drive from Kargil to get in.",
    arrive: "Kushok Bakula Rimpochee Airport at Leh is the nearest, and most people drive in from Kargil, about 230 km over the Pensi La; there is no railway in Ladakh.",
    getAround: "Hire a taxi in Padum for the monasteries, since buses run only a few times a week; carry cash, as ATMs are few.",
    attractions: [
      { name: "Karsha Monastery", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The largest monastery in Zanskar, white buildings stacked up a cliff across the river from Padum." },
      { name: "Sani Monastery", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built on flat ground unlike most, with an old stupa that locals link to the Kushan king Kanishka." },
      { name: "Stongde Monastery", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "On a high ridge about 18 km from Padum, with long views over the valley." },
      { name: "Zangla Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The ruined palace of the Zangla kings, where the Hungarian scholar Csoma de Koros stayed to study Tibetan." },
      { name: "Pensi La and Drang Drung Glacier", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The pass into Zanskar looks down on a long, curving glacier, one of the largest in Ladakh outside the Karakoram." },
      { name: "Padum old town", hrs: 1, slot: "afternoon", tags: ["markets", "heritage"], cost: 0, closed: null, note: "A small bazaar, a mosque and a stupa; Padum has both Buddhist and Muslim families." },
      { name: "Bardan Monastery", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Built on a rock above the Lungnak river about 12 km south of Padum." }
    ],
    food: [
      { name: "Skyu and thukpa", where: "Homestays in Padum and Karsha", note: "Simple home food; tell your host in the morning if you'll be in for dinner." },
      { name: "Butter tea and khambir", where: "Village homestays across the valley", note: "Salty tea and thick bread, offered in every house you step into." }
    ],
    experiences: [
      { name: "Morning prayers at Karsha", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Ask the monks the evening before; visitors can sit quietly at the back." }
    ],
    dayTrips: [
      { name: "Phugtal Monastery", hrs: 10, tags: ["spiritual", "adventure"], note: "Built into a cave mouth on a cliff, reached by road and then a few hours on foot; many people stay the night." }
    ],
    wiki: "Karsha Monastery"
  },

  // Himachal Pradesh
  {
    id: "shimla",
    name: "Shimla",
    native: "शिमला",
    state: "himachal-pradesh",
    lat: 31.1048, lng: 77.1734,
    idealDays: 2,
    bestTime: "March to June and October to December",
    blurb: "Shimla was the summer capital of British India, and its ridge-top centre is still a walking town of Tudor-style buildings, churches and long staircases. Below the Mall, the old bazaars tumble down the hill in layers.",
    arrive: "Shimla Airport at Jubbarhatti is about 22 km away but has few flights, so most people fly into Chandigarh, about 115 km away; the Kalka-Shimla toy train ends at Shimla station.",
    getAround: "The Mall and the Ridge are closed to most traffic, so walk, use the public lift up from Cart Road and take taxis only for the outer sights.",
    attractions: [
      { name: "The Ridge", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "The open square at the top of town, where everyone gathers at sunset around the statues and the library." },
      { name: "Christ Church", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Finished in 1857, the second-oldest church in north India, with stained glass and a clock over the Ridge." },
      { name: "Mall Road", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Walk from Scandal Point towards the Gaiety Theatre, with a stop for coffee on the way." },
      { name: "Jakhoo Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Hanuman temple on Shimla's highest hill, with a 33-metre statue; hold on to your glasses, the monkeys snatch them." },
      { name: "Viceregal Lodge", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The grey stone viceroy's house from 1888, now the Indian Institute of Advanced Study; the 1945 Simla Conference was held here." },
      { name: "Gaiety Theatre", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A Victorian theatre opened in 1887; ask at the door for a look at the small auditorium." },
      { name: "Lakkar Bazaar", hrs: 1, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "Woodwork, walking sticks and toys, just behind the Ridge." },
      { name: "Himachal State Museum", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Pahari miniature paintings and old temple woodwork, in a colonial house near Chaura Maidan." },
      { name: "Annandale", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A flat ground in a deodar bowl below town, with the Army Heritage Museum beside it." },
      { name: "Kali Bari Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A Kali temple built by Bengali settlers in the 1840s, a short walk from Scandal Point." },
      { name: "Tara Devi Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A hilltop temple about 10 km out on the Kalka road, with views back over the town." }
    ],
    food: [
      { name: "Coffee and dosa", where: "Indian Coffee House, The Mall", note: "Waiters in white uniforms and turbans have served here since the 1950s; order the cold coffee." },
      { name: "Chana bhatura", where: "Old shops in Lower Bazaar", note: "Spicy chickpeas with fried bread; the busiest stalls are the best ones." },
      { name: "Himachali dham", where: "Small eateries around Middle Bazaar that list a dham", note: "Madra, rajma, kadhi and sweet rice, served the way it's cooked at weddings." },
      { name: "Sweets and snacks", where: "Baljees, The Mall", note: "An old Mall Road favourite for chhole, sweets and tea." }
    ],
    experiences: [
      { name: "Kalka-Shimla toy train", slot: "morning", hrs: 3, tags: ["heritage"], note: "Ride the short stretch to Shoghi or Tara Devi and back if you don't have time for the full run; the line is a UNESCO World Heritage site." },
      { name: "Heritage walk on the Mall", slot: "morning", hrs: 2, tags: ["heritage"], note: "Start at the Ridge and walk past the old Town Hall, the post office and the Gaiety before the crowds arrive." }
    ],
    dayTrips: [
      { name: "Kufri", hrs: 4, tags: ["nature", "adventure"], note: "About 16 km out, with pony rides, the Himalayan Nature Park and snow in winter; skip it on weekends." },
      { name: "Chail", hrs: 6, tags: ["heritage", "nature"], note: "The Maharaja of Patiala's hill palace and one of the world's highest cricket grounds, about 45 km away." },
      { name: "Naldehra", hrs: 4, tags: ["nature"], note: "A golf course in deodar forest 22 km north, laid out at Lord Curzon's wish." }
    ],
    wiki: "Christ Church, Shimla"
  },
  {
    id: "dharamshala",
    name: "Dharamshala",
    native: "धर्मशाला",
    state: "himachal-pradesh",
    lat: 32.2190, lng: 76.3234,
    idealDays: 3,
    bestTime: "March to June and September to November",
    blurb: "Dharamshala has two levels: the Kangra town below, and McLeodganj up the hill, home of the Dalai Lama and the Tibetan government in exile. Prayer flags, monks in maroon and small cafes fill McLeodganj, with the Dhauladhar range standing right behind it.",
    arrive: "Gaggal Airport, also called Kangra Airport, is about 15 km from Dharamshala, and the nearest broad-gauge station is Pathankot, about 85 km away.",
    getAround: "Taxis and shared jeeps run between Dharamshala and McLeodganj, the Dharamshala Skyway cable car links the two, and the rest you walk.",
    attractions: [
      { name: "Tsuglagkhang, the Dalai Lama Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The main Tibetan temple, with Namgyal Monastery beside it; monks debate in the courtyard most afternoons." },
      { name: "Tibet Museum", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "In the temple complex; it tells the story of the Tibetan exile through photos and first-hand accounts." },
      { name: "Bhagsu Nag Temple and waterfall", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "An old Shiva temple with a spring-fed pool; the waterfall is a short climb beyond." },
      { name: "St John in the Wilderness", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A stone church in a deodar forest from 1852; Lord Elgin, a viceroy, is buried in the churchyard." },
      { name: "Naddi viewpoint", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The village above Dal Lake looks straight at the Dhauladhar; come for sunset." },
      { name: "Norbulingka Institute", hrs: 2, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "In Sidhbari, below Dharamshala; watch thangka painters and woodcarvers at work in Japanese-style gardens." },
      { name: "HPCA Stadium", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A cricket ground with snow peaks behind the stands; on non-match days you can often look in." },
      { name: "Kangra Art Museum", hrs: 1, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Kangra miniature paintings, carved doors and local costumes, in Kotwali Bazaar." }
    ],
    food: [
      { name: "Momos and thenthuk", where: "Small Tibetan cafes on Jogiwara Road, McLeodganj", note: "Thenthuk is a hand-pulled noodle soup; the cheapest places are usually the best." },
      { name: "Laphing", where: "Stalls near the main square in McLeodganj", note: "Cold mung bean noodles in chilli and garlic, eaten standing up." },
      { name: "Kangra tea", where: "Tea shops in Kotwali Bazaar, Dharamshala", note: "Light green and black teas grown in the Kangra valley; buy a packet to take home." }
    ],
    experiences: [
      { name: "Tibetan cooking class", slot: "afternoon", hrs: 2, tags: ["food"], note: "Several small schools in McLeodganj teach momos and thukpa in one session." },
      { name: "Monks' debate at Namgyal", slot: "afternoon", hrs: 1, tags: ["spiritual"], note: "Young monks clap and stamp to drive home each point; sit quietly at the edge of the courtyard." }
    ],
    dayTrips: [
      { name: "Triund", hrs: 7, tags: ["nature", "adventure"], note: "A ridge-top meadow about 9 km uphill from McLeodganj; start early and carry water." },
      { name: "Masroor rock-cut temples", hrs: 6, tags: ["heritage"], note: "A group of 8th-century temples carved out of a single sandstone ridge, about 40 km away." },
      { name: "Kangra Fort", hrs: 4, tags: ["heritage"], note: "One of the oldest forts in India, about 20 km away above the meeting of two rivers." }
    ],
    wiki: "Namgyal Monastery"
  },
  {
    id: "kasol",
    name: "Kasol",
    native: "कसोल",
    state: "himachal-pradesh",
    lat: 32.0104, lng: 77.3166,
    idealDays: 3,
    bestTime: "March to June and September to November",
    blurb: "Kasol is a village of guesthouses and cafes on the Parvati river, set in pine forest about 30 km up the valley from Bhuntar. It fills with backpackers and campers, and it is the starting point for treks further up the valley.",
    arrive: "Kullu-Manali Airport at Bhuntar is about 31 km away, and the nearest major railway station is Chandigarh, about 270 km away.",
    getAround: "Buses and shared taxis run up the valley from Bhuntar to Manikaran and Barshaini; within Kasol you walk.",
    attractions: [
      { name: "Manikaran Sahib Gurdwara", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A gurdwara 4 km up the valley, built over hot springs; rice for the langar is boiled in the springs." },
      { name: "Manikaran hot springs and Ram Temple", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Next to the gurdwara, with separate bathing pools for men and women and steam rising off the riverbank." },
      { name: "Chalal", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A village half an hour's walk from Kasol along the river, past a footbridge, with quieter cafes." },
      { name: "Parvati riverbank", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Sit on the rocks by the rapids, but don't wade in; the current is strong and freezing." },
      { name: "Kasol main market", hrs: 1, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "A short strip of cafes, bakeries and woollen shops; most kitchens serve shakshuka and falafel." },
      { name: "Pulga and Kalga", hrs: 4, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Villages above Barshaini, about 15 km up the valley; Pulga's fairy forest of old deodars is a short walk from the road." }
    ],
    food: [
      { name: "Shakshuka and hummus", where: "Israeli cafes along Kasol's main road", note: "Eggs poached in tomato and pepper sauce, with pita; Kasol has made these for decades." },
      { name: "Langar", where: "Manikaran Sahib Gurdwara", note: "A free meal of dal, rice and roti, cooked partly in the hot springs." },
      { name: "Trout", where: "Riverside cafes in Kasol and Chalal", note: "Fresh trout fried with garlic; ask whether it came in that morning." }
    ],
    experiences: [
      { name: "Camping by the Parvati", slot: "evening", hrs: 3, tags: ["nature"], note: "Campsites between Kasol and Chalal set up tents and a fire by the river." }
    ],
    dayTrips: [
      { name: "Kheerganga", hrs: 10, tags: ["nature", "adventure", "spiritual"], note: "A climb of about 12 km from Barshaini to a meadow with a hot spring pool; most people stay the night." },
      { name: "Tosh", hrs: 6, tags: ["nature"], note: "A village at the top of the road above Barshaini, looking up a glacier valley." }
    ],
    wiki: "Parvati Valley"
  },
  {
    id: "spiti-valley",
    name: "Spiti Valley",
    native: "स्पीति घाटी",
    state: "himachal-pradesh",
    lat: 32.2244, lng: 78.0723,
    idealDays: 4,
    bestTime: "June to September",
    blurb: "Spiti is a high, cold desert on the Tibetan side of the Himalaya, with Kaza as its small market town and whitewashed villages on terraces above the river. Its monasteries are among the oldest in India, and the air is thin, so take your first day slowly.",
    arrive: "Kullu-Manali Airport at Bhuntar is the nearest, and Chandigarh is the nearest major railway station; roads come in via Manali and the Kunzum Pass in summer, or the long way through Kinnaur.",
    getAround: "Taxis from the Kaza union are the easiest way to reach the villages; local buses run to some of them once or twice a day.",
    attractions: [
      { name: "Key Monastery", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The fort-like monastery on a cone of rock 14 km from Kaza; the monks often offer visitors butter tea." },
      { name: "Kibber", hrs: 1.5, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "One of the highest villages with a road, and the base for snow leopard spotting in winter." },
      { name: "Chicham Bridge", hrs: 0.5, slot: "afternoon", tags: ["adventure", "nature"], cost: 0, closed: null, note: "A bridge across a deep gorge near Kibber, opened in 2017 and among the highest in Asia." },
      { name: "Langza", hrs: 1.5, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Known for the fossils in its fields and the big Buddha statue over the village; don't buy fossils, it harms the site." },
      { name: "Hikkim", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Home to one of the highest post offices in the world; send a postcard home from here." },
      { name: "Komic", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A village at about 4,500 metres with the old Tangyud monastery." },
      { name: "Dhankar Monastery", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Perched on a crumbling spur above where the Spiti and Pin rivers meet; a steep path leads up to Dhankar Lake." },
      { name: "Tabo Monastery", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Founded in 996, with mud-walled halls full of old murals; carry a torch for the dim rooms." },
      { name: "Kaza market", hrs: 1, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The only real market in the valley; stock up on cash, snacks and warm layers here." }
    ],
    food: [
      { name: "Thukpa and momos", where: "Cafes around Kaza market", note: "Hot, filling and cheap; most cafes close early, so eat by eight." },
      { name: "Sea buckthorn tea", where: "Cafes and homestays in Kaza", note: "Made from the tart orange berries that grow along the river; good on a cold morning." },
      { name: "Tsampa and butter tea", where: "Village homestays in Langza and Kibber", note: "Roasted barley flour with salty tea, the old Spitian breakfast." }
    ],
    experiences: [
      { name: "Village homestay evening", slot: "evening", hrs: 2, tags: ["food", "heritage"], note: "Eat with the family by the kitchen stove; homestays in Langza, Komic and Kibber take guests." },
      { name: "Stargazing in Langza", slot: "evening", hrs: 1.5, tags: ["nature"], note: "On a clear night the Milky Way rises right over the Buddha statue." }
    ],
    dayTrips: [
      { name: "Pin Valley and Mudh", hrs: 8, tags: ["nature", "wildlife"], note: "A greener side valley and national park, home to ibex; Mudh village sits at the end of the road." },
      { name: "Chandratal", hrs: 10, tags: ["nature"], note: "A crescent-shaped lake near the Kunzum Pass on the way to Manali, open roughly June to September." }
    ],
    wiki: "Key Monastery"
  },
  {
    id: "dalhousie",
    name: "Dalhousie",
    native: "डलहौज़ी",
    state: "himachal-pradesh",
    lat: 32.5387, lng: 75.9710,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Dalhousie is a hill station spread over five hills at the western end of the Dhauladhar, laid out by the British in the 1850s. It is quieter than Shimla, with old churches, long forest walks and views across the Ravi valley.",
    arrive: "Pathankot Airport and Pathankot Junction railway station are both about 80 km away, and Gaggal Airport near Dharamshala is another option.",
    getAround: "Walk between Gandhi Chowk and Subhash Chowk, and hire a taxi for Khajjiar, Kalatop and Dainkund.",
    attractions: [
      { name: "Gandhi Chowk", hrs: 1, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The town's main square, with the Mall running off it and stalls selling Chamba chappals and snacks." },
      { name: "St John's Church", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "The oldest church in town, built in 1863 just off Gandhi Chowk." },
      { name: "St Francis Church", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A stone church at Subhash Chowk from 1894, with old stained glass." },
      { name: "Subhash Baoli", hrs: 0.5, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A spring where Subhash Chandra Bose spent time recovering in 1937, a short walk from the GPO." },
      { name: "Panchpula", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Small bridges over a stream about 3 km out, with a memorial to the freedom fighter Sardar Ajit Singh." },
      { name: "Dainkund Peak", hrs: 2, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The highest point around Dalhousie, with the Pholani Devi temple and views of three river valleys on a clear day." },
      { name: "Kalatop Wildlife Sanctuary", hrs: 2.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Deodar and oak forest about 10 km out; walk the road through it and look for langurs and Himalayan birds." }
    ],
    food: [
      { name: "Chamba madra", where: "Small restaurants around Gandhi Chowk", note: "Chickpeas or kidney beans cooked slowly in yoghurt with whole spices." },
      { name: "Momos and thukpa", where: "Tibetan stalls near Gandhi Chowk", note: "The quick, warm meal after an evening on the Mall." }
    ],
    experiences: [
      { name: "Upper Mall walk", slot: "morning", hrs: 1.5, tags: ["nature", "heritage"], note: "A flat loop under the deodars that links the town's two squares." }
    ],
    dayTrips: [
      { name: "Khajjiar", hrs: 5, tags: ["nature"], note: "A saucer-shaped meadow ringed by deodars, 22 km away, with a small lake and the Khajji Nag temple." },
      { name: "Chamera Lake", hrs: 4, tags: ["nature"], note: "The reservoir of the Chamera dam on the Ravi, about 30 km away, with boating." }
    ],
    wiki: "Kalatop Khajjiar Sanctuary"
  },
  {
    id: "kullu",
    name: "Kullu",
    native: "कुल्लू",
    state: "himachal-pradesh",
    lat: 31.9579, lng: 77.1095,
    idealDays: 2,
    bestTime: "March to June and September to November; early October for Dussehra",
    blurb: "Kullu is the busy market town in the wide middle of the Beas valley, ringed by apple orchards and known for its woollen shawls. Every October the gods of the valley's villages are carried here for the week-long Dussehra fair.",
    arrive: "Kullu-Manali Airport at Bhuntar is about 10 km south, and Chandigarh is the nearest major railway station.",
    getAround: "Local buses and shared taxis run up and down the valley road; hire a car for Bijli Mahadev and Naggar.",
    attractions: [
      { name: "Raghunath Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "In the old palace area of Sultanpur, home of the image of Raghunath that leads the Dussehra procession." },
      { name: "Dhalpur Maidan", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "The big open ground where the Dussehra fair is held; the rest of the year it is a cricket and football field." },
      { name: "Bijli Mahadev Temple", hrs: 4, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A hilltop Shiva temple whose lingam is said to be split by lightning and joined back with butter; a 3 km climb from Chansari." },
      { name: "Bajaura Temple", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The Basheshwar Mahadev temple, carved in stone around the 8th or 9th century, about 15 km south." },
      { name: "Naggar Castle", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The old seat of the Kullu rajas, about 25 km north, now a heritage hotel with a small museum." },
      { name: "Roerich Art Gallery", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Nicholas Roerich's home above Naggar, hung with his paintings of the Himalaya." },
      { name: "Vaishno Devi Temple, Kullu", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A cave temple about 4 km north of town on the Manali road." },
      { name: "Bhuttico weavers", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "The weavers' cooperative at Bhuntar; buy Kullu shawls and caps here and see the looms." }
    ],
    food: [
      { name: "Trout", where: "Riverside dhabas at Raison and Patlikuhl", note: "Fresh trout from the farms along the Beas, fried with spices." },
      { name: "Siddu", where: "Stalls in Akhara Bazaar", note: "A steamed wheat bun stuffed with walnut or poppy seed paste, eaten with ghee." }
    ],
    experiences: [
      { name: "Kullu Dussehra", slot: "afternoon", hrs: 3, tags: ["spiritual", "heritage", "art"], note: "In October, village deities arrive on palanquins at Dhalpur, with drums and long horns." },
      { name: "Rafting on the Beas", slot: "morning", hrs: 2, tags: ["adventure"], note: "Short runs start near Pirdi and Babeli, south of town." }
    ],
    dayTrips: [
      { name: "Tirthan Valley and Jibhi", hrs: 9, tags: ["nature"], note: "Trout streams, wooden villages and the edge of the Great Himalayan National Park, about 50 km south." }
    ],
    wiki: "Bijli Mahadev"
  },
  {
    id: "bir-billing",
    name: "Bir Billing",
    native: "बीड़ बिलिंग",
    state: "himachal-pradesh",
    lat: 32.0445, lng: 76.7255,
    idealDays: 2,
    bestTime: "March to May and October to November for flying",
    blurb: "Bir is a small village of Tibetan monasteries and tea gardens in the Kangra valley, and Billing, 14 km up the hill, is the take-off point for some of the best paragliding in India. The flights land in the fields at Bir, which is why the two names go together.",
    arrive: "Gaggal Airport is about 70 km away, and the nearest railway stations are Ahju on the narrow-gauge Kangra Valley line and Pathankot on the broad gauge.",
    getAround: "Walk or rent a scooter in Bir; taxis take you up the hill road to Billing.",
    attractions: [
      { name: "Billing", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The take-off ridge at about 2,400 metres; even without flying, the view down the valley is worth the drive." },
      { name: "Chokling Monastery", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "In the Tibetan colony, with a large stupa that people walk around in the evening." },
      { name: "Sherab Ling Monastery", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A big monastery in pine forest a few kilometres from Bir, the seat of a senior Kagyu lama." },
      { name: "Deer Park Institute", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A study centre for Indian and Buddhist philosophy; check the noticeboard for public talks." },
      { name: "Bir Tea Factory", hrs: 1, slot: "afternoon", tags: ["food", "nature"], cost: 0, closed: null, note: "A cooperative tea factory; walk the tea gardens around it and buy Kangra green tea." },
      { name: "Gunehar", hrs: 2, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A village 3 km from Bir with old houses and a short walk upstream to a waterfall." },
      { name: "Baijnath Temple", hrs: 1.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A stone Shiva temple from 1204, about 15 km away, with carved panels inside." }
    ],
    food: [
      { name: "Thukpa and momos", where: "Cafes in the Tibetan colony", note: "Simple Tibetan food at small family-run places." },
      { name: "Kangra tea", where: "Bir Tea Factory", note: "Buy it at the factory; the green tea is the local pride." }
    ],
    experiences: [
      { name: "Tandem paragliding from Billing", slot: "morning", hrs: 2, tags: ["adventure"], note: "Flights last 15 to 30 minutes and land in Bir; book with a registered pilot and fly in the morning when the air is steadier." }
    ],
    dayTrips: [
      { name: "Barot", hrs: 7, tags: ["nature"], note: "A river valley with trout farms and an old haulage trolley line, reached by road via Joginder Nagar." },
      { name: "Palampur", hrs: 5, tags: ["nature", "food"], note: "Kangra's tea town about 35 km away; walk the tea estates and see the Neugal Khad gorge." }
    ],
    wiki: "Bir, Himachal Pradesh"
  },
  {
    id: "kinnaur",
    name: "Kinnaur",
    native: "किन्नौर",
    state: "himachal-pradesh",
    lat: 31.4281, lng: 78.2621,
    idealDays: 3,
    bestTime: "April to June and September to October",
    blurb: "Kinnaur is the deep Sutlej valley between Shimla and Spiti, with apple orchards, slate-roofed villages and the Kinner Kailash range filling the sky. Sangla in the Baspa valley and Kalpa above Reckong Peo are the two places most people stay.",
    arrive: "Shimla Airport is about 230 km away and Shimla is the nearest railway station; most people come up the Sutlej on NH5 from Shimla.",
    getAround: "HRTC buses run up the valley from Shimla, but a taxi is better for the side valleys; landslides can shut the road, so keep a spare day.",
    attractions: [
      { name: "Chitkul", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The last village on the Baspa river, 25 km from Sangla, with wooden houses and the end of the road." },
      { name: "Kamru Fort", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A wooden tower fort above Sangla with a Kamakhya Devi shrine; follow the caretaker's rules on dress at the gate." },
      { name: "Bering Nag Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Sangla's main temple and the centre of the Phulaich flower festival in autumn." },
      { name: "Rakchham", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A riverside village between Sangla and Chitkul, with wide meadows and wooden houses." },
      { name: "Kalpa", hrs: 2, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The old village above Reckong Peo, facing the Kinner Kailash range; watch the light on the peaks at sunset." },
      { name: "Narayan-Nagini Temple, Kalpa", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A wooden temple in Kalpa village with fine carving under its eaves." },
      { name: "Roghi", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A short drive from Kalpa along a road cut into the cliff, with apple orchards and a long drop below." }
    ],
    food: [
      { name: "Kinnauri apples and chilgoza", where: "Roadside stalls in Sangla and Reckong Peo", note: "Apples in September and October; chilgoza pine nuts are the valley's cash crop." },
      { name: "Homestay meals", where: "Village homestays in Sangla and Kalpa", note: "Rajma, rice and local greens, often with buckwheat roti." }
    ],
    experiences: [
      { name: "Apple orchard visit", slot: "afternoon", hrs: 1.5, tags: ["nature", "food"], note: "Picking season is September and October; many homestays have their own orchards." }
    ],
    dayTrips: [
      { name: "Nako", hrs: 9, tags: ["nature", "spiritual"], note: "A lake village on the way to Spiti, with an old monastery, about 100 km from Kalpa." },
      { name: "Sarahan and Bhimakali Temple", hrs: 7, tags: ["heritage", "spiritual"], note: "A wood-and-stone temple of the Bushahr rulers, about 100 km down the valley." }
    ],
    wiki: "Kinnaur Kailash"
  },
  {
    id: "chamba",
    name: "Chamba",
    native: "चंबा",
    state: "himachal-pradesh",
    lat: 32.5534, lng: 76.1258,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Chamba is a town over a thousand years old on a shelf above the Ravi, ruled by the same royal line for most of that time. Its stone temples, the grassy Chaugan in the middle and the embroidered Chamba rumal make it feel quite different from the hill stations nearby.",
    arrive: "Pathankot Airport and railway station are about 120 km away, and Gaggal Airport near Dharamshala is another option.",
    getAround: "The old town is small enough to walk; buses and taxis go out to Bharmour and Saho.",
    attractions: [
      { name: "Lakshmi Narayan Temple complex", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Six stone temples from the 10th century on, with wooden canopies to shed the snow." },
      { name: "Chaugan", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "The long grassy ground at the heart of town where the Minjar fair is held; locals stroll here at dusk." },
      { name: "Bhuri Singh Museum", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Pahari miniatures, carved fountain stones and old Chamba rumals; it opened in 1908." },
      { name: "Chamunda Devi Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A wooden temple on a hill above town; climb the stone steps for a view down to the Ravi." },
      { name: "Rang Mahal", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "An 18th-century palace in the old town; part of it now houses a handicraft centre where rumals are made." },
      { name: "Hari Rai Temple", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An 11th-century stone temple by the Chaugan with a bronze image of Vishnu." },
      { name: "Akhand Chandi Palace", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The old royal palace with a green roof, now a college; see it from the lane outside." }
    ],
    food: [
      { name: "Chamba chukh", where: "Shops around the Chaugan", note: "A fiery chilli paste with lemon and mustard oil; buy a jar to take home." },
      { name: "Madra and rajma with rice", where: "Small dhabas in the old town", note: "Slow-cooked in yoghurt and spices, the way it's done at a Chamba dham." }
    ],
    experiences: [
      { name: "Minjar Mela", slot: "afternoon", hrs: 3, tags: ["heritage", "art"], note: "Held in late July or August, with processions to the Ravi, folk dance and a week-long fair on the Chaugan." },
      { name: "Chamba rumal embroidery", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Watch women stitch the double-sided embroidery at the handicraft centre in Rang Mahal." }
    ],
    dayTrips: [
      { name: "Bharmour", hrs: 9, tags: ["spiritual", "heritage"], note: "The old capital, about 65 km up the Ravi valley, with the Chaurasi temple complex of 84 shrines." },
      { name: "Saho", hrs: 3, tags: ["heritage"], note: "A village about 20 km away with the Chandrashekhar temple beside the Sal river." }
    ],
    wiki: "Chamba, Himachal Pradesh"
  },

  // Punjab
  {
    id: "patiala",
    name: "Patiala",
    native: "ਪਟਿਆਲਾ",
    state: "punjab",
    lat: 30.3398, lng: 76.3869,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Patiala was the capital of one of the richest Sikh princely states, and the city still lives around its forts, palaces and gurdwaras. Its name is attached to a salwar, a turban style and a large peg of whisky, and the bazaars around Qila Mubarak still sell the first two.",
    arrive: "Chandigarh Airport is about 70 km away, and Patiala has its own railway station, with Rajpura Junction a short drive away for more trains.",
    getAround: "Autos and e-rickshaws cover the walled city; Qila Mubarak and Adalat Bazaar are best on foot.",
    attractions: [
      { name: "Qila Mubarak", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The 18th-century fort at the heart of the walled city; parts of the inner Qila Androon are under restoration, so access varies." },
      { name: "Sheesh Mahal", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A palace of mirrorwork and paintings, with a lake in front crossed by a suspension bridge called Lachman Jhula." },
      { name: "Old Moti Bagh Palace", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A huge 19th-century palace that now houses the National Institute of Sports; see it from outside." },
      { name: "Gurdwara Dukh Niwaran Sahib", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Linked to Guru Tegh Bahadur's visit; many believe the water of its sarovar cures illness." },
      { name: "Kali Mata Mandir", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Built by Maharaja Bhupinder Singh opposite the Baradari gardens, with an idol brought from Bengal." },
      { name: "Baradari Gardens", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Old palace gardens with fine old trees, and the Baradari palace, now a hotel, at one end." },
      { name: "Bahadurgarh Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A fort about 6 km out, renamed after Guru Tegh Bahadur stayed here; it is now a police training centre, so check entry first." },
      { name: "Adalat Bazaar and Qila Chowk", hrs: 1.5, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "Buy Patiala salwars, parandis and juttis; the stalls stay lit until late." }
    ],
    food: [
      { name: "Lassi", where: "Shops around Qila Chowk", note: "Thick and sweet, served in tall steel glasses." },
      { name: "Chole kulche", where: "Stalls in Adalat Bazaar", note: "Soft kulchas with spicy chickpeas and onions, the bazaar's standard lunch." }
    ],
    experiences: [
      { name: "Langar at Dukh Niwaran Sahib", slot: "afternoon", hrs: 1, tags: ["food", "spiritual"], note: "Sit in rows on the floor and eat with everyone; cover your head and leave your shoes at the stand." }
    ],
    dayTrips: [
      { name: "Fatehgarh Sahib", hrs: 4, tags: ["spiritual", "heritage"], note: "About 50 km north, the gurdwara where Guru Gobind Singh's two youngest sons were martyred." }
    ],
    wiki: "Qila Mubarak, Patiala"
  },
  {
    id: "ludhiana",
    name: "Ludhiana",
    native: "ਲੁਧਿਆਣਾ",
    state: "punjab",
    lat: 30.9010, lng: 75.8573,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Ludhiana is Punjab's biggest city and its business engine, known for hosiery, bicycles and the Punjab Agricultural University that helped start the Green Revolution. It is not a sightseeing city, but its food and its museum of rural life make a day here well spent.",
    arrive: "Ludhiana has a small airport with few flights, so many people fly into Chandigarh, about 100 km away; Ludhiana Junction is on the main Delhi to Amritsar line.",
    getAround: "Autos and app cabs are easiest; the old markets around Chaura Bazaar are too crowded for anything but walking.",
    attractions: [
      { name: "Museum of Rural Life, PAU", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "On the Punjab Agricultural University campus, with full-size rooms of an old village house and its tools." },
      { name: "Maharaja Ranjit Singh War Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Weapons, models and paintings from Punjab's military history, on the Jalandhar bypass." },
      { name: "Gurdwara Manji Sahib, Alamgir", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 12 km south, where Guru Gobind Singh is said to have rested after leaving Machhiwara." },
      { name: "Lodhi Fort", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The ruins of a Lodi-era fort by the old bed of the Sutlej, which gave the city its name." },
      { name: "Chaura Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old wholesale bazaar for hosiery, woollens and wedding shopping." },
      { name: "Nehru Rose Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "One of the larger rose gardens in Asia, with over a thousand varieties; best in February." }
    ],
    food: [
      { name: "Tikkas and tandoori chicken", where: "Ghumar Mandi and Sarabha Nagar markets", note: "Ludhiana eats well after dark; follow the smoke from the tandoors." },
      { name: "Kulfi and fruit cream", where: "Basant Ice Cream, Ghumar Mandi", note: "A local name for ice cream for decades; the kulfa is the one to try." },
      { name: "Chole bhature", where: "Old shops around Chaura Bazaar", note: "Heavy, fried and best before noon." }
    ],
    experiences: [
      { name: "Evening food walk in Ghumar Mandi", slot: "evening", hrs: 2, tags: ["food", "markets"], note: "Locals go for tikkas, kulfi and kulchas after work; come hungry." }
    ],
    dayTrips: [
      { name: "Machhiwara Sahib", hrs: 4, tags: ["spiritual", "heritage"], note: "About 40 km east, the gurdwara that marks where Guru Gobind Singh hid after the battle of Chamkaur." }
    ],
    wiki: "Ludhiana"
  },
  {
    id: "anandpur-sahib",
    name: "Anandpur Sahib",
    native: "ਅਨੰਦਪੁਰ ਸਾਹਿਬ",
    state: "punjab",
    lat: 31.2350, lng: 76.4988,
    idealDays: 1,
    bestTime: "October to March; Hola Mohalla falls in March",
    blurb: "Anandpur Sahib is the town where Guru Gobind Singh founded the Khalsa in 1699, set below the Shivalik hills near the Sutlej. Five forts built by the Guru ring the town, and the Virasat-e-Khalsa museum tells five centuries of Sikh and Punjabi history.",
    arrive: "Chandigarh Airport is about 90 km away, and Anandpur Sahib railway station is on the Nangal line, with trains from Delhi and Ambala.",
    getAround: "The gurdwaras and forts are close together, so walk or take an e-rickshaw between them.",
    attractions: [
      { name: "Takht Sri Kesgarh Sahib", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built where the Khalsa was founded on Baisakhi in 1699; the Guru's weapons are kept here." },
      { name: "Virasat-e-Khalsa", hrs: 3, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Designed by Moshe Safdie; give it at least two to three hours, as the galleries are long." },
      { name: "Qila Anandgarh Sahib", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The largest of the Guru's five forts, on a hill, with a baoli you can walk down into." },
      { name: "Gurdwara Sis Ganj Sahib", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Where the head of Guru Tegh Bahadur was cremated after his execution in Delhi in 1675." },
      { name: "Qila Lohgarh Sahib", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The iron fort, where weapons were made for the Guru's army." },
      { name: "Qila Holgarh Sahib", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Where the Guru began the Hola Mohalla gathering in 1701." },
      { name: "Gurdwara Patalpuri Sahib, Kiratpur", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "At Kiratpur, about 10 km south on the Sutlej, where Sikh families bring the ashes of their dead to the river." }
    ],
    food: [
      { name: "Langar and karah prasad", where: "Takht Sri Kesgarh Sahib", note: "Free meals served all day; the karah prasad is warm, sweet and soaked in ghee." },
      { name: "Chole bhature and tea", where: "Stalls in the main bazaar below the Takht", note: "Quick and filling between the gurdwaras and the museum." }
    ],
    experiences: [
      { name: "Hola Mohalla", slot: "afternoon", hrs: 3, tags: ["spiritual", "heritage"], note: "The day after Holi, Nihang Sikhs show horse-riding and swordplay in mock battles across town." }
    ],
    dayTrips: [
      { name: "Naina Devi Temple", hrs: 5, tags: ["spiritual"], note: "A hilltop Shakti temple in Himachal about 20 km away, with a ropeway to the top." },
      { name: "Bhakra Dam", hrs: 4, tags: ["nature"], note: "One of the highest gravity dams in the world, about 30 km north near Nangal; ask locally whether visitors are allowed onto the dam." }
    ],
    wiki: "Virasat-e-Khalsa"
  },
  {
    id: "jalandhar",
    name: "Jalandhar",
    native: "ਜਲੰਧਰ",
    state: "punjab",
    lat: 31.3260, lng: 75.5762,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Jalandhar is one of Punjab's oldest cities and its sports goods capital, where cricket bats, footballs and hockey sticks are made for buyers around the world. Its sights are spread out, but the temple at Devi Talab and the gurdwara at Kartarpur make a good day.",
    arrive: "Adampur Airport is about 25 km away with a few flights, Amritsar Airport is about 90 km away, and Jalandhar City station is on the main line from Delhi.",
    getAround: "Autos and app cabs are easiest; hire a car for Kartarpur and the memorial on the GT Road.",
    attractions: [
      { name: "Devi Talab Mandir", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shakti Peeth temple beside an old tank; the Harballabh music festival is held here every December." },
      { name: "Imam Nasir Mausoleum", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An old tomb and mosque in the heart of the walled city, near the Jama Masjid." },
      { name: "Shiv Mandir, Gur Mandi", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old temple built by a Lodi-era nawab, with a gateway that looks like a mosque's." },
      { name: "Jang-e-Azadi Memorial", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A large museum of Punjab's part in the freedom struggle at Kartarpur, about 15 km out on the GT Road." },
      { name: "Gurdwara Tham Sahib, Kartarpur", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "In Kartarpur town, founded by Guru Arjan Dev; the pillar, or tham, here gives it its name." },
      { name: "Wonderland Theme Park", hrs: 3, slot: "afternoon", tags: ["adventure"], cost: 0, closed: null, note: "Rides and a water park on the Nakodar road; good if you have children with you." },
      { name: "Model Town market", hrs: 1.5, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "The city's evening hangout, with tikka stalls, sweet shops and clothes stores." }
    ],
    food: [
      { name: "Chole kulche", where: "Stalls around Rainak Bazaar in the old city", note: "Soft kulchas and spicy chickpeas, best at lunchtime." },
      { name: "Tikkas and kebabs", where: "Model Town market", note: "Paneer and chicken tikka off the tandoor, eaten standing at the stall." }
    ],
    experiences: [
      { name: "Harballabh Sangeet Sammelan", slot: "evening", hrs: 3, tags: ["art"], note: "One of India's oldest classical music festivals, held at Devi Talab in late December since 1875." }
    ],
    dayTrips: [
      { name: "Nurmahal Sarai", hrs: 4, tags: ["heritage"], note: "A Mughal caravan serai from Jahangir's time, about 30 km south, with a finely carved gateway." }
    ],
    wiki: "Devi Talab Mandir"
  },
  {
    id: "kapurthala",
    name: "Kapurthala",
    native: "ਕਪੂਰਥਲਾ",
    state: "punjab",
    lat: 31.3800, lng: 75.3800,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Kapurthala was a small princely state whose Maharaja Jagatjit Singh loved France, and he filled the town with a palace on French lines, a Moorish mosque and a club built like a Greek temple. It is quiet and green, and few travellers stop, which suits the place.",
    arrive: "Amritsar Airport is about 75 km away, and Kapurthala has a small station, though Jalandhar City, about 20 km away, has far more trains.",
    getAround: "E-rickshaws and autos cover the town; hire a car for Sultanpur Lodhi and Kanjli.",
    attractions: [
      { name: "Jagatjit Palace", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Built in the early 1900s on French lines; it is now the Sainik School, so you see it from the gate." },
      { name: "Moorish Mosque", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Modelled on the great mosque of Marrakesh and finished in 1930, with inlaid marble inside." },
      { name: "Jagatjit Club", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small building with Greek columns on the town square, built like a temple from Athens." },
      { name: "Panch Mandir", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A temple complex of five shrines in the old town, built by the state's rulers." },
      { name: "Shalimar Bagh", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "The old royal garden in the town centre, a quiet place for a walk." },
      { name: "Pushpa Gujral Science City", hrs: 3, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A large science park on the Jalandhar road, with a dome theatre and a dinosaur park; good with children." },
      { name: "Kanjli Wetland", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A Ramsar wetland on the Kali Bein a few kilometres out, with winter birds and boating." },
      { name: "Gurdwara Ber Sahib, Sultanpur Lodhi", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 25 km away, where Guru Nanak is said to have received enlightenment after bathing in the Kali Bein." }
    ],
    food: [
      { name: "Paratha with white butter and lassi", where: "Dhabas on the Jalandhar road", note: "The Doaba breakfast; order one paratha less than you think you need." },
      { name: "Langar", where: "Gurdwara Ber Sahib, Sultanpur Lodhi", note: "Simple dal, roti and kheer served to everyone, all day." }
    ],
    experiences: [
      { name: "Old town heritage walk", slot: "morning", hrs: 2, tags: ["heritage"], note: "Start at the Jagatjit Club and walk to the Moorish Mosque, past old bungalows and the palace gate." }
    ],
    dayTrips: [],
    wiki: "Moorish Mosque, Kapurthala"
  },

  // Chandigarh
  {
    id: "chandigarh",
    name: "Chandigarh",
    native: "ਚੰਡੀਗੜ੍ਹ",
    state: "chandigarh",
    lat: 30.7333, lng: 76.7794,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Chandigarh is the planned city Le Corbusier drew up in the 1950s, laid out in numbered sectors with wide roads, gardens and raw concrete buildings. It is clean, green and easy to get around, with the Shivalik hills always in view.",
    arrive: "Chandigarh International Airport is about 12 km from the centre, and Chandigarh railway station has fast trains from Delhi.",
    getAround: "Each sector is a self-contained block, so take an auto or app cab between them and walk inside; public bike-share stands are dotted across the city.",
    attractions: [
      { name: "Rock Garden", hrs: 2, slot: "morning", tags: ["art"], cost: 30, closed: null, note: "Nek Chand's garden of figures made from broken tiles, bangles and scrap, which he began in secret in the late 1950s." },
      { name: "Sukhna Lake", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Walk the promenade at sunset with the Shivaliks behind; pedal boats are for hire." },
      { name: "Capitol Complex", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Le Corbusier's High Court, Assembly, Secretariat and Open Hand, a UNESCO World Heritage site; join the guided tour from the tourist office there, and carry ID." },
      { name: "Zakir Hussain Rose Garden", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "In Sector 16, with over a thousand varieties of rose; the Rose Festival is held each February." },
      { name: "Government Museum and Art Gallery", hrs: 2, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: "Monday", note: "In Sector 10, strong on Gandhara Buddhist sculpture and Pahari miniatures." },
      { name: "Le Corbusier Centre", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "In Sector 19, in the architect's old site office, with his sketches and letters about the city." },
      { name: "Pierre Jeanneret Museum", hrs: 1, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "The Sector 5 house of Le Corbusier's cousin and partner, with the furniture he designed for the city." },
      { name: "Sector 17 Plaza", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The car-free city centre, with shops, fountains and food stalls." }
    ],
    food: [
      { name: "Butter chicken and dal", where: "Pal Dhaba, Sector 28", note: "A local favourite for decades; go hungry and order the rumali roti." },
      { name: "Sweets and chaat", where: "Sindhi Sweets, Sector 17", note: "An old Sector 17 name for sweets, samosas and chole bhature." }
    ],
    experiences: [
      { name: "Cycle the city's green belts", slot: "morning", hrs: 2, tags: ["nature"], note: "Rent a public bike and ride the shaded cycle tracks through Leisure Valley, the long park that runs through the sectors." }
    ],
    dayTrips: [
      { name: "Kasauli", hrs: 6, tags: ["nature", "heritage"], note: "A small cantonment hill town about 60 km away, with Christ Church and the Gilbert Trail." },
      { name: "Mata Mansa Devi Temple", hrs: 3, tags: ["spiritual"], note: "A large Shakti temple at Panchkula, about 10 km away; busiest during the Navratri fairs." },
      { name: "Morni Hills", hrs: 5, tags: ["nature"], note: "Pine hills with two small lakes at Tikkar Tal, about 45 km away in Haryana." }
    ],
    wiki: "Rock Garden of Chandigarh"
  },

  // Haryana
  {
    id: "kurukshetra",
    name: "Kurukshetra",
    native: "कुरुक्षेत्र",
    state: "haryana",
    lat: 29.9694, lng: 76.8483,
    idealDays: 2,
    bestTime: "October to March; Gita Jayanti falls in late November or December",
    blurb: "Kurukshetra is the plain where the Mahabharata war is said to have been fought and where Krishna spoke the Bhagavad Gita to Arjuna. The old town of Thanesar grew around its holy tanks, and pilgrims come for the sarovars, the temples and the mounds of King Harsha's capital.",
    arrive: "Chandigarh Airport is about 90 km away, and Kurukshetra Junction is on the main Delhi to Ambala line.",
    getAround: "E-rickshaws and autos link the sarovars and temples; Jyotisar is about 10 km out, so take an auto there.",
    attractions: [
      { name: "Brahma Sarovar", hrs: 1.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "A huge holy tank where crowds bathe during solar eclipses; come for the evening aarti and the lamps on the water." },
      { name: "Jyotisar", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The banyan tree said to mark the spot where Krishna spoke the Gita; a light and sound show runs here after dark." },
      { name: "Sannihit Sarovar", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A sacred tank where pilgrims perform rites for their ancestors." },
      { name: "Sri Krishna Museum", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Sculpture, manuscripts and paintings on Krishna's life, near Brahma Sarovar." },
      { name: "Kurukshetra Panorama and Science Centre", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A painted all-round panorama of the Mahabharata battle, next to the Krishna Museum." },
      { name: "Sheikh Chilli's Tomb", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 25, closed: null, note: "A Mughal tomb of a Sufi saint with a sandstone madrasa below it, looked after by the ASI." },
      { name: "Bhadrakali Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A Shakti Peeth where devotees offer clay or metal horses once a wish is granted." },
      { name: "Sthaneshwar Mahadev Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The old Shiva temple of Thanesar, linked by tradition to the Pandavas." },
      { name: "Harsh ka Tila", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Excavated mounds of old Thanesar, King Harsha's capital in the 7th century." }
    ],
    food: [
      { name: "Kachori and aloo sabzi", where: "Stalls near Brahma Sarovar", note: "The pilgrim breakfast, with a glass of hot milk or tea." },
      { name: "Lassi and rabri", where: "Sweet shops in Thanesar's main bazaar", note: "Served in clay kulhads; thick enough to eat with a spoon." }
    ],
    experiences: [
      { name: "International Gita Mahotsav", slot: "evening", hrs: 3, tags: ["spiritual", "art"], note: "In late November or December, Brahma Sarovar fills with craft stalls, performances and a giant aarti." }
    ],
    dayTrips: [
      { name: "Pehowa", hrs: 4, tags: ["spiritual"], note: "A pilgrimage town about 27 km west, where families perform rites for the dead on the Saraswati." }
    ],
    wiki: "Brahma Sarovar"
  },
  {
    id: "pinjore",
    name: "Pinjore",
    native: "पिंजौर",
    state: "haryana",
    lat: 30.7972, lng: 76.9172,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Pinjore is a small town at the foot of the Shivaliks, known for a Mughal terrace garden laid out in the 17th century and later restored by the Patiala rulers. It sits on the Kalka road just outside Chandigarh, so it makes an easy stop on the way to the hills.",
    arrive: "Chandigarh Airport is about 30 km away, and Kalka station, where the toy train to Shimla starts, is about 6 km up the road.",
    getAround: "Buses and shared autos run along the Kalka road; hire a car for Panchkula and Morni Hills.",
    attractions: [
      { name: "Pinjore Gardens", hrs: 2, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Seven terraces of fountains and pavilions laid out by Fidai Khan, foster brother of Aurangzeb, and now called the Yadavindra Gardens." },
      { name: "Bhima Devi Temple Site Museum", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Carved stone sculptures from a temple of around the 9th to 11th centuries, dug up on this site." },
      { name: "Mansa Devi Temple, Panchkula", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A large Shakti temple built by the Raja of Mani Majra in the early 1800s, about 10 km away." },
      { name: "Nada Sahib Gurdwara", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "On the Ghaggar near Panchkula, where Guru Gobind Singh halted after the battle of Bhangani." },
      { name: "Cactus Garden, Panchkula", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "One of the bigger cactus and succulent gardens in Asia, in Sector 5, Panchkula." },
      { name: "Kaushalya Dam", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small dam on the Kaushalya river with a wide view of the Shivaliks." }
    ],
    food: [
      { name: "Parathas with white butter", where: "Dhabas along the Kalka-Shimla highway at Pinjore", note: "The road-trip breakfast before the climb to the hills." },
      { name: "Mangoes in season", where: "Fruit sellers on the Kalka road, June and July", note: "Pinjore's orchards grow many local varieties; ask for a taste first." }
    ],
    experiences: [
      { name: "Pinjore Mango Mela", slot: "afternoon", hrs: 2, tags: ["food"], note: "Held at the gardens each summer, around late June or July, with hundreds of mango varieties on show." }
    ],
    dayTrips: [
      { name: "Morni Hills", hrs: 5, tags: ["nature"], note: "Pine hills with the twin lakes of Tikkar Tal and a small fort museum, about 30 km away." }
    ],
    wiki: "Yadavindra Gardens"
  },
  {
    id: "gurugram",
    name: "Gurugram",
    native: "गुरुग्राम",
    state: "haryana",
    lat: 28.4595, lng: 77.0266,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Gurugram is the glass-and-steel business city south of Delhi, but it still has old village lanes, a temple older than the towers and a wetland full of birds on its edge. Come for the bird sanctuary, a couple of good museums and the food in the evenings.",
    arrive: "Indira Gandhi International Airport in Delhi is about 15 km away, and Gurgaon railway station is in the old town.",
    getAround: "The Rapid Metro loops through the business district and links to the Delhi Metro; use app cabs for the rest.",
    attractions: [
      { name: "Sultanpur National Park", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A wetland bird sanctuary about 15 km out; come between November and February for migrants." },
      { name: "Sheetla Mata Mandir", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "An old temple in the old town where families bring children for their first haircut." },
      { name: "Aravalli Biodiversity Park", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "An old mining site turned back into native Aravalli scrub forest, with walking trails." },
      { name: "Museo Camera", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A museum of old cameras and photography in DLF Phase IV." },
      { name: "Heritage Transport Museum", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Vintage cars, carriages, palanquins and a railway saloon, at Taoru about 40 km south." },
      { name: "Damdama Lake", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A rain-fed lake in the Aravallis about 25 km away, with boating and rock climbing." },
      { name: "Cyber Hub", hrs: 2, slot: "evening", tags: ["food"], cost: 0, closed: null, note: "The open-air food street under the office towers, busiest after work." },
      { name: "Galleria Market", hrs: 1, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "DLF Phase IV's market for street snacks, coffee and late-night shopping." }
    ],
    food: [
      { name: "Chole kulche and kachori", where: "Sadar Bazaar, old Gurgaon", note: "The old town eats here; go before noon." },
      { name: "Momos and street snacks", where: "Galleria Market", note: "Cheap, quick and always crowded in the evening." }
    ],
    experiences: [
      { name: "Walk through old Gurgaon's Sadar Bazaar", slot: "afternoon", hrs: 1.5, tags: ["markets", "food"], note: "Narrow lanes of cloth, spice and sweet shops, a world away from the towers." }
    ],
    dayTrips: [
      { name: "Farrukhnagar", hrs: 4, tags: ["heritage"], note: "A small town about 25 km west with a Mughal-era Sheesh Mahal and a large stepwell, Ghaus Ali Shah ki Baoli." }
    ],
    wiki: "Sultanpur National Park"
  },
  {
    id: "panipat",
    name: "Panipat",
    native: "पानीपत",
    state: "haryana",
    lat: 29.3909, lng: 76.9635,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Panipat is the town where three battles decided who ruled north India, in 1526, 1556 and 1761. Today it is better known for its handloom mills, which turn out a large share of India's blankets, durries and furnishing fabric.",
    arrive: "Indira Gandhi International Airport in Delhi is about 100 km away, and Panipat Junction is on the main Delhi to Ambala line.",
    getAround: "Autos and e-rickshaws cover the town; the battle sites are a few kilometres apart, so keep one for the morning.",
    attractions: [
      { name: "Panipat Museum", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Run by the Haryana government, with maps and paintings of the three battles." },
      { name: "Kala Amb", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The site of the third battle in 1761, marked by a memorial where a black mango tree once stood." },
      { name: "Kabuli Bagh Mosque", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built by Babur after his win in 1526, one of the earliest Mughal buildings in India." },
      { name: "Tomb of Ibrahim Lodi", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A plain raised tomb of the last Lodi sultan, who died in the first battle." },
      { name: "Bu Ali Shah Qalandar Dargah", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The shrine of the Sufi saint in the old town; qawwali singers gather here on Thursday evenings." },
      { name: "Devi Mandir", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "An old temple beside a large pond in the city centre." },
      { name: "Handloom shops", hrs: 1.5, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "Shops in the old town sell blankets, durries and cushion covers straight from the mills." }
    ],
    food: [
      { name: "Pachranga achar", where: "Pickle shops in the old town", note: "Panipat's five-vegetable mustard oil pickle, sold in big jars." },
      { name: "Kachori and jalebi", where: "Sweet shops in the old town bazaars", note: "Hot kachori in the morning, with jalebi straight from the oil." }
    ],
    experiences: [
      { name: "Visit a handloom unit", slot: "morning", hrs: 1.5, tags: ["art"], note: "Ask a shopkeeper to point you to a weaving unit; many small ones work out of homes in the old town." }
    ],
    dayTrips: [],
    wiki: "Kabuli Bagh Mosque"
  },

  // Uttarakhand
  {
    id: "haridwar",
    name: "Haridwar",
    native: "हरिद्वार",
    state: "uttarakhand",
    lat: 29.9457, lng: 78.1642,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Haridwar is where the Ganga leaves the mountains for the plains, and one of the seven holiest cities for Hindus. Everything leads to Har Ki Pauri, where crowds bathe by day and float leaf-boat lamps on the river at the evening aarti.",
    arrive: "Jolly Grant Airport near Dehradun is about 35 km away, and Haridwar Junction has direct trains from Delhi and most big cities.",
    getAround: "Shared autos and e-rickshaws run along the main road; the area around Har Ki Pauri is best on foot.",
    attractions: [
      { name: "Ganga aarti at Har Ki Pauri", hrs: 1.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Find a spot on the ghat steps an hour before sunset; the aarti lasts about 20 minutes, with big brass lamps swung over the river." },
      { name: "Brahmakund", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The holiest spot at Har Ki Pauri for a dip; hold the chains, the current is strong." },
      { name: "Mansa Devi Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On Bilwa Parvat above the city; take the ropeway, or climb the steps in about half an hour." },
      { name: "Chandi Devi Temple", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On Neel Parvat across the river, with its own ropeway; combined tickets with Mansa Devi are sold." },
      { name: "Maya Devi Temple", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the oldest temples in the city, to the goddess after whom Haridwar was once called Mayapuri." },
      { name: "Bharat Mata Mandir", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An eight-storey temple to Mother India, with floors for freedom fighters, saints and goddesses." },
      { name: "Daksha Mahadev Temple, Kankhal", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Where Sati is said to have given up her life at her father Daksha's yagna." },
      { name: "Shantikunj", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The ashram of the Gayatri Pariwar, with a daily yagna and a free meal for visitors." },
      { name: "Moti Bazaar", hrs: 1, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Rudraksha beads, brass lamps, ayurvedic oils and cans for carrying Ganga water home." }
    ],
    food: [
      { name: "Kachori and aloo sabzi", where: "Stalls along Upper Road near Har Ki Pauri", note: "The standard pilgrim breakfast, with jalebi on the side." },
      { name: "Rabri and lassi", where: "Old sweet shops on Upper Road", note: "Served in kulhads; the shops near the ghats have been doing this for generations." },
      { name: "Vegetarian thali", where: "Bhojanalayas around Har Ki Pauri", note: "The city is vegetarian and alcohol-free, so thalis are simple, cheap and filling." }
    ],
    experiences: [
      { name: "Float a diya on the Ganga", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Buy a leaf boat of flowers and a lamp at the ghat and set it on the water after the aarti." }
    ],
    dayTrips: [
      { name: "Rajaji National Park, Chilla range", hrs: 5, tags: ["wildlife"], note: "Jeep safaris for elephants and birds, about 10 km away; open roughly mid-November to mid-June." }
    ],
    wiki: "Har Ki Pauri"
  },
  {
    id: "mussoorie",
    name: "Mussoorie",
    native: "मसूरी",
    state: "uttarakhand",
    lat: 30.4598, lng: 78.0644,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Mussoorie is a ridge-top hill station above Dehradun, with the Doon valley on one side and the snow peaks of Garhwal on the other. The Mall is busy with families, while Landour, just above it, is a quiet old cantonment of churches, bakeries and writers' homes.",
    arrive: "Jolly Grant Airport is about 60 km away, and Dehradun railway station is the nearest, about 35 km down the hill.",
    getAround: "Walk the Mall and Landour; taxis wait at Library Chowk and Kulri for Kempty Falls and George Everest's House.",
    attractions: [
      { name: "Mall Road", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Walk from Library Chowk to Kulri Bazaar; the roasted corn and momo stalls do steady business." },
      { name: "Gun Hill", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The second-highest point in Mussoorie, reached by a short ropeway from the Mall; good at sunset." },
      { name: "Camel's Back Road", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A flat 3 km walk with valley views, named after a rock shaped like a camel's hump." },
      { name: "Lal Tibba", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The highest point in Landour, with telescopes trained on the Garhwal peaks." },
      { name: "Char Dukan, Landour", hrs: 1, slot: "morning", tags: ["food"], cost: 0, closed: null, note: "Four old shops by St Paul's Church serving pancakes, bun omelettes and ginger lemon honey tea." },
      { name: "Christ Church", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Built in 1836, one of the oldest churches in the Himalaya." },
      { name: "Kempty Falls", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A waterfall 15 km out on the Yamunotri road; crowded on weekends, so go early on a weekday." },
      { name: "George Everest's House", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The restored home and lab of the old Surveyor General at Park Estate, looking over the Doon valley." },
      { name: "Company Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A garden from British times with flower beds and a small boating pond." },
      { name: "Kellogg Memorial Church", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A Landour church that now houses the Landour Language School." }
    ],
    food: [
      { name: "Bun omelette and pancakes", where: "Char Dukan, Landour", note: "Breakfast with a view; the shops open early and fill up by ten." },
      { name: "Jams, cheese and peanut butter", where: "Prakash Store, Sister's Bazaar", note: "A family store in Landour since 1928, known for its homemade jams." },
      { name: "Momos", where: "Stalls along Kulri Bazaar", note: "Steamed or fried, with a sharp red chutney, after the evening walk." }
    ],
    experiences: [
      { name: "Landour chakkar", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "The loop past Sister's Bazaar, the churches and the old cemetery takes about two hours on foot." }
    ],
    dayTrips: [
      { name: "Dhanaulti and Surkanda Devi", hrs: 6, tags: ["nature", "spiritual"], note: "Deodar woods at Dhanaulti and a hilltop temple at Surkanda Devi, about 35 km away." }
    ],
    wiki: "Landour"
  },
  {
    id: "dehradun",
    name: "Dehradun",
    native: "देहरादून",
    state: "uttarakhand",
    lat: 30.3165, lng: 78.0322,
    idealDays: 2,
    bestTime: "October to June",
    blurb: "Dehradun is the capital of Uttarakhand, spread across the wide Doon valley between the Shivaliks and the Mussoorie ridge. It is a city of old schools, research institutes and bakeries, with forest streams and caves just past its edges.",
    arrive: "Jolly Grant Airport is about 25 km away, and Dehradun railway station has direct trains from Delhi, including the Shatabdi and the Vande Bharat.",
    getAround: "Autos, e-rickshaws and app cabs work well; Vikram tempos run on fixed routes if you know where to get off.",
    attractions: [
      { name: "Forest Research Institute", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A red-brick colonial campus finished in 1929, with six small museums on forests and wood." },
      { name: "Robber's Cave", hrs: 2, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A narrow gorge, also called Guchhupani, with a stream running through it; you walk in the water, so wear sandals." },
      { name: "Sahastradhara", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Sulphur springs and small falls dripping from limestone caves, about 15 km out." },
      { name: "Tapkeshwar Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A cave Shiva temple where water drips steadily onto the lingam." },
      { name: "Mindrolling Monastery", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "In Clement Town, with a stupa over 50 metres tall, painted inside on every floor." },
      { name: "Paltan Bazaar", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The old market leading off the Clock Tower; buy basmati rice, woollens and rusks." },
      { name: "Dehradun Zoo", hrs: 1.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "The old Malsi Deer Park on the Mussoorie road, good for families." }
    ],
    food: [
      { name: "Rusks and bakery biscuits", where: "Old bakeries along Rajpur Road", note: "Dehradun is a bakery town; pick up a box of rusks for the road." },
      { name: "Momos and thukpa", where: "Tibetan cafes in Clement Town", note: "Cheap, home-style Tibetan food near the monastery." }
    ],
    experiences: [
      { name: "Evening on Rajpur Road", slot: "evening", hrs: 2, tags: ["food"], note: "The old road up towards Mussoorie is lined with cafes and bakeries; the city goes there after work." }
    ],
    dayTrips: [
      { name: "Kalsi Ashokan Rock Edict", hrs: 4, tags: ["heritage"], note: "A boulder carved with Ashoka's edicts in the 3rd century BCE, about 50 km west near the Yamuna." }
    ],
    wiki: "Forest Research Institute (India)"
  },
  {
    id: "nainital",
    name: "Nainital",
    native: "नैनीताल",
    state: "uttarakhand",
    lat: 29.3919, lng: 79.4542,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Nainital is built around a pear-shaped lake in the Kumaon hills, with the Mall along one shore and the hills climbing steeply on every side. Boats, ponies and crowds are all part of it, and the quieter walks start just above the town.",
    arrive: "Pantnagar Airport is about 70 km away, and Kathgodam is the nearest railway station, about 35 km down the hill.",
    getAround: "Walk the Mall or take the cycle-rickshaws that run along the lake between Mallital and Tallital.",
    attractions: [
      { name: "Naini Lake", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Hire a rowing boat or a yacht from the Mallital end; prices are posted at the stands." },
      { name: "Naina Devi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On the north shore at Mallital, said to be where the eyes of Sati fell." },
      { name: "Mall Road", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Walk from Mallital to Tallital along the lake as the lights come on." },
      { name: "Snow View Point", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Take the ropeway up from the Mall; on clear mornings you see Nanda Devi and the Kumaon peaks." },
      { name: "Tiffin Top", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Also called Dorothy's Seat, a 4 km walk or pony ride up Ayarpatta hill with a view over the lake." },
      { name: "Naina Peak", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The highest point around town, a steep walk of about 6 km; start early to beat the clouds." },
      { name: "Eco Cave Gardens", hrs: 1, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A chain of small rock caves named after animals; children love squeezing through them." },
      { name: "Raj Bhavan", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The Governor's house, built around 1900 in Gothic style; tours run on some days, so ask at the gate." },
      { name: "High Altitude Zoo", hrs: 1.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A steep walk up from Mallital to see Himalayan animals and birds." },
      { name: "St John in the Wilderness", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A stone church from the 1840s, one of the first buildings in Nainital." }
    ],
    food: [
      { name: "Bal mithai", where: "Sweet shops on the Mall", note: "Kumaon's chocolate-brown fudge coated in white sugar balls; it travels well." },
      { name: "Kumaoni thali", where: "Small restaurants around Mallital", note: "Look for bhatt ki churkani, a black soybean curry, and aloo ke gutke." },
      { name: "Momos and thukpa", where: "Stalls near the Tibetan market at Mallital", note: "Quick and warm after an evening by the lake." }
    ],
    experiences: [
      { name: "Rowing on the lake at sunset", slot: "evening", hrs: 1, tags: ["nature"], note: "Take a boat out in the last hour of light, when the hills go dark on the water." }
    ],
    dayTrips: [
      { name: "Bhimtal, Sattal and Naukuchiatal", hrs: 6, tags: ["nature"], note: "Three quieter lakes within 25 km; Sattal is a cluster of small lakes in oak forest." },
      { name: "Mukteshwar", hrs: 6, tags: ["nature", "spiritual"], note: "A Shiva temple on a cliff edge with long views of the Himalaya, about 50 km away." },
      { name: "Kainchi Dham", hrs: 4, tags: ["spiritual"], note: "Neem Karoli Baba's ashram, about 20 km away; very crowded around the mid-June festival." }
    ],
    wiki: "Nainital Lake"
  },
  {
    id: "jim-corbett",
    name: "Jim Corbett",
    native: "जिम कॉर्बेट",
    state: "uttarakhand",
    lat: 29.3948, lng: 79.1269,
    idealDays: 2,
    bestTime: "November to June; most zones close in the monsoon",
    blurb: "Jim Corbett is India's oldest national park, set up in 1936, and Ramnagar is the town at its gate. Its sal forest, grasslands and the Ramganga river hold tigers, elephants and hundreds of bird species.",
    arrive: "Pantnagar Airport is about 80 km away, and Ramnagar railway station has direct trains from Delhi.",
    getAround: "Licensed safari jeeps with a guide are the only way into the park, so book permits online well ahead; use local taxis in Ramnagar.",
    attractions: [
      { name: "Dhikala zone safari", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The best-known zone, on the Ramganga grasslands, with the best odds for tigers and elephants; it usually needs a night inside." },
      { name: "Bijrani zone safari", hrs: 3.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "The zone closest to Ramnagar, with mixed forest and open grass; good for a first safari." },
      { name: "Jhirna zone safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Open all year, so it's the zone to pick if you come in the monsoon." },
      { name: "Garjiya Devi Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A temple on a rock in the middle of the Kosi river, about 15 km from Ramnagar." },
      { name: "Corbett Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A 20-metre waterfall in the forest off the Kaladhungi road." },
      { name: "Jim Corbett Museum, Kaladhungi", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Corbett's winter home, with his letters, photographs and some of his belongings." },
      { name: "Sitabani Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A forest temple linked to Sita, in the buffer zone about 25 km away; good for birding on the drive." }
    ],
    food: [
      { name: "Kumaoni thali", where: "Dhabas in Ramnagar town", note: "Simple dal, greens and rice; ask whether they have bhatt ki churkani." },
      { name: "Bal mithai", where: "Sweet shops in Ramnagar market", note: "Buy a box on the way out; it keeps for days." }
    ],
    experiences: [
      { name: "Birding walk in the buffer zone", slot: "morning", hrs: 2.5, tags: ["wildlife"], note: "Corbett has around 600 bird species; hire a naturalist for a walk along the Kosi." }
    ],
    dayTrips: [],
    wiki: "Jim Corbett National Park"
  },
  {
    id: "auli",
    name: "Auli",
    native: "औली",
    state: "uttarakhand",
    lat: 30.5289, lng: 79.5703,
    idealDays: 2,
    bestTime: "January to March for skiing, April to June and September to November for walks",
    blurb: "Auli is a set of open slopes above Joshimath, now officially called Jyotirmath, facing Nanda Devi and the peaks of the Garhwal Himalaya. In winter it is a ski resort, and in summer its oak forests and meadows make a base for easy high walks.",
    arrive: "Jolly Grant Airport is about 280 km away, and Yog Nagari Rishikesh is the nearest railway station; the road follows the Alaknanda through Rudraprayag and Chamoli.",
    getAround: "Taxis run the 16 km road from Joshimath to Auli; the cable car from Joshimath has been shut for long spells, so check before you plan around it.",
    attractions: [
      { name: "Auli ski slopes", hrs: 3, slot: "morning", tags: ["adventure"], cost: 0, closed: null, note: "Snow usually lasts from January to March; GMVN and private schools run short courses." },
      { name: "Auli chairlift", hrs: 1, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "A short chairlift up the slopes for views of Nanda Devi; check that it is running." },
      { name: "Gorson Bugyal", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A meadow about 3 km up through oak and conifer forest, with a wide view of the peaks." },
      { name: "Auli Lake", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A man-made lake that feeds the snow cannons for the ski slopes." },
      { name: "Jyotirmath", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the four maths founded by Adi Shankaracharya, with a cave where he is said to have meditated." },
      { name: "Kalpavriksha", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A very old mulberry tree near the math, where Shankaracharya is said to have gained enlightenment." },
      { name: "Narsingh Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Where Badrinath is worshipped in winter, when the main temple is shut." },
      { name: "Vishnuprayag", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Where the Alaknanda and Dhauliganga meet, about 12 km from Joshimath." }
    ],
    food: [
      { name: "Mandua roti and kafuli", where: "Dhabas in Joshimath market", note: "Finger millet rotis with a spinach and fenugreek curry from the hills." },
      { name: "Maggi and tea", where: "Stalls at the top of the slopes", note: "The standard snow-day lunch; it costs more the higher you go." }
    ],
    experiences: [
      { name: "Sunrise over Nanda Devi", slot: "morning", hrs: 1, tags: ["nature"], note: "Step out at first light; the peaks across the valley turn pink before the sun reaches the slopes." }
    ],
    dayTrips: [],
    wiki: "Gorson Bugyal"
  },
  {
    id: "kedarnath",
    name: "Kedarnath",
    native: "केदारनाथ",
    state: "uttarakhand",
    lat: 30.7339, lng: 79.0669,
    idealDays: 2,
    bestTime: "May to June and September to October; the temple closes for winter",
    blurb: "Kedarnath is one of the twelve jyotirlingas, a grey stone temple at about 3,580 metres in a glacial bowl below the Kedarnath peak. You reach it on foot or by pony from Gaurikund, and the town around it exists only for the six months the temple is open.",
    arrive: "Jolly Grant Airport is about 240 km from Gaurikund, and Yog Nagari Rishikesh is the nearest railway station; helicopters fly up from Phata, Sersi and Guptkashi.",
    getAround: "The 16 km path from Gaurikund takes six to eight hours on foot; ponies, palkis and porters can be hired at the start, and helicopters land near the town.",
    attractions: [
      { name: "Kedarnath Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Queues are shortest early in the morning; tradition says the Pandavas built it and Adi Shankaracharya restored it." },
      { name: "Bhim Shila", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The big boulder behind the temple that people credit with shielding it in the 2013 floods." },
      { name: "Adi Shankaracharya Samadhi", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A rebuilt shrine behind the temple with a 12-foot statue of the saint, unveiled in 2021." },
      { name: "Bhairavnath Temple", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A short, steep climb to the shrine of Kedarnath's guardian; the view over the town is the best around." },
      { name: "Chorabari Tal", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Also called Gandhi Sarovar, a glacial lake about 3 km above the temple; some of Gandhi's ashes were scattered here." },
      { name: "Gaurikund", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The trailhead village, with a temple to Parvati where pilgrims stop before the climb." },
      { name: "Sonprayag", hrs: 0.5, slot: "any", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Where the Basuki meets the Mandakini; private vehicles stop here and shared jeeps run on to Gaurikund." }
    ],
    food: [
      { name: "Tea, khichdi and rajma rice", where: "Dhabas along the trek and in Kedarnath town", note: "Prices rise with the altitude; carry some dry fruit as well." },
      { name: "Free meals", where: "Charitable kitchens near the temple in season", note: "Simple dal, rice and halwa served to pilgrims, usually in the morning and evening." }
    ],
    experiences: [
      { name: "Evening aarti at Kedarnath", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Stand in the courtyard and listen as the bells ring out over the valley; it gets very cold after dark." }
    ],
    dayTrips: [
      { name: "Triyuginarayan Temple", hrs: 5, tags: ["spiritual"], note: "Where Shiva and Parvati are said to have married, with a fire kept burning ever since; about 12 km from Sonprayag." },
      { name: "Vasuki Tal", hrs: 9, tags: ["nature", "adventure"], note: "A hard climb of about 8 km above Kedarnath to a glacial lake at about 4,100 metres; only for the fit and acclimatised." }
    ],
    wiki: "Kedarnath Temple"
  },
  {
    id: "badrinath",
    name: "Badrinath",
    native: "बद्रीनाथ",
    state: "uttarakhand",
    lat: 30.7433, lng: 79.4938,
    idealDays: 2,
    bestTime: "May to June and September to October; the temple closes for winter",
    blurb: "Badrinath is a temple town on the Alaknanda at about 3,300 metres, between the Nar and Narayan ranges, and one of the four dhams of Hindu pilgrimage. The painted temple faces the river, with the Neelkanth peak standing behind the town.",
    arrive: "Jolly Grant Airport is about 310 km away, and Yog Nagari Rishikesh is the nearest railway station; the road runs through Joshimath.",
    getAround: "The town is small and walkable; shared jeeps and taxis cover the 3 km to Mana village.",
    attractions: [
      { name: "Badrinath Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Darshan starts early; the bright facade faces the river, and the image inside shows Vishnu in meditation." },
      { name: "Tapt Kund", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A hot spring pool below the temple where pilgrims bathe before darshan." },
      { name: "Brahma Kapal", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A flat rock on the riverbank where families perform shraddha rites for their ancestors." },
      { name: "Mana village", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The last village before the Tibet border, 3 km away, with woollen stalls and a tea shop that calls itself the last in India." },
      { name: "Vyas Gufa", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "In Mana, the cave where Ved Vyasa is said to have dictated the Mahabharata to Ganesha." },
      { name: "Bhim Pul", hrs: 0.5, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A natural slab of rock over the roaring Saraswati at Mana, said to have been placed there by Bhima." },
      { name: "Charan Paduka", hrs: 1.5, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A short climb above town to a rock said to carry Vishnu's footprints." },
      { name: "Mata Murti Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "About 3 km away by the river, dedicated to the mother of Nar and Narayan." }
    ],
    food: [
      { name: "Pilgrim thali", where: "Dhabas in the temple bazaar", note: "Dal, rice, roti and a sabzi, hot and cheap." },
      { name: "Ginger tea and Maggi", where: "Tea shops in Mana village", note: "Have it with the Saraswati roaring below." }
    ],
    experiences: [
      { name: "Night aarti at Badrinath Temple", slot: "evening", hrs: 1, tags: ["spiritual"], note: "The closing aarti is sung at night in the courtyard; wear your warmest layers." }
    ],
    dayTrips: [
      { name: "Vasudhara Falls", hrs: 6, tags: ["nature", "adventure"], note: "A tall waterfall reached by a walk of about 5 km from Mana; the path is gentle but the air is thin." }
    ],
    wiki: "Badrinath Temple"
  },
  {
    id: "almora",
    name: "Almora",
    native: "अल्मोड़ा",
    state: "uttarakhand",
    lat: 29.5971, lng: 79.6591,
    idealDays: 2,
    bestTime: "March to June and September to November",
    blurb: "Almora is an old Kumaon capital on a horseshoe-shaped ridge, with a stone-paved bazaar that goes back to the Chand kings. Writers, painters and seekers have come here for a century, most of them to the ridge at Kasar Devi just above town.",
    arrive: "Pantnagar Airport is about 120 km away, and Kathgodam is the nearest railway station, about 90 km down the hill.",
    getAround: "The bazaar is on foot only; take shared taxis or a hired car to Kasar Devi, Jageshwar and Binsar.",
    attractions: [
      { name: "Lala Bazaar and Khajanchi Mohalla", hrs: 1.5, slot: "afternoon", tags: ["markets", "heritage"], cost: 0, closed: null, note: "Stone-paved lanes with carved wooden house fronts; buy bal mithai and singori here." },
      { name: "Nanda Devi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Chand-era temple in the old town and the centre of the Nanda Devi fair in late summer." },
      { name: "Kasar Devi Temple", hrs: 2, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A small hilltop temple about 8 km out where Swami Vivekananda meditated; the ridge looks out on the Himalaya at sunset." },
      { name: "Bright End Corner", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A sunset point about 2 km from the bazaar, looking west over the hills." },
      { name: "Chitai Golu Devta Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Thousands of brass bells and written petitions hang here, left by people asking the god of justice for help." },
      { name: "Govind Ballabh Pant Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small museum of Kumaoni history and art on the Mall Road." },
      { name: "Katarmal Sun Temple", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A Katyuri-era sun temple on a slope about 17 km away, with 44 smaller shrines around it." }
    ],
    food: [
      { name: "Bal mithai and singori", where: "Khim Singh Mohan Singh Rautela, Lala Bazaar", note: "Almora's best-known sweet shop; singori is khoya wrapped in a cone of malu leaf." },
      { name: "Kumaoni thali", where: "Small restaurants in the main bazaar", note: "Bhatt ki churkani, aloo ke gutke and madua roti, if you ask a little ahead." }
    ],
    experiences: [
      { name: "Walk Crank's Ridge", slot: "afternoon", hrs: 2, tags: ["nature"], note: "The pine ridge beyond Kasar Devi has drawn writers and artists since the 1930s; walk it slowly in the late afternoon." }
    ],
    dayTrips: [
      { name: "Jageshwar", hrs: 5, tags: ["heritage", "spiritual"], note: "More than 100 stone temples in a deodar forest, about 35 km away." },
      { name: "Binsar Wildlife Sanctuary", hrs: 6, tags: ["wildlife", "nature"], note: "Oak and rhododendron forest about 30 km away; walk to Zero Point for a long view of the Himalaya." }
    ],
    wiki: "Kasar Devi"
  },
  {
    id: "chopta",
    name: "Chopta",
    native: "चोपता",
    state: "uttarakhand",
    lat: 30.4849, lng: 79.2000,
    idealDays: 2,
    bestTime: "April to June and September to November; snow from December to March",
    blurb: "Chopta is a handful of dhabas and camps on a high meadow road through the Kedarnath forest, with the Chaukhamba peaks right across the valley. It is the start of the walk to Tungnath, the highest Shiva temple in the world, and the Chandrashila summit just above it.",
    arrive: "Jolly Grant Airport is about 225 km away, and Yog Nagari Rishikesh is the nearest railway station; the last stretch climbs up from Ukhimath.",
    getAround: "Shared jeeps run as far as Ukhimath; hire a taxi there for Chopta and Sari village.",
    attractions: [
      { name: "Tungnath Temple", hrs: 4, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A 3.5 km paved climb from Chopta to one of the Panch Kedar, said to be over a thousand years old." },
      { name: "Chandrashila", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A rocky summit about 1.5 km above Tungnath, with Nanda Devi, Trishul and Chaukhamba all around; go up for sunrise." },
      { name: "Chopta meadows", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The bugyals around the road; sit out at sunset with tea from a dhaba." },
      { name: "Deoria Tal", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A 2.5 km walk from Sari village to a lake that mirrors the Chaukhamba peaks on still mornings." },
      { name: "Kanchula Kharak Musk Deer Sanctuary", hrs: 1.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "A small breeding centre for the musk deer on the Gopeshwar road." },
      { name: "Omkareshwar Temple, Ukhimath", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The winter seat of Kedarnath and Madhyamaheshwar, where they are worshipped while the high temples are shut." }
    ],
    food: [
      { name: "Parathas, Maggi and tea", where: "Dhabas at Chopta", note: "Simple food at the trailhead; eat before you start the climb." },
      { name: "Mandua roti and jhangora kheer", where: "Homestays in Sari village", note: "Millet roti and a barnyard millet pudding, the Garhwali home meal." }
    ],
    experiences: [
      { name: "Looking for the monal", slot: "morning", hrs: 2, tags: ["wildlife"], note: "The monal, Uttarakhand's state bird, is often seen on the slopes near Tungnath early in the day." },
      { name: "Camping under the stars", slot: "evening", hrs: 2, tags: ["nature"], note: "Camps along the meadow road light fires after dark; nights are cold even in May." }
    ],
    dayTrips: [
      { name: "Kartik Swami Temple", hrs: 6, tags: ["spiritual", "nature"], note: "A ridge-top temple to Kartikeya reached by a walk of about 3 km from Kanakchauri, with views of the Kedarnath range." }
    ],
    wiki: "Tungnath"
  }
]);
