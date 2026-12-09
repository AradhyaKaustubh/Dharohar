// Cities and towns for West Bengal, Odisha, Sikkim, the seven northeastern states,
// and the Andaman islands beyond Sri Vijaya Puram and Swaraj Dweep.
// Same shape as DH.destinations so the planner can use them directly.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free or not known.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([

  // West Bengal

  {
    id: "shantiniketan",
    name: "Shantiniketan",
    native: "শান্তিনিকেতন",
    state: "west-bengal",
    lat: 23.6806, lng: 87.6855,
    idealDays: 2,
    bestTime: "November to March, ideally for Poush Mela in late December",
    blurb: "Shantiniketan is the university town Rabindranath Tagore built next to Bolpur, with classes under the trees, red laterite paths and murals on mud walls. Come for the art school, the Saturday crafts haat and the Baul singers, and keep the pace slow.",
    arrive: "Bolpur Shantiniketan station is about three hours from Howrah by train, and Kazi Nazrul Islam Airport near Durgapur is the closest airport.",
    getAround: "Toto e-rickshaws and cycle-rickshaws go everywhere, and the campus and Sonajhuri are pleasant to cycle.",
    attractions: [
      { name: "Rabindra Bhavana and the Uttarayan complex", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: "Wednesday", note: "Tagore lived in five different houses here, and the museum shows his paintings and a replica of the Nobel medal stolen in 2004." },
      { name: "Upasana Griha", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A prayer hall of coloured glass set in iron, where the university still holds its weekly prayer on Wednesday mornings." },
      { name: "Chhatimtala", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The spot under the chhatim trees where Debendranath Tagore sat to meditate and decided to start the ashram." },
      { name: "Kala Bhavana", hrs: 1.5, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "The art school's grounds hold Ramkinkar Baij's open-air sculptures, including the Santhal Family." },
      { name: "Sonajhuri Haat", hrs: 2, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "Best on Saturday afternoon, when kantha, leather and dokra sellers set up under the sonajhuri trees." },
      { name: "Amar Kutir", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "A cooperative started by a freedom fighter, selling batik, leather and kantha work at fixed prices." },
      { name: "Kankalitala Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shakti peeth on the Kopai river about 9 km out, quiet on weekdays." },
      { name: "Ballavpur Wildlife Sanctuary", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Locals call it the deer park; spotted deer graze in planted forest, and the lakes get ducks in winter." },
      { name: "Srijani Shilpagram", hrs: 1, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Village houses from the eastern states built in their own styles, with craft stalls inside." },
      { name: "Kopai river and the Khoai at sunset", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The eroded red earth near Sonajhuri glows at sunset, and the little river below is the one Tagore wrote about." }
    ],
    food: [
      { name: "Aloo posto and biuli dal", where: "Lodges and small eateries around Bolpur", note: "Potatoes in poppy-seed paste with a thin lentil dal, the everyday lunch here." },
      { name: "Tea in clay cups", where: "Kalor Dokan, near the campus", note: "A tea stall that generations of students and artists have argued in." },
      { name: "Mihidana and sitabhog", where: "Sweet shops at Bardhaman station, on the way in", note: "Bardhaman's two GI-tagged sweets, tiny saffron boondi and a sweet rice-flour vermicelli." }
    ],
    experiences: [
      { name: "Baul songs at Sonajhuri", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Bauls sing at the Saturday haat; tip them, and ask before you record." },
      { name: "Poush Mela", slot: "morning", hrs: 3, tags: ["art", "markets", "heritage"], note: "A winter fair that starts on 7 Poush, usually around 23 December, with crafts, Baul music and folk theatre." },
      { name: "Basanta Utsav", slot: "morning", hrs: 3, tags: ["art", "heritage"], note: "Tagore's spring festival at Holi, with students in yellow singing through the campus, though it has been scaled back in some years, so check first." }
    ],
    dayTrips: [
      { name: "Joydev Kenduli", hrs: 5, tags: ["art", "spiritual"], note: "The big Baul fair on the Ajay river in mid-January, about 40 km away." },
      { name: "Tarapith", hrs: 6, tags: ["spiritual"], note: "A Shakti temple about 80 km north linked to the saint Bamakhepa, so expect crowds and a busy cremation ground." },
      { name: "Bakreshwar", hrs: 5, tags: ["spiritual", "nature"], note: "Hot springs and a cluster of Shiva temples about 60 km northwest." }
    ],
    wiki: "Santiniketan"
  },
  {
    id: "sundarbans",
    name: "Sundarbans",
    native: "সুন্দরবন",
    state: "west-bengal",
    lat: 22.1167, lng: 88.8333,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "The Sundarbans is the world's largest mangrove forest, a maze of tidal creeks where the Ganges delta meets the sea and tigers swim between islands. You see it from a boat and from fenced watchtowers, and you are far more likely to spot crocodiles, kingfishers and pugmarks than a tiger.",
    arrive: "Kolkata's Netaji Subhas Chandra Bose International Airport is about three hours by road from the Godkhali jetty, and Canning is the nearest railway station on the Sealdah south line.",
    getAround: "Everything moves by boat, and most people book a two-day package from Kolkata that covers the boat, forest permits and a lodge on Gosaba or Bali island.",
    attractions: [
      { name: "Sajnekhali Watch Tower and Mangrove Interpretation Centre", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The forest office here issues entry permits, so look round the small museum and the crocodile pond while your boatman sorts the paperwork." },
      { name: "Sudhanyakhali Watch Tower", hrs: 1, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "A sweet-water pond below the tower draws deer and wild boar, and tigers are seen here more often than at most towers." },
      { name: "Dobanki Watch Tower and canopy walk", hrs: 1.5, slot: "morning", tags: ["wildlife", "adventure"], cost: 0, closed: null, note: "A caged walkway about half a kilometre long runs at treetop height, and the boat ride there is long, so start early." },
      { name: "Netidhopani Watch Tower", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "heritage"], cost: 0, closed: null, note: "Ruins of an old temple stand by the tower, tied to the story of Behula from the Manasa Mangal." },
      { name: "Hamilton's Bungalow, Gosaba", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Sir Daniel Hamilton ran a cooperative experiment here in the early 1900s, and Tagore stayed in this wooden bungalow in 1932." },
      { name: "Bonbibi shrines", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Hindu and Muslim villagers alike pray to Bonbibi, the forest goddess, before going in for honey, crabs or wood." }
    ],
    food: [
      { name: "Crab curry", where: "Lodges on Gosaba and Bali island", note: "Mud crabs from the creeks in a mustard and onion gravy, so ask the cook what came in that morning." },
      { name: "Chingri malai curry and bhetki", where: "Boat kitchens on package tours", note: "Meals are cooked on board, usually rice, dal, a fish curry and prawns in coconut milk." },
      { name: "Sundarbans honey", where: "Cooperative and forest department shops at Sajnekhali and Gosaba", note: "Collected from wild hives by the mouleys, so buy it sealed from the cooperatives." }
    ],
    experiences: [
      { name: "Sunset on a wide channel", slot: "evening", hrs: 1.5, tags: ["nature"], note: "Ask the boatman to cut the engine at dusk and just listen to the birds settling." },
      { name: "Bonbibi pala gaan", slot: "any", hrs: 1.5, tags: ["art", "heritage"], note: "Lodges on Gosaba and Bali can bring in a village troupe to sing and act the Bonbibi story." },
      { name: "Village walk on Bali island", slot: "morning", hrs: 1.5, tags: ["heritage", "nature"], note: "Walk past ponds, paddy and the mud embankments, and hear how families live with tides and tigers." }
    ],
    dayTrips: [],
    wiki: "Sundarbans National Park"
  },
  {
    id: "murshidabad",
    name: "Murshidabad",
    native: "মুর্শিদাবাদ",
    state: "west-bengal",
    lat: 24.1817, lng: 88.2683,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Murshidabad was the capital of the Nawabs of Bengal in the 1700s, and their palace, mosques and graves still line the Bhagirathi. It's a slow, dusty town now, best seen by toto or tanga over a day or two.",
    arrive: "Murshidabad and Berhampore Court stations have direct trains from Kolkata, and Kolkata's airport is about five to six hours away by road.",
    getAround: "Totos and horse-drawn tangas do set circuits of the sights, and a small ferry crosses the river to Khushbagh.",
    attractions: [
      { name: "Hazarduari Palace Museum", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 25, closed: "Friday", note: "The 'palace of a thousand doors' has only about 900 real ones, and inside are armour, paintings and the nawabs' furniture." },
      { name: "Nizamat Imambara", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "It faces the palace across the lawn and is said to be the largest imambara in India, though you usually see it from outside." },
      { name: "Katra Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Murshid Quli Khan built this mosque in the 1720s and is buried under its entrance steps." },
      { name: "Jahan Kosha Cannon", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A huge bronze cannon cast in 1637, a short walk from the Katra Masjid." },
      { name: "Khushbagh", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A quiet garden across the river where Siraj-ud-Daulah and Alivardi Khan are buried." },
      { name: "Kathgola Palace", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A Jain merchant family's garden palace, with a Jain temple, old mirrors and a tunnel." },
      { name: "Jagat Seth's House", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Home of the bankers who funded the nawabs and later the British, with a small museum of coins and muslin." },
      { name: "Nashipur Rajbari", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A large, crumbling zamindar palace on the road north of town." },
      { name: "Char Bangla Temples, Baranagar", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Four terracotta temples built by Rani Bhabani on the riverbank, about 15 km north, with some of the finest panels in Bengal." },
      { name: "Motijheel", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A horseshoe-shaped lake where Ghaseti Begum's palace once stood, now a park that's pleasant at sunset." }
    ],
    food: [
      { name: "Chhanabora", where: "Sweet shops in Berhampore", note: "Big fried chhena balls soaked in syrup, Berhampore's own sweet." },
      { name: "Kohitoor and other nawabi mangoes", where: "Markets and orchards in May and June", note: "The nawabs bred dozens of varieties here, and kohitoor is the rare, soft one." },
      { name: "Ilish in mustard", where: "Bengali hotels in Lalbagh", note: "Hilsa from the Padma and Bhagirathi is at its best in the monsoon." }
    ],
    experiences: [
      { name: "Tanga ride through Lalbagh", slot: "morning", hrs: 2, tags: ["heritage"], note: "Fix the route and the price before you set off, and ask for Katra Masjid and Jahan Kosha on the same loop." },
      { name: "Shopping for Murshidabad silk", slot: "afternoon", hrs: 1.5, tags: ["art", "markets"], note: "Ask to see baluchari and plain Murshidabad silk, and buy pieces with the Silk Mark tag." },
      { name: "Boat on the Bhagirathi", slot: "evening", hrs: 1, tags: ["nature"], note: "Hire a country boat from the ghat below Hazarduari for the sunset over the palace." }
    ],
    dayTrips: [
      { name: "Plassey (Palashi)", hrs: 4, tags: ["heritage"], note: "The 1757 battlefield about 50 km south, now a memorial obelisk among the fields." },
      { name: "Azimganj and Jiaganj", hrs: 4, tags: ["heritage", "spiritual"], note: "Twin towns of Jain merchants across the river, with ornate temples and old mansions." }
    ],
    wiki: "Hazarduari Palace"
  },
  {
    id: "bishnupur",
    name: "Bishnupur",
    native: "বিষ্ণুপুর",
    state: "west-bengal",
    lat: 23.0750, lng: 87.3200,
    idealDays: 2,
    bestTime: "October to March; the Bishnupur Mela is in late December",
    blurb: "Bishnupur was the seat of the Malla kings, who built dozens of temples here in the 1600s and 1700s out of terracotta and laterite. The town also has its own school of classical music, and its looms weave Baluchari saris with scenes from the epics on the pallu.",
    arrive: "Bishnupur station has direct trains from Howrah in about four hours, and Kazi Nazrul Islam Airport near Durgapur is the nearest airport.",
    getAround: "Totos will do the temple circuit in half a day, since most temples are within a few kilometres of each other.",
    attractions: [
      { name: "Rasmancha", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "A stepped pyramid roof on a laterite base from about 1600, where the town's idols were brought together for the Ras festival." },
      { name: "Jor Bangla Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Two hut-shaped roofs joined into one, covered in terracotta panels from the Ramayana and Krishna stories." },
      { name: "Shyam Rai Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A five-spired temple from 1643 with some of the best terracotta in town, including a dancing Ras circle." },
      { name: "Madan Mohan Temple", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Still in worship, with a fine terracotta front from 1694." },
      { name: "Lalji Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Built of laterite with plaster work instead of terracotta, so it looks quite different from its neighbours." },
      { name: "Mrinmoyee Temple", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Locals say the Malla kings began a Durga Puja here in 997 that has run ever since." },
      { name: "Dalmadal Cannon", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A huge iron cannon forged locally, and the legend says Madan Mohan fired it himself to drive off the Marathas." },
      { name: "Acharya Jogesh Chandra Pura Kriti Bhavan", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small museum of terracotta, palm-leaf manuscripts and the round Dashavatar playing cards." },
      { name: "Baluchari weavers' lanes", hrs: 1.5, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Ask a toto driver for the weavers, and watch a jacquard loom build an epic scene thread by thread." }
    ],
    food: [
      { name: "Mecha sandesh", where: "Sweet shops in Bishnupur", note: "A dense, grainy sweet of gram flour and sugar from Beliatore in Bankura district." },
      { name: "Posto bora", where: "Small hotels near the bus stand", note: "Crisp poppy-seed fritters, eaten with rice and dal." }
    ],
    experiences: [
      { name: "Dashavatar card painters", slot: "afternoon", hrs: 1, tags: ["art"], note: "A few families still paint the round Dashavatar playing cards, and the museum can point you to them." },
      { name: "Bishnupur Mela", slot: "any", hrs: 3, tags: ["art", "markets"], note: "A winter fair in late December with crafts stalls and concerts by singers of the Bishnupur gharana." }
    ],
    dayTrips: [
      { name: "Panchmura", hrs: 3, tags: ["art"], note: "The village about 20 km away that makes the long-eared Bankura terracotta horses." },
      { name: "Joyrambati and Kamarpukur", hrs: 5, tags: ["spiritual"], note: "The birthplaces of Sarada Devi and Sri Ramakrishna, about 45 km east." },
      { name: "Susunia Hill", hrs: 5, tags: ["nature", "heritage"], note: "A rock-climbing hill with a 4th-century inscription of King Chandravarman near a spring." },
      { name: "Mukutmanipur", hrs: 7, tags: ["nature"], note: "A long earthen dam where the Kangsabati and Kumari rivers meet, about 90 km away." }
    ],
    wiki: "Rasmancha"
  },
  {
    id: "kalimpong",
    name: "Kalimpong",
    native: "कालिम्पोङ",
    state: "west-bengal",
    lat: 27.0594, lng: 88.4695,
    idealDays: 2,
    bestTime: "March to May and October to December",
    blurb: "Kalimpong is a quieter hill town than Darjeeling, spread over a ridge above the Teesta with flower nurseries, old mission schools and monasteries. It was once a wool and trade stop on the route to Tibet, and that past still shows in its markets and food.",
    arrive: "Bagdogra Airport is about three hours away, and New Jalpaiguri (NJP) is the main railway station, with shared jeeps from Siliguri.",
    getAround: "Walk the town centre, and hire a local taxi for Deolo, Durpin and the nurseries.",
    attractions: [
      { name: "Deolo Hill", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The highest point in town, with Kanchenjunga on clear mornings and the Teesta valley below." },
      { name: "Durpin Monastery", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Zang Dhok Palri Phodang was consecrated by the Dalai Lama in 1976, and its murals are worth the climb." },
      { name: "Thongsa Gompa", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Kalimpong's oldest monastery, founded by Bhutanese monks in 1692." },
      { name: "Tharpa Choling Monastery", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Gelugpa monastery at Tirpai, founded in the 1930s." },
      { name: "Mangal Dham", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Krishna temple built in memory of a local guru, with painted panels of Krishna's life." },
      { name: "Dr Graham's Homes", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A school founded in 1900 for the children of tea garden families, with a hillside chapel and old cottages." },
      { name: "Morgan House", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A 1930s colonial mansion, now a tourism lodge with a lawn and a reputation for ghost stories." },
      { name: "Pine View Nursery", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A cactus collection with hundreds of species on a slope above town." },
      { name: "Lepcha Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small museum on Lepcha life, script and instruments, run by the community." },
      { name: "Haat Bazaar", hrs: 1.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Wednesday and Saturday are market days, when villagers bring churpi, spices and woven bags." }
    ],
    food: [
      { name: "Kalimpong cheese and lollipops", where: "Shops on the main road", note: "Jesuit missionaries started the dairy, and the milky lollipops come from the same tradition." },
      { name: "Pork momos", where: "Gompu's, in the town centre", note: "An old hotel restaurant that locals have eaten momos at for decades." },
      { name: "Sel roti with alu dum", where: "Morning stalls at the Haat Bazaar", note: "A ring-shaped rice bread fried fresh in the morning." }
    ],
    experiences: [
      { name: "Nursery walk", slot: "afternoon", hrs: 1.5, tags: ["nature"], note: "Kalimpong sends orchids and gladioli all over India, and several nurseries let you walk through the beds." },
      { name: "Paragliding from Deolo", slot: "morning", hrs: 1, tags: ["adventure"], note: "Tandem flights go off Deolo when the weather holds, so book the day before." }
    ],
    dayTrips: [
      { name: "Lava and Lolegaon", hrs: 8, tags: ["nature"], note: "Forest villages about 35 km east, with the Neora Valley forest and a canopy walk at Lolegaon." },
      { name: "Sillery Gaon", hrs: 6, tags: ["nature"], note: "A small hamlet near Pedong with wide views of Kanchenjunga at dawn." }
    ],
    wiki: "Kalimpong"
  },
  {
    id: "dooars",
    name: "Dooars",
    native: "ডুয়ার্স",
    state: "west-bengal",
    lat: 26.7167, lng: 88.7667,
    idealDays: 3,
    bestTime: "October to May; the parks close from mid-June to mid-September",
    blurb: "The Dooars are the forests, tea gardens and rivers at the foot of the Bhutan hills, east of Siliguri. Gorumara and Jaldapara have rhinos, gaur and elephants, and the jeep safaris start before dawn.",
    arrive: "Bagdogra Airport is about two hours from Lataguri, and New Jalpaiguri (NJP) is the main railhead, with smaller stations at New Mal Junction and Hasimara.",
    getAround: "Hire a car for your stay, and book safari jeeps through your lodge or the forest booking counters.",
    attractions: [
      { name: "Gorumara National Park safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: "Thursday", note: "Jeeps go to watchtowers like Jatraprasad and Chandrachur that look over salt licks where rhinos and gaur come in." },
      { name: "Chapramari Wildlife Sanctuary", hrs: 2.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Next to Gorumara, with a watchtower over a pond where elephants often come to drink." },
      { name: "Jaldapara National Park", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "The best rhino forest in Bengal, with jeeps and elephant rides booked through the forest office at Madarihat." },
      { name: "Buxa Fort", hrs: 3, slot: "morning", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "A ruined fort at the end of a steep 4 km walk from Santalabari, used by the British as a jail for freedom fighters." },
      { name: "Jayanti", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A wide stony riverbed and village inside Buxa Tiger Reserve, with the Bhutan hills straight ahead." },
      { name: "Samsing and Suntalekhola", hrs: 3, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Tea estates rising into forest about 30 km north, with a short walk down to the Suntalekhola stream." },
      { name: "Murti River", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Stony banks near Lataguri where families sit by the water at sunset." },
      { name: "Mahananda Wildlife Sanctuary", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Forest that starts just north of Siliguri at Sukna, along the road up the Teesta." },
      { name: "Coronation Bridge, Sevoke", hrs: 0.5, slot: "any", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A 1941 concrete arch over the Teesta gorge, next to the Sevokeshwari Kali temple." },
      { name: "Salugara Monastery", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A white stupa on the edge of Siliguri, an easy stop on the way in or out." }
    ],
    food: [
      { name: "Boroli fish", where: "Dhabas in Lataguri and Jalpaiguri", note: "Small silvery fish from the Teesta and Torsa, fried crisp or cooked in mustard." },
      { name: "Dooars tea", where: "Estate shops on the Malbazar road", note: "Strong CTC for milky chai, but ask for orthodox leaf if you like it lighter." }
    ],
    experiences: [
      { name: "Tea garden walk", slot: "morning", hrs: 1.5, tags: ["nature"], note: "Walk the estate roads while the pluckers are out, and ask your lodge about a factory visit." }
    ],
    dayTrips: [
      { name: "Jhalong and Bindu", hrs: 7, tags: ["nature"], note: "Riverside villages on the Jaldhaka near the Bhutan border, with the Bindu barrage at the end of the road." }
    ],
    wiki: "Gorumara National Park"
  },
  {
    id: "digha",
    name: "Digha",
    native: "দীঘা",
    state: "west-bengal",
    lat: 21.6266, lng: 87.5074,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Digha is Kolkata's weekend beach, a long flat shore on the Bay of Bengal right at the Odisha border. New Digha has the wider, cleaner sand, and quieter beaches at Shankarpur, Tajpur and Mandarmani are a short drive east.",
    arrive: "Digha station has direct trains from Howrah in about three and a half hours, and Kolkata's airport is about four hours away by road.",
    getAround: "Totos run along the seafront between Old and New Digha, and you need a car for Mandarmani and Tajpur.",
    attractions: [
      { name: "New Digha Beach", hrs: 1.5, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "Wide and flat, but swim only near the lifeguards, since the currents turn quickly at high tide." },
      { name: "Old Digha sea front", hrs: 1, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "The promenade fills up at sunset with fried fish, chaat and tea stalls." },
      { name: "Digha Jagannath Dham", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A large new temple in the style of Puri's Jagannath temple, opened in 2025." },
      { name: "Marine Aquarium and Regional Centre", hrs: 1, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Run by the Zoological Survey of India, with tanks of local sea fish and a small museum." },
      { name: "Shankarpur fishing harbour", hrs: 1.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Go early to see the trawlers unload their catch." },
      { name: "Tajpur Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "The quietest beach on this coast, with casuarina groves and red crabs that scatter as you walk." },
      { name: "Mandarmani Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A long, hard-sand beach about 30 km east, where cars drive on the sand, so watch out." },
      { name: "Udaipur Beach", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A short ride west of New Digha on the Odisha border, good for the sunset and fresh fish stalls." },
      { name: "Talsari Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "Just over the border in Odisha, where the Subarnarekha meets the sea and fishing boats line the sand." },
      { name: "Chandaneswar Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shiva temple across the border in Odisha, about 8 km from Digha, packed during the Chaitra festival." }
    ],
    food: [
      { name: "Pomfret and prawn fry", where: "Stalls on the Old Digha sea front", note: "Pick your fish and watch it fried, but agree the price first." },
      { name: "Crab curry", where: "Hotels near the Digha Mohana fish market", note: "Digha Mohana is one of Bengal's biggest fish landings, so the seafood here is fresh." }
    ],
    experiences: [
      { name: "Morning fish auction at Digha Mohana", slot: "morning", hrs: 1, tags: ["food", "markets"], note: "The auction starts at first light, so wear shoes you don't mind getting wet." },
      { name: "Sunrise walk on New Digha beach", slot: "morning", hrs: 1, tags: ["beach", "nature"], note: "The beach is near empty at dawn, and the fishing boats go out against the sunrise." }
    ],
    dayTrips: [
      { name: "Junput", hrs: 5, tags: ["beach"], note: "A fishing village beach about 40 km east with a fisheries research station, very quiet." },
      { name: "Chandipur", hrs: 7, tags: ["beach", "nature"], note: "A beach in Odisha about 90 km south where the sea goes out for kilometres at low tide." }
    ],
    wiki: "Digha"
  },
  {
    id: "chandannagar",
    name: "Chandannagar",
    native: "চন্দননগর",
    state: "west-bengal",
    lat: 22.8671, lng: 88.3674,
    idealDays: 1,
    bestTime: "October to February; Jagaddhatri Puja is in November",
    blurb: "Chandannagar was a French town on the Hooghly until 1950, and its riverside Strand, church and old French buildings still show it. Upriver and down are the old Dutch, Portuguese and Danish settlements, all within a short train or toto ride.",
    arrive: "Chandannagar station is about 45 minutes from Howrah by local train, and Kolkata's airport is about an hour and a half away by road.",
    getAround: "Walk the Strand, and use local trains and totos for Bandel, Chinsurah and Serampore.",
    attractions: [
      { name: "The Strand", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A riverside promenade lined with old buildings, best at sunset when the ferries cross." },
      { name: "Institut de Chandernagor and Museum", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Housed in the old Dupleix house, with French furniture, letters and objects from the colonial years." },
      { name: "Sacred Heart Church", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in 1884, with stained glass and a grotto behind it." },
      { name: "Patal Bari", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A house whose lowest floor sits down at the level of the river, where Tagore once stayed." },
      { name: "Nandadulal Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A chala-roofed temple from 1739, built by Indranarayan Roychoudhury, the merchant who worked for the French." },
      { name: "Hooghly Imambara", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "About 8 km north, with a clock tower you can climb for a view across the river." },
      { name: "Bandel Basilica", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the oldest churches in Bengal, first built by the Portuguese in 1599." },
      { name: "Chinsurah Dutch Cemetery", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Graves from the 1700s and 1800s, when Chinsurah was a Dutch trading post." },
      { name: "Hangseswari Temple, Bansberia", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A temple with thirteen lotus-bud spires, finished in 1814, about 12 km north." },
      { name: "Serampore's Danish town", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "About 15 km south, with William Carey's college and the restored St Olav's Church." }
    ],
    food: [
      { name: "Jolbhora sandesh", where: "Surya Kumar Modak, near the station", note: "The town claims this sandesh with syrup sealed inside was first made here." },
      { name: "Telebhaja and tea", where: "Stalls along the Strand", note: "Hot vegetable fritters in a paper cone, eaten by the river." },
      { name: "Coffee by the river", where: "Denmark Tavern, Serampore", note: "A Danish tavern from 1786, restored and now a cafe on the ghat." }
    ],
    experiences: [
      { name: "Jagaddhatri Puja lights", slot: "evening", hrs: 4, tags: ["art", "spiritual"], note: "Usually in November, when the town's light-makers put up the displays they also send all over India." },
      { name: "Ferry across the Hooghly", slot: "afternoon", hrs: 1, tags: ["nature", "heritage"], note: "Short ferries cross to the east bank for a few rupees and give the best view of the Strand." }
    ],
    dayTrips: [],
    wiki: "Chandannagar"
  },

  // Odisha (Konark, Raghurajpur and Pipili stay with Puri)

  {
    id: "bhubaneswar",
    name: "Bhubaneswar",
    native: "ଭୁବନେଶ୍ୱର",
    state: "odisha",
    lat: 20.2961, lng: 85.8245,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Bhubaneswar is Odisha's capital and an old temple town, with hundreds of carved sandstone temples around the Bindu Sagar tank in the old quarter. Jain caves, an Ashokan edict at Dhauli and two good museums fill the rest of a two-day stay.",
    arrive: "Biju Patnaik International Airport is in the city, and Bhubaneswar railway station has direct trains from most of India.",
    getAround: "Autos and app cabs are easy, and the Mo Bus city buses are cheap and reach Dhauli, Khandagiri and Nandankanan.",
    attractions: [
      { name: "Lingaraj Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Only Hindus may enter, but anyone can see the 11th-century tower from the viewing platform by the north wall." },
      { name: "Mukteswar Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small 10th-century temple with a carved stone arch at its gate, where a dance festival is held each January." },
      { name: "Parasurameswar Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "One of the oldest temples in the city, from the 7th century, right next to Mukteswar." },
      { name: "Rajarani Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 25, closed: null, note: "No deity inside, but the carved women and guardians on its walls are the best in town." },
      { name: "Brahmeswar Temple", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A 9th-century temple with four smaller shrines at the corners of its courtyard." },
      { name: "Vaital Deul", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Its barrel-shaped roof is unusual for Odisha, and the goddess inside is Chamunda." },
      { name: "Udayagiri and Khandagiri Caves", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 25, closed: null, note: "Rock-cut rooms for Jain monks from the 2nd century BCE, so look for the friezes of Rani Gumpha and Kharavela's inscription at Hathigumpha." },
      { name: "Dhauli Shanti Stupa", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Ashoka's rock edicts are carved near the Kalinga battlefield, with a white peace pagoda on the hill above." },
      { name: "Odisha State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 10, closed: "Monday", note: "Strong on palm-leaf manuscripts, Odia painting and old temple sculpture." },
      { name: "Odisha State Tribal Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Full-size village houses, dhokra, weapons and clothing from Odisha's 62 tribal communities." },
      { name: "Nandankanan Zoological Park", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 50, closed: "Monday", note: "Known for its white tigers and gharial breeding, and best early on a weekday." },
      { name: "Chausath Yogini Temple, Hirapur", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A small open-air circle of 64 yogini figures about 15 km out, one of very few left in India." }
    ],
    food: [
      { name: "Odia thali", where: "Dalma restaurants in the city", note: "Ask for dalma, santula, a fish besara and a sweet to finish." },
      { name: "Pakhala bhata", where: "Odia restaurants in summer", note: "Fermented rice in water with fried fish, badi and greens, eaten to beat the heat." },
      { name: "Ghugni and bara", where: "Breakfast carts across the city", note: "Spiced dried-pea curry ladled over lentil fritters, the city's morning fuel." }
    ],
    experiences: [
      { name: "Ekamra Walks in the old town", slot: "morning", hrs: 2.5, tags: ["heritage", "spiritual"], note: "Guided walks through the temple quarter around Bindu Sagar, run with the tourism department, so book ahead." },
      { name: "Light and sound show at Dhauli", slot: "evening", hrs: 1, tags: ["heritage"], note: "The story of the Kalinga war and Ashoka's change of heart, told after dark at the foot of the hill." }
    ],
    dayTrips: [
      { name: "Ratnagiri, Lalitgiri and Udayagiri", hrs: 9, tags: ["heritage", "spiritual"], note: "Buddhist monasteries and stupas about 100 km northeast, and Ratnagiri has the finest carved doorway and a good museum." }
    ],
    wiki: "Lingaraj Temple"
  },
  {
    id: "cuttack",
    name: "Cuttack",
    native: "କଟକ",
    state: "odisha",
    lat: 20.4625, lng: 85.8830,
    idealDays: 1,
    bestTime: "October to February; Bali Jatra is in November",
    blurb: "Cuttack is Odisha's old capital, a crowded city over a thousand years old on a strip of land between the Mahanadi and Kathajodi rivers. It's known for silver filigree, its Durga Puja and Bali Jatra, and the street food people drive over from Bhubaneswar for.",
    arrive: "Biju Patnaik International Airport in Bhubaneswar is about 30 km away, and Cuttack station is on the main Howrah to Chennai line.",
    getAround: "Autos and cycle-rickshaws handle the old city's lanes, and you need a cab for Dhabaleswar.",
    attractions: [
      { name: "Barabati Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Only the moat, a gate and the earthen mound remain of the 14th-century fort, next to the cricket stadium of the same name." },
      { name: "Netaji Birthplace Museum", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The family house in Oriya Bazar where Subhas Chandra Bose was born in 1897, with his letters and rooms kept as they were." },
      { name: "Qadam-e-Rasool", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A walled shrine holding a stone believed to bear the Prophet's footprint." },
      { name: "Cuttack Chandi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The temple of the city's guardian goddess, packed during Durga Puja." },
      { name: "Dhabaleswar Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Shiva temple on an island in the Mahanadi about 35 km away, reached by a long hanging bridge." },
      { name: "Odisha Maritime Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "In an old workshop at Jobra on the Mahanadi, on Odisha's sea trade with Southeast Asia." },
      { name: "Silver filigree workshops", hrs: 1.5, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Tarakasi, a GI-tagged silver wire craft, is made in small workshops in the old city, so ask a shopkeeper to point you to one." },
      { name: "Gadagadia Ghat", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Watch the sun go down over the wide Mahanadi from the bank where Bali Jatra is held." }
    ],
    food: [
      { name: "Dahibara aloodum", where: "Evening carts around Buxi Bazar and Chandni Chowk", note: "Soft lentil fritters in thin curd with spicy potato curry on top, Cuttack's own snack." },
      { name: "Thunka puri", where: "Stalls at Bali Jatra in November", note: "Huge puffed puris fried at the fair and eaten with ghugni." },
      { name: "Salepur rasagola", where: "Bikalananda Kar's shop, Salepur", note: "About 30 km away, the family shop known for Odisha's soft, brownish rasagola." }
    ],
    experiences: [
      { name: "Bali Jatra", slot: "any", hrs: 3, tags: ["heritage", "markets", "food"], note: "A huge fair on Kartik Purnima remembering the sailors who traded with Bali, and families float little paper boats at dawn." },
      { name: "Durga Puja silver pandals", slot: "any", hrs: 3, tags: ["art", "spiritual"], note: "Cuttack's pandals dress the goddess in silver filigree, and Chandni Chowk's is the best known." }
    ],
    dayTrips: [
      { name: "Ansupa Lake", hrs: 4, tags: ["nature"], note: "A horseshoe-shaped freshwater lake about 50 km west with boating and winter birds." }
    ],
    wiki: "Barabati Fort"
  },
  {
    id: "chilika",
    name: "Chilika Lake",
    native: "ଚିଲିକା",
    state: "odisha",
    lat: 19.7300, lng: 85.3600,
    idealDays: 2,
    bestTime: "November to February, when the migratory birds are in",
    blurb: "Chilika is Asia's largest brackish-water lagoon, a shallow, island-dotted lake along the coast south of Puri. In winter it holds lakhs of migratory birds, and Irrawaddy dolphins live near its mouth to the sea.",
    arrive: "Biju Patnaik International Airport in Bhubaneswar is about 100 km from Barkul, and Balugaon and Rambha stations are on the main Howrah to Chennai line.",
    getAround: "Each part of the lake has its own jetty, so pick one base among Satapada, Barkul and Rambha and hire boats from OTDC or the local boat associations.",
    attractions: [
      { name: "Mangalajodi wetland", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Men who once poached birds here now pole you through the reeds, so start at dawn in December or January." },
      { name: "Nalabana Bird Sanctuary", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "An island that goes under water in the monsoon and fills with ducks and waders in winter, reached by boat from Barkul or Balugaon." },
      { name: "Satapada and the sea mouth", hrs: 3, slot: "morning", tags: ["wildlife", "beach"], cost: 0, closed: null, note: "Boats look for Irrawaddy dolphins on the way to Rajhans, the sandbar where the lake meets the sea." },
      { name: "Kalijai Temple", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A goddess shrine on a small island, packed with pilgrims at Makar Sankranti." },
      { name: "Breakfast Island", hrs: 1.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A small island off Rambha with the ruins of a British-era bungalow." },
      { name: "Honeymoon Island", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Clear, shallow water near Rambha, a good stop to stretch your legs on a boat trip." },
      { name: "Sunset at Rambha jetty", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Hills on the western shore make Rambha the best spot for sunset over the lake." }
    ],
    food: [
      { name: "Chilika crab and prawn", where: "Dhabas along the highway at Balugaon and Barkul", note: "Mud crab and tiger prawn come straight off the lake, so ask for chingudi besara in mustard." },
      { name: "Fish curry and rice", where: "OTDC Panthanivas at Barkul and Rambha", note: "Simple, reliable lunches if you're out on the lake all day." }
    ],
    experiences: [
      { name: "Fishing village walk at Satapada", slot: "morning", hrs: 1, tags: ["heritage"], note: "Fishing families still work the lake with nets and small boats, so ask before taking photos." }
    ],
    dayTrips: [
      { name: "Rushikulya turtle nesting", hrs: 6, tags: ["wildlife", "beach"], note: "Olive ridley turtles nest in huge numbers at the river mouth south of Rambha in February and March, so go with the forest staff." }
    ],
    wiki: "Chilika Lake"
  },
  {
    id: "bhitarkanika",
    name: "Bhitarkanika",
    native: "ଭିତରକନିକା",
    state: "odisha",
    lat: 20.6667, lng: 86.8833,
    idealDays: 2,
    bestTime: "November to March; the park closes from May to July for crocodile breeding",
    blurb: "Bhitarkanika is a mangrove park in the delta of the Brahmani and Baitarani, home to the largest population of saltwater crocodiles in India. You see it by boat through narrow creeks, with monitor lizards on the banks, kingfishers overhead and spotted deer in the clearings.",
    arrive: "Biju Patnaik International Airport in Bhubaneswar is about 150 km away, and Bhadrak is the nearest main railway station, with the park entry at Khola or Gupti near Rajnagar.",
    getAround: "Boats are the only way in, so hire one with a forest guide at Khola or Gupti jetty and stay at Dangmal or Rajnagar.",
    attractions: [
      { name: "Creek boat safari", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Crocodiles bask on the mudbanks at low tide once the sun is up, so time your boat for the falling tide." },
      { name: "Dangmal crocodile centre", hrs: 1, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Where India's saltwater crocodile project began in 1975, with young crocodiles in the rearing ponds." },
      { name: "Dangmal nature trail", hrs: 1, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A short walking trail and watchtower for spotted deer, wild boar and water birds." },
      { name: "Bagagahana heronry", hrs: 1, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Herons, egrets, storks and cormorants nest here in huge colonies from the monsoon into early winter." },
      { name: "Habalikhati Beach", hrs: 2, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "A long, empty beach at the park's sea edge, with a forest camp and access by boat." },
      { name: "Ekakula Beach", hrs: 2, slot: "afternoon", tags: ["beach", "wildlife"], cost: 0, closed: null, note: "A remote sand spit where the river meets the sea and olive ridley turtles come ashore to nest." }
    ],
    food: [
      { name: "Prawn and crab curry", where: "Lodges at Dangmal and Rajnagar", note: "Meals are simple Odia rice plates, so ask what the day's catch is." },
      { name: "Rasabali", where: "Sweet shops near the Baladevjew temple, Kendrapara", note: "Fried chhena discs in thickened milk, first made as an offering at this temple on your way in." }
    ],
    experiences: [
      { name: "Kingfisher spotting in the creeks", slot: "morning", hrs: 2, tags: ["wildlife"], note: "Eight kingfisher species live here, so bring binoculars and ask the boatman to cut the engine in the narrow creeks." }
    ],
    dayTrips: [],
    wiki: "Bhitarkanika National Park"
  },
  {
    id: "gopalpur",
    name: "Gopalpur-on-Sea",
    native: "ଗୋପାଳପୁର",
    state: "odisha",
    lat: 19.2586, lng: 84.9052,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Gopalpur-on-Sea was a port for the Burma trade under the British, and today it's a sleepy beach town of fishing boats, a lighthouse and old seafront buildings. It's a quieter base than Puri, close to Berhampur's silk weavers and the hill temple of Tara Tarini.",
    arrive: "Berhampur (Brahmapur) station is about 16 km away on the Howrah to Chennai line, and Biju Patnaik International Airport in Bhubaneswar is about 170 km north.",
    getAround: "Autos run between Gopalpur and Berhampur, and a hired car makes sense for Tara Tarini and the beaches further along.",
    attractions: [
      { name: "Gopalpur Beach", hrs: 1.5, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "Fishing boats land at dawn at the north end, and the waves are rough, so swim with care." },
      { name: "Gopalpur Lighthouse", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 10, closed: null, note: "Climb up for views along the coast, but it usually opens to visitors only in the afternoon." },
      { name: "Old port buildings", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Crumbling warehouses and colonial bungalows from the port days still stand along the beach road." },
      { name: "Sonepur Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "Where the Bahuda river meets the sea near the Andhra border, about 30 km south." },
      { name: "Tara Tarini Temple", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shakti peeth on a hill above the Rushikulya about 30 km north, reached by steps or a ropeway." },
      { name: "Thakurani Temple, Berhampur", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The temple of Berhampur's goddess, whose Jatra every two years takes over the town." },
      { name: "Berhampur silk weavers", hrs: 1.5, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Berhampuri patta, a GI-tagged silk with temple borders, is woven in the old weavers' lanes of Berhampur." },
      { name: "Potagarh Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Ruins of an 18th-century fort near Ganjam town, about 40 km north, with old cannons in the grass." }
    ],
    food: [
      { name: "Fried pomfret and prawns", where: "Stalls along Gopalpur beach", note: "Fresh off the boats, so agree the price by weight before they fry it." },
      { name: "Kakara pitha", where: "Sweet shops in Berhampur", note: "Fried wheat cakes stuffed with coconut and jaggery, made for festivals." }
    ],
    experiences: [
      { name: "Sunrise with the fishing fleet", slot: "morning", hrs: 1, tags: ["beach", "heritage"], note: "Be on the sand by first light to watch the boats come in and the catch sorted on the beach." }
    ],
    dayTrips: [
      { name: "Taptapani hot springs", hrs: 5, tags: ["nature"], note: "Sulphur hot springs in the hills about 50 km west of Berhampur." }
    ],
    wiki: "Gopalpur-on-Sea"
  },
  {
    id: "koraput",
    name: "Koraput",
    native: "କୋରାପୁଟ",
    state: "odisha",
    lat: 18.8135, lng: 82.7123,
    idealDays: 3,
    bestTime: "October to February",
    blurb: "Koraput is a cool plateau town in Odisha's Eastern Ghats, home to Paroja, Gadaba, Bonda and other Adivasi communities, with paddy terraces, coffee and waterfalls all around. Weekly markets are where the region's life comes together, so plan your days around them and be a polite guest.",
    arrive: "Visakhapatnam Airport is about five hours away by road, and Koraput Junction has trains from Visakhapatnam and Bhubaneswar.",
    getAround: "Hire a car with a local driver who knows the market days, since distances are long and the ghat roads are slow.",
    attractions: [
      { name: "Sabara Srikhetra", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A hilltop Jagannath temple in town built to honour the Sabara roots of Jagannath worship." },
      { name: "COATS Tribal Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Run by the Council of Analytical Tribal Studies, with tools, ornaments and textiles, and a good first stop before the villages." },
      { name: "Deomali", hrs: 4, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Odisha's highest peak at about 1,670 metres, roughly 60 km away, with a short walk at the end." },
      { name: "Kolab Reservoir", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A big reservoir on the Kolab river near Jeypore, best at sunset." },
      { name: "Bagra Waterfall", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A wide, low waterfall on the Kolab near Jeypore, fullest after the monsoon." },
      { name: "Kotpad weavers", hrs: 1.5, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Kotpad cotton is dyed with the root bark of the aal tree, and you can watch it woven in Kotpad village near Jeypore." },
      { name: "Coffee estates around Koraput", hrs: 1, slot: "afternoon", tags: ["nature", "food"], cost: 0, closed: null, note: "Adivasi farmers grow shade coffee on the slopes around town, so ask locally about an estate visit." },
      { name: "Jeypore palace", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "The old royal palace is private, but its gate and walls are worth a look from the road." }
    ],
    food: [
      { name: "Mandia pej", where: "Weekly markets and roadside stalls", note: "A ragi gruel that's the daily staple in many hill villages, filling and cooling." },
      { name: "Bamboo shoot curry", where: "Small eateries in Jeypore", note: "Kardi, tender bamboo shoot, cooked sour and spicy, often with dried fish." }
    ],
    experiences: [
      { name: "A weekly haat", slot: "morning", hrs: 2, tags: ["markets", "heritage"], note: "Every area has its market day, so ask your driver which one is on, and buy something rather than just taking pictures." }
    ],
    dayTrips: [
      { name: "Duduma Falls", hrs: 6, tags: ["nature"], note: "A tall waterfall on the Machkund river about 90 km away on the Andhra border, seen from the road above." },
      { name: "Gupteswar Cave Temple", hrs: 6, tags: ["spiritual", "nature"], note: "A Shiva linga in a limestone cave about 60 km from Jeypore, up a flight of steps through forest." },
      { name: "Onukadelli Thursday market", hrs: 8, tags: ["markets", "heritage"], note: "Bonda people come down from their hills to this market on Thursdays, so leave early and ask before any photograph." }
    ],
    wiki: "Koraput"
  },
  {
    id: "sambalpur",
    name: "Sambalpur",
    native: "ସମ୍ବଲପୁର",
    state: "odisha",
    lat: 21.4669, lng: 83.9812,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Sambalpur is the main town of western Odisha, on the Mahanadi just below the Hirakud Dam, one of the longest earthen dams in the world. It's the home of Sambalpuri ikat and the Samaleswari temple, and the country around it has a leaning temple and a quiet wildlife sanctuary.",
    arrive: "Sambalpur Junction has direct trains from Bhubaneswar and Kolkata, and Jharsuguda's Veer Surendra Sai Airport is about 60 km away.",
    getAround: "Autos work in town, and a hired car covers Hirakud, Huma and Debrigarh.",
    attractions: [
      { name: "Hirakud Dam and Gandhi Minar", hrs: 2, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Climb the Gandhi Minar for the whole sweep of the reservoir, with Jawahar Minar at the other end." },
      { name: "Samaleswari Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The temple of the goddess the town is named after, crowded during Navratri." },
      { name: "Huma Leaning Temple", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Shiva temple on the Mahanadi about 25 km south that leans visibly, with big fish in the river that pilgrims feed." },
      { name: "Debrigarh Wildlife Sanctuary", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Dry forest on the reservoir's edge with gaur, sambar and winter birds, and a community-run nature camp to stay in." },
      { name: "Ghanteswari Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Thousands of bells hang around this goddess temple on the Mahanadi near Chiplima." },
      { name: "Cattle Island", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Cattle left behind when villages were flooded for the dam now live wild on this island, so go by boat with a local guide." },
      { name: "Sambalpuri weavers, Bargarh and Barpali", hrs: 2, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "The tie-and-dye bandha saris are woven in villages here, so ask to see the yarn being tied before it goes on the loom." }
    ],
    food: [
      { name: "Ghugni and bara", where: "Breakfast stalls in town", note: "Spicy pea curry with lentil fritters, the western Odisha way to start the day." },
      { name: "Reservoir fish curry", where: "Dhabas near Hirakud", note: "Freshwater fish from the reservoir in a mustard and tomato gravy." }
    ],
    experiences: [
      { name: "Dhanu Jatra at Bargarh", slot: "any", hrs: 4, tags: ["art", "heritage"], note: "Around January the whole town of Bargarh becomes the stage for the Krishna and Kansa story." },
      { name: "Nuakhai", slot: "morning", hrs: 2, tags: ["food", "heritage"], note: "The new-rice festival in August or September, when families eat the first rice of the season together." }
    ],
    dayTrips: [
      { name: "Pradhanpat Falls, Deogarh", hrs: 6, tags: ["nature"], note: "A waterfall on the hill above Deogarh town, about 90 km east." }
    ],
    wiki: "Hirakud Dam"
  },

  // Sikkim

  {
    id: "pelling",
    name: "Pelling",
    native: "पेलिङ",
    state: "sikkim",
    lat: 27.3000, lng: 88.2400,
    idealDays: 2,
    bestTime: "March to May and October to December",
    blurb: "Pelling is a small ridge town in west Sikkim with one of the closest views of Kanchenjunga you can get without trekking. Around it are some of Sikkim's oldest monasteries and the ruins of its second capital, Rabdentse.",
    arrive: "Pakyong Airport is about five hours away by road and Bagdogra about six, with New Jalpaiguri (NJP) the nearest major railway station.",
    getAround: "Shared jeeps link Pelling with Gyalshing and Yuksom, and a hired taxi covers the sights around the ridge in a day.",
    attractions: [
      { name: "Pemayangtse Monastery", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built around 1705, with a seven-tiered carved wooden model of Guru Rinpoche's heavenly palace on the top floor." },
      { name: "Rabdentse Ruins", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The second capital of the old Sikkim kingdom, a short forest walk from the road below Pemayangtse." },
      { name: "Sangachoeling Monastery", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "One of Sikkim's oldest, reached by a steep 40-minute walk up from Pelling." },
      { name: "Chenrezig statue and Pelling Skywalk", hrs: 1, slot: "afternoon", tags: ["spiritual", "adventure"], cost: 0, closed: null, note: "A glass-floored walkway leads out to a large statue of Chenrezig on the hill below Sangachoeling." },
      { name: "Khecheopalri Lake", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A lake sacred to Buddhists and Hindus about 30 km away, where birds are said to keep the surface clear of leaves." },
      { name: "Kanchenjunga Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A tall waterfall on the Yuksom road about 25 km away, fullest after the monsoon." },
      { name: "Rimbi Falls", hrs: 0.5, slot: "any", tags: ["nature"], cost: 0, closed: null, note: "A roadside waterfall on the way to Khecheopalri, with orange orchards nearby." },
      { name: "Singshore Bridge", hrs: 1.5, slot: "afternoon", tags: ["adventure", "nature"], cost: 0, closed: null, note: "A suspension bridge about 100 metres above a gorge near Uttarey, among the highest in Asia." },
      { name: "Darap village", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A Limbu village about 7 km down the road, with homestays and farm walks." }
    ],
    food: [
      { name: "Gundruk soup", where: "Homestays in Pelling and Darap", note: "Fermented, dried leafy greens in a sour soup, a Nepali staple in Sikkim." },
      { name: "Sisnu soup", where: "Village homestays", note: "Stinging nettle soup, and the cooking takes away the sting." }
    ],
    experiences: [
      { name: "Kanchenjunga at sunrise", slot: "morning", hrs: 1, tags: ["nature"], note: "From the helipad ground in Upper Pelling, the peak turns pink before 6 am in clear weather." }
    ],
    dayTrips: [
      { name: "Yuksom", hrs: 8, tags: ["heritage", "spiritual"], note: "Sikkim's first capital, where its first king was crowned at Norbugang in 1642, with Dubdi Monastery a short climb above." }
    ],
    wiki: "Pemayangtse Monastery"
  },
  {
    id: "lachung",
    name: "Lachung",
    native: "लाचुङ",
    state: "sikkim",
    lat: 27.6894, lng: 88.7439,
    idealDays: 2,
    bestTime: "April and May for rhododendrons, October to December for clear skies",
    blurb: "Lachung is a mountain village of wooden houses and apple orchards at about 2,700 metres in north Sikkim, run by its own traditional council, the Dzumsa. People come for Yumthang valley above it, which fills with rhododendrons in spring and snow in winter.",
    arrive: "Pakyong and Bagdogra airports and New Jalpaiguri (NJP) station all connect through Gangtok, which is about six to seven hours' drive from Lachung.",
    getAround: "Trips are sold as permit-plus-taxi packages from Gangtok, so check the permit rules and the road status before you go, since landslides close the road after heavy rain.",
    attractions: [
      { name: "Yumthang Valley", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A wide valley at about 3,500 metres, and drivers leave very early to beat the afternoon clouds." },
      { name: "Shingba Rhododendron Sanctuary", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "On the road to Yumthang, with many rhododendron species in flower in April and May." },
      { name: "Yumthang hot spring", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A sulphur spring in a small shed beside the Lachung river." },
      { name: "Zero Point (Yumesamdong)", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "About 25 km above Yumthang at over 4,500 metres, and it costs extra and depends on the road, so ask your driver." },
      { name: "Lachung Monastery", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Nyingma monastery on the slope above the village, with masked dances usually held in winter." },
      { name: "Bhim Nala Falls", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "One of the tallest roadside waterfalls in Sikkim, on the drive up from Chungthang." },
      { name: "Naga Falls", hrs: 0.5, slot: "any", tags: ["nature"], cost: 0, closed: null, note: "A waterfall on the road between Mangan and Chungthang, a good place to stretch your legs." }
    ],
    food: [
      { name: "Thukpa and butter tea", where: "Homestays in Lachung", note: "Most stays include meals, so you eat what the family cooks." },
      { name: "Lachung apples", where: "Roadside stalls in October and November", note: "Small, crisp apples from the village orchards, sold by the bag." }
    ],
    experiences: [
      { name: "Village walk across the Lachung river", slot: "morning", hrs: 1.5, tags: ["heritage", "nature"], note: "Walk through the wooden village and its orchards, and ask before you photograph people or homes." }
    ],
    dayTrips: [],
    wiki: "Yumthang Valley"
  },
  {
    id: "namchi",
    name: "Namchi",
    native: "नाम्ची",
    state: "sikkim",
    lat: 27.1667, lng: 88.3500,
    idealDays: 2,
    bestTime: "March to May and October to December",
    blurb: "Namchi is the main town of south Sikkim, built around two very large religious monuments on facing hills. Come for the Char Dham complex and the Guru Padmasambhava statue at Samdruptse, and stay for quiet walks on Tendong hill.",
    arrive: "Bagdogra Airport and New Jalpaiguri (NJP) station are both about four hours away, and Pakyong Airport is around three hours by road.",
    getAround: "Shared taxis leave from the Namchi stand, and one hired for the day covers Samdruptse, Char Dham and the rock garden.",
    attractions: [
      { name: "Char Dham (Siddheshwar Dham)", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Replicas of the four dhams and twelve jyotirlingas set around a 33-metre Shiva statue on Solophok hill." },
      { name: "Samdruptse", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A 45-metre statue of Guru Padmasambhava on the hill opposite Char Dham." },
      { name: "Namchi Rock Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Terraced flower gardens on the road up to Samdruptse, best in spring." },
      { name: "Ngadak Monastery", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old Nyingma monastery from the 1700s, damaged in the 2011 earthquake and rebuilt beside the old one." },
      { name: "Tendong Hill", hrs: 4, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "A forest walk of about 6 km each way from Damthang to a hilltop tower, on the hill Lepcha legend says saved them from a great flood." },
      { name: "Kitam Bird Sanctuary", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Sikkim's only bird sanctuary, low forest near Manpur that's best early in the morning." }
    ],
    food: [
      { name: "Kinema curry", where: "Local eateries in the main market", note: "Fermented soybean cooked with garlic and chilli, strong and good with rice." },
      { name: "Sel roti", where: "Stalls in the main market", note: "A ring-shaped rice bread, sweeter at festival time." }
    ],
    experiences: [
      { name: "Early morning at Samdruptse", slot: "morning", hrs: 1, tags: ["spiritual", "nature"], note: "Come early for soft light on the statue and the snow peaks behind it before the crowds arrive." }
    ],
    dayTrips: [],
    wiki: "Siddhesvara Dhaam"
  },
  {
    id: "ravangla",
    name: "Ravangla",
    native: "रावाङ्ला",
    state: "sikkim",
    lat: 27.3060, lng: 88.3640,
    idealDays: 2,
    bestTime: "March to May and September to December",
    blurb: "Ravangla is a small town on a saddle between Maenam hill and the Tendong ridge in south Sikkim, with wide views of the Kanchenjunga range. It's known for its Buddha Park, the monasteries at Ralang and the tea garden at Temi below it.",
    arrive: "Bagdogra Airport is about four to five hours away, Pakyong Airport about three, and New Jalpaiguri (NJP) is the nearest major railway station.",
    getAround: "Shared jeeps connect Ravangla with Namchi, Gangtok and Pelling, and a taxi is easiest for Ralang and Borong.",
    attractions: [
      { name: "Buddha Park (Tathagata Tsal)", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 50, closed: null, note: "A 40-metre Buddha on a terraced hill, built for the 2550th anniversary of the Buddha's birth." },
      { name: "Ralang Monastery", hrs: 1.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A large Kagyu monastery about 13 km away, with the much older Ralang Gompa a short walk down the road." },
      { name: "Borong hot springs", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Hot springs by the Rangit river below Borong village, busiest in winter." },
      { name: "Temi Tea Garden", hrs: 1.5, slot: "morning", tags: ["nature", "food"], cost: 0, closed: null, note: "Sikkim's only tea estate, on a slope about 20 km away, so walk the rows and buy at the estate shop." },
      { name: "Bon Monastery, Kewzing", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A monastery of the Bon faith, older than Buddhism in Tibet, where people walk around the shrine the opposite way." }
    ],
    food: [
      { name: "Temi tea", where: "The estate shop at Temi", note: "An orthodox black tea, lighter and more flowery in the first flush." },
      { name: "Tingmo with meat stew", where: "Small cafes around the Ravangla bazaar", note: "A soft steamed Tibetan bread that's made for dipping." }
    ],
    experiences: [
      { name: "Pang Lhabsol", slot: "morning", hrs: 3, tags: ["spiritual", "art"], note: "Usually in August or September, with masked warrior dances honouring Kanchenjunga as Sikkim's guardian." }
    ],
    dayTrips: [
      { name: "Maenam peak trek", hrs: 9, tags: ["adventure", "nature"], note: "About 12 km each way through oak and rhododendron forest in Maenam Wildlife Sanctuary, so carry food and go with a guide." }
    ],
    wiki: "Tathagata Tsal"
  },

  // Meghalaya

  {
    id: "sohra",
    name: "Sohra (Cherrapunji)",
    native: "Sohra",
    state: "meghalaya",
    lat: 25.2702, lng: 91.7323,
    idealDays: 2,
    bestTime: "October to May; June to September if you want to see the rain",
    blurb: "Sohra, still often called Cherrapunji, sits on a plateau edge where the Khasi hills drop straight down to the plains of Bangladesh. It's one of the wettest places on earth, so the waterfalls are huge in the monsoon and the views are clearest in winter.",
    arrive: "Shillong Airport at Umroi is about two hours away, Guwahati's Lokpriya Gopinath Bordoloi International Airport about three and a half, and Guwahati is the nearest major railway station.",
    getAround: "Hire a taxi from Shillong or your stay, and keep change handy, since most falls, caves and viewpoints charge a small village fee.",
    attractions: [
      { name: "Nohkalikai Falls", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "One of India's tallest plunge waterfalls, dropping into a green pool, with the viewpoint near the car park." },
      { name: "Mawsmai Cave", hrs: 1, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A short, lit limestone cave with a couple of tight squeezes, fine for children." },
      { name: "Arwah Cave", hrs: 1.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A longer cave with fossils in its rock, reached by a paved path along the cliff." },
      { name: "Seven Sisters Falls (Nohsngithiang)", hrs: 0.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Seven streams pour off the cliff side by side, and they light up when the sunset hits them." },
      { name: "Dainthlen Falls", hrs: 0.5, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Water runs over flat rock shelves before it drops, and Khasi legend says a giant serpent was killed here." },
      { name: "Wei Sawdong Falls", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A three-tier fall with a turquoise pool, down a steep, slippery path with bamboo ladders." },
      { name: "Mawkdok Dympep Valley viewpoint", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A deep valley view on the drive in from Shillong, with a zipline across it." },
      { name: "Garden of Caves, Laitmawsiang", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Caves, small falls and pools in a forest garden a few kilometres from town." },
      { name: "Ramakrishna Mission, Sohra", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Founded in 1931, with a museum on the cultures of the northeast." },
      { name: "Khoh Ramhah", hrs: 0.5, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A huge cone-shaped rock that Khasi stories call a giant's basket." },
      { name: "Thangkharang Park", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A cliff-edge park facing Kynrem Falls, with the Bangladesh plains below on clear days." }
    ],
    food: [
      { name: "Doh khlieh", where: "Khasi eateries in the Sohra market", note: "Boiled pork tossed with onion, ginger and green chilli." },
      { name: "Red tea and pukhlein", where: "Tea stalls by the road", note: "Pukhlein is a fried rice-flour cake sweetened with jaggery." },
      { name: "Sohra oranges", where: "Roadside stalls from November to January", note: "Small, sweet oranges from the slopes below the plateau." }
    ],
    experiences: [
      { name: "Monsoon cloud watching", slot: "any", hrs: 2, tags: ["nature"], note: "Get a cliff-edge homestay in July or August and watch the clouds rise straight up out of the valley." }
    ],
    dayTrips: [
      { name: "Mawsynram", hrs: 5, tags: ["nature", "spiritual"], note: "The village that competes with Sohra for the rainiest place on earth, with a cave at Mawjymbuin where a rock formation is worshipped as a Shiva linga." }
    ],
    wiki: "Nohkalikai Falls"
  },
  {
    id: "nongriat",
    name: "Nongriat",
    native: "Nongriat",
    state: "meghalaya",
    lat: 25.2480, lng: 91.6800,
    idealDays: 2,
    bestTime: "October to April; the steps are slippery in the monsoon",
    blurb: "Nongriat is a small Khasi village at the bottom of a deep valley below Sohra, reached only by about 3,500 steps down from Tyrna. The villagers have trained the roots of rubber fig trees into bridges over the streams, including the famous double-decker one.",
    arrive: "Shillong Airport at Umroi is about two and a half hours from Tyrna, Guwahati's airport about four, and Guwahati is the nearest major railway station.",
    getAround: "Take a taxi to Tyrna and walk down, since there's no road, so pack light and carry water.",
    attractions: [
      { name: "The Tyrna steps", hrs: 2, slot: "morning", tags: ["adventure"], cost: 0, closed: null, note: "Start early, since going down takes about an hour and a half and coming back up takes most people longer." },
      { name: "Ritymmen root bridge, Nongthymmai", hrs: 0.5, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A long single-span root bridge, a short detour from the main path." },
      { name: "Double-decker root bridge", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Two root bridges stacked over the Umshiang stream, and villagers are still training new roots, so don't climb on the young ones." },
      { name: "Natural pools below the bridge", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Cold, clear blue pools, but swim only where the villagers say it's safe." },
      { name: "Rainbow Falls", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "About 1.5 to 2 hours further on a rougher trail, with a rainbow over the pool on sunny late mornings." },
      { name: "Nongriat village", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A tiny village with a church and a few homestays, and staying a night lets you do Rainbow Falls without rushing." }
    ],
    food: [
      { name: "Homestay meals", where: "Homestays in Nongriat", note: "Rice, dal, potato and sometimes pork, cooked on a wood fire." },
      { name: "Tea and snacks on the steps", where: "Small shops along the path", note: "You can buy tea, biscuits and water on the way, so you don't need to carry much." }
    ],
    experiences: [
      { name: "How a root bridge is made", slot: "afternoon", hrs: 1, tags: ["heritage", "nature"], note: "Ask a villager to show you the hollow areca trunks used to guide young roots across a stream." }
    ],
    dayTrips: [],
    wiki: "Living root bridge"
  },
  {
    id: "mawlynnong",
    name: "Mawlynnong",
    native: "Mawlynnong",
    state: "meghalaya",
    lat: 25.2019, lng: 91.9160,
    idealDays: 1,
    bestTime: "October to May",
    blurb: "Mawlynnong is a Khasi village near the Bangladesh border, famous for keeping itself spotless, with bamboo bins on every path and flowers in front of every house. It's a lived-in village, not a museum, so walk quietly and follow the rules the community has put up.",
    arrive: "Shillong Airport at Umroi is about three hours away, Guwahati's airport about five, and Guwahati is the nearest major railway station.",
    getAround: "Everything is on foot once you're there, so hire a car from Shillong and combine it with Dawki.",
    attractions: [
      { name: "Mawlynnong village walk", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The paths are lined with flowers and bamboo bins, so stay on them and don't pick anything." },
      { name: "Riwai living root bridge", hrs: 1, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A single-decker root bridge a short walk below Riwai village, about 2 km away." },
      { name: "Sky View", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A bamboo tower built around a tree, looking out over the plains of Bangladesh on clear days." },
      { name: "Balancing Rock", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A big boulder resting on a small stone, a short walk from the village." },
      { name: "Church of the Epiphany", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The village's old church, and Sunday is for worship, so keep visits quiet then." }
    ],
    food: [
      { name: "Khasi rice meal", where: "Homestays and small eateries in the village", note: "Rice with pork or chicken, dal and a pickle, simple and filling." },
      { name: "Pineapples", where: "Roadside stalls on the Pynursla road", note: "The border slopes grow small, sweet pineapples in summer." }
    ],
    experiences: [
      { name: "A night in a bamboo homestay", slot: "any", hrs: 2, tags: ["heritage"], note: "Day-trippers leave by late afternoon, and staying over lets you see the village calm and empty." }
    ],
    dayTrips: [],
    wiki: "Mawlynnong"
  },
  {
    id: "dawki",
    name: "Dawki",
    native: "Dawki",
    state: "meghalaya",
    lat: 25.1860, lng: 92.0200,
    idealDays: 1,
    bestTime: "November to April; the river turns muddy in the monsoon",
    blurb: "Dawki is a border town on the Umngot river, where the water runs so clear in winter that the boats seem to float on air. Bangladesh's Tamabil crossing is just down the road, and the village of Shnongpdeng upstream is the quieter place to stay.",
    arrive: "Shillong Airport at Umroi is about three hours away, and Guwahati is the nearest major airport and railway station.",
    getAround: "Hire a taxi from Shillong, and since boats are hired per boat at the riverbank, share one if you're a small group.",
    attractions: [
      { name: "Umngot river boat ride", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Go before 11 am, when the light shows the riverbed best and the boats are fewer." },
      { name: "Shnongpdeng", hrs: 3, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Upstream from Dawki, with snorkelling, cliff jumping and riverside camping run by the village." },
      { name: "Dawki suspension bridge", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A British-era bridge from 1932 over the Umngot, still carrying lorries to the border." },
      { name: "Dawki-Tamabil border", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "You can see the border gate and the trucks waiting to cross, so carry ID." },
      { name: "Borhill Falls", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A waterfall right on the border near Dawki that falls on the Indian side and flows into Bangladesh." },
      { name: "Krang Suri Falls", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A blue pool under a curtain of water in the Jaintia hills about 25 km away, and you must wear a life jacket to swim." }
    ],
    food: [
      { name: "River fish fry", where: "Stalls at Shnongpdeng", note: "Fresh river fish fried with chilli, so ask what's in the day's catch." },
      { name: "Tungtap", where: "Eateries in Dawki market", note: "A strong dry-fish chutney eaten in small amounts with rice." }
    ],
    experiences: [
      { name: "Riverside camping at Shnongpdeng", slot: "any", hrs: 3, tags: ["nature", "adventure"], note: "The village runs tents and fire pits on the river shingle, so book through a homestay there." }
    ],
    dayTrips: [
      { name: "Nartiang monoliths", hrs: 8, tags: ["heritage"], note: "The tallest standing stones in the Jaintia hills, set up by the old Jaintia kings, about 80 km away." }
    ],
    wiki: "Umngot River"
  },

  // Assam

  {
    id: "guwahati",
    name: "Guwahati",
    native: "গুৱাহাটী",
    state: "assam",
    lat: 26.1445, lng: 91.7362,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Guwahati is the gateway to the northeast, a busy, hilly city spread along the south bank of the Brahmaputra. It's worth two days for Kamakhya, the river and a proper Assamese meal before you head on.",
    arrive: "Lokpriya Gopinath Bordoloi International Airport is about 20 km west of the city, and Guwahati railway station is in the centre at Paltan Bazaar.",
    getAround: "App cabs and shared autos cover the city, and ferries cross the river from Uzan Bazaar and Fancy Bazaar ghats.",
    attractions: [
      { name: "Kamakhya Temple", hrs: 2.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the most important Shakti temples, and the general queue can take hours, so go at dawn or pay for the faster line." },
      { name: "Umananda Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Shiva temple on Peacock Island in the middle of the Brahmaputra, reached by ferry from Uzan Bazaar." },
      { name: "Assam State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Ahom-era sculpture, old manuscripts and a walk-through village section, by Dighalipukhuri tank." },
      { name: "Srimanta Sankaradeva Kalakshetra", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A cultural complex with a museum, an artists' village and performances when there's one on." },
      { name: "Basistha Ashram", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A temple by three streams on the city's southern edge, said to be where the sage Vasishtha lived." },
      { name: "Navagraha Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A temple to the nine planets on Chitrachal hill, once a centre for astronomy." },
      { name: "Fancy Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "The old trading district for cloth, mekhela chadors and street snacks." },
      { name: "Deepor Beel", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A big wetland on the city's west edge with winter ducks and greater adjutant storks." },
      { name: "Sualkuchi", hrs: 3, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "A weaving town about 30 km away where most homes have a loom making muga and pat silk." }
    ],
    food: [
      { name: "Assamese thali", where: "Restaurants around Silpukhuri and GS Road", note: "Look for khar, a duck or pigeon curry and masor tenga, with a few pitikas on the side." },
      { name: "Jolpan", where: "Assamese breakfast places in Uzan Bazaar", note: "Flattened or puffed rice with curd and jaggery, the old Assamese breakfast." },
      { name: "Tamul paan", where: "Shops on every street corner", note: "Raw areca nut with betel leaf and lime, strong stuff and a sign of welcome in Assam." }
    ],
    experiences: [
      { name: "Sunset cruise on the Brahmaputra", slot: "evening", hrs: 2, tags: ["nature"], note: "Boats leave from near Uzan Bazaar in the late afternoon, and some include dinner." },
      { name: "Ambubachi Mela", slot: "any", hrs: 3, tags: ["spiritual"], note: "Held at Kamakhya in June, when the temple shuts for three days and sadhus arrive from across India." }
    ],
    dayTrips: [
      { name: "Pobitora Wildlife Sanctuary", hrs: 6, tags: ["wildlife"], note: "Rhinos packed into a small park about 50 km east, a shorter and cheaper safari than Kaziranga." },
      { name: "Hajo", hrs: 4, tags: ["spiritual", "heritage"], note: "A pilgrim town about 30 km away with the Hayagriva Madhava temple and the Poa Mecca mosque on neighbouring hills." },
      { name: "Madan Kamdev", hrs: 4, tags: ["heritage", "art"], note: "Ruins of carved temples from around the 10th to 12th centuries, about 35 km north." },
      { name: "Chandubi Lake", hrs: 6, tags: ["nature"], note: "A lake formed by the 1897 earthquake about 60 km away, quiet in winter." }
    ],
    wiki: "Kamakhya Temple"
  },
  {
    id: "majuli",
    name: "Majuli",
    native: "মাজুলী",
    state: "assam",
    lat: 26.9500, lng: 94.1700,
    idealDays: 3,
    bestTime: "October to March; Raas is in November",
    blurb: "Majuli is a large river island in the Brahmaputra and the centre of Assam's Vaishnavite satras, monasteries founded by followers of Srimanta Sankaradeva. It's also home to Mising villages on stilts, and the island is shrinking as the river eats its banks.",
    arrive: "Jorhat Airport is about 20 km from Nimati Ghat, Jorhat Town is the nearest railway station, and ferries cross from Nimati Ghat to Kamalabari in about an hour.",
    getAround: "Rent a bicycle or scooter at Garamur or Kamalabari, since the island is flat and the satras are spread out.",
    attractions: [
      { name: "Uttar Kamalabari Satra", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "The monks here keep Sattriya dance and music alive, so ask whether there's a practice on." },
      { name: "Auniati Satra", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Founded in the 1650s, with a museum of old brass, ivory and gifts from the Ahom kings." },
      { name: "Dakhinpat Satra", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the oldest satras on the island, known for its Raas celebrations." },
      { name: "Garamur Satra", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Keeps old Ahom-era weapons, including cannons, in its compound." },
      { name: "Samaguri Satra", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "The mask-making satra, where bamboo and clay masks are made for bhaona plays, and you can buy one direct." },
      { name: "Salmora", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Potters here shape clay by hand without a wheel, and boat builders work by the river." },
      { name: "Mising villages", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Stilt houses and looms weaving mirizen shawls, so go with someone from the village and ask before photos." },
      { name: "Sunset over the Brahmaputra", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Watch the sun drop over the sandbars from the riverbank near Kamalabari ghat." }
    ],
    food: [
      { name: "Mising thali with apong", where: "Homestays in Garamur", note: "Apong is the rice beer Mising families brew, best with fish or pork." },
      { name: "Purang apin", where: "Mising homestays", note: "Rice wrapped in leaves and boiled, eaten with smoked fish or pork." }
    ],
    experiences: [
      { name: "Raas Leela", slot: "any", hrs: 3, tags: ["art", "spiritual"], note: "Three nights of Krishna plays in November, with satra monks and villagers in the roles." },
      { name: "Sattriya practice at a satra", slot: "afternoon", hrs: 1.5, tags: ["art", "spiritual"], note: "Ask politely at Uttar Kamalabari whether you can sit in, and leave a donation." },
      { name: "Cycling between satras", slot: "morning", hrs: 3, tags: ["heritage", "nature"], note: "Flat roads through paddy and wetland link the satras, so carry water and a map." }
    ],
    dayTrips: [],
    wiki: "Majuli"
  },
  {
    id: "sivasagar",
    name: "Sivasagar",
    native: "শিৱসাগৰ",
    state: "assam",
    lat: 26.9826, lng: 94.6425,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Sivasagar was the seat of the Ahom kingdom, which ruled Assam for about 600 years, and its brick palaces and huge tanks still stand around the town. It's the place to understand Assam's own royal history, about 60 km from Jorhat.",
    arrive: "Jorhat Airport is about 60 km away and Dibrugarh Airport about 80 km, and Simaluguri Junction is the main railway station nearby.",
    getAround: "Autos and e-rickshaws cover the town, and a hired car is best for Charaideo and Garhgaon.",
    attractions: [
      { name: "Rang Ghar", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "A two-storey royal pavilion from the 1740s, built for watching buffalo fights and Bihu games, with a roof shaped like an upturned boat." },
      { name: "Talatal Ghar", hrs: 1, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "An Ahom palace with floors above ground you can walk, and lower levels that are sealed despite the tunnel stories." },
      { name: "Kareng Ghar, Garhgaon", hrs: 1, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "A four-storey palace about 15 km east, at the earlier capital of Garhgaon." },
      { name: "Shivadol", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the tallest Shiva temples in India, built in 1734 by Queen Ambika on the edge of the town tank." },
      { name: "Joysagar tank and Joydol", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A huge man-made tank dug in the 1690s by Rudra Singha in memory of his mother Joymoti." },
      { name: "Charaideo Moidams", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Burial mounds of Ahom kings and queens on rolling hills, a UNESCO World Heritage Site since 2024." },
      { name: "Tai Ahom Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small museum by the Sivasagar tank with Ahom manuscripts, weapons and dress." },
      { name: "Ajan Pir Dargah", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The shrine of the Sufi saint Azan Fakir, who wrote zikir songs in Assamese, at Saraguri Chapori by the river." },
      { name: "Namdang Stone Bridge", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A bridge cut from a single rock in 1703 that still carries highway traffic." }
    ],
    food: [
      { name: "Khar", where: "Assamese restaurants in town", note: "A mild dish cooked with water filtered through burnt banana peel, eaten at the start of a meal." },
      { name: "Pork with lai xak", where: "Local eateries", note: "Pork cooked with bitter mustard greens, a common Upper Assam dish." }
    ],
    experiences: [
      { name: "Me-Dam-Me-Phi", slot: "morning", hrs: 2, tags: ["heritage", "spiritual"], note: "Ahom families honour their ancestors on 31 January, with public rites at Charaideo and in town." },
      { name: "Rongali Bihu", slot: "any", hrs: 3, tags: ["art", "heritage"], note: "Mid-April brings Bihu dance, songs and games, with big gatherings near Rang Ghar." }
    ],
    dayTrips: [],
    wiki: "Rang Ghar"
  },
  {
    id: "tezpur",
    name: "Tezpur",
    native: "তেজপুৰ",
    state: "assam",
    lat: 26.6338, lng: 92.8000,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Tezpur is a green, easygoing town on the north bank of the Brahmaputra, tied in legend to the love story of Usha and Aniruddha. Temple ruins, hilltop parks and a fine river view make it a good stop on the way to Arunachal or Nameri.",
    arrive: "Tezpur's Salonibari Airport has a few flights, Guwahati's airport is about four hours away, and Rangapara North Junction is the main railway station nearby.",
    getAround: "Autos and cycle-rickshaws in town, and a car for Nameri, Orang and Bhalukpong.",
    attractions: [
      { name: "Agnigarh", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A hill park with sculptures of the Usha-Aniruddha legend and a sunset view over the Brahmaputra and the Kolia Bhomora bridge." },
      { name: "Mahabhairab Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Shiva temple on a hillock with a large stone linga, linked to the legendary king Banasura." },
      { name: "Da Parbatia", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A carved stone doorframe from around the 6th century, among the oldest pieces of temple art found in Assam." },
      { name: "Bamuni Hills", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Ruins of 9th and 10th-century temples on a low hill, with carved panels lying where they fell." },
      { name: "Chitralekha Udyan (Cole Park)", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A town park with a lake and two big carved stone pillars from ancient temples." },
      { name: "Bhairabi Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A goddess temple at the edge of town, tied in local legend to Usha's worship." }
    ],
    food: [
      { name: "Tezpur litchi", where: "Roadside stalls in late May and June", note: "GI-tagged litchis, juicy with small seeds, best bought from the growers." },
      { name: "Fish thali", where: "Small hotels in the main market", note: "Rice with masor tenga, a fried fish and a small bowl of khar." }
    ],
    experiences: [
      { name: "Rongali Bihu in Tezpur", slot: "any", hrs: 3, tags: ["art"], note: "Mid-April brings dance stages and fairs across town, so ask where the husori singers are going next." }
    ],
    dayTrips: [
      { name: "Nameri National Park", hrs: 8, tags: ["wildlife", "adventure"], note: "About 35 km north on the Jia Bhoroli, where you can walk with a forest guard, raft the river and look for white-winged wood ducks." },
      { name: "Orang National Park", hrs: 7, tags: ["wildlife"], note: "A smaller rhino park on the Brahmaputra's north bank, about 30 km west." },
      { name: "Bhalukpong", hrs: 5, tags: ["nature"], note: "The Assam-Arunachal border town on the Kameng river about 55 km away, so check the permit rules before crossing." }
    ],
    wiki: "Agnigarh"
  },
  {
    id: "manas",
    name: "Manas",
    native: "মানাহ",
    state: "assam",
    lat: 26.6600, lng: 90.9800,
    idealDays: 2,
    bestTime: "November to April; the park closes in the monsoon",
    blurb: "Manas National Park sits on the Bhutan border at the foot of the Himalaya, a UNESCO World Heritage Site of grassland and forest along the Manas river. It's wilder and far less visited than Kaziranga, and its recovery after years of conflict is one of India's real conservation stories.",
    arrive: "Guwahati's Lokpriya Gopinath Bordoloi International Airport is about three and a half hours away, and Barpeta Road is the nearest railway station, about 20 km from Bansbari.",
    getAround: "Stay near Bansbari and book jeeps through your lodge or the range office, since there's no public transport inside the park.",
    attractions: [
      { name: "Bansbari to Mathanguri jeep safari", hrs: 4, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "The main route runs through grassland and forest to the river, so look for wild buffalo, elephants and capped langurs." },
      { name: "Mathanguri", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The forest lodge on the Manas river, with the Bhutan hills just across the water." },
      { name: "Bhuyanpara range safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "The eastern range is quieter, with open grassland for hog deer and Bengal floricans." },
      { name: "Rafting on the Beki", hrs: 2, slot: "afternoon", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Gentle rafting along the park edge arranged by local ecotourism groups, outside the monsoon." },
      { name: "Bodo weaving villages", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Bodo weavers make aronai scarves and dokhona on home looms, so buy straight from them." }
    ],
    food: [
      { name: "Pork with narzi", where: "Homestays near Bansbari", note: "Narzi is dried jute leaf, cooked with pork into a bitter, smoky Bodo dish." },
      { name: "Onla", where: "Homestays near Bansbari", note: "A thick Bodo curry made with ground rice, often with chicken or pork." }
    ],
    experiences: [
      { name: "Stay with an ecotourism group", slot: "any", hrs: 2, tags: ["wildlife", "heritage"], note: "Several groups near Bansbari were started by former poachers who now help guard the park, so staying with them puts money where it helps." },
      { name: "Bagurumba dance", slot: "any", hrs: 1, tags: ["art"], note: "The Bodo women's butterfly dance, which homestays can arrange with a day's notice." }
    ],
    dayTrips: [],
    wiki: "Manas National Park"
  },

  // Arunachal Pradesh

  {
    id: "tawang",
    name: "Tawang",
    native: "རྟ་དབང་",
    state: "arunachal-pradesh",
    lat: 27.5860, lng: 91.8590,
    idealDays: 3,
    bestTime: "March to June and September to November; snow can close Sela Pass in winter",
    blurb: "Tawang is a Monpa town at about 3,000 metres, built around a 17th-century monastery that is the largest in India. Getting here means crossing Sela Pass at over 4,100 metres, and the high lakes and war memorials around town make it worth three or four days.",
    arrive: "Tezpur's Salonibari Airport and Rangapara North station are a long two-day drive away, usually broken at Dirang, so check the permit rules before you go.",
    getAround: "Hire a taxi in Tawang for the lakes and memorials, and shared Sumos run back down to Bomdila and Tezpur.",
    attractions: [
      { name: "Tawang Monastery", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Founded in 1681, with hundreds of monks, a library of old texts and an 8-metre gilded Buddha." },
      { name: "Urgelling Monastery", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The birthplace of the 6th Dalai Lama, Tsangyang Gyatso, a short drive below town." },
      { name: "Gyangong Ani Gompa", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A nunnery on a ridge above town, with wide views over the valley." },
      { name: "Tawang War Memorial", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A stupa-shaped memorial with the names of soldiers killed in the 1962 war." },
      { name: "Giant Buddha statue", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A large seated Buddha on a hill across from the monastery." },
      { name: "Tawang Craft Centre", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Watch Monpa carpets, wooden masks and bowls being made, and buy from the workshop." },
      { name: "Sela Pass and Sela Lake", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "On the drive in at over 4,100 metres, so stop for tea but don't run around, the air is thin." },
      { name: "Jaswant Garh War Memorial", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Remembers Rifleman Jaswant Singh Rawat, who held his post here in 1962, and the army serves visitors tea." },
      { name: "Nuranang Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A 100-metre waterfall near Jang, about 40 km before Tawang." }
    ],
    food: [
      { name: "Zan", where: "Homestays and Monpa kitchens", note: "A thick millet or maize porridge eaten with a meat or vegetable stew." },
      { name: "Thukpa and momos", where: "Eateries in the old market", note: "The standard warm-up after a cold morning at the lakes." },
      { name: "Butter tea", where: "Homestays and monastery canteens", note: "Salty and buttery, and it really does help in the cold." }
    ],
    experiences: [
      { name: "Light and sound show at the War Memorial", slot: "evening", hrs: 1, tags: ["heritage"], note: "Tells the story of the 1962 fighting around Tawang, with tickets sold at the memorial." },
      { name: "Torgya festival", slot: "any", hrs: 3, tags: ["spiritual", "art"], note: "Masked cham dances in the monastery courtyard in January, dated by the Monpa calendar." }
    ],
    dayTrips: [
      { name: "Madhuri Lake and PT Tso", hrs: 8, tags: ["nature"], note: "High lakes on the Bum La road, where the army controls access, so arrange it through your hotel and check the permit rules." },
      { name: "Bum La Pass", hrs: 8, tags: ["adventure", "heritage"], note: "The India-China border pass at about 4,600 metres, which needs army permission arranged a day ahead in Tawang." }
    ],
    wiki: "Tawang Monastery"
  },
  {
    id: "ziro",
    name: "Ziro",
    native: "Ziro",
    state: "arunachal-pradesh",
    lat: 27.5450, lng: 93.8270,
    idealDays: 2,
    bestTime: "March to October; late September for the music festival",
    blurb: "Ziro is a high, flat valley of rice fields and pine hills, home of the Apatani people. Their way of farming fish and rice in the same fields is studied around the world, and the Ziro Festival of Music brings in a young crowd each September.",
    arrive: "Donyi Polo Airport at Hollongi near Itanagar is about four to five hours away, and Naharlagun is the nearest railway station, so check the permit rules before you go.",
    getAround: "Walk or cycle between the Apatani villages, and hire a car for Talley Valley and Kile Pakho.",
    attractions: [
      { name: "Hong village", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "One of the largest Apatani villages, best seen with a local guide, and never photograph elders' face tattoos without asking." },
      { name: "Hija and Bamin Michi villages", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Smaller villages of bamboo houses, with lapang platforms and tall babo poles in the lanes." },
      { name: "The paddy fields", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Walk the bunds between fields where fish swim among the rice, green in summer and gold before harvest." },
      { name: "Kile Pakho", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A ridge with a view over the whole valley and, on clear days, the snow peaks." },
      { name: "Talley Valley Wildlife Sanctuary", hrs: 4, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "Forest and grassland about 30 km away, where you need forest permission and a guide." },
      { name: "Meghna Cave Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A cave temple on a hillside down a long flight of steps." },
      { name: "Siddheshwar Nath Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A very large natural Shiva linga found in the Kardo forest in 2004." }
    ],
    food: [
      { name: "Pike pila", where: "Apatani homestays", note: "A sharp Apatani pickle of pork fat, bamboo shoot and chilli." },
      { name: "Apong", where: "Homestays in Hong and Hija", note: "A mild rice beer offered as hospitality, and it's fine to say no politely." },
      { name: "Kiwi wine", where: "Shops in Hapoli", note: "Naara Aaba is made in Ziro from the valley's own kiwis." }
    ],
    experiences: [
      { name: "Ziro Festival of Music", slot: "any", hrs: 4, tags: ["art"], note: "Four days of independent music in a field in the valley in late September, so book your stay early." },
      { name: "Dree festival", slot: "any", hrs: 3, tags: ["heritage", "spiritual"], note: "Held on 5 July to pray for a good harvest, with rituals and shared meals." }
    ],
    dayTrips: [],
    wiki: "Ziro"
  },
  {
    id: "dirang",
    name: "Dirang",
    native: "दिरांग",
    state: "arunachal-pradesh",
    lat: 27.3584, lng: 92.2409,
    idealDays: 2,
    bestTime: "March to June and September to November; November to February for cranes in Sangti",
    blurb: "Dirang is a Monpa valley town on the road to Tawang, lower and warmer than Tawang, with an old stone village, hot springs and apple and kiwi orchards. It's the usual night stop on the drive up, but it deserves a full day of its own.",
    arrive: "Tezpur's Salonibari Airport is about seven hours away by road, and Rangapara North is the nearest major railway station, so check the permit rules before you go.",
    getAround: "Hire a local taxi, since Dirang Dzong, the hot springs and Sangti valley are all within about 15 km.",
    attractions: [
      { name: "Dirang Dzong", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "An old fortified village of stone and timber houses that people still live in." },
      { name: "Kalachakra Gompa", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old monastery above Dirang Dzong with Kalachakra murals." },
      { name: "Thupsung Dhargyeling Monastery", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A large monastery above the market with a good view down the valley." },
      { name: "Dirang hot springs", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Sulphur pools by the river a short drive from town that locals swear by for aches." },
      { name: "National Research Centre on Yak", hrs: 1, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A research farm on high-pasture yak herding, so ask at the gate if you can look around." },
      { name: "Sangti Valley", hrs: 2, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A wide valley about 10 km away where black-necked cranes winter on the riverbed." },
      { name: "Kiwi and apple orchards", hrs: 1, slot: "afternoon", tags: ["nature", "food"], cost: 0, closed: null, note: "Orchards around the valley sell kiwis from October and apples in late summer." }
    ],
    food: [
      { name: "Khura", where: "Homestays in Dirang", note: "A Monpa buckwheat pancake, eaten with chilli and cheese." },
      { name: "Chhurpi", where: "Shops in the market", note: "Hard, dried yak cheese to chew on during the long drive." }
    ],
    experiences: [
      { name: "Monpa dinner at a homestay", slot: "any", hrs: 1.5, tags: ["food", "heritage"], note: "Ask in the afternoon and most homestays will cook khura, thukpa and chilli with cheese." }
    ],
    dayTrips: [
      { name: "Mandala Top", hrs: 6, tags: ["nature", "spiritual"], note: "A high meadow ringed by 108 stupas, about 40 km away and snowbound in winter." },
      { name: "Thembang", hrs: 5, tags: ["heritage"], note: "An old fortified Monpa village on a hilltop, now run as community tourism." }
    ],
    wiki: "Dirang"
  },
  {
    id: "itanagar",
    name: "Itanagar",
    native: "ईटानगर",
    state: "arunachal-pradesh",
    lat: 27.0844, lng: 93.6053,
    idealDays: 1,
    bestTime: "October to April",
    blurb: "Itanagar is Arunachal's capital, a young hill city spread along the Senki valley, named after the brick ruins of the medieval Ita Fort. It's mostly a starting point for the rest of the state, but a day here covers the fort, the museum and a Buddhist temple blessed by the Dalai Lama.",
    arrive: "Donyi Polo Airport at Hollongi is about 15 km away, and Naharlagun station has trains from Guwahati, so check the permit rules before you go.",
    getAround: "Shared Sumos and taxis link Itanagar and Naharlagun, and a car hired for the day covers the sights.",
    attractions: [
      { name: "Ita Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Brick walls from around the 14th or 15th century that wind through the trees on a hill in town." },
      { name: "Jawaharlal Nehru State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A good primer on the state's many tribes, with dress, tools, masks and finds from Malinithan." },
      { name: "Buddhist Gompa", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A yellow-roofed Tibetan-style temple on a hill, consecrated by the Dalai Lama." },
      { name: "Ganga Lake (Gyakar Sinyi)", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A green lake in forest about 6 km out, quiet enough for a walk or a boat." },
      { name: "Polo Park", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A hilltop park on Rono hill with a view over the city at sunset." }
    ],
    food: [
      { name: "Smoked pork with bamboo shoot", where: "Local eateries in Itanagar and Naharlagun", note: "Smoky, sour and often very hot." },
      { name: "Lukter", where: "Local markets", note: "Dried smoked meat with king chilli, where a little goes a long way." }
    ],
    experiences: [
      { name: "Nyokum festival", slot: "any", hrs: 3, tags: ["heritage", "spiritual"], note: "The Nyishi festival in late February, with dances in open grounds across the city." }
    ],
    dayTrips: [],
    wiki: "Ita Fort"
  },

  // Nagaland

  {
    id: "kohima",
    name: "Kohima",
    native: "Kewhira",
    state: "nagaland",
    lat: 25.6751, lng: 94.1086,
    idealDays: 3,
    bestTime: "October to May; 1 to 10 December for Hornbill, June and July for the Dzukou lilies",
    blurb: "Kohima is Nagaland's hill capital, where one of the hardest battles of the Second World War was fought in 1944, partly across a tennis court. It's the base for the Hornbill Festival at Kisama in December and the climb to Dzukou Valley.",
    arrive: "Dimapur Airport and Dimapur railway station are about three hours away by road, so check the permit rules before you go.",
    getAround: "Taxis and shared Sumos cover the town, and a car is easiest for Khonoma and Kisama, but note that much of the town shuts on Sunday for church.",
    attractions: [
      { name: "Kohima War Cemetery", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Laid out on the slope where the battle was fought, with the tennis court lines marked and the 'When you go home' epitaph." },
      { name: "Kisama Heritage Village", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Model morungs of every Naga tribe, which come alive during the Hornbill Festival." },
      { name: "Khonoma", hrs: 3, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "An Angami village about 20 km away that banned hunting to protect its forest, so hire a village guide." },
      { name: "Nagaland State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Naga dress, carved log drums and models of each tribe's village." },
      { name: "Mary Help of Christians Cathedral", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A big cathedral on Aradura hill with a huge carved wooden crucifix." },
      { name: "Kohima local market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Silkworms, river snails, smoked meat and king chillies, the start of every Naga kitchen." }
    ],
    food: [
      { name: "Smoked pork with axone", where: "Naga eateries in the town centre", note: "Axone is fermented soybean, strong-smelling and very good with pork." },
      { name: "Galho", where: "Small Naga eateries", note: "A rice porridge with greens and meat, Naga comfort food." },
      { name: "King chilli chutney", where: "Every Naga table", note: "Made with raja mircha, one of the hottest chillies in the world, so try a crumb first." }
    ],
    experiences: [
      { name: "Hornbill Festival", slot: "morning", hrs: 4, tags: ["heritage", "art", "food"], note: "From 1 to 10 December at Kisama, with every tribe's dances, food and music, so book rooms months ahead." }
    ],
    dayTrips: [
      { name: "Dzukou Valley", hrs: 10, tags: ["adventure", "nature"], note: "A high valley on the Manipur border, three to four hours' walk up from Viswema or Zakhama, and better as an overnight at the rest house." },
      { name: "Touphema", hrs: 5, tags: ["heritage"], note: "A community-run village about 40 km away with traditional huts you can stay in." },
      { name: "Japfu Peak", hrs: 8, tags: ["adventure", "nature"], note: "Nagaland's second-highest peak, with a giant rhododendron tree on the way up, best climbed with a guide." }
    ],
    wiki: "Kohima War Cemetery"
  },
  {
    id: "mon",
    name: "Mon",
    native: "Mon",
    state: "nagaland",
    lat: 26.7500, lng: 95.1000,
    idealDays: 2,
    bestTime: "October to April; the Aoleang festival is in early April",
    blurb: "Mon is the home of the Konyak Nagas, whose few remaining tattooed elders remember the headhunting days that ended in the 1960s. It's remote and the roads are rough, and most people come for Longwa, where the chief's house sits on the India-Myanmar border.",
    arrive: "Dibrugarh Airport is about five hours away by road through Sonari, and Simaluguri Junction in Assam is the nearest big railway station, so check the permit rules before you go.",
    getAround: "Hire a car with a local driver, since the road to Longwa is slow, and take a Konyak guide in the villages.",
    attractions: [
      { name: "Longwa village", hrs: 3, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The Angh's house sits half in India and half in Myanmar, so ask permission before entering and be ready to pay a small fee for photos." },
      { name: "Shangnyu village", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Its Angh's house holds a large carved wooden panel of human and animal figures." },
      { name: "Chui village", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An Angh's village close to Mon town, with log drums and morungs." },
      { name: "Mon town market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Konyak beadwork, daos and fresh produce, busiest in the morning." },
      { name: "Veda Peak", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A hill near Longwa looking over both countries, so ask in Longwa about the path." }
    ],
    food: [
      { name: "Pork with bamboo shoot", where: "Homestays in Longwa and Mon", note: "Cooked with fermented bamboo shoot and dried chilli, often over an open fire." },
      { name: "Rice beer", where: "Homestays", note: "Ask before you drink, since some households and churches are strict about it." }
    ],
    experiences: [
      { name: "Aoleang Monyu", slot: "any", hrs: 4, tags: ["heritage", "art"], note: "The Konyak spring festival in the first week of April, with songs and dances in every village." },
      { name: "A night with a Longwa family", slot: "any", hrs: 3, tags: ["heritage"], note: "A homestay lets you hear the village's stories first hand, with a guide to help with Konyak." }
    ],
    dayTrips: [],
    wiki: "Longwa"
  },
  {
    id: "dimapur",
    name: "Dimapur",
    native: "Dimapur",
    state: "nagaland",
    lat: 25.9063, lng: 93.7276,
    idealDays: 1,
    bestTime: "October to April",
    blurb: "Dimapur is Nagaland's only flat city and its trading hub, with the state's airport and main railway station. It was once the capital of the Dimasa Kachari kingdom, whose carved stone pillars still stand in the middle of town.",
    arrive: "Dimapur Airport is about 5 km from town, and Dimapur railway station is on the main line from Guwahati, so check the permit rules before you go.",
    getAround: "Autos and taxis cover the town, and a car is best for Triple Falls and Diezephe.",
    attractions: [
      { name: "Kachari Ruins", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Mushroom-topped stone pillars from the Dimasa Kachari capital, in a small park by the main road." },
      { name: "Diezephe Craft Village", hrs: 1.5, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "A crafts village about 13 km out with bamboo, cane and weaving workshops." },
      { name: "Triple Falls, Seithekima", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Three falls on a hillside about 15 km away, with a stiff climb to the top." },
      { name: "Hong Kong Market", hrs: 1, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "A crowded market of imported shoes, clothes and electronics." },
      { name: "New Market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Smoked meat, dried fish, fermented bamboo shoot and live snails, the Naga pantry in one place." }
    ],
    food: [
      { name: "Naga thali", where: "Naga eateries in town", note: "Rice, smoked pork, a boiled vegetable and a sharp king chilli chutney." },
      { name: "Anishi with pork", where: "Ao kitchens in Dimapur", note: "Fermented, dried yam leaves cooked with smoked pork, an Ao Naga dish." }
    ],
    experiences: [
      { name: "Shopping for Naga shawls", slot: "afternoon", hrs: 1.5, tags: ["art", "markets"], note: "Each tribe's shawl has its own pattern, so ask the seller which one you're looking at." }
    ],
    dayTrips: [],
    wiki: "Kachari Ruins"
  },

  // Manipur

  {
    id: "imphal",
    name: "Imphal",
    native: "ꯏꯝꯐꯥꯜ",
    state: "manipur",
    lat: 24.8170, lng: 93.9368,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Imphal is Manipur's capital, in a wide valley ringed by hills, where modern polo was born before the British took it home. It has what is called the oldest polo ground in the world and a huge market run entirely by women.",
    arrive: "Bir Tikendrajit International Airport is about 8 km from the centre, and Dimapur is the nearest major railway station, so check the permit rules and the current travel advice before you go.",
    getAround: "Autos and shared taxis work in town, and ask locally before travelling out to the hill districts.",
    attractions: [
      { name: "Ima Keithel", hrs: 1.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Thousands of women traders sell fish, vegetables and phanek cloth here, and only married women hold stalls." },
      { name: "Kangla Fort", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The old seat of the Manipuri kings, with the rebuilt Kangla Sha guardian statues and shrines still in use." },
      { name: "Shree Govindajee Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The royal Vaishnav temple next to the old palace, where the evening aarti comes with drums and sankirtan." },
      { name: "Mapal Kangjeibung", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The polo ground in the city centre where matches are still played on small Manipur ponies." },
      { name: "Manipur State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Includes a royal boat, Manipuri dress and ritual objects." },
      { name: "Imphal War Cemetery", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Kept by the Commonwealth War Graves Commission for soldiers killed in the 1944 battles." },
      { name: "Andro village", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A village about 25 km east where women still make pottery by hand, with a cultural complex of tribal houses." },
      { name: "Red Hill (Lokpaching)", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A war memorial on the hill where Japanese and British forces fought in 1944, about 16 km south." },
      { name: "Khongjom War Memorial", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Marks the Anglo-Manipur war of 1891, about 36 km south." }
    ],
    food: [
      { name: "Eromba", where: "Meitei eateries in town", note: "Boiled vegetables mashed with fermented fish and chilli." },
      { name: "Singju", where: "Stalls near Ima Keithel", note: "A crunchy salad of cabbage, lotus stem and herbs with roasted gram flour." },
      { name: "Chak-hao kheer", where: "Restaurants and homes at festival time", note: "A purple, nutty pudding of Manipuri black rice." }
    ],
    experiences: [
      { name: "Manipuri Raas Leela", slot: "any", hrs: 2, tags: ["art", "spiritual"], note: "Performed at Govindajee and other temples on festival nights, so ask what's on that week." },
      { name: "A polo match", slot: "afternoon", hrs: 2, tags: ["heritage"], note: "Local tournaments are played on Manipur ponies, and the Sangai Festival in November usually has matches." }
    ],
    dayTrips: [],
    wiki: "Kangla Fort"
  },
  {
    id: "loktak",
    name: "Loktak Lake and Moirang",
    native: "ꯂꯣꯛꯇꯥꯛ",
    state: "manipur",
    lat: 24.5000, lng: 93.7700,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Loktak is the largest freshwater lake in the northeast, covered in phumdis, floating mats of soil and plants that fishing families live and work on. On its southern edge, Keibul Lamjao is the only floating national park in the world and the last home of the sangai deer.",
    arrive: "Bir Tikendrajit International Airport in Imphal is about 45 km away, and Dimapur is the nearest major railway station, so check the permit rules before you go.",
    getAround: "Hire a car from Imphal for the day, and local boats from Sendra and Thanga take you out on the lake.",
    attractions: [
      { name: "Sendra Island", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small hill on the lake with a cafe and the best view of the phumdis." },
      { name: "Keibul Lamjao National Park", hrs: 2.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Watch for sangai from the hilltop tower at dawn over a park that floats and sinks with the seasons." },
      { name: "INA Memorial Complex, Moirang", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Where the INA flag was raised on Indian soil in 1944, with a museum of letters and photographs." },
      { name: "Ebudhou Thangjing Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The temple of Moirang's guardian deity and the centre of its Lai Haraoba festival." },
      { name: "Boat ride from Thanga", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Fishermen paddle you past the round phumdi fish pens called athaphums." },
      { name: "Takmu Water Sports Complex", hrs: 1, slot: "afternoon", tags: ["adventure"], cost: 0, closed: null, note: "Kayaking and boating on the lake near Moirang." }
    ],
    food: [
      { name: "Lake fish curry", where: "Small eateries in Moirang", note: "Fish from Loktak cooked with herbs and very little oil." },
      { name: "Kangshoi", where: "Eateries and homes around the lake", note: "A light stew of seasonal vegetables and dried fish." }
    ],
    experiences: [
      { name: "Sunset over the phumdis from Sendra", slot: "evening", hrs: 1, tags: ["nature"], note: "Stay until the light drops behind the hills and the boats head home." },
      { name: "Lai Haraoba at Moirang", slot: "any", hrs: 3, tags: ["spiritual", "art"], note: "The festival of the gods, usually around April or May, with ritual dances that tell the creation story." }
    ],
    dayTrips: [],
    wiki: "Loktak Lake"
  },

  // Mizoram

  {
    id: "aizawl",
    name: "Aizawl",
    native: "Aizawl",
    state: "mizoram",
    lat: 23.7271, lng: 92.7176,
    idealDays: 2,
    bestTime: "October to March; early March for Chapchar Kut",
    blurb: "Aizawl is Mizoram's capital, a city of houses stacked down steep ridges at around 1,100 metres, where traffic queues patiently and nobody honks. It's a churchgoing, quiet place, so plan around Sunday, when almost everything closes.",
    arrive: "Lengpui Airport is about 30 km away, and Sairang, about 20 km out, is the nearest railway station, so check the permit rules before you go.",
    getAround: "Taxis and two-wheeler taxis climb the steep roads, and walking between levels means a lot of stairs.",
    attractions: [
      { name: "Solomon's Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A big white church at Kidron Vale on the city's edge, run by a local Christian group." },
      { name: "Durtlang Hills", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The hills north of the city with a long view down over Aizawl." },
      { name: "Bara Bazar", hrs: 1.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "The main market for Mizo puan cloth, dried fish and hill produce." },
      { name: "Mizoram State Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Mizo dress, weapons and a gallery on the days of the village chiefs." },
      { name: "Falkawn Mizo Heritage Village", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Rebuilt traditional houses, including a chief's house and a zawlbuk bachelors' dormitory, about 20 km out." }
    ],
    food: [
      { name: "Bai", where: "Mizo eateries around Bara Bazar", note: "A mild stew of greens, bamboo shoot and a little pork, eaten with rice at almost every meal." },
      { name: "Sawhchiar", where: "Local eateries", note: "Rice cooked thick with chicken or pork, Mizo comfort food." },
      { name: "Vawksa rep", where: "Mizo eateries", note: "Smoked pork, often cooked with mustard greens." }
    ],
    experiences: [
      { name: "Chapchar Kut", slot: "morning", hrs: 4, tags: ["art", "heritage"], note: "The spring festival in early March, with the Cheraw bamboo dance in the city's open grounds." },
      { name: "Sunday church singing", slot: "morning", hrs: 2, tags: ["spiritual", "art"], note: "Visitors are welcome at Sunday services, and Mizo choirs are known across the northeast." }
    ],
    dayTrips: [
      { name: "Reiek", hrs: 5, tags: ["nature", "heritage"], note: "A hill about 30 km away with a model Mizo village and a ridge walk with long views on clear days." },
      { name: "Hmuifang", hrs: 5, tags: ["nature"], note: "A forested hill about 50 km south, kept wild since the days of the chiefs." },
      { name: "Tamdil Lake", hrs: 6, tags: ["nature"], note: "A lake ringed by forest about 85 km away, near Saitual." }
    ],
    wiki: "Aizawl"
  },
  {
    id: "champhai",
    name: "Champhai",
    native: "Champhai",
    state: "mizoram",
    lat: 23.4700, lng: 93.3300,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Champhai is a border town above a wide rice valley near Myanmar, the flattest stretch of land in Mizoram and its main rice bowl. The ridges around it hold old Mizo legends, carved memorial stones and the deep forest of Murlen.",
    arrive: "Lengpui Airport near Aizawl is about seven to eight hours away by road, and Sairang near Aizawl is the nearest railway station, so check the permit rules before you go.",
    getAround: "Shared Sumos run from Aizawl, and a local taxi is best for Murlen and the border.",
    attractions: [
      { name: "Champhai valley rice fields", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Walk out into the paddy that fills the valley floor, green in summer and gold in October." },
      { name: "Lianchhiari Lunglen Tlang", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A cliff named after Lianchhiari, a chief's daughter in a Mizo love story, who is said to have gazed from here over the valley." },
      { name: "Mura Puk", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Caves tied to the Mizo legend of Mura, a giant bird that preyed on villagers." },
      { name: "Zokhawthar", hrs: 2, slot: "afternoon", tags: ["markets", "heritage"], cost: 0, closed: null, note: "The border town on the Tiau river about 25 km east, with a market of goods from Myanmar, so ask locally whether the crossing is open." },
      { name: "Murlen National Park", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Dense forest about 50 km away where little sunlight reaches the floor in places, so go early with a forest guide." }
    ],
    food: [
      { name: "Champhai rice with bai", where: "Homestays and eateries in town", note: "The valley's own rice with a simple stew of greens and pork." },
      { name: "Smoked meat", where: "Champhai market", note: "Strips of smoked pork or beef hang in the market, and locals cook them with greens." }
    ],
    experiences: [
      { name: "Grape country", slot: "afternoon", hrs: 1, tags: ["food"], note: "Champhai district grows the grapes for Mizoram's Zawlaidi wine, so ask at the market in the summer harvest." }
    ],
    dayTrips: [
      { name: "Vangchhia and Lianpui", hrs: 9, tags: ["heritage"], note: "Two megalithic sites in the district with rows of carved memorial stones, and Vangchhia's is protected by the ASI." }
    ],
    wiki: "Champhai"
  },

  // Tripura

  {
    id: "agartala",
    name: "Agartala",
    native: "আগরতলা",
    state: "tripura",
    lat: 23.8315, lng: 91.2868,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Agartala is Tripura's capital, a flat, easygoing city a few kilometres from the Bangladesh border, built around the white Ujjayanta Palace of the Manikya kings. Bengali and Tripuri life run side by side here, with bamboo crafts, old temples and a lake palace an hour's drive south.",
    arrive: "Maharaja Bir Bikram Airport is about 12 km from the centre, and Agartala railway station has trains from Guwahati and Kolkata.",
    getAround: "Autos and e-rickshaws in the city, and a hired car for Sepahijala, Neermahal and Unakoti.",
    attractions: [
      { name: "Ujjayanta Palace", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 20, closed: "Monday", note: "Built in 1901 by Maharaja Radha Kishore Manikya and now the state museum, on Tripura's tribes and royal past." },
      { name: "Jagannath Bari Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "An orange temple on a pond beside Ujjayanta Palace, so come for the evening aarti." },
      { name: "Heritage Park", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A garden with miniature models of Tripura's monuments, including Unakoti and Neermahal." },
      { name: "Chaturdasha Devata Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The temple of the fourteen deities in Old Agartala, centre of the Kharchi Puja in July." },
      { name: "Akhaura border ceremony", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "A short flag-lowering ceremony at the Bangladesh border at sunset, about 3 km from the palace." },
      { name: "Sepahijala Wildlife Sanctuary", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "About 25 km away, known for Phayre's leaf monkeys with white rings round their eyes, and a clouded leopard enclosure." },
      { name: "Purbasha emporium", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "The state crafts shop for bamboo and cane work, risa cloth and handloom." }
    ],
    food: [
      { name: "Tripuri thali", where: "Tripuri restaurants in the city", note: "Expect berma, a dried fermented fish, in most dishes, and ask for chakhwi, a bamboo shoot stew." },
      { name: "Wahan mosdeng", where: "Tripuri eateries", note: "Grilled pork tossed with onion and green chilli." },
      { name: "Queen pineapple", where: "Markets in summer", note: "Small, very sweet GI-tagged pineapples grown in the state." }
    ],
    experiences: [
      { name: "Kharchi Puja", slot: "any", hrs: 3, tags: ["spiritual", "heritage"], note: "A week-long festival in July at the Chaturdasha Devata temple, with a fair around Old Agartala." },
      { name: "Hojagiri dance", slot: "any", hrs: 1, tags: ["art"], note: "Reang women dance balancing pots and lamps, so ask the tourism office about performances." }
    ],
    dayTrips: [
      { name: "Unakoti", hrs: 10, tags: ["heritage", "art", "spiritual"], note: "Huge rock carvings of Shiva and other gods in a forest gorge about 170 km north, so leave very early or stay a night in Kailashahar." }
    ],
    wiki: "Ujjayanta Palace"
  },
  {
    id: "udaipur-tripura",
    name: "Udaipur and Neermahal",
    native: "উদয়পুর",
    state: "tripura",
    lat: 23.5333, lng: 91.4833,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Udaipur is Tripura's old royal capital and temple town, known for its many lakes, about 55 km south of Agartala. Near it are the water palace of Neermahal in Rudrasagar lake and the cliff carvings of Chabimura on the Gomati river.",
    arrive: "Maharaja Bir Bikram Airport in Agartala is about 60 km away, and Udaipur Tripura station is on the line from Agartala to Sabroom.",
    getAround: "Hire a car or auto for the day, and take the boat to Neermahal from the Rudrasagar jetty at Melaghar.",
    attractions: [
      { name: "Tripura Sundari Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Shakti peeth from 1501, also called Matabari, on a small hill said to be shaped like a tortoise's back." },
      { name: "Neermahal", hrs: 2.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A summer palace built in the 1930s in the middle of Rudrasagar lake, reached by boat." },
      { name: "Neermahal light and sound show", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Held after dark on the lakeside, so check the timings at the jetty." },
      { name: "Rudrasagar Lake birds", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Migratory ducks rest on the lake in winter, best seen early from the Melaghar side." },
      { name: "Bhubaneswari Temple", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A 17th-century temple by the Gomati that Tagore used as the setting for his play Bisarjan." },
      { name: "Gunabati temples", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Three brick temples from the 1660s, named after a Manikya queen." },
      { name: "Chabimura", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Huge carvings of Durga and other gods on the cliffs of the Gomati, seen from a boat in a narrow gorge." }
    ],
    food: [
      { name: "Matabari peda", where: "Sweet shops at the Tripura Sundari temple", note: "Thick milk sweets sold as prasad and packed in boxes to carry home." },
      { name: "Lake fish curry", where: "Eateries at Melaghar", note: "Fresh fish from Rudrasagar cooked Bengali style in mustard." }
    ],
    experiences: [
      { name: "Neermahal Water Festival", slot: "any", hrs: 3, tags: ["art", "heritage"], note: "Boat races and cultural shows on Rudrasagar, usually held around August." },
      { name: "Diwali fair at Tripura Sundari", slot: "any", hrs: 3, tags: ["spiritual", "markets"], note: "A big fair fills the temple grounds over Diwali, so expect large crowds." }
    ],
    dayTrips: [
      { name: "Pilak", hrs: 6, tags: ["heritage", "art"], note: "Hindu and Buddhist terracotta and stone sculpture from around the 8th to 12th centuries near Belonia, about 60 km south." }
    ],
    wiki: "Neermahal"
  },

  // Andaman and Nicobar Islands (Sri Vijaya Puram and Swaraj Dweep are in DH.destinations)

  {
    id: "neil-island",
    name: "Shaheed Dweep (Neil Island)",
    native: "शहीद द्वीप",
    state: "andaman-nicobar",
    lat: 11.8330, lng: 93.0330,
    idealDays: 2,
    bestTime: "November to April",
    blurb: "Shaheed Dweep, still called Neil Island by most people, is a small, flat island of farms and beaches south of Swaraj Dweep, easy to cycle end to end in a morning. It's quieter than Havelock, with shallow coral right off its beaches and the best sunsets at Laxmanpur.",
    arrive: "Fly into Veer Savarkar International Airport in Sri Vijaya Puram, then take a ferry of about one and a half to two hours, since there is no railway.",
    getAround: "Rent a bicycle or scooter near the jetty, or take autos at fixed fares to each beach.",
    attractions: [
      { name: "Natural Bridge", hrs: 1, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "A rock arch you can only reach at low tide, so check the tide table and wear shoes for the sharp coral." },
      { name: "Laxmanpur Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A long curve of white sand facing west, where everyone gathers for sunset." },
      { name: "Bharatpur Beach", hrs: 2, slot: "morning", tags: ["beach", "adventure"], cost: 0, closed: null, note: "Next to the jetty, with calm water, glass-bottom boats and snorkelling over the reef." },
      { name: "Sitapur Beach", hrs: 1, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "At the eastern tip of the island, best at sunrise." },
      { name: "Ramnagar Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "A quiet beach with coral close to shore, so ask about currents before you snorkel." },
      { name: "Neil Kendra market", hrs: 1, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "The small market near the jetty for fruit, snacks and coconut water." }
    ],
    food: [
      { name: "Fish curry and rice", where: "Small restaurants near Neil Kendra", note: "Simple Bengali-style plates cooked by the settler families who farm the island." },
      { name: "Island fruit", where: "Farm stalls along the roads", note: "Neil grows bananas, coconuts and vegetables for the other islands, so buy them fresh." }
    ],
    experiences: [
      { name: "Try dive off Neil", slot: "morning", hrs: 3, tags: ["adventure", "beach"], note: "Dive schools run beginner dives on reefs close to shore, so book a day ahead." },
      { name: "Cycling the island", slot: "morning", hrs: 2, tags: ["nature"], note: "Flat roads run through paddy and banana fields, so start early before the heat." }
    ],
    dayTrips: [],
    wiki: "Shaheed Dweep"
  },
  {
    id: "baratang",
    name: "Baratang",
    native: "बाराटांग",
    state: "andaman-nicobar",
    lat: 12.1000, lng: 92.7500,
    idealDays: 1,
    bestTime: "November to April",
    blurb: "Baratang is a forested island north of Sri Vijaya Puram, reached by road through the Jarawa Tribal Reserve and a vehicle ferry across the Middle Strait. People come for its limestone caves, mud volcanoes and the parrots that roost on a mangrove island at dusk.",
    arrive: "Veer Savarkar International Airport in Sri Vijaya Puram is about 100 km away by road, with set crossing times through the reserve, and there is no railway.",
    getAround: "Most people come on a day tour that includes the boat to the caves, and in the Jarawa reserve you must not stop, film or offer anything to anyone.",
    attractions: [
      { name: "Mangrove creek boat ride", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Speedboats leave Nilambur jetty for a half-hour run through tunnels of mangrove." },
      { name: "Limestone Caves", hrs: 1.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A short walk through village fields from the boat landing to caves full of stalactites, so carry a torch." },
      { name: "Mud Volcano", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Small cones of bubbling grey mud a short drive from the jetty, and it's modest, so keep expectations low." },
      { name: "Parrot Island", hrs: 1.5, slot: "evening", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "At sunset thousands of parrots fly in to roost on this mangrove island, so you need to stay the night to see it." },
      { name: "Baludera Beach", hrs: 1, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A quiet curved beach with shade, but don't swim, since saltwater crocodiles live in these waters." }
    ],
    food: [
      { name: "Fish thali", where: "Dhabas near Nilambur jetty", note: "Rice, dal and fish curry for the tour groups, so eat early before they run out." },
      { name: "Puri sabzi", where: "Stalls at the Jirkatang check post", note: "The wait at the check post is long, so breakfast here is part of the routine." }
    ],
    experiences: [
      { name: "A night on Baratang", slot: "any", hrs: 2, tags: ["nature"], note: "Stay at one of the small lodges to see Parrot Island at dusk and reach the caves before the day tours." }
    ],
    dayTrips: [
      { name: "Rangat and Dhaninallah", hrs: 6, tags: ["nature", "beach"], note: "Further north, a raised boardwalk through mangroves to the beach, and turtle nesting at Cuthbert Bay in season." }
    ],
    wiki: "Baratang Island"
  },
  {
    id: "diglipur",
    name: "Diglipur",
    native: "डिगलीपुर",
    state: "andaman-nicobar",
    lat: 13.2700, lng: 92.9700,
    idealDays: 3,
    bestTime: "December to April",
    blurb: "Diglipur is the far north of the Andamans, a farming town about 300 km from Sri Vijaya Puram with the islands' highest peak and some of their emptiest beaches. Turtles nest at Kalipur in winter, and Ross and Smith islands are joined by a white sandbar.",
    arrive: "Veer Savarkar International Airport in Sri Vijaya Puram is a full day's drive away, or an overnight government ferry to Aerial Bay, and there is no railway.",
    getAround: "Hire a car or scooter in Diglipur, and buy the forest passes for Ross and Smith and Saddle Peak before you set out.",
    attractions: [
      { name: "Ross and Smith Islands", hrs: 4, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "Twin islands joined by a sandbar, with boats and forest passes from Aerial Bay jetty." },
      { name: "Kalipur Beach turtle nesting", hrs: 2, slot: "any", tags: ["wildlife", "beach"], cost: 0, closed: null, note: "Leatherback, green, hawksbill and olive ridley turtles nest here from December to April, so go with the forest staff at night and keep lights off." },
      { name: "Lamiya Bay Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Rocks worn into odd shapes and a clear view of the sunset, near the start of the Saddle Peak trail." },
      { name: "Ramnagar Beach", hrs: 1.5, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A long, quiet beach south of town where turtles also come ashore." },
      { name: "Alfred Caves", hrs: 3, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Limestone caves reached by a muddy forest trek, so go with a local guide." },
      { name: "Diglipur mud volcano", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small active mud volcano in the countryside near Shyamnagar." }
    ],
    food: [
      { name: "Bengali fish curry and rice", where: "Hotels in Diglipur bazaar", note: "The town was settled by Bengali families, and the food follows." },
      { name: "Mud crab curry", where: "Lodges near Kalipur", note: "Ask a day ahead, since crab is cooked to order." }
    ],
    experiences: [
      { name: "Snorkelling off Ross and Smith", slot: "morning", hrs: 2, tags: ["adventure", "beach"], note: "The water by the sandbar is calm and clear, so bring your own mask, since rentals are scarce." }
    ],
    dayTrips: [
      { name: "Saddle Peak trek", hrs: 9, tags: ["adventure", "nature"], note: "The Andamans' highest point at 732 metres, a steep forest trail from Lamiya Bay that takes most of a day." }
    ],
    wiki: "Ross and Smith Islands"
  }

]);
