// Cities and towns of central India: Madhya Pradesh and Chhattisgarh.
// Same shape as DH.destinations so the planner can use them.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free or not known.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([
  // Madhya Pradesh
  {
    id: "indore",
    name: "Indore",
    native: "इंदौर",
    state: "madhya-pradesh",
    lat: 22.7196, lng: 75.8577,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Indore is Madhya Pradesh's business city, grown around the Holkar palace at Rajwada and known all over India for how seriously it eats. Mornings start with poha and jalebi at Chhappan Dukan, and nights end late at Sarafa, where the gold and silver lane turns into a food street once the shops shut.",
    arrive: "Devi Ahilyabai Holkar Airport is about 8 km west of the centre, and most trains stop at Indore Junction, next to Sarwate bus stand.",
    getAround: "Autos and app cabs are everywhere, the iBus runs along AB Road, and the old city between Rajwada, Sarafa and the chhatris is best done on foot.",
    attractions: [
      { name: "Rajwada", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The seven-storey gateway palace of the Holkars is stone on the lower floors and wood above, and the garden in front has a statue of Devi Ahilyabai." },
      { name: "Lal Bagh Palace", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: "Monday", note: "The iron gates were cast in England as a copy of Buckingham Palace's, and inside you walk through the Holkars' ballroom, darbar hall and banquet rooms." },
      { name: "Kanch Mandir", hrs: 0.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Every wall, pillar and ceiling of this Jain temple in Itwaria Bazaar is covered in mirror and glass work, paid for by the cotton baron Sir Seth Hukumchand." },
      { name: "Krishnapura Chhatris", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Domed cenotaphs of the Holkar family on the bank of the Khan river, a ten-minute walk from Rajwada, so do them together." },
      { name: "Central Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Go for the Parmar-era stone sculptures from Hinglajgarh, some of the finest medieval carving in Malwa." },
      { name: "Khajrana Ganesh Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Devotees draw an upside-down swastik on the back wall when they make a wish, and come back to set it straight once it comes true." },
      { name: "Bada Ganpati", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The Ganesh here is about 25 feet tall, built in the late 1800s from brick, lime, jaggery and soil brought from holy places." },
      { name: "Annapurna Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Four life-size stone elephants stand at the gate, and the tower was modelled on the Meenakshi temple in Madurai." },
      { name: "Sarafa Bazaar", hrs: 2, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "Stalls set up only after the gold and silver shops close around 9 pm, so come hungry and stay past 11." },
      { name: "Chhappan Dukan", hrs: 1, slot: "morning", tags: ["food"], cost: 0, closed: null, note: "Fifty-six shops on one strip in New Palasia; come at breakfast for poha and jalebi, and again in the evening for Johny Hot Dog's egg benjo." },
      { name: "Gandhi Hall", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built in 1904 as King Edward Hall, a cream Indo-Gothic town hall with a four-faced clock tower." }
    ],
    food: [
      { name: "Poha and jalebi", where: "Chhappan Dukan, New Palasia", note: "The poha is steamed soft and topped with sev, onion and jeeravan masala, and the jalebi comes straight out of the pan." },
      { name: "Dahi vada", where: "Joshi Dahi Bada House, Sarafa", note: "The owner flips each plate in the air before adding the masala, which is half the reason people queue." },
      { name: "Bhutte ka kees", where: "Sarafa Bazaar", note: "Grated corn cooked in milk and ghee with green chilli, finished with coconut and a squeeze of lemon." },
      { name: "Garadu", where: "Sarafa Bazaar, winter only", note: "Fried cubes of purple yam dusted with jeeravan, sold from about November to February." }
    ],
    experiences: [
      { name: "Old city walk from Rajwada", slot: "morning", hrs: 2, tags: ["heritage", "markets"], note: "Start at Rajwada, cut through Bartan Bazaar and the Sarafa lane by daylight, look in at Kanch Mandir and finish at the Krishnapura Chhatris." },
      { name: "Namkeen shopping", slot: "afternoon", hrs: 1, tags: ["food", "markets"], note: "Indore makes dozens of kinds of sev, from thin laung sev to fat ratlami; buy by weight and ask to taste first." }
    ],
    dayTrips: [
      { name: "Ralamandal Wildlife Sanctuary", hrs: 3, tags: ["nature", "wildlife"], note: "A small forested hill about 15 km south of the city, with deer, an old Holkar hunting lodge on top and a view back over Indore." },
      { name: "Tincha waterfall", hrs: 4, tags: ["nature"], note: "About 25 km out on the Simrol side; it runs from July to October, and the rocks are slippery, so stay at the viewpoints." },
      { name: "Ujjain", hrs: 9, tags: ["spiritual", "heritage"], note: "About an hour by road; see Mahakal, Harsiddhi and Ram Ghat and be back in time for Sarafa." }
    ],
    wiki: "Rajwada"
  },
  {
    id: "mhow",
    name: "Mhow",
    native: "महू",
    state: "madhya-pradesh",
    lat: 22.5524, lng: 75.7565,
    idealDays: 1,
    bestTime: "July to February",
    blurb: "Mhow, officially Dr Ambedkar Nagar, is an army cantonment about 23 km south-west of Indore, with old barracks, wide tree-lined roads and a memorial at the spot where Babasaheb Ambedkar was born in 1891. In the monsoon the Vindhya edge around it turns green, and streams pour off it at Patalpani and along the old metre-gauge line to Kalakund.",
    arrive: "Indore's Devi Ahilyabai Holkar Airport is about 25 km away, and Mhow's own station, Dr Ambedkar Nagar, has long-distance trains as well as the heritage train.",
    getAround: "Hire a cab for the day from Mhow or Indore, since Patalpani, Janapav and Jam Gate are spread out and buses to them are rare.",
    attractions: [
      { name: "Bhim Janmabhoomi", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The memorial marks where Ambedkar was born on 14 April 1891, and huge crowds come here on that date every year." },
      { name: "Infantry Museum", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: "Monday", note: "On Mall Road inside the cantonment, open to the public since 2022; book your slot online and carry photo ID." },
      { name: "Christ Church and the cantonment", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Drive past the colonial bungalows and the old garrison church, but do not photograph any military building." },
      { name: "Patalpani waterfall", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "About 8 km from town, the stream drops into a deep gorge; it runs full from July to September, and people have drowned here, so stay off the wet rocks." },
      { name: "Janapav hill", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "About 15 km out, a hill said to be Parshuram's birthplace, with a temple on top and wide views across the plateau in the rains." },
      { name: "Choral Dam", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A reservoir in the forest about 17 km south of town, quiet on weekdays and popular for monsoon picnics." }
    ],
    food: [
      { name: "Kalakand", where: "Sweet stalls in Kalakund village", note: "The village is known for this soft, grainy milk sweet, sold fresh by the road and at the station." },
      { name: "Poha and jalebi", where: "Tea stalls around Mhow railway station", note: "A quick breakfast before the heritage train, with sev and jeeravan on top." }
    ],
    experiences: [
      { name: "Heritage train to Patalpani and Kalakund", slot: "morning", hrs: 4, tags: ["nature", "heritage"], note: "The metre-gauge train winds through the ghats over bridges and through tunnels; it usually runs only in the monsoon and winter season, so check the timetable first." }
    ],
    dayTrips: [
      { name: "Jam Gate", hrs: 3, tags: ["heritage", "nature"], note: "An 18th century gateway built under Ahilyabai Holkar on the Vindhya edge, about 22 km away on the Mandleshwar road, with a wide view over the Narmada valley at sunset." },
      { name: "Kalakund", hrs: 4, tags: ["nature", "food"], note: "The last stop of the heritage train, in a forested valley; if the train is not running, drive down for the views and a box of the village's kalakand." }
    ],
    wiki: "Patalpani"
  },
  {
    id: "ujjain",
    name: "Ujjain",
    native: "उज्जैन",
    state: "madhya-pradesh",
    lat: 23.1765, lng: 75.7885,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Ujjain is one of Hinduism's seven sacred cities, built on the Shipra river around the Mahakaleshwar jyotirlinga, and it hosts the Simhastha Kumbh every twelve years. Life runs on temple time here, from the dawn Bhasma Aarti at Mahakal to the evening lamps at Ram Ghat.",
    arrive: "Indore's Devi Ahilyabai Holkar Airport is about 55 km away, and Ujjain Junction is on the main lines to Bhopal and Ratlam.",
    getAround: "Autos and e-rickshaws link the temples, which sit close together; walk the stretch from Mahakal to Harsiddhi and down to Ram Ghat.",
    attractions: [
      { name: "Mahakaleshwar Temple", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Leave phones and bags at the lockers, and expect the longest queues on Mondays and in the month of Shravan." },
      { name: "Shri Mahakal Lok", hrs: 1.5, slot: "evening", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A long corridor of murals and statues from Shiva stories beside the temple, best walked after dark when it is lit." },
      { name: "Harsiddhi Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The two tall lamp towers in the courtyard are lit with hundreds of diyas at the evening aarti on many days, most of all in Navratri." },
      { name: "Ram Ghat", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The Shipra aarti is held here at dusk, and this is the main bathing ghat during the Simhastha." },
      { name: "Kal Bhairav Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The deity is offered liquor, which you will see sold in small bottles at the stalls outside." },
      { name: "Sandipani Ashram", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Krishna, Balarama and Sudama are said to have studied here under Guru Sandipani, and the Gomti Kund tank is right beside it." },
      { name: "Mangalnath Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Believed to be the birthplace of Mars, it sits on a rise over the Shipra, and Tuesdays are busy with Mangal dosha pujas." },
      { name: "Vedh Shala (Jantar Mantar)", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Sawai Jai Singh II built these stone instruments in the early 1700s, in the city old Indian astronomers used as their zero meridian." },
      { name: "Gadkalika Temple and Bharthari Caves", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The goddess at Gadkalika is linked with the poet Kalidasa, and the Bharthari caves are a short walk away above the river." },
      { name: "Chintaman Ganesh Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 7 km out on the Fatehabad road, with a Ganesh image said to be self-born, flanked by Riddhi and Siddhi." }
    ],
    food: [
      { name: "Poha and kachori", where: "Freeganj", note: "The newer part of town around the Freeganj tower is where Ujjain eats breakfast and evening chaat." },
      { name: "Dal bafla", where: "Thali places around Freeganj", note: "Wheat balls boiled, baked and broken into ghee, served with dal and a laddoo on the side." },
      { name: "Mahakal laddoo", where: "Prasad counters at Mahakaleshwar Temple", note: "Besan laddoos made by the temple and sold in sealed boxes, the usual thing to carry home." }
    ],
    experiences: [
      { name: "Bhasma Aarti at Mahakal", slot: "morning", hrs: 2.5, tags: ["spiritual"], note: "The 4 am aarti uses sacred ash; book online well in advance, and men need a dhoti and women a sari to go near the sanctum." },
      { name: "Boat ride on the Shipra", slot: "evening", hrs: 1, tags: ["spiritual", "nature"], note: "Small boats leave from Ram Ghat; time it so you are on the water when the aarti lamps go up." }
    ],
    dayTrips: [
      { name: "Kaliadeh Palace", hrs: 2.5, tags: ["heritage"], note: "A Malwa sultan's water palace on an island in the Shipra about 8 km north, with channels that once fed its cooling tanks." }
    ],
    wiki: "Mahakaleshwar Jyotirlinga"
  },
  {
    id: "bhopal",
    name: "Bhopal",
    native: "भोपाल",
    state: "madhya-pradesh",
    lat: 23.2599, lng: 77.4126,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Bhopal is the city of lakes, with the old walled town of the Begums around Chowk Bazaar on one side and the leafy new city along the Upper Lake on the other. It has some of India's best museums, and the old town eats late at Chatori Gali, where kebabs come off the coals after sunset.",
    arrive: "Raja Bhoj Airport is about 15 km north-west of the centre, and trains stop at Bhopal Junction or at Rani Kamlapati station, the old Habibganj.",
    getAround: "Autos and app cabs are easy to find; keep a full day for Shamla Hills, where the Tribal Museum, Bharat Bhavan and the Manav Sangrahalaya sit close together.",
    attractions: [
      { name: "Madhya Pradesh Tribal Museum", hrs: 2.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: "Monday", note: "Tribal artists built the galleries by hand, so whole rooms are walk-in installations; give it more time than you plan." },
      { name: "Indira Gandhi Rashtriya Manav Sangrahalaya", hrs: 2.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Full-size tribal houses from across India stand on a hillside over the Upper Lake, and the Veethi Sankul indoor gallery is near the gate." },
      { name: "Bharat Bhavan", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: "Monday", note: "Charles Correa's terraced arts centre steps down to the lake; check its board for evening plays and music." },
      { name: "Taj-ul-Masajid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Begun by Shah Jahan Begum in the 1800s and only finished in 1985, it is one of the largest mosques in India; avoid Friday prayer times." },
      { name: "Upper Lake and Boat Club", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Take a boat from the Boat Club at sunset, then walk VIP Road past the statue of Raja Bhoj standing in the water." },
      { name: "Van Vihar National Park", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: "Friday", note: "Tigers, bears and gharials in large open enclosures along the lake shore; hire a bicycle at the gate and go early." },
      { name: "Gohar Mahal", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The palace of Qudsia Begum, Bhopal's first woman ruler, built in the 1820s on the lake shore; craft fairs are often held in its courtyard." },
      { name: "Moti Masjid", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A small white mosque from 1860, built by Sikander Begum on the lines of Delhi's Jama Masjid." },
      { name: "Chowk Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old town market for zardozi and beaded batuas, the small drawstring purses Bhopal is known for." },
      { name: "Lakshmi Narayan Temple (Birla Mandir)", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Up on Arera Hills, with a view over the lakes as the city lights come on." }
    ],
    food: [
      { name: "Seekh kebab and nihari", where: "Chatori Gali, Budhwara", note: "The grills in this old city lane light up after sunset and run till very late in Ramzan." },
      { name: "Bhopali gosht korma", where: "Old Bhopal eateries around the Jama Masjid", note: "Slow-cooked mutton thick with onion and whole spices, eaten with sheermal or khameeri roti." },
      { name: "Poha, jalebi and rabri", where: "Manohar Dairy, Hamidia Road", note: "A long-running sweet shop and snack restaurant that is full from breakfast to dinner." }
    ],
    experiences: [
      { name: "Old Bhopal walk", slot: "morning", hrs: 2.5, tags: ["heritage", "markets"], note: "Start at Taj-ul-Masajid, walk past Moti Masjid and Shaukat Mahal to the Jama Masjid, and finish among the batua shops of Chowk." }
    ],
    dayTrips: [
      { name: "Bhimbetka rock shelters", hrs: 4, tags: ["heritage", "art"], note: "About 45 km south, sandstone shelters painted with hunters, dancers and animals, some about 10,000 years old; go late in the afternoon for soft light." },
      { name: "Bhojpur Temple", hrs: 3.5, tags: ["heritage", "spiritual"], note: "An unfinished 11th century Shiva temple about 28 km away with one of the largest stone lingas in India; pair it with Bhimbetka." }
    ],
    wiki: "Bhojtal"
  },
  {
    id: "gwalior",
    name: "Gwalior",
    native: "ग्वालियर",
    state: "madhya-pradesh",
    lat: 26.2183, lng: 78.1828,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Gwalior is ruled from above by its fort, a long sandstone ridge of palaces, temples and giant Jain rock carvings that you can see from almost anywhere in town. Below it sit the Scindias' Jai Vilas Palace, Tansen's tomb and a breakfast culture built on bedai, kachori and winter gajak.",
    arrive: "Rajmata Vijaya Raje Scindia Airport is about 10 km from the centre, and Gwalior Junction is on the main lines from Delhi to Mumbai and Chennai.",
    getAround: "Cars can drive up to the fort through Urvai Gate, past the Jain sculptures, while the walk up from Gwalior Gate on the east side takes about 30 minutes; autos cover the rest of town.",
    attractions: [
      { name: "Man Singh Palace, Gwalior Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Look for the blue and yellow tiles of ducks, elephants and banana trees on the outer wall, then go down to the round rooms below." },
      { name: "Sas Bahu temples", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Two 11th century Vishnu temples on the fort, the bigger one carved over every inch of its ceiling." },
      { name: "Teli ka Mandir", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "At about 30 metres it is the tallest structure on the fort, with a barrel-shaped roof that is rare in north India." },
      { name: "Gurudwara Data Bandi Chhod", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Marks where Guru Hargobind was held and walked out with 52 imprisoned kings; the langar is open to everyone." },
      { name: "Jain rock sculptures (Siddhachal caves)", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Huge Tirthankara figures cut into the cliff on the Urvai Gate road in the 15th century, the tallest an Adinath of about 17 metres." },
      { name: "Jai Vilas Palace", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Wednesday", note: "The Durbar Hall chandeliers weigh about 3.5 tonnes each, and a silver toy train on the dining table once carried drinks round to the guests." },
      { name: "Tansen's Tomb", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Singers chew leaves from the tamarind tree here for a sweeter voice, and Mohammad Ghaus's carved tomb stands right next to it." },
      { name: "Gujari Mahal Archaeological Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Ask the staff to show you the Shalbhanjika from Gyaraspur, a small tree goddess often kept in a locked room." },
      { name: "Sun Temple, Morar", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A red sandstone temple built by the Birlas in 1988 on the lines of Konark, with a quiet garden around it." }
    ],
    food: [
      { name: "Bedai and aloo sabzi", where: "Breakfast stalls around Naya Bazaar", note: "Puffed, stuffed puris with a thin, spicy potato curry; eat it hot before 10 am." },
      { name: "Boondi laddoo", where: "Bahadura Sweets, Naya Bazaar", note: "An old Gwalior shop known for soft ghee boondi laddoos and gulab jamun." },
      { name: "Gajak", where: "Sweet shops across Lashkar, winter months", note: "Brittle sheets of sesame and jaggery from nearby Morena, sold everywhere from November to February." }
    ],
    experiences: [
      { name: "Light and sound show at Man Singh Palace", slot: "evening", hrs: 1, tags: ["heritage"], note: "The fort's story told on the palace walls after dark, with the Hindi show voiced by Amitabh Bachchan." },
      { name: "Walk up from Gwalior Gate", slot: "morning", hrs: 1.5, tags: ["heritage"], note: "The old road climbs from Gujari Mahal through a string of gates and past rock-cut shrines to the palace." }
    ],
    dayTrips: [
      { name: "Bateshwar, Padavali and Mitawali", hrs: 6, tags: ["heritage", "spiritual"], note: "About 40 km north: some 200 restored sandstone temples at Bateshwar, the carved Padavali temple and the round Chausath Yogini temple at Mitawali." },
      { name: "Shivpuri", hrs: 9, tags: ["heritage", "nature"], note: "The Scindia chhatris with their inlaid marble and the lakes of Madhav National Park, about 2.5 hours away." }
    ],
    wiki: "Gwalior Fort"
  },
  {
    id: "orchha",
    name: "Orchha",
    native: "ओरछा",
    state: "madhya-pradesh",
    lat: 25.3518, lng: 78.6406,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Orchha was the capital of the Bundela kings, and their palaces, temples and cenotaphs still stand over the Betwa river around a small, slow village. Rama is worshipped here as a king, and the state police give him a guard of honour at the Ram Raja temple every day.",
    arrive: "Jhansi Junction, 16 km away, is the main railhead, a few trains stop at Orchha station, and Gwalior airport is about 125 km by road.",
    getAround: "The village is small enough to walk; rent a bicycle or take an auto for the chhatris, the sanctuary and the Betwa bank.",
    attractions: [
      { name: "Raja Mahal", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The plain outside hides painted ceilings in the inner rooms, with Vishnu's avatars and scenes from the Ramayana." },
      { name: "Jahangir Mahal", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Bir Singh Deo built it for Jahangir's visit in 1606; climb to the top for the river and the temple spires." },
      { name: "Ram Raja Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Come for the evening aarti, when the police guard salutes Rama as king; photography is not allowed inside." },
      { name: "Chaturbhuj Temple", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Climb the narrow stairs to the roof for a view over the village to the Laxmi Narayan temple." },
      { name: "Laxmi Narayan Temple", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The ceilings are covered in murals of the Ramayana and Krishna, and even British soldiers with muskets." },
      { name: "Royal Chhatris", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "The Bundela cenotaphs line Kanchan Ghat on the Betwa; vultures nest on the spires, and sunset from the far bank is the classic view." },
      { name: "Phool Bagh", hrs: 0.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The Bundelas' summer garden, with the Sawan Bhadon towers that drew cool air into the rooms below." },
      { name: "Orchha Wildlife Sanctuary", hrs: 2, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A forested island between the Betwa and Jamni rivers, good for an early walk or cycle among peacocks, langurs and river birds." },
      { name: "Rai Praveen Mahal", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small brick palace built for the poet and dancer Rai Praveen, with a garden laid out in front." }
    ],
    food: [
      { name: "Bundeli thali", where: "Small restaurants around the Ram Raja temple square", note: "Expect dal, kadhi, a seasonal sabzi and thick rotis, sometimes with malpua on the side." },
      { name: "Kachori and jalebi", where: "Sweet shops on the lane to the Ram Raja temple", note: "The pilgrims' breakfast, so the jalebi is freshest before 9 am." }
    ],
    experiences: [
      { name: "Rafting on the Betwa", slot: "morning", hrs: 2, tags: ["adventure", "nature"], note: "Gentle rapids past the chhatris and the sanctuary; ask at the MP Tourism counter whether it is running, as it depends on the water level." },
      { name: "Light and sound show at Raja Mahal", slot: "evening", hrs: 1, tags: ["heritage"], note: "The Bundela story told across the palace courtyard after dark; carry mosquito repellent." }
    ],
    dayTrips: [
      { name: "Jhansi Fort", hrs: 4, tags: ["heritage"], note: "Rani Lakshmibai's fort, about 16 km away in Uttar Pradesh, looking out over the city she defended in 1858." }
    ],
    wiki: "Orchha Fort complex"
  },
  {
    id: "mandu",
    name: "Mandu",
    native: "मांडू",
    state: "madhya-pradesh",
    lat: 22.3498, lng: 75.3959,
    idealDays: 2,
    bestTime: "July to March",
    blurb: "Mandu is the ruined capital of the Malwa sultans, spread across a plateau above the Narmada plain, with palaces, mosques and tanks scattered among old baobab trees. It is tied to the love story of Baz Bahadur and Rani Roopmati, and it looks its best in the monsoon, when the tanks fill and the plateau turns green.",
    arrive: "Indore's Devi Ahilyabai Holkar Airport is about 100 km away, and Indore Junction is the nearest big railway station, about 2.5 hours by road.",
    getAround: "Hire a cab or a bicycle; the Royal Enclave and the village group are close together, but Rewa Kund and Roopmati's Pavilion are a few km south.",
    attractions: [
      { name: "Jahaz Mahal", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "A long palace between the Munj and Kapur tanks that looks like a moored ship when they are full after the rains." },
      { name: "Hindola Mahal", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "In the same enclosure as Jahaz Mahal, its sloping walls make it look as if it sways, hence the name swing palace." },
      { name: "Jami Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "Finished in 1454, with rows of domed bays in red sandstone; stand at the back of the prayer hall to see them line up." },
      { name: "Hoshang Shah's Tomb", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Often called India's first marble tomb, and an inscription by the door records a visit by four of Shah Jahan's architects." },
      { name: "Rani Roopmati's Pavilion", hrs: 1, slot: "evening", tags: ["heritage"], cost: 25, closed: null, note: "Built on the edge of the plateau looking south towards the Narmada; come for sunset." },
      { name: "Baz Bahadur's Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Below Roopmati's Pavilion, beside the Rewa Kund tank that once supplied it with water." },
      { name: "Neelkanth Mahal", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Mughal-era pavilion on the lip of a ravine, now a Shiva shrine, with a water channel running down through it." }
    ],
    food: [
      { name: "Khurasani imli", where: "Sellers near Jahaz Mahal and the bus stand", note: "The dry, chalky fruit of Mandu's baobab trees, sour and eaten with a pinch of salt." },
      { name: "Dal bafla", where: "Dhabas in Mandu village", note: "Order it with extra ghee and a little garlic chutney on the side." }
    ],
    experiences: [
      { name: "Light and sound show at Jahaz Mahal", slot: "evening", hrs: 1, tags: ["heritage"], note: "The Baz Bahadur and Roopmati story told after dark in the Royal Enclave; check show times at the ticket window." },
      { name: "Monsoon cycle across the plateau", slot: "morning", hrs: 3, tags: ["nature", "heritage"], note: "From July to September the tanks fill and the plateau turns green, and a bicycle covers the village group and the ride south to Rewa Kund." }
    ],
    dayTrips: [
      { name: "Bagh Caves", hrs: 9, tags: ["heritage", "art"], note: "Buddhist rock-cut caves with traces of old murals near the town of Bagh, which also gives its name to a red and black block print." }
    ],
    wiki: "Mandu, Madhya Pradesh"
  },
  {
    id: "maheshwar",
    name: "Maheshwar",
    native: "महेश्वर",
    state: "madhya-pradesh",
    lat: 22.1774, lng: 75.5874,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Maheshwar is a temple town on the north bank of the Narmada, where Ahilyabai Holkar ruled from a fort above a long flight of ghats in the late 1700s. The handloom Maheshwari sari is still woven here, and you can hear the looms clacking inside the fort walls.",
    arrive: "Devi Ahilyabai Holkar Airport and Indore Junction, about 90 km away, are the nearest airport and main railway station.",
    getAround: "The fort, ghats and weaving lanes are all on foot; take a boat across the river and an auto for anything further.",
    attractions: [
      { name: "Ahilya Fort and Rajwada", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Inside the Rajwada sits a statue of Ahilyabai on her throne, and part of the fort is now a heritage hotel run by the Holkar family." },
      { name: "Maheshwar ghats", hrs: 1.5, slot: "evening", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Sit on the long stone steps at sunset as lamps float down the Narmada during the evening aarti." },
      { name: "Rehwa Society looms", hrs: 1, slot: "morning", tags: ["art", "markets"], cost: 0, closed: null, note: "Set up by the Holkar family in 1979 to revive Maheshwari weaving; watch the looms inside the fort and buy straight from the weavers." },
      { name: "Ahilyeshwar Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Ahilyabai's memorial temple and chhatri on the ghats; look at the carved stone brackets and balconies." },
      { name: "Rajrajeshwar Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Eleven ghee lamps here are said to have been kept burning without a break for centuries." },
      { name: "Baneshwar Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A small Shiva temple on a rock in the middle of the Narmada, reached by boat from the ghats." },
      { name: "Sahastradhara", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A few km downstream the Narmada splits into hundreds of channels over black rock; go in winter when the water is low." }
    ],
    food: [
      { name: "Dal bafla", where: "Eateries in the market below the fort", note: "Malwa's everyday feast, eaten with dal, ghee and a laddoo on the side." },
      { name: "Poha and jalebi", where: "Stalls near the fort gate", note: "Breakfast before the looms start, with sev and lemon on top." }
    ],
    experiences: [
      { name: "Sunset boat on the Narmada", slot: "evening", hrs: 1, tags: ["nature", "spiritual"], note: "Boatmen wait at the ghats; go across to Baneshwar and come back as the aarti lamps are lit." },
      { name: "Maheshwari sari shopping", slot: "afternoon", hrs: 1.5, tags: ["markets", "art"], note: "Look for the reversible border, the mark of a real Maheshwari, and buy from weavers' homes in the lanes as well as the showrooms." }
    ],
    dayTrips: [],
    wiki: "Maheshwar"
  },
  {
    id: "omkareshwar",
    name: "Omkareshwar",
    native: "ओंकारेश्वर",
    state: "madhya-pradesh",
    lat: 22.2456, lng: 76.1511,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Omkareshwar is an island in the Narmada shaped, people say, like the sacred Om, with one of the twelve jyotirlingas at its edge. Pilgrims walk the parikrama path around the island, and a 108-foot statue of Adi Shankaracharya now stands on its hilltop.",
    arrive: "Devi Ahilyabai Holkar Airport in Indore is about 80 km away, and Khandwa Junction, about 70 km, is the nearest big railway station.",
    getAround: "Cross to the island on the footbridges or by boat and do the parikrama on foot; autos run between the town, the ghats and the dam.",
    attractions: [
      { name: "Omkareshwar Jyotirlinga Temple", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Go early, as queues build fast after 8 am and are longest on Mondays and in Shravan." },
      { name: "Mamleshwar Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "On the south bank across the bridge; many pilgrims visit it as the other half of the jyotirlinga." },
      { name: "Ekatma Dham (Statue of Oneness)", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A 108-foot statue of Adi Shankaracharya as a boy of 12, on the Mandhata hilltop where he is said to have met his guru." },
      { name: "Siddhnath Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A ruined temple on top of the island with a frieze of carved elephants running round its base." },
      { name: "Gauri Somnath Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A tall temple on the parikrama path with a large black linga inside." },
      { name: "Narmada ghats", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Pilgrims float leaf-cup lamps on the river at the evening aarti, and the temples light up across the water." },
      { name: "Kaveri Sangam", hrs: 0.5, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "Where the Kaveri stream meets the Narmada at the far end of the island, a quiet stop on the parikrama." }
    ],
    food: [
      { name: "Sabudana khichdi", where: "Stalls on the road to the temple bridge", note: "Fasting food with peanuts and green chilli, eaten by many pilgrims on Mondays." },
      { name: "Simple thali", where: "Bhojanalayas near the ghats", note: "Dal, rice, roti and a seasonal sabzi, cooked fresh at lunch." }
    ],
    experiences: [
      { name: "Parikrama of Mandhata island", slot: "morning", hrs: 3, tags: ["spiritual", "nature"], note: "The 7 km path loops around the island past Siddhnath, Gauri Somnath and the Kaveri sangam; start early and carry water." },
      { name: "Boat ride round the island", slot: "evening", hrs: 1, tags: ["nature"], note: "Boats leave from the main ghat and pass under the bridges with the temple right above you." }
    ],
    dayTrips: [],
    wiki: "Omkareshwar Temple"
  },
  {
    id: "jabalpur",
    name: "Jabalpur",
    native: "जबलपुर",
    state: "madhya-pradesh",
    lat: 23.1815, lng: 79.9864,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Jabalpur is a cantonment city on the Narmada, set among granite hills that were once the heart of the Gond kingdom of Garha. Its big draw is Bhedaghat, about 20 km west, where the river cuts a white marble gorge and pours over the Dhuandhar falls.",
    arrive: "Dumna Airport is about 20 km east of the city, and Jabalpur Junction is on the main line between Mumbai and Howrah.",
    getAround: "Take a cab or the shared tempos to Bhedaghat; in town, autos are fine between the fort, the ghats and the markets.",
    attractions: [
      { name: "Marble Rocks boat ride, Bhedaghat", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Boats go up the gorge between white and grey marble cliffs while the boatmen narrate in rhyme; boating stops in the monsoon." },
      { name: "Dhuandhar Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The name means smoke stream, for the spray thrown up as the Narmada drops, and a ropeway runs across above it." },
      { name: "Chausath Yogini Temple, Bhedaghat", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Climb about 150 steps to a 10th century circular cloister of carved yogini figures around a Shiva shrine." },
      { name: "Madan Mahal Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A small Gond watch-fort perched on a granite ridge, with a view over the city." },
      { name: "Balancing Rock", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "One boulder resting on another at a tiny point of contact, near the road up to Madan Mahal." },
      { name: "Rani Durgavati Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Named after the Gond queen who fought Akbar's army in 1564, with sculptures from sites around Jabalpur." },
      { name: "Gwarighat", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The city's main Narmada ghat, where the evening aarti draws a crowd and boats take lamps out on the river." },
      { name: "Dumna Nature Reserve", hrs: 2, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "Forest and a reservoir near the airport with chital, jackals and plenty of birds, good for an early walk or cycle." }
    ],
    food: [
      { name: "Khoya jalebi", where: "Sweet shops around Bada Phuhara", note: "Jabalpur's own jalebi, made with khoya, so it comes out dark, thick and rich." },
      { name: "Samosa and matar chaat", where: "Sadar Bazaar, the cantonment market", note: "The evening snack after a walk through the old cantonment lanes." }
    ],
    experiences: [
      { name: "Full-moon boat ride at Bhedaghat", slot: "evening", hrs: 1, tags: ["nature"], note: "On full-moon nights in season the marble cliffs glow white; check at the jetty in the afternoon whether boats are running." }
    ],
    dayTrips: [
      { name: "Bargi Dam", hrs: 4, tags: ["nature"], note: "A large reservoir about 40 km south with boat rides and an MP Tourism resort by the water." },
      { name: "Ramnagar and Mandla", hrs: 8, tags: ["heritage"], note: "The Gond kings' 17th century Moti Mahal palace at Ramnagar, on the Narmada near Mandla, on the road towards Kanha." }
    ],
    wiki: "Bhedaghat"
  },
  {
    id: "pachmarhi",
    name: "Pachmarhi",
    native: "पचमढ़ी",
    state: "madhya-pradesh",
    lat: 22.4737, lng: 78.4361,
    idealDays: 3,
    bestTime: "October to June",
    blurb: "Pachmarhi is Madhya Pradesh's only hill station, a green cantonment town on a plateau in the Satpura range at about 1,100 metres. Days go on short drives and walks to waterfalls, sandstone gorges and painted rock shelters, and evenings end at Dhoopgarh, the highest point in central India.",
    arrive: "Bhopal's Raja Bhoj Airport is about 200 km away, and Pipariya, about 50 km down the hill, is the nearest railway station.",
    getAround: "Most points are inside the forest, so hire a Gypsy with a guide from the town's taxi stand; they handle the forest entry passes.",
    attractions: [
      { name: "Bee Fall", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The closest fall to town; steps lead down and you can stand at the edge of the spray." },
      { name: "Pandav Caves", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Five rock-cut caves on a low hill, said to have sheltered the Pandavas, though they were probably cut for Buddhist monks." },
      { name: "Jata Shankar", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A cave shrine at the bottom of a deep gorge, where the rock above looks like Shiva's matted hair." },
      { name: "Dhoopgarh", hrs: 2, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "At about 1,350 metres it is the top of the Satpuras; get there by 5 pm in winter, as the road fills up before sunset." },
      { name: "Priyadarshini Point", hrs: 0.5, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Also called Forsyth Point, where Captain James Forsyth first looked down on the Pachmarhi plateau in 1857." },
      { name: "Handi Khoh", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A sheer ravine about 300 feet deep, with a railing at the top and forest all the way down." },
      { name: "Apsara Vihar and Rajat Prapat", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "An easy walk to the pool at Apsara Vihar, then a rougher scramble to the view of Rajat Prapat, the tall silver fall." },
      { name: "Christ Church", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A stone church from 1875 in the cantonment, with stained glass and a quiet garden." }
    ],
    food: [
      { name: "Poha and jalebi", where: "Stalls in the main market near the bus stand", note: "Eat before you set out in the Gypsy, as there is little food at the points." },
      { name: "Roasted bhutta", where: "Stalls at Bee Fall and the viewpoints", note: "Corn roasted on coals and rubbed with lemon, salt and chilli." }
    ],
    experiences: [
      { name: "Climb to Chauragarh", slot: "morning", hrs: 4, tags: ["spiritual", "adventure"], note: "About 1,300 steps lead to a Shiva temple filled with thousands of iron tridents left by pilgrims; the crowds are huge at Mahashivratri." },
      { name: "Rock painting walk", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "Ask a forest guide to take you to the painted rock shelters on the plateau, such as the ones at Dorothy Deep." }
    ],
    dayTrips: [
      { name: "Satpura Tiger Reserve, Madhai", hrs: 9, tags: ["wildlife", "nature"], note: "On the Denwa river, with jeep safaris, boat rides and the walking safaris few Indian parks allow." }
    ],
    wiki: "Pachmarhi"
  },
  {
    id: "sanchi",
    name: "Sanchi",
    native: "साँची",
    state: "madhya-pradesh",
    lat: 23.4793, lng: 77.7398,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Sanchi is a quiet hilltop of Buddhist stupas, monasteries and temples, begun under the emperor Ashoka in the 3rd century BCE and added to for over a thousand years. The Great Stupa's four carved gateways tell the Buddha's life and past lives in stone without ever showing him in human form.",
    arrive: "Bhopal's Raja Bhoj Airport is about 55 km away, a few trains stop at Sanchi station, and Vidisha, 10 km away, is on the main line.",
    getAround: "The monuments are all on one hill, a walk up from the village; take an auto or cab for Udayagiri and Vidisha.",
    attractions: [
      { name: "Great Stupa (Stupa 1)", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 40, closed: null, note: "Walk round all four gateways; the north one is the best kept, and the east one has the famous yakshi bracket figure." },
      { name: "Stupa 2", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Down the western slope, with carved medallions on its railing instead of gateways." },
      { name: "Stupa 3", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Relics of Sariputta and Mahamoggallana, two of the Buddha's closest disciples, were found here." },
      { name: "Ashoka Pillar", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The broken shaft stands near the south gateway, and its lion capital is in the site museum." },
      { name: "Temple 17", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small flat-roofed Gupta temple from the 5th century, among the earliest stone temples in India." },
      { name: "Archaeological Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Friday", note: "The ASI museum at the foot of the hill holds the lion capital of the Ashoka pillar." },
      { name: "Chetiyagiri Vihara", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A modern Buddhist temple built in 1952 to house the relics from Stupa 3." }
    ],
    food: [
      { name: "Poha and samosa", where: "Tea stalls near Sanchi station", note: "There is not much to eat on the hill, so have breakfast in the village first." },
      { name: "Simple thali", where: "Dhabas on the Bhopal to Vidisha road", note: "Dal, rice, roti and sabzi for lunch between the stupas and Udayagiri." }
    ],
    experiences: [
      { name: "Opening hour on the stupa hill", slot: "morning", hrs: 1.5, tags: ["heritage", "spiritual"], note: "Be at the gate when it opens, when the hill is empty and the low sun picks out the gateway carvings." },
      { name: "Chetiyagiri Vihara festival", slot: "morning", hrs: 2, tags: ["spiritual"], note: "In late November the relics of Sariputta and Mahamoggallana are brought out for public view, and monks come from across Asia." }
    ],
    dayTrips: [
      { name: "Udayagiri Caves", hrs: 3, tags: ["heritage", "art"], note: "Gupta-era rock-cut caves about 13 km away, with the giant Varaha panel of Vishnu lifting the earth goddess from the ocean." },
      { name: "Vidisha and the Heliodorus Pillar", hrs: 3, tags: ["heritage"], note: "Locals call it Khamba Baba, a pillar set up around 110 BCE by Heliodorus, a Greek envoy who called himself a devotee of Vasudeva." }
    ],
    wiki: "Sanchi Stupa"
  },
  {
    id: "chanderi",
    name: "Chanderi",
    native: "चंदेरी",
    state: "madhya-pradesh",
    lat: 24.7186, lng: 78.1388,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Chanderi is a small hill-ringed town on the old route between Malwa and Bundelkhand, full of sultanate gateways, stepwells and tombs. Thousands of handlooms work in its lanes, weaving the sheer silk-cotton Chanderi saris with their small gold buttis.",
    arrive: "Gwalior airport is about 220 km away, and the nearest railway stations are Lalitpur, about 37 km, and Ashoknagar, about 60 km.",
    getAround: "Walk the old town lanes and take an auto for the fort, Koshak Mahal and Kati Ghati.",
    attractions: [
      { name: "Chanderi Fort", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Climb up for the view over the town and the Jauhar Smarak, which remembers the women who died when Babur took the fort in 1528." },
      { name: "Badal Mahal Gate", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A tall 15th century gateway standing alone in a garden with no palace behind it, now the town's emblem." },
      { name: "Koshak Mahal", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An unfinished four-sided sultanate palace a few km out of town, with arched halls running through it in both directions." },
      { name: "Kati Ghati", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A gateway cut straight through a rocky hill on the southern edge of town at the end of the 15th century." },
      { name: "Shahzadi ka Rauza", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A princess's tomb beside a tank, with carved brackets under its eaves." },
      { name: "Battisi Bawdi", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A big stepwell with 32 sets of steps going down to the water." },
      { name: "Chanderi Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Friday", note: "An ASI museum with sculptures from the temples and ruins around Chanderi." },
      { name: "Khandargiri Jain caves", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Rock-cut Jain shrines and a large standing Tirthankara carved into the hillside." }
    ],
    food: [
      { name: "Poha and kachori", where: "Stalls around the bus stand", note: "A quick breakfast before the weaving lanes wake up." },
      { name: "Bundeli thali", where: "Small hotels near the bus stand", note: "Dal, kadhi, rotis and a seasonal sabzi, simple and filling." }
    ],
    experiences: [
      { name: "Visit a weaver's home loom", slot: "morning", hrs: 1.5, tags: ["art", "markets"], note: "Many families weave at home on pit looms; ask a shop to take you to one, and buying direct means more of the money reaches the weaver." }
    ],
    dayTrips: [
      { name: "Deogarh", hrs: 6, tags: ["heritage", "spiritual"], note: "The 6th century Gupta Dashavatara temple and a hill of Jain temples above the Betwa, just over the border in Uttar Pradesh." }
    ],
    wiki: "Chanderi"
  },
  {
    id: "datia",
    name: "Datia",
    native: "दतिया",
    state: "madhya-pradesh",
    lat: 25.6709, lng: 78.4510,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Datia is a small Bundelkhand town between Gwalior and Jhansi, known for the seven-storey Bir Singh Palace, built of stone and brick without any wooden beams. Pilgrims come for the Pitambara Peeth, a shrine of the goddess Baglamukhi, and for the hill of white Jain temples at Sonagiri nearby.",
    arrive: "Gwalior airport is about 75 km away, and Datia station is on the main Delhi to Jhansi line, about 30 km north of Jhansi.",
    getAround: "Autos cover the town, and the palace sits on a rocky rise at the edge of the old town; hire a cab for Sonagiri and Unnao.",
    attractions: [
      { name: "Bir Singh Palace", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Built around 1620 by Bir Singh Deo and never lived in, it rises seven storeys; look for the faded murals on the upper floors." },
      { name: "Pitambara Peeth", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The goddess Baglamukhi's colour is yellow, so devotees come dressed in yellow and offer yellow sweets." },
      { name: "Vankhandeshwar Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "An old Shiva shrine inside the Pitambara Peeth complex, which devotees believe goes back to the Mahabharata." },
      { name: "Karan Sagar", hrs: 0.5, slot: "any", tags: ["nature"], cost: 0, closed: null, note: "The old town lake below the palace, pleasant for a short walk." },
      { name: "Sonagiri Jain temples", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "About 15 km north, more than 75 white Jain temples climb a small hill; walk up barefoot in the cool of the morning." },
      { name: "Unnao Balaji Sun Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An old Surya temple on the Pahuj river about 17 km away, where people bathe and pray for relief from skin and eye ailments." },
      { name: "Gujarra Ashokan edict", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A rock inscription outside town, one of the few that names the emperor as Ashoka rather than only by his title." }
    ],
    food: [
      { name: "Kachori and jalebi", where: "Sweet shops near the Pitambara Peeth", note: "The usual breakfast after early darshan." },
      { name: "Besan laddoo", where: "Prasad stalls outside the Pitambara Peeth", note: "Yellow laddoos sold as offerings to the goddess, and many pilgrims take a box home." }
    ],
    experiences: [
      { name: "Evening aarti at Pitambara Peeth", slot: "evening", hrs: 1, tags: ["spiritual"], note: "The courtyard fills with yellow-clad devotees; keep phones away inside the shrines." }
    ],
    dayTrips: [],
    wiki: "Datia Palace"
  },
  {
    id: "burhanpur",
    name: "Burhanpur",
    native: "बुरहानपुर",
    state: "madhya-pradesh",
    lat: 21.3114, lng: 76.2289,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Burhanpur sits on the Tapti at the old gateway between north India and the Deccan, and was the Faruqi sultans' capital before the Mughals made it a base for their southern wars. Mumtaz Mahal died here in 1631, and the town still draws water through the Kundi Bhandara, an underground channel dug about 400 years ago.",
    arrive: "Indore's airport is about 180 km away, and Burhanpur station is on the main Mumbai to Itarsi line, with Khandwa Junction about 70 km away.",
    getAround: "Autos are the way around; Ahukhana and the Kundi Bhandara are short rides out of the old walled town.",
    attractions: [
      { name: "Kundi Bhandara", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Go down one of the wells to see the underground channel, dug in the early 1600s, which still carries water to the town." },
      { name: "Shahi Qila", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The Faruqi and Mughal palace on the Tapti; the hammam inside has painted ceilings in good condition." },
      { name: "Ahukhana", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Across the Tapti, the garden pavilion where Mumtaz Mahal was buried for about six months before her body went to Agra." },
      { name: "Jama Masjid", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built by the Faruqis in the 1590s, with an inscription in both Arabic and Sanskrit." },
      { name: "Raja Jai Singh's Chhatri", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "A domed chhatri on the Tapti for Mirza Raja Jai Singh of Amber, who died here in 1667; it looks best at sunset." },
      { name: "Dargah-e-Hakimi", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Dawoodi Bohra shrine in neat gardens just outside town, with a guest house and dining hall for pilgrims." },
      { name: "Shah Nawaz Khan's Tomb", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Locals call this black stone Mughal tomb the Kala Taj." },
      { name: "Gurudwara Badi Sangat", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Guru Nanak visited Burhanpur, and Guru Gobind Singh stayed here on his way south in 1708." }
    ],
    food: [
      { name: "Mutton korma and sheermal", where: "Eateries around the Jama Masjid", note: "Rich Mughal-style gravy with a soft, sweetish bread, best at dinner." },
      { name: "Banana chips", where: "Shops in the main market", note: "Burhanpur is one of India's biggest banana-growing districts, and the chips are fried fresh in local shops." }
    ],
    experiences: [
      { name: "Sunset on the Tapti", slot: "evening", hrs: 1, tags: ["nature", "heritage"], note: "Walk the bank below Shahi Qila as the light drops behind the old walls." }
    ],
    dayTrips: [
      { name: "Asirgarh Fort", hrs: 4, tags: ["heritage"], note: "About 20 km north, a hill fort once called the key to the Deccan, which Akbar took in 1601; there is a Shiva temple and a mosque inside." }
    ],
    wiki: "Burhanpur"
  },
  {
    id: "bandhavgarh",
    name: "Bandhavgarh",
    native: "बांधवगढ़",
    state: "madhya-pradesh",
    lat: 23.7179, lng: 81.0244,
    idealDays: 2,
    bestTime: "October to June",
    blurb: "Bandhavgarh is a tiger reserve in the hills of Umaria, run from the small village of Tala, with sal forest, grassy meadows and an old fort on a cliff right in the middle. It has one of the highest densities of tigers in India, and the core zones close from July to September.",
    arrive: "Jabalpur's Dumna Airport is about 170 km away, and Umaria station, about 35 km, is the nearest railhead, with Katni Junction about 100 km.",
    getAround: "You can only enter the park in a registered Gypsy with a guide, booked through the MP forest department's online portal; Tala village itself is small enough to walk.",
    attractions: [
      { name: "Tala zone safari", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The oldest and busiest core zone, with meadows, the fort cliffs and the reclining Vishnu at Shesh Shaiya on its route; book permits as early as you can." },
      { name: "Magadhi zone safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Open grassland and bamboo, good for tigers in the dry months and for herds of chital and sambar." },
      { name: "Khitauli zone safari", hrs: 3.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The quietest core zone, with fewer vehicles and good birding." },
      { name: "Panpatha buffer safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Easier to book at short notice than the core zones, and tigers do pass through." },
      { name: "Dhamokhar buffer safari", hrs: 3.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Entered from Parasi, about 14 km from Tala, with mixed forest and far fewer jeeps." },
      { name: "Baghel Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small museum near the park gate with belongings of the Rewa royal family, who once kept this forest as their hunting reserve." }
    ],
    food: [
      { name: "Poha and chai", where: "Tea stalls at the Tala gate", note: "Have a cup before the morning safari; most stalls open well before the gate." },
      { name: "Kodo and kutki dishes", where: "Lodge kitchens in Tala that cook local food", note: "Millets grown by Gond and Baiga farmers around the park, cooked as khichdi or kheer." }
    ],
    experiences: [
      { name: "Village walk around Tala", slot: "afternoon", hrs: 1.5, tags: ["nature"], note: "Walk the fields and village lanes at the edge of the park with a local guide, good for birds and quiet after the safari jeeps leave." }
    ],
    dayTrips: [],
    wiki: "Bandhavgarh National Park"
  },
  {
    id: "kanha",
    name: "Kanha",
    native: "कान्हा",
    state: "madhya-pradesh",
    lat: 22.2275, lng: 80.6450,
    idealDays: 3,
    bestTime: "October to June",
    blurb: "Kanha is a big tiger reserve of sal and bamboo forest broken by open meadows, in the Maikal hills of Mandla and Balaghat. It brought the hard-ground barasingha back from the edge of extinction, and Bhoorsingh the barasingha is its mascot on every signboard.",
    arrive: "Jabalpur's Dumna Airport and Jabalpur Junction are about four hours by road from Khatia gate, and Gondia station is closer to the Mukki side.",
    getAround: "Stay near Khatia or Mukki gate depending on your zones, and book Gypsy safaris online through the MP forest portal well ahead.",
    attractions: [
      { name: "Kanha zone safari", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The central meadows, where barasingha herds graze and tiger sightings are most common." },
      { name: "Kisli zone safari", hrs: 4, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Entered from Khatia gate, with sal forest, streams and a good chance of gaur." },
      { name: "Mukki zone safari", hrs: 4, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "The southern side of the park, quieter and closest to the Mukki gate lodges." },
      { name: "Sarhi zone safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "The least visited core zone, good if you want the forest with fewer jeeps." },
      { name: "Bamni Dadar", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The sunset point on a plateau inside the park, reached on some afternoon safari routes, with views over the valleys." },
      { name: "Kanha Museum", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A small interpretation centre at Kanha meadow on the park's animals, the barasingha recovery and the Baiga and Gond people." }
    ],
    food: [
      { name: "Poha and chai", where: "Stalls by Khatia and Mukki gates", note: "The pre-safari breakfast, eaten standing in the cold before dawn." },
      { name: "Kodo rice with dal", where: "Lodge kitchens around Khatia and Mukki", note: "A local millet cooked like rice, worth asking for if your lodge serves regional food." }
    ],
    experiences: [
      { name: "Baiga village walk", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "Some lodges arrange visits to Baiga villages in the buffer; go with someone the village knows, and ask before taking photos." }
    ],
    dayTrips: [],
    wiki: "Kanha Tiger Reserve"
  },
  {
    id: "pench",
    name: "Pench",
    native: "पेंच",
    state: "madhya-pradesh",
    lat: 21.7391, lng: 79.3368,
    idealDays: 2,
    bestTime: "October to June",
    blurb: "Pench is a teak and mixed forest reserve on the Madhya Pradesh and Maharashtra border, split down the middle by the Pench river and its reservoir. Kipling set much of The Jungle Book in these Seoni hills, and the park is good for leopards, wild dogs and big herds of chital as well as tigers.",
    arrive: "Nagpur's Dr Babasaheb Ambedkar International Airport is about 90 km from Turia gate, Nagpur Junction is the nearest major station, and Seoni is about 60 km.",
    getAround: "Most lodges sit along the road to Turia gate; book Gypsy safaris online, and arrange the Nagpur transfer through your lodge.",
    attractions: [
      { name: "Turia zone safari", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The most popular zone, with teak forest, open grassland and the Pench river; book early, as permits sell out." },
      { name: "Karmajhiri zone safari", hrs: 4, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Thicker forest with fewer jeeps, good for leopards and wild dogs." },
      { name: "Jamtara zone safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "The third core zone, quieter than Turia and good for birds along the streams." },
      { name: "Teliya buffer safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "A newer buffer zone about 4 km from Turia, easier to book at short notice." },
      { name: "Rukhad buffer safari", hrs: 3.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Hilly forest that forms part of the tiger corridor between Pench and Kanha." },
      { name: "Khawasa buffer safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Also called the wolf sanctuary area, with open scrub where wolves are sometimes seen." }
    ],
    food: [
      { name: "Poha and chai", where: "Tea stalls at Turia gate", note: "Breakfast before the morning safari, ready well before the gate opens." },
      { name: "Saoji chicken", where: "Dhabas along NH44 between Nagpur and Khawasa", note: "A fiery Nagpur-style curry with a dark masala, worth stopping for on the drive in." }
    ],
    experiences: [
      { name: "Birding along the Pench river", slot: "morning", hrs: 2, tags: ["nature", "wildlife"], note: "Ask your lodge for a naturalist; kingfishers, storks and fishing eagles work the river edge early in the day." }
    ],
    dayTrips: [],
    wiki: "Pench National Park"
  },
  {
    id: "amarkantak",
    name: "Amarkantak",
    native: "अमरकंटक",
    state: "madhya-pradesh",
    lat: 22.6733, lng: 81.7595,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Amarkantak is a cool, forested pilgrim town on the Maikal plateau where the Narmada begins, and the Son river rises close by. Old Kalachuri temples stand beside the Narmada Udgam kund, and the town is full of ashrams, sadhus and pilgrims starting the long Narmada parikrama.",
    arrive: "Pendra Road, about 40 km away, is the nearest railway station, and the nearest airports are Bilaspur's small Bilasa Devi Kevat Airport and Jabalpur's Dumna Airport.",
    getAround: "The temples and the Narmada Udgam are walkable; hire a jeep or auto for Kapildhara, Sonmuda and Mai ki Bagiya.",
    attractions: [
      { name: "Narmada Udgam Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The Narmada rises in the kund inside this white temple complex, where pilgrims bathe before beginning the parikrama." },
      { name: "Kalachuri temples", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Stone temples from the 11th century behind the Narmada Udgam, including the Karna Mandir and the Pataleshwar temple." },
      { name: "Kapildhara", hrs: 1.5, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The Narmada's first big fall, about 100 feet, with steps down to the base." },
      { name: "Dudhdhara", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A smaller milky-white fall about a kilometre downstream from Kapildhara, reached by a forest path." },
      { name: "Sonmuda", hrs: 1, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The source of the Son river, on the edge of the plateau with a long view over the valley; go at sunrise." },
      { name: "Mai ki Bagiya", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A small garden where the young Narmada is said to have played, known for the white gulbakawali flower." },
      { name: "Sarvodaya Jain Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A large new stone temple built without iron, holding a huge ashtadhatu image of Adinath." },
      { name: "Kabir Chabutra", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A quiet platform in the forest where the saint-poet Kabir is said to have meditated." }
    ],
    food: [
      { name: "Poha and kachori", where: "Stalls around the bus stand", note: "Hot breakfast on cold plateau mornings, eaten with sweet tea." },
      { name: "Simple thali", where: "Bhojanalayas near the Narmada Udgam", note: "Dal, rice, roti and sabzi, sattvik and cheap." }
    ],
    experiences: [
      { name: "Evening aarti at the Narmada Udgam", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Lamps are waved over the kund at dusk while pilgrims sing; stand near the steps for the best view." },
      { name: "Walk from Kapildhara to Dudhdhara", slot: "morning", hrs: 2, tags: ["nature"], note: "Go down the steps beside Kapildhara and follow the stream through the forest to the second fall." }
    ],
    dayTrips: [
      { name: "Achanakmar Tiger Reserve", hrs: 7, tags: ["wildlife", "nature"], note: "Sal forest on the road to Bilaspur in Chhattisgarh, with safaris from Achanakmar village." }
    ],
    wiki: "Amarkantak"
  },
  {
    id: "chitrakoot",
    name: "Chitrakoot",
    native: "चित्रकूट",
    state: "madhya-pradesh",
    lat: 25.1744, lng: 80.8691,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Chitrakoot is a pilgrim town on the Mandakini river, on the border of Madhya Pradesh and Uttar Pradesh, where Rama, Sita and Lakshmana are believed to have spent much of their exile. Days here follow the river and the forested Kamadgiri hill, with boats at Ram Ghat and pilgrims walking barefoot around the hill.",
    arrive: "Chitrakoot Dham (Karwi) station, about 10 km away, is the nearest railhead, and the nearest regular airports are at Prayagraj and Khajuraho, each 3 to 4 hours by road.",
    getAround: "Autos and shared tempos link Ram Ghat, Kamadgiri, Janaki Kund and Sati Anusuya; take a cab for Hanuman Dhara and Gupt Godavari.",
    attractions: [
      { name: "Ram Ghat", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The Mandakini aarti is held here at dusk, and the ghat is packed on Amavasya, the new-moon day." },
      { name: "Kamadgiri parikrama", hrs: 3, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Pilgrims walk the 5 km path around the hill barefoot, some prostrating all the way; start early to beat the heat." },
      { name: "Janaki Kund", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A calm stretch of the Mandakini where Sita is said to have bathed, with footprints carved on the rocks." },
      { name: "Sphatik Shila", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A rock by the river said to carry the footprints of Rama and Sita." },
      { name: "Sati Anusuya Ashram", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Upstream in the forest, where the sage Atri and his wife Anusuya are said to have lived; the riverbank here is green and quiet." },
      { name: "Gupt Godavari Caves", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Two caves about 18 km away with water running through them; expect to wade knee-deep in the second." },
      { name: "Hanuman Dhara", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Hundreds of steps lead up the hill to a spring that falls on an image of Hanuman, with wide views from the top." },
      { name: "Ramdarshan", hrs: 1, slot: "afternoon", tags: ["art", "spiritual"], cost: 0, closed: null, note: "A museum of the Ramayana told through paintings and models, run by the Deendayal Research Institute." }
    ],
    food: [
      { name: "Kachori and jalebi", where: "Stalls around Ram Ghat", note: "Pilgrims' breakfast after a dip in the Mandakini." },
      { name: "Peda", where: "Sweet shops near Ram Ghat", note: "Milk sweets sold as prasad, handy for the long Kamadgiri walk." }
    ],
    experiences: [
      { name: "Boat at dusk on the Mandakini", slot: "evening", hrs: 1, tags: ["spiritual", "nature"], note: "Hire a rowing boat at Ram Ghat and stay on the water through the aarti." }
    ],
    dayTrips: [
      { name: "Kalinjar Fort", hrs: 7, tags: ["heritage"], note: "A Chandela hill fort in Uttar Pradesh with the Neelkanth temple and rock-cut sculptures along its walls." }
    ],
    wiki: "Chitrakoot"
  },

  // Chhattisgarh
  {
    id: "raipur",
    name: "Raipur",
    native: "रायपुर",
    state: "chhattisgarh",
    lat: 21.2514, lng: 81.6296,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Raipur is Chhattisgarh's capital, a busy trading city of rice mills and steel with an older core of lakes and temples. Most people use it as a base for Sirpur, Rajim and the long road to Bastar, but its museums and the lakeside evenings at Telibandha are worth a day.",
    arrive: "Swami Vivekananda Airport is about 15 km east of the centre, and Raipur Junction is on the main line between Mumbai and Howrah.",
    getAround: "Autos and app cabs work well; Purkhauti Muktangan and the Jungle Safari are out in Nava Raipur, so do them together.",
    attractions: [
      { name: "Mahant Ghasidas Memorial Museum", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "One of the oldest museums in India, founded in 1875, with bronzes from Sirpur and a gallery on the state's tribes." },
      { name: "Purkhauti Muktangan", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "An open-air museum in Nava Raipur with life-size scenes of Bastar's villages, dances and crafts." },
      { name: "Nandanvan Jungle Safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A large safari park in Nava Raipur where buses take you through big enclosures of tigers, lions and bears." },
      { name: "Vivekananda Sarovar (Budha Talab)", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A big statue of Swami Vivekananda, who spent two boyhood years in Raipur, stands on an island in the lake." },
      { name: "Dudhadhari Math", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A 17th century Ram temple and monastery by the Maharajbandh tank, with murals of the Ramayana inside." },
      { name: "Mahamaya Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "An old goddess temple in Purani Basti, the oldest part of the city, busiest during Navratri." },
      { name: "Gol Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old central market, a maze of lanes selling cloth, utensils and everything else a household needs." }
    ],
    food: [
      { name: "Chila and fara", where: "Garh Kalewa, Mahant Ghasidas Museum grounds", note: "A state-run canteen of Chhattisgarhi food; chila is a rice-flour pancake, and fara are steamed rice dumplings tempered with mustard." },
      { name: "Dehrori", where: "Garh Kalewa, Mahant Ghasidas Museum grounds", note: "Fried rice-flour dumplings soaked in sugar syrup, a festival sweet you rarely find outside homes." },
      { name: "Gupchup and chaat", where: "Marine Drive, Telibandha Talab", note: "Gupchup is what Chhattisgarh calls pani puri, and the lakeside stalls get busy after dark." }
    ],
    experiences: [
      { name: "Evening at Telibandha Talab", slot: "evening", hrs: 1.5, tags: ["food"], note: "The lake promenade locals call Marine Drive fills with families and snack stalls after sunset." }
    ],
    dayTrips: [
      { name: "Rajim", hrs: 5, tags: ["spiritual", "heritage"], note: "About 45 km away where the Mahanadi, Pairi and Sondur meet, with the Rajiv Lochan temple and the Kuleshwar temple standing in the river." },
      { name: "Chandkhuri Kaushalya Mata Temple", hrs: 3, tags: ["spiritual"], note: "A temple to Rama's mother Kaushalya on an island in a lake, about 27 km from the city." },
      { name: "Champaran", hrs: 4, tags: ["spiritual"], note: "About 60 km away, the birthplace of the saint Vallabhacharya, visited by Pushtimarg devotees from Gujarat and Rajasthan." }
    ],
    wiki: "Raipur"
  },
  {
    id: "jagdalpur",
    name: "Jagdalpur",
    native: "जगदलपुर",
    state: "chhattisgarh",
    lat: 19.0871, lng: 82.0236,
    idealDays: 3,
    bestTime: "August to February",
    blurb: "Jagdalpur is the main town of Bastar, set among sal forest and paddy, and the seat of the old Bastar royal family who still lead the 75-day Bastar Dussehra. From here you reach Chitrakote, where the Indravati drops over a wide horseshoe cliff, the limestone caves of Kanger Valley and some of the liveliest weekly haats in India.",
    arrive: "Jagdalpur Airport has a few regional flights, Jagdalpur station is on the line from Visakhapatnam, and most people drive in from Raipur, about 300 km away.",
    getAround: "Hire a car and driver for the falls and caves, which lie 30 to 40 km out in different directions, and keep evenings for the town.",
    attractions: [
      { name: "Danteshwari Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The town temple of Bastar's goddess beside the palace, where the Dussehra rituals centre each autumn." },
      { name: "Bastar Palace", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The royal family's home next to the Danteshwari temple; you see it from outside, and the Dussehra chariot is pulled around it." },
      { name: "Anthropological Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Run by the Anthropological Survey of India, with Bastar masks, ghotul objects, musical instruments and hunting gear." },
      { name: "Dalpat Sagar", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A 400-year-old lake built to hold rainwater, with boats out to a small island temple and a musical fountain at night." },
      { name: "Sanjay Market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "The town's main market, where villagers bring mahua, tamarind, leaf plates and forest produce." },
      { name: "Chitradhara Falls", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small fall at Potanar village, about 19 km out on the Chitrakote road, a good stop on the way." }
    ],
    food: [
      { name: "Chapda chutney", where: "Weekly haats around Jagdalpur", note: "Red ants and their eggs ground with chilli and salt, sour and hot, sold in leaf cups." },
      { name: "Mandia pej", where: "Weekly haats around Jagdalpur", note: "A cooling ragi gruel drunk from leaf bowls on hot days." },
      { name: "Chila", where: "Small hotels on Main Road", note: "A rice-flour pancake with tomato chutney, Chhattisgarh's everyday breakfast." }
    ],
    experiences: [
      { name: "Weekly haat", slot: "morning", hrs: 3, tags: ["markets", "food"], note: "Ask your driver which village has its market that day; Tokapal and Lohandiguda are within an hour of town." },
      { name: "Bastar Dussehra chariot", slot: "evening", hrs: 2, tags: ["heritage", "spiritual"], note: "In October a huge two-storey wooden rath is pulled by hand around the Danteshwari temple, and villages from across Bastar come in." }
    ],
    dayTrips: [
      { name: "Chitrakote Falls", hrs: 5, tags: ["nature"], note: "About 38 km west, the Indravati pours over a wide horseshoe cliff; it is widest and brownest after the monsoon, and boats go near the base in winter." },
      { name: "Tirathgarh Falls and Kotumsar Cave", hrs: 6, tags: ["nature", "adventure"], note: "In Kanger Valley National Park, the falls step down in tiers and the cave has stalactites and blind fish; both shut in the monsoon." },
      { name: "Dantewada and Barsur", hrs: 9, tags: ["spiritual", "heritage"], note: "The main Danteshwari shrine at the meeting of two rivers, and the old temples of Barsur, including a pair of large Ganesh images." },
      { name: "Kondagaon dhokra workshops", hrs: 5, tags: ["art", "markets"], note: "Watch brass figures being cast by the lost-wax method in the craftsmen's villages around Kondagaon." }
    ],
    wiki: "Chitrakote Falls"
  },
  {
    id: "bilaspur-chhattisgarh",
    name: "Bilaspur",
    native: "बिलासपुर",
    state: "chhattisgarh",
    lat: 22.0786, lng: 82.1476,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Bilaspur is Chhattisgarh's second city, a railway headquarters on the Arpa river and a trading town for the rice and kosa silk of the plains around it. It is a good base for the Mahamaya temple at Ratanpur, the Devrani-Jethani temples at Tala and the sal forest of Achanakmar.",
    arrive: "Bilasa Devi Kevat Airport has a few flights, Raipur's airport is about 120 km away, and Bilaspur Junction is a major stop on the Mumbai to Howrah line.",
    getAround: "Autos cover the town; hire a cab for Ratanpur, Tala and Achanakmar, which lie in different directions.",
    attractions: [
      { name: "Kanan Pendari Zoo", hrs: 2, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "A large green zoo on the edge of town with tigers, bears and many deer, pleasant in the late afternoon." },
      { name: "Gol Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old market for cloth, steel utensils and kosa silk from Champa and Janjgir." },
      { name: "Mahamaya Temple, Ratanpur", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 25 km north in the old Kalachuri capital, one of the state's most visited goddess temples, very crowded in Navratri." },
      { name: "Ratanpur Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The ruined gates and walls of the Kalachuri capital, a short walk from the Mahamaya temple." },
      { name: "Ramtekri Temple, Ratanpur", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Ram temple on a hilltop above Ratanpur, with a view over the town and its tanks." },
      { name: "Devrani-Jethani Temples, Tala", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Two ruined 5th to 6th century temples on the Maniyari river, about 30 km out; look for the strange Rudra Shiva figure made up of animals." }
    ],
    food: [
      { name: "Chila and fara", where: "Small Chhattisgarhi eateries around Gol Bazaar", note: "Rice-flour pancakes and steamed rice dumplings, the local breakfast." },
      { name: "Gupchup", where: "Chaat stalls around Gol Bazaar in the evening", note: "Chhattisgarh's pani puri, with a sharp tamarind water." }
    ],
    experiences: [
      { name: "Kosa silk shopping", slot: "afternoon", hrs: 1.5, tags: ["markets", "art"], note: "Real kosa feels slightly coarse and has a natural honey sheen; ask to see the weave up close before you buy." }
    ],
    dayTrips: [
      { name: "Malhar", hrs: 4, tags: ["heritage"], note: "About 40 km away, the Pataleshwar Kedar temple and a site museum of early sculptures from one of Chhattisgarh's oldest towns." },
      { name: "Achanakmar Tiger Reserve", hrs: 6, tags: ["wildlife", "nature"], note: "Sal and bamboo forest on the road to Amarkantak, with jeep safaris and a forest rest house." }
    ],
    wiki: "Bilaspur, Chhattisgarh"
  },
  {
    id: "sirpur",
    name: "Sirpur",
    native: "सिरपुर",
    state: "chhattisgarh",
    lat: 21.3470, lng: 82.1847,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Sirpur is a village on the Mahanadi that was once Shripura, the capital of the Panduvanshi kings in the 6th to 8th centuries. Excavations here have uncovered brick temples, Buddhist and Jain monasteries and old market streets, and the Laxman Temple is one of the best-kept early brick temples in India.",
    arrive: "Raipur's Swami Vivekananda Airport and Raipur Junction are about 80 km away, and Mahasamund station is about 35 km.",
    getAround: "Come by car from Raipur, since the sites are spread over a few kilometres and there is little local transport.",
    attractions: [
      { name: "Laxman Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Built in brick in the 7th century by Queen Vasata in memory of her husband; the stone door frame is carved with Vishnu's avatars." },
      { name: "Sirpur site museum", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small museum next to the Laxman Temple with sculptures found across the site." },
      { name: "Gandheshwar Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A working Shiva temple on the Mahanadi bank, rebuilt with carved pieces from older temples." },
      { name: "Surang Tila", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A white stone platform reached by a steep flight of steps, with five shrines on top, four for Shiva and one for Ganesha." },
      { name: "Anand Prabhu Kuti Vihar", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Buddhist monastery built by the monk Anand Prabhu, with a seated Buddha still in the shrine at the back." },
      { name: "Swastik Vihar", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A monastery laid out in the shape of a swastika, next to Anand Prabhu Kuti." },
      { name: "Tivardev Vihar", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A large Buddhist monastery with carved door frames and the remains of monks' cells round a courtyard." },
      { name: "Mahanadi riverbank", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Walk down behind the Gandheshwar temple for sunset over the wide sandy river." }
    ],
    food: [
      { name: "Poha and bhajia", where: "Stalls near the Gandheshwar Temple", note: "Simple snacks; carry lunch from Raipur if you want more." },
      { name: "Chila", where: "Village tea stalls on the main road", note: "A rice-flour pancake made to order, with green chutney." }
    ],
    experiences: [
      { name: "Cycle round the excavations at dawn", slot: "morning", hrs: 2, tags: ["heritage"], note: "The sites are flat and close together, and the brick glows orange in the early light." }
    ],
    dayTrips: [
      { name: "Barnawapara Wildlife Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "Sal and teak forest about 40 km away with gaur, leopards and good birding on jeep safaris." }
    ],
    wiki: "Sirpur, Mahasamund"
  },
  {
    id: "kawardha",
    name: "Kawardha",
    native: "कवर्धा",
    state: "chhattisgarh",
    lat: 22.0059, lng: 81.2332,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Kawardha is a small town under the Maikal hills and the base for Bhoramdeo, an 11th century Shiva temple about 18 km away whose carvings earned it the name Khajuraho of Chhattisgarh. The old royal family still lives in its Italian marble palace in town, and the Bhoramdeo forest begins right behind the temple.",
    arrive: "Raipur's Swami Vivekananda Airport and Raipur Junction are about 120 km away by road.",
    getAround: "Hire a car for the day; Bhoramdeo, Madwa Mahal and Cherki Mahal are close to one another, about 18 km from town.",
    attractions: [
      { name: "Bhoramdeo Temple", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built by the Nagavanshi kings, its outer walls are carved with dancers, couples and Shiva in many forms, and it faces a pond ringed by hills." },
      { name: "Madwa Mahal", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "About 1 km away, a 14th century Shiva temple named after the madwa, the wedding canopy its shape recalls." },
      { name: "Cherki Mahal", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A small, plain Shiva temple near Bhoramdeo, quiet and usually empty." },
      { name: "Kawardha Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built in the late 1930s with Italian marble and set in large gardens, now partly a heritage hotel, so call ahead to visit." },
      { name: "Bhoramdeo Wildlife Sanctuary", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Sal forest in the Maikal hills behind the temple, part of the corridor towards Kanha." },
      { name: "Saroda Reservoir", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A reservoir in the hills west of town, a calm spot for sunset." }
    ],
    food: [
      { name: "Chila and fara", where: "Breakfast stalls near the bus stand", note: "Rice-flour pancakes and steamed dumplings with tomato chutney." },
      { name: "Chhattisgarhi thali", where: "Small hotels in the town market", note: "Rice, dal and seasonal greens such as lal bhaji, the local red amaranth." }
    ],
    experiences: [
      { name: "Bhoramdeo at first light", slot: "morning", hrs: 1.5, tags: ["heritage", "nature"], note: "Get there early, when mist sits on the pond and the carvings catch the low sun." }
    ],
    dayTrips: [
      { name: "Pachrahi", hrs: 3, tags: ["heritage"], note: "An excavation site on the Hanf river with the remains of old temples and finds going back centuries." }
    ],
    wiki: "Bhoramdeo Temple"
  },
  {
    id: "mainpat",
    name: "Mainpat",
    native: "मैनपाट",
    state: "chhattisgarh",
    lat: 22.8370, lng: 83.3150,
    idealDays: 2,
    bestTime: "July to February",
    blurb: "Mainpat is a cool plateau about 1,100 metres up in Surguja, often called the Shimla of Chhattisgarh, with waterfalls, viewpoints and sal forest. Tibetan refugees settled here in the early 1960s, so prayer flags, a monastery and momo stalls sit among the potato fields.",
    arrive: "Ambikapur, about 50 km away, has the nearest railway station and a small airport at Darima, and most travellers come by road from Raipur or Bilaspur.",
    getAround: "Hire a car from Ambikapur, as the viewpoints and falls are spread over the plateau and buses are rare.",
    attractions: [
      { name: "Tiger Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A waterfall in a forested gorge, about 7 km from the village centre, best from July to October." },
      { name: "Fish Point", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A stream tumbling through a rocky gorge, with steps down to the water." },
      { name: "Mehta Point", hrs: 1, slot: "evening", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The best-known viewpoint on the plateau, good at sunset and used for paragliding in season." },
      { name: "Ulta Pani", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A spot where water seems to flow uphill and parked cars roll up the slope, a trick of the land's tilt." },
      { name: "Jaljali", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A patch of spongy ground that bounces when you jump on it, a few km from the monastery." },
      { name: "Dhakpo Shedupling Monastery", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The main Tibetan monastery on the plateau, built in 1970; walk in quietly during morning prayers." }
    ],
    food: [
      { name: "Momos", where: "Small eateries in the Tibetan camps", note: "Steamed mutton or vegetable dumplings with a fiery red chutney." },
      { name: "Thukpa", where: "Small eateries in the Tibetan camps", note: "A noodle soup that hits the spot on cold winter evenings." }
    ],
    experiences: [
      { name: "Walk through the Tibetan camps", slot: "morning", hrs: 2, tags: ["spiritual", "markets"], note: "Prayer wheels, chortens and small shops selling woollens line the lanes; ask before photographing people." }
    ],
    dayTrips: [
      { name: "Thinthini Patthar", hrs: 3, tags: ["nature"], note: "Boulders near Darima, outside Ambikapur, that ring like metal when struck with a small stone." }
    ],
    wiki: "Mainpat"
  }
]);
