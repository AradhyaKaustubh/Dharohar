window.DH = window.DH || {};
DH.cities = DH.cities || [];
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

// Cities and towns of Maharashtra, Goa and Karnataka, for the state pages and the trip planner.
// Same shape as DH.destinations; Mumbai, Aurangabad, Goa, Hampi and Mysuru live there and are not repeated here.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([
  {
    id: "pune",
    name: "Pune",
    native: "पुणे",
    state: "maharashtra",
    lat: 18.5204, lng: 73.8567,
    idealDays: 3,
    bestTime: "October to February; Ganeshotsav in August or September",
    blurb: "Pune was the seat of the Peshwas, and the old peths around Shaniwar Wada still run on wadas, temples and sweet shops that shut after lunch. It is also a student and IT city, so the misal joints and Irani cafes are full from early morning.",
    arrive: "Pune International Airport at Lohegaon has flights from most metros, and Pune Junction gets fast trains from Mumbai, Bengaluru and Delhi.",
    getAround: "Autos and app cabs cover most of the city, and the Metro's Purple Line runs from Pimpri through Shivajinagar and the old city to Swargate.",
    attractions: [
      { name: "Shaniwar Wada", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Only the walls and gates survived the fire of 1828; the spikes on the Delhi Darwaza were meant to stop elephants." },
      { name: "Kasba Ganapati", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Pune's presiding deity, and the first Ganesha in the city's immersion procession every year." },
      { name: "Dagdusheth Halwai Ganapati Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The gold-covered Ganesha on Budhwar Peth; during Ganeshotsav the queue goes round the block." },
      { name: "Aga Khan Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 25, closed: null, note: "Gandhi was held here from 1942 to 1944, and Kasturba and Mahadev Desai, who both died here, have samadhis in the garden." },
      { name: "Raja Dinkar Kelkar Museum", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 100, closed: null, note: "One man's collection of lamps, nutcrackers, musical instruments and everyday brass from across India." },
      { name: "Pataleshwar Cave Temple", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An 8th-century rock-cut Shiva temple right on Jangli Maharaj Road, with a round Nandi pavilion in front." },
      { name: "Parvati Hill", hrs: 1.5, slot: "evening", tags: ["heritage", "spiritual", "nature"], cost: 0, closed: null, note: "Climb the hundred-odd steps at sunset; the Peshwa temples at the top look over the whole city." },
      { name: "Sinhagad Fort", hrs: 3, slot: "morning", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "Hike up from the foot at dawn, then eat kanda bhaji, pithla bhakri and curd in clay pots at the stalls on top." },
      { name: "Shinde Chhatri", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Mahadji Shinde's memorial in Wanowrie, carved in a Rajasthani style with stained glass inside." },
      { name: "Tulshibaug and Laxmi Road", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Tulshibaug sells brass pooja items and kitchen tools; Laxmi Road next door is lined with saree and gold shops." },
      { name: "Pu La Deshpande Garden", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A Japanese-style garden on Sinhagad Road, laid out on the Korakuen garden of Pune's twin city Okayama." }
    ],
    food: [
      { name: "Misal pav", where: "Bedekar Misal, Narayan Peth", note: "An old Pune misal, less fiery than the Kolhapur kind; go for breakfast, the queue builds by ten." },
      { name: "Bakarwadi", where: "Chitale Bandhu, Deccan Gymkhana", note: "Crisp, spiced spirals; Chitale famously shuts for a long afternoon break, so plan around it." },
      { name: "Shrewsbury biscuits", where: "Kayani Bakery, East Street, Camp", note: "Buttery biscuits sold by weight that often run out by afternoon." },
      { name: "Mastani", where: "Sujata Mastani, Sadashiv Peth", note: "A thick milkshake topped with ice cream and dry fruit, named after Bajirao's Mastani." }
    ],
    experiences: [
      { name: "Shaniwar Wada light and sound show", slot: "evening", hrs: 1, tags: ["heritage"], note: "The Peshwa story told on the fort walls after dark, in Marathi and English shows." },
      { name: "Ganeshotsav aartis in the old peths", slot: "evening", hrs: 2, tags: ["spiritual", "art"], note: "In August or September the mandals hold nightly aartis and dhol-tasha troupes play in the lanes." },
      { name: "Old city peth walk", slot: "morning", hrs: 2, tags: ["heritage", "food"], note: "Walk Kasba, Shaniwar and Sadashiv peths for wadas, small temples and breakfast stops before the traffic starts." }
    ],
    dayTrips: [
      { name: "Bhimashankar", hrs: 9, tags: ["spiritual", "nature"], note: "A jyotirlinga in forest about 110 km away; the monsoon brings fog, waterfalls and slippery steps." },
      { name: "Shivneri Fort and Lenyadri", hrs: 8, tags: ["heritage", "adventure"], note: "Shivaji's birthplace near Junnar, about 95 km north, with the Lenyadri caves close by." },
      { name: "Alandi and Dehu", hrs: 5, tags: ["spiritual"], note: "The samadhi of Sant Dnyaneshwar and the village of Sant Tukaram, where the palkhis leave for Pandharpur each June." },
      { name: "Rajgad and Torna", hrs: 10, tags: ["adventure", "heritage"], note: "Two of Shivaji's hill forts, each a steep day hike; start before dawn and pick one." }
    ],
    wiki: "Shaniwar Wada"
  },
  {
    id: "nashik",
    name: "Nashik",
    native: "नाशिक",
    state: "maharashtra",
    lat: 19.9975, lng: 73.7898,
    idealDays: 2,
    bestTime: "October to March; grape harvest from January to March",
    blurb: "Nashik sits on the Godavari, and Hindus know it as Panchavati, where Rama, Sita and Lakshmana lived in exile. The same hills now grow much of India's wine, so a day here can start at a ghat and end at a vineyard.",
    arrive: "Nashik Road railway station is on the main line from Mumbai, and Mumbai's Chhatrapati Shivaji Maharaj International Airport is about 170 km away; Ozar airport has a few flights.",
    getAround: "Autos cover the old city and Panchavati, but hire a cab for Trimbakeshwar and the vineyards on the Gangapur road.",
    attractions: [
      { name: "Ramkund", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The main ghat on the Godavari; come at dusk for the aarti, when lamps float downstream." },
      { name: "Kalaram Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A black-stone Rama temple from 1792; Ambedkar led a satyagraha here in 1930 for Dalit entry." },
      { name: "Sita Gufa", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A tiny cave where Sita is said to have prayed; the way in is a tight squeeze down narrow steps." },
      { name: "Kapaleshwar Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Up the steps opposite Ramkund; unusually, there is no Nandi facing the linga." },
      { name: "Trimbakeshwar Temple", hrs: 3, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A jyotirlinga 28 km away near the source of the Godavari; weekday mornings have the shortest queues." },
      { name: "Pandavleni Caves", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "About two dozen Buddhist caves cut some 2,000 years ago, a 15-minute climb up Trirashmi hill." },
      { name: "Sula Vineyards", hrs: 2, slot: "afternoon", tags: ["food"], cost: 0, closed: null, note: "Tastings are paid and fill up on weekends, so book; stay on for sunset over the Gangapur dam." },
      { name: "Muktidham Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A white marble temple at Nashik Road with all eighteen chapters of the Gita written on its walls." },
      { name: "Anjaneri Hill", hrs: 3, slot: "morning", tags: ["nature", "adventure", "spiritual"], cost: 0, closed: null, note: "Believed to be Hanuman's birthplace, a steady two-hour climb off the Trimbak road with a small temple on top." }
    ],
    food: [
      { name: "Misal pav", where: "Wood-fire misal places on the Gangapur road", note: "Nashik misal comes with a thin, fiery tarri; cool it down with buttermilk." },
      { name: "Chivda", where: "Kondaji Chivda shops in the old city", note: "The town's best-known snack, sold by the kilo for the train home." },
      { name: "Fresh grapes", where: "Roadside stalls on the Dindori and Pimpalgaon roads", note: "From January to March, farmers sell crates straight from the vines." }
    ],
    experiences: [
      { name: "Sunset vineyard tasting", slot: "evening", hrs: 2, tags: ["food", "nature"], note: "Sula, York and Soma are all on the Gangapur side; do one tasting and watch the sun drop over the dam." },
      { name: "Simhastha Kumbh Mela", slot: "morning", hrs: 4, tags: ["spiritual", "heritage"], note: "The next Kumbh at Nashik and Trimbakeshwar is in 2027; the bathing days fill every room for miles." }
    ],
    dayTrips: [
      { name: "Saptashrungi", hrs: 6, tags: ["spiritual", "nature"], note: "A Devi temple on a cliff about 60 km north, reached by steps or a funicular." },
      { name: "Bhandardara", hrs: 9, tags: ["nature"], note: "Arthur Lake and Randha Falls, and in late May the forests around fill with fireflies." },
      { name: "Yeola", hrs: 6, tags: ["art", "markets"], note: "A paithani weaving town about 80 km away; watch the looms before you buy." }
    ],
    wiki: "Trimbakeshwar Shiva Temple"
  },
  {
    id: "lonavala",
    name: "Lonavala and Khandala",
    native: "लोणावळा",
    state: "maharashtra",
    lat: 18.7546, lng: 73.4062,
    idealDays: 2,
    bestTime: "June to September for the rain, October to February for hikes",
    blurb: "Lonavala and Khandala sit on the Bor Ghat between Mumbai and Pune, and half of both cities drives up when the monsoon arrives. Come in the rain for waterfalls and fog, or in the dry months for the Buddhist caves at Karla and Bhaja and the forts above them.",
    arrive: "Lonavala railway station is on the Mumbai to Pune line, and Pune International Airport is about 65 km away.",
    getAround: "Hire an auto or cab for the caves and forts, which are 10 to 15 km out, and expect weekend jams in the monsoon.",
    attractions: [
      { name: "Karla Caves", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "The great chaitya hall still has its original wooden ribs; the Ekvira Devi temple at the top draws big weekend crowds." },
      { name: "Bhaja Caves", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Older than Karla, with a cluster of rock-cut stupas and a waterfall beside the steps in the monsoon." },
      { name: "Lohagad Fort", hrs: 3, slot: "morning", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "An easy climb on old stone steps; walk out along the Vinchukata, the scorpion-tail ridge." },
      { name: "Tiger's Leap", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A cliff edge with a long drop into the valley; in July the fog rolls over it and the corn sellers come out." },
      { name: "Bhushi Dam", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Water spills over its steps in the monsoon; it gets packed on weekends and the current can be strong." },
      { name: "Rajmachi Point, Khandala", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A roadside view across the valley to the twin Rajmachi forts and the railway tunnels of the ghat." },
      { name: "Duke's Nose", hrs: 2.5, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "A hike to the beak-shaped cliff above Khandala, named after the Duke of Wellington's nose." },
      { name: "Bedse Caves", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Quieter Buddhist caves near Kamshet, with a pillared verandah and traces of old paint." },
      { name: "Pawna Lake", hrs: 2, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A reservoir below Tung and Tikona forts; the lakeside campsites fill up for sunset." }
    ],
    food: [
      { name: "Chikki", where: "Maganlal Chikki, Lonavala market", note: "Groundnut, til and dry-fruit chikki, bought by the box." },
      { name: "Fudge", where: "Cooper's Fudge, Lonavala market", note: "An old Lonavala fudge shop; try the chocolate walnut." },
      { name: "Bhutta and kanda bhaji", where: "Stalls at Tiger's Leap and on the old highway", note: "Roasted corn with lime and chilli tastes best in a monsoon drizzle." }
    ],
    experiences: [
      { name: "Monsoon waterfall walk", slot: "morning", hrs: 3, tags: ["nature", "adventure"], note: "Go with a local group to Kune or Kataldhar falls, and keep away from the edges after heavy rain." },
      { name: "Paragliding at Kamshet", slot: "morning", hrs: 2, tags: ["adventure"], note: "Tandem flights run from October to May, about 25 km from Lonavala." }
    ],
    dayTrips: [
      { name: "Rajmachi", hrs: 9, tags: ["adventure", "heritage"], note: "Trek about 15 km each way to the twin forts of Shrivardhan and Manaranjan." },
      { name: "Tung and Tikona", hrs: 7, tags: ["adventure", "heritage"], note: "Two short, steep fort climbs above Pawna Lake; Tung is the scarier one." }
    ],
    wiki: "Karla Caves"
  },
  {
    id: "mahabaleshwar",
    name: "Mahabaleshwar",
    native: "महाबळेश्वर",
    state: "maharashtra",
    lat: 17.9237, lng: 73.6586,
    idealDays: 2,
    bestTime: "October to June; strawberries from December to April",
    blurb: "Mahabaleshwar was the summer capital of the old Bombay Presidency, a plateau of red earth, viewpoints and strawberry farms at about 1,350 m. The Krishna river rises in a temple here, and Shivaji's fort at Pratapgad is half an hour down the ghat.",
    arrive: "Pune International Airport is about 120 km away, and the nearest useful railway station is Satara, about 55 km away.",
    getAround: "Hire a cab for the day to cover the viewpoints, which are spread over several kilometres of forest road.",
    attractions: [
      { name: "Arthur's Seat", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The cliff where the Savitri valley falls away below you; go before the mist comes up." },
      { name: "Wilson Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The highest point on the plateau and the place for sunrise." },
      { name: "Elphinstone Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Long views down the valleys to the Konkan side; quieter than Arthur's Seat." },
      { name: "Kate's Point and Needle Hole", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Look for the rock with a hole through it, also called Elephant's Head, above the Krishna valley." },
      { name: "Bombay Point", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The sunset point, crowded with horses and corn sellers by six." },
      { name: "Venna Lake", hrs: 1.5, slot: "afternoon", tags: ["nature", "food"], cost: 0, closed: null, note: "Hire a rowboat, then eat corn pattice and strawberries at the stalls on the bank." },
      { name: "Panchganga and Old Mahabaleshwar Temples", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Five rivers, the Krishna among them, are said to rise here and flow from a stone cow's mouth." },
      { name: "Pratapgad Fort", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Shivaji met and killed Afzal Khan below these walls in 1659; the Bhavani temple is inside." },
      { name: "Mapro Garden", hrs: 1, slot: "afternoon", tags: ["food"], cost: 0, closed: null, note: "A fruit-products factory on the Panchgani road with a busy garden cafe for strawberry cream." },
      { name: "Lingmala Falls", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Best from August to October, when a short walk leads to a full fall." }
    ],
    food: [
      { name: "Strawberries and cream", where: "Farm stalls on the Panchgani road", note: "Buy the small, sharp local berries straight from the farms between December and April." },
      { name: "Corn pattice", where: "Stalls at Venna Lake and on Main Bazaar", note: "Grated corn patties fried with green chilli, a Mahabaleshwar speciality." },
      { name: "Parsi and Konkani dishes", where: "The Grapevine, Masjid Road", note: "A small, long-running restaurant; try the dhansak or the fish of the day." },
      { name: "Chikki and fudge", where: "Main Bazaar", note: "Shops sit side by side; strawberry crush is the local souvenir." }
    ],
    experiences: [
      { name: "Strawberry picking", slot: "morning", hrs: 1.5, tags: ["food", "nature"], note: "Farms around Bhilar and Gureghar let you pick your own from December to April." },
      { name: "Bhilar book village", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Maharashtra's Pustakanche Gaav, where Marathi books are laid out in villagers' homes for anyone to read." }
    ],
    dayTrips: [
      { name: "Kaas Plateau", hrs: 7, tags: ["nature"], note: "A flower plateau near Satara, part of the Western Ghats World Heritage Site; blooms run late August to October and need an online booking." },
      { name: "Tapola", hrs: 5, tags: ["nature"], note: "Boating on the Shivsagar backwaters of the Koyna dam, about 25 km away." },
      { name: "Panchgani", hrs: 4, tags: ["nature"], note: "Table Land, Parsi Point and old boarding schools, 20 km down the road." },
      { name: "Wai", hrs: 5, tags: ["heritage", "spiritual"], note: "Ghats on the Krishna with the Dholya Ganpati temple and the Menavali ghat seen in many Hindi films." }
    ],
    wiki: "Venna Lake"
  },
  {
    id: "kolhapur",
    name: "Kolhapur",
    native: "कोल्हापूर",
    state: "maharashtra",
    lat: 16.7050, lng: 74.2433,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kolhapur is the city of Ambabai, Kolhapuri chappals and a fiery mutton rassa that comes in a red and a white version. The Chhatrapati family still lives in the New Palace, and wrestlers still train in the red mud pits of the old taleems.",
    arrive: "Kolhapur Airport at Ujalaiwadi has flights from Mumbai and Bengaluru, and trains come into Chhatrapati Shahu Maharaj Terminus.",
    getAround: "Autos are cheap in town; take a cab for Panhala, Jyotiba and Kaneri.",
    attractions: [
      { name: "Mahalaxmi Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The black-stone Ambabai temple; for a few days around the turn of January and in November the setting sun reaches the goddess, the Kiranotsav." },
      { name: "New Palace Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Part of the palace is a museum of the family's arms, howdahs and hunting trophies; they still live in the rest." },
      { name: "Rankala Lake", hrs: 1.5, slot: "evening", tags: ["nature", "food"], cost: 0, closed: null, note: "The city's evening hangout; walk the bank at sunset and eat Kolhapuri bhel at the chowpatty." },
      { name: "Bhavani Mandap", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The old palace square a short walk from the Mahalaxmi temple, with the Tulja Bhavani shrine." },
      { name: "Khasbag Kusti Maidan", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An open-air wrestling arena built by Shahu Maharaj; the big bouts are held here in winter." },
      { name: "Panhala Fort", hrs: 2.5, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Shivaji slipped out of the siege here in 1660 while Baji Prabhu held the pass; see the Teen Darwaza and the granaries." },
      { name: "Jyotiba Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A hilltop temple 17 km away; at the Chaitra fair in April the whole hill turns pink with gulal." },
      { name: "Siddhagiri Gramjivan Museum, Kaneri", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Life-size sculptures of village life, from the blacksmith to the barber, at the Kaneri Math 12 km south." },
      { name: "Chappal Line", hrs: 1, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "The lane of Kolhapuri chappal shops near the Mahalaxmi temple; new leather softens after a week of wear." }
    ],
    food: [
      { name: "Kolhapuri misal", where: "Fadtare and Chorge misal centres", note: "The hottest misal in the state; the tarri is red with oil and chilli." },
      { name: "Tambda and pandhra rassa", where: "Mutton thali places like Hotel Opal", note: "A red, spicy mutton curry and a white one made with coconut and cashew, served together." },
      { name: "Kolhapuri bhel", where: "Rankala chowpatty", note: "Drier and spicier than Mumbai bhel." },
      { name: "Jaggery", where: "Shahu Market Yard", note: "Kolhapur's jaggery has a GI tag; buy cubes or powder from the traders." }
    ],
    experiences: [
      { name: "Morning at a taleem", slot: "morning", hrs: 1.5, tags: ["heritage"], note: "Wrestlers train in red earth pits at old taleems like Motibag; ask before you watch or take photos." },
      { name: "Navratri at Ambabai", slot: "evening", hrs: 2, tags: ["spiritual"], note: "The goddess is dressed in a different form each night, with aarti in the temple courtyard." }
    ],
    dayTrips: [
      { name: "Kopeshwar Temple, Khidrapur", hrs: 5, tags: ["heritage", "art"], note: "A 12th-century Shiva temple 60 km east, with a roofless pavilion and elephants carved round its base." },
      { name: "Dajipur Bison Sanctuary", hrs: 8, tags: ["wildlife", "nature"], note: "Gaur, forest and the Radhanagari dam about 80 km away; go early in the morning." },
      { name: "Narsobawadi", hrs: 4, tags: ["spiritual", "food"], note: "A Dattatreya shrine where the Krishna and Panchganga meet; buy the basundi and pedhas." }
    ],
    wiki: "Rankala Lake"
  },
  {
    id: "nagpur",
    name: "Nagpur",
    native: "नागपूर",
    state: "maharashtra",
    lat: 21.1458, lng: 79.0882,
    idealDays: 2,
    bestTime: "October to February; oranges from November to January",
    blurb: "Nagpur is the orange city in the middle of India, home of the Zero Mile Stone and of Deekshabhoomi, where Ambedkar became a Buddhist with lakhs of followers in 1956. It is also the gateway to the tiger reserves of Vidarbha, and the local food is hot, dark Saoji curry.",
    arrive: "Dr Babasaheb Ambedkar International Airport is in the south of the city, and Nagpur Junction is on the main Delhi to Chennai and Mumbai to Kolkata lines.",
    getAround: "The Metro's Orange and Aqua lines cross at Sitabuldi, and autos and cabs cover the rest.",
    attractions: [
      { name: "Deekshabhoomi", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A hollow stupa on the ground where Ambedkar took diksha; lakhs come on Dhammachakra Pravartan Din around Dussehra." },
      { name: "Dragon Palace Temple, Kamptee", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Buddhist temple 15 km out, built with Japanese help, with a sandalwood Buddha inside." },
      { name: "Futala Lake", hrs: 1.5, slot: "evening", tags: ["nature", "food"], cost: 0, closed: null, note: "Snack stalls line the lakefront, which is lit up after sunset." },
      { name: "Ambazari Lake", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The city's biggest lake, good for a morning walk along the bund." },
      { name: "Tekdi Ganesh Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A Ganesha temple on a hillock at Sitabuldi, one of the city's busiest." },
      { name: "Zero Mile Stone", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The British survey's centre point of India, with four stone horses round a sandstone pillar." },
      { name: "Sitabuldi Market", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The main shopping street for clothes, shoes and, in season, crates of oranges." },
      { name: "Central Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Locals call it Ajab Bangla; it opened in 1863 and has Vidarbha's sculpture and natural history." },
      { name: "Seminary Hills", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Wooded hills on the city's west side with a quiet Japanese garden." }
    ],
    food: [
      { name: "Saoji mutton", where: "Saoji bhojanalayas in Mahal and Itwari", note: "A black, chilli-heavy curry from the Saoji community; keep curd close." },
      { name: "Tarri poha", where: "Morning stalls around Sitabuldi and the railway station", note: "Poha drowned in a spicy chana tarri, topped with onion and sev." },
      { name: "Santra barfi", where: "Sweet shops across the city", note: "Orange barfi made with fresh pulp in winter; buy a box for the train." },
      { name: "Patodi rassa", where: "Vidarbha thali places", note: "Besan rolls in a hot gravy, the vegetarian answer to Saoji." }
    ],
    experiences: [
      { name: "Dhammachakra Pravartan Din", slot: "morning", hrs: 3, tags: ["spiritual", "heritage"], note: "Around Dussehra, lakhs of people come to Deekshabhoomi; book rooms early." },
      { name: "Saoji dinner", slot: "evening", hrs: 2, tags: ["food"], note: "Go with someone local to the Mahal side, and order buttermilk with everything." }
    ],
    dayTrips: [
      { name: "Ramtek and Khindsi Lake", hrs: 6, tags: ["spiritual", "heritage", "nature"], note: "A hilltop Rama temple linked to Kalidasa, 50 km north, with boating on Khindsi below." },
      { name: "Sevagram", hrs: 6, tags: ["heritage"], note: "Gandhi's ashram near Wardha, about 75 km away; his hut is kept as he left it." },
      { name: "Pench Tiger Reserve", hrs: 10, tags: ["wildlife"], note: "The Maharashtra side of Pench is about 70 km away; book safaris ahead." }
    ],
    wiki: "Deekshabhoomi"
  },
  {
    id: "alibaug",
    name: "Alibaug",
    native: "अलिबाग",
    state: "maharashtra",
    lat: 18.6414, lng: 72.8722,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Alibaug is Mumbai's weekend coast, an hour's ferry ride across the harbour, with sea forts, coconut groves and Koli fishing villages. The Angres ran their navy from here, and their Kolaba Fort still stands in the sea off the main beach.",
    arrive: "Ferries run from the Gateway of India to Mandwa jetty with a bus to Alibaug included, the nearest railway station is Pen, and the nearest airport is Mumbai's Chhatrapati Shivaji Maharaj International Airport.",
    getAround: "Autos and local cabs run between the beaches; a scooter or cab is easiest for Korlai and Kashid.",
    attractions: [
      { name: "Kolaba Fort", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "At low tide you can walk or take a horse cart across the sand; check the tide times, the water comes back fast." },
      { name: "Alibaug Beach", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Dark sand and a sunset behind Kolaba Fort." },
      { name: "Kihim Beach", hrs: 1.5, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "A quiet, wooded beach where Salim Ali watched birds as a boy." },
      { name: "Nagaon Beach", hrs: 2, slot: "afternoon", tags: ["beach", "adventure"], cost: 0, closed: null, note: "The busy one for banana boats and parasailing, backed by betel nut and coconut groves." },
      { name: "Korlai Fort and Lighthouse", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A Portuguese fort on a ridge; the village below still speaks its own Portuguese creole." },
      { name: "Revdanda and Chaul", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Ruined Portuguese walls and churches among coconut palms on the road to Korlai." },
      { name: "Kanakeshwar Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "About 700 steps up a forested hill to a Shiva temple; start early to beat the heat." },
      { name: "Magen Aboth Synagogue", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Bene Israel synagogue from 1910 in the middle of town; ask the caretaker to open it." },
      { name: "Kashid Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "White sand and clear water about 30 km south; weekends get crowded." }
    ],
    food: [
      { name: "Fish thali", where: "Family khanavals around Alibaug market", note: "Surmai or pomfret fry, a coconut curry, rice bhakri and pink sol kadhi." },
      { name: "Popti", where: "Village farms around Alibaug, December to February", note: "Beans, potatoes and eggs slow-cooked in a clay pot under bhamburdi leaves and hot coals." },
      { name: "Alibaug white onion", where: "Roadside sellers in February and March", note: "Sweet white onions sold in long braids; locals eat them raw with bhakri." }
    ],
    experiences: [
      { name: "Ferry from the Gateway of India", slot: "morning", hrs: 1.5, tags: ["nature", "heritage"], note: "Sit on the open deck for the harbour, the naval dockyard and the gulls following the boat." }
    ],
    dayTrips: [
      { name: "Murud-Janjira", hrs: 7, tags: ["heritage"], note: "The Siddis' sea fort, never taken by force, reached by sailboat from Rajpuri jetty about 50 km south." },
      { name: "Phansad Wildlife Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "Forest and birding between Kashid and Murud; go early with a forest guide." }
    ],
    wiki: "Kolaba Fort"
  },
  {
    id: "ganpatipule",
    name: "Ganpatipule and Ratnagiri",
    native: "गणपतीपुळे",
    state: "maharashtra",
    lat: 17.1452, lng: 73.2687,
    idealDays: 2,
    bestTime: "October to May; Alphonso mangoes in April and May",
    blurb: "Ganpatipule is a temple village on a long white beach, where pilgrims walk round the hill that is the god himself. Ratnagiri, about 25 km south, is Alphonso mango country and the town where Tilak was born and a Burmese king lived in exile.",
    arrive: "Ratnagiri railway station on the Konkan Railway is the closest, and the nearest airport is Kolhapur, about 140 km away.",
    getAround: "Autos and buses link the village with Ratnagiri; hire a cab for the coast road to Aare Ware and Jaigad.",
    attractions: [
      { name: "Swayambhu Ganpati Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The idol faces west to the sea, and devotees walk a one-km pradakshina round the hill behind it." },
      { name: "Ganpatipule Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Watch the sunset from the sand; swim only near the lifeguards, the currents are strong." },
      { name: "Aare Ware Beach", hrs: 1, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "Twin beaches seen from a cliff-top road; stop at the viewpoint on the way to Ratnagiri." },
      { name: "Prachin Konkan Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "An open-air museum of old Konkan village life laid out on a hillside near the beach." },
      { name: "Malgund", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The village of the Marathi poet Keshavsut, 2 km away, with his house kept as a memorial." },
      { name: "Jaigad Fort and Lighthouse", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An old fort guarding the mouth of the Shastri creek, with a lighthouse nearby." },
      { name: "Ratnadurg Fort", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The Bhagwati temple sits inside and a lighthouse on the tip, above Ratnagiri harbour." },
      { name: "Thibaw Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built for King Thibaw of Burma, exiled here by the British; it is now a small museum." },
      { name: "Lokmanya Tilak's Birthplace", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The house where Bal Gangadhar Tilak was born in 1856, in Ratnagiri's old quarter." }
    ],
    food: [
      { name: "Ukadiche modak", where: "Small hotels near the temple", note: "Steamed rice-flour modaks filled with coconut and jaggery, eaten with ghee." },
      { name: "Konkani fish thali", where: "Khanavals in Ganpatipule and Ratnagiri", note: "Bangda fry, fish curry, rice bhakri and sol kadhi." },
      { name: "Alphonso mangoes and aamras", where: "Ratnagiri markets and orchards, April to May", note: "Ask for Ratnagiri hapus and smell the stem end before you buy." },
      { name: "Kokum sherbet and amba poli", where: "Shops on the Ratnagiri road", note: "Kokum cools you down; amba poli is sun-dried mango leather." }
    ],
    experiences: [
      { name: "Mango orchard visit", slot: "morning", hrs: 2, tags: ["food", "nature"], note: "In April and May some farms let you watch the picking and the ripening in hay." },
      { name: "Sunset at Thibaw Point", slot: "evening", hrs: 1, tags: ["nature"], note: "A cliff-top garden above Bhatye beach and the Kajali creek in Ratnagiri." }
    ],
    dayTrips: [
      { name: "Marleshwar", hrs: 6, tags: ["spiritual", "nature"], note: "A cave Shiva temple with a waterfall beside it, best after the monsoon." },
      { name: "Pawas", hrs: 4, tags: ["spiritual"], note: "Swami Swaroopanand's ashram among coconut groves south of Ratnagiri." }
    ],
    wiki: "Ganpatipule"
  },
  {
    id: "lonar",
    name: "Lonar",
    native: "लोणार",
    state: "maharashtra",
    lat: 19.9765, lng: 76.5080,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Lonar is a farming town on the rim of a crater made by a meteorite strike in basalt, with a green, salty lake at the bottom. Old temples ring the lake, and in 2020 the water briefly turned pink.",
    arrive: "Jalna railway station is about 90 km away, and Chhatrapati Sambhajinagar Airport is about 150 km away.",
    getAround: "Walk the rim and the trails down to the lake; an auto can drop you at the Gomukh and Daitya Sudan temples.",
    attractions: [
      { name: "Crater rim viewpoint", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Start near the MTDC resort for the widest view of the whole bowl." },
      { name: "Trail down to the lake", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A steep walk of about 40 minutes down through scrub forest; carry water and climb back before noon." },
      { name: "Daitya Sudan Temple", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An old stone temple in town with carved outer walls, built for Vishnu's victory over the demon Lonasur." },
      { name: "Gomukh Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Spring water pours from a stone cow's mouth on the rim, and pilgrims bathe under it." },
      { name: "Kamalaja Devi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A small temple on the lake shore, reached from the trail down." },
      { name: "Motha Maruti Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A large reclining Hanuman whose stone is said to be magnetic." },
      { name: "Ambar Lake", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A much smaller crater just north of the main one, which locals call Chhota Lonar." }
    ],
    food: [
      { name: "Shev bhaji and bhakri", where: "Small dhabas near the bus stand", note: "A spicy gravy of thick sev, eaten with jowar bhakri." },
      { name: "Pithla bhakri and thecha", where: "Town khanavals and the MTDC resort", note: "Besan curry with a green chilli thecha; ask for less chilli if you need to." }
    ],
    experiences: [
      { name: "Sunrise on the rim", slot: "morning", hrs: 1.5, tags: ["nature"], note: "Mist sits on the lake at dawn and peacocks call from the forest below." },
      { name: "Birding by the lake", slot: "morning", hrs: 2, tags: ["wildlife"], note: "Look for peafowl, bee-eaters and waders along the shore." }
    ],
    dayTrips: [
      { name: "Sindkhed Raja", hrs: 4, tags: ["heritage"], note: "Jijabai's birthplace, about 35 km away, with her father's palace and old stepwells." },
      { name: "Shegaon", hrs: 7, tags: ["spiritual"], note: "The Gajanan Maharaj temple, about 140 km away, known for its clean, well-run pilgrim facilities." }
    ],
    wiki: "Lonar Lake"
  },
  {
    id: "shirdi",
    name: "Shirdi",
    native: "शिर्डी",
    state: "maharashtra",
    lat: 19.7645, lng: 74.4762,
    idealDays: 1,
    bestTime: "October to March; Thursdays and festivals are the busiest",
    blurb: "Shirdi is a small Deccan town that grew around one fakir, Sai Baba, who lived in a ruined mosque here until 1918. Almost everything worth seeing is within a few hundred metres of his samadhi.",
    arrive: "Shirdi Airport at Kakadi has a few daily flights, and Sainagar Shirdi railway station has trains from Mumbai and other cities.",
    getAround: "Walk; the main shrines are all close together, and shared cabs run to Shani Shingnapur and Nashik.",
    attractions: [
      { name: "Samadhi Mandir", hrs: 2, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Phones are not allowed inside, so use the lockers near the gates; queues are shortest late at night." },
      { name: "Dwarkamai", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The old mosque Sai Baba lived in; the dhuni fire he lit is still kept burning." },
      { name: "Chavadi", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Where he slept on alternate nights; the Thursday palkhi comes here." },
      { name: "Gurusthan", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The neem tree under which Sai Baba was first seen as a young man." },
      { name: "Lendi Baug", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "The garden he watered himself, with the Nanda Deep lamp kept alight." },
      { name: "Khandoba Mandir", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The temple where the priest Mhalsapati is said to have greeted him with 'Ya Sai', giving him his name." },
      { name: "Upasani Maharaj Ashram, Sakori", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The ashram of Sai Baba's disciple Upasani Maharaj, 5 km away and much quieter." }
    ],
    food: [
      { name: "Prasadalaya meals", where: "Sai Sansthan's Prasadalaya near the temple", note: "A huge, clean dining hall serving simple Maharashtrian meals to thousands a day." },
      { name: "Pedhas", where: "Sweet shops on the temple lane", note: "The usual offering; shops pack them in sealed boxes for travel." }
    ],
    experiences: [
      { name: "Kakad Aarti", slot: "morning", hrs: 1, tags: ["spiritual"], note: "The first aarti before dawn; passes are limited, so book early on the Sansthan's site." },
      { name: "Thursday palkhi", slot: "evening", hrs: 1, tags: ["spiritual"], note: "On Thursday nights Sai Baba's palkhi goes in procession with music and lamps." }
    ],
    dayTrips: [
      { name: "Shani Shingnapur", hrs: 5, tags: ["spiritual"], note: "The village famous for houses without doors, about 70 km away." },
      { name: "Ellora Caves", hrs: 9, tags: ["heritage", "art"], note: "About 110 km away; avoid Tuesday, when the caves are closed." }
    ],
    wiki: "Shirdi"
  },
  {
    id: "tadoba",
    name: "Tadoba (Chandrapur)",
    native: "ताडोबा",
    state: "maharashtra",
    lat: 20.2100, lng: 79.3700,
    idealDays: 2,
    bestTime: "October to June; March to May for sightings, if you can take the heat",
    blurb: "Tadoba is Maharashtra's oldest national park, dry teak and bamboo forest round a lake, and one of the best places in India to see a tiger. Chandrapur, the coal town nearby, has Gond-era walls, temples and royal tombs that most safari visitors drive straight past.",
    arrive: "Chandrapur railway station is about 45 km from the Moharli gate, and Nagpur's Dr Babasaheb Ambedkar International Airport is about 140 km away.",
    getAround: "Lodges arrange transfers and safari jeeps; you need a cab to see Chandrapur town.",
    attractions: [
      { name: "Core zone safari, Moharli gate", hrs: 3.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: "Tuesday", note: "Book on the forest department's site as soon as slots open; the core zone shuts on Tuesdays." },
      { name: "Buffer zone safari", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Gates like Agarzari, Devada and Junona are easier to book, and tigers use the buffer too." },
      { name: "Mahakali Temple, Chandrapur", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The town's main temple, built by the Gond kings and busiest during the Chaitra fair." },
      { name: "Gond Raja Samadhis", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Domed tombs of Chandrapur's Gond kings near the Anchaleshwar temple by the Jharpat river." },
      { name: "Chandrapur fort walls", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Gond-era walls run for several km round the old town, and gates like Jatpura are still in use." },
      { name: "Junona Lake", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A lake with the ruins of a Gond palace on its bank, at the edge of the buffer forest." },
      { name: "Bhadravati", hrs: 1.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Jain temple and the rock-cut Vijasan Buddhist caves, 25 km from Chandrapur." }
    ],
    food: [
      { name: "Varhadi thali", where: "Lodges and dhabas on the Chandrapur road", note: "Zunka, bhakri, thecha and patodi rassa, the food of Vidarbha." },
      { name: "Saoji chicken", where: "Small Saoji places in Chandrapur", note: "As hot as the Nagpur version; ask for curd on the side." }
    ],
    experiences: [
      { name: "Forest-edge nature walk", slot: "morning", hrs: 2, tags: ["nature", "wildlife"], note: "Lodges run guided walks outside the park for birds, tracks and trees." }
    ],
    dayTrips: [
      { name: "Anandwan, Warora", hrs: 5, tags: ["heritage"], note: "Baba Amte's community for people affected by leprosy, about 50 km away, with workshops open to visitors." },
      { name: "Markandadeo temples", hrs: 8, tags: ["heritage", "art"], note: "A group of carved Shiva temples on the Wainganga, about 120 km away." }
    ],
    wiki: "Tadoba Andhari Tiger Reserve"
  },
  {
    id: "matheran",
    name: "Matheran",
    native: "माथेरान",
    state: "maharashtra",
    lat: 18.9866, lng: 73.2707,
    idealDays: 2,
    bestTime: "October to May; the monsoon is lovely but the toy train may not run",
    blurb: "Matheran is a small hill station near Mumbai where cars are banned, so you walk red-earth paths under the trees between more than 30 viewpoints. The toy train from Neral has climbed up here since 1907.",
    arrive: "Neral Junction on the Mumbai suburban line is at the foot of the hill, and Mumbai's Chhatrapati Shivaji Maharaj International Airport is about 85 km away.",
    getAround: "Shared taxis go from Neral to the Dasturi car park, where you pay the town entry fee; after that it is walking, horses or hand-pulled rickshaws.",
    attractions: [
      { name: "Panorama Point", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The sunrise point at the north end, looking over Neral and the plains." },
      { name: "Louisa Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Look across to Prabal fort and the waterfalls on the cliffs opposite after the rains." },
      { name: "Alexander Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A quiet point over the valley, away from the horse traffic." },
      { name: "Echo Point", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Shout across the valley and hear it come back; it sits between Louisa Point and Charlotte Lake." },
      { name: "Charlotte Lake", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The town's water supply, with the small Pisarnath temple by the dam." },
      { name: "One Tree Hill", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A lone tree on a rocky spur, quieter than the points near the market." },
      { name: "Porcupine Point", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Also called Sunset Point; get there early in winter to find a spot." },
      { name: "Garbett Point", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A long walk out to the north end; few people make it this far." },
      { name: "Matheran Market", hrs: 1, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "One main street of chikki, fudge and leather chappal shops near the railway station." }
    ],
    food: [
      { name: "Chikki and fudge", where: "Shops on the main market road", note: "Matheran's chikki is the souvenir; try the chocolate fudge too." },
      { name: "Kanda bhaji and cutting chai", where: "Stalls at the viewpoints", note: "Hot onion fritters for the walk back, best when it is drizzling." }
    ],
    experiences: [
      { name: "Toy train from Neral", slot: "morning", hrs: 2.5, tags: ["heritage", "nature"], note: "The narrow-gauge climb takes about two and a half hours; book ahead, and expect it to be suspended in the monsoon." },
      { name: "Horse ride on the red paths", slot: "morning", hrs: 1, tags: ["adventure"], note: "Agree the route and the fare with the horse owner at Dasturi before you get on." }
    ],
    dayTrips: [],
    wiki: "Matheran"
  },
  {
    id: "panaji",
    name: "Panaji",
    native: "पणजी",
    state: "goa",
    lat: 15.4989, lng: 73.8278,
    idealDays: 2,
    bestTime: "November to February; Carnival in February",
    blurb: "Panaji, or Panjim, is Goa's small capital on the Mandovi, a town of tiled roofs, hill neighbourhoods and long lunches. Beyond the Latin Quarter, walk up Altinho and through Mala, then follow the river road out to Miramar and Dona Paula.",
    arrive: "Dabolim airport is about 30 km away and Manohar International Airport at Mopa about 45 km, and the nearest railway station is Karmali, near Old Goa.",
    getAround: "The centre is walkable; take Kadamba buses or a GoaMiles cab for Miramar, Dona Paula and Porvorim.",
    attractions: [
      { name: "Altinho", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The hill above the city, with the Archbishop's Palace and old Portuguese villas along quiet lanes." },
      { name: "Mala and the Maruti Temple", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The Hindu quarter next to Fontainhas; climb up to the Maruti temple for a view over the rooftops." },
      { name: "Panjim Municipal Market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Fish, strings of chorizo, poi and kokum; come before ten for the best of the catch." },
      { name: "Goa State Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Stone sculpture from Goa's old temples, Christian art and coins, near the Patto bridge." },
      { name: "Adil Shah Palace", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Panaji's oldest building, a sultan's palace that became the Portuguese viceroys' home, on the river road." },
      { name: "Miramar Beach", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The city's beach for an evening walk and a sunset where the Mandovi meets the sea." },
      { name: "Dona Paula", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A rocky headland at the mouth of the Zuari, with a jetty and views across to Mormugao harbour." },
      { name: "Dr Salim Ali Bird Sanctuary, Chorao", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Take the ferry from Ribandar; canoe rides through the mangroves depend on the tide." },
      { name: "Houses of Goa Museum, Porvorim", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Architect Gerard da Cunha's ship-shaped museum on how Goan houses were built and lived in." },
      { name: "Museum of Goa, Pilerne", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Subodh Kerkar's contemporary art space, with work about Goa's history and the sea." },
      { name: "Kala Academy", hrs: 2, slot: "any", tags: ["art"], cost: 0, closed: null, note: "Charles Correa's arts centre on the river; check the board for tiatr, concerts and natak." }
    ],
    food: [
      { name: "Bhaji pao", where: "Cafe Bhonsle, Panaji", note: "A breakfast plate of spiced potato or mixed bhaji with fresh pao and a cup of tea." },
      { name: "Crab xec xec and prawn rissois", where: "Mum's Kitchen, Miramar", note: "Recipes collected from Goan home kitchens, Hindu and Catholic." },
      { name: "Urrak and feni", where: "Joseph Bar, Fontainhas", note: "A tiny corner bar; urrak is the first, lighter cashew distillation, sold from March to May." }
    ],
    experiences: [
      { name: "Goa Carnival", slot: "afternoon", hrs: 3, tags: ["art"], note: "Floats and brass bands parade through Panaji in February, just before Lent." },
      { name: "Shigmo parade", slot: "afternoon", hrs: 3, tags: ["art", "heritage"], note: "The Hindu spring festival in March, with folk dancers, drums and floats along the riverfront." }
    ],
    dayTrips: [
      { name: "Corjuem Fort and Aldona", hrs: 4, tags: ["heritage", "nature"], note: "A small island fort on the Mapusa river and the old village houses of Aldona, about 20 km north." }
    ],
    wiki: "Panaji"
  },
  {
    id: "old-goa",
    name: "Old Goa",
    native: "पोरणें गोंय",
    state: "goa",
    lat: 15.5009, lng: 73.9116,
    idealDays: 1,
    bestTime: "November to February; the Feast of St Francis Xavier is on 3 December",
    blurb: "Old Goa was the Portuguese capital in the East until plague and a silting river emptied it, leaving huge churches standing in fields by the Mandovi. After Bom Jesus and the Se, most visitors leave, so the convents, ruins and hill chapels around them stay quiet.",
    arrive: "Karmali railway station is about 3 km away, and Dabolim airport is about 30 km.",
    getAround: "Walk between the churches, which are within a kilometre of each other; Kadamba buses run from Panaji every few minutes.",
    attractions: [
      { name: "Church of St Francis of Assisi", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Right next to the Se, with a painted ceiling and a gilded altar that most people skip." },
      { name: "Archaeological Museum, Old Goa", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: "Friday", note: "In the old Franciscan convent; the upstairs gallery has portraits of the Portuguese viceroys." },
      { name: "Church of St Cajetan", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Modelled on St Peter's in Rome; the gateway of Adil Shah's palace stands just beside it." },
      { name: "Viceroy's Arch", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The river gate each new viceroy walked through, with a statue of Vasco da Gama on top." },
      { name: "St Augustine Tower", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "One tall bell tower is all that stands of a huge Augustinian church on the Holy Hill." },
      { name: "Chapel of St Catherine", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built where Albuquerque entered the city on St Catherine's Day in 1510." },
      { name: "Church of Our Lady of the Rosary", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "One of the oldest churches here, with round corner towers and a view over the river." },
      { name: "Museum of Christian Art", hrs: 1, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Silver, ivory and vestments in the Santa Monica convent, once the largest nunnery in Asia." },
      { name: "Monte Chapel", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Our Lady of the Mount stands on a hill above the ruins; go for sunset over the Mandovi." }
    ],
    food: [
      { name: "Sannas and sorpotel", where: "Small restaurants on the Ribandar road", note: "Soft steamed rice cakes made with toddy, eaten with the spicy pork sorpotel." },
      { name: "Khaje and chonya", where: "Feast fair stalls around 3 December", note: "Ginger and jaggery sweet sticks and roasted gram, the classic Goan feast snacks." }
    ],
    experiences: [
      { name: "Feast of St Francis Xavier", slot: "morning", hrs: 3, tags: ["spiritual", "heritage"], note: "A novena from late November, then mass on 3 December and a big fair across the lawns." },
      { name: "Monte Music Festival", slot: "evening", hrs: 2, tags: ["art"], note: "Indian and Western classical concerts at the Monte chapel at sunset, usually in February." }
    ],
    dayTrips: [
      { name: "Ponda temples", hrs: 4, tags: ["spiritual", "heritage"], note: "The Shantadurga temple at Kavlem and the Mahalsa and Naguesh temples, all about 20 km away." },
      { name: "Bondla Wildlife Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "A small forest sanctuary with a deer park, about 40 km east." }
    ],
    wiki: "Church of St. Cajetan"
  },
  {
    id: "canacona",
    name: "Canacona (Agonda and Patnem)",
    native: "काणकोण",
    state: "goa",
    lat: 15.0100, lng: 74.0300,
    idealDays: 2,
    bestTime: "November to March",
    blurb: "Canacona is Goa's southernmost taluka, a run of quiet coves either side of Palolem where the beach huts come down every monsoon. Agonda and Galgibaga are turtle-nesting beaches, and the Cotigao forest runs right up behind them.",
    arrive: "Canacona railway station on the Konkan Railway is a few km from Palolem, and Dabolim airport is about 60 km away.",
    getAround: "Rent a scooter; buses run along the highway but not down to the smaller beaches.",
    attractions: [
      { name: "Agonda Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A long, calm beach with simple huts; the forest department guards olive ridley nests at one end in winter." },
      { name: "Patnem Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "Palolem's quieter neighbour, a short walk over the rocks, good for swimming and yoga." },
      { name: "Butterfly Beach", hrs: 1.5, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "A tiny cove reached by boat from Palolem or by a forest trail; check the tide before you walk." },
      { name: "Cola Beach", hrs: 2, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "A green freshwater lagoon sits behind the sand; the last stretch of road is rough." },
      { name: "Galgibaga Beach", hrs: 1.5, slot: "morning", tags: ["beach", "wildlife"], cost: 0, closed: null, note: "A casuarina-lined nesting beach for olive ridley turtles; keep clear of the fenced hatchery." },
      { name: "Talpona Beach", hrs: 1, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A quiet river-mouth beach just north of Galgibaga, with fishing canoes pulled up on the sand." },
      { name: "Cotigao Wildlife Sanctuary", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Climb the tree-top watchtowers at dawn for birds, langurs and maybe gaur." },
      { name: "Shri Mallikarjun Temple, Shristhal", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old temple at the centre of Canacona's village festivals, a short ride inland." }
    ],
    food: [
      { name: "Fish curry rice", where: "Family-run places on Agonda's beach road", note: "Kingfish or mackerel in a coconut and kokum curry, the Goan everyday lunch." },
      { name: "Mackerel recheado", where: "Beach shacks in Patnem and Agonda", note: "Whole fish stuffed with a red chilli and vinegar masala, then pan-fried." }
    ],
    experiences: [
      { name: "Turtle hatchling release", slot: "morning", hrs: 1, tags: ["wildlife", "beach"], note: "In the hatching season, forest staff at Galgibaga and Agonda let hatchlings go at dawn; ask at the hatchery." },
      { name: "Yoga by the sea", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Patnem and Agonda have drop-in classes through the season." }
    ],
    dayTrips: [
      { name: "Netravali and the bubbling lake", hrs: 6, tags: ["nature"], note: "Budbudyanchi Tali is a temple tank where bubbles rise from the bottom, near waterfalls in the Netravali sanctuary." },
      { name: "Gokarna", hrs: 8, tags: ["beach", "spiritual"], note: "About 90 km south in Karnataka, for the temple town and its cliff beaches." }
    ],
    wiki: "Agonda"
  },
  {
    id: "margao",
    name: "Margao and Salcete villages",
    native: "मडगांव",
    state: "goa",
    lat: 15.2832, lng: 73.9862,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Margao is the market town of Salcete, Goa's old Catholic heartland, and the villages around it are full of mansions built on 18th and 19th-century money. Spend a morning inside the Chandor and Loutolim houses, then end the day on Colva's long beach.",
    arrive: "Madgaon Junction on the Konkan Railway is in town, and Dabolim airport is about 25 km away.",
    getAround: "Autos and buses cover the town; hire a cab or scooter for the village houses, which are 10 to 15 km apart.",
    attractions: [
      { name: "Braganza House, Chandor", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Two branches of the family still live in its two wings and show you round; leave a donation." },
      { name: "Fernandes House, Chandor", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Said to be older than its neighbour, with gun holes and a hidden escape passage." },
      { name: "Palacio do Deao, Quepem", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A priest's house from 1787 with a garden on the Kushavati river; lunch here needs booking." },
      { name: "Holy Spirit Church", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A baroque church from 1675 in a square of old houses in the town centre." },
      { name: "Margao Municipal Market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Covered lanes for spices, chorizo, kokum and sannas, with the fish market nearby." },
      { name: "Ancestral Goa, Loutolim", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A model of a Goan village a century ago, with a long laterite carving of Sant Mirabai." },
      { name: "Goa Chitra Museum, Benaulim", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Thousands of farm tools, kitchen pots and carts collected from Goan villages by the artist Victor Hugo Gomes." },
      { name: "Rachol Seminary", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A 16th-century seminary above the Zuari, with a church full of gilded woodwork." },
      { name: "Colva Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A wide, long beach; walk north towards Sernabatim for a quieter sunset." }
    ],
    food: [
      { name: "Kingfish recheado and sannas", where: "Martin's Corner, Betalbatim", note: "A family place that grew from a roadside stall; book for weekend dinners." },
      { name: "Fish thali", where: "Longuinhos, Margao", note: "An old-school restaurant near the municipal garden; the thali changes with the catch." },
      { name: "Puri bhaji", where: "Cafe Tato, Margao", note: "A breakfast institution for puris with patal bhaji and a sweet to finish." }
    ],
    experiences: [
      { name: "Cycling the Salcete villages", slot: "morning", hrs: 3, tags: ["heritage", "nature"], note: "Ride between paddy fields from Chandor to Loutolim; start early, the roads get busy by ten." }
    ],
    dayTrips: [],
    wiki: "Braganza House"
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    native: "ಬೆಂಗಳೂರು",
    state: "karnataka",
    lat: 12.9716, lng: 77.5946,
    idealDays: 3,
    bestTime: "Pleasant all year; October to February is best",
    blurb: "Bengaluru began as Kempegowda's mud-fort town in 1537 and grew into a cantonment, a garden city and then India's tech capital. Under the traffic, the old city still runs on dawn flower markets, darshini breakfasts and the temples of Basavanagudi and Malleshwaram.",
    arrive: "Kempegowda International Airport is about 40 km north of the centre, and the main railway stations are KSR Bengaluru City, Yesvantpur and SMVT Bengaluru.",
    getAround: "Namma Metro's Purple and Green lines meet at Majestic, so ride them for long hops and take an auto or Namma Yatri for the last stretch; avoid the roads at peak hours.",
    attractions: [
      { name: "Lalbagh Botanical Garden", hrs: 2, slot: "morning", tags: ["nature", "heritage"], cost: 30, closed: null, note: "Climb the ancient Lalbagh Rock to Kempegowda's watchtower, then see the Glass House, which holds flower shows around 26 January and 15 August." },
      { name: "Krishna Rajendra Market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Go at six for the flower market, when jasmine, marigold and kanakambara are sold by the heap." },
      { name: "Bengaluru Fort", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Only the Delhi Gate and a Ganapati shrine remain of Hyder Ali's stone fort, a short walk from KR Market." },
      { name: "Tipu Sultan's Summer Palace", hrs: 1, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "A two-storey teak palace finished in 1791, next to the Kote Venkataramana temple." },
      { name: "Bull Temple and Dodda Ganapati", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A huge monolithic Nandi from Kempegowda's time, with the giant Ganapati temple at the foot of the hill." },
      { name: "Cubbon Park", hrs: 1.5, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "The red State Central Library and the High Court sit inside; on Sunday mornings the inner roads close to traffic." },
      { name: "Vidhana Soudha", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "The granite seat of the state legislature; on Sundays and public holidays it is lit up after dark." },
      { name: "Bangalore Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 230, closed: null, note: "The Wadiyars' Tudor-style palace off Jayamahal Road; take the audio guide." },
      { name: "National Gallery of Modern Art", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 20, closed: "Monday", note: "Modern Indian art in a 1920s mansion and a new wing on Palace Road, with shady lawns for a break." },
      { name: "Dakshinamukha Nandi Tirtha", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Malleshwaram temple found buried in 1997, where water flows from a stone Nandi's mouth onto a linga." },
      { name: "ISKCON Temple, Rajajinagar", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A hilltop Krishna temple; evenings and weekends are the most crowded." },
      { name: "Sankey Tank", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A Malleshwaram lake with a walking path, at its best at sunset." }
    ],
    food: [
      { name: "Rava idli and masala dose", where: "MTR, Lalbagh Road", note: "Rava idli was first made here when rice ran short in the Second World War; expect a wait at breakfast." },
      { name: "Masala dose", where: "Vidyarthi Bhavan, Gandhi Bazaar", note: "Crisp, ghee-heavy dosas served since 1943; closed on Fridays." },
      { name: "Benne masala dose", where: "CTR, Malleshwaram", note: "Central Tiffin Room's butter dose is soft inside and crisp outside; go early." },
      { name: "Idli, vade and chutney", where: "Brahmin's Coffee Bar, Shankarapuram", note: "A stand-up breakfast with chutney only, no sambar; it winds up by early afternoon." }
    ],
    experiences: [
      { name: "VV Puram food street", slot: "evening", hrs: 2, tags: ["food", "markets"], note: "A lane of snack stalls near Sajjan Rao Circle for akki rotti, holige, dose and sweets." },
      { name: "Malleshwaram breakfast walk", slot: "morning", hrs: 2, tags: ["food", "heritage"], note: "Start at CTR, walk past the 8th Cross market and the Kadu Malleshwara temple, and end with idli at Veena Stores." },
      { name: "A play at Ranga Shankara", slot: "any", hrs: 2, tags: ["art"], note: "A JP Nagar theatre with plays most days and cheap tickets; the cafe does good akki rotti and coffee." }
    ],
    dayTrips: [
      { name: "Nandi Hills", hrs: 5, tags: ["nature", "heritage"], note: "Leave at four for sunrise above the clouds, about 60 km north; stop at the Bhoga Nandeeshwara temple at the foot." },
      { name: "Lepakshi", hrs: 7, tags: ["heritage", "art"], note: "The Veerabhadra temple in Andhra Pradesh, about 120 km away, with a hanging pillar and painted ceilings." },
      { name: "Shivanasamudra Falls", hrs: 8, tags: ["nature"], note: "The Gaganachukki and Bharachukki falls on the Kaveri, about 130 km away; best from August to October." },
      { name: "Channapatna", hrs: 4, tags: ["art", "markets"], note: "The toy town on the Mysuru road; buy lacquered wooden toys straight from the workshops." }
    ],
    wiki: "Bangalore Palace"
  },
  {
    id: "coorg",
    name: "Coorg (Madikeri)",
    native: "ಕೊಡಗು",
    state: "karnataka",
    lat: 12.4244, lng: 75.7382,
    idealDays: 3,
    bestTime: "October to March; July to September if you like rain and can handle leeches",
    blurb: "Kodagu, or Coorg, is a hilly district of coffee estates, forest and Kodava families with their own language, dress and pork curry. Madikeri, the small town at its centre, is the base for the falls, the source of the Kaveri and the Tibetan settlement at Bylakuppe.",
    arrive: "Kannur International Airport and Mangaluru International Airport are each about three hours away, and Mysuru Junction, about 120 km away, is the nearest big railway station.",
    getAround: "Hire a car with a driver; buses link Madikeri, Kushalnagar and Virajpet, but the falls and estates need your own wheels.",
    attractions: [
      { name: "Raja's Seat", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "The Kodagu kings watched the sun set over the valleys from this garden; come early to get a bench." },
      { name: "Madikeri Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Tipu rebuilt it in stone; look for the two life-size mortar elephants and the old church museum inside." },
      { name: "Omkareshwara Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built in 1820 with a dome and corner turrets that look more like a mosque than a temple." },
      { name: "Gaddige", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The domed tombs of Kodagu's Haleri kings on a quiet rise at the edge of town." },
      { name: "Abbey Falls", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A short walk down through a private coffee estate to a hanging bridge facing the falls." },
      { name: "Talakaveri", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "The source of the Kaveri on the Brahmagiri hills, 45 km away; climb the steps behind the tank for the view." },
      { name: "Bhagamandala", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Three streams meet below the Bhagandeshwara temple with its Kerala-style roofs; stop on the way to Talakaveri." },
      { name: "Namdroling Monastery, Bylakuppe", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "The Golden Temple, home to thousands of monks, with three tall gilded statues in the main hall." },
      { name: "Nisargadhama", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A bamboo-forest island on the Kaveri near Kushalnagar, reached by a hanging bridge." },
      { name: "Mandalpatti", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A jeep climbs the last rough stretch to grassy ridges; go early for the view before the mist closes in." },
      { name: "Chelavara Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A tall fall in the south of the district near Cheyyandane; do not swim, the pool is deep." }
    ],
    food: [
      { name: "Pandi curry with kadambuttu", where: "Coorg Cuisinette, Madikeri", note: "Dark pork curry soured with kachampuli, eaten with steamed rice balls." },
      { name: "Akki otti and noolputtu", where: "Homestay breakfasts", note: "Thin rice rotis and string hoppers with chicken curry or coconut chutney." },
      { name: "Momos and thukpa", where: "Cafes in the Bylakuppe camps", note: "Tibetan home food near the monastery, cheap and filling." },
      { name: "Estate coffee and honey", where: "Shops on Madikeri's main road", note: "Buy coffee powder ground fresh, and wild honey from the forest." }
    ],
    experiences: [
      { name: "Coffee estate walk", slot: "morning", hrs: 2, tags: ["nature", "food"], note: "Homestay hosts walk you through the robusta and arabica rows, the pepper vines and the drying yards." },
      { name: "Elephant bath at Dubare", slot: "morning", hrs: 2, tags: ["wildlife"], note: "Cross the Kaveri by boat to watch the camp elephants scrubbed in the river in the morning." },
      { name: "Rafting on the Barapole", slot: "morning", hrs: 3, tags: ["adventure"], note: "Monsoon white water near Virajpet; Dubare has gentler runs later in the year." }
    ],
    dayTrips: [
      { name: "Iruppu Falls and Nagarhole", hrs: 8, tags: ["nature", "wildlife"], note: "Drive south to the Brahmagiri falls near Kutta, then through Nagarhole forest, watching for elephants on the road." }
    ],
    wiki: "Abbey Falls"
  },
  {
    id: "chikkamagaluru",
    name: "Chikkamagaluru",
    native: "ಚಿಕ್ಕಮಗಳೂರು",
    state: "karnataka",
    lat: 13.3161, lng: 75.7720,
    idealDays: 2,
    bestTime: "September to March",
    blurb: "Chikkamagaluru is where coffee first grew in India, from seven beans the Sufi Baba Budan is said to have carried back from Yemen. The town sits below the Baba Budangiri range, with Karnataka's highest peak, estate stays and the best Malnad waterfalls an hour's drive away.",
    arrive: "Chikkamagaluru railway station has trains from Bengaluru, and Mangaluru International Airport is about 150 km away.",
    getAround: "Hire a car or jeep; the hill roads are narrow, and the last stretch to some falls needs an estate jeep.",
    attractions: [
      { name: "Mullayanagiri", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Karnataka's highest peak at about 1,930 m; drive up early and climb the last few hundred steps to the small temple." },
      { name: "Baba Budangiri", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A cave shrine honoured by Hindus as the Dattatreya Peetha and by Muslims as Baba Budan's dargah." },
      { name: "Manikyadhara Falls", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A thin fall near Baba Budangiri where pilgrims stand under the water." },
      { name: "Jhari Falls", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Also called Buttermilk Falls; an estate jeep from Attigundi covers the last rough stretch." },
      { name: "Hebbe Falls", hrs: 2.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Reached by forest jeep from Kemmangundi; the water drops in two stages into a cold pool." },
      { name: "Kemmangundi", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "An old summer retreat of the Mysuru kings, with terraced gardens and the walk to Z Point." },
      { name: "Hirekolale Lake", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A reservoir 10 km out with the Mullayanagiri range behind it; go for sunset." },
      { name: "Ayyanakere", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "An old tank near Sakharayapatna, ringed by hills and quiet on weekdays." },
      { name: "Belavadi Veeranarayana Temple", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A Hoysala temple from around 1200 with three shrines, 29 km away on the Belur road." },
      { name: "Bhadra Tiger Reserve", hrs: 3, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Forest department jeep safaris start at Muthodi; River Tern Lodge runs boat trips on the reservoir." }
    ],
    food: [
      { name: "Akki rotti and chutney", where: "Small hotels in town and homestay breakfasts", note: "Rice rotis patted thin on a banana leaf, eaten hot with coconut chutney." },
      { name: "Halasina kadubu", where: "Homestays in the jackfruit season", note: "Sweet jackfruit batter steamed in leaves, from May to July." },
      { name: "Estate filter coffee", where: "Coffee outlets on the town's MG Road", note: "Buy freshly ground estate coffee and ask for the chicory mix you like." }
    ],
    experiences: [
      { name: "Coffee estate stay", slot: "morning", hrs: 2, tags: ["nature", "food"], note: "Walk the coffee, pepper and areca rows with the planter, then sit down to a Malnad breakfast." }
    ],
    dayTrips: [
      { name: "Sringeri", hrs: 8, tags: ["spiritual", "heritage"], note: "The Sharada Peetha on the Tunga, with the Vidyashankara temple's zodiac pillars, about 90 km away." },
      { name: "Horanadu", hrs: 8, tags: ["spiritual"], note: "The Annapoorneshwari temple, where every visitor is given a meal, about 100 km away." },
      { name: "Kudremukh trek", hrs: 10, tags: ["adventure", "nature"], note: "A full day on grassy ridges; you need a forest department permit and a local guide." }
    ],
    wiki: "Mullayanagiri"
  },
  {
    id: "belur-halebidu",
    name: "Belur and Halebidu",
    native: "ಬೇಲೂರು ಮತ್ತು ಹಳೇಬೀಡು",
    state: "karnataka",
    lat: 13.1626, lng: 75.8605,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Belur and Halebidu, 16 km apart, hold the finest Hoysala temples, carved in soapstone soft enough for sculptors to cut every bangle and fingernail. Since 2023 both towns, with Somanathapura, make up the Sacred Ensembles of the Hoysalas World Heritage Site.",
    arrive: "Hassan Junction, about 38 km away, is the nearest railway station, and Kempegowda International Airport in Bengaluru is about four hours by road.",
    getAround: "Hire a cab from Hassan for both towns; buses also run often between Belur, Halebidu and Hassan.",
    attractions: [
      { name: "Chennakeshava Temple, Belur", hrs: 2, slot: "morning", tags: ["heritage", "spiritual", "art"], cost: 0, closed: null, note: "Begun in 1117 by Vishnuvardhana; find the Darpana Sundari, the lady with the mirror, among the bracket figures." },
      { name: "Hoysaleswara Temple, Halebidu", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Twin shrines with giant Nandis; the lowest frieze has hundreds of elephants, no two alike." },
      { name: "Archaeological Museum, Halebidu", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Friday", note: "A small museum and sculpture garden on the temple lawns." },
      { name: "Kedareshwara Temple, Halebidu", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A smaller star-shaped temple a short walk from Hoysaleswara, usually empty." },
      { name: "Jain basadis, Basadi Halli", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Three Jain temples near Halebidu; the Parshvanatha basadi's black pillars are polished like mirrors." },
      { name: "Dwarasamudra Lake", hrs: 0.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The old Hoysala capital's lake, right beside the Halebidu temple; sit here at sunset." },
      { name: "Doddagaddavalli Lakshmi Devi Temple", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "An early Hoysala temple from 1113 with four shrines, off the Hassan road." },
      { name: "Yagachi Dam", hrs: 1, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A reservoir just outside Belur with boating and water sports." }
    ],
    food: [
      { name: "Banana-leaf meals", where: "Hotels near the Belur temple", note: "Rice, saaru, palya, pickle and buttermilk after a long morning of carvings." },
      { name: "Ragi mudde with bassaru", where: "Military hotels in Hassan", note: "Finger millet balls with a lentil and greens broth, the everyday lunch here." },
      { name: "Benne dose", where: "Breakfast hotels in Hassan town", note: "Small, thick butter dosas with coconut chutney." }
    ],
    experiences: [
      { name: "Guided temple walk", slot: "morning", hrs: 2, tags: ["heritage", "art"], note: "Hire an approved guide at the gate; the stories on the walls make much more sense with one." }
    ],
    dayTrips: [
      { name: "Shravanabelagola", hrs: 6, tags: ["heritage", "spiritual"], note: "The Bahubali statue on Vindhyagiri, about 80 km away." },
      { name: "Sakleshpur and Manjarabad Fort", hrs: 6, tags: ["heritage", "nature"], note: "A star-shaped fort built by Tipu above the Shiradi ghat, with coffee estates all round." },
      { name: "Shettihalli Rosary Church", hrs: 4, tags: ["heritage"], note: "A ruined church in the Hemavati backwaters that you can walk up to only in summer, when the water drops." }
    ],
    wiki: "Chennakeshava Temple, Belur"
  },
  {
    id: "badami",
    name: "Badami, Aihole and Pattadakal",
    native: "ಬಾದಾಮಿ",
    state: "karnataka",
    lat: 15.9186, lng: 75.6761,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Badami was Vatapi, capital of the early Chalukyas, and its red sandstone cliffs hold cave temples cut in the 500s above a green tank. With Aihole and Pattadakal close by, this is the place to see how South Indian temple building began.",
    arrive: "Badami railway station is about 5 km from town, and Hubballi Airport is about 105 km away.",
    getAround: "Walk to the caves and the fort; hire an auto or cab for Pattadakal, 22 km away, and Aihole, 35 km away.",
    attractions: [
      { name: "Badami Cave Temples", hrs: 2, slot: "morning", tags: ["heritage", "spiritual", "art"], cost: 25, closed: null, note: "Four caves: an 18-armed Nataraja in the first, Vishnu in the second and third, and Jain figures in the fourth." },
      { name: "Agastya Lake and Bhutanatha Temples", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The Bhutanatha temples sit at the water's edge; watch the sunset from the steps." },
      { name: "North Fort and Upper Shivalaya", hrs: 2, slot: "morning", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "Climb through a narrow gorge behind the museum to granaries, a watchtower and a 7th-century temple." },
      { name: "Malegitti Shivalaya", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small, early Chalukya temple perched on a boulder, a short scramble from town." },
      { name: "Archaeological Museum, Badami", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Friday", note: "Look for the Lajja Gauri figures from the surrounding villages." },
      { name: "Banashankari Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The Chalukyas' family goddess, 5 km away; the big fair is in January or February." },
      { name: "Mahakuta Temples", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Chalukya temples round a spring-fed tank 14 km away, where people still bathe." },
      { name: "Pattadakal Group of Monuments", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 40, closed: null, note: "Chalukya kings were crowned here; Queen Lokamahadevi built the Virupaksha temple around 740 to mark a win over the Pallavas." },
      { name: "Durga Temple Complex, Aihole", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 25, closed: null, note: "The apsidal Durga temple, the Lad Khan temple and a small museum share one ticketed enclosure." },
      { name: "Meguti Jain Temple and Ravanaphadi Cave, Aihole", hrs: 1.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Meguti carries Ravikirti's inscription of 634, and Ravanaphadi's walls have a dancing Shiva." }
    ],
    food: [
      { name: "Jolada rotti oota", where: "Khanavals near the Badami bus stand", note: "Jowar rotis with ennegai, kalu palya, chutney powders and curd." },
      { name: "Girmit and mirchi bajji", where: "Evening stalls in town", note: "Spiced puffed rice with chilli fritters, the North Karnataka snack." },
      { name: "Kardantu", where: "Sweet shops in Badami", note: "A dense sweet of edible gum, dry fruit and jaggery, made in nearby Gokak." }
    ],
    experiences: [
      { name: "Rock climbing on the sandstone", slot: "morning", hrs: 3, tags: ["adventure"], note: "Badami's cliffs are a known climbing spot; go with a local outfit that brings its own gear." },
      { name: "Pattadakal Dance Festival", slot: "any", hrs: 3, tags: ["art", "heritage"], note: "Classical dance with the temples as a backdrop, usually in January or February." }
    ],
    dayTrips: [
      { name: "Ilkal", hrs: 5, tags: ["art", "markets"], note: "The town of Ilkal sarees with their red pallu, about 60 km away past Aihole." },
      { name: "Kudalasangama", hrs: 5, tags: ["spiritual"], note: "Basavanna's samadhi where the Krishna and Malaprabha meet, about 75 km away." }
    ],
    wiki: "Badami cave temples"
  },
  {
    id: "gokarna",
    name: "Gokarna",
    native: "ಗೋಕರ್ಣ",
    state: "karnataka",
    lat: 14.5479, lng: 74.3188,
    idealDays: 2,
    bestTime: "October to March; Shivaratri in February or March is the big festival",
    blurb: "Gokarna is a Shaiva pilgrimage town whose Mahabaleshwar temple is said to hold the Atmalinga that Ravana carried from Kailash. South of town, a cliff path links four beaches that stay quieter than Goa's.",
    arrive: "Gokarna Road railway station on the Konkan Railway is about 10 km away, and Goa's Dabolim airport is about 140 km north.",
    getAround: "Walk the town and the beach trail; autos and boats link the beaches, and a road reaches Om Beach.",
    attractions: [
      { name: "Mahabaleshwar Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Men remove their shirts; the linga is touched through an opening in the floor of the sanctum." },
      { name: "Maha Ganapati Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Next door, for the boy Ganesha said to have tricked Ravana into setting the linga down." },
      { name: "Koti Teertha", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The temple tank where pilgrims bathe before darshan, ringed by small shrines." },
      { name: "Gokarna Beach", hrs: 1, slot: "evening", tags: ["beach", "spiritual"], cost: 0, closed: null, note: "The town beach where pilgrims take a dip; good for sunset, not for swimming." },
      { name: "Kudle Beach", hrs: 2, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A long curve of sand 20 minutes over the hill from town, with cafes for sunset." },
      { name: "Om Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "Two coves joined like the Om sign; swim only where the lifeguards say, the rip currents are dangerous." },
      { name: "Half Moon Beach", hrs: 1.5, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "A small cove reached by a 30-minute cliff path from Om Beach, or by boat." },
      { name: "Full Moon Beach", hrs: 1.5, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "The last cove on the trail, with a few shacks and rocks; carry water." },
      { name: "Mirjan Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A laterite fort 22 km away linked to Chennabhairadevi, the pepper queen of Gersoppa." },
      { name: "Rath Beedi", hrs: 1, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The car street from the temple, with pooja shops, old houses and cheap cafes." }
    ],
    food: [
      { name: "Fish thali", where: "Hotels on the Gokarna main road", note: "Bangude or kane fry with a coconut fish curry flavoured with teppal pepper." },
      { name: "Masala dose and filter coffee", where: "Udupi-style hotels on Rath Beedi", note: "The pilgrim breakfast, served fast and cheap." },
      { name: "Pancakes and fresh juice", where: "Namaste Cafe, Om Beach", note: "A long-running beach cafe for banana pancakes and a lime soda after the trail." }
    ],
    experiences: [
      { name: "Beach trail", slot: "morning", hrs: 3, tags: ["nature", "beach", "adventure"], note: "Walk from Kudle to Om, Half Moon and Full Moon, then take a boat back." },
      { name: "Shivaratri festival", slot: "any", hrs: 3, tags: ["spiritual", "heritage"], note: "Thousands come for the night vigil and the chariot pulled down Rath Beedi." }
    ],
    dayTrips: [
      { name: "Yana Rocks", hrs: 6, tags: ["nature", "spiritual"], note: "Two black rock towers in the forest about 50 km away, with a cave shrine at the base; add Vibhooti Falls nearby." },
      { name: "Murudeshwar", hrs: 6, tags: ["spiritual", "beach"], note: "The giant Shiva statue by the sea, about 75 km south." }
    ],
    wiki: "Om Beach"
  },
  {
    id: "udupi",
    name: "Udupi and Manipal",
    native: "ಉಡುಪಿ",
    state: "karnataka",
    lat: 13.3409, lng: 74.7421,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Udupi is a temple town built around the Krishna Matha founded by Madhvacharya, and it gave India the Udupi hotel and its masala dose. Malpe's harbour and beaches are 6 km away, and the student town of Manipal sits on the hill above.",
    arrive: "Udupi railway station is on the Konkan Railway, and Mangaluru International Airport is about 60 km south.",
    getAround: "Autos and private buses link Udupi, Manipal and Malpe; you only need a cab for Kaup and the day trips.",
    attractions: [
      { name: "Sri Krishna Matha", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Darshan is through the Kanakana Kindi, the window where Krishna is said to have turned to face the poet Kanakadasa." },
      { name: "Anantheshwara and Chandramouleeshwara Temples", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Two old Shiva temples on Car Street, older than the Krishna Matha itself." },
      { name: "Malpe fishing harbour", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Go at dawn to see the catch auctioned off the boats; wear shoes you do not mind ruining." },
      { name: "Malpe Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A wide beach with a sea walk pier; stay for the sunset." },
      { name: "St Mary's Island", hrs: 2, slot: "morning", tags: ["nature", "beach"], cost: 300, closed: null, note: "Boats from Malpe run from October to May to these basalt columns, formed when Madagascar broke away from India." },
      { name: "Kaup Beach and Lighthouse", hrs: 1.5, slot: "evening", tags: ["beach", "heritage"], cost: 0, closed: null, note: "Climb the 1901 lighthouse late in the day for the view down the coast." },
      { name: "Manipal End Point", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A hill edge over the Swarna river where Manipal students gather for sunset." },
      { name: "Hasta Shilpa Heritage Village", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Old houses from across India taken apart and rebuilt in Manipal by the collector Vijaynath Shenoy." },
      { name: "Padubidri Beach", hrs: 1, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A Blue Flag beach 25 km south, clean and well kept." },
      { name: "Kodi Bengre", hrs: 1, slot: "afternoon", tags: ["nature", "beach"], cost: 0, closed: null, note: "The sandbar where the Swarna meets the sea; a boat from Hoode drops you at Delta Beach." }
    ],
    food: [
      { name: "Masala dose and goli baje", where: "Mitra Samaj, Car Street", note: "An old vegetarian hotel next to the Matha; goli baje are soft, fluffy fritters." },
      { name: "Gadbad ice cream", where: "Diana, Kalsanka", note: "The tall layered sundae many say was first served here." },
      { name: "Prasada lunch", where: "Krishna Matha dining hall", note: "Rice, saaru and payasa served to everyone at noon." },
      { name: "Kori rotti", where: "Bunt lunch homes in Udupi and Malpe", note: "Spicy chicken curry poured over crisp, dry rice wafers." }
    ],
    experiences: [
      { name: "All-night Yakshagana", slot: "any", hrs: 3, tags: ["art"], note: "Touring troupes perform through the night from November to May; ask locals where a mela has set up." },
      { name: "Paryaya festival", slot: "morning", hrs: 3, tags: ["spiritual", "heritage"], note: "Every two years in January, worship at the Matha passes to the next of the eight mathas in a pre-dawn procession." }
    ],
    dayTrips: [
      { name: "Kollur Mookambika", hrs: 7, tags: ["spiritual", "nature"], note: "A Devi temple at the foot of Kodachadri, about 80 km north." },
      { name: "Karkala and Moodbidri", hrs: 7, tags: ["heritage", "spiritual"], note: "A Bahubali statue on a rock at Karkala and the thousand-pillar basadi at Moodbidri." },
      { name: "Maravanthe", hrs: 4, tags: ["beach", "nature"], note: "The highway runs between the sea and the Souparnika river for a stretch, about 55 km north." }
    ],
    wiki: "St. Mary's Islands"
  },
  {
    id: "mangaluru",
    name: "Mangaluru",
    native: "ಮಂಗಳೂರು",
    state: "karnataka",
    lat: 12.9141, lng: 74.8560,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Mangaluru is a port city of Tulu, Konkani, Beary and Kannada speakers, with red-tiled roofs and temples, churches and mosques side by side. Come hungry, because ghee roast, neer dosa, kori rotti and fish thalis all made their name on this coast.",
    arrive: "Mangaluru International Airport is at Bajpe, about 15 km from the centre, and the railway stations are Mangaluru Central and Mangaluru Junction.",
    getAround: "Private city buses go everywhere and cost little; autos and app cabs are easy to find.",
    attractions: [
      { name: "Kadri Manjunatha Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "See the 10th-century bronze Lokeshvara, then climb behind to the Pandava caves and the spouting tanks." },
      { name: "St Aloysius Chapel", hrs: 0.5, slot: "morning", tags: ["art", "heritage"], cost: 0, closed: null, note: "Every wall and ceiling was painted by the Jesuit Antonio Moscheni around 1899." },
      { name: "Kudroli Gokarnanatha Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Founded by Narayana Guru in 1912; at Dasara it is lit up and its idols lead the city procession." },
      { name: "Mangaladevi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The goddess the city is named after, in Bolar." },
      { name: "Sultan Battery", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Tipu's black-stone watchtower on the Gurupura river; take the ferry from here to Tannirbhavi." },
      { name: "Tannirbhavi Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A cleaner, calmer beach than Panambur, best at sunset." },
      { name: "Panambur Beach", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "The busy city beach, with snack stalls and kite festivals in season." },
      { name: "Someshwara Beach and Ullal Dargah", hrs: 1.5, slot: "afternoon", tags: ["beach", "spiritual"], cost: 0, closed: null, note: "Rocky Someshwara beach and the old dargah of Sayyid Muhammad Shareeful Madani are a short ride apart." },
      { name: "Old Port fish market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Go at dawn to watch boats unload mackerel, sardine and seer at the Bunder." },
      { name: "Pilikula Nisargadhama", hrs: 2.5, slot: "morning", tags: ["wildlife", "heritage"], cost: 0, closed: null, note: "A zoo, a lake and the Guttu House, a rebuilt Tulu landlord's home, 12 km north of the city." },
      { name: "Rosario Cathedral", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "One of the oldest Catholic parishes on this coast, near the old port." }
    ],
    food: [
      { name: "Fish meals", where: "Hotel Narayana, near Car Street", note: "Fried fish of the day with rice and a red fish curry, eaten fast at shared tables." },
      { name: "Prawn ghee roast and kane fry", where: "Giri Manja's, Car Street", note: "Small and crowded; order whatever fish is on the board that day." },
      { name: "Gadbad", where: "Pabbas, Lalbagh", note: "Ideal's flagship parlour; the gadbad comes in a tall glass." },
      { name: "Mangalore buns", where: "Udupi-style hotels across the city", note: "Sweet banana puris, soft and a little sour, with chutney at tea-time." }
    ],
    experiences: [
      { name: "Kambala", slot: "afternoon", hrs: 3, tags: ["heritage"], note: "Buffalo races in slushy paddy tracks on weekends from November to March; the big ones run past midnight." },
      { name: "Pili vesha", slot: "any", hrs: 2, tags: ["art"], note: "During Dasara and Krishna Janmashtami, painted tiger dancers go through the streets to drums." },
      { name: "Surfing at Mulki", slot: "morning", hrs: 2, tags: ["adventure", "beach"], note: "Lessons at Sasihithlu and Mulki, about 30 km north, from October to May." }
    ],
    dayTrips: [
      { name: "Dharmasthala", hrs: 7, tags: ["spiritual"], note: "The Manjunatha temple, run by a Jain family, feeds thousands of pilgrims every day; about 75 km east." },
      { name: "Kukke Subramanya", hrs: 9, tags: ["spiritual", "nature"], note: "A Subramanya temple in the forest at the foot of Kumara Parvatha, about 100 km away." },
      { name: "Moodbidri", hrs: 5, tags: ["heritage", "spiritual"], note: "The thousand-pillar Chandranatha basadi and other old Jain temples, about 35 km away." }
    ],
    wiki: "Panambur Beach"
  },
  {
    id: "shravanabelagola",
    name: "Shravanabelagola",
    native: "ಶ್ರವಣಬೆಳಗೊಳ",
    state: "karnataka",
    lat: 12.8580, lng: 76.4880,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Shravanabelagola is one of India's oldest Jain pilgrimage towns, set between two granite hills with a temple tank in the middle. On Vindhyagiri stands the 17 m Gommateshwara, carved from a single rock around 981, and on Chandragiri the emperor Chandragupta Maurya is said to have ended his life.",
    arrive: "Shravanabelagola railway station is on the Bengaluru to Hassan line, and Kempegowda International Airport is about 160 km away.",
    getAround: "Walk; both hills and the basadis are in the small town, and buses connect to Channarayapatna, 13 km away.",
    attractions: [
      { name: "Gommateshwara on Vindhyagiri", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "About 600 rock-cut steps, climbed barefoot; go before nine, while the rock is still cool." },
      { name: "Chandragiri Hill", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Smaller and quieter, with the Chavundaraya basadi and the cave where Bhadrabahu is said to have died." },
      { name: "Bhandara Basadi", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A long hall with all 24 tirthankaras standing in a row." },
      { name: "Akkana Basadi", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A Hoysala-style basadi with lathe-turned black stone pillars." },
      { name: "Jain Matha", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Old murals inside show scenes from Jain stories and the town's own history." },
      { name: "Jinanathapura", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A village 1 km away whose Shantinatha basadi is carved as finely as the Halebidu temples." },
      { name: "Kalyani tank", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "The town tank between the hills; sit on its steps at sunset with Vindhyagiri above you." }
    ],
    food: [
      { name: "Jain meals", where: "Bhojanalayas run by the Jain matha", note: "Simple meals without onion, garlic or root vegetables, served before sunset." },
      { name: "Idli, vade and khara bath", where: "Darshinis in Channarayapatna", note: "A filling breakfast before or after the climb." }
    ],
    experiences: [
      { name: "Mahamastakabhisheka", slot: "any", hrs: 4, tags: ["spiritual", "heritage"], note: "Every 12 years the statue is bathed from scaffolding in milk, turmeric and sandal paste; the next one is due in 2030." }
    ],
    dayTrips: [
      { name: "Belur and Halebidu", hrs: 8, tags: ["heritage", "art"], note: "The Hoysala temples, about 80 km west." },
      { name: "Melukote", hrs: 5, tags: ["spiritual", "heritage"], note: "The Cheluvanarayana and Yoga Narasimha temples on a hill about 50 km away; try the puliyogare." },
      { name: "Kambadahalli", hrs: 3, tags: ["heritage"], note: "The Panchakuta basadi, a five-shrine Jain temple from the Ganga period, 18 km away." }
    ],
    wiki: "Gommateshwara statue"
  },
  {
    id: "bidar",
    name: "Bidar",
    native: "ಬೀದರ್",
    state: "karnataka",
    lat: 17.9104, lng: 77.5199,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Bidar was the last capital of the Bahmani sultans, and their fort, madrasa and painted tombs are among the finest Islamic buildings in the Deccan. It also gave its name to Bidriware, the black metal inlaid with silver that is still made in the old town.",
    arrive: "Hyderabad's Rajiv Gandhi International Airport is about 150 km away, and Bidar railway station has trains from Hyderabad, Bengaluru and Mumbai.",
    getAround: "Autos are easy to find in town; hire one for the day to cover Ashtur and Narasimha Jharni.",
    attractions: [
      { name: "Bidar Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Find the mother-of-pearl inlay in the Rangin Mahal and the Solah Khamba mosque; ask the ASI staff to open locked rooms." },
      { name: "Mahmud Gawan Madrasa", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A college from 1472 whose one surviving minaret still carries green and yellow tiles." },
      { name: "Bahmani Tombs, Ashtur", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Ahmad Shah Wali's tomb has painted and gilded walls inside, and his urs is still held here." },
      { name: "Chaukhandi", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The octagonal tomb of the Sufi Khalil-ullah on a rise near Ashtur." },
      { name: "Barid Shahi Tombs", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Tombs of the dynasty that followed the Bahmanis, set in a garden west of the old city." },
      { name: "Gurudwara Nanak Jhira Sahib", hrs: 1, slot: "any", tags: ["spiritual", "food"], cost: 0, closed: null, note: "Built where Guru Nanak is said to have made a spring flow; eat at the langar." },
      { name: "Narasimha Jharni", hrs: 1, slot: "morning", tags: ["spiritual", "adventure"], cost: 0, closed: null, note: "Wade through waist-deep water in a tunnel to reach the Narasimha shrine, with bats overhead." },
      { name: "Chaubara", hrs: 0.5, slot: "evening", tags: ["heritage", "markets"], cost: 0, closed: null, note: "The old round tower at the centre of town, ringed by markets and food stalls in the evening." }
    ],
    food: [
      { name: "Biryani and kebabs", where: "Old-town restaurants near the Chaubara", note: "Hyderabad is close, and the biryani here is cooked much the same way." },
      { name: "Jolada rotti meals", where: "Khanavals near the bus stand", note: "Jowar rotis, a dal, a dry palya, raw onion and green chilli." }
    ],
    experiences: [
      { name: "Bidriware workshop", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Watch the metal blackened with soil from the fort, then buy straight from the craftsman." }
    ],
    dayTrips: [
      { name: "Basavakalyan", hrs: 6, tags: ["spiritual", "heritage"], note: "Where Basavanna gathered the Sharanas, with the Anubhava Mantapa and a tall Basava statue, about 80 km away." },
      { name: "Kalaburagi", hrs: 9, tags: ["heritage", "spiritual"], note: "The Bahmanis' first capital, with the domed mosque in Gulbarga Fort and the Khwaja Bande Nawaz dargah." }
    ],
    wiki: "Bidar Fort"
  },
  {
    id: "vijayapura",
    name: "Vijayapura (Bijapur)",
    native: "ವಿಜಯಪುರ",
    state: "karnataka",
    lat: 16.8302, lng: 75.7100,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Vijayapura, still Bijapur to most people, was the Adil Shahi capital, and its skyline is a field of domes, tombs and old watchtowers. The Gol Gumbaz is the one everyone knows, but the Ibrahim Rauza is the one people come back for.",
    arrive: "Vijayapura railway station has trains from Bengaluru, Mumbai and Hyderabad, and the nearest airports with regular flights are Kalaburagi and Belagavi.",
    getAround: "Hire an auto for the day; the monuments are spread across the walled city and just outside it.",
    attractions: [
      { name: "Gol Gumbaz", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Muhammad Adil Shah's tomb; go up to the whispering gallery at opening time, before the crowds start shouting." },
      { name: "Ibrahim Rauza", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 25, closed: null, note: "Ibrahim Adil Shah II's tomb and mosque, said to have inspired the Taj Mahal; look closely at the stone screens." },
      { name: "Jama Masjid", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Begun by Ali Adil Shah I; the floor is marked into prayer spaces and the mihrab is painted in gold." },
      { name: "Malik-e-Maidan", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A giant bronze cannon on the Sherza Burj, its muzzle shaped as a lion swallowing an elephant." },
      { name: "Bara Kaman", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The unfinished tomb of Ali Adil Shah II, left as a ring of tall arches." },
      { name: "Upli Burj", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A round watchtower with two long cannons on top and a view over the city." },
      { name: "Gagan Mahal", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The royal hall with a huge central arch, now inside a public garden." },
      { name: "Taj Bawdi", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A large stepped tank in the old city, named after Ibrahim Adil Shah II's queen Taj Sultana." },
      { name: "Jod Gumbaz", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Twin domed tombs of the general Khan Muhammad and his teacher Abdul Razzaq." },
      { name: "Mehtar Mahal", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A narrow three-storey gateway with carved stone balconies, on the way to the Jama Masjid." }
    ],
    food: [
      { name: "Jolada rotti oota", where: "Khanavals near the bus stand", note: "Crisp kadak rotti with shenga chutney, ennegai and curd." },
      { name: "Mirchi bajji and girmit", where: "Evening stalls near Gandhi Chowk", note: "The town's snack hour, with sweet chai on the side." },
      { name: "Grapes and raisins", where: "Market yard and roadside sellers, January to April", note: "The district grows most of Karnataka's grapes; buy local raisins to take home." }
    ],
    experiences: [
      { name: "Monument round by auto", slot: "morning", hrs: 3, tags: ["heritage"], note: "Start at Gol Gumbaz at opening, then work west past Mehtar Mahal, the Jama Masjid and Gagan Mahal." }
    ],
    dayTrips: [
      { name: "Almatti Dam", hrs: 5, tags: ["nature"], note: "The Krishna dam about 60 km away, with terraced gardens and an evening fountain show." },
      { name: "Basavana Bagewadi", hrs: 4, tags: ["spiritual"], note: "Basavanna's birthplace, about 45 km away." }
    ],
    wiki: "Gol Gumbaz"
  },
  {
    id: "kabini",
    name: "Kabini (Nagarhole)",
    native: "ಕಬಿನಿ",
    state: "karnataka",
    lat: 11.9560, lng: 76.3480,
    idealDays: 2,
    bestTime: "October to June; April and May for the big elephant gatherings",
    blurb: "Kabini is the southern edge of Nagarhole, where the backwaters of the Kabini dam draw elephants, gaur and tigers to the shore in the dry months. There is no town, only lodges and forest, so plan your days round the morning and afternoon safaris.",
    arrive: "Mysuru Junction is about 80 km away, and Kempegowda International Airport in Bengaluru is about five hours by road.",
    getAround: "You need a car to get here; the lodges run the safaris and boat trips.",
    attractions: [
      { name: "Nagarhole morning safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Forest department jeeps and buses leave from the Kabini side at dawn; book online well ahead." },
      { name: "Nagarhole afternoon safari", hrs: 3, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "The late light on the backwater grasslands is the best time for elephant herds." },
      { name: "Kabini boat safari", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A motorboat along the backwaters for elephants at the water's edge, otters and river terns." },
      { name: "Kabini Dam", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The dam at Beechanahalli that made the backwaters; the river below is full after the rains." },
      { name: "Bheemanakolli Temple", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A small temple on the backwaters near the lodges, quiet early in the day." },
      { name: "Backwater birding walk", hrs: 1.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Walk the lodge edges at dawn for kingfishers, ospreys and grey-headed fish eagles." }
    ],
    food: [
      { name: "Ragi mudde and naati koli saaru", where: "Military hotels on the HD Kote road", note: "Finger millet balls with a country chicken curry, the food of the Mysuru countryside." },
      { name: "Lodge meals", where: "Your lodge", note: "Most stays include all meals; ask the cook for akki rotti at breakfast." }
    ],
    experiences: [
      { name: "Coracle ride", slot: "afternoon", hrs: 1, tags: ["nature"], note: "Round bamboo boats on the quiet backwaters, run by some of the lodges." }
    ],
    dayTrips: [
      { name: "Bandipur Tiger Reserve", hrs: 6, tags: ["wildlife"], note: "The neighbouring reserve, about 70 km south, with its own safaris." },
      { name: "Mysuru", hrs: 9, tags: ["heritage"], note: "The palace city, about 80 km away, for a break from the forest." }
    ],
    wiki: "Nagarhole National Park"
  },
  {
    id: "dandeli",
    name: "Dandeli",
    native: "ದಾಂಡೇಲಿ",
    state: "karnataka",
    lat: 15.2500, lng: 74.6200,
    idealDays: 2,
    bestTime: "October to May",
    blurb: "Dandeli is a paper-mill town on the Kali river, with the thick forest of the Kali Tiger Reserve all around it. People come for white-water rafting, hornbills and the small chance of a black panther on a jeep safari.",
    arrive: "Alnavar Junction is about 32 km away, and Hubballi Airport is about 75 km away.",
    getAround: "Hire a jeep or cab; most camps and homestays arrange rides to the rapids and viewpoints.",
    attractions: [
      { name: "Kali Tiger Reserve jeep safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Safaris leave from near the Kulgi nature camp; black panthers live here, but sightings are rare." },
      { name: "Syntheri Rocks", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A tall granite rock face with the Kaneri river rushing past its base, down a short flight of steps." },
      { name: "Kavala Caves", hrs: 2, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "Limestone caves with a natural Shivalinga, reached by several hundred steps down." },
      { name: "Supa Dam", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A tall dam on the Kali near Ganeshgudi, with a viewpoint over the reservoir." },
      { name: "Sykes Point", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A cliff above the Kali valley, the place for sunset." },
      { name: "Moulangi Eco Park", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A forest park on the Kali where you can sit on the rocks by the river." },
      { name: "Old Magazine House, Ganeshgudi", hrs: 2, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A Jungle Lodges birding camp where hornbills and Malabar trogons come to the bird baths." }
    ],
    food: [
      { name: "Camp meals", where: "Homestays and riverside camps", note: "Rice, saaru, palya and a fish fry when the cook can get it." },
      { name: "Jolada rotti oota", where: "Khanavals in Dandeli town", note: "Jowar rotis, ennegai and curd for a cheap lunch." }
    ],
    experiences: [
      { name: "Rafting on the Kali", slot: "morning", hrs: 2.5, tags: ["adventure"], note: "Runs go from Ganeshgudi through a string of rapids; operators set the season by the water released upstream." },
      { name: "Kayaking and coracle rides", slot: "afternoon", hrs: 1.5, tags: ["adventure", "nature"], note: "Calmer water near Ganeshgudi for kayaks, coracles and a dip in the rock pools." }
    ],
    dayTrips: [
      { name: "Sathodi Falls", hrs: 6, tags: ["nature"], note: "A broad waterfall near Yellapur, about 60 km away." },
      { name: "Sirsi and Sahasralinga", hrs: 8, tags: ["spiritual", "nature"], note: "The Marikamba temple in Sirsi, and river rocks carved with hundreds of lingas at Sahasralinga." },
      { name: "Ulavi", hrs: 6, tags: ["spiritual"], note: "The samadhi of the Sharana Channabasavanna, deep in the forest." }
    ],
    wiki: "Dandeli"
  },
  {
    id: "murudeshwar",
    name: "Murudeshwar",
    native: "ಮುರುಡೇಶ್ವರ",
    state: "karnataka",
    lat: 14.0940, lng: 74.4846,
    idealDays: 1,
    bestTime: "October to May",
    blurb: "Murudeshwar is a seaside temple town where a 37 m Shiva statue sits on Kanduka hill, looking out over the Arabian Sea. The temple's tall gopura has a lift to the top, and Netrani Island offshore is Karnataka's main dive site.",
    arrive: "Murudeshwar railway station on the Konkan Railway is about 2 km from the temple, and Mangaluru International Airport is about 160 km south.",
    getAround: "Walk around the temple and beach; take an auto or bus to Bhatkal and Honnavar.",
    attractions: [
      { name: "Murudeshwar Temple and Raja Gopura", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Take the lift up the gopura for a view down on the statue and the sea." },
      { name: "Shiva statue on Kanduka Hill", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Walk round the base; the cave below tells the Atmalinga story in sculpture." },
      { name: "Murudeshwar Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The beach either side of the temple point, at its best at sunset." },
      { name: "Bhatkal", hrs: 1.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "About 16 km south, with stone-roofed Jain basadis, old temples and Navayath mosques." },
      { name: "Idagunji Mahaganapati Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A standing two-armed Ganesha in a village temple about 25 km north." },
      { name: "Apsarakonda Falls and Beach", hrs: 1.5, slot: "afternoon", tags: ["nature", "beach"], cost: 0, closed: null, note: "A small waterfall and a rocky beach near Honnavar, about 35 km north." },
      { name: "Kasarkod Beach", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A Blue Flag beach at Honnavar, clean and quiet at sunset." },
      { name: "Sharavathi backwaters, Honnavar", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Boats go upriver from the Honnavar jetty through mangroves and small islands." }
    ],
    food: [
      { name: "Lunch by the sea", where: "Naveen Beach Restaurant, next to the temple", note: "Ask for a window table to look at the statue and the waves." },
      { name: "Bhatkali biryani", where: "Restaurants in Bhatkal", note: "The Navayath biryani, heavy on onion and green chilli, quite unlike the Hyderabadi kind." },
      { name: "Fish thali", where: "Small hotels on the temple road", note: "Anjal or bangude fry with rice and a coconut curry." }
    ],
    experiences: [
      { name: "Scuba diving at Netrani Island", slot: "morning", hrs: 4, tags: ["adventure", "beach"], note: "Boats leave early from Murudeshwar between October and May; beginners can do a try dive." }
    ],
    dayTrips: [
      { name: "Jog Falls", hrs: 8, tags: ["nature"], note: "About 90 km inland up the Sharavathi valley; best from August to November." },
      { name: "Kollur Mookambika", hrs: 5, tags: ["spiritual"], note: "A Devi temple at the foot of Kodachadri, about 50 km away through Bhatkal." },
      { name: "Gokarna", hrs: 6, tags: ["spiritual", "beach"], note: "The temple town and its cliff beaches, about 75 km north." }
    ],
    wiki: "Murudeshwar"
  },
  {
    id: "srirangapatna",
    name: "Srirangapatna",
    native: "ಶ್ರೀರಂಗಪಟ್ಟಣ",
    state: "karnataka",
    lat: 12.4200, lng: 76.6930,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Srirangapatna is an island in the Kaveri that was Tipu Sultan's capital until the British stormed it in 1799. His summer palace, his tomb and the ruins of his fort are a short ride from the much older Ranganathaswamy temple.",
    arrive: "Srirangapatna railway station is on the Bengaluru to Mysuru line, and Mysore Airport is about 25 km away.",
    getAround: "Hire an auto for half a day; the sites are a few kilometres apart on the island.",
    attractions: [
      { name: "Sri Ranganathaswamy Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The temple the town is named after, with Ranganatha reclining on the serpent Adishesha." },
      { name: "Daria Daulat Bagh", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 25, closed: "Friday", note: "Tipu's teak summer palace, its walls painted with the battle of Pollilur." },
      { name: "Gumbaz", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The domed tomb of Tipu, his father Hyder Ali and his mother, with ivory-inlaid doors." },
      { name: "Tipu's death spot and Water Gate", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small marker shows where Tipu fell in 1799, near the gate where the British broke in." },
      { name: "Colonel Bailey's Dungeon", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A vaulted prison by the river where British officers were chained to the walls." },
      { name: "Masjid-e-Ala", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Tipu's mosque with two tall minarets, near the Bangalore Gate." },
      { name: "Sangama", hrs: 0.5, slot: "evening", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "Where the two arms of the Kaveri meet again at the island's east end; calm at sunset." },
      { name: "Ranganathittu Bird Sanctuary", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Take the boat round islets of nesting painted storks and pelicans, with crocodiles sunning on the rocks." },
      { name: "Wellesley Bridge", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A stone bridge over the Kaveri from 1804, still in use." }
    ],
    food: [
      { name: "Maddur vade", where: "Maddur, on the old Bengaluru road", note: "Crisp onion and semolina fritters, best straight from the kadai." },
      { name: "Ragi mudde and naati koli saaru", where: "Military hotels on the Mysuru highway", note: "The Mandya lunch; eat the mudde by swallowing, not chewing." },
      { name: "Puliyogare", where: "Temple prasada counter", note: "Tamarind rice in a leaf cup, if you are there at the right time." }
    ],
    experiences: [
      { name: "Coracle ride at Balmuri Falls", slot: "afternoon", hrs: 1, tags: ["nature"], note: "A small cascade over a weir on the Kaveri near the KRS road, popular with families." }
    ],
    dayTrips: [
      { name: "Melukote", hrs: 5, tags: ["spiritual", "heritage"], note: "Hilltop temples and the Yoga Narasimha shrine about 35 km north." },
      { name: "Shivanasamudra Falls", hrs: 6, tags: ["nature"], note: "The twin Kaveri falls, about 75 km east; fullest after the monsoon." }
    ],
    wiki: "Daria Daulat Bagh"
  },
  {
    id: "shivamogga",
    name: "Shivamogga",
    native: "ಶಿವಮೊಗ್ಗ",
    state: "karnataka",
    lat: 13.9299, lng: 75.5681,
    idealDays: 2,
    bestTime: "October to March; July to September for the waterfalls",
    blurb: "Shivamogga is the gateway to the Malnad, a busy town on the Tunga where the plains give way to forest, areca and paddy. An elephant camp, a lion safari and river sanctuaries are within half an hour, and Agumbe and Jog Falls are a longer drive further in.",
    arrive: "Shivamogga Airport, opened in 2023, has a few daily flights, and Shivamogga Town railway station has trains from Bengaluru and Mysuru.",
    getAround: "Autos work in town; hire a cab for the camps, sanctuaries and day trips.",
    attractions: [
      { name: "Sakrebailu Elephant Camp", hrs: 1.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Get there by half past eight to see the elephants bathed in the Tunga backwaters." },
      { name: "Tyavarekoppa Lion and Tiger Safari", hrs: 2, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "A safari park 10 km out, where a bus takes you through the lion and tiger enclosures." },
      { name: "Shivappa Nayaka Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A wooden palace of the Keladi kings by the Tunga, now a small sculpture museum." },
      { name: "Gajanur", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The Tunga dam near the elephant camp, a picnic spot by the water." },
      { name: "Mandagadde Bird Sanctuary", hrs: 1, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A river island on the Thirthahalli road where egrets and cormorants nest from July to October." },
      { name: "Kudli", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Where the Tunga and Bhadra meet, 16 km away, with old temples and a Sringeri matha branch." },
      { name: "Kote Seetharamanjaneya Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "An old temple inside what is left of the town's fort." }
    ],
    food: [
      { name: "Malnad meals", where: "Old vegetarian hotels in town", note: "Rice, saaru, tambuli and pickles on a banana leaf." },
      { name: "Akki rotti and kadubu", where: "Homestays around the district", note: "Rice rotis and steamed dumplings with chutney and a dollop of butter." }
    ],
    experiences: [
      { name: "Areca and pepper farm visit", slot: "morning", hrs: 2, tags: ["nature", "food"], note: "Farms around town show how areca is boiled and dried and how pepper is picked." }
    ],
    dayTrips: [
      { name: "Jog Falls", hrs: 8, tags: ["nature"], note: "About 105 km away; stay at Sagara if you want more than a quick look." },
      { name: "Agumbe", hrs: 7, tags: ["nature"], note: "The rainforest village of Malgudi Days, with a sunset point and a king cobra research station." },
      { name: "Kuppalli", hrs: 6, tags: ["heritage", "art"], note: "Kuvempu's family home, now a museum, and the Kavishaila rocks where he rests." },
      { name: "Kodachadri", hrs: 10, tags: ["adventure", "nature"], note: "Jeeps climb most of the way; walk the last stretch to the Sarvajna Peetha at the top." }
    ],
    wiki: "Shivamogga"
  },
  {
    id: "jog-falls",
    name: "Jog Falls and Sagara",
    native: "ಜೋಗ ಜಲಪಾತ",
    state: "karnataka",
    lat: 14.2294, lng: 74.8124,
    idealDays: 2,
    bestTime: "August to November, when the dam releases water; in summer the falls can be thin",
    blurb: "Jog Falls is where the Sharavathi drops about 253 m into a gorge in four streams known as Raja, Rani, Roarer and Rocket. Sagara, 30 km away, is the town to stay in, with the Keladi and Ikkeri temples and the Linganamakki backwaters close by.",
    arrive: "Talaguppa railway station is about 15 km away, and Shivamogga Airport is about 100 km away.",
    getAround: "Buses and autos run from Sagara and Talaguppa; hire a cab for the temples and backwaters.",
    attractions: [
      { name: "Jog Falls viewpoint", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Come in the morning before the mist closes in; the falls are fullest from August to October." },
      { name: "Steps to the foot of the falls", hrs: 2.5, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Over a thousand steps lead down towards the pool; they are sometimes closed after rain, so ask at the gate." },
      { name: "Linganamakki Dam", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The dam upstream that decides how much water reaches the falls." },
      { name: "Keladi", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The first Keladi Nayaka capital, with the carved Rameshwara and Veerabhadra temples and a small museum." },
      { name: "Ikkeri Aghoreshwara Temple", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A large granite temple at the Keladi kings' second capital, with a big Nandi in front." },
      { name: "Varadahalli", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Sridhara Swamy's ashram in the forest near Sagara, with a spring believed to heal." },
      { name: "Honnemaradu", hrs: 2, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "An island-dotted stretch of the Linganamakki backwaters for coracles and camping." },
      { name: "Sigandur Chowdeshwari Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A forest temple across the Sharavathi backwaters, very popular with local pilgrims." }
    ],
    food: [
      { name: "Havyaka meals", where: "Homestays around Sagara", note: "Tambuli, majjige huli and appe midi pickle made from tiny local mangoes." },
      { name: "Akki rotti and kesari bath", where: "Hotels in Sagara town", note: "A cheap breakfast before the drive to the falls." }
    ],
    experiences: [
      { name: "Monsoon at the falls", slot: "morning", hrs: 2, tags: ["nature"], note: "In July the mist can hide the falls for an hour at a time; wait it out with tea and bajji at the stalls." }
    ],
    dayTrips: [
      { name: "Banavasi", hrs: 5, tags: ["heritage", "spiritual"], note: "The old Kadamba capital with the Madhukeshwara temple, about 60 km away." },
      { name: "Gudavi Bird Sanctuary", hrs: 4, tags: ["wildlife"], note: "A wetland near Sorab where egrets, ibises and cormorants nest in the monsoon." },
      { name: "Murudeshwar", hrs: 8, tags: ["spiritual", "beach"], note: "Down the ghat to the coast, about 90 km away." }
    ],
    wiki: "Jog Falls"
  },
  {
    id: "chitradurga",
    name: "Chitradurga",
    native: "ಚಿತ್ರದುರ್ಗ",
    state: "karnataka",
    lat: 14.2251, lng: 76.3980,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Chitradurga is a town of granite boulders round the Elusuttina Kote, the seven-ringed fort of the Nayakas that Hyder Ali took in 1779. Every child here knows the story of Onake Obavva, who held off Hyder's soldiers at a gap in the wall armed with only a pestle.",
    arrive: "Chitradurga railway station has trains from Bengaluru and Hubballi, and Kempegowda International Airport is about 200 km away.",
    getAround: "Walk the fort; autos go out to Chandravalli and Jogimatti.",
    attractions: [
      { name: "Chitradurga Fort", hrs: 3, slot: "morning", tags: ["heritage", "adventure"], cost: 25, closed: null, note: "Go early and climb past granaries, temples and ponds to the upper fort, and find Obavvana Kindi, the gap in the wall." },
      { name: "Hidimbeshwara Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The oldest temple in the fort, said to keep a tooth of the demon Hidimba." },
      { name: "Ekanatheshwari Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The Nayakas' family goddess, in the upper fort." },
      { name: "Chandravalli", hrs: 1.5, slot: "afternoon", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "An ancient settlement site with the Ankali Math caves; carry a torch, the passages run deep." },
      { name: "Jogimatti", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A forested hill about 10 km out, cooler than town, with views over the windmills." },
      { name: "Murugharajendra Matha", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Lingayat matha on the hill road outside town, with a park and a small zoo." },
      { name: "Adumalleshwara", hrs: 1, slot: "afternoon", tags: ["wildlife", "spiritual"], cost: 0, closed: null, note: "A small zoo and a Shiva temple where water flows from a stone Nandi's mouth." }
    ],
    food: [
      { name: "Benne dose", where: "Davanagere, 60 km north", note: "The butter dosa town; any old benne dose hotel there will do." },
      { name: "Mandakki and mirchi", where: "Evening stalls in town", note: "Spiced puffed rice with green chilli bajji, the local snack." },
      { name: "Ragi mudde meals", where: "Military hotels in town", note: "Finger millet balls with a mutton or soppu saaru." }
    ],
    experiences: [
      { name: "Fort walk with a local guide", slot: "morning", hrs: 2, tags: ["heritage"], note: "Guides at the gate tell the Obavva and Madakari Nayaka stories; agree the fee first." }
    ],
    dayTrips: [
      { name: "Vani Vilas Sagara", hrs: 4, tags: ["nature", "heritage"], note: "A 1907 dam on the Vedavathi, also called Mari Kanive, about 50 km away." },
      { name: "Molakalmuru", hrs: 5, tags: ["art", "heritage"], note: "Silk weavers about 90 km north, with an Ashokan edict at nearby Brahmagiri." }
    ],
    wiki: "Chitradurga Fort"
  }
]);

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

// Cities and towns for Uttar Pradesh, Bihar and Jharkhand.
// Same shape as DH.destinations so the planner can use them directly.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free or not known.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([

  // Uttar Pradesh

  {
    id: "lucknow",
    name: "Lucknow",
    native: "लखनऊ",
    state: "uttar-pradesh",
    lat: 26.8467, lng: 80.9462,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Lucknow was the seat of the Nawabs of Awadh, and their imambaras, gateways and kebab shops still sit together in the old city around Chowk. The newer city south of the Gomti is all wide roads, parks and malls, and the two halves are only twenty minutes apart.",
    arrive: "Chaudhary Charan Singh International Airport at Amausi is about 15 km south of the centre, and most trains stop at Lucknow Charbagh or Lucknow Junction, which stand side by side.",
    getAround: "The Metro runs from the airport through Charbagh and Hazratganj to Munshipulia, and e-rickshaws cover the old city, where the lanes around Chowk are best on foot.",
    attractions: [
      { name: "Bara Imambara", hrs: 2, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "The ticket also covers Chhota Imambara and the Picture Gallery, and an approved guide is worth hiring for the Bhool Bhulaiya maze upstairs." },
      { name: "Rumi Darwaza", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The 60-foot gate stands on the road just outside the Bara Imambara, so see it on the way out." },
      { name: "Chhota Imambara", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Its hall is hung with Belgian glass chandeliers, and your Bara Imambara ticket gets you in." },
      { name: "Husainabad Clock Tower and Picture Gallery", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The gallery has life-size portraits of the Nawabs, and the unfinished Satkhanda tower stands across the tank." },
      { name: "The Residency", hrs: 2, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "The British held out here for months in the 1857 siege, and the walls are still pitted with cannon fire." },
      { name: "La Martiniere College", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Claude Martin's palace of a building is a working school, so view it from the gates unless you have permission to go in." },
      { name: "Dilkusha Kothi", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A roofless English baroque villa from around 1800, quiet in the mornings and close to the cantonment." },
      { name: "Ambedkar Memorial Park", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 15, closed: null, note: "Acres of pink sandstone and rows of stone elephants in Gomti Nagar; stay until the lights come on." },
      { name: "State Museum, Banarasi Bagh", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "It sits inside the zoo grounds and holds an Egyptian mummy along with Mathura and Gupta-era sculpture." },
      { name: "Chowk", hrs: 2, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "The old bazaar for chikankari, attar and silverwork, and the original Tunday Kababi is by Akbari Gate." },
      { name: "Aminabad", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Chikan kurtas cost less here than in Hazratganj, and Prakash Kulfi is right there for a break." },
      { name: "Hazratganj", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "Lucknow's old colonial high street; stroll it, then try the basket chaat at Royal Cafe." }
    ],
    food: [
      { name: "Galouti kebab", where: "Tunday Kababi, Akbari Gate, Chowk", note: "Minced meat kebabs so soft they barely need chewing, eaten with a paratha from the upturned tawa." },
      { name: "Mutton biryani", where: "Idris Biryani, Chowk", note: "Cooked in big degs over coal, and it sells out by early evening." },
      { name: "Makhan malai", where: "Chowk stalls, winter mornings", note: "Saffron milk foam that is only made when it is cold and is gone by mid-morning." },
      { name: "Bun makhan and chai", where: "Sharma Tea Stall, Lalbagh", note: "A Lucknow breakfast habit: a soft bun thick with butter, a samosa and sweet milky tea." }
    ],
    experiences: [
      { name: "Old Lucknow food walk", slot: "evening", hrs: 2.5, tags: ["food", "markets"], note: "Start at Akbari Gate for kebabs and nihari, then wander through Chowk to Ram Asrey for malai gilori." },
      { name: "UP Tourism heritage walk", slot: "morning", hrs: 2.5, tags: ["heritage"], note: "The guided walk starts at Teele Wali Masjid and winds through the Chowk lanes; book a day ahead." },
      { name: "Chikankari workshop visit", slot: "afternoon", hrs: 1.5, tags: ["art", "markets"], note: "Women do most of the shadow-stitch embroidery at home, so ask a Chowk shop to take you to their karigars." }
    ],
    dayTrips: [
      { name: "Nawabganj Bird Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "Now named after Chandra Shekhar Azad, about 45 km out on the Kanpur road; come between November and February for migratory ducks." },
      { name: "Naimisharanya", hrs: 8, tags: ["spiritual"], note: "An old pilgrimage town about 90 km north, built around the round Chakra Tirtha tank." },
      { name: "Malihabad mango orchards", hrs: 4, tags: ["nature", "food"], note: "About 25 km out; in June and July the Dussehri orchards sell fruit straight off the trees." },
      { name: "Dewa Sharif", hrs: 4, tags: ["spiritual"], note: "The shrine of Haji Waris Ali Shah in Barabanki, about 25 km away, where Hindus and Muslims both come to pray." }
    ],
    wiki: "Bara Imambara"
  },

  {
    id: "prayagraj",
    name: "Prayagraj",
    native: "प्रयागराज",
    state: "uttar-pradesh",
    lat: 25.4358, lng: 81.8463,
    idealDays: 2,
    bestTime: "October to March; the Magh Mela fills the riverbank in January and February",
    blurb: "Prayagraj is where the Ganga and the Yamuna meet, and the sandbanks at the Sangam fill with tents and pilgrims for the Magh Mela every winter and for the Kumbh every twelve years. Away from the river it is a university and court town of old bungalows, with the Nehru family home in the middle of it.",
    arrive: "Prayagraj Airport at Bamrauli is about 12 km west of the city, and most trains stop at Prayagraj Junction.",
    getAround: "Autos and e-rickshaws run everywhere; take one to the fort end near the Sangam and pick up a boat from the bank.",
    attractions: [
      { name: "Triveni Sangam by boat", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Fix the boat fare before you step in, and look for the line where the muddy Ganga meets the greener Yamuna." },
      { name: "Bade Hanuman Ji Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The Hanuman idol here lies on its back below ground level, and the Ganga reaches it in a good monsoon." },
      { name: "Akshayvat and Patalpuri Temple, Allahabad Fort", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Akbar's fort is with the army, so visitors only get as far as the old banyan and the underground temple." },
      { name: "Anand Bhawan", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Monday", note: "The Nehru family home is kept as it was, with the room Gandhi used upstairs and Swaraj Bhawan next door." },
      { name: "Allahabad Museum", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Look for Chandra Shekhar Azad's Colt pistol and the terracottas dug up at Kaushambi." },
      { name: "Chandra Shekhar Azad Park", hrs: 1, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Locals still call it Company Bagh, and a statue marks the spot where Azad was cornered and died in 1931." },
      { name: "Khusro Bagh", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A walled Mughal garden with the tombs of Prince Khusrau, his mother and his sister, ringed by guava orchards." },
      { name: "All Saints Cathedral", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Locals call it Patthar Girja; William Emerson, who later designed the Victoria Memorial, built it in the 1870s and 80s." },
      { name: "Alopi Devi Mandir", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "There is no idol here, and devotees pray instead to a wooden swing, the doli, hung over a platform." },
      { name: "University of Allahabad", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "See the Muir College tower and its Indo-Saracenic arcades from the road." }
    ],
    food: [
      { name: "Kachori sabzi and jalebi", where: "Netram, Katra", note: "Go before ten for kachoris straight from the kadhai with a sour aloo sabzi." },
      { name: "Samosa and namkeen", where: "Hari Ram and Sons, Chowk", note: "The old name for samosas and dalmoth, so buy a packet of namkeen for the train." },
      { name: "Chaat, lassi and rabri", where: "Loknath Gali, Chowk", note: "A narrow food lane in the old city that stays busy from afternoon into the night." },
      { name: "Allahabadi guava", where: "Fruit carts across Civil Lines, winter", note: "Ask for the surkha, the variety with red-blushed skin and pink flesh." }
    ],
    experiences: [
      { name: "Sangam aarti", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Priests hold the aarti on the bank near the fort at sunset; watch from a boat if the steps are crowded." },
      { name: "Magh Mela camps", slot: "morning", hrs: 3, tags: ["spiritual", "heritage"], note: "Every January and February a tent city of akharas and pilgrims comes up on the sandbanks, and Kumbh years are far bigger." }
    ],
    dayTrips: [
      { name: "Shringverpur", hrs: 4, tags: ["spiritual", "heritage"], note: "About 45 km up the Ganga, where the boatman Nishadraj is said to have ferried Ram across." },
      { name: "Kaushambi", hrs: 5, tags: ["heritage"], note: "The ruins of an ancient city about 55 km away, with a broken Ashokan pillar and old Buddhist and Jain sites." },
      { name: "Vindhyachal", hrs: 7, tags: ["spiritual"], note: "The Vindhyavasini Devi temple sits on the Ganga about 85 km away, and Navratri crowds are huge." }
    ],
    wiki: "Triveni Sangam"
  },

  {
    id: "ayodhya",
    name: "Ayodhya",
    native: "अयोध्या",
    state: "uttar-pradesh",
    lat: 26.7922, lng: 82.1998,
    idealDays: 2,
    bestTime: "October to March; Deepotsav at Diwali is the busiest time",
    blurb: "Ayodhya is the town of Ram, and the new Ram Janmabhoomi temple has made it one of the busiest pilgrim stops in India. Older temples, akharas and the ghats on the Saryu fill the lanes around it, and next door Faizabad keeps the tombs of the Nawabs of Awadh.",
    arrive: "Maharishi Valmiki International Airport is about 10 km from the temple, and trains stop at Ayodhya Dham Junction or at Ayodhya Cantt in Faizabad.",
    getAround: "E-rickshaws run along Ram Path and Bhakti Path, cars are stopped well short of the temple, and most of the old town is a walk.",
    attractions: [
      { name: "Shri Ram Janmabhoomi Mandir", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Phones, bags and shoes go in the lockers near the entry, and the early morning queue moves fastest." },
      { name: "Hanuman Garhi", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Climb the 76 steps to the fort-like temple; by tradition you come here before Ram's temple." },
      { name: "Kanak Bhawan", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Said to be Kaikeyi's gift to Sita, and the present building dates from 1891." },
      { name: "Dashrath Mahal", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Held to be King Dashrath's palace, with painted walls and bhajans going on most of the day." },
      { name: "Nageshwarnath Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Shiva temple by Ram ki Paidi that tradition credits to Ram's son Kush." },
      { name: "Ram ki Paidi", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Steps along a channel of the Saryu that are lit with lakhs of diyas for Deepotsav." },
      { name: "Guptar Ghat", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Downstream in the Faizabad cantonment, where Ram is said to have entered the Saryu, and much quieter than the town ghats." },
      { name: "Gulab Bari", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The tomb of Nawab Shuja-ud-Daula in Faizabad, set in a walled rose garden with fountains." },
      { name: "Bahu Begum ka Maqbara", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built for Shuja-ud-Daula's widow, it is one of the finest Nawabi tombs outside Lucknow." },
      { name: "Lata Mangeshkar Chowk", hrs: 0.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A 40-foot veena sculpture stands in the middle of this square near the Saryu." }
    ],
    food: [
      { name: "Besan laddoo", where: "Shops below Hanuman Garhi", note: "Bought as an offering for Hanuman and eaten as prasad on the way down." },
      { name: "Kachori sabzi and jalebi", where: "Breakfast stalls near Naya Ghat", note: "Most food near the temples is sattvic, cooked without onion or garlic." },
      { name: "Kulhad chai and pakodas", where: "Stalls along Ram Path", note: "A good way to wait out a temple queue on a cold morning." }
    ],
    experiences: [
      { name: "Saryu aarti", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Held at sunset by Naya Ghat, and a boat on the river gives the clearest view of the lamps." },
      { name: "Boat ride on the Saryu", slot: "morning", hrs: 1, tags: ["nature", "spiritual"], note: "Go early, when pilgrims are bathing and the ghats are still in winter mist." },
      { name: "Deepotsav", slot: "evening", hrs: 3, tags: ["spiritual", "art"], note: "On the eve of Diwali the ghats are lit with lakhs of diyas, so book rooms weeks ahead." }
    ],
    dayTrips: [
      { name: "Bharat Kund, Nandigram", hrs: 3, tags: ["spiritual"], note: "About 20 km south, where Bharat is said to have ruled with Ram's sandals on the throne." },
      { name: "Shravasti", hrs: 10, tags: ["spiritual", "heritage"], note: "The Jetavana monastery ruins, where the Buddha spent many rainy seasons, about three hours away." }
    ],
    wiki: "Ram Mandir"
  },

  {
    id: "mathura",
    name: "Mathura",
    native: "मथुरा",
    state: "uttar-pradesh",
    lat: 27.4924, lng: 77.6737,
    idealDays: 2,
    bestTime: "October to March; Holi and Janmashtami are the big festivals",
    blurb: "Mathura is Krishna's birthplace, an old trading town on the Yamuna whose ghats and temple lanes fill up for Janmashtami and Holi. It was also a great centre of sculpture under the Kushanas, and the city museum shows what its workshops made two thousand years ago.",
    arrive: "Mathura Junction is on the main Delhi to Agra line, and the nearest airport is Agra's, about 60 km away, though most people fly into Delhi.",
    getAround: "E-rickshaws and autos go everywhere in town, and shared tempos run to Vrindavan, about 12 km north.",
    attractions: [
      { name: "Shri Krishna Janmabhoomi", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Security is tight, so leave phones, cameras and bags at the counters outside." },
      { name: "Dwarkadhish Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built in 1814 near Vishram Ghat; the doors close around midday and open again late in the afternoon." },
      { name: "Vishram Ghat", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Krishna is said to have rested here after killing Kansa, and boats wait at the steps." },
      { name: "Government Museum, Mathura", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "The headless statue of the Kushana king Kanishka and the red sandstone Buddhas are the reason to come." },
      { name: "Potara Kund", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A deep stepped tank beside the Janmabhoomi, where baby Krishna's clothes are said to have been washed." },
      { name: "Gita Mandir", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The Birla temple on the Vrindavan road, with the whole Gita carved on a pillar in the courtyard." },
      { name: "Jama Masjid, Mathura", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built in the 1660s, with traces of coloured tilework still on its facade." },
      { name: "Holi Gate and Chowk Bazaar", hrs: 1, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "Shops here sell tiny clothes and crowns for Krishna idols, along with pedas by the box." }
    ],
    food: [
      { name: "Mathura peda", where: "Sweet shops around Holi Gate, Brijwasi being the best known", note: "Browned milk fudge, darker than pedas elsewhere, and it keeps for days." },
      { name: "Kachori and jalebi", where: "Breakfast stalls near Holi Gate", note: "The kachoris come with an aloo sabzi sharp with hing." },
      { name: "Lassi in a kulhad", where: "Lanes behind Vishram Ghat", note: "Thick and sweet, often topped with a layer of malai." }
    ],
    experiences: [
      { name: "Yamuna aarti at Vishram Ghat", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Priests wave big lamps over the river at sunset, and you can float a leaf-cup diya." },
      { name: "Holi in Braj", slot: "morning", hrs: 4, tags: ["spiritual", "art"], note: "The festival runs for over a week here, from lathmar Holi in Barsana to the Huranga at Dauji, so book rooms months ahead." }
    ],
    dayTrips: [
      { name: "Govardhan", hrs: 7, tags: ["spiritual", "nature"], note: "Pilgrims walk the 21 km parikrama around the hill barefoot; stop at the sandstone chhatris of Kusum Sarovar." },
      { name: "Barsana and Nandgaon", hrs: 6, tags: ["spiritual"], note: "Radha's village and Krishna's foster home, about 8 km apart on low hills some 45 km from Mathura." },
      { name: "Gokul and Dauji", hrs: 4, tags: ["spiritual"], note: "Gokul is where Krishna grew up across the Yamuna, and Dauji has the temple of his brother Balram." }
    ],
    wiki: "Krishna Janmasthan Temple Complex"
  },

  {
    id: "vrindavan",
    name: "Vrindavan",
    native: "वृन्दावन",
    state: "uttar-pradesh",
    lat: 27.5650, lng: 77.6593,
    idealDays: 2,
    bestTime: "October to March; Holi and Janmashtami draw the biggest crowds",
    blurb: "Vrindavan is where Krishna is said to have spent his childhood, and the town has thousands of temples, from small shrines in the lanes to marble complexes on the outskirts. It is a vegetarian, alcohol-free town where people greet you with Radhe Radhe and the monkeys steal spectacles.",
    arrive: "Mathura Junction, about 12 km away, is the station to aim for, and Delhi's Indira Gandhi International Airport is about three hours by road.",
    getAround: "E-rickshaws are the way around, but the lanes near Banke Bihari are too narrow for anything, so walk the last stretch.",
    attractions: [
      { name: "Banke Bihari Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A curtain is drawn across the idol every few minutes, so be patient in the crush and keep a hand on your phone." },
      { name: "ISKCON Krishna Balaram Mandir", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Kirtan goes on through the day, and Prabhupada's marble samadhi is by the entrance." },
      { name: "Prem Mandir", hrs: 1.5, slot: "evening", tags: ["spiritual", "art"], cost: 0, closed: null, note: "White marble carved with Krishna's stories; come after dark for the coloured lighting and the fountain show." },
      { name: "Radha Raman Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Founded in 1542, and the kitchen fire is said to have been kept alive ever since." },
      { name: "Madan Mohan Temple", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The red sandstone tower on a mound above Kalidah Ghat is among the oldest temples in town." },
      { name: "Govind Dev Temple", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Raja Man Singh of Amber built it in 1590, and though the upper floors are gone the sandstone vaults are still huge." },
      { name: "Nidhivan", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A grove of twisted tulsi trees that is locked at dusk, because Krishna is believed to dance here at night." },
      { name: "Rangaji Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built in the South Indian style with a tall gopuram, and only Hindus may enter the inner enclosure." },
      { name: "Shahji Temple", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Known for its spiral marble pillars, and the Basanti Kamra inside opens only around Basant Panchami." },
      { name: "Keshi Ghat", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "The prettiest ghat on the Yamuna, with a red sandstone front; stay on for the evening aarti." },
      { name: "Loi Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Tulsi bead malas, brass idols and deity clothes, and gentle bargaining is expected." }
    ],
    food: [
      { name: "Kachori and aloo sabzi", where: "Stalls around Loi Bazaar", note: "The usual temple-town breakfast, with jalebi after." },
      { name: "Lassi in a kulhad", where: "Shops on the lane to Banke Bihari", note: "Thick and sweet, topped with malai and rabri." },
      { name: "Makhan mishri", where: "Prasad stalls outside the temples", note: "Fresh white butter with rock sugar, Krishna's favourite and a common offering." }
    ],
    experiences: [
      { name: "Evening aarti at Keshi Ghat", slot: "evening", hrs: 1, tags: ["spiritual"], note: "A small, quiet aarti on the Yamuna, so take a short boat ride before it starts." },
      { name: "Vrindavan parikrama", slot: "morning", hrs: 3.5, tags: ["spiritual", "heritage"], note: "Pilgrims walk the roughly 10 km circuit around the town barefoot; start at dawn and follow the crowd." },
      { name: "Sandhya aarti at ISKCON", slot: "evening", hrs: 1, tags: ["spiritual"], note: "The evening aarti and kirtan in the courtyard are loud, joyful and open to everyone." }
    ],
    dayTrips: [
      { name: "Govardhan", hrs: 7, tags: ["spiritual", "nature"], note: "About 25 km west; do the 21 km parikrama on foot or by e-rickshaw." },
      { name: "Barsana and Nandgaon", hrs: 6, tags: ["spiritual"], note: "Radha's hilltop temple at Barsana is where lathmar Holi is played." }
    ],
    wiki: "Prem Mandir"
  },

  {
    id: "fatehpur-sikri",
    name: "Fatehpur Sikri",
    native: "फ़तेहपुर सीकरी",
    state: "uttar-pradesh",
    lat: 27.0945, lng: 77.6679,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Akbar built Fatehpur Sikri as his capital in the 1570s around the hermitage of the Sufi saint Salim Chishti, and left it about fourteen years later. The red sandstone palaces and the great mosque on the ridge still stand whole, with a small village living below the gates.",
    arrive: "Agra Airport and Agra Cantt station are about 40 km east, and a few trains stop at the small Fatehpur Sikri station.",
    getAround: "Everything sits on one ridge and is seen on foot, and buses and shared autos run from Agra's Idgah bus stand.",
    attractions: [
      { name: "Buland Darwaza", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The 54 m gateway Akbar added after his Gujarat campaign, and its steps are the main way into the mosque." },
      { name: "Jama Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A huge courtyard mosque, so leave your shoes at the gate and cover your head." },
      { name: "Tomb of Salim Chishti", hrs: 0.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A white marble tomb with fine jali screens, where visitors tie red threads to ask for a wish." },
      { name: "Diwan-i-Aam and Diwan-i-Khas", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 50, closed: null, note: "The ticket covers the whole palace complex, and inside the Diwan-i-Khas a single carved pillar holds up Akbar's seat." },
      { name: "Panch Mahal and Anup Talao", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A five-storey open pavilion beside the square tank where Tansen is said to have sung." },
      { name: "Jodha Bai's Palace", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The largest palace in the complex, with Gujarati-style carving and blue glazed tiles on the roof." },
      { name: "Birbal's House", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Probably built for Akbar's senior queens rather than Birbal, and carved inside and out." },
      { name: "Hiran Minar", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A tower studded with stone elephant tusks below the palace; walk down past the old caravanserai to reach it." }
    ],
    food: [
      { name: "Nankhatai", where: "Bakers in the bazaar below the Buland Darwaza", note: "Crumbly ghee biscuits, best bought warm by the bag." },
      { name: "Dal, roti and sabzi thali", where: "Dhabas along the road below the mosque", note: "Simple and cheap, so eat before the afternoon tour groups arrive." }
    ],
    experiences: [
      { name: "Palace walk with an approved guide", slot: "morning", hrs: 2, tags: ["heritage"], note: "Touts crowd the parking, so hire a licensed guide at the ticket office and fix the fee first." }
    ],
    dayTrips: [
      { name: "Keoladeo National Park, Bharatpur", hrs: 5, tags: ["wildlife", "nature"], note: "About 20 km west in Rajasthan; hire a cycle-rickshaw with a guide between November and February." }
    ],
    wiki: "Buland Darwaza"
  },

  {
    id: "sarnath",
    name: "Sarnath",
    native: "सारनाथ",
    state: "uttar-pradesh",
    lat: 25.3811, lng: 83.0226,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Sarnath is where the Buddha gave his first sermon after his enlightenment, and the deer park where he spoke is now a lawn of excavated monasteries around the Dhamek Stupa. Temples built by Thai, Japanese, Tibetan and other Buddhists line the roads around it, about 10 km from central Varanasi.",
    arrive: "Lal Bahadur Shastri International Airport at Babatpur is about 25 km away, and Varanasi Junction (Cantt) is about 10 km, with the small Sarnath station closer still.",
    getAround: "The main sites are within a 2 km walk of each other, and autos and e-rickshaws run out from Varanasi.",
    attractions: [
      { name: "Dhamek Stupa and the excavated site", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "The ticket also covers the monastery ruins and the stump of the Ashokan pillar, and monks circle the stupa from early morning." },
      { name: "Sarnath Museum", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 20, closed: "Friday", note: "The lion capital that became India's national emblem is here, along with a seated Buddha from the Gupta period." },
      { name: "Mulagandha Kuti Vihar", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "The Maha Bodhi Society temple from 1931, with murals of the Buddha's life by the Japanese painter Kosetsu Nosu." },
      { name: "Chaukhandi Stupa", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Marks where the Buddha met his five former companions, and the octagonal tower on top was added in 1588 to recall a visit by Humayun." },
      { name: "Thai Temple and standing Buddha", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An 80-foot standing Buddha rises from the garden, the tallest statue in Sarnath." },
      { name: "Tibetan Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Spin the row of prayer wheels and look at the thangka paintings inside." },
      { name: "Shreyanshnath Jain Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Built where Jains believe the eleventh Tirthankara was born, right beside the Dhamek Stupa." },
      { name: "Sarnath Deer Park", hrs: 0.5, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A small enclosure of spotted deer that recalls the deer park of the first sermon." }
    ],
    food: [
      { name: "Thukpa and momos", where: "Tibetan cafes near the Tibetan Temple", note: "Cheap and filling, and run by Tibetan families." },
      { name: "Lassi and chaat", where: "Stalls by the Dhamek Stupa gate", note: "A quick stop between sites, with the lassi served in clay cups." }
    ],
    experiences: [
      { name: "Sit by the Dhamek Stupa at dawn", slot: "morning", hrs: 1, tags: ["spiritual"], note: "Pilgrims from Sri Lanka, Thailand and Tibet chant and circle the stupa, so find a spot on the lawn and listen." }
    ],
    dayTrips: [
      { name: "Varanasi ghats by boat", hrs: 5, tags: ["spiritual", "heritage"], note: "Head into Varanasi for an afternoon on the river and the evening aarti at Dashashwamedh." }
    ],
    wiki: "Dhamek Stupa"
  },

  {
    id: "kanpur",
    name: "Kanpur",
    native: "कानपुर",
    state: "uttar-pradesh",
    lat: 26.4499, lng: 80.3319,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Kanpur is a big industrial city on the Ganga, built on leather, textiles and the old British cantonment. Its sights are few but serious, mostly tied to the 1857 uprising, with a famous laddoo shop and a white marble temple to round off the day.",
    arrive: "Kanpur Central is one of the busiest stations in north India, and the small Kanpur Airport at Chakeri has a few flights, so many people fly into Lucknow, about 70 km away.",
    getAround: "Autos and app cabs work best, and the Kanpur Metro runs from IIT Kanpur into the city.",
    attractions: [
      { name: "JK Temple", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A white marble temple the JK industrial family built in 1960, with five shrines under one roof." },
      { name: "Kanpur Memorial Church", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A red brick Gothic church from 1875 in the cantonment, built in memory of the British who died in 1857." },
      { name: "Nana Rao Park", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The site of the Bibighar killings of 1857, renamed after independence for Nana Saheb, one of the rising's leaders." },
      { name: "Satti Chaura Ghat", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The riverside spot where British families boarding boats were attacked in June 1857, a quiet place now." },
      { name: "Allen Forest Zoo", hrs: 2.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: "Monday", note: "Laid out in a patch of old forest, so the walk feels more like a park than a zoo." },
      { name: "Moti Jheel", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A lakeside park where families walk at sunset, next to a Metro station." },
      { name: "Atal Ghat", hrs: 1, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A new riverfront ghat by the Ganga Barrage, best at sunset when the steps fill up." }
    ],
    food: [
      { name: "Laddoos", where: "Thaggu ke Laddu, Bada Chauraha", note: "The shop's cheeky slogan says it has cheated everyone, but the laddoos are honest enough." },
      { name: "Kebabs and biryani", where: "Eateries in Chamanganj", note: "Go in the evening when the grills are going." },
      { name: "Chaat and golgappe", where: "Swaroop Nagar stalls", note: "Ask for the tikki with extra imli." }
    ],
    experiences: [
      { name: "1857 sites by auto", slot: "morning", hrs: 2.5, tags: ["heritage"], note: "Link Satti Chaura Ghat, Nana Rao Park and the Memorial Church in one loop, and read up on the siege of Wheeler's entrenchment first." }
    ],
    dayTrips: [
      { name: "Bithoor", hrs: 4, tags: ["heritage", "spiritual"], note: "About 25 km upriver, where Nana Saheb lived and Rani Lakshmibai grew up; see Brahmavart Ghat and the Nana Saheb memorial." },
      { name: "Nawabganj Bird Sanctuary", hrs: 4, tags: ["wildlife", "nature"], note: "On the Lucknow road, where winter brings migratory ducks and geese." }
    ],
    wiki: "Kanpur Memorial Church"
  },

  {
    id: "jhansi",
    name: "Jhansi",
    native: "झाँसी",
    state: "uttar-pradesh",
    lat: 25.4484, lng: 78.5685,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Jhansi is Rani Lakshmibai's city, and her fort on Bangra hill still looks down on the old town she defended against the British in 1858. It is also the gateway to Orchha and the rest of Bundelkhand, so most visitors use it as a base.",
    arrive: "Virangana Lakshmibai Jhansi Junction is on the main Delhi to Mumbai and Delhi to Chennai lines, and Gwalior Airport is about 100 km away.",
    getAround: "Autos and e-rickshaws cover the city, and shared tempos and taxis run the 16 km to Orchha.",
    attractions: [
      { name: "Jhansi Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Built in 1613 by Bir Singh Deo of Orchha; find the Kadak Bijli cannon and the spot where the Rani is said to have jumped on horseback." },
      { name: "Rani Mahal", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The Rani's palace in the old town, with painted walls and a small collection of old sculpture." },
      { name: "Government Museum, Jhansi", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Monday", note: "Bundelkhand sculpture, coins and arms from 1857, just below the fort." },
      { name: "Ganesh Mandir", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The temple where Manikarnika married Raja Gangadhar Rao in 1842 and became Rani of Jhansi." },
      { name: "Mahalakshmi Temple and Lakshmi Tal", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An 18th-century temple on the lake east of the old town, linked to the Jhansi royal family." },
      { name: "St Jude's Shrine", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Catholic shrine that draws pilgrims of every faith for the feast on 28 October." },
      { name: "Barua Sagar", hrs: 2, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A fort above a big tank about 24 km away, with the 9th-century Jarai ka Math temple nearby." },
      { name: "Parichha Dam", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A reservoir on the Betwa about 25 km out, good for a sunset picnic." }
    ],
    food: [
      { name: "Kachori and jalebi", where: "Breakfast stalls in Sadar Bazar", note: "The standard Jhansi breakfast, gone by late morning." },
      { name: "Bafauri", where: "Home-style Bundeli thali places", note: "Steamed chana dal dumplings that are more often cooked at home than sold, so ask before you order." }
    ],
    experiences: [
      { name: "Light and sound show at Jhansi Fort", slot: "evening", hrs: 1, tags: ["heritage"], note: "Tells the story of 1857 on the fort walls in Hindi, so check the start time at the gate in the morning." }
    ],
    dayTrips: [
      { name: "Orchha", hrs: 6, tags: ["heritage"], note: "The Bundela capital on the Betwa, 16 km away in Madhya Pradesh, with palaces, cenotaphs and the Ram Raja temple." },
      { name: "Datia Palace", hrs: 4, tags: ["heritage"], note: "Bir Singh Deo's seven-storey palace, about 30 km away, is empty and you may have it to yourself." },
      { name: "Deogarh", hrs: 9, tags: ["heritage", "art"], note: "The Gupta-era Dashavatara temple and a hill of Jain temples above the Betwa, about 125 km south." }
    ],
    wiki: "Jhansi Fort"
  },

  {
    id: "chitrakoot-dham",
    name: "Chitrakoot Dham",
    native: "चित्रकूट धाम",
    state: "uttar-pradesh",
    lat: 25.1900, lng: 80.8800,
    idealDays: 2,
    bestTime: "October to March; Amavasya and Diwali bring the biggest crowds",
    blurb: "Chitrakoot is where Ram, Sita and Lakshman are believed to have spent most of their years of exile, and pilgrims walk around the forested Kamadgiri hill and bathe at Ramghat on the Mandakini. The town sits on the Uttar Pradesh and Madhya Pradesh border, and this page covers Karwi and the sites on the UP side.",
    arrive: "Prayagraj Airport is about 130 km away, and Chitrakoot Dham Karwi is the railway station.",
    getAround: "Autos and shared tempos link Karwi with Ramghat, and a car hired for a day reaches Hanuman Dhara, Ganesh Bagh and the outlying ashrams.",
    attractions: [
      { name: "Ramghat", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The main ghat on the Mandakini, where Tulsidas is said to have met Ram; take a rowing boat along the river." },
      { name: "Kamadgiri parikrama", hrs: 3, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A 5 km paved path around the sacred hill, walked barefoot by most pilgrims, that crosses into Madhya Pradesh on the way." },
      { name: "Bharat Milap Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On the Kamadgiri path, where Bharat is said to have met Ram to beg him to come home." },
      { name: "Hanuman Dhara", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A long climb of steps up a cliff to a spring that falls on a Hanuman idol, so carry water and watch for monkeys." },
      { name: "Ganesh Bagh", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A 19th-century Peshwa retreat about 11 km from Karwi, with a carved temple, a stepwell and palace ruins." },
      { name: "Bharat Koop", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The well where Bharat is said to have poured the holy waters he brought for Ram's coronation." },
      { name: "Valmiki Ashram, Lalapur", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A hilltop ashram on the Prayagraj road linked to the poet of the Ramayana." }
    ],
    food: [
      { name: "Puri, sabzi and kachori", where: "Stalls along the Ramghat lanes", note: "Simple vegetarian pilgrim food, freshest in the morning." },
      { name: "Rabri", where: "Sweet shops near Ramghat", note: "Buy a small kulhad after the evening aarti." }
    ],
    experiences: [
      { name: "Mandakini aarti at Ramghat", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Lamps are waved over the river at sunset and pilgrims float diyas downstream." },
      { name: "Deepdan at Diwali", slot: "evening", hrs: 2, tags: ["spiritual"], note: "Lakhs of pilgrims light lamps at Ramghat and along the Kamadgiri path over the Diwali days." }
    ],
    dayTrips: [
      { name: "Gupt Godavari and Sati Anusuya", hrs: 5, tags: ["spiritual", "nature"], note: "Cave shrines with a stream running through them and a riverside ashram, across the border in Madhya Pradesh." },
      { name: "Kalinjar Fort", hrs: 7, tags: ["heritage"], note: "A huge Chandela hill fort in Banda district, with the Neelkanth temple cut into its side." },
      { name: "Rajapur", hrs: 4, tags: ["spiritual", "heritage"], note: "Tulsidas's birthplace on the Yamuna, about 40 km away, where a temple keeps pages said to be in his own hand." }
    ],
    wiki: "Chitrakoot Dham"
  },

  {
    id: "dudhwa",
    name: "Dudhwa",
    native: "दुधवा",
    state: "uttar-pradesh",
    lat: 28.5000, lng: 80.6500,
    idealDays: 2,
    bestTime: "15 November to 15 June; February to April is best for sightings",
    blurb: "Dudhwa is a stretch of sal forest and tall grassland on the Nepal border, home to tigers, swamp deer and the one-horned rhinos brought back here in 1984. It is far from any city and very quiet, with Tharu villages on the edge of the forest.",
    arrive: "Lucknow's Chaudhary Charan Singh Airport is about 230 km away, and Lakhimpur Kheri and Shahjahanpur, the practical railway stations, are about three hours by road.",
    getAround: "Book a gypsy and guide at the Dudhwa reception for safaris, and bring your own car or hire one to reach Kishanpur.",
    attractions: [
      { name: "Jeep safari in Dudhwa", hrs: 3.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Go at first light through the sal forest and grassland, and book the gypsy and guide the evening before." },
      { name: "Sonaripur rhino area", hrs: 2, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Rhinos were brought here from Assam and Nepal in 1984, so ask at reception how visitors can enter the fenced area." },
      { name: "Kishanpur Wildlife Sanctuary and Jhadi Tal", hrs: 3.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Herds of swamp deer graze around Jhadi Tal, and tigers turn up here as often as in Dudhwa." },
      { name: "Banke Tal", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A lake inside the park with a watchtower, so sit still and wait for deer and birds to come to the water." },
      { name: "Sathiana grasslands", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Open grassland in the south of the park, good for swamp deer and the rare Bengal florican." },
      { name: "Tharu village visit", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Tharu families near Chandan Chowki make baskets and embroidery; go with a local guide and ask before taking photos." }
    ],
    food: [
      { name: "Dhikri", where: "Tharu homestays near Chandan Chowki", note: "Steamed rice-flour rolls served with a spicy curry, a Tharu staple." },
      { name: "Dal, rice and sabzi", where: "Canteen at the Dudhwa Tourist Complex", note: "Order dinner ahead, as there is little else nearby." }
    ],
    experiences: [
      { name: "Bird walk around the tourist complex", slot: "morning", hrs: 1.5, tags: ["wildlife", "nature"], note: "Hornbills, woodpeckers and parakeets are easy to see here before the safaris start." }
    ],
    dayTrips: [
      { name: "Katarniaghat Wildlife Sanctuary", hrs: 10, tags: ["wildlife", "nature"], note: "Gharials and Gangetic dolphins in the Girwa river, but it is a long drive, so many stay a night there." },
      { name: "Frog Temple, Oel, and Gola Gokarannath", hrs: 8, tags: ["spiritual", "heritage"], note: "A Shiva temple built on the back of a stone frog and a big Shiva temple town, both in Lakhimpur Kheri district." }
    ],
    wiki: "Dudhwa National Park"
  },

  {
    id: "kushinagar",
    name: "Kushinagar",
    native: "कुशीनगर",
    state: "uttar-pradesh",
    lat: 26.7399, lng: 83.8889,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Kushinagar is where the Buddha died and passed into parinirvana, and it is one of the four main Buddhist pilgrimage sites. It is a quiet green village of temples built by Thai, Japanese, Chinese and Burmese Buddhists, spread along one road.",
    arrive: "Kushinagar International Airport is close by with a handful of flights, Gorakhpur Airport is about 55 km away, and Gorakhpur Junction is the main railway station.",
    getAround: "The sites are along a 3 km stretch, easy by e-rickshaw, cycle-rickshaw or on foot.",
    attractions: [
      { name: "Mahaparinirvana Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The six-metre reclining Buddha inside was dug up in 1876, and pilgrims drape it in saffron cloth." },
      { name: "Ramabhar Stupa", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A large brick mound marking the place where the Buddha was cremated, about 1.5 km east." },
      { name: "Mathakuar Shrine", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A black stone Buddha in the earth-touching pose, said to mark where he gave his last sermon." },
      { name: "Wat Thai Kushinara Chalermraj", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Thai temple with neat gardens and a gilded shrine hall." },
      { name: "Japanese Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A small round temple with a gilded Buddha, built by Japanese and Sri Lankan Buddhists." },
      { name: "Linh Son Chinese Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Built by Vietnamese Buddhists in the Chinese style, with curving tiled roofs." },
      { name: "Buddha Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Finds from the local excavations and Buddhist sculpture from across north India." },
      { name: "Myanmar Buddha Vihar", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "One of the oldest monasteries in town, run by Burmese monks, with a golden pagoda." }
    ],
    food: [
      { name: "North Indian thali", where: "UP Tourism's Rahi Pathik Niwas", note: "Plain food in a garden near the main temple." },
      { name: "Litti chokha", where: "Roadside stalls on the main road", note: "Roasted wheat balls stuffed with sattu, served with mashed brinjal and potato." }
    ],
    experiences: [
      { name: "Buddha Purnima at the Mahaparinirvana Temple", slot: "morning", hrs: 3, tags: ["spiritual"], note: "Monks from across Asia gather for prayers and processions on the full moon of April or May." }
    ],
    dayTrips: [
      { name: "Gorakhpur", hrs: 6, tags: ["spiritual", "heritage"], note: "The Gorakhnath Temple and Gita Press are about an hour and a half away." },
      { name: "Lumbini, Nepal", hrs: 10, tags: ["spiritual", "heritage"], note: "The Buddha's birthplace across the Sonauli border, and Indians can cross with a passport or voter ID." }
    ],
    wiki: "Mahaparinirvana Temple"
  },

  {
    id: "gorakhpur",
    name: "Gorakhpur",
    native: "गोरखपुर",
    state: "uttar-pradesh",
    lat: 26.7606, lng: 83.3732,
    idealDays: 1,
    bestTime: "October to March; the Khichdi Mela at Makar Sankranti in January is the big event",
    blurb: "Gorakhpur grew around the temple of the yogi Gorakhnath, which is still the seat of the Nath order and the centre of the city's life. It is also the home of Gita Press, whose cheap Hindu scriptures sit in homes across India, and the base for Kushinagar and the Nepal border.",
    arrive: "Gorakhpur Airport is about 8 km from the centre, and Gorakhpur Junction is a major station with trains from across north India.",
    getAround: "Autos and e-rickshaws cover the city; hire a car for Kusmhi forest or the trip to Kushinagar.",
    attractions: [
      { name: "Gorakhnath Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Devotees offer khichdi here at Makar Sankranti, and the fair that follows runs for a month." },
      { name: "Gita Press", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Founded in 1923, and its Leela Chitra Mandir has walls covered in Gita verses and devotional paintings." },
      { name: "Ramgarh Tal", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A big lake with a long promenade and boating, and families come out at sunset." },
      { name: "Vishnu Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Holds a black stone image of Vishnu dated to around the 12th century." },
      { name: "Shaheed Ashfaq Ullah Khan Zoological Park", hrs: 2.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: "Monday", note: "A newer zoo near Ramgarh Tal with large open enclosures." },
      { name: "Gorakhpur Rail Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Old steam engines and saloon cars near the station, and children like the toy train." },
      { name: "Kusmhi forest and Budhiya Mai Temple", hrs: 2, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A sal forest about 10 km out with two shrines to a local goddess, the second reached by a short boat crossing." },
      { name: "Imambara", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in the early 1700s by the Sufi Roshan Ali Shah, and known for its gold and silver tazias." }
    ],
    food: [
      { name: "Litti chokha", where: "Evening stalls around Golghar", note: "Roasted sattu-stuffed balls with smoky baingan chokha and a dab of ghee." },
      { name: "Tilkut and laai", where: "Sweet shops near Gorakhnath Temple, January", note: "Sesame and jaggery sweets that everyone buys for Makar Sankranti." }
    ],
    experiences: [
      { name: "Khichdi Mela", slot: "morning", hrs: 3, tags: ["spiritual", "markets"], note: "From Makar Sankranti in mid-January, lakhs offer khichdi to Gorakhnath and the fair runs for weeks." }
    ],
    dayTrips: [
      { name: "Kushinagar", hrs: 6, tags: ["spiritual", "heritage"], note: "Where the Buddha died, about 55 km east." },
      { name: "Maghar", hrs: 4, tags: ["spiritual", "heritage"], note: "Kabir's samadhi and mazar stand side by side here, about 30 km west." },
      { name: "Lumbini, Nepal", hrs: 10, tags: ["spiritual"], note: "The Buddha's birthplace, about 100 km away across the Sonauli border." }
    ],
    wiki: "Gorakhnath Math"
  },

  {
    id: "meerut",
    name: "Meerut",
    native: "मेरठ",
    state: "uttar-pradesh",
    lat: 28.9845, lng: 77.7064,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Meerut is where the 1857 uprising began, when Indian sepoys in the cantonment rose on the evening of 10 May and marched on Delhi. Today it is a busy town known for sports goods and winter gajak, with Hastinapur and Begum Samru's church at Sardhana within an hour's drive.",
    arrive: "Delhi's Indira Gandhi International Airport is about 90 km away, trains stop at Meerut City Junction, and fast Namo Bharat trains run in from Delhi.",
    getAround: "Autos and e-rickshaws work in town, and you need a hired car for Hastinapur and Sardhana.",
    attractions: [
      { name: "Augharnath Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Sepoys from the cantonment drank from this Shiva temple's well, and a memorial in the compound marks 10 May 1857." },
      { name: "Government Freedom Struggle Museum", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: "Monday", note: "Dioramas walk you through the night of the rising, next to the Shaheed Smarak memorial." },
      { name: "St John's Church", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Consecrated in 1822, it is one of the oldest churches in north India, with an old cemetery behind it." },
      { name: "Shahpeer Sahib's Tomb", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A red sandstone tomb of a Sufi saint, begun by Nur Jahan and never finished." },
      { name: "Suraj Kund", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An old temple tank ringed by small shrines, including Baba Manohar Nath's." },
      { name: "Suraj Kund sports goods market", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Rows of shops selling cricket bats, balls and gym gear straight from local workshops." },
      { name: "Gandhi Bagh", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The old Company Garden in the cantonment, good for a walk before sunset." }
    ],
    food: [
      { name: "Gajak and revdi", where: "Sweet shops around Begumpul and Sadar Bazar, winter", note: "Sesame and jaggery brittle that Meerut is known for, so buy a box for home." },
      { name: "Chaat and golgappe", where: "Abu Lane stalls", note: "The cantonment's shopping street, busiest in the evening." }
    ],
    experiences: [
      { name: "Nauchandi Mela", slot: "evening", hrs: 3, tags: ["markets", "food"], note: "A fair around a goddess temple and a dargah that stand side by side, starting soon after Holi, with food stalls that run late." }
    ],
    dayTrips: [
      { name: "Hastinapur", hrs: 6, tags: ["spiritual", "heritage"], note: "The Mahabharata capital, about 40 km away, now a cluster of Jain temples including the Jambudweep complex." },
      { name: "Sardhana Basilica", hrs: 3, tags: ["heritage", "spiritual"], note: "Begum Samru's church from 1822, about 20 km away, with a marble memorial to her inside." },
      { name: "Garhmukteshwar", hrs: 5, tags: ["spiritual"], note: "A ghat town on the Ganga about 45 km away, packed for the Kartik Purnima fair." }
    ],
    wiki: "St. John's Church, Meerut"
  },

  {
    id: "aligarh",
    name: "Aligarh",
    native: "अलीगढ़",
    state: "uttar-pradesh",
    lat: 27.8974, lng: 78.0880,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Aligarh is a university town and a lock-making town, and most visitors come for the Aligarh Muslim University campus that grew from the college Sir Syed Ahmad Khan founded in 1875. The old city still makes padlocks in small workshops, and a bird lake lies a short drive out.",
    arrive: "Aligarh Junction is on the main Delhi to Kanpur line, and Delhi's Indira Gandhi International Airport is about 140 km away.",
    getAround: "E-rickshaws and autos go everywhere, and the AMU campus is big, so ride between its gates.",
    attractions: [
      { name: "AMU campus, Victoria Gate and Strachey Hall", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Red brick Indo-Saracenic buildings around a big lawn; carry ID, as visitors may be asked to sign in." },
      { name: "Maulana Azad Library", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Holds rare Persian and Arabic manuscripts, and outsiders should ask at the office before going past the lobby." },
      { name: "Sir Syed House", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The founder's home, now a museum of his letters, books and belongings." },
      { name: "AMU Jama Masjid", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Sir Syed is buried in its courtyard, so dress modestly and avoid prayer times." },
      { name: "Aligarh Fort", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "An earthwork fort taken by the British in 1803, now with a university botanical garden inside." },
      { name: "Achal Tal", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An old tank in the city ringed by temples, including the Gilahraj Hanuman temple." },
      { name: "Khereshwar Dham", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shiva temple on the edge of town that fills up on Mondays in Shravan." },
      { name: "Shekha Jheel", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A bird lake about 17 km out by the Ganga canal; come in winter for ducks, geese and sarus cranes." },
      { name: "Teerthdham Mangalayatan", hrs: 1, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A white Jain temple complex on the Agra road with landscaped grounds." }
    ],
    food: [
      { name: "Kebabs and biryani", where: "Eateries around Shamshad Market near AMU", note: "Student crowds keep it cheap and open late." },
      { name: "Kachori and jalebi", where: "Breakfast stalls at Centre Point", note: "Start the day like a local before the traffic builds." }
    ],
    experiences: [
      { name: "Lock workshop visit", slot: "afternoon", hrs: 1.5, tags: ["art", "markets"], note: "Aligarh is called Tala Nagri, the lock city, and small workshops in the old city will often let you watch if you ask politely." }
    ],
    dayTrips: [
      { name: "Mathura and Vrindavan", hrs: 9, tags: ["spiritual"], note: "Krishna's two towns are about 60 km west." }
    ],
    wiki: "Aligarh Muslim University"
  },

  // Bihar

  {
    id: "patna",
    name: "Patna",
    native: "पटना",
    state: "bihar",
    lat: 25.5941, lng: 85.1376,
    idealDays: 2,
    bestTime: "October to March; Chhath in October or November is the time to see the ghats",
    blurb: "Patna sits on the site of Pataliputra, the capital of the Mauryas, and stretches for miles along the south bank of the Ganga. The new city has the excellent Bihar Museum, while Patna City in the east holds the Takht where Guru Gobind Singh was born.",
    arrive: "Jay Prakash Narayan International Airport is about 5 km from the centre, and trains stop at Patna Junction, Rajendra Nagar Terminal, Danapur or Pataliputra Junction.",
    getAround: "Autos and app cabs work best; Patna City is a slow 12 km east of Gandhi Maidan, so give it half a day.",
    attractions: [
      { name: "Bihar Museum", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 100, closed: "Monday", note: "The polished sandstone Didarganj Yakshi is the star, so give the history galleries at least two hours." },
      { name: "Patna Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Monday", note: "The old Indo-Saracenic building locals call Jadu Ghar, known for its giant fossil tree trunk." },
      { name: "Golghar", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A beehive-shaped granary from 1786; climb the outside stairs for a view of the Ganga." },
      { name: "Takht Sri Patna Sahib", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Guru Gobind Singh was born here in 1666, so cover your head and eat at the langar." },
      { name: "Patan Devi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "One of Patna's oldest goddess temples, in the lanes of Patna City, and held to be a Shakti Peeth." },
      { name: "Padri ki Haveli", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "One of Bihar's oldest churches, rebuilt in 1772, close to the Takht in Patna City." },
      { name: "Kumhrar", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The excavated remains of a Mauryan pillared hall, with one polished pillar fragment left on show." },
      { name: "Agam Kuan", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An ancient well that legend links to Ashoka, beside a small Sheetala Devi temple." },
      { name: "Khuda Bakhsh Oriental Library", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A great collection of Persian and Arabic manuscripts and Mughal paintings, so ask at the desk what is on display." },
      { name: "Buddha Smriti Park", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A stupa and meditation centre opposite Patna Junction, with trees grown from Bodh Gaya and Anuradhapura saplings." }
    ],
    food: [
      { name: "Litti chokha", where: "Evening stalls on Boring Road and near Patna Junction", note: "Charcoal-roasted, dipped in ghee and eaten with smoky baingan chokha." },
      { name: "Sattu sharbat", where: "Street carts across the city, summer", note: "Roasted gram flour with lemon, salt and green chilli, and it is how Patna gets through May." },
      { name: "Champaran meat", where: "Handi mutton eateries across the city", note: "Mutton slow-cooked in sealed clay pots with whole garlic and mustard oil." },
      { name: "Khaja", where: "Sweet shops in Patna City", note: "Flaky layered pastry soaked in syrup, and the best of it comes from Silao near Nalanda." }
    ],
    experiences: [
      { name: "Ganga aarti at Gandhi Ghat", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Held on Saturday and Sunday evenings at the ghat by NIT Patna." },
      { name: "Chhath at the Patna ghats", slot: "evening", hrs: 2, tags: ["spiritual"], note: "In October or November families stand in the Ganga to offer arghya to the setting sun, so watch respectfully from the steps." },
      { name: "Boat ride on the Ganga", slot: "morning", hrs: 1, tags: ["nature"], note: "Boats leave from Gandhi Ghat, and the river is so wide here that the far bank is a thin line." }
    ],
    dayTrips: [
      { name: "Vaishali", hrs: 7, tags: ["heritage", "spiritual"], note: "Across the Mahatma Gandhi Setu, about 55 km north, with Ashoka's lion pillar and the new Buddha relic stupa." },
      { name: "Maner Sharif", hrs: 4, tags: ["spiritual", "heritage"], note: "About 30 km west, with the Sufi dargah of Yahya Maneri and the carved Mughal tomb of Shah Daulat." },
      { name: "Nalanda and Rajgir", hrs: 10, tags: ["heritage", "spiritual"], note: "Better as an overnight trip, but it can be done in a long day by car." },
      { name: "Sonepur Mela", hrs: 5, tags: ["markets"], note: "A huge cattle and everything-else fair across the river that starts on Kartik Purnima in November." }
    ],
    wiki: "Golghar"
  },

  {
    id: "bodh-gaya",
    name: "Bodh Gaya",
    native: "बोधगया",
    state: "bihar",
    lat: 24.6961, lng: 84.9870,
    idealDays: 2,
    bestTime: "October to March; December and January bring Tibetan prayer festivals",
    blurb: "Bodh Gaya is where the Buddha attained enlightenment under the Bodhi Tree, and the Mahabodhi Temple beside it is the holiest site in Buddhism. Monks from Tibet, Thailand, Bhutan, Japan and Sri Lanka live and pray in the monasteries that line its roads.",
    arrive: "Gaya International Airport is about 7 km away, and Gaya Junction station is about 15 km north.",
    getAround: "Walk or cycle between the temples, and take an auto to Gaya or the Dungeshwari caves.",
    attractions: [
      { name: "Mahabodhi Temple and the Bodhi Tree", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Phones are not allowed inside, so leave them at the counter, and a camera needs a ticket." },
      { name: "Great Buddha Statue", hrs: 0.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "An 80-foot seated Buddha unveiled by the Dalai Lama in 1989, a short walk from the Mahabodhi." },
      { name: "Wat Thai Buddhagaya", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "The Thai monastery with sweeping golden roofs and a calm shrine hall." },
      { name: "Royal Bhutan Monastery", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Look at the clay reliefs of Buddhist stories that cover the inside walls." },
      { name: "Indosan Nipponji Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A quiet Japanese temple, and worth joining the morning meditation if it is running." },
      { name: "Tibetan Monastery", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Spin the big prayer wheel clockwise and look at the painted walls inside." },
      { name: "Archaeological Museum, Bodh Gaya", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: "Friday", note: "Holds the original carved stone railings from around the Mahabodhi." },
      { name: "Sujata Stupa", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Walk across the dry Niranjana riverbed to Bakraur, where Sujata is said to have fed the Buddha rice pudding." },
      { name: "Dungeshwari Cave Temples", hrs: 2.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "About 12 km out, the caves where the Buddha fasted before coming to Bodh Gaya, up a steep path." }
    ],
    food: [
      { name: "Thukpa and momos", where: "Tibetan market stalls, winter", note: "Tibetan traders come down for the winter season and set up cheap kitchens." },
      { name: "Tilkut", where: "Sweet shops on the Gaya road, winter", note: "Gaya's crisp sesame and jaggery sweet, pounded by hand." }
    ],
    experiences: [
      { name: "Meditation at the Bodhi Tree at dawn", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Sit quietly on the platform among monks from a dozen countries before the day crowds come." },
      { name: "Monlam prayer festivals", slot: "morning", hrs: 3, tags: ["spiritual"], note: "In December and January thousands of Tibetan monks gather at the Mahabodhi for days of prayer." }
    ],
    dayTrips: [
      { name: "Barabar Caves", hrs: 5, tags: ["heritage"], note: "Mauryan caves cut into granite with mirror-polished walls, about 45 km north, and the Lomas Rishi cave has a carved doorway." },
      { name: "Rajgir and Nalanda", hrs: 10, tags: ["heritage", "spiritual"], note: "About 80 km away, and Vulture's Peak and the Nalanda ruins fit into one long day." }
    ],
    wiki: "Mahabodhi Temple"
  },

  {
    id: "gaya",
    name: "Gaya",
    native: "गया",
    state: "bihar",
    lat: 24.7914, lng: 85.0002,
    idealDays: 1,
    bestTime: "October to March; Pitru Paksha in September brings huge crowds",
    blurb: "Gaya is where Hindus come to offer pind daan for the souls of their ancestors, at the Vishnupad Temple and on the banks of the Phalgu. It is an old, crowded town ringed by rocky hills, and Bodh Gaya is only 15 km south.",
    arrive: "Gaya International Airport is about 10 km away, and Gaya Junction is on the main Delhi to Howrah line.",
    getAround: "Autos and e-rickshaws cover the town, and the hill temples mean a lot of steps, so start early.",
    attractions: [
      { name: "Vishnupad Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Rebuilt by Ahilyabai Holkar in 1787 over a footprint of Vishnu in the rock, and only Hindus may enter the sanctum." },
      { name: "Phalgu river ghats", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Pind daan rites happen on the riverbed, which is dry sand for much of the year." },
      { name: "Mangla Gauri Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Shakti Peeth on a small hill, reached by steps from the road." },
      { name: "Brahmayoni Hill", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A long climb of steps for a view over the town, and pilgrims squeeze through a narrow rock gap near the top." },
      { name: "Pretshila Hill", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Several hundred steps lead to a temple where rites are offered for those who died untimely deaths." },
      { name: "Akshayvat", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "An old banyan near Vishnupad where the last rite of a Gaya shraddh is performed." },
      { name: "Sita Kund", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Across the Phalgu, where Sita is said to have offered pind of sand for King Dashrath." }
    ],
    food: [
      { name: "Tilkut", where: "Shops on Ramna Road, winter", note: "The street rings with the sound of men pounding sesame and jaggery in December and January." },
      { name: "Anarsa", where: "Sweet shops in the old town", note: "Rice-flour discs coated in sesame and fried, crisp outside and soft inside." },
      { name: "Litti chokha", where: "Stalls near Gaya Junction", note: "A cheap, filling meal at any hour." }
    ],
    experiences: [
      { name: "Pitru Paksha", slot: "morning", hrs: 4, tags: ["spiritual"], note: "In the fortnight before Navratri lakhs come to perform rites for their ancestors, so agree the priest's fee before you begin." }
    ],
    dayTrips: [
      { name: "Barabar Caves", hrs: 5, tags: ["heritage"], note: "Polished Mauryan rock-cut caves about 35 km north, centuries older than Ajanta." },
      { name: "Gehlaur", hrs: 4, tags: ["heritage", "nature"], note: "The road Dashrath Manjhi cut through a hill by hand over 22 years, about 35 km east." },
      { name: "Rajgir", hrs: 8, tags: ["spiritual", "nature"], note: "About 70 km northeast, and the hot springs and Vishwa Shanti Stupa make a full day." }
    ],
    wiki: "Vishnupad Temple"
  },

  {
    id: "rajgir",
    name: "Rajgir",
    native: "राजगीर",
    state: "bihar",
    lat: 25.0262, lng: 85.4204,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Rajgir was Rajagriha, the capital of the Magadha kings, and the Buddha and Mahavira both spent many rainy seasons in the valley ringed by its five hills. Hot springs, cave shrines and a stone wall that once ran for 40 km are spread over the hillsides.",
    arrive: "Gaya International Airport is about 75 km away and Patna's about 100 km, and Rajgir station has direct trains to Patna and Delhi.",
    getAround: "Tongas and e-rickshaws wait in town, Ghora Katora is reached only on foot, by cycle or by e-cart, and a ropeway runs up to the stupa.",
    attractions: [
      { name: "Vishwa Shanti Stupa and ropeway", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Ropeway tickets are sold at the base, so go early to beat the queue up Ratnagiri hill." },
      { name: "Griddhakuta (Vulture's Peak)", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The rocky ledge where the Buddha preached, where monks chant at dawn and steps lead up from the road." },
      { name: "Venu Vana", hrs: 1, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The bamboo grove King Bimbisara gave the Buddha, with a tank and shady paths." },
      { name: "Brahmakund hot springs", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Warm water pours from spouts into bathing tanks, so expect crowds and leave valuables behind." },
      { name: "Saptaparni Cave", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A steep climb above the hot springs to the cave where the First Buddhist Council is said to have met." },
      { name: "Cyclopean Wall", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Rough stone ramparts older than the Mauryas, easy to see from the road to Gaya." },
      { name: "Swarna Bhandar caves", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Two Jain rock-cut caves with an inscription locals say is the key to a hidden treasure." },
      { name: "Bimbisara's Jail", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Foundations of the prison where King Bimbisara was held by his son Ajatashatru." },
      { name: "Ghora Katora Lake", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A horse-shaped lake in the hills with a tall Buddha statue in the water, and no motor vehicles allowed." },
      { name: "Rajgir Nature Safari", hrs: 3, slot: "morning", tags: ["adventure", "nature"], cost: 300, closed: null, note: "The glass skywalk and suspension bridge are part of the ticket, so book online, as slots sell out days ahead." }
    ],
    food: [
      { name: "Khaja", where: "Silao, on the Nalanda road", note: "Silao's flaky, syrup-soaked khaja has a GI tag, so buy it fresh from the roadside shops." },
      { name: "Litti chokha", where: "Stalls along the Brahmakund road", note: "A filling plate after the hot springs." }
    ],
    experiences: [
      { name: "Tonga ride around the old sites", slot: "morning", hrs: 2.5, tags: ["heritage"], note: "Horse carts wait in town, so agree a route that takes in Bimbisara's Jail, Swarna Bhandar and the Cyclopean Wall." }
    ],
    dayTrips: [
      { name: "Nalanda", hrs: 4, tags: ["heritage"], note: "The ruined university is 12 km north, so keep a morning for the site and the museum." },
      { name: "Pawapuri Jal Mandir", hrs: 3, tags: ["spiritual"], note: "A white marble Jain temple in a lotus pond where Mahavira was cremated, about 30 km away." },
      { name: "Bodh Gaya", hrs: 10, tags: ["spiritual"], note: "About 80 km away, and better as an overnight." }
    ],
    wiki: "Vishwa Shanti Stupa"
  },

  {
    id: "nalanda",
    name: "Nalanda",
    native: "नालंदा",
    state: "bihar",
    lat: 25.1357, lng: 85.4438,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Nalanda was one of the great universities of the ancient world, where monks from China, Korea and Tibet studied for some eight hundred years. The red brick monasteries and temples that survive are a World Heritage Site, and the town around them is a small village.",
    arrive: "Nalanda station is on the Rajgir line with trains from Patna, and Patna's Jay Prakash Narayan International Airport is about 90 km away.",
    getAround: "The sites are close together, and e-rickshaws link them with Rajgir, 12 km south.",
    attractions: [
      { name: "Nalanda Mahavihara ruins", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Hire a guide at the gate, and climb the steps beside Sariputra's Stupa, the tallest structure on the site." },
      { name: "Nalanda Archaeological Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: "Friday", note: "Bronze and stone Buddhas, seals and pottery found in the excavations across the road." },
      { name: "Xuanzang Memorial Hall", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A Chinese-style hall honouring the pilgrim who studied here in the 7th century and wrote about it." },
      { name: "Nalanda Multimedia Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Films and models show how the university looked at its height, which helps before or after the ruins." },
      { name: "Kundalpur", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Digambar Jains hold that Mahavira was born here, and new white temples mark the spot." },
      { name: "Surya Mandir, Bargaon", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A sun temple beside a big pond that fills with devotees for Chhath." },
      { name: "Nava Nalanda Mahavihara", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A Pali and Buddhist studies institute set up in 1951 to carry on the old university's work." }
    ],
    food: [
      { name: "Khaja", where: "Silao, about 10 km south", note: "Layered, flaky and soaked in syrup, best bought fresh from the roadside shops." },
      { name: "Chana ghugni and litti", where: "Stalls outside the ruins gate", note: "A quick lunch between the ruins and the museum." }
    ],
    experiences: [
      { name: "Chhath at Bargaon", slot: "evening", hrs: 2, tags: ["spiritual"], note: "In October or November thousands stand in the sun temple pond to offer arghya at sunset." }
    ],
    dayTrips: [
      { name: "Rajgir", hrs: 6, tags: ["spiritual", "nature"], note: "Just 12 km south, with Vulture's Peak, the hot springs and the ropeway." },
      { name: "Pawapuri Jal Mandir", hrs: 3, tags: ["spiritual"], note: "The marble Jain temple in a lotus pond where Mahavira was cremated, about 25 km east." },
      { name: "Bihar Sharif", hrs: 3, tags: ["spiritual", "heritage"], note: "The dargah of the Sufi saint Makhdoom Sharfuddin Yahya Maneri, about 15 km away." }
    ],
    wiki: "Nalanda mahavihara"
  },

  {
    id: "vaishali",
    name: "Vaishali",
    native: "वैशाली",
    state: "bihar",
    lat: 25.9900, lng: 85.1300,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Vaishali was the capital of the Licchavis, often called one of the world's first republics, and the Buddha preached here several times. Mahavira was born nearby, so Buddhists and Jains both come to these quiet fields of mounds and ponds.",
    arrive: "Patna's Jay Prakash Narayan International Airport is about 55 km away, and Hajipur Junction is the nearest big station.",
    getAround: "The sites are spread over a few km of countryside, so hire a car or auto for the day from Hajipur or Patna.",
    attractions: [
      { name: "Ashokan Pillar, Kolhua", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "A complete Ashokan pillar topped by a single lion, beside a brick stupa and the tank where monkeys are said to have brought the Buddha honey." },
      { name: "Buddha Samyak Darshan Museum and Smriti Stupa", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Opened in 2025, the big stone stupa here holds the Buddha relic casket found in Vaishali." },
      { name: "Relic Stupa", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The mud stupa the Licchavis built over their share of the Buddha's ashes, now under a shelter." },
      { name: "Abhishek Pushkarini", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The coronation tank whose water was used to anoint the Licchavi rulers." },
      { name: "Vishwa Shanti Stupa, Vaishali", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A white Japanese peace pagoda across the tank from the Relic Stupa." },
      { name: "Vaishali Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: "Friday", note: "A small ASI museum of terracottas, coins and pottery from the excavations." },
      { name: "Basokund", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Held to be Mahavira's birthplace, with a Jain temple and a plot local families have left unploughed for generations." },
      { name: "Raja Vishal ka Garh", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A large mound held to be the site of the Licchavi assembly hall." }
    ],
    food: [
      { name: "Shahi litchi", where: "Roadside sellers towards Muzaffarpur, late May and June", note: "Bihar's famous litchis come from this belt, so buy a bunch still on the twig." },
      { name: "Litti chokha", where: "Dhabas on the Hajipur road", note: "Simple and filling, and there are few other places to eat near the sites." }
    ],
    experiences: [
      { name: "Vaishali Mahotsav", slot: "morning", hrs: 3, tags: ["art", "heritage"], note: "A state festival around Mahavir Jayanti in March or April, with music, dance and craft stalls." }
    ],
    dayTrips: [
      { name: "Kesariya Stupa", hrs: 6, tags: ["heritage", "spiritual"], note: "One of the tallest excavated Buddhist stupas, about 55 km north in East Champaran." }
    ],
    wiki: "Vaishali (ancient city)"
  },

  {
    id: "madhubani",
    name: "Madhubani",
    native: "मधुबनी",
    state: "bihar",
    lat: 26.3483, lng: 86.0712,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Madhubani is the home of Mithila painting, the bold line work that women here once drew on the mud walls of their homes for weddings and festivals. Today whole villages around the town paint on paper and cloth, and you can buy straight from the artists.",
    arrive: "Darbhanga Airport is about 35 km away, and Madhubani station has direct trains to Patna and Delhi.",
    getAround: "Hire an auto or car for the painting villages, which are a short drive from town.",
    attractions: [
      { name: "Madhubani railway station murals", hrs: 0.5, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Local artists covered the station walls in Mithila painting in 2017, so start here when you arrive." },
      { name: "Jitwarpur painting village", hrs: 2, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Home of Jagdamba Devi and Sita Devi, two of the first Mithila painters to win national awards, and families sell from their homes." },
      { name: "Ranti painting village", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Mahasundari Devi's village, where women's groups paint and sell together." },
      { name: "Rajnagar Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The ruined palace of the Darbhanga Raj, wrecked in the 1934 earthquake, with its temples still standing." },
      { name: "Kapileshwar Sthan", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "An old Shiva temple outside town that is packed during Shravan and Mahashivratri." },
      { name: "Uchchaith Bhagwati Sthan", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A goddess temple near Benipatti that local legend links to the poet Kalidasa." },
      { name: "Saurath Sabha", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A grove where Maithil Brahmin families have met for centuries to arrange marriages, a gathering still held in summer." }
    ],
    food: [
      { name: "Makhana", where: "Markets in Madhubani and Darbhanga", note: "Mithila makhana has a GI tag, so buy it roasted or have it as kheer." },
      { name: "Dahi chura", where: "Sweet shops in town", note: "Flattened rice with thick curd and jaggery, the Mithila breakfast." },
      { name: "Machh bhaat", where: "Home-style eateries near the station", note: "Fish curry in mustard paste with rice, the dish Mithila is proudest of." }
    ],
    experiences: [
      { name: "Painting session with a village artist", slot: "afternoon", hrs: 2.5, tags: ["art"], note: "Many families in Jitwarpur and Ranti will teach the basics of the double outline for a fee, so agree it first." }
    ],
    dayTrips: [
      { name: "Darbhanga", hrs: 6, tags: ["heritage"], note: "The Darbhanga Raj palaces and fort walls, and the Shyama Mai temple built over a maharaja's funeral pyre." },
      { name: "Janakpur, Nepal", hrs: 9, tags: ["spiritual"], note: "Sita's birthplace across the border via Jaynagar, with the white Janaki Mandir, and Indians need a passport or voter ID." }
    ],
    wiki: "Madhubani art"
  },

  {
    id: "sasaram",
    name: "Sasaram",
    native: "सासाराम",
    state: "bihar",
    lat: 24.9500, lng: 84.0300,
    idealDays: 1,
    bestTime: "October to March; July to September for the waterfalls",
    blurb: "Sasaram is Sher Shah Suri's hometown, and his tomb rising out of a square lake is one of the finest Afghan buildings in India. The Kaimur hills behind the town hide waterfalls, an Ashokan edict and the huge Rohtasgarh fort.",
    arrive: "Sasaram Junction is on the Grand Chord line between Delhi and Howrah, and Gaya International Airport is about 120 km away.",
    getAround: "Autos work in town, and you need a hired car for the waterfalls and the forts in the hills.",
    attractions: [
      { name: "Sher Shah Suri Tomb", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Built in 1545, it stands in the middle of a lake on a stone plinth reached by a causeway." },
      { name: "Hasan Khan Suri's Tomb", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The tomb of Sher Shah's father, a short ride away in the town and built in the same style." },
      { name: "Salim Shah's Tomb", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Sher Shah's son began a bigger tomb in its own lake but died before it was finished." },
      { name: "Ashokan edict, Chandan Shahid hill", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A minor rock edict of Ashoka in a small cave on the hill, so ask locals for the path." },
      { name: "Tarachandi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A goddess temple at the foot of the hills, with a 12th-century inscription near the shrine." },
      { name: "Manjhar Kund and Dhua Kund", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Two waterfalls on the plateau about 10 km out that only run properly in the monsoon." },
      { name: "Tutla Bhawani", hrs: 2, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A temple beside a waterfall about 35 km away, best from July to September." }
    ],
    food: [
      { name: "Litti chokha", where: "Stalls near the tomb road", note: "Charcoal-roasted and served with ghee and chutney." },
      { name: "Dahi chura with gur", where: "Sweet shops in the old bazaar", note: "Flattened rice, curd and jaggery, eaten for breakfast." }
    ],
    experiences: [
      { name: "Monsoon waterfall drive in the Kaimur hills", slot: "morning", hrs: 4, tags: ["nature", "adventure"], note: "Link Manjhar Kund, Dhua Kund and Tutla Bhawani in one drive, and keep away from the edges when the water is high." }
    ],
    dayTrips: [
      { name: "Rohtasgarh Fort", hrs: 8, tags: ["heritage", "adventure"], note: "A huge hill fort about 50 km away, with a long climb of steps and Man Singh's palace at the top." },
      { name: "Mundeshwari Temple", hrs: 5, tags: ["spiritual", "heritage"], note: "An octagonal stone temple on a hill in Kaimur, among the oldest working temples in India." },
      { name: "Shergarh Fort", hrs: 6, tags: ["heritage"], note: "Sher Shah's hilltop fort with underground chambers, about 40 km southwest." }
    ],
    wiki: "Sher Shah Suri Tomb"
  },

  // Jharkhand

  {
    id: "ranchi",
    name: "Ranchi",
    native: "राँची",
    state: "jharkhand",
    lat: 23.3441, lng: 85.3096,
    idealDays: 2,
    bestTime: "September to March; the waterfalls are fullest just after the monsoon",
    blurb: "Ranchi sits on the Chota Nagpur plateau, so it stays cooler than the plains, and it is ringed by waterfalls where rivers drop off the plateau's edge. It is the home of the Munda and Oraon peoples and of the freedom fighter Birsa Munda, whose story is told in the old jail.",
    arrive: "Birsa Munda Airport is about 7 km from the centre, and trains stop at Ranchi Junction or Hatia.",
    getAround: "App cabs and autos work in town, and a car hired for a day covers the waterfalls on the Purulia and Tata roads.",
    attractions: [
      { name: "Hundru Falls", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The Subarnarekha drops about 98 m here, and a long flight of steps leads to the pool below." },
      { name: "Dassam Falls", hrs: 2.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A wide fall on the Kanchi river off the Tata road, and don't swim, as the currents have drowned many." },
      { name: "Jonha Falls", hrs: 2, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "Also called Gautamdhara, with a small Buddha temple at the top of the steps." },
      { name: "Jagannath Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built on a hillock in 1691 in the style of Puri's temple, and the start of Ranchi's own Rath Yatra." },
      { name: "Pahari Mandir", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Shiva temple on a hill where the British are said to have hanged freedom fighters, and a huge tricolour flies there now." },
      { name: "Tagore Hill", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Rabindranath Tagore's elder brother Jyotirindranath lived on this rocky hill in Morabadi." },
      { name: "Rock Garden and Kanke Dam", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Rock sculptures on Gonda hill above the Kanke reservoir, so stay for the sunset over the water." },
      { name: "Bhagwan Birsa Munda Smriti Udyan", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The old Ranchi jail where Birsa Munda died in 1900, now a museum of Jharkhand's freedom fighters." },
      { name: "Sun Temple, Bundu", hrs: 1, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A temple shaped like a chariot with 18 wheels and seven horses, about 40 km out on the Tata road." },
      { name: "Deori Mandir", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old stone temple to a 16-armed Durga near Tamar, about 60 km out." },
      { name: "Tribal Research Institute Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Houses, tools, ornaments and musical instruments of Jharkhand's tribes, in Morabadi." }
    ],
    food: [
      { name: "Dhuska and ghugni", where: "Breakfast stalls on Main Road and at Kutchery Chowk", note: "Deep-fried rice and lentil cakes with a spicy pea curry." },
      { name: "Rugra", where: "Vegetable sellers at Daily Market, July and August", note: "Puffball mushrooms that come up with the rains, cooked like a meat curry." },
      { name: "Bans karil", where: "Vegetable markets in the monsoon", note: "Tender bamboo shoot, sour and crunchy, fried with chilli." }
    ],
    experiences: [
      { name: "Ranchi Rath Yatra", slot: "morning", hrs: 3, tags: ["spiritual"], note: "In June or July the chariots are pulled from the Jagannath Temple to the Mausibari, with a big fair alongside." },
      { name: "A village haat", slot: "morning", hrs: 2, tags: ["markets", "heritage"], note: "Ask your hotel which weekly haat is on, where families sell rice, sal-leaf plates and handia on the ground." }
    ],
    dayTrips: [
      { name: "Patratu Valley", hrs: 4, tags: ["nature"], note: "A road of hairpin bends about 35 km out that drops to the Patratu reservoir." },
      { name: "McCluskieganj", hrs: 6, tags: ["heritage", "nature"], note: "A forest village founded in 1933 as a homeland for Anglo-Indians, with a few old bungalows still standing." },
      { name: "Netarhat", hrs: 10, tags: ["nature"], note: "Better as an overnight trip, as the plateau is about four hours away." }
    ],
    wiki: "Hundru Falls"
  },

  {
    id: "jamshedpur",
    name: "Jamshedpur",
    native: "जमशेदपुर",
    state: "jharkhand",
    lat: 22.8046, lng: 86.2029,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Jamshedpur is the steel town the Tatas began building in 1907, laid out with tree-lined avenues, parks and lakes around the steel plant. It is greener and more planned than most Indian cities, and the Dalma hills, home to wild elephants, rise just to the north.",
    arrive: "Tatanagar Junction is on the Howrah to Mumbai line, and Ranchi's Birsa Munda Airport is about 130 km away.",
    getAround: "Autos and app cabs work well, and Bistupur, Sakchi and Sonari are close together.",
    attractions: [
      { name: "Jubilee Park", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A huge park laid out in 1958 for the city's golden jubilee, with the Jayanti Sarovar lake at one end." },
      { name: "Dimna Lake", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A reservoir at the foot of the Dalma hills about 13 km out, best at sunset." },
      { name: "Dalma Wildlife Sanctuary", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Elephant country on the hills north of town, so drive up to the Shiva temple at the top for the view." },
      { name: "Tata Steel Zoological Park", hrs: 2, slot: "morning", tags: ["wildlife"], cost: 0, closed: "Monday", note: "A well-kept zoo on the edge of Jubilee Park." },
      { name: "Bhuvaneshwari Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A South Indian style temple on Telco hill with a view over the city." },
      { name: "Rankini Temple, Jadugora", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A goddess temple in the forest about 30 km away, near the uranium mining town." },
      { name: "Tribal Culture Centre, Sonari", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A museum of Santhal, Ho and Munda homes, tools and dress, run with Tata Steel's support." },
      { name: "Bistupur market", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "The main shopping street, where the chaat and roll stalls get busy after dark." }
    ],
    food: [
      { name: "Litti chokha", where: "Stalls in Sakchi", note: "Cheap and filling, best straight off the coals." },
      { name: "Egg rolls and chaat", where: "Bistupur stalls", note: "Jamshedpur's Bengali side shows in its kathi rolls." }
    ],
    experiences: [
      { name: "Musical fountain at Jubilee Park", slot: "evening", hrs: 1, tags: ["art"], note: "Coloured lights and music on the water after dark, so check the show days at the gate." },
      { name: "Founder's Day lights", slot: "evening", hrs: 2, tags: ["heritage", "art"], note: "Around 3 March, Jamsetji Tata's birthday, Jubilee Park and the main roads are lit up for days." }
    ],
    dayTrips: [
      { name: "Chandil Dam", hrs: 4, tags: ["nature"], note: "A dam on the Subarnarekha about 35 km away, with boating and hills around the water." },
      { name: "Ghatshila", hrs: 7, tags: ["nature", "heritage"], note: "A riverside town about 50 km away where the writer Bibhutibhushan Bandyopadhyay lived, and Phuldungri hill has the view." }
    ],
    wiki: "Dimna Lake"
  },

  {
    id: "deoghar",
    name: "Deoghar",
    native: "देवघर",
    state: "jharkhand",
    lat: 24.4852, lng: 86.6948,
    idealDays: 1,
    bestTime: "October to March; Shravani Mela in July and August if you want the crowds",
    blurb: "Deoghar is the town of Baba Baidyanath, one of the twelve jyotirlingas, and it is built around the temple compound and its lanes of peda shops. In the month of Shravan lakhs of kanwariyas walk here barefoot from Sultanganj, about 105 km away, carrying Ganga water for the lingam.",
    arrive: "Deoghar Airport is about 12 km away, and most trains stop at Jasidih Junction, about 7 km from the temple.",
    getAround: "Autos and e-rickshaws get you around, the temple lanes are walking only, and you need a hired car for Trikut, Tapovan and Basukinath.",
    attractions: [
      { name: "Baba Baidyanath Temple", hrs: 2.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Go very early, as on Mondays and through Shravan the queue can take hours." },
      { name: "Shivganga", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The tank near the temple where pilgrims bathe before darshan." },
      { name: "Naulakha Mandir", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A tall Radha Krishna temple said to have cost nine lakh rupees to build, which gave it the name." },
      { name: "Tapovan", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A rocky hill about 10 km out with caves where sages are said to have meditated." },
      { name: "Trikut Parvat", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A three-peaked hill about 16 km away with forest trails, but the ropeway was shut after the 2022 accident, so check before you go." },
      { name: "Nandan Pahar", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small hill park with a Nandi temple and a view over the town at sunset." },
      { name: "Satsang Ashram", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The ashram of Sri Sri Thakur Anukulchandra, with a small museum and calm grounds." },
      { name: "Rikhiapeeth", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Swami Satyananda's ashram about 12 km out, so check visiting hours before you go." }
    ],
    food: [
      { name: "Peda", where: "Sweet shops in the temple lanes and on the Basukinath road", note: "Deoghar's khoa pedas are offered at the temple and carried home by every pilgrim." },
      { name: "Kachori and jalebi", where: "Breakfast stalls near Tower Chowk", note: "A quick plate after the early darshan." }
    ],
    experiences: [
      { name: "Evening shringar puja", slot: "evening", hrs: 1, tags: ["spiritual"], note: "The lingam is dressed and adorned each evening, so ask at the temple office about timings." },
      { name: "Shravani Mela", slot: "morning", hrs: 4, tags: ["spiritual"], note: "In July and August saffron-clad kanwariyas fill the town, so walk out along the route to see them come in." }
    ],
    dayTrips: [
      { name: "Basukinath", hrs: 4, tags: ["spiritual"], note: "A Shiva temple about 45 km away that pilgrims visit after Baidyanath to complete the darshan." }
    ],
    wiki: "Baidyanath Temple"
  },

  {
    id: "netarhat",
    name: "Netarhat",
    native: "नेतरहाट",
    state: "jharkhand",
    lat: 23.4846, lng: 84.2687,
    idealDays: 2,
    bestTime: "October to March for clear skies, and the monsoon for the waterfalls",
    blurb: "Netarhat is a small hill station on a plateau of pine and sal forest, about a thousand metres up in western Jharkhand. People come for sunrise and sunset over the hills, a few waterfalls and the quiet, and there is not much else to do.",
    arrive: "Ranchi's Birsa Munda Airport and Ranchi Junction are about 155 km away, a four-hour drive.",
    getAround: "There are hardly any local autos, so come with your own car and driver for the viewpoints and falls.",
    attractions: [
      { name: "Sunrise Point", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A short walk from the hotels, so be there before dawn with a jacket, even in March." },
      { name: "Magnolia Point", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The sunset point about 10 km out, named after a British girl in a local love story, so arrive an hour before sunset." },
      { name: "Upper Ghaghri Falls", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A small fall close to town with a short walk down." },
      { name: "Lower Ghaghri Falls", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Taller and deeper in the forest than the upper fall, so go with a local guide." },
      { name: "Koel View Point", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Looks down into the Koel valley, and it is quieter than the sunset crowd at Magnolia Point." },
      { name: "Pine forest and Naspati Bagan", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Walk through the pine plantation and the pear orchards, which fruit in July and August." },
      { name: "Netarhat Residential School", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A well-known boarding school set up in 1954, so see the campus from the road, as visits need permission." },
      { name: "Netarhat Dam", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small lake surrounded by forest, nice for a short walk." }
    ],
    food: [
      { name: "Dal, bhaat and chicken curry", where: "Prabhat Vihar (JTDC) and the dhabas near the bus stand", note: "Food here is simple, so order dinner ahead at the hotel." },
      { name: "Pears", where: "Naspati Bagan and roadside sellers, July and August", note: "Netarhat's pears are small and crisp, sold straight from the orchards." }
    ],
    experiences: [
      { name: "Village walk with a local guide", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "Hamlets on the plateau belong to tribes such as the Asur, so go with someone they know and ask before taking photos." }
    ],
    dayTrips: [
      { name: "Lodh Falls", hrs: 6, tags: ["nature"], note: "Jharkhand's highest waterfall, about 60 km away, a short walk through forest from the road." },
      { name: "Betla National Park", hrs: 9, tags: ["wildlife"], note: "About 100 km away, and better as an overnight with a morning safari." }
    ],
    wiki: "Netarhat"
  },

  {
    id: "betla",
    name: "Betla",
    native: "बेतला",
    state: "jharkhand",
    lat: 23.8870, lng: 84.1910,
    idealDays: 2,
    bestTime: "October to June; the park closes for the monsoon from July to September",
    blurb: "Betla is the visitor area of the Palamau Tiger Reserve, a hilly sal and bamboo forest where elephants, gaur and sambar are far easier to see than tigers. Two ruined forts of the Chero kings sit inside the forest, and the Koel river runs along its edge.",
    arrive: "Ranchi's Birsa Munda Airport is about 170 km away, and the nearest stations are Barwadih Junction, about 15 km, and Daltonganj, about 25 km.",
    getAround: "Book jeeps and guides at the park gate, and use a hired car to reach Kechki, the forts and the falls.",
    attractions: [
      { name: "Jeep safari in Betla National Park", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Take the first slot of the day, when elephants and gaur are the usual sightings." },
      { name: "Kamaldah Lake", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A lake inside the park where animals come to drink, so sit at the watchtower in the late afternoon." },
      { name: "Old Palamu Fort", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The ruined walls and gates of the Chero kings' fort, deep in the forest, so go with a guide." },
      { name: "New Palamu Fort", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Built on a hill above the old fort in the 17th century, with a carved gateway and views over the forest." },
      { name: "Kechki", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Where the Koel and Auranga rivers meet below a forest rest house, and Satyajit Ray shot Aranyer Din Ratri around here." },
      { name: "Mirchaiya Falls", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small fall on the Garu road, best soon after the monsoon." }
    ],
    food: [
      { name: "Dhuska and ghugni", where: "Tea stalls by the park gate", note: "A hot breakfast after the early safari." },
      { name: "Rice, dal and saag", where: "Van Vihar (JTDC) and the forest lodges", note: "Order meals ahead, as there are few other places to eat." }
    ],
    experiences: [
      { name: "Bird walk outside the park gate", slot: "morning", hrs: 1.5, tags: ["wildlife"], note: "Hornbills, peafowl and drongos are easy to see along the forest edge." }
    ],
    dayTrips: [
      { name: "Lodh Falls", hrs: 6, tags: ["nature"], note: "Jharkhand's highest waterfall, about 60 km away by road through the forest." },
      { name: "Netarhat", hrs: 9, tags: ["nature"], note: "The hill station is about 100 km away, so stay a night for the sunrise." }
    ],
    wiki: "Betla National Park"
  }

]);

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

// Cities and towns for the south: Kerala, Tamil Nadu, Puducherry, Andhra Pradesh, Telangana and Lakshadweep.
// Same shape as DH.destinations so the planner can use them; cost is an indicative entry fee in rupees.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([
  {
    id: "thiruvananthapuram",
    name: "Thiruvananthapuram",
    native: "തിരുവനന്തപുരം",
    state: "kerala",
    lat: 8.5241, lng: 76.9366,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kerala's capital is a green, unhurried city built around the Padmanabhaswamy temple and the old Fort area of the Travancore kings. Most people rush through on the way to Kovalam, but the palace, the museums and the food are worth a full day or two.",
    arrive: "Thiruvananthapuram International Airport is about 6 km from the centre, and trains stop at Thiruvananthapuram Central in Thampanoor.",
    getAround: "Autos and app cabs are cheap, and KSRTC buses from the East Fort stand go to Kovalam and Vizhinjam.",
    attractions: [
      { name: "Sree Padmanabhaswamy Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Only Hindus may enter, and men wear a mundu with no shirt while women wear a sari or a mundu over their clothes." },
      { name: "Kuthiramalika Palace Museum", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 50, closed: "Monday", note: "Look up at the eaves, where 122 carved wooden horses hold up the roof and give the palace its name." },
      { name: "Napier Museum and Sree Chitra Art Gallery", hrs: 2, slot: "morning", tags: ["art", "heritage"], cost: 20, closed: "Monday", note: "The gallery has a room of Raja Ravi Varma oils, and the striped brick Napier building is worth walking round on its own." },
      { name: "Chalai Market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "The old market street near East Fort, with sacks of spices, brass lamps and banana chips fried while you wait." },
      { name: "Attukal Bhagavathy Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "During Attukal Pongala in February or March, lakhs of women cook offerings in clay pots along the city's roads." },
      { name: "Veli Tourist Village", hrs: 1.5, slot: "afternoon", tags: ["nature", "art"], cost: 0, closed: null, note: "Where Veli Lake meets the sea, with Kanayi Kunhiraman's sculptures on the lawns and pedal boats on the water." },
      { name: "Shanghumugham Beach", hrs: 1.5, slot: "evening", tags: ["beach", "art"], cost: 0, closed: null, note: "Watch the sunset beside Kanayi Kunhiraman's huge reclining mermaid, a short drive from the airport." }
    ],
    food: [
      { name: "Kerala meals on a banana leaf", where: "Ariya Nivaas, near Thampanoor", note: "A busy vegetarian lunch with rice, sambar, avial, pickles and payasam." },
      { name: "Coffee and cutlets", where: "Indian Coffee House, next to the Thampanoor bus stand", note: "This branch is inside Laurie Baker's round brick tower, with tables along a spiral ramp." },
      { name: "Boli and payasam", where: "Sweet shops around East Fort", note: "Boli is a thin, sweet flatbread that locals eat with palada payasam, a city habit." }
    ],
    experiences: [
      { name: "Kalaripayattu practice at CVN Kalari", slot: "morning", hrs: 1.5, tags: ["heritage", "art"], note: "Students train in the sunken mud arena at East Fort early in the morning; ask at the gate before you watch." },
      { name: "Kathakali or Koodiyattam at Margi", slot: "afternoon", hrs: 3, tags: ["art"], note: "Margi in West Fort stages regular performances, and you can come early to watch the actors put on their make-up." }
    ],
    dayTrips: [
      { name: "Padmanabhapuram Palace", hrs: 6, tags: ["heritage"], note: "The teak and laterite palace of the Travancore kings, about 55 km south; it is closed on Mondays." },
      { name: "Ponmudi", hrs: 7, tags: ["nature"], note: "A small hill station 60 km north-east, reached by 22 hairpin bends through tea and forest." },
      { name: "Poovar estuary", hrs: 5, tags: ["nature", "beach"], note: "Boats run through mangroves to a sandbar where the Neyyar river meets the sea, about 30 km south." }
    ],
    wiki: "Napier Museum"
  },
  {
    id: "kovalam",
    name: "Kovalam",
    native: "കോവളം",
    state: "kerala",
    lat: 8.4004, lng: 76.9787,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kovalam is three curved beaches south of Thiruvananthapuram, split by rocky headlands and watched over by a red and white lighthouse. Come for slow days of swimming, fresh fish and Ayurvedic massage, with the Vizhinjam fishing harbour next door.",
    arrive: "Thiruvananthapuram International Airport is about 15 km north, and the nearest big station is Thiruvananthapuram Central, 16 km away.",
    getAround: "A path along the sand links the three beaches, and autos wait at the top of the lane for anything further.",
    attractions: [
      { name: "Lighthouse Beach", hrs: 2, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "The busiest of the three; swim only between the lifeguard flags, as the currents are strong." },
      { name: "Vizhinjam Lighthouse", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 20, closed: null, note: "Climb the spiral stairs for a view over all three bays and the harbour." },
      { name: "Hawah Beach", hrs: 1.5, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "Fishermen haul in their nets here at dawn, before the day crowd arrives." },
      { name: "Samudra Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The quieter northern bay, with fishing boats pulled up on the sand and a clear view of the sunset." },
      { name: "Vizhinjam Rock Cut Cave Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A tiny 8th-century shrine with unfinished carvings of Shiva and Parvati on its outer wall." },
      { name: "Vizhinjam fishing harbour", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Get there by 7 am to see the night's catch auctioned on the quay." },
      { name: "Adimalathura Beach", hrs: 1.5, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A fishing village beach about 8 km south, far emptier than Kovalam." }
    ],
    food: [
      { name: "Grilled seafood", where: "Shacks along Lighthouse Beach", note: "Pick a fish or tiger prawns from the evening display and ask for a Kerala masala fry." },
      { name: "Pazham pori and chai", where: "Tea stalls at Kovalam Junction", note: "Ripe banana fritters, best eaten hot in the late afternoon." },
      { name: "Fish curry meals", where: "Small hotels in Vizhinjam", note: "Red fish curry soured with kudampuli, with rice and thoran, at local prices." }
    ],
    experiences: [
      { name: "Ayurvedic massage", slot: "afternoon", hrs: 1.5, tags: ["heritage"], note: "Look for centres with Kerala Tourism's Green Leaf or Olive Leaf certification and a trained physician." },
      { name: "Surfing lesson", slot: "morning", hrs: 2, tags: ["adventure", "beach"], note: "Local surf schools take beginners out on the smaller morning waves." }
    ],
    dayTrips: [
      { name: "Poovar estuary", hrs: 5, tags: ["nature", "beach"], note: "A boat ride through mangroves to the sandbar where the Neyyar meets the sea, about 18 km south." },
      { name: "Padmanabhapuram Palace", hrs: 6, tags: ["heritage"], note: "The old Travancore palace, about 50 km south; it is closed on Mondays." },
      { name: "Kanyakumari", hrs: 10, tags: ["spiritual", "beach"], note: "About 80 km south; leave early to catch the ferry to the Vivekananda Rock." }
    ],
    wiki: "Kovalam"
  },
  {
    id: "varkala",
    name: "Varkala",
    native: "വർക്കല",
    state: "kerala",
    lat: 8.7379, lng: 76.7163,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Varkala is the one place on Kerala's coast where red laterite cliffs drop straight onto the beach. Pilgrims come for the Janardhana Swamy temple and the sacred beach below it, while the cliff-top cafés fill with travellers who planned a week and stayed a month.",
    arrive: "Thiruvananthapuram International Airport is about 50 km south, and most trains between Thiruvananthapuram and Kochi stop at Varkala Sivagiri station, 3 km from the cliff.",
    getAround: "Walk the cliff path between North and South Cliff, and take an auto into town or to the station.",
    attractions: [
      { name: "North Cliff walk", hrs: 2, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Walk the path along the cliff edge at sunset, then stop at one of the cafés for dinner." },
      { name: "Papanasam Beach", hrs: 1.5, slot: "morning", tags: ["beach", "spiritual"], cost: 0, closed: null, note: "Families come at dawn for bali rites for their ancestors; the water gets deep quickly." },
      { name: "Janardhana Swamy Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Look for the bell said to come from a Dutch ship; only Hindus may enter the inner shrine." },
      { name: "Sivagiri Mutt", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The samadhi of the reformer Sree Narayana Guru; pilgrims in yellow arrive in late December." },
      { name: "Black Beach and Odayam Beach", hrs: 1.5, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "North of the cliff the sand turns dark and the crowds thin out." },
      { name: "Kappil Beach", hrs: 1.5, slot: "evening", tags: ["beach", "nature"], cost: 0, closed: null, note: "About 9 km north, with the Edava-Nadayara backwater lying just behind the sand; go for sunset." },
      { name: "Anjengo Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An East India Company fort from the 1690s, about 12 km south, with an old cemetery and a lighthouse beside it." },
      { name: "Ponnumthuruthu Island", hrs: 2, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A short boat ride on the Anchuthengu backwater to a small island with a Shiva-Parvati temple." }
    ],
    food: [
      { name: "Fresh catch", where: "Cliff-top restaurants on North Cliff", note: "Snapper, kingfish and tiger prawns are laid out on ice at dusk; agree the price before they cook." },
      { name: "Kerala breakfast", where: "Tea shops in Varkala town near the Maidanam", note: "Puttu with kadala curry or appam with stew, for a fraction of cliff prices." },
      { name: "Tender coconut", where: "Carts along the beach", note: "Ask for one with soft flesh and scoop it out with a sliver of the husk." }
    ],
    experiences: [
      { name: "Surfing lesson", slot: "morning", hrs: 2, tags: ["adventure", "beach"], note: "Surf schools on the cliff run beginner classes from October, once the swell settles." },
      { name: "Yoga class on the cliff", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Drop-in classes run on rooftops along North Cliff, most starting around 7 am." }
    ],
    dayTrips: [
      { name: "Jatayu Earth's Center", hrs: 6, tags: ["adventure", "art"], note: "A giant sculpture of the bird Jatayu on a hilltop rock at Chadayamangalam, about 45 km inland, reached by cable car." },
      { name: "Kollam and Ashtamudi Lake", hrs: 6, tags: ["nature", "heritage"], note: "About 40 km north; take a boat on the lake and climb the Thangassery lighthouse." },
      { name: "Thiruvananthapuram", hrs: 8, tags: ["heritage", "spiritual"], note: "The capital is an hour south by train, for the Padmanabhaswamy temple and the Napier Museum." }
    ],
    wiki: "Varkala Beach"
  },
  {
    id: "kollam",
    name: "Kollam",
    native: "കൊല്ലം",
    state: "kerala",
    lat: 8.8932, lng: 76.6141,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kollam was a spice port long before Kochi, trading with Chinese and Arab ships and later the Portuguese and Dutch. Today it is the quiet southern gateway to the backwaters, with the eight arms of Ashtamudi Lake reaching right into town.",
    arrive: "Thiruvananthapuram International Airport is about 70 km south, and Kollam Junction is a major stop on the line to Kochi and Chennai.",
    getAround: "Autos cover the town; for Munroe Island and Sasthamkotta, hire a car or take a local bus.",
    attractions: [
      { name: "Ashtamudi Lake boat ride", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Boats leave from the DTPC jetty near the KSRTC bus stand and pass coconut islands and fishing villages." },
      { name: "Munroe Island canoe ride", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Country boats slip through narrow canals between houses, about 25 km north-east; go before 8 am." },
      { name: "Thangassery Lighthouse and fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 20, closed: null, note: "The tall lighthouse stands beside the scraps of an old Portuguese fort; climb up for the sea view." },
      { name: "Kollam Beach", hrs: 1, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Mahatma Gandhi Beach is the town's sunset hangout, with snack carts along the promenade." },
      { name: "Thirumullavaram Beach", hrs: 1, slot: "morning", tags: ["beach", "spiritual"], cost: 0, closed: null, note: "Quieter than Kollam Beach, about 5 km north, with a Vishnu temple where families perform rites for their ancestors." },
      { name: "Sasthamkotta Lake", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Kerala's largest freshwater lake, about 29 km away, with a temple where the monkeys are fed every day." },
      { name: "Ochira Parabrahma Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A temple with no idol and no shrine building, about 32 km north, where prayers are made under banyan trees." }
    ],
    food: [
      { name: "Cashews", where: "Kerala State Cashew Development Corporation outlets", note: "Kollam is the centre of Kerala's cashew trade; buy whole, roasted or salted nuts from the factory shops." },
      { name: "Karimeen fry", where: "Lakeside restaurants on Ashtamudi", note: "Pearl spot fish rubbed with red masala and fried crisp." },
      { name: "Kappa and fish curry", where: "Toddy shops along the backwaters", note: "Mashed tapioca with a fiery red fish curry; go at lunch, not late." }
    ],
    experiences: [
      { name: "Village walk on Munroe Island", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "Local guides show coir making, toddy tapping and prawn farms along the canals." }
    ],
    dayTrips: [
      { name: "Kollam to Alappuzha by boat", hrs: 9, tags: ["nature"], note: "The DTPC boat takes about eight hours one way through the backwaters, so plan to sleep in Alappuzha." },
      { name: "Jatayu Earth's Center", hrs: 5, tags: ["adventure", "art"], note: "The giant Jatayu sculpture on a rock at Chadayamangalam, about 38 km east, with a cable car to the top." },
      { name: "Thenmala", hrs: 7, tags: ["nature", "adventure"], note: "A planned eco-tourism spot about 65 km east, with a suspension bridge and a forest canopy walk." }
    ],
    wiki: "Ashtamudi Lake"
  },
  {
    id: "thekkady",
    name: "Thekkady (Periyar)",
    native: "തേക്കടി",
    state: "kerala",
    lat: 9.6031, lng: 77.1615,
    idealDays: 2,
    bestTime: "September to April",
    blurb: "Thekkady is the gateway to the Periyar Tiger Reserve, where a lake made by an 1895 dam winds between forested hills. You will see more elephants and gaur from the boat than tigers, and the cardamom and pepper estates around Kumily are half the reason to come.",
    arrive: "Madurai Airport is about 140 km east and Cochin International Airport about 160 km west; the nearest railway station is Kottayam, about 110 km away.",
    getAround: "Kumily town is walkable, and jeeps and autos run to the boat jetty, the plantations and the viewpoints.",
    attractions: [
      { name: "Periyar Lake boat ride", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 300, closed: null, note: "Take the first boat at 7:30 am, when animals come down to drink, and book online well ahead." },
      { name: "Spice plantation tour", hrs: 2, slot: "afternoon", tags: ["nature", "food"], cost: 0, closed: null, note: "Walk through cardamom, pepper, clove and nutmeg; most estates charge a small fee for the guide." },
      { name: "Kumily spice shops", hrs: 1, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Buy cardamom, pepper and cloves along the main road, but compare prices at two or three shops first." },
      { name: "Chellarkovil viewpoint", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "At the edge of the Western Ghats about 15 km away, looking down on the Tamil Nadu plains, with a waterfall in the monsoon." },
      { name: "Pandikuzhi", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A quiet valley a few kilometres from Kumily, with a short walk to a viewpoint over the forest." },
      { name: "Vandiperiyar tea estates", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Rolling tea gardens about 18 km north on the Kottayam road, where some factories let visitors watch the leaf being processed." }
    ],
    food: [
      { name: "Kerala meals", where: "Hotels on Kumily's main road", note: "Rice, sambar, thoran and pickles at lunchtime, for very little." },
      { name: "Cardamom tea", where: "Tea stalls near the Thekkady checkpost", note: "Fresh green cardamom crushed into milky tea." },
      { name: "Appam and stew", where: "Homestay kitchens", note: "Ask your homestay, as the best Syrian Christian breakfast is made at home." }
    ],
    experiences: [
      { name: "Guided nature walk in the tiger reserve", slot: "morning", hrs: 3, tags: ["wildlife", "nature"], note: "Trained guides from the forest communities lead small groups; book at the eco-tourism office a day ahead." },
      { name: "Kalaripayattu show in Kumily", slot: "any", hrs: 1, tags: ["art", "heritage"], note: "Shows usually start around 6 pm; sit near the front to feel the heat of the fire routines." }
    ],
    dayTrips: [
      { name: "Gavi", hrs: 8, tags: ["nature", "wildlife"], note: "A forest camp run by the Kerala Forest Development Corporation, reached by a jeep track through the reserve." },
      { name: "Ramakkalmedu", hrs: 6, tags: ["nature"], note: "A windy ridge about 40 km north with a giant Kuravan-Kurathi statue and views into Tamil Nadu." }
    ],
    wiki: "Periyar National Park"
  },
  {
    id: "kumarakom",
    name: "Kumarakom",
    native: "കുമരകം",
    state: "kerala",
    lat: 9.6175, lng: 76.4301,
    idealDays: 2,
    bestTime: "November to March",
    blurb: "Kumarakom is a cluster of villages and lake resorts on the eastern shore of Vembanad, Kerala's longest lake. It is calmer than Alappuzha across the water, with a bird sanctuary on an old rubber estate and toddy shops on the canal banks.",
    arrive: "Cochin International Airport is about 85 km north, and Kottayam railway station is about 15 km east.",
    getAround: "Autos and resort taxis use the main road, but the best way around is a canoe or a shikara on the canals.",
    attractions: [
      { name: "Kumarakom Bird Sanctuary", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 50, closed: null, note: "Walk the trail at 6:30 am; migratory birds are here from November to February." },
      { name: "Pathiramanal Island", hrs: 2, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A small island in the middle of the lake, reached only by boat, with a walking trail and plenty of birds." },
      { name: "Bay Island Driftwood Museum", hrs: 1, slot: "afternoon", tags: ["art"], cost: 50, closed: null, note: "Driftwood shaped into animals and figures, collected by a local teacher, Raji Punnoose." },
      { name: "Ettumanoor Mahadeva Temple", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Known for its old murals, including a large dancing Shiva, about 25 km east." },
      { name: "Vaikom Mahadeva Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "About 35 km north, where the 1924 Vaikom Satyagraha fought for all castes to use the roads around the temple." },
      { name: "Aruvikkuzhi Waterfall", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small fall in a rubber plantation near Kottayam, at its best in the monsoon." }
    ],
    food: [
      { name: "Karimeen pollichathu", where: "Toddy shops and resort restaurants", note: "Pearl spot fish wrapped in banana leaf with masala and roasted on a pan." },
      { name: "Duck roast with appam", where: "Toddy shops along the Kumarakom road", note: "Kuttanad ducks are raised in the paddy fields, and the roast is dark and peppery." }
    ],
    experiences: [
      { name: "Shikara ride on Vembanad at sunset", slot: "evening", hrs: 2, tags: ["nature"], note: "A small covered boat costs less than a houseboat and can slip into the narrow canals." },
      { name: "Village life tour", slot: "morning", hrs: 3, tags: ["heritage", "nature"], note: "Kumarakom's responsible tourism scheme takes you to coir makers, toddy tappers and duck farmers." }
    ],
    dayTrips: [
      { name: "Vagamon", hrs: 8, tags: ["nature", "adventure"], note: "Pine forest, grassy meadows and paragliding at about 1,100 m, some 65 km east." },
      { name: "Kottayam to Alappuzha ferry", hrs: 6, tags: ["nature"], note: "The state water transport ferry crosses the lake to Alappuzha in about two and a half hours, at bus prices." }
    ],
    wiki: "Vembanad"
  },
  {
    id: "thrissur",
    name: "Thrissur",
    native: "തൃശ്ശൂർ",
    state: "kerala",
    lat: 10.5276, lng: 76.2144,
    idealDays: 2,
    bestTime: "October to March, or April and May for the Pooram",
    blurb: "Thrissur is Kerala's cultural capital, built around the Vadakkunnathan temple and the round maidan that hosts the Thrissur Pooram every April or May. On Pooram day, rows of decorated elephants face each other while drummers play for hours.",
    arrive: "Cochin International Airport is about 55 km south, and Thrissur railway station is a 10-minute auto ride from the centre.",
    getAround: "Everything centres on Swaraj Round, the ring road around the temple; walk the middle of town and take autos further out.",
    attractions: [
      { name: "Vadakkunnathan Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Only Hindus may go inside, but anyone can walk the Thekkinkadu Maidan around its walls." },
      { name: "Paramekkavu Bhagavathy Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "One of the two rival Pooram temples; come for the evening lamp puja." },
      { name: "Our Lady of Dolours Basilica", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Locals call it Puthanpally; go up the Bible Tower for a view over the city." },
      { name: "Shakthan Thampuran Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 20, closed: "Monday", note: "The Cochin raja's palace in Kerala and Dutch styles, with bronzes inside and a sacred grove in the garden." },
      { name: "Thrissur Zoo and State Museum", hrs: 1.5, slot: "afternoon", tags: ["wildlife", "heritage"], cost: 20, closed: "Monday", note: "An old-fashioned zoo and a museum of natural history and art on one campus in Chembukkavu." },
      { name: "Vilangan Kunnu", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A hill about 7 km west with views over paddy fields and the town; go for sunset." },
      { name: "Peechi Dam", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A reservoir about 20 km east, with gardens and boating." }
    ],
    food: [
      { name: "Vegetarian meals", where: "Pathans, Round South", note: "A long-running vegetarian restaurant on the Round, packed at lunch." },
      { name: "Banana chips and sharkara varatti", where: "Shops on the Round", note: "Thin chips fried in coconut oil and jaggery-coated chunks, packed for travellers." },
      { name: "Kerala parotta and beef fry", where: "Small hotels near the railway station", note: "The late-night staple; ask for the fry dry and peppery." }
    ],
    experiences: [
      { name: "A day at Kerala Kalamandalam", slot: "morning", hrs: 3, tags: ["art"], note: "The arts school at Cheruthuruthy, 30 km north, lets visitors watch Kathakali and Mohiniyattam classes through its 'A Day with the Masters' programme." },
      { name: "Thrissur Pooram", slot: "evening", hrs: 4, tags: ["heritage", "spiritual"], note: "In April or May; the elephant line-up and the Kudamattam umbrella exchange peak in the late afternoon and evening." }
    ],
    dayTrips: [
      { name: "Guruvayur", hrs: 5, tags: ["spiritual"], note: "The Krishna temple, about 30 km west, and Punnathur Kotta where the temple keeps its elephants; only Hindus enter the temple." },
      { name: "Athirappilly and Vazhachal falls", hrs: 7, tags: ["nature"], note: "Kerala's biggest waterfall, about 60 km south-east, at its loudest from July to October; Vazhachal is 5 km further up." },
      { name: "Kodungallur and Muziris", hrs: 6, tags: ["heritage", "spiritual"], note: "The Cheraman Juma Masjid, said to be India's first mosque, and the Muziris heritage museums, about 40 km south-west." }
    ],
    wiki: "Vadakkunnathan Temple"
  },
  {
    id: "kozhikode",
    name: "Kozhikode",
    native: "കോഴിക്കോട്",
    state: "kerala",
    lat: 11.2588, lng: 75.7804,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kozhikode, or Calicut, was the Zamorins' port, where Vasco da Gama landed in 1498 and Arab traders bought pepper for centuries. Today people come mostly for the food, from biryani and halwa to Malabar snacks eaten on the beach at sunset.",
    arrive: "Calicut International Airport at Karipur is about 28 km south-east, and Kozhikode railway station is in the middle of town.",
    getAround: "Kozhikode's auto drivers have a name for using the meter, so take autos to Kuttichira, the beach and SM Street.",
    attractions: [
      { name: "Kozhikode Beach", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Carts along the promenade sell uppilittathu, fruit pickled in brine and chilli, as the sun goes down." },
      { name: "SM Street (Mittai Theruvu)", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The 'sweet street', named for its halwa shops; buy black, red and coconut halwa by weight." },
      { name: "Mishkal Mosque, Kuttichira", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A 14th-century mosque of four timber storeys built by the trader Nakhuda Mishkal; non-Muslims should view it from outside." },
      { name: "Kuttichira tank and old houses", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Big Muslim merchant family homes stand around a large tank, and many are still shared by joint families." },
      { name: "Tali Shiva Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The Zamorins' temple, where scholars met every year for the Revathi Pattathanam debates." },
      { name: "Mananchira Square", hrs: 1, slot: "any", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A park around a tank dug for the Zamorin, ringed by some of the town's older buildings." },
      { name: "Pazhassi Raja Museum and Art Gallery", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: "Monday", note: "On East Hill, with old coins and murals, and paintings by Raja Ravi Varma in the gallery next door." },
      { name: "Kappad Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "heritage"], cost: 0, closed: null, note: "About 16 km north, where a small stone pillar marks Vasco da Gama's landing in 1498." },
      { name: "Beypore", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Boatbuilders here still build wooden uru, the old trading dhows, by hand, about 10 km south." }
    ],
    food: [
      { name: "Kozhikodan biryani", where: "Paragon, Kannur Road", note: "Short-grain kaima rice cooked with chicken or mutton; go before 1 pm or queue." },
      { name: "Malabar snacks", where: "Zain's Hotel, Convent Road", note: "Unnakkaya, chatti pathiri and stuffed mussels, best in the evening." },
      { name: "Kozhikodan halwa", where: "SM Street", note: "Made with flour, sugar and coconut oil in a dozen colours; taste before you buy." },
      { name: "Sulaimani", where: "Any tea shop", note: "Black tea with lemon and spices, drunk after a heavy biryani." }
    ],
    experiences: [
      { name: "Old town food walk", slot: "evening", hrs: 2.5, tags: ["food"], note: "Start at SM Street for halwa, walk to the beach for uppilittathu and end with biryani or Malabar snacks." }
    ],
    dayTrips: [
      { name: "Thusharagiri waterfalls", hrs: 6, tags: ["nature", "adventure"], note: "Three falls in the forest about 50 km east; the path to the upper fall is steep." },
      { name: "Kadalundi Bird Sanctuary", hrs: 4, tags: ["wildlife", "nature"], note: "Where the Kadalundi river meets the sea, about 20 km south, with migratory birds from November to April." }
    ],
    wiki: "Kozhikode Beach"
  },
  {
    id: "wayanad",
    name: "Wayanad",
    native: "വയനാട്",
    state: "kerala",
    lat: 11.6854, lng: 76.1320,
    idealDays: 3,
    bestTime: "October to May",
    blurb: "Wayanad is a high plateau of coffee, pepper and tea estates in the Western Ghats, bordering Karnataka and Tamil Nadu. The sights are spread out along forest roads, so give it three days and stay in a plantation homestay.",
    arrive: "Calicut International Airport is about 95 km from Kalpetta, and the nearest railway station is Kozhikode, about 75 km away down the Thamarassery ghat road.",
    getAround: "Hire a taxi or jeep for the day; buses link Kalpetta, Sulthan Bathery and Mananthavady, but the sights are far apart.",
    attractions: [
      { name: "Edakkal Caves", hrs: 2.5, slot: "morning", tags: ["heritage", "adventure"], cost: 50, closed: "Monday", note: "Stone Age carvings of people and animals cover the rock; the climb takes about 45 minutes and daily tickets run out." },
      { name: "Banasura Sagar Dam", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 30, closed: null, note: "India's largest earth dam, with small islands in the reservoir and speedboats for hire." },
      { name: "Soochipara Falls", hrs: 2, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "A tall fall in a forest gorge, reached by a steep path down from the tea estates." },
      { name: "Kuruva Island", hrs: 2.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Bamboo rafts cross the Kabini to a cluster of river islands; visitor numbers are capped, so arrive at opening." },
      { name: "Thirunelli Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old Vishnu temple in the Brahmagiri forest near Mananthavady, with the Papanasini stream nearby." },
      { name: "Pookode Lake", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 20, closed: null, note: "A small forest lake near Lakkidi, with pedal boats and a path around the water." },
      { name: "Jain temple, Sulthan Bathery", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A 13th-century granite temple that Tipu Sultan's army used as a store for ammunition, which gave the town its name." },
      { name: "Wayanad Heritage Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Hero stones, old tools and tribal objects at Ambalavayal, close to Edakkal." }
    ],
    food: [
      { name: "Bamboo rice payasam", where: "Tribal cooperative stalls and homestays", note: "Made from the seeds of flowering bamboo, cooked with jaggery and coconut milk." },
      { name: "Wayanad coffee and pepper", where: "Estate shops around Kalpetta", note: "Buy robusta beans and black pepper straight from the growers." },
      { name: "Kerala meals with fish fry", where: "Hotels in Kalpetta and Sulthan Bathery", note: "The two towns have the most choice for lunch." }
    ],
    experiences: [
      { name: "Chembra Peak trek", slot: "morning", hrs: 4, tags: ["adventure", "nature"], note: "The walk up to the heart-shaped lake has been closed for long spells, so check at the Meppadi forest office first." },
      { name: "Jeep safari in Muthanga or Tholpetty", slot: "morning", hrs: 2, tags: ["wildlife"], note: "Jeeps go at opening time and again in the late afternoon; elephants and gaur are common, tigers rare." },
      { name: "Plantation walk", slot: "afternoon", hrs: 2, tags: ["nature"], note: "Most homestays will walk you through their coffee, pepper and cardamom." }
    ],
    dayTrips: [
      { name: "Bandipur and Mudumalai", hrs: 7, tags: ["wildlife"], note: "The highway to Mysuru runs through both tiger reserves and is closed to traffic at night." }
    ],
    wiki: "Edakkal Caves"
  },
  {
    id: "kannur",
    name: "Kannur",
    native: "കണ്ണൂർ",
    state: "kerala",
    lat: 11.8745, lng: 75.3704,
    idealDays: 2,
    bestTime: "December to April for Theyyam",
    blurb: "Kannur is the heart of Theyyam country, where village shrines fill with painted, costumed dancers who are believed to become gods for the night. Between performances there are Portuguese and British forts, a beach you can drive on and some of Kerala's best Malabar food.",
    arrive: "Kannur International Airport at Mattannur is about 30 km east, and Kannur railway station is in town on the line between Mangaluru and Kozhikode.",
    getAround: "Autos cover the town; for Theyyam you need a car, as most shrines are in villages and the rituals run through the night.",
    attractions: [
      { name: "St Angelo Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built by the Portuguese in 1505 and later held by the Dutch and the British, with views over the fishing boats of Mappila Bay." },
      { name: "Arakkal Museum", hrs: 1, slot: "morning", tags: ["heritage"], cost: 10, closed: null, note: "In the palace of the Arakkal family, Kerala's only Muslim royal house." },
      { name: "Payyambalam Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The town beach, with a long promenade and Kanayi Kunhiraman's mother and child sculpture; go for sunset." },
      { name: "Muzhappilangad Drive-in Beach", hrs: 1.5, slot: "afternoon", tags: ["beach", "adventure"], cost: 0, closed: null, note: "About 4 km of firm sand you can drive along at the water's edge, some 15 km south." },
      { name: "Parassinikadavu Muthappan Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Muthappan Theyyam is performed here every day at dawn and dusk, and everyone is given tea and boiled gram." },
      { name: "Kerala Folklore Academy museum, Chirakkal", hrs: 1, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Theyyam costumes, masks and headdresses, worth seeing before a performance." },
      { name: "Thalassery Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The East India Company's fort from 1708 in Thalassery, about 22 km south, with the old market lanes around it." },
      { name: "Gundert Bungalow", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Near Thalassery, where Hermann Gundert worked on his Malayalam-English dictionary." }
    ],
    food: [
      { name: "Thalassery biryani", where: "Paris Hotel, Thalassery", note: "Made with small-grain kaima rice and fried onions; chicken is the classic." },
      { name: "Malabar evening snacks", where: "Bakeries in Kannur town", note: "Unnakkaya, pazham nirachathu and kozhi ada come out of the fryers around 4 pm." },
      { name: "Arikkadukka", where: "Stalls near Payyambalam", note: "Mussels stuffed with a spiced rice paste and fried, a Malabar coast favourite." }
    ],
    experiences: [
      { name: "Overnight Theyyam at a village kavu", slot: "evening", hrs: 4, tags: ["spiritual", "art", "heritage"], note: "The season runs roughly December to April; ask your homestay or check the district tourism Theyyam calendar for dates." },
      { name: "Handloom weaving co-operatives", slot: "morning", hrs: 1.5, tags: ["art", "markets"], note: "Kannur's co-operatives weave bedsheets and towels sold across India, and some let you watch the looms." }
    ],
    dayTrips: [
      { name: "Bekal Fort", hrs: 7, tags: ["heritage", "beach"], note: "A huge keyhole-shaped laterite fort on the sea, about 85 km north in Kasaragod district." },
      { name: "Ezhimala", hrs: 5, tags: ["nature", "beach"], note: "A hill rising from the coast about 50 km north, with quiet beaches below; the naval academy closes off parts of it." }
    ],
    wiki: "St. Angelo Fort"
  },
  {
    id: "chennai",
    name: "Chennai",
    native: "சென்னை",
    state: "tamil-nadu",
    lat: 13.0827, lng: 80.2707,
    idealDays: 3,
    bestTime: "November to February",
    blurb: "Chennai is a city of old neighbourhoods, from the temple tank and mess halls of Mylapore to Fort St George, where the British first set up in Madras. Mornings start with filter coffee, and evenings end on Marina Beach with half the city.",
    arrive: "Chennai International Airport is at Meenambakkam in the south-west, and trains arrive at Chennai Central and Chennai Egmore.",
    getAround: "The Metro links the airport, Central, Egmore and Guindy; use autos or app cabs for Mylapore, Besant Nagar and George Town.",
    attractions: [
      { name: "Kapaleeshwarar Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Parvati is worshipped here as a peahen, which gave Mylapore its name; walk the tank and the Mada streets after." },
      { name: "San Thome Basilica", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built over the tomb of St Thomas the Apostle, with the crypt open to visitors." },
      { name: "Fort St George and Fort Museum", hrs: 2, slot: "morning", tags: ["heritage"], cost: 25, closed: "Friday", note: "See St Mary's Church inside the fort, built in 1680 and the oldest Anglican church east of Suez." },
      { name: "Government Museum, Egmore", hrs: 2.5, slot: "morning", tags: ["art", "heritage"], cost: 15, closed: "Friday", note: "Head straight for the bronze gallery, one of the best collections of Chola bronzes anywhere." },
      { name: "Parthasarathy Temple, Triplicane", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "First built by the Pallavas in the 8th century, with mess halls in the lanes all around it." },
      { name: "George Town and Parry's Corner", hrs: 2, slot: "morning", tags: ["markets", "heritage"], cost: 0, closed: null, note: "The old trading quarter, with the Flower Bazaar, wholesale lanes and the red Madras High Court close by." },
      { name: "Theosophical Society, Adyar", hrs: 1.5, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: "Sunday", note: "Shady gardens by the Adyar estuary with a huge old banyan tree; visiting hours are short, so check before you go." },
      { name: "T Nagar", hrs: 2, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Silk sarees and gold shops; Ranganathan Street is the crush, and Pondy Bazaar is easier to walk." },
      { name: "Marina Beach", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Come at dusk for the sundal and fish fry stalls, but don't swim, as the undertow is dangerous." },
      { name: "Elliot's Beach, Besant Nagar", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Calmer than Marina, with the Karl Schmidt memorial on the sand and cafés on the road behind." }
    ],
    food: [
      { name: "Sambar idli and filter coffee", where: "Ratna Cafe, Triplicane", note: "Famous for idlis drowned in a bowl of sambar." },
      { name: "Mylapore tiffin", where: "Rayar's Mess, Mylapore", note: "A tiny morning place for idli, vada and pongal that shuts when the batter runs out." },
      { name: "Atho and mohinga", where: "Stalls near Parry's Corner and Beach station", note: "Burmese noodle dishes brought by Tamil families who came back from Burma in the 1960s." },
      { name: "Chicken 65 and biryani", where: "Buhari, Anna Salai", note: "The restaurant says it invented chicken 65 in 1965." }
    ],
    experiences: [
      { name: "December music season", slot: "any", hrs: 3, tags: ["art"], note: "From mid-December the sabhas, led by the Music Academy, hold Carnatic concerts and dance from morning to night, and many are free." },
      { name: "Mylapore heritage walk", slot: "morning", hrs: 2, tags: ["heritage", "food"], note: "Start at the Kapaleeshwarar tank, walk the Mada streets past flower and brass shops, and end with coffee." }
    ],
    dayTrips: [
      { name: "Mahabalipuram", hrs: 8, tags: ["heritage", "beach"], note: "The Pallava shore temple and rock reliefs, 55 km south along the East Coast Road." },
      { name: "Kanchipuram", hrs: 8, tags: ["spiritual", "heritage"], note: "The temple town and silk centre, about 75 km south-west." },
      { name: "Pulicat Lake", hrs: 6, tags: ["wildlife", "nature", "heritage"], note: "A lagoon 60 km north with flamingos in winter and an old Dutch cemetery in Pulicat village." }
    ],
    wiki: "Marina Beach"
  },
  {
    id: "kanchipuram",
    name: "Kanchipuram",
    native: "காஞ்சிபுரம்",
    state: "tamil-nadu",
    lat: 12.8342, lng: 79.7036,
    idealDays: 1,
    bestTime: "November to February",
    blurb: "Kanchipuram was the Pallava capital and has been a temple town for well over a thousand years, with gopurams rising over every part of the old town. It is also where the heavy silk sarees with temple borders are woven, on handlooms in homes along the back streets.",
    arrive: "Chennai International Airport is about 65 km east; Kanchipuram has a small station, but most people come by road or through Chengalpattu Junction.",
    getAround: "Hire an auto for half a day to cover the temples, and plan around the midday closing, roughly 12:30 to 4 pm.",
    attractions: [
      { name: "Ekambareswarar Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The earth temple among Shiva's five element shrines; the mango tree in the courtyard is said to be 3,500 years old." },
      { name: "Kailasanathar Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Built in sandstone by the Pallava king Rajasimha around 700 CE, with tiny shrines carved all round the walls." },
      { name: "Varadharaja Perumal Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Touch the gold and silver lizards on the ceiling for luck, and see the carvings in the hundred-pillar hall." },
      { name: "Vaikunta Perumal Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The cloister walls carry carved panels that tell the history of the Pallava kings." },
      { name: "Ulagalanda Perumal Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Its image of Vishnu as Trivikrama, one leg raised to measure the sky, fills the whole sanctum." },
      { name: "Gandhi Road silk shops", hrs: 1.5, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "Compare prices at the weavers' co-operative showrooms, which are often cheaper than the big private shops." },
      { name: "Kamakshi Amman Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The goddess sits in a yoga posture here; come for the evening puja." }
    ],
    food: [
      { name: "Kanchipuram idli", where: "Prasadam counter, Varadharaja Perumal Temple", note: "A tall idli steamed with pepper, cumin, ginger and ghee, first made for the temple." },
      { name: "Vegetarian meals", where: "Hotels near the bus stand", note: "Banana leaf meals with unlimited rice, kootu and rasam at lunch." }
    ],
    experiences: [
      { name: "Watch a silk saree being woven", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Ask at a co-op showroom to visit a weaver; the contrasting border is interlocked with the body by hand, a technique called korvai." }
    ],
    dayTrips: [
      { name: "Vedanthangal Bird Sanctuary", hrs: 4, tags: ["wildlife"], note: "One of India's oldest bird sanctuaries, about 50 km south, with herons, storks and pelicans nesting from November to March." },
      { name: "Uthiramerur", hrs: 4, tags: ["heritage"], note: "About 30 km south, where 10th-century inscriptions on a temple wall describe how the village elected its councils." },
      { name: "Mahabalipuram", hrs: 7, tags: ["heritage", "beach"], note: "The Pallava rock temples on the coast, about 65 km east." }
    ],
    wiki: "Kailasanathar Temple, Kanchipuram"
  },
  {
    id: "thanjavur",
    name: "Thanjavur",
    native: "தஞ்சாவூர்",
    state: "tamil-nadu",
    lat: 10.7870, lng: 79.1378,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Thanjavur was the capital of the great Chola kings, and Rajaraja Chola's Brihadeeswarar temple from 1010 CE still towers over the town. Later Nayak and Maratha rulers added a palace and a library, and the town is still known for its paintings, bronzes, veenas and dolls.",
    arrive: "Tiruchirappalli International Airport is about 60 km west, and Thanjavur Junction has trains from Chennai, Tiruchirappalli and Kumbakonam.",
    getAround: "The temple and the palace are 2 km apart in the old town; autos cover both, and buses run often to Kumbakonam and Trichy.",
    attractions: [
      { name: "Brihadeeswarar Temple", hrs: 2.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The Nandi in the front pavilion is carved from a single stone, and the granite tower is best seen in low sun." },
      { name: "Thanjavur Maratha Palace and Art Gallery", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 50, closed: null, note: "The gallery in the old durbar hall has a fine room of Chola bronzes, and a whale skeleton hangs in the palace grounds." },
      { name: "Saraswathi Mahal Library", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 10, closed: "Wednesday", note: "One of Asia's oldest libraries, with palm-leaf manuscripts and Serfoji II's books in a small museum room." },
      { name: "Schwartz Church", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in 1779 for the missionary Schwartz, Serfoji II's tutor, with a marble panel by John Flaxman showing his deathbed." },
      { name: "Sivaganga Park and tank", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "An old tank and garden beside the Big Temple, where families walk in the late afternoon." },
      { name: "Thanjavur painting and art plate shops", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Gold-leaf paintings and brass art plates; the government Poompuhar showroom has fixed prices." },
      { name: "Punnainallur Mariamman Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A busy goddess temple about 7 km east, where people pray for recovery from illness." }
    ],
    food: [
      { name: "Thanjavur meals", where: "Mess halls near the Old Bus Stand", note: "Rice with vatha kuzhambu, rasam and keerai, served on a banana leaf." },
      { name: "Ashoka halwa", where: "Sweet shops in Thiruvaiyaru", note: "A moong dal and ghee sweet from the music town 13 km north; buy it warm." },
      { name: "Degree coffee", where: "Small cafés around the Big Temple", note: "Thick decoction with fresh milk, poured between tumbler and dabarah to froth it." }
    ],
    experiences: [
      { name: "Sunset at the Big Temple", slot: "evening", hrs: 1.5, tags: ["heritage"], note: "The granite tower turns orange and the lawns fill with families before the evening puja." },
      { name: "Veena makers' workshops", slot: "afternoon", hrs: 1, tags: ["art"], note: "Thanjavur veenas are carved from single blocks of jackfruit wood, and a few workshops in town show visitors how." }
    ],
    dayTrips: [
      { name: "Thiruvaiyaru", hrs: 4, tags: ["spiritual", "art"], note: "The Kaveri-bank town where the composer Thyagaraja lived; his music festival is held here every January." },
      { name: "Gangaikonda Cholapuram", hrs: 6, tags: ["heritage"], note: "Rajendra Chola's temple, a slightly smaller twin of the Big Temple, about 70 km north." },
      { name: "Manora Fort", hrs: 5, tags: ["heritage", "beach"], note: "A tall hexagonal tower on the coast about 65 km south-east, built by Serfoji II to mark the British victory over Napoleon." }
    ],
    wiki: "Brihadisvara Temple, Thanjavur"
  },
  {
    id: "kumbakonam",
    name: "Kumbakonam",
    native: "கும்பகோணம்",
    state: "tamil-nadu",
    lat: 10.9617, lng: 79.3881,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kumbakonam sits between the Kaveri and Arasalar rivers and has well over a hundred temples, including the UNESCO-listed Chola temple at Darasuram on its edge. It is also the base for the Navagraha temple circuit and the home of the coffee sold across Tamil Nadu as Kumbakonam degree coffee.",
    arrive: "Tiruchirappalli International Airport is about 90 km west, and Kumbakonam railway station is on the line between Chennai and Thanjavur.",
    getAround: "The temples in town are close enough to walk between, and autos or buses reach Darasuram, Swamimalai and the Navagraha temples.",
    attractions: [
      { name: "Airavatesvara Temple, Darasuram", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Built by Rajaraja Chola II in the 12th century; the front hall is carved as a chariot with stone wheels and horses." },
      { name: "Adi Kumbeswarar Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The town's main Shiva temple, whose lingam is said to be shaped from the pot of nectar that gave Kumbakonam its name." },
      { name: "Sarangapani Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Vishnu temple whose inner shrine is built as a chariot drawn by horses and elephants." },
      { name: "Nageswaran Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "An early Chola temple with some of the finest stone figures of the period on its outer walls." },
      { name: "Ramaswamy Temple", hrs: 1, slot: "afternoon", tags: ["art", "spiritual"], cost: 0, closed: null, note: "The corridor walls are painted with the whole Ramayana in panels; go when it reopens in the late afternoon." },
      { name: "Mahamaham Tank", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Lakhs bathe here together once every 12 years, next in 2028, but on other days it is calm and ringed with small shrines." },
      { name: "Swamimalai", hrs: 2, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "One of Murugan's six abodes, 8 km west, in a village of bronze casters who still use the lost-wax method." },
      { name: "Uppiliappan Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A Vishnu temple about 6 km east, where the food offered to the god is cooked without salt." }
    ],
    food: [
      { name: "Kumbakonam degree coffee", where: "Cafés around the Mahamaham Tank and the bus stand", note: "Made with fresh milk and a thick decoction, served in a brass tumbler and dabarah." },
      { name: "Adai and avial", where: "Mess halls near the Sarangapani Temple", note: "A thick lentil dosa with mixed vegetables in coconut, a classic Thanjavur-delta tiffin." }
    ],
    experiences: [
      { name: "Bronze casting in Swamimalai", slot: "morning", hrs: 2, tags: ["art"], note: "Ask at a workshop to watch a wax model being coated in clay; one finished idol takes weeks." },
      { name: "Silk weaving at Thirubuvanam", slot: "afternoon", hrs: 1.5, tags: ["art", "markets"], note: "A weavers' town 8 km east, with a silk co-operative and the big Chola temple of Kampaheswarar." }
    ],
    dayTrips: [
      { name: "Navagraha temple circuit", hrs: 10, tags: ["spiritual"], note: "Nine temples to the planets lie within about 60 km of town, and a driver can do all nine in one long day." },
      { name: "Gangaikonda Cholapuram", hrs: 4, tags: ["heritage"], note: "Rajendra Chola's temple, about 35 km north; look for the carving of Shiva crowning the saint Chandesa." },
      { name: "Chidambaram", hrs: 6, tags: ["spiritual", "heritage"], note: "The Nataraja temple, about 75 km east, with a gold roof over the hall of the dancing Shiva; stay for the evening puja." },
      { name: "Tharangambadi", hrs: 6, tags: ["heritage", "beach"], note: "The Danish fort of Dansborg on the beach, about 60 km east." }
    ],
    wiki: "Airavatesvara Temple"
  },
  {
    id: "tiruchirappalli",
    name: "Tiruchirappalli (Trichy)",
    native: "திருச்சிராப்பள்ளி",
    state: "tamil-nadu",
    lat: 10.7905, lng: 78.7047,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Trichy grew up around a huge rock that rises 83 m above the Kaveri, with a Ganesha temple at the top. Across the river is Srirangam, an island temple town so large that people live and shop inside its walls.",
    arrive: "Tiruchirappalli International Airport is about 5 km south of town, and Tiruchirappalli Junction has trains from Chennai, Madurai and Bengaluru.",
    getAround: "Town buses and autos run between the Rockfort, the Central Bus Stand and Srirangam, about 8 km apart.",
    attractions: [
      { name: "Sri Ranganathaswamy Temple, Srirangam", hrs: 3, slot: "morning", tags: ["spiritual", "heritage", "art"], cost: 0, closed: null, note: "Seven concentric walls and 21 gopurams; don't miss the rearing horse pillars of the Sesharaya mandapam." },
      { name: "Jambukeswarar Temple, Thiruvanaikaval", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The water temple among Shiva's five element shrines, where a spring keeps the sanctum floor damp." },
      { name: "Kallanai (Grand Anicut)", hrs: 1.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A dam across the Kaveri about 15 km east, first built by the Chola king Karikalan around the 2nd century." },
      { name: "Our Lady of Lourdes Church", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A neo-Gothic church near the Teppakulam, modelled on the basilica at Lourdes." },
      { name: "NSB Road and the Teppakulam", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The shopping street at the foot of the Rockfort, with silk, bangle and sweet shops around the temple tank." },
      { name: "Samayapuram Mariamman Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "One of Tamil Nadu's busiest goddess temples, 15 km north; weekends are packed." },
      { name: "Mukkombu", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Where the river splits into the Kaveri and the Kollidam, 18 km west, a picnic spot at sunset." },
      { name: "Rockfort Ucchi Pillayar Temple", hrs: 1.5, slot: "evening", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Climb about 400 rock-cut steps at sunset for views over the Kaveri and Srirangam; shoes come off at the bottom." }
    ],
    food: [
      { name: "Srirangam temple prasadam", where: "Counters inside the temple", note: "Puliyodharai and sweet akkaravadisal, made in the temple kitchens." },
      { name: "Manapparai murukku", where: "Sweet shops near the Central Bus Stand", note: "Crunchy rice-flour spirals from a town 40 km south, sold in sealed packs." },
      { name: "Vegetarian meals", where: "Restaurants on Williams Road near the bus stand", note: "Full meals on a banana leaf with sambar, rasam and two kootus." }
    ],
    experiences: [
      { name: "Walk the car streets of Srirangam", slot: "afternoon", hrs: 1.5, tags: ["heritage"], note: "Families still live in old agraharam houses inside the temple walls along Chithirai and Uthira streets." },
      { name: "Vaikunta Ekadasi at Srirangam", slot: "morning", hrs: 4, tags: ["spiritual"], note: "In December or January the temple opens its northern Paramapada Vasal before dawn, and the town fills with pilgrims." }
    ],
    dayTrips: [
      { name: "Thanjavur", hrs: 6, tags: ["heritage", "spiritual"], note: "The Big Temple and the Maratha palace, about 60 km east." },
      { name: "Kolli Hills", hrs: 10, tags: ["nature", "adventure"], note: "Seventy hairpin bends lead up to a quiet plateau and the Agaya Gangai waterfall, about 100 km north." }
    ],
    wiki: "Ranganathaswamy Temple, Srirangam"
  },
  {
    id: "karaikudi",
    name: "Chettinad (Karaikudi)",
    native: "காரைக்குடி",
    state: "tamil-nadu",
    lat: 10.0731, lng: 78.7732,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Karaikudi is the main town of Chettinad, where Chettiar merchant families built huge mansions with Burma teak and Italian marble about a century ago. You can walk through a few of them, shop for their antiques and eat Chettinad food where it began.",
    arrive: "Madurai Airport and Tiruchirappalli International Airport are each about 90 km away, and Karaikudi Junction has trains from Chennai and Trichy.",
    getAround: "Hire a car for the day; the mansion villages such as Kanadukathan and Athangudi are 10 to 15 km apart on quiet roads.",
    attractions: [
      { name: "Kanadukathan mansion walk", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Streets of grand houses, many locked up; heritage hotels in the village let guests see inside theirs." },
      { name: "Chettinad Palace, Kanadukathan", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The family home of Raja Sir Annamalai Chettiar, founder of Annamalai University; it is private, so you often see only the front." },
      { name: "Athangudi Periya Veedu", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A mansion open to visitors for a small fee, with painted ceilings, Belgian mirrors and the local handmade tiles." },
      { name: "Athangudi tile workshops", hrs: 1, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Watch tiles being poured by hand on glass with natural colours and left to cure in water and shade." },
      { name: "Karaikudi antique shops", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Shops around Muneeswaran Kovil Street sell brass, enamel tins, pillars and doors from old mansions; bargain hard." },
      { name: "Pillaiyarpatti Karpaga Vinayagar Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A rock-cut Ganesha temple about 12 km away, with the main image carved straight from the cliff." },
      { name: "Kundrakudi Murugan Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A small hill temple about 10 km west, with steps up to the shrine and views over the paddy fields." },
      { name: "Kandangi saree weavers", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Chettinad cotton sarees with bold checks and stripes are still woven on looms in and around Karaikudi." }
    ],
    food: [
      { name: "Chettinad chicken", where: "Mess halls in Karaikudi town", note: "Hot with fresh-ground pepper, fennel and kalpasi, the dried stone flower." },
      { name: "Kavuni arisi", where: "Sweet shops and heritage hotel kitchens", note: "A sweet made from black rice, coconut and sugar, served at Chettiar weddings." },
      { name: "Kuzhi paniyaram", where: "Evening tiffin stalls", note: "Small round dumplings of fermented batter, cooked in a pitted pan, sweet or savoury." }
    ],
    experiences: [
      { name: "Chettinad cooking class", slot: "morning", hrs: 3, tags: ["food"], note: "Heritage hotels such as The Bangala run demonstrations of the region's dishes; book ahead." }
    ],
    dayTrips: [
      { name: "Thirumayam Fort", hrs: 4, tags: ["heritage"], note: "A round hill fort about 30 km north, built by the Sethupathi of Ramnad in 1687, with rock-cut temples below." },
      { name: "Vettangudi Bird Sanctuary", hrs: 4, tags: ["wildlife"], note: "Village tanks about 25 km south where openbill storks and herons nest from October to March." }
    ],
    wiki: "Chettinad"
  },
  {
    id: "rameswaram",
    name: "Rameswaram",
    native: "இராமேசுவரம்",
    state: "tamil-nadu",
    lat: 9.2876, lng: 79.3129,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Rameswaram is a temple town on Pamban Island, reached by bridge, where pilgrims bathe in the 22 wells of the Ramanathaswamy temple. A road runs on to Dhanushkodi, a town wrecked by the 1964 cyclone, and ends where the sea opens towards Sri Lanka.",
    arrive: "Madurai Airport is about 175 km west, and trains from Chennai and Madurai cross the Pamban sea bridge to Rameswaram station.",
    getAround: "Walk around the temple and the town; shared jeeps and autos go out to Dhanushkodi, where the road ends at Arichal Munai.",
    attractions: [
      { name: "Ramanathaswamy Temple", hrs: 2.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Pilgrims bathe at the 22 theertham wells inside before darshan, and the pillared corridors are the longest of any temple in India." },
      { name: "Agni Theertham", hrs: 0.5, slot: "morning", tags: ["spiritual", "beach"], cost: 0, closed: null, note: "The calm sea in front of the temple, where pilgrims take their first dip." },
      { name: "Dhanushkodi and Arichal Munai", hrs: 3, slot: "morning", tags: ["heritage", "beach"], cost: 0, closed: null, note: "Ruins of the church, station and post office still stand in the sand; go early, as there is no shade." },
      { name: "Pamban Bridge", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Stop on the road bridge to see the old 1914 rail bridge next to the new vertical-lift bridge opened in 2025." },
      { name: "Dr APJ Abdul Kalam National Memorial", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Built at Pei Karumbu, where the former president is buried, with his rocket models, books and photographs." },
      { name: "House of Kalam", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Kalam's family home on Mosque Street, now a small museum run by his relatives." },
      { name: "Kothandaramaswamy Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "On the Dhanushkodi road, one of the few buildings that came through the 1964 cyclone." },
      { name: "Panchamukhi Hanuman Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Keeps floating stones said to come from the bridge Rama built to Lanka." },
      { name: "Gandhamadhana Parvatham", hrs: 0.5, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "The highest point on the island, 3 km north, with Rama's footprints in a small shrine; go for sunset." }
    ],
    food: [
      { name: "Vegetarian meals", where: "Hotels on the car streets around the temple", note: "Simple rice meals for pilgrims, served fast at lunch." },
      { name: "Fried fish", where: "Stalls at Dhanushkodi and Pamban", note: "The morning's catch fried in red masala, right by the boats." },
      { name: "Karupatti sweets", where: "Shops near the temple", note: "Palm jaggery and palm-sugar sweets made from the coast's palmyra trees." }
    ],
    experiences: [
      { name: "Sunrise at Agni Theertham", slot: "morning", hrs: 1, tags: ["spiritual", "beach"], note: "The beach faces east, and pilgrims are in the water before the sun comes up." }
    ],
    dayTrips: [
      { name: "Ramanathapuram and Uthirakosamangai", hrs: 5, tags: ["heritage", "spiritual"], note: "The Sethupathi kings' Ramalinga Vilasam palace with painted walls, and an old Shiva temple with an emerald Nataraja, about 60 km west." }
    ],
    wiki: "Pamban Bridge"
  },
  {
    id: "kanyakumari",
    name: "Kanyakumari",
    native: "கன்னியாகுமரி",
    state: "tamil-nadu",
    lat: 8.0883, lng: 77.5385,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kanyakumari is the southern tip of mainland India, where the Arabian Sea, the Bay of Bengal and the Indian Ocean meet. People come for sunrise over the water, the ferry to Vivekananda's rock and the goddess temple on the shore.",
    arrive: "Thiruvananthapuram International Airport is about 90 km north-west, and Kanyakumari railway station has direct trains from across India.",
    getAround: "The main sights are a short walk from the shore, and buses and autos run to Suchindram and Vattakottai.",
    attractions: [
      { name: "Vivekananda Rock Memorial", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 100, closed: null, note: "The ferry starts around 8 am; get in line early, as the queue grows fast after 10." },
      { name: "Thiruvalluvar Statue", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A 133-foot statue of the Tamil poet on the next rock, now joined to the memorial by a glass bridge." },
      { name: "Kumari Amman Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The goddess's diamond nose ring was once said to shine out to sea; men take off their shirts to enter." },
      { name: "Gandhi Memorial Mandapam", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Gandhi's ashes were kept here for public viewing, and on 2 October sunlight falls through a hole in the roof onto the spot." },
      { name: "Our Lady of Ransom Church", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A tall white Gothic church in the fishing quarter, its spire visible from the ferry." },
      { name: "Vattakottai Fort", hrs: 1, slot: "afternoon", tags: ["heritage", "beach"], cost: 0, closed: null, note: "A small sea fort of the Travancore kings, 6 km north, with the coast on one side and the Western Ghats on the other." },
      { name: "Suchindram Thanumalayan Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "About 13 km north, with musical stone pillars and a huge Hanuman image." },
      { name: "Sunset Point", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "A west-facing stretch of shore a short ride from the temple, where the sun sets into the Arabian Sea." }
    ],
    food: [
      { name: "Banana chips", where: "Shops along Sannathi Street", note: "Fried in coconut oil while you watch, plain, salted or with pepper." },
      { name: "Nanjil Nadu fish curry", where: "Small hotels in Kanyakumari and Nagercoil", note: "A coconut curry with raw mango, from the old region between Kerala and Tamil Nadu." }
    ],
    experiences: [
      { name: "Sunrise from the shore", slot: "morning", hrs: 1, tags: ["beach", "spiritual"], note: "Crowds gather on the ghats in front of the temple about half an hour before dawn." }
    ],
    dayTrips: [
      { name: "Padmanabhapuram Palace", hrs: 5, tags: ["heritage"], note: "The wooden palace of the Travancore kings, about 35 km north-west; it is closed on Mondays." },
      { name: "Mathur Aqueduct", hrs: 5, tags: ["heritage", "nature"], note: "A tall trough bridge that carries a canal over the Pahrali river, about 60 km north." },
      { name: "Thirparappu Falls", hrs: 5, tags: ["nature"], note: "A wide waterfall on the Kodayar river about 55 km north, with a Shiva temple beside it." }
    ],
    wiki: "Vivekananda Rock Memorial"
  },
  {
    id: "ooty",
    name: "Ooty",
    native: "உதகமண்டலம்",
    state: "tamil-nadu",
    lat: 11.4102, lng: 76.6950,
    idealDays: 3,
    bestTime: "March to June, and September to November",
    blurb: "Ooty was the summer capital of the Madras Presidency, set at about 2,240 m in the Nilgiri Hills among tea estates and eucalyptus. The town itself is crowded in season, so use it as a base for the toy train, the lakes and the quieter hills around Coonoor and Avalanche.",
    arrive: "Coimbatore International Airport is about 90 km south, and the nearest big station is Mettupalayam, where the Nilgiri Mountain Railway starts.",
    getAround: "Walk or take autos around town, and hire a taxi for Doddabetta, Pykara and Avalanche, since the buses are slow.",
    attractions: [
      { name: "Government Botanical Garden", hrs: 2, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "Laid out in 1848, with a fossil tree trunk said to be 20 million years old; the flower show is held every May." },
      { name: "Government Rose Garden", hrs: 1, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "Terraces of thousands of rose varieties, at their best from April to June." },
      { name: "Doddabetta Peak", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 10, closed: null, note: "The highest point in the Nilgiris at 2,637 m; go early, before cloud covers the view." },
      { name: "Tea factory and museum", hrs: 1, slot: "afternoon", tags: ["nature", "food"], cost: 10, closed: null, note: "On the Doddabetta road; watch the leaf being withered, rolled and dried, then taste the teas." },
      { name: "Ooty Lake", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 10, closed: null, note: "Row or pedal across the lake, or walk the bank away from the crowded boat house." },
      { name: "St Stephen's Church", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "Built in 1829 with timber said to come from Tipu Sultan's palace at Srirangapatna." },
      { name: "Toda mund near the Botanical Garden", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The Todas, one of the oldest communities in the Nilgiris, live in barrel-roofed huts; ask before taking photos." },
      { name: "Pykara Lake and Falls", hrs: 2.5, slot: "afternoon", tags: ["nature"], cost: 20, closed: null, note: "About 20 km west on the Mysuru road, with boating on the lake and a short walk to the falls." }
    ],
    food: [
      { name: "Homemade chocolates", where: "King Star Confectionery, Commercial Road", note: "A long-running family chocolate shop; the fruit and nut bars go fast." },
      { name: "Ooty varkey", where: "Bakeries near Charing Cross", note: "A flaky, crisp, slightly sweet biscuit; buy a fresh packet for the train." },
      { name: "Nilgiri tea", where: "Tea factory shops and TANTEA outlets", note: "Buy loose leaf rather than boxed souvenir packs." }
    ],
    experiences: [
      { name: "Nilgiri Mountain Railway", slot: "morning", hrs: 4, tags: ["heritage", "nature"], note: "The UNESCO-listed rack railway climbs from Mettupalayam through tunnels and tea; the Ooty to Coonoor stretch is a shorter ride, and seats sell out weeks ahead." },
      { name: "Avalanche Lake eco-tour", slot: "morning", hrs: 3, tags: ["nature"], note: "Forest department vans run through shola forest to the lake, about 28 km away; seats are limited, so go early." }
    ],
    dayTrips: [
      { name: "Coonoor", hrs: 6, tags: ["nature"], note: "A quieter hill town 19 km down the line, with Sim's Park and the Dolphin's Nose and Lamb's Rock viewpoints." },
      { name: "Mudumalai Tiger Reserve", hrs: 7, tags: ["wildlife"], note: "Down the 36 hairpin bends of the Kalhatti ghat; forest department safaris leave from Theppakadu." }
    ],
    wiki: "Nilgiri Mountain Railway"
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    native: "கொடைக்கானல்",
    state: "tamil-nadu",
    lat: 10.2381, lng: 77.4892,
    idealDays: 2,
    bestTime: "April to June, and September to October",
    blurb: "Kodaikanal was set up in 1845 by American missionaries escaping the heat of the plains, and it still feels less built-up than Ooty. Life turns around a star-shaped lake, with pine forest, cliff walks and shola-covered hills a short drive away.",
    arrive: "Madurai Airport is about 120 km away, and the nearest station is Kodai Road, about 80 km down the ghat road.",
    getAround: "Walk or cycle around the lake; for Pillar Rocks, Guna Caves and Vattakanal, take a taxi on the standard sightseeing round.",
    attractions: [
      { name: "Kodai Lake", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Walk or cycle the 5 km path around the lake early, before the boats and horse rides start." },
      { name: "Coaker's Walk", hrs: 1, slot: "morning", tags: ["nature"], cost: 20, closed: null, note: "A paved path along a cliff edge, looking down to the plains on a clear morning." },
      { name: "Bryant Park", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 30, closed: null, note: "Gardens on the east side of the lake, at their best in May during the flower show." },
      { name: "Pillar Rocks", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Three tall granite columns, often half hidden in mist." },
      { name: "Guna Caves", hrs: 1, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Deep caves, now fenced off, made famous by the film Guna and more recently by Manjummel Boys." },
      { name: "Pine Forest", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Rows of tall pines planted in the early 1900s, a short stop on the way to Guna Caves." },
      { name: "Kurinji Andavar Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Murugan temple named after the kurinji flower, which blooms on these hills once every 12 years." },
      { name: "Vattakanal and Dolphin's Nose", hrs: 3, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Walk down from Vattakanal hamlet to a flat rock that juts out over a deep valley." },
      { name: "Bear Shola Falls", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A short forest walk from town to a fall that is only worth it after the rains." }
    ],
    food: [
      { name: "Homemade chocolate", where: "Shops on Anna Salai, the bazaar road", note: "Sold by weight; try the dark chocolate with fruit and nuts." },
      { name: "Momos and thukpa", where: "Tibetan-run eateries near the bazaar", note: "Hot soup and dumplings for a cold evening." },
      { name: "Hill fruit", where: "Fruit sellers on the lake road", note: "Kodai's farms grow plums, pears and avocados; buy them in season." }
    ],
    experiences: [
      { name: "Boating on Kodai Lake", slot: "afternoon", hrs: 1, tags: ["nature"], note: "Rowing and pedal boats from the boat club, before the mist rolls in." },
      { name: "Cycling around the lake", slot: "morning", hrs: 1.5, tags: ["nature"], note: "Hire a bicycle by the hour near the boat club." }
    ],
    dayTrips: [
      { name: "Berijam Lake", hrs: 5, tags: ["nature", "wildlife"], note: "A forest lake about 20 km away; vehicles need a forest department pass, so ask at the District Forest Office a day ahead." },
      { name: "Poombarai and Mannavanur", hrs: 6, tags: ["nature", "heritage"], note: "Terraced hill villages and open grassland about 35 km west, with an old Murugan temple at Poombarai." }
    ],
    wiki: "Kodaikanal Lake"
  },
  {
    id: "coimbatore",
    name: "Coimbatore",
    native: "கோயம்புத்தூர்",
    state: "tamil-nadu",
    lat: 11.0168, lng: 76.9558,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Coimbatore is a textile and engineering city with a mild climate, and the gateway to the Nilgiris and Kerala. Most visitors come for the Adiyogi statue at the Isha Yoga Centre, but the old temples, the Kongu food and the falls in the western hills deserve a day too.",
    arrive: "Coimbatore International Airport is at Peelamedu, about 12 km from the centre, and Coimbatore Junction has trains from Chennai, Bengaluru and Kerala.",
    getAround: "Autos and app cabs cover the city; for Isha and the falls, hire a car, as both are 30 to 40 km out.",
    attractions: [
      { name: "Adiyogi and the Isha Yoga Centre", hrs: 3, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The 34 m steel bust of Shiva stands at the foot of the Velliangiri hills; ask about the evening light show before you go." },
      { name: "Dhyanalinga", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A meditation dome inside the Isha campus, where silence is kept." },
      { name: "Marudamalai Murugan Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A hill temple 15 km west; climb the steps through the forest or take the bus up the ghat road." },
      { name: "Perur Pateeswarar Temple", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "About 7 km west, where the Kanaka Sabha hall has some of the finest Nayak-period pillar carvings in Tamil Nadu." },
      { name: "Kovai Kutralam Falls", hrs: 3, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "In the Siruvani forest about 35 km west; it often closes after heavy rain, so check before you set out." },
      { name: "Gedee Car Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Vintage cars and the inventions of G D Naidu, Coimbatore's self-taught industrial pioneer." },
      { name: "Gass Forest Museum", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A century-old museum of timber, animals and forest specimens on the Forest College campus." },
      { name: "Town Hall and Big Bazaar Street", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old shopping area, where Coimbatore cotton sarees and dhotis are cheap." }
    ],
    food: [
      { name: "Sambar and ghee roast", where: "Sree Annapoorna, RS Puram", note: "Known for its sambar; the ghee roast and filter coffee are the usual order." },
      { name: "Pallipalayam chicken", where: "Haribhavanam", note: "Coimbatore's own non-vegetarian chain; the chicken is fried with coconut slivers and dried red chillies." },
      { name: "Kaalan", where: "Evening street carts across the city", note: "Chopped mushrooms fried, simmered in a spicy gravy and topped with raw onion." },
      { name: "Arisi paruppu sadam", where: "Mess halls in Gandhipuram", note: "Rice and toor dal cooked together, the Kongu comfort meal, with ghee and appalam." }
    ],
    experiences: [
      { name: "Street food evening in Gandhipuram", slot: "evening", hrs: 2, tags: ["food", "markets"], note: "Carts sell kaalan, bajji and sundal after dark around Cross Cut Road." }
    ],
    dayTrips: [
      { name: "Velliangiri hill trek", hrs: 10, tags: ["spiritual", "adventure"], note: "Pilgrims climb seven hills to the hilltop shrine, mostly between February and May; it is long and steep." },
      { name: "Valparai", hrs: 10, tags: ["nature", "wildlife"], note: "A tea town about 100 km south, up 40 hairpin bends from Aliyar, where lion-tailed macaques sit by the road." },
      { name: "Topslip and Anamalai Tiger Reserve", hrs: 8, tags: ["wildlife"], note: "An elephant camp and forest safaris about 75 km south, through Pollachi." }
    ],
    wiki: "Adiyogi Shiva statue"
  },
  {
    id: "tiruvannamalai",
    name: "Tiruvannamalai",
    native: "திருவண்ணாமலை",
    state: "tamil-nadu",
    lat: 12.2253, lng: 79.0747,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Tiruvannamalai sits at the foot of Arunachala, a hill worshipped as Shiva himself, with one of India's largest temple complexes below it. Seekers from around the world come for the ashram of Ramana Maharshi, and on full-moon nights lakhs walk barefoot around the hill.",
    arrive: "Chennai International Airport is about 190 km north-east, Puducherry about 105 km east, and Tiruvannamalai station has trains from Villupuram and Katpadi.",
    getAround: "Walk between the temple and the ashrams on the Chengam road; autos do the 14 km girivalam route if you don't want to walk it.",
    attractions: [
      { name: "Arunachaleswarar Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The fire temple among Shiva's five element shrines, with four huge gopurams; the east tower is one of the tallest in India." },
      { name: "Sri Ramana Ashram", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Sit in the old hall where Ramana Maharshi lived and taught; it is open to everyone." },
      { name: "Skandashram and Virupaksha Cave", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A 20-minute climb from the ashram to the cave and the house where Ramana lived before moving down." },
      { name: "Girivalam path", hrs: 4, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Walk the 14 km round the hill past eight lingam shrines, barefoot like the locals; start at dawn to beat the heat." },
      { name: "Seshadri Swamigal Ashram", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The samadhi of Seshadri Swamigal, a saint of the town, beside Ramana Ashram." },
      { name: "Yogi Ramsuratkumar Ashram", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A large meditation hall on the Chengam road, built for the saint called Visiri Saami for the fan he carried." },
      { name: "Sathanur Dam", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "About 35 km west, with a crocodile farm and gardens below the dam." }
    ],
    food: [
      { name: "Tiffin and filter coffee", where: "Mess halls near the temple's east gate", note: "Pongal, vada and dosa from early morning, for pilgrims coming off the girivalam." },
      { name: "Café food", where: "Cafés in Ramana Nagar off the Chengam road", note: "Juices, salads and thalis made for ashram visitors." }
    ],
    experiences: [
      { name: "Karthigai Deepam", slot: "evening", hrs: 3, tags: ["spiritual", "heritage"], note: "In November or December a huge fire is lit on top of Arunachala at dusk and burns for days; book rooms months ahead." },
      { name: "Full-moon girivalam", slot: "evening", hrs: 4, tags: ["spiritual"], note: "On full-moon nights lakhs walk the route by lamplight; it is a big crowd, but a gentle one." }
    ],
    dayTrips: [
      { name: "Gingee Fort", hrs: 5, tags: ["heritage", "adventure"], note: "Three fortified hills about 40 km east; climb Rajagiri for the citadel." },
      { name: "Javadhu Hills", hrs: 7, tags: ["nature"], note: "Quiet forested hills about 70 km north-west, with the Beema falls at their best after the monsoon." }
    ],
    wiki: "Annamalaiyar Temple"
  },
  {
    id: "auroville",
    name: "Auroville",
    native: "ஆரோவில்",
    state: "puducherry",
    lat: 12.0069, lng: 79.8107,
    idealDays: 1,
    bestTime: "November to March",
    blurb: "Auroville is an experimental township founded in 1968 by the Mother of the Sri Aurobindo Ashram, where people from around 60 countries live in small communities set in planted forest. The golden Matrimandir draws most visitors, but the forests, workshops and bakeries are worth a slower look.",
    arrive: "Chennai International Airport is about 150 km north, and Puducherry railway station is about 12 km south.",
    getAround: "Rent a bicycle or scooter in Puducherry or Kuilapalayam, as the communities are spread over red-earth tracks and autos are rare inside.",
    attractions: [
      { name: "Matrimandir viewing point", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Collect a free pass at the Visitors Centre for the viewing point; going inside the inner chamber needs a booking well ahead." },
      { name: "Auroville Visitors Centre", hrs: 1, slot: "morning", tags: ["art", "markets"], cost: 0, closed: null, note: "Watch the short film, see the model of the township's plan and shop at the Auroville boutique." },
      { name: "Auroville Botanical Gardens", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Gardens and young forest grown on land that was bare red earth a few decades ago." },
      { name: "Pitchandikulam Forest", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A replanted tropical dry evergreen forest with a medicinal plant garden; ask about guided walks." },
      { name: "Svaram", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A workshop making musical instruments, from wind chimes to stone xylophones, that you are free to play." },
      { name: "Bharat Nivas", hrs: 0.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "The Pavilion of India, with an auditorium that hosts concerts and talks." },
      { name: "Auroville Beach", hrs: 1.5, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "Locals call it Repos; the sea can be rough, so swim with care." }
    ],
    food: [
      { name: "Croissants and sourdough", where: "Auroville Bakery, Kuilapalayam", note: "Busy from opening, and the almond croissants go first." },
      { name: "Wood-fired pizza", where: "Tanto, Auroville", note: "Popular with Aurovilians, especially in the evening." },
      { name: "Café lunch", where: "Visitors Centre cafeteria", note: "Simple salads and meals made with produce from Auroville farms." }
    ],
    experiences: [
      { name: "Sadhana Forest open evening", slot: "afternoon", hrs: 3, tags: ["nature"], note: "On Fridays the reforestation community has given visitors a tour, a vegan dinner and a film; confirm the day before." },
      { name: "Cycling between communities", slot: "morning", hrs: 2, tags: ["nature"], note: "Shady forest tracks link the settlements, and the early morning is cool and quiet." }
    ],
    dayTrips: [
      { name: "Puducherry White Town", hrs: 4, tags: ["heritage", "beach"], note: "French Quarter villas and the sea promenade, about 12 km south." },
      { name: "Gingee Fort", hrs: 6, tags: ["heritage", "adventure"], note: "A fort spread over three hills, about 60 km west." }
    ],
    wiki: "Matrimandir"
  },
  {
    id: "karaikal",
    name: "Karaikal",
    native: "காரைக்கால்",
    state: "puducherry",
    lat: 10.9254, lng: 79.8380,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Karaikal is a small seaside enclave of Puducherry, about 130 km south of Pondicherry town, ruled by the French until 1954. Most visitors come for the Saturn temple at Thirunallar, and it makes a good base for Nagore, Velankanni and the Danish town of Tharangambadi.",
    arrive: "Tiruchirappalli International Airport is about 150 km west, and Karaikal railway station is at the end of a branch line through Nagapattinam.",
    getAround: "Autos cover the town, and buses and taxis run often to Thirunallar, Nagore and Tharangambadi.",
    attractions: [
      { name: "Thirunallar Saneeswaran Temple", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Devotees bathe in the Nala Theertham tank before praying to Saturn, and Saturdays are packed." },
      { name: "Karaikal Ammaiyar Temple", hrs: 0.5, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built for the woman saint among the 63 Nayanmars; at the Mangani festival in June or July, mangoes are thrown to the crowd." },
      { name: "Karaikal Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The town beach where the Arasalar river meets the sea, busy with families at dusk." },
      { name: "Nagore Dargah", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The shrine of the Sufi saint Shahul Hameed, about 12 km south, with five minarets and pilgrims of every faith." },
      { name: "Dansborg Fort, Tharangambadi", hrs: 1, slot: "morning", tags: ["heritage", "beach"], cost: 0, closed: null, note: "A Danish fort from 1620 on the beach, about 15 km north, with a small museum inside." },
      { name: "Masilamaninathar Temple, Tharangambadi", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A 14th-century temple on the shore, half taken by the sea and partly rebuilt." },
      { name: "New Jerusalem Church, Tharangambadi", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in 1718 by Bartholomaeus Ziegenbalg, the missionary who printed the Gospels in Tamil here." }
    ],
    food: [
      { name: "Seafood meals", where: "Hotels near the market and the port", note: "Fish curry and fried prawns from the morning catch." },
      { name: "Biryani and dalcha", where: "Eateries around Nagore Dargah", note: "Coastal Muslim cooking, with a lentil and meat dalcha on the side." }
    ],
    experiences: [
      { name: "Morning walk in Tharangambadi", slot: "morning", hrs: 1.5, tags: ["beach", "heritage"], note: "The fort, the sea-worn temple and the old Danish houses on King Street are all on one short stretch of shore." }
    ],
    dayTrips: [
      { name: "Velankanni", hrs: 4, tags: ["spiritual", "beach"], note: "The Basilica of Our Lady of Good Health, about 35 km south, visited by pilgrims of every faith." },
      { name: "Poompuhar", hrs: 4, tags: ["heritage", "beach"], note: "The old Chola port at the mouth of the Kaveri, about 40 km north, with a gallery on the Silappathikaram epic." }
    ],
    wiki: "Karaikal"
  },
  {
    id: "visakhapatnam",
    name: "Visakhapatnam",
    native: "విశాఖపట్నం",
    state: "andhra-pradesh",
    lat: 17.6868, lng: 83.2185,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Visakhapatnam, or Vizag, is a port and navy city where the Eastern Ghats run down to a long, curving coast. It has beaches, a submarine you can walk through and 2,000-year-old Buddhist monasteries on the headlands, and it is the starting point for Araku.",
    arrive: "Visakhapatnam International Airport is about 12 km west of the beach, and Visakhapatnam Junction has trains from Chennai, Kolkata, Hyderabad and Bhubaneswar.",
    getAround: "Autos and app cabs work well, and the Beach Road runs north from RK Beach to Rushikonda and Bheemili, best done by cab or scooter.",
    attractions: [
      { name: "INS Kursura Submarine Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 40, closed: "Monday", note: "A Soviet-built navy submarine hauled onto RK Beach; walk through the torpedo room and the crew's bunks." },
      { name: "Kailasagiri", hrs: 2, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A hilltop park above the beach with a ropeway, a big Shiva-Parvati statue and views over the bay; go for sunset." },
      { name: "Rushikonda Beach", hrs: 2, slot: "morning", tags: ["beach", "adventure"], cost: 0, closed: null, note: "Cleaner and calmer than RK Beach, about 10 km north, with surf schools and jet skis." },
      { name: "Simhachalam Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An 11th-century hill temple to Varaha Narasimha, whose image stays covered in sandalwood paste except on Chandanotsavam day." },
      { name: "Thotlakonda Buddhist Complex", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A hilltop monastery about 2,000 years old on the Bheemili road, with the sea right below." },
      { name: "Yarada Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A quiet cove behind the Dolphin's Nose headland, reached through the port area." },
      { name: "RK Beach", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "The main city beach, with snack carts on the promenade at dusk; swimming isn't safe." }
    ],
    food: [
      { name: "Andhra meals", where: "Dharani, Daspalla Hotel, Suryabagh", note: "Rice with pappu, gongura pachadi and ghee, served until you ask them to stop." },
      { name: "Royyala iguru", where: "Seafood restaurants on the Beach Road", note: "Prawns cooked down in a thick, spicy Andhra masala." },
      { name: "Punugulu and mirchi bajji", where: "Carts on RK Beach", note: "Fried batter balls and stuffed chillies with peanut chutney, eaten hot by the sea." }
    ],
    experiences: [
      { name: "Sunrise on the Beach Road", slot: "morning", hrs: 1.5, tags: ["beach"], note: "The coast faces east, so walk or drive the road towards Rushikonda at dawn." }
    ],
    dayTrips: [
      { name: "Araku Valley and Borra Caves", hrs: 10, tags: ["nature"], note: "Take the morning train with its glass-roofed Vistadome coach up through dozens of tunnels, and drive back." },
      { name: "Bheemunipatnam", hrs: 4, tags: ["heritage", "beach"], note: "An old Dutch trading post 25 km north, with a 17th-century Dutch cemetery and a lighthouse." },
      { name: "Lambasingi", hrs: 10, tags: ["nature"], note: "A hill village about 100 km away that sometimes sees frost in December and January." }
    ],
    wiki: "Kailasagiri"
  },
  {
    id: "araku-valley",
    name: "Araku Valley",
    native: "అరకు లోయ",
    state: "andhra-pradesh",
    lat: 18.3273, lng: 82.8775,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Araku is a valley in the Eastern Ghats about 115 km from Visakhapatnam, home to Adivasi communities and the shade-grown coffee they farm. Most people come up on the slow train through tunnels and forest, stop at the Borra Caves and stay a night for the cold, misty morning.",
    arrive: "Visakhapatnam International Airport is about 115 km away, and Araku station is on the Kothavalasa to Kirandul line, with a morning train and Vistadome coaches from Visakhapatnam.",
    getAround: "Hire a jeep or taxi for the day, as the sights are spread along the ghat road between Borra and Araku.",
    attractions: [
      { name: "Borra Caves", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 60, closed: null, note: "Huge limestone caves about 35 km before Araku, with stalactites lit up in colours." },
      { name: "Tribal Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 40, closed: null, note: "Life-size scenes of the valley's tribal communities, their homes, dances and tools." },
      { name: "Araku Coffee Museum", hrs: 1, slot: "afternoon", tags: ["food"], cost: 0, closed: null, note: "Learn how coffee came to the valley, then taste coffee and chocolate made from local beans." },
      { name: "Padmapuram Gardens", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 30, closed: null, note: "Old gardens with tree-top huts you can stay in and a little toy train." },
      { name: "Chaparai Waterfalls", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Water spills over wide flat rocks about 15 km from Araku, and locals picnic on the boulders." },
      { name: "Galikonda Viewpoint", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "One of the highest points in the Eastern Ghats, right on the ghat road, with long views over the forest." },
      { name: "Ananthagiri coffee estates", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Coffee grown under silver oak with pepper vines, about 30 km before Araku." },
      { name: "Katiki Falls", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Jeeps from near Borra Caves bump down a rough track, then it is a short walk to the falls." }
    ],
    food: [
      { name: "Bamboo chicken", where: "Roadside stalls near Borra Caves and in Araku town", note: "Chicken packed into a bamboo stem with spices and slow-roasted over coals." },
      { name: "Araku coffee", where: "Coffee shops in Araku town and the coffee museum", note: "Buy freshly roasted beans grown by the valley's farmers." }
    ],
    experiences: [
      { name: "Vistadome train ride", slot: "morning", hrs: 4, tags: ["nature"], note: "The glass-roofed coach on the Visakhapatnam to Araku train; book well ahead." },
      { name: "Dhimsa dance", slot: "any", hrs: 1, tags: ["art", "heritage"], note: "A circle dance of the valley's tribal women, performed at festivals and sometimes for visitors at the resorts." }
    ],
    dayTrips: [
      { name: "Vanajangi", hrs: 5, tags: ["nature"], note: "A hilltop near Paderu, about 40 km away, where you look down on a sea of cloud on winter mornings; leave before dawn." }
    ],
    wiki: "Araku Valley"
  },
  {
    id: "tirupati",
    name: "Tirupati",
    native: "తిరుపతి",
    state: "andhra-pradesh",
    lat: 13.6288, lng: 79.4192,
    idealDays: 2,
    bestTime: "September to February",
    blurb: "Tirupati is the town at the foot of the Tirumala hills, where the Venkateswara temple draws tens of thousands of pilgrims every day. Plan the darshan first, then use the spare time for the older temples, the fort and the waterfalls around town.",
    arrive: "Tirupati Airport at Renigunta is about 15 km east, and Tirupati railway station has trains from Chennai, Bengaluru and Hyderabad.",
    getAround: "APSRTC buses run up the ghat road to Tirumala, about 22 km, every few minutes, and free TTD buses go round Tirumala itself.",
    attractions: [
      { name: "Sri Venkateswara Temple, Tirumala", hrs: 4, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Book a timed darshan on the TTD website weeks ahead, as the free queue can take many hours." },
      { name: "Sri Venkateswara Museum, Tirumala", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Temple art, old photographs and a gallery on how the temple is run." },
      { name: "Silathoranam", hrs: 0.5, slot: "any", tags: ["nature"], cost: 0, closed: null, note: "A natural rock arch near the Tirumala temple, listed as a national geological monument." },
      { name: "Sri Padmavathi Ammavari Temple, Tiruchanur", hrs: 1.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The temple of Venkateswara's consort, 5 km south, which pilgrims visit after Tirumala." },
      { name: "Sri Govindaraja Swamy Temple", hrs: 1, slot: "any", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A large old temple in the middle of Tirupati town, said to have been consecrated by Ramanuja." },
      { name: "Kapila Theertham", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Shiva temple at the foot of the hills, where a waterfall drops into the temple tank after rain." },
      { name: "Chandragiri Fort", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The late Vijayanagara palace 15 km west, from where the land for Madras was granted to the British in 1639." }
    ],
    food: [
      { name: "Tirupati laddu", where: "Laddu counters at Tirumala", note: "The temple's own prasadam, with a GI tag; each darshan comes with one and you can buy more." },
      { name: "Free annadanam meals", where: "Matrusri Tarigonda Vengamamba Annaprasadam complex, Tirumala", note: "Rice, sambar and curd served free to thousands of pilgrims a day." },
      { name: "Andhra tiffin", where: "Hotels near the Tirupati bus stand", note: "Pesarattu, upma and ghee karam dosa for breakfast." }
    ],
    experiences: [
      { name: "Walk up the Alipiri steps", slot: "morning", hrs: 4, tags: ["spiritual", "adventure"], note: "About 3,500 steps through forest to Tirumala; TTD has long given walkers darshan tokens on the way, so check the current rules." }
    ],
    dayTrips: [
      { name: "Srikalahasti", hrs: 5, tags: ["spiritual", "art"], note: "The air temple among Shiva's five element shrines, about 36 km east, and the town's kalamkari painters who draw with bamboo pens." },
      { name: "Talakona Waterfall", hrs: 6, tags: ["nature"], note: "A tall waterfall in the Sri Venkateswara National Park, about 50 km west." }
    ],
    wiki: "Venkateswara Temple, Tirumala"
  },
  {
    id: "vijayawada",
    name: "Vijayawada",
    native: "విజయవాడ",
    state: "andhra-pradesh",
    lat: 16.5062, lng: 80.6480,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Vijayawada is a busy trading city on the Krishna river, wrapped around the hill temple of Kanaka Durga. It is a good base for rock-cut caves, the Kondapalli toy makers and the 2,000-year-old Buddhist site at Amaravati.",
    arrive: "Vijayawada International Airport at Gannavaram is about 20 km east, and Vijayawada Junction is one of the busiest stations in South India.",
    getAround: "Autos cover the city; for Undavalli, Kondapalli and Amaravati, hire a cab for the day.",
    attractions: [
      { name: "Kanaka Durga Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On Indrakeeladri hill above the river; Dasara brings enormous crowds." },
      { name: "Undavalli Caves", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 25, closed: null, note: "A four-storey rock-cut temple from around the 5th to 7th centuries, with a huge reclining Vishnu on an upper floor." },
      { name: "Mogalrajapuram Caves", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Small rock-cut shrines from around the 5th century, one with an early carving of Nataraja." },
      { name: "Mangalagiri Panakala Narasimha Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 12 km south, where the god is offered jaggery water; the town also weaves Mangalagiri cotton sarees." },
      { name: "Bapu Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The old Victoria Jubilee Museum on MG Road, with Buddhist and Hindu sculpture." },
      { name: "Bhavani Island", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A river island reached by boat from Punnami Ghat, with a park and water sports." },
      { name: "Kondapalli Fort and toy makers", hrs: 3, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "About 20 km west, families carve and paint toys from soft tella poniki wood below the hill fort." },
      { name: "Prakasam Barrage", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A barrage over a kilometre long across the Krishna, where locals walk at sunset." }
    ],
    food: [
      { name: "Ghee idli with karam podi", where: "Babai Hotel, Gandhinagar", note: "A small early-morning place known for soft idlis soaked in ghee." },
      { name: "Ulavacharu biryani", where: "Restaurants on Bandar Road", note: "Biryani with ulavacharu, a thick horse gram soup, a Krishna district favourite." },
      { name: "Andhra meals", where: "Mess halls around Governorpet", note: "Unlimited rice with gongura, pappu and a fiery pulusu." }
    ],
    experiences: [
      { name: "Krishna boat ride at sunset", slot: "evening", hrs: 1, tags: ["nature"], note: "Boats leave Punnami Ghat near sunset for a loop past the barrage." }
    ],
    dayTrips: [
      { name: "Amaravati", hrs: 5, tags: ["heritage", "spiritual"], note: "The Mahachaitya stupa site and its museum of marble carvings, about 35 km west; the museum is closed on Fridays." },
      { name: "Kuchipudi village", hrs: 5, tags: ["art", "heritage"], note: "The home of the Kuchipudi dance, about 60 km south-east, where students still train at the Siddhendra Kalakshetra." },
      { name: "Kolleru Lake", hrs: 6, tags: ["wildlife", "nature"], note: "One of India's largest freshwater lakes, about 65 km east, with pelicans and painted storks in winter." }
    ],
    wiki: "Prakasam Barrage"
  },
  {
    id: "srisailam",
    name: "Srisailam",
    native: "శ్రీశైలం",
    state: "andhra-pradesh",
    lat: 16.0730, lng: 78.8680,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Srisailam is a temple town on a forested plateau in the Nallamala hills, above a deep gorge of the Krishna. Its Mallikarjuna temple is both a Jyotirlinga and a Shakti Peetha, and the road in runs through one of India's largest tiger reserves.",
    arrive: "Rajiv Gandhi International Airport, Hyderabad, is about 200 km north, and the nearest railway station is Markapur Road, about 85 km away.",
    getAround: "Walk around the temple town; the ghat roads through the tiger reserve close to traffic at night, so plan to arrive by evening.",
    attractions: [
      { name: "Sri Bhramaramba Mallikarjuna Swamy Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The outer walls are carved with scenes from the epics and daily life; queues are long at weekends and festivals." },
      { name: "Pathala Ganga", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Take the ropeway or the long flight of steps down to the river, where pilgrims bathe." },
      { name: "Phaladhara Panchadhara", hrs: 1, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "Streams trickling out of a rock face near town, where Adi Shankara is said to have meditated." },
      { name: "Sakshi Ganapathi Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Pilgrims stop here so Ganesha can witness their visit, and he is shown writing it down in a book." },
      { name: "Hatakeswaram Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A quiet old Shiva temple in the forest about 5 km from town." },
      { name: "Srisailam Dam", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Best in August and September, when the gates are open and spray fills the gorge." },
      { name: "Akkamahadevi Caves", hrs: 4, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Natural caves up the Krishna gorge, where the 12th-century poet-saint is said to have meditated, reached only by boat." },
      { name: "Shikharam", hrs: 1, slot: "evening", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The highest point of the hills, about 8 km before town, with a view down to the temple at sunset." }
    ],
    food: [
      { name: "Annadanam meals", where: "The temple's free dining hall", note: "Simple rice meals served to pilgrims at lunch and dinner." },
      { name: "Pulihora prasadam", where: "Temple prasadam counters", note: "Tamarind rice packed to take away, good for the road." }
    ],
    experiences: [
      { name: "Forest drive in the tiger reserve", slot: "morning", hrs: 2, tags: ["wildlife"], note: "Ask at the forest office about jeep drives; deer and gaur are common, tigers rare." }
    ],
    dayTrips: [
      { name: "Mallela Theertham", hrs: 6, tags: ["nature"], note: "A forest waterfall on the Telangana side, about 60 km away, at the bottom of a long flight of steps." }
    ],
    wiki: "Srisailam Dam"
  },
  {
    id: "gandikota",
    name: "Gandikota",
    native: "గండికోట",
    state: "andhra-pradesh",
    lat: 14.8167, lng: 78.2833,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Gandikota is a fort village on the edge of a red granite gorge cut by the Pennar river, often called the Grand Canyon of India. Inside the walls are a Vijayanagara-era temple, a Qutb Shahi mosque and a granary, all a short walk from the cliff edge.",
    arrive: "Kadapa Airport is about 80 km south-east, and the nearest railway station is Muddanur, about 30 km away.",
    getAround: "Everything inside the fort is on foot; you need a car or taxi for Belum Caves and the dam.",
    attractions: [
      { name: "Gandikota Fort walls and gate", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Walk the ramparts and the main gate, strengthened by the Pemmasani Nayaks in Vijayanagara times." },
      { name: "Madhavaraya Temple", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A Vijayanagara temple inside the fort, with a tall gopuram and carved pillars." },
      { name: "Ranganatha Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Ruined but finely carved, close to the gorge." },
      { name: "Jamia Masjid", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Built after the Qutb Shahi conquest, with two minarets and a row of rooms around the courtyard." },
      { name: "Granary", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "A long vaulted stone storehouse, now empty and cool inside." },
      { name: "Belum Caves", hrs: 2.5, slot: "afternoon", tags: ["nature", "adventure"], cost: 65, closed: null, note: "About 60 km away, a walk of over a kilometre underground through chambers and past stalactites." },
      { name: "Pennar gorge viewpoint", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Walk past the fort walls to the cliff edge for sunset; there are no railings, so keep back." }
    ],
    food: [
      { name: "Ragi sangati with natukodi curry", where: "Dhabas in Jammalamadugu", note: "Finger millet balls with country chicken curry, the Rayalaseema staple." },
      { name: "Meals at the Haritha hotel", where: "APTDC Haritha Hotel, Gandikota", note: "The only proper restaurant in the village; order ahead if you are coming late." }
    ],
    experiences: [
      { name: "Camping on the gorge rim", slot: "evening", hrs: 4, tags: ["adventure", "nature"], note: "Tented camps by the fort let you watch sunset and sunrise over the gorge; bring warm layers in winter." }
    ],
    dayTrips: [
      { name: "Yaganti", hrs: 8, tags: ["spiritual", "heritage"], note: "A cave temple about 110 km north, where locals say the stone Nandi grows a little every year." },
      { name: "Mylavaram Dam", hrs: 3, tags: ["nature"], note: "A reservoir on the Pennar about 15 km upstream, quiet at sunset." }
    ],
    wiki: "Gandikota"
  },
  {
    id: "lepakshi",
    name: "Lepakshi",
    native: "లేపాక్షి",
    state: "andhra-pradesh",
    lat: 13.8037, lng: 77.6094,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Lepakshi is a small village in Anantapur district with one of the finest Vijayanagara temples, the 16th-century Veerabhadra temple on a tortoise-shaped rock. Its painted ceilings, hanging pillar and giant stone Nandi make it an easy day trip from Bengaluru.",
    arrive: "Kempegowda International Airport, Bengaluru, is about 100 km south, and Hindupur railway station is about 15 km away.",
    getAround: "The temple and the Nandi are a short walk apart, but you need a car to get here and for anything further.",
    attractions: [
      { name: "Veerabhadra Temple", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in the 1530s by the Vijayanagara governors Virupanna and Viranna; hire one of the local guides at the gate." },
      { name: "Natya mandapa ceiling paintings", hrs: 1, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Vijayanagara murals in red, ochre and black, including a huge panel of Veerabhadra." },
      { name: "Hanging pillar", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "One pillar in the dance hall doesn't quite touch the floor, and guides slide a cloth under it to prove it." },
      { name: "Naga Linga", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A lingam sheltered by a seven-hooded cobra, carved from a single boulder." },
      { name: "Unfinished Kalyana Mandapa", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The roofless wedding hall of Shiva and Parvati, whose carved pillars were left unfinished, so the story goes, after a funding scandal." },
      { name: "Monolithic Nandi", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "About 200 m from the temple, one of the largest stone Nandis in India." },
      { name: "Jatayu Theme Park", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A rock near the Nandi topped by a big Jatayu sculpture; the name Lepakshi is said to come from Rama telling the fallen bird to rise." }
    ],
    food: [
      { name: "Ragi mudde and chicken curry", where: "Hotels in Hindupur", note: "Filling Rayalaseema meals in the nearest town." },
      { name: "Packed lunch", where: "Bring it from Bengaluru or Hindupur", note: "Lepakshi itself has only tea stalls and a couple of small eateries." }
    ],
    experiences: [
      { name: "Guided temple walk", slot: "morning", hrs: 1.5, tags: ["heritage", "art"], note: "Local guides point out details you would miss, such as the large footprint said to be Sita's." }
    ],
    dayTrips: [
      { name: "Penukonda Fort", hrs: 4, tags: ["heritage"], note: "The Vijayanagara kings' later capital, about 40 km north, with the Gagan Mahal palace and old temples." },
      { name: "Puttaparthi", hrs: 5, tags: ["spiritual"], note: "Sathya Sai Baba's ashram town, Prasanthi Nilayam, about 60 km north-west." }
    ],
    wiki: "Lepakshi"
  },
  {
    id: "warangal",
    name: "Warangal",
    native: "వరంగల్",
    state: "telangana",
    lat: 17.9689, lng: 79.5941,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Warangal was the capital of the Kakatiya kings from the 12th to the 14th century, and their gateways, star-shaped temples and lakes are spread across the city and its twin town of Hanamkonda. The UNESCO-listed Ramappa temple, with its floating bricks and dancing figures, is an hour and a half away.",
    arrive: "Rajiv Gandhi International Airport, Hyderabad, is about 160 km west, and trains stop at Warangal and Kazipet Junction.",
    getAround: "Autos link Warangal, Hanamkonda and Kazipet; hire a car for Ramappa and the lakes.",
    attractions: [
      { name: "Thousand Pillar Temple", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in 1163 by Rudra Deva, with shrines to Shiva, Vishnu and Surya on a star-shaped base." },
      { name: "Warangal Fort and Kakatiya Kala Thoranam", hrs: 2, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "The carved stone gateways on the Telangana state emblem stand in a field of ruins inside the old walls." },
      { name: "Bhadrakali Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "On a rise above Bhadrakali Lake, with the goddess seated with eight arms." },
      { name: "Padmakshi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A hilltop temple in Hanamkonda that began as a Jain shrine, with an old carved pillar." },
      { name: "Kazipet Dargah", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The shrine of the Sufi saint Syed Shah Afzal Biyabani, busiest during the yearly urs." },
      { name: "Kothawada durrie weavers", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Weavers here make Warangal durries, flat-woven cotton rugs with a GI tag, and sell from their homes." },
      { name: "Bhadrakali Lake bund", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Walk the bund at sunset, with the temple and the rocky hills behind the water." }
    ],
    food: [
      { name: "Sarva pindi", where: "Tiffin centres in Hanamkonda", note: "A crisp rice-flour pancake with peanuts, chana dal and chilli, a Telangana breakfast." },
      { name: "Telangana meals", where: "Mess halls near Warangal station", note: "Jonna rotte, pachi pulusu and a spicy country chicken curry." }
    ],
    experiences: [
      { name: "Bathukamma", slot: "evening", hrs: 3, tags: ["heritage", "spiritual"], note: "In September or October, women stack flowers into tall towers, dance around them and float them on Bhadrakali Lake." }
    ],
    dayTrips: [
      { name: "Ramappa Temple", hrs: 6, tags: ["heritage", "art"], note: "The UNESCO-listed Kakatiya temple about 65 km north-east, built with bricks light enough to float and bracket figures of dancers." },
      { name: "Laknavaram Lake", hrs: 6, tags: ["nature"], note: "A lake among wooded hills about 70 km away, with a hanging bridge to its islands." },
      { name: "Pakhal Lake", hrs: 5, tags: ["nature", "wildlife"], note: "A 13th-century Kakatiya reservoir inside a wildlife sanctuary, about 50 km east." }
    ],
    wiki: "Thousand Pillar Temple"
  },
  {
    id: "nagarjuna-sagar",
    name: "Nagarjuna Sagar",
    native: "నాగార్జున సాగర్",
    state: "telangana",
    lat: 16.5753, lng: 79.3120,
    idealDays: 1,
    bestTime: "August to February",
    blurb: "Nagarjuna Sagar is a huge masonry dam on the Krishna, built between 1955 and 1967, whose reservoir drowned an ancient Buddhist city. Some of its monasteries and stupas were rebuilt on an island in the lake, now a museum you reach by boat.",
    arrive: "Rajiv Gandhi International Airport, Hyderabad, is about 150 km north-west, and the nearest railway station is Macherla, about 25 km away.",
    getAround: "Hire a car, as the dam, the boat jetty, Buddhavanam and Ethipothala are spread over 20 km on both banks.",
    attractions: [
      { name: "Boat to Nagarjunakonda", hrs: 2, slot: "morning", tags: ["nature"], cost: 150, closed: null, note: "The launch takes close to an hour each way across the reservoir; take the first one to avoid the heat." },
      { name: "Nagarjunakonda Island Museum", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: "Friday", note: "Rebuilt monasteries and stupas on the island, and a museum of Ikshvaku-era sculpture." },
      { name: "Nagarjuna Sagar Dam", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "One of the largest masonry dams in the world; crowds come when the crest gates open after the monsoon." },
      { name: "Buddhavanam", hrs: 2, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A large Buddhist heritage park on the left bank, with a stupa modelled on the old one at Amaravati." },
      { name: "Anupu", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A rebuilt amphitheatre and monastery from the old Buddhist settlement, on the right bank." },
      { name: "Ethipothala Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A fall of about 20 m, 11 km downstream, with a crocodile breeding pool below it." }
    ],
    food: [
      { name: "Andhra and Telangana meals", where: "Vijay Vihar, Telangana Tourism's hotel", note: "The most reliable place to eat near the dam, with a view of the water." },
      { name: "River fish fry", where: "Stalls near the launch station", note: "Krishna river fish fried in red masala." }
    ],
    experiences: [
      { name: "Watching the dam gates open", slot: "afternoon", hrs: 1.5, tags: ["nature"], note: "In a good monsoon the crest gates open in August or September; check the news first, as the crowds are huge." }
    ],
    dayTrips: [
      { name: "Devarakonda Fort", hrs: 5, tags: ["heritage", "adventure"], note: "A hill fort of the Recherla Padmanayakas about 60 km north, with walls running across several hills." }
    ],
    wiki: "Nagarjuna Sagar Dam"
  },
  {
    id: "bhongir",
    name: "Bhongir",
    native: "భువనగిరి",
    state: "telangana",
    lat: 17.5110, lng: 78.8890,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Bhongir is a small town east of Hyderabad, dominated by an egg-shaped granite rock with an 11th-century fort on top. It is the base for the rebuilt Yadagirigutta temple, the old Jain temple at Kolanupaka and the ikat weavers of Pochampally.",
    arrive: "Rajiv Gandhi International Airport is about 80 km south-west, and Bhongir station is on the line from Secunderabad to Kazipet.",
    getAround: "Hire a car for the day, as Yadagirigutta, Kolanupaka and Pochampally lie in different directions, 15 to 35 km out.",
    attractions: [
      { name: "Bhongir Fort", hrs: 2, slot: "morning", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "Climb the steps up the rock early, before the granite heats up; the top has ruined walls, stables and water tanks." },
      { name: "Yadagirigutta Lakshmi Narasimha Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Rebuilt in black granite and reopened in 2022, about 15 km north-west; Sundays are very crowded." },
      { name: "Patha Gutta", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The older, smaller hill shrine near Yadagirigutta, much quieter than the main temple." },
      { name: "Kolanupaka Jain Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A Svetambara temple said to be about 2,000 years old, with an image of Mahavira carved from jade." },
      { name: "Someswara Temple, Kolanupaka", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A Kalyani Chalukya-era Shiva temple with a yard of old sculptures beside it." },
      { name: "Pochampally weavers' lanes", hrs: 2, slot: "morning", tags: ["art", "markets"], cost: 0, closed: null, note: "Watch the threads being tied and dyed before weaving so the pattern forms on the loom; the village was named a UN Best Tourism Village in 2021." }
    ],
    food: [
      { name: "Temple laddu", where: "Prasadam counters at Yadagirigutta", note: "Large ghee laddus, sold as prasadam." },
      { name: "Sarva pindi and allam chutney", where: "Tiffin stalls near the Bhongir bus stand", note: "A spicy rice-flour pancake with ginger chutney." }
    ],
    experiences: [
      { name: "Rock climbing at Bhongir", slot: "morning", hrs: 3, tags: ["adventure"], note: "Telangana Tourism has run a rock climbing school on the fort rock, so ask ahead about short courses." }
    ],
    dayTrips: [
      { name: "Pembarthi", hrs: 4, tags: ["art"], note: "A village about 50 km east where families still hammer and engrave brass and copperware, a craft from Kakatiya times." }
    ],
    wiki: "Bhongir Fort"
  },
  {
    id: "alampur",
    name: "Alampur",
    native: "అలంపూర్",
    state: "telangana",
    lat: 15.8786, lng: 78.1340,
    idealDays: 1,
    bestTime: "October to February",
    blurb: "Alampur is a quiet temple town on the Tungabhadra, close to where it meets the Krishna, with nine 7th and 8th-century temples built by the Badami Chalukyas. It is also home to Jogulamba, one of the 18 Shakti Peethas, and makes an easy half day from Kurnool.",
    arrive: "Rajiv Gandhi International Airport, Hyderabad, is about 200 km north, and the nearest big station is Kurnool City, about 25 km away.",
    getAround: "The temples, the museum and the river bank are all walkable; take an auto to the Papanasi temples 2 km away.",
    attractions: [
      { name: "Navabrahma Temples", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Nine Chalukya temples in a row by the river; look for the Ganga and Yamuna figures on the doorways." },
      { name: "Swarga Brahma Temple", hrs: 0.5, slot: "morning", tags: ["art", "heritage"], cost: 0, closed: null, note: "The best carved of the nine, with Shiva's many forms on its outer walls." },
      { name: "Jogulamba Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "One of the 18 Shakti Peethas, rebuilt in recent decades on the old site." },
      { name: "Alampur Archaeological Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: "Friday", note: "A small museum of Chalukya sculpture beside the temples, including a well-known Lajja Gauri." },
      { name: "Sangameswara Temple", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Moved stone by stone from Kudavelli at the river confluence before the Srisailam reservoir flooded it." },
      { name: "Papanasi Temples", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A group of about 20 small temples 2 km away, also moved here from the reservoir area." },
      { name: "Tungabhadra river ghat", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Sit on the steps by the temples and watch the sun set over the river." }
    ],
    food: [
      { name: "Rayalaseema meals", where: "Restaurants in Kurnool", note: "Spicy rice meals with ragi sangati; Alampur itself has few places to eat." },
      { name: "Temple prasadam", where: "Jogulamba temple counter", note: "Pulihora and laddu to keep you going." }
    ],
    experiences: [
      { name: "Guided walk of the Navabrahma temples", slot: "morning", hrs: 1.5, tags: ["heritage", "art"], note: "A guide will show you the curved northern-style towers, unusual this far south." }
    ],
    dayTrips: [
      { name: "Kurnool and Orvakal Rock Garden", hrs: 5, tags: ["heritage", "nature"], note: "The Konda Reddy fort tower in Kurnool, then odd granite rock formations at Orvakal about 25 km beyond." }
    ],
    wiki: "Alampur Navabrahma Temples"
  },
  {
    id: "agatti",
    name: "Agatti",
    native: "അഗത്തി",
    state: "lakshadweep",
    lat: 10.8556, lng: 72.1951,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Agatti is a narrow coral island with Lakshadweep's only airport, a lagoon on its western side and a village of fishing families. Most travellers pass straight through, but it has its own reefs and beaches and makes a quiet base.",
    arrive: "Agatti Airport has flights from Kochi, and passenger ships from Kochi also call here; check the entry rules with Lakshadweep Tourism before you book.",
    getAround: "The island is about 7 km long and very narrow, so walk or cycle, or ask your guesthouse to arrange a vehicle.",
    attractions: [
      { name: "Agatti lagoon", hrs: 2, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "Clear, shallow water on the western side, good for snorkelling over coral close to shore." },
      { name: "Kalpitti Island", hrs: 2, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "A small uninhabited island off the southern tip, reached by a short boat ride arranged locally." },
      { name: "Agatti village and jetty", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Watch the tuna boats come in and coconut drying in the lanes." },
      { name: "Eastern shore walk", hrs: 1, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "The eastern side faces the open sea and is rougher, with long empty stretches of sand." },
      { name: "Dive sites off Agatti", hrs: 3, slot: "morning", tags: ["adventure"], cost: 0, closed: null, note: "Divers go out to the reef walls around the island; ask the dive centre what suits your level." },
      { name: "Agatti beach at sunset", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The lagoon side faces west, so the sun goes down over the water." }
    ],
    food: [
      { name: "Tuna curry with coconut", where: "Guesthouse kitchens", note: "Tuna is the island's main catch, cooked with grated coconut and mild spice." },
      { name: "Mas", where: "Village homes and small shops", note: "Smoked, dried tuna, eaten as a snack or crumbled into curry." },
      { name: "Tender coconut", where: "Almost anywhere on the island", note: "Coconut palms cover Agatti, so ask for a fresh one." }
    ],
    experiences: [
      { name: "Glass-bottom boat ride", slot: "morning", hrs: 1, tags: ["nature", "beach"], note: "A good way for non-swimmers to see the coral and reef fish." },
      { name: "Kayaking on the lagoon", slot: "afternoon", hrs: 1.5, tags: ["adventure", "beach"], note: "The lagoon is calm and shallow; go before the afternoon wind picks up." }
    ],
    dayTrips: [
      { name: "Bangaram", hrs: 6, tags: ["beach", "nature"], note: "An uninhabited atoll a boat ride to the north-east, with a wide lagoon." }
    ],
    wiki: "Agatti Island"
  },
  {
    id: "bangaram",
    name: "Bangaram",
    native: "ബംഗാരം",
    state: "lakshadweep",
    lat: 10.9420, lng: 72.2860,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Bangaram is a small teardrop-shaped island inside a large lagoon, with no village, only a resort and coconut palms. You come here to swim, snorkel and do very little, with a neighbouring island and a shipwreck dive close by.",
    arrive: "Fly to Agatti Airport from Kochi, then take a boat to Bangaram, about an hour away; check the entry rules with Lakshadweep Tourism before you book.",
    getAround: "You can walk round the whole island in under an hour, and boats to the other islands are arranged through the resort.",
    attractions: [
      { name: "Bangaram lagoon", hrs: 2, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "Shallow and calm, with coral a short swim from the beach." },
      { name: "Reef edge snorkelling", hrs: 2, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Turtles and parrotfish are often seen along the outer reef; go out with a boatman who knows the currents." },
      { name: "Thinnakara Island", hrs: 3, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A neighbouring island in the same lagoon, with a long sandbar and a handful of tents." },
      { name: "Parali islets", hrs: 2, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "Tiny low islands at the edge of the lagoon, reached by boat for a swim and a walk on the sand." },
      { name: "Princess Royal wreck", hrs: 3, slot: "morning", tags: ["adventure"], cost: 0, closed: null, note: "The wreck of an 18th-century ship off the reef, a well-known dive for certified divers." },
      { name: "Island walk at sunset", hrs: 1, slot: "evening", tags: ["beach", "nature"], cost: 0, closed: null, note: "Walk the beach all the way round the island as the sun sets; hermit crabs come out as it cools." }
    ],
    food: [
      { name: "Seafood meals", where: "The resort restaurant", note: "Fresh reef fish and tuna, often in Kerala-style curries." },
      { name: "Tender coconut", where: "The resort", note: "Cut from the island's own palms." }
    ],
    experiences: [
      { name: "Try a first dive", slot: "morning", hrs: 3, tags: ["adventure"], note: "Dive centres take first-timers down in the shallow, sheltered lagoon." },
      { name: "Kayaking", slot: "afternoon", hrs: 1.5, tags: ["adventure", "beach"], note: "Paddle across the lagoon towards Thinnakara while the water is flat." }
    ],
    dayTrips: [
      { name: "Agatti village", hrs: 4, tags: ["heritage"], note: "A boat back to Agatti to see the fishing village and the jetty." }
    ],
    wiki: "Bangaram Atoll"
  },
  {
    id: "kavaratti",
    name: "Kavaratti",
    native: "കവരത്തി",
    state: "lakshadweep",
    lat: 10.5669, lng: 72.6420,
    idealDays: 2,
    bestTime: "October to April",
    blurb: "Kavaratti is the capital of Lakshadweep, a small island of white beaches, coconut groves and dozens of mosques. Its western lagoon is calm and clear, and the water sports centre makes it easy to get into the water.",
    arrive: "Passenger ships from Kochi call at Kavaratti, and there are boats and helicopter flights from Agatti Airport; check the entry rules with Lakshadweep Tourism before you book.",
    getAround: "Walk or cycle, as the island is about 6 km long and the main sights are close together.",
    attractions: [
      { name: "Ujra Mosque", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Known for its carved wooden ceiling and a well whose water is believed to heal; ask before going in." },
      { name: "Marine Aquarium", hrs: 1, slot: "afternoon", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "Coral fish, turtles and other reef life from the surrounding waters." },
      { name: "Kavaratti lagoon", hrs: 2, slot: "morning", tags: ["beach", "nature"], cost: 0, closed: null, note: "Calm and shallow on the western side, good for snorkelling." },
      { name: "Water sports centre", hrs: 2, slot: "afternoon", tags: ["adventure", "beach"], cost: 0, closed: null, note: "Kayaks, pedal boats and snorkel gear for hire on the lagoon." },
      { name: "Village walk", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Coir rope makers, coconut drying and small shops in the lanes between the mosques." },
      { name: "West shore at sunset", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The lagoon side faces west, so the sun drops into the sea right in front of you." }
    ],
    food: [
      { name: "Tuna curry", where: "Small eateries near the jetty", note: "Fresh tuna in coconut gravy with rice." },
      { name: "Mas", where: "Shops near the jetty", note: "Smoked, dried tuna, the island's own snack and curry base." }
    ],
    experiences: [
      { name: "Glass-bottom boat ride", slot: "morning", hrs: 1, tags: ["nature"], note: "See the coral without getting wet." },
      { name: "Scuba diving", slot: "morning", hrs: 3, tags: ["adventure"], note: "Try a first dive with the island's dive centre, as the reef starts close to shore." }
    ],
    dayTrips: [],
    wiki: "Kavaratti"
  }
]);

// Cities and towns of western India: Rajasthan, Gujarat, and Dadra and Nagar Haveli and Daman and Diu.
// Same shape as DH.destinations, so the planner can use them directly.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free or not known.

window.DH = window.DH || {};

DH.cities = (DH.cities || []).concat([

  // Rajasthan

  {
    id: "pushkar",
    name: "Pushkar",
    native: "पुष्कर",
    state: "rajasthan",
    lat: 26.4897, lng: 74.5511,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Pushkar is a small temple town built around a holy lake, with 52 ghats on its banks and one of the very few temples to Brahma anywhere in India. It is strictly vegetarian and alcohol-free, and in October or November the sand outside town fills with camels and traders for the Kartik fair.",
    arrive: "Kishangarh Airport is about 40 km away, and Ajmer Junction, 15 km off over the hill, has the main trains.",
    getAround: "The town is a loop of lanes around the lake, so walk it, and take a taxi or shared jeep to Ajmer or the hilltop temples.",
    attractions: [
      { name: "Brahma Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Climb the marble steps under the red spire early, as it gets packed by mid-morning and around Kartik Purnima." },
      { name: "Pushkar Lake and Varaha Ghat", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "If a man hands you flowers by the water, say no politely, because the puja that follows ends with a demand for money." },
      { name: "Savitri Mata Temple", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Walk up the hill at dawn in about an hour, or take the ropeway, and look back over the lake and the dunes." },
      { name: "Pap Mochani (Gayatri) Temple", hrs: 1, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A shorter climb than Savitri and the better spot for sunset over the town." },
      { name: "Varaha Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the oldest temples in town, to Vishnu's boar avatar, rebuilt several times after it was attacked." },
      { name: "Old Rangji Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Its white south Indian gopuram looks out of place in a Rajasthani town, which is half the fun." },
      { name: "Sadar Bazaar", hrs: 2, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Good for silver, leather bags, rose water and gulkand from the local rose farms; prices drop fast when you walk away." },
      { name: "Evening aarti at the ghats", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Bells and drums start on several ghats at sunset; find a step on one of the main ghats near the Brahma Temple." }
    ],
    food: [
      { name: "Malpua", where: "Sweet shops in the main bazaar near the Brahma Temple", note: "Fried in ghee and soaked in syrup; eat it hot from the pan." },
      { name: "Falafel and hummus", where: "Cafes along the main bazaar", note: "Years of Israeli backpackers mean the falafel here is better than you would expect." },
      { name: "Lassi", where: "Stalls along the main bazaar", note: "Ask for it plain, because some shops sell a bhang lassi that is much stronger than it tastes." }
    ],
    experiences: [
      { name: "Pushkar Camel Fair", slot: "morning", hrs: 3, tags: ["markets", "art"], note: "It peaks around Kartik Purnima; the real camel trading happens in the first few days, before the crowds." },
      { name: "Camel ride to the dunes at sunset", slot: "evening", hrs: 2, tags: ["adventure", "nature"], note: "Agree the price and the route before you get on." }
    ],
    dayTrips: [
      { name: "Ajmer Sharif Dargah", hrs: 4, tags: ["spiritual", "heritage"], note: "Only 15 km over Nag Pahar; buses and shared jeeps run all day." },
      { name: "Kishangarh", hrs: 5, tags: ["art", "heritage"], note: "The yard of waste marble looks like a snowfield, and the town is where the Bani Thani style of miniature painting began." }
    ],
    wiki: "Pushkar Lake"
  },

  {
    id: "ajmer",
    name: "Ajmer",
    native: "अजमेर",
    state: "rajasthan",
    lat: 26.4499, lng: 74.6399,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Ajmer grew around the shrine of Khwaja Moinuddin Chishti, the 13th-century Sufi saint whose dargah draws people of every faith. The old city sits below Taragarh hill, with Ana Sagar lake on one side and Pushkar just over the ridge.",
    arrive: "Kishangarh Airport is about 30 km away, and Ajmer Junction is on the main Delhi to Ahmedabad rail line.",
    getAround: "Autos are easy to find, but get off at the foot of Dargah Bazaar and walk up, as cars cannot get through.",
    attractions: [
      { name: "Ajmer Sharif Dargah", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Cover your head, leave your shoes at a stall, and look for the two huge degs in the courtyard where food is cooked for the poor." },
      { name: "Adhai Din ka Jhonpra", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A few minutes' walk beyond the dargah; the screen of carved arches dates to the early 1200s." },
      { name: "Taragarh Fort", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Mostly ruins now, but the shrine of Miran Sahib and the view over the city make the steep road worth it." },
      { name: "Soniji ki Nasiyan", hrs: 1, slot: "afternoon", tags: ["art", "spiritual"], cost: 0, closed: null, note: "The hall behind the red Jain temple holds a gilded model of the Jain universe, with tiny cities and flying boats in gold." },
      { name: "Akbari Fort and Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Jahangir received the English envoy Thomas Roe here in 1616; it now holds sculpture and old arms." },
      { name: "Nareli Jain Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A modern marble complex on the Kishangarh road, with small temples climbing the hill behind it." },
      { name: "Ana Sagar Lake and Baradari", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Shah Jahan's marble pavilions line the bank in Daulat Bagh; walk the promenade at sunset." },
      { name: "Foy Sagar Lake", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A quieter lake about 5 km out, built in 1892 as famine relief work, with the Aravallis behind it at sunset." }
    ],
    food: [
      { name: "Sohan halwa", where: "Sweet shops in Dargah Bazaar", note: "A chewy, nutty sweet sold in tins by weight; it keeps well for the trip home." },
      { name: "Kadhi kachori", where: "Breakfast stalls in the old city", note: "A kachori broken into a bowl of thin, sour kadhi is the Ajmer breakfast." },
      { name: "Nihari and seekh kebabs", where: "Eateries in the lanes around the dargah", note: "Go after the evening prayer, when the grills are going and the lanes are full." }
    ],
    experiences: [
      { name: "Qawwali at the dargah", slot: "evening", hrs: 1.5, tags: ["spiritual", "art"], note: "Qawwals sing in the courtyard most evenings, and the crowd is biggest on Thursday night." },
      { name: "The Urs of Khwaja Moinuddin Chishti", slot: "any", hrs: 3, tags: ["spiritual"], note: "Six days in the month of Rajab, when the Jannati Darwaza is opened and lakhs of pilgrims arrive; book rooms months ahead." }
    ],
    dayTrips: [
      { name: "Pushkar", hrs: 5, tags: ["spiritual"], note: "Only 15 km over Nag Pahar; buses run all day from the Ajmer bus stand." },
      { name: "Kishangarh", hrs: 5, tags: ["art", "heritage"], note: "The marble dumping yard looks like a snowfield, and the old town is where Bani Thani painting began." }
    ],
    wiki: "Ana Sagar Lake"
  },

  {
    id: "bikaner",
    name: "Bikaner",
    native: "बीकानेर",
    state: "rajasthan",
    lat: 28.0229, lng: 73.3119,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Bikaner is a desert trading town known as much for its bhujia and rasgullas as for Junagarh, a fort built on flat ground instead of a hilltop. Its old city is a maze of red sandstone havelis built by Marwari merchants, and every January it holds a camel festival.",
    arrive: "Nal Airport, about 15 km out, has a few flights, and Bikaner Junction has overnight trains from Delhi and Jaipur.",
    getAround: "Autos and e-rickshaws cover the old city, but hire a car for Deshnoke, the camel farm and Devi Kund.",
    attractions: [
      { name: "Junagarh Fort", hrs: 2.5, slot: "morning", tags: ["heritage", "art"], cost: 50, closed: null, note: "Save time for the gold-leaf painting in Anup Mahal and the First World War biplane kept in one of the halls." },
      { name: "Karni Mata Temple, Deshnoke", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 30 km south, thousands of rats live in the temple, and spotting a white one is said to bring luck." },
      { name: "Bhandasar Jain Temple", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Locals say ghee instead of water went into the mortar, and on hot days some swear the floor still seeps it." },
      { name: "Rampuria Havelis", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Walk the lanes behind Kote Gate to see the carved red facades; most are private homes, so look from the street." },
      { name: "Lalgarh Palace and Sadul Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The palace is now a hotel, but the museum wing has photographs and trophies from the Bikaner royals." },
      { name: "National Research Centre on Camel", hrs: 1.5, slot: "afternoon", tags: ["wildlife"], cost: 50, closed: null, note: "Come in the late afternoon when the herds return, and try the camel milk ice cream at the parlour." },
      { name: "Devi Kund Sagar", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The royal cenotaphs of Bikaner around a tank about 8 km east, with very few visitors." },
      { name: "Kote Gate bazaar", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Buy bhujia, papad and wool shawls, then work through the kachori and kulfi stalls." }
    ],
    food: [
      { name: "Bikaneri bhujia", where: "Old namkeen shops around Kote Gate", note: "Haldiram's started here in 1937; buy the moth-bean bhujia fresh and by weight." },
      { name: "Rasgulla and kachori", where: "Chhotu Motu Joshi sweet shop", note: "The spongy Bikaneri rasgulla is the draw, and the hot kachoris go fast in the morning." },
      { name: "Ker sangri", where: "Thali restaurants in town", note: "Desert beans and berries cooked dry with spices and eaten with bajra roti." }
    ],
    experiences: [
      { name: "Bikaner Camel Festival", slot: "any", hrs: 4, tags: ["art", "wildlife"], note: "Held each January over two or three days, with decorated camels, races and folk music." },
      { name: "Sunset on the Raisar dunes", slot: "evening", hrs: 3, tags: ["nature", "adventure"], note: "Desert camps about 15 km out run camel and jeep rides on the dunes as the sun goes down." }
    ],
    dayTrips: [
      { name: "Gajner Palace", hrs: 4, tags: ["heritage", "nature"], note: "A royal hunting lodge on a lake about 30 km west, now a heritage hotel where you can stop for lunch." },
      { name: "Kolayat", hrs: 4, tags: ["spiritual"], note: "A lake town of ghats and temples to the sage Kapil Muni, about 50 km away, busy during the Kartik fair." }
    ],
    wiki: "Junagarh Fort"
  },

  {
    id: "mount-abu",
    name: "Mount Abu",
    native: "माउंट आबू",
    state: "rajasthan",
    lat: 24.5926, lng: 72.7156,
    idealDays: 2,
    bestTime: "July to February",
    blurb: "Mount Abu is Rajasthan's only hill station, a green plateau in the Aravallis about 1,200 m up, where Gujarati families come to escape the heat. Most people come for Nakki Lake and Sunset Point, but the best reason to visit is the marble carving inside the Dilwara temples.",
    arrive: "Abu Road station is 28 km downhill, and the nearest airport is Udaipur's Maharana Pratap Airport, about 165 km away.",
    getAround: "Walk around Nakki Lake and the bazaar, and take a taxi or jeep for Dilwara, Achalgarh and Guru Shikhar.",
    attractions: [
      { name: "Dilwara Temples", hrs: 1.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Non-Jain visitors are let in from about noon, phones and cameras stay outside, and the ceiling of Luna Vasahi is the finest carving." },
      { name: "Nakki Lake", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Hire a pedal boat and look for Toad Rock on the hill above the water." },
      { name: "Toad Rock", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A short climb from the lake to a boulder shaped like a toad about to jump in." },
      { name: "Guru Shikhar", hrs: 1.5, slot: "morning", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "At 1,722 m it is the highest point in the Aravallis, with a small Dattatreya temple at the top of the steps." },
      { name: "Achalgarh Fort and Achaleshwar Mahadev", hrs: 1.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The temple worships a toe print said to be Shiva's, and three stone buffaloes stand by the tank below the fort." },
      { name: "Arbuda Devi Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Also called Adhar Devi; a few hundred steps lead up to a shrine inside a cleft in the rock." },
      { name: "Trevor's Tank", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A small reservoir in the forest about 5 km out, good for birds and, with luck, a crocodile on the bank." },
      { name: "Peace Park", hrs: 1, slot: "afternoon", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Gardens run by the Brahma Kumaris on the Guru Shikhar road, a quiet stop on the way back down." },
      { name: "Sunset Point", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "In season the crowd lines up an hour before sunset, so get there early for a spot on the rail." }
    ],
    food: [
      { name: "Rabri", where: "Stalls on the road around Nakki Lake", note: "Thick, slow-cooked sweet milk served cold in clay cups." },
      { name: "Gujarati thali", where: "Restaurants in the main bazaar", note: "Half the visitors are from Gujarat, so the thalis here lean sweet and keep coming." },
      { name: "Roasted corn", where: "Carts along Nakki Lake", note: "Rubbed with lime, salt and chilli, best on a cool monsoon evening." }
    ],
    experiences: [
      { name: "Meditation class with the Brahma Kumaris", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Mount Abu is their headquarters, and they run free introductory sessions for visitors." },
      { name: "Mount Abu Winter Festival", slot: "any", hrs: 3, tags: ["art"], note: "Held in late December, with folk music and dance by Nakki Lake." }
    ],
    dayTrips: [
      { name: "Ambaji", hrs: 6, tags: ["spiritual"], note: "A major Shakti Peeth just across the Gujarat border, about 45 km away; the shrine has a yantra, not an idol." }
    ],
    wiki: "Nakki Lake"
  },

  {
    id: "chittorgarh",
    name: "Chittorgarh",
    native: "चित्तौड़गढ़",
    state: "rajasthan",
    lat: 24.8887, lng: 74.6269,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Chittorgarh Fort covers a whole hilltop of about 700 acres and was the capital of Mewar until Akbar took it in 1568. It is remembered for three sieges and the jauhar of its women, and the stories of Padmini, Meera Bai and Rana Kumbha all play out inside its walls.",
    arrive: "Chittorgarh Junction is well connected by rail, and Udaipur's Maharana Pratap Airport is about 90 km away.",
    getAround: "Hire an auto or car for the loop road inside the fort, as the monuments are spread over several kilometres.",
    attractions: [
      { name: "Rana Kumbha Palace", hrs: 1, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Buy the fort ticket here; Udai Singh, who later founded Udaipur, was born in this palace." },
      { name: "Vijay Stambh", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Rana Kumbha's nine-storey tower of victory, carved inside and out; the narrow stairs are not always open." },
      { name: "Kirti Stambh", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An older, smaller tower dedicated to Adinath, the first Jain Tirthankara, covered in carved figures." },
      { name: "Kalika Mata Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built as a sun temple in the 8th century and later given over to Kali." },
      { name: "Padmini's Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A pavilion in a lotus pool, tied to the story of Alauddin Khilji seeing Padmini's reflection in a mirror." },
      { name: "Meera Temple and Kumbha Shyam Temple", hrs: 1, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Two temples in one courtyard, where Meera Bai is said to have sung to Krishna." },
      { name: "Gaumukh Kund", hrs: 0.5, slot: "afternoon", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A spring falls from a carved cow's mouth into a deep tank on the cliff edge; people feed the fish here." },
      { name: "Fateh Prakash Palace Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Sculpture, arms and paintings from around the fort, in a later palace built by Maharana Fateh Singh." },
      { name: "Light and sound show", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Held at Kumbha Palace after dark in Hindi and English; check which language runs first that evening." }
    ],
    food: [
      { name: "Dal baati churma", where: "Thali places in the town below the fort", note: "Ask for extra ghee poured over the baati, the way locals eat it." },
      { name: "Mirchi vada and kachori", where: "Breakfast stalls in the main market", note: "A whole green chilli stuffed with potato and fried in gram flour batter; eat it with chai." }
    ],
    experiences: [
      { name: "Dawn walk on the fort's loop road", slot: "morning", hrs: 3, tags: ["heritage", "nature"], note: "Before 8 am the road is quiet, and you can walk between the temples with only langurs for company." }
    ],
    dayTrips: [
      { name: "Sanwariya Seth Temple", hrs: 4, tags: ["spiritual"], note: "A Krishna temple at Mandaphiya, about 40 km away, where traders make the god a partner in their business." },
      { name: "Bassi", hrs: 4, tags: ["art"], note: "Craftsmen here, about 25 km out, paint kavad, the wooden storytelling shrines with folding doors." },
      { name: "Menal", hrs: 6, tags: ["nature", "heritage"], note: "Old Shiva temples beside a deep gorge and waterfall, about 90 km away and best after the monsoon." }
    ],
    wiki: "Chittor Fort"
  },

  {
    id: "bundi",
    name: "Bundi",
    native: "बूंदी",
    state: "rajasthan",
    lat: 25.4305, lng: 75.6499,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Bundi is a small town of blue houses and stepwells under a palace that seems to grow out of the hillside. It gets a fraction of Udaipur's visitors, and the Chitrashala murals inside the palace are some of the finest paintings in Rajasthan.",
    arrive: "Jaipur International Airport is about 210 km away, and Bundi has a small station, though Kota Junction, 36 km away, has far more trains.",
    getAround: "The old town is small enough to walk, so take an auto only for Kshar Bagh, Sukh Mahal and the lakes.",
    attractions: [
      { name: "Garh Palace", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Enter by the Hathi Pol, the elephant gate, and find the painted rooms of the Chhatra Mahal and Badal Mahal." },
      { name: "Chitrashala", hrs: 1, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Rooms around a garden courtyard covered in blue and green murals of Krishna, Radha and court life." },
      { name: "Taragarh Fort", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A steep climb above the palace past plenty of monkeys; carry a stick and keep food out of sight." },
      { name: "Raniji ki Baori", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A deep stepwell built by a queen in 1699, with carved elephants and arches over the steps." },
      { name: "Nagar Sagar Kund", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Twin stepwells right in the market, easy to miss behind the stalls." },
      { name: "Dabhai Kund", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Also called Jail Kund, a big stepped tank whose flights of steps make neat geometric patterns." },
      { name: "Chaurasi Khambon ki Chhatri", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A cenotaph on 84 pillars from the 1680s, with a Shiva lingam in the middle." },
      { name: "Sukh Mahal and Jait Sagar", hrs: 1, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Rudyard Kipling stayed in this small summer palace on the lake, and locals will tell you he started Kim here." },
      { name: "Kshar Bagh", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Rows of carved royal cenotaphs in a walled garden near Jait Sagar." }
    ],
    food: [
      { name: "Rooftop Rajasthani dinner", where: "Guesthouses below the palace", note: "Most cook a simple dal, sabzi and roti dinner with a view of the lit-up palace." },
      { name: "Kachori with kadhi", where: "Morning stalls in the old market", note: "Get there early, as the hot batch is often gone by ten." }
    ],
    experiences: [
      { name: "Morning walk through the old town lanes", slot: "morning", hrs: 2, tags: ["heritage"], note: "Walk the blue-washed lanes below the palace while people fill water and open their shops." },
      { name: "Bundi Utsav", slot: "any", hrs: 3, tags: ["art"], note: "A festival in October or November with folk music, crafts and a procession through the old town." }
    ],
    dayTrips: [
      { name: "Bhimlat Falls", hrs: 4, tags: ["nature"], note: "A waterfall about 35 km out, worth it only during and just after the monsoon." },
      { name: "Kota", hrs: 6, tags: ["heritage"], note: "36 km away, for the Garh Palace museum and the Chambal riverfront." }
    ],
    wiki: "Taragarh Fort, Bundi"
  },

  {
    id: "ranthambore",
    name: "Ranthambore (Sawai Madhopur)",
    native: "रणथंभौर",
    state: "rajasthan",
    lat: 26.0200, lng: 76.3500,
    idealDays: 2,
    bestTime: "October to April; the core safari zones close from July to September",
    blurb: "Ranthambore is one of the best places in India to see a wild tiger, a dry forest of dhok trees, lakes and ruined pavilions. A thousand-year-old fort stands on a hill inside the park, and Sawai Madhopur town is the base for safaris and stays.",
    arrive: "Sawai Madhopur Junction is on the Delhi to Mumbai line, and Jaipur International Airport is about 170 km away.",
    getAround: "The safari gypsy or canter picks you up from your hotel, and the hotel can arrange autos or a car for everything else.",
    attractions: [
      { name: "Morning safari by gypsy", hrs: 3.5, slot: "morning", tags: ["wildlife"], cost: 1500, closed: null, note: "Book on the Rajasthan forest department site as soon as dates open, because the six-seat gypsies sell out first." },
      { name: "Afternoon safari by canter", hrs: 3.5, slot: "afternoon", tags: ["wildlife"], cost: 1100, closed: null, note: "The 20-seat canter is cheaper and easier to get, but noisier, so expect more birds and deer than tigers." },
      { name: "Ranthambore Fort", hrs: 2.5, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "You don't need a safari ticket to climb the fort, and the walls look down over the park's lakes." },
      { name: "Trinetra Ganesh Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Inside the fort; people post wedding invitations to this Ganesh, and Wednesdays are crowded." },
      { name: "Surwal Lake", hrs: 1.5, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A shallow lake outside town where storks and other waterbirds gather in winter." },
      { name: "Dastkar Ranthambore", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "A crafts centre where women from nearby villages sell block prints, patchwork and quilts at fixed prices." },
      { name: "Ranthambhore School of Art", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Local painters sell tiger paintings here, and the school ties its work to conservation." },
      { name: "Rajiv Gandhi Regional Museum of Natural History", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A good stop between safaris, with galleries on the plants and animals of western India." }
    ],
    food: [
      { name: "Guavas", where: "Roadside carts in Sawai Madhopur in winter", note: "The district is known for its guavas; have them sliced with chaat masala." },
      { name: "Laal maas", where: "Hotel kitchens", note: "Ask a day ahead, as many lodges will make a proper Rajasthani mutton curry on request." }
    ],
    experiences: [
      { name: "Walk in the guava orchards", slot: "morning", hrs: 2, tags: ["nature", "food"], note: "From November to February the orchards on the edge of town are full of fruit, and growers sell straight from the trees." }
    ],
    dayTrips: [
      { name: "Khandar Fort", hrs: 5, tags: ["heritage"], note: "A quiet hill fort about 40 km east that very few visitors reach." },
      { name: "Chambal boat ride at Palighat", hrs: 6, tags: ["wildlife", "nature"], note: "Gharials, crocodiles and river birds on the Chambal; go in winter." }
    ],
    wiki: "Ranthambore Fort"
  },

  {
    id: "kumbhalgarh",
    name: "Kumbhalgarh and Ranakpur",
    native: "कुंभलगढ़",
    state: "rajasthan",
    lat: 25.1528, lng: 73.5870,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kumbhalgarh is a 15th-century Mewar fort high in the Aravallis, its wall running some 36 km over the hills. An hour south through the forest, the marble Jain temple at Ranakpur is known for its 1,444 carved pillars, no two of them alike.",
    arrive: "Udaipur has the nearest airport and main railway station, about 85 to 100 km away, while Falna station is closest to Ranakpur.",
    getAround: "Hire a car from Udaipur for both places, since buses are rare and Ranakpur is about 50 km from the fort.",
    attractions: [
      { name: "Kumbhalgarh Fort", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Enter by Ram Pol and climb to Badal Mahal at the top for the view over the Aravallis toward Marwar." },
      { name: "Walk on the fort wall", hrs: 2, slot: "afternoon", tags: ["heritage", "adventure"], cost: 0, closed: null, note: "The wall is wide enough for several horses side by side; walk a stretch of it from near the main gate." },
      { name: "Neelkanth Mahadev Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "One of the many temples inside the walls, with a tall black lingam in a pillared hall." },
      { name: "Kumbhalgarh Wildlife Sanctuary", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "Leopards, wolves and sloth bears live here, though sightings are rarer than in a tiger reserve; book a jeep through your hotel." },
      { name: "Ranakpur Jain Temple", hrs: 2, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Non-Jains can go in from noon to 5 pm; wear long clothes and leave anything leather at the gate." },
      { name: "Surya Narayan Temple, Ranakpur", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A short walk from the Jain complex, with the sun god carved riding a chariot of seven horses." },
      { name: "Muchhal Mahavir Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Jain temple near Ghanerao, inside the sanctuary, where the image of Mahavir has a moustache." },
      { name: "Parshuram Mahadev Temple", hrs: 3, slot: "morning", tags: ["spiritual", "adventure"], cost: 0, closed: null, note: "A cave shrine to Shiva in the hills between Kumbhalgarh and Ranakpur, reached on foot by a long flight of steps." },
      { name: "Light and sound show", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "It runs at the fort after sunset, and the walls are lit up, so stay for the view even if you skip the show." }
    ],
    food: [
      { name: "Dal baati and gatte ki sabzi", where: "Dhabas on the Kelwara road below the fort", note: "Choices are limited here, so eat at your hotel or one of these dhabas." },
      { name: "Jain bhojanshala meal", where: "The dining hall at Ranakpur temple", note: "Simple food with no onion or garlic, served only before sunset." }
    ],
    experiences: [
      { name: "Kumbhalgarh Festival", slot: "any", hrs: 3, tags: ["art", "heritage"], note: "Held each December, with folk music and dance performed inside the fort." }
    ],
    dayTrips: [
      { name: "Haldighati", hrs: 5, tags: ["heritage"], note: "The 1576 battlefield of Maharana Pratap and Akbar's army, with a museum and a memorial to his horse Chetak." },
      { name: "Nathdwara", hrs: 4, tags: ["spiritual"], note: "Shrinathji's temple opens only for set darshan times, so check them before you leave." },
      { name: "Jawai", hrs: 8, tags: ["wildlife"], note: "Leopards live among the granite hills near Jawai dam, about two hours' drive away; book a jeep through a camp there." }
    ],
    wiki: "Kumbhalgarh"
  },

  {
    id: "shekhawati",
    name: "Shekhawati (Mandawa and Nawalgarh)",
    native: "शेखावाटी",
    state: "rajasthan",
    lat: 28.0554, lng: 75.1499,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Shekhawati is a region of small market towns whose merchant families, grown rich in Calcutta and Bombay, covered their havelis in frescoes between about 1830 and 1930. The paintings show gods and heroes next to trains, cars and Englishmen, and Mandawa and Nawalgarh make the easiest bases.",
    arrive: "Jaipur International Airport is about 170 km away, and Nawalgarh and Jhunjhunu stations have trains from Jaipur and Delhi.",
    getAround: "Walk the haveli lanes in each town, and hire a car for the hops between Mandawa, Nawalgarh, Fatehpur and Mahansar.",
    attractions: [
      { name: "Dr Ramnath A Podar Haveli Museum, Nawalgarh", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The best restored haveli in the region, with rooms on Rajasthani dress, weddings and puppets." },
      { name: "Morarka Haveli Museum, Nawalgarh", hrs: 1, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Its painted courtyards are well kept, with scenes from the Ramayana among the frescoes." },
      { name: "Dundlod Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A small fort between Nawalgarh and Mandawa, with a hall full of portraits and old furniture." },
      { name: "Le Prince Haveli, Fatehpur", hrs: 1.5, slot: "morning", tags: ["art", "heritage"], cost: 0, closed: null, note: "Restored by the French artist Nadine Le Prince, it is now a cultural centre with artists in residence." },
      { name: "Murmuria Haveli, Mandawa", hrs: 0.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Look for the painting of Nehru on horseback holding the Indian flag." },
      { name: "Jhunjhunwala Haveli, Mandawa", hrs: 0.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Pay the small fee to see the room upstairs painted in gold." },
      { name: "Castle Mandawa", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The town's 18th-century fort is now a hotel, and non-guests can usually come in for tea or lunch." },
      { name: "Sone Chandi ki Haveli, Mahansar", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "One room here is painted in gold and silver, with scenes from the lives of Rama and Krishna." },
      { name: "Khetri Mahal, Jhunjhunu", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A 1770s wind palace with open arches instead of doors and ramps instead of stairs, so the air moves through." }
    ],
    food: [
      { name: "Ker sangri with bajra roti", where: "Haveli hotels and dhabas in Mandawa", note: "The desert staple, with garlic chutney and a glass of chhaas." },
      { name: "Chirawa peda", where: "Sweet shops in Chirawa and Jhunjhunu", note: "Dense brown milk pedas from Chirawa town, carried as gifts all over the region." }
    ],
    experiences: [
      { name: "Haveli walk with a local guide", slot: "morning", hrs: 2.5, tags: ["heritage", "art"], note: "A guide gets doors opened that you would walk straight past, and tells you which painting shows which story." },
      { name: "Camel cart to the dunes", slot: "evening", hrs: 2, tags: ["nature", "adventure"], note: "Several haveli hotels in Mandawa run camel carts to the sand dunes at the edge of town for sunset." }
    ],
    dayTrips: [
      { name: "Ramgarh Shekhawati", hrs: 5, tags: ["heritage", "art"], note: "Built by the Poddar family, with painted chhatris and dozens of havelis, many of them shut and decaying." },
      { name: "Lohargal", hrs: 5, tags: ["spiritual", "nature"], note: "A pilgrim spot in the hills where the Pandavas are said to have bathed, with a tank fed by a spring." }
    ],
    wiki: "Shekhawati"
  },

  {
    id: "kota",
    name: "Kota",
    native: "कोटा",
    state: "rajasthan",
    lat: 25.2138, lng: 75.8648,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kota is better known today for its coaching institutes, but the old city on the Chambal has a palace full of Kota school paintings and a long new riverfront. It is also the home of Kota Doria, the light checked cotton woven in nearby Kaithoon.",
    arrive: "Kota Junction is on the main Delhi to Mumbai line, and the nearest airport with regular flights is Jaipur, about 250 km away.",
    getAround: "Autos and app cabs work well, and the Garh Palace, Kishore Sagar and the riverfront are close enough to do together.",
    attractions: [
      { name: "Garh Palace and Rao Madho Singh Museum", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The Bada Mahal has some of the best Kota school murals, full of hunting scenes in the forests around the city." },
      { name: "Kansua Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "An old Shiva temple on the edge of the city, with a four-faced lingam and an 8th-century inscription." },
      { name: "Jag Mandir, Kishore Sagar", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A red sandstone pavilion in the middle of the lake, built in 1740 and best seen from the bank." },
      { name: "Seven Wonders Park", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Small copies of the Taj Mahal, Eiffel Tower and other wonders beside Kishore Sagar; fun with children." },
      { name: "Government Museum, Brij Vilas", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Sculpture from Baroli and other old temples in the region, near Kishore Sagar." },
      { name: "Chambal Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A riverside garden with boat rides on the Chambal, good for an easy hour." },
      { name: "Chambal Riverfront", hrs: 2, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A long promenade of themed ghats on both banks; come for sunset and stay until the lights come on." },
      { name: "Garadia Mahadev", hrs: 1.5, slot: "evening", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "A Shiva temple on a cliff about 25 km out, above a horseshoe bend in the Chambal that glows at sunset." }
    ],
    food: [
      { name: "Kota kachori", where: "Kachori stalls across the old city", note: "A spicy moong dal kachori that the city's students practically live on." },
      { name: "Student street food", where: "Talwandi and Rajeev Gandhi Nagar", note: "Cheap, quick plates of pav bhaji, rolls and momos, made for coaching students between classes." }
    ],
    experiences: [
      { name: "Kota Doria weaving at Kaithoon", slot: "morning", hrs: 3, tags: ["art", "markets"], note: "Weavers about 15 km out work the fine checked cotton on pit looms, and you can buy straight from them." },
      { name: "Kota Dussehra Mela", slot: "evening", hrs: 3, tags: ["art", "markets"], note: "A fair that runs for weeks around Dussehra, with huge Ravan effigies burnt on the main night." }
    ],
    dayTrips: [
      { name: "Baroli Temples", hrs: 5, tags: ["heritage", "spiritual"], note: "Temples from around the 10th century near Rawatbhata, about 50 km away, with fine carving on the Ghateshwar temple." },
      { name: "Bundi", hrs: 6, tags: ["heritage", "art"], note: "36 km away, for the palace murals, Taragarh and the stepwells." },
      { name: "Gagron Fort, Jhalawar", hrs: 7, tags: ["heritage"], note: "A water fort with rivers on three sides, about 90 km south." }
    ],
    wiki: "City Palace, Kota"
  },

  {
    id: "alwar",
    name: "Alwar and Sariska",
    native: "अलवर",
    state: "rajasthan",
    lat: 27.5530, lng: 76.6346,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Alwar is an old princely capital in the Aravalli hills, with a hill fort, a palace beside a tank and very few tourists. Sariska Tiger Reserve begins about 35 km south, and Bhangarh, the ruin everyone calls haunted, is a drive further on.",
    arrive: "Alwar Junction has fast trains from Delhi, and Delhi's Indira Gandhi International Airport is about 150 km away.",
    getAround: "Autos cover the town, but book a car for Bala Quila, Siliserh, Sariska and Bhangarh.",
    attractions: [
      { name: "Bala Quila", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The road climbs through forest to a long wall on the ridge, with the whole town spread out below." },
      { name: "City Palace and Government Museum", hrs: 1.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Government offices fill most of the palace, but the museum upstairs holds Alwar school miniatures and old manuscripts." },
      { name: "Moosi Maharani ki Chhatri", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A two-storey cenotaph in red sandstone and marble behind the palace, with faded paintings on its ceiling." },
      { name: "Sagar tank", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A neat stepped tank ringed by small pavilions, just behind the City Palace." },
      { name: "Company Bagh", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "An old garden with a cool shade house called the Shimla, built for the hot months." },
      { name: "Sariska Tiger Reserve safari", hrs: 3.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "Tigers were wiped out here by 2005 and brought back from Ranthambore; book a gypsy online or at the main gate." },
      { name: "Neelkanth Temples", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Ruined temples from about the 10th century on a plateau inside Sariska, reached by a rough road." },
      { name: "Pandupol Hanuman Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A temple inside the reserve with Hanuman shown lying down; private vehicles are usually allowed only on Tuesdays and Saturdays." },
      { name: "Siliserh Lake", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A lake about 13 km out with an 1845 palace on the bank, now a state-run hotel; good for a sunset drink." }
    ],
    food: [
      { name: "Alwar ka mawa (milk cake)", where: "Baba Thakur Das and Sons, the shop that claims to have created it", note: "A grainy brown milk cake; buy it fresh, it keeps about a week." },
      { name: "Kachori and jalebi", where: "Breakfast stalls around Hope Circus", note: "The town's central square, busiest between 8 and 10 am." }
    ],
    experiences: [
      { name: "Matsya Festival", slot: "any", hrs: 3, tags: ["art"], note: "Alwar's own festival in late November, with folk dance, music and a crafts fair." }
    ],
    dayTrips: [
      { name: "Bhangarh Fort", hrs: 6, tags: ["heritage"], note: "A ruined 17th-century town about 85 km away; the ASI shuts it at sunset, and the ghost stories keep the crowds coming." },
      { name: "Neemrana Fort-Palace", hrs: 5, tags: ["heritage", "adventure"], note: "A 15th-century hill fort turned hotel, about 75 km north; day visitors can book lunch or the zipline." }
    ],
    wiki: "Bala Quila"
  },

  {
    id: "bharatpur",
    name: "Bharatpur",
    native: "भरतपुर",
    state: "rajasthan",
    lat: 27.2152, lng: 77.4930,
    idealDays: 2,
    bestTime: "October to March, when the migrant birds are in",
    blurb: "Bharatpur is the gateway to Keoladeo, a wetland made by a maharaja for duck shoots that is now one of Asia's great bird reserves. The town also holds Lohagarh, the mud-walled fort that held out against a British siege in 1805.",
    arrive: "Bharatpur Junction is on the Delhi to Mumbai line, and Agra Airport is about 55 km away, though most people fly into Delhi.",
    getAround: "Bicycles and cycle-rickshaws are the way to see Keoladeo, and autos cover the town.",
    attractions: [
      { name: "Keoladeo National Park", hrs: 4, slot: "morning", tags: ["wildlife", "nature"], cost: 75, closed: null, note: "Hire one of the licensed cycle-rickshaw pullers, who double as guides and often carry binoculars." },
      { name: "Salim Ali Interpretation Centre", hrs: 0.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A quick introduction to the 370-odd bird species recorded in the park." },
      { name: "Keoladeo Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The small Shiva temple deep inside the park that gave Keoladeo its name." },
      { name: "Lohagarh Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Its thick mud walls soaked up British cannon fire in 1805, and the Jawahar Burj and Fateh Burj mark the Jat victories." },
      { name: "Government Museum, Lohagarh", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Inside the fort, with sculpture found around Bharatpur and old weapons of the Jat rulers." },
      { name: "Ganga Mandir", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A big sandstone temple to the river goddess Ganga, built over many decades from the 1840s." },
      { name: "Laxman Mandir", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A small, finely carved temple to Lakshman, the family deity of the Bharatpur rulers." }
    ],
    food: [
      { name: "Kachori and aloo sabzi", where: "Breakfast stalls near the park gate", note: "Eat after the dawn round of the park, when the stalls are busiest." },
      { name: "Chai before dawn", where: "Tea stalls at the Keoladeo gate", note: "They open early for birders, and there is little to buy once you are inside." }
    ],
    experiences: [
      { name: "Cycling in Keoladeo", slot: "morning", hrs: 3, tags: ["wildlife", "adventure"], note: "Hire a bicycle at the gate and ride the main road at your own pace, stopping where the photographers stop." }
    ],
    dayTrips: [
      { name: "Deeg Palace", hrs: 4, tags: ["heritage"], note: "The Jat rulers' water palace about 35 km away, with gardens and fountains that are switched on only on festival days." },
      { name: "Fatehpur Sikri", hrs: 5, tags: ["heritage"], note: "Akbar's capital is only about 25 km east, across the Uttar Pradesh border." },
      { name: "Bandh Baretha", hrs: 4, tags: ["wildlife", "nature"], note: "An old dam reservoir about 45 km away, with waterbirds and few visitors." }
    ],
    wiki: "Keoladeo National Park"
  },

  // Gujarat

  {
    id: "vadodara",
    name: "Vadodara",
    native: "વડોદરા",
    state: "gujarat",
    lat: 22.3072, lng: 73.1812,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Vadodara was the capital of the Gaekwads of Baroda, a Maratha family who filled the city with palaces, a museum and a fine arts faculty. It is a green, easy-going city, and its Navratri garba is one of the biggest in Gujarat.",
    arrive: "Vadodara Airport is about 6 km from the centre, and Vadodara Junction is on the main Mumbai to Delhi line.",
    getAround: "Autos are cheap and plentiful, and the palace, Sayaji Baug and the old city are all a short ride apart.",
    attractions: [
      { name: "Laxmi Vilas Palace", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 250, closed: "Monday", note: "Built in 1890 and said to be four times the size of Buckingham Palace; the audio guide comes with the ticket." },
      { name: "Maharaja Fateh Singh Museum", hrs: 1.5, slot: "morning", tags: ["art"], cost: 0, closed: "Monday", note: "In the palace grounds, with many paintings by Raja Ravi Varma, who worked for the Gaekwads." },
      { name: "Aurobindo Ashram", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Sri Aurobindo lived in this house while working for the Baroda state; the reading room is quiet." },
      { name: "Baroda Museum and Picture Gallery", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Inside Sayaji Baug, with an Egyptian mummy and the skeleton of a blue whale." },
      { name: "Sayaji Baug", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A huge park with a toy train, a zoo and a planetarium, full of walkers morning and evening." },
      { name: "Kirti Mandir", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The Gaekwad family memorial, with murals by Nandalal Bose inside." },
      { name: "EME Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A Shiva temple clad in aluminium sheets, built by the Army's engineers inside the cantonment." },
      { name: "Tambekar Wada", hrs: 0.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "A wooden Maratha house with 19th-century murals of the Mahabharata and old battles; check it is open before you go." },
      { name: "Mandvi Gate and the old city", hrs: 1.5, slot: "afternoon", tags: ["heritage", "markets"], cost: 0, closed: null, note: "Start at the old gate in the middle of the market and walk on to the Nyay Mandir court building." },
      { name: "Sursagar Lake", hrs: 1, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A tall gold-coated statue of Shiva stands in the lake and is lit up after dark." }
    ],
    food: [
      { name: "Sev usal", where: "Old stalls around Mandvi and Raopura", note: "A spicy pea curry buried under sev and eaten with pav, Vadodara's own breakfast." },
      { name: "Lilo chevdo", where: "Farsan shops across the city", note: "A green, sweet and spicy chevdo; buy a box to carry home." },
      { name: "Pedas", where: "Duliram Pedawala", note: "An old peda shop; try the plain kesar peda first." }
    ],
    experiences: [
      { name: "Navratri garba", slot: "evening", hrs: 3, tags: ["art"], note: "The big garba grounds draw tens of thousands, so buy passes early or join a smaller society garba." }
    ],
    dayTrips: [
      { name: "Champaner-Pavagadh", hrs: 8, tags: ["heritage", "spiritual"], note: "About 50 km away, with the old mosques on the plain and the Kalika Mata temple on the hill above." },
      { name: "Statue of Unity, Ekta Nagar", hrs: 9, tags: ["heritage"], note: "About 90 km away; it is shut on Mondays." },
      { name: "Dabhoi", hrs: 4, tags: ["heritage"], note: "An old walled town about 30 km away whose Hira Bhagol gate is covered in 13th-century carving." }
    ],
    wiki: "Laxmi Vilas Palace, Vadodara"
  },

  {
    id: "champaner",
    name: "Champaner-Pavagadh",
    native: "ચાંપાનેર",
    state: "gujarat",
    lat: 22.4859, lng: 73.5353,
    idealDays: 2,
    bestTime: "July to February",
    blurb: "Champaner was Sultan Mahmud Begada's capital in the late 1400s and was abandoned soon after, leaving its stone mosques standing in the scrub. Above it rises Pavagadh hill, topped by the Kalika Mata temple, and the whole site is a UNESCO World Heritage Site.",
    arrive: "Vadodara Airport is about 50 km away, and Vadodara Junction is the practical railway station, though a few trains stop at Champaner Road.",
    getAround: "Hire a car from Vadodara or Halol to move between the mosques, and take the ropeway or walk up Pavagadh from Machi.",
    attractions: [
      { name: "Jama Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 40, closed: null, note: "Finished in 1513, with two minarets, 172 pillars and windows of carved stone lattice." },
      { name: "Saher ki Masjid", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The sultan's private mosque, inside the royal enclosure near the citadel walls." },
      { name: "Kevda Masjid", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Walk across to its cenotaph nearby, which has fine carving on the dome." },
      { name: "Kalika Mata Temple", hrs: 3, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Take the ropeway from Machi and climb the last stretch of steps; the temple got a new gold-topped spire in 2022." },
      { name: "Jain temples on Pavagadh", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A group of Digambar Jain temples near the top of the hill path, old and rebuilt side by side." },
      { name: "Nagina Masjid", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A white stone mosque set apart from the others, with a finely carved cenotaph beside it." },
      { name: "Helical Stepwell", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A rare stepwell whose stairs spiral down around the inside wall instead of running straight." },
      { name: "Sat Kaman", hrs: 0.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A row of stone arches on the edge of the Pavagadh cliff, with a long view over the plain." }
    ],
    food: [
      { name: "Gujarati thali", where: "Small eateries at Machi", note: "Dal, rice, shaak and rotli, served all day to pilgrims." },
      { name: "Dal vada and chai", where: "Stalls along the steps above Machi", note: "Fried moong dal vadas make a good stop halfway up the hill." }
    ],
    experiences: [
      { name: "Climb Pavagadh on foot at dawn", slot: "morning", hrs: 3, tags: ["spiritual", "adventure"], note: "The steps from Machi take about an hour and a half; start before the heat and the crowds." },
      { name: "Navratri at Pavagadh", slot: "any", hrs: 4, tags: ["spiritual"], note: "Lakhs of devotees climb to Kalika Mata during the nine nights, so come another time if you want quiet." }
    ],
    dayTrips: [
      { name: "Jambughoda Wildlife Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "Dry forest and reservoirs to the east; Jambughoda Palace, a heritage stay, can arrange walks." },
      { name: "Vadodara", hrs: 7, tags: ["heritage", "art"], note: "About 50 km away, for Laxmi Vilas Palace and the Baroda Museum." }
    ],
    wiki: "Champaner-Pavagadh Archaeological Park"
  },

  {
    id: "patan",
    name: "Patan",
    native: "પાટણ",
    state: "gujarat",
    lat: 23.8493, lng: 72.1266,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Patan was the capital of Gujarat for some six centuries before Ahmedabad, and its queen's stepwell, Rani ki Vav, is the finest in India. The town is also the home of double ikat Patola silk, still woven by hand by a few Salvi families.",
    arrive: "Ahmedabad's Sardar Vallabhbhai Patel International Airport is about 130 km away, and Patan has a small station, though Mehsana Junction has more trains.",
    getAround: "Hire a car for Rani ki Vav and Modhera, and walk or take autos through the old town.",
    attractions: [
      { name: "Rani ki Vav", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 40, closed: null, note: "Seven levels deep and lined with hundreds of sculptures, it lay under silt for centuries; it is the stepwell on the ₹100 note." },
      { name: "Sahastralinga Talav", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A short walk from Rani ki Vav, the ruins of a huge tank once ringed by a thousand Shiva shrines." },
      { name: "Patan Patola Heritage Museum", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Run by a Salvi weaving family; watch the double ikat loom, where one sari can take months." },
      { name: "Hemchandracharya Jain Gyan Mandir", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A library of old palm-leaf and paper manuscripts; ask politely and you may be shown a few." },
      { name: "Panchasara Parshvanath Jain Derasar", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A large white marble Jain temple in the old town, with carved domes inside." },
      { name: "Old city pols", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The old lanes still have carved wooden houses and tall chabutro bird feeders in the squares." },
      { name: "Khan Sarovar", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A big stone-lined reservoir just outside the old town walls." }
    ],
    food: [
      { name: "Devda", where: "Sweet shops in the old town", note: "Patan's own sweet, fried dough soaked in syrup and topped with dry fruit." },
      { name: "Gujarati thali", where: "Thali restaurants in town", note: "Sweet dal, kadhi, khichdi and buttermilk, eaten without hurry." }
    ],
    experiences: [
      { name: "Modhera Dance Festival", slot: "evening", hrs: 2, tags: ["art"], note: "Classical dancers perform in front of the floodlit Sun Temple for a few nights in January, after Uttarayan." }
    ],
    dayTrips: [
      { name: "Modhera Sun Temple", hrs: 4, tags: ["heritage", "art"], note: "About 35 km south; built around 1026, its stepped tank holds over a hundred small shrines, and a light show runs after dark." },
      { name: "Vadnagar", hrs: 5, tags: ["heritage"], note: "An old town about 55 km away with the twin Kirti Toran arches and the Hatkeshwar temple." },
      { name: "Taranga", hrs: 6, tags: ["spiritual", "nature"], note: "A 12th-century Jain temple to Ajitnath on a rocky hill, built by King Kumarapala." }
    ],
    wiki: "Rani ki vav"
  },

  {
    id: "somnath",
    name: "Somnath",
    native: "સોમનાથ",
    state: "gujarat",
    lat: 20.8880, lng: 70.4012,
    idealDays: 1,
    bestTime: "October to March",
    blurb: "Somnath is the first of the twelve jyotirlingas, a temple on the Arabian Sea shore that has been destroyed and rebuilt many times. The present temple was finished in 1951, and the town of Prabhas Patan around it is full of places tied to Krishna's last days.",
    arrive: "Somnath and Veraval stations are close by, and Keshod Airport, about 50 km away, is the nearest with flights.",
    getAround: "The temple, beach and Triveni ghat are walkable, and an auto covers Bhalka Tirth and Dehotsarg.",
    attractions: [
      { name: "Somnath Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Phones, cameras and bags go in the free cloakroom; aarti is at 7 am, noon and 7 pm." },
      { name: "Triveni Sangam", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Where the Hiran, Kapila and Saraswati meet the sea; pilgrims bathe here before going to the temple." },
      { name: "Baan Stambh", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An arrow-topped pillar in the temple grounds whose inscription says there is no land between here and the South Pole." },
      { name: "Ahilyabai Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The older Somnath temple built by Queen Ahilyabai Holkar in 1783, a short walk from the main shrine." },
      { name: "Bhalka Tirth", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "The spot where a hunter's arrow is said to have struck Krishna, about 5 km toward Veraval." },
      { name: "Dehotsarg and Gita Mandir", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "By the Hiran river, where Krishna is believed to have left his body; the Gita is carved on the temple's walls." },
      { name: "Prabhas Patan Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Carved pieces from the older temples that once stood on this site." },
      { name: "Sea walkway behind the temple", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Good at sunset, but the sea here is rough, so don't go in." },
      { name: "Sound and light show", hrs: 1, slot: "evening", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The story of the temple is projected on its walls after the evening aarti; buy tickets at the counter near the gate." }
    ],
    food: [
      { name: "Kathiyawadi thali", where: "Thali restaurants on the temple road", note: "Bajra rotla, sev tameta, kadhi and plenty of garlic chutney." },
      { name: "Fried pomfret", where: "Small eateries in Veraval", note: "Veraval, 7 km away, is one of Gujarat's biggest fishing ports, so the fish is fresh." }
    ],
    experiences: [
      { name: "Evening aarti at Somnath", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Join the 7 pm aarti, then stay for the sound and light show." },
      { name: "Kartik Purnima fair", slot: "any", hrs: 3, tags: ["spiritual", "markets"], note: "A fair of several days on the shore around Kartik Purnima, in October or November." }
    ],
    dayTrips: [
      { name: "Sasan Gir", hrs: 8, tags: ["wildlife"], note: "About 45 km away; book the lion safari permit well ahead." },
      { name: "Diu", hrs: 8, tags: ["beach", "heritage"], note: "About 85 km east, for the Portuguese fort, churches and Nagoa beach." },
      { name: "Tulsishyam", hrs: 6, tags: ["spiritual", "nature"], note: "Hot springs and a Krishna temple deep in the Gir forest." }
    ],
    wiki: "Somnath temple"
  },

  {
    id: "dwarka",
    name: "Dwarka",
    native: "દ્વારકા",
    state: "gujarat",
    lat: 22.2394, lng: 68.9678,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Dwarka is Krishna's city on the western tip of Saurashtra, one of the four Char Dham pilgrimages and busy with pilgrims all year. The Dwarkadhish temple stands over the Gomti creek, and the outer temples and the island of Bet Dwarka make up the rest of the circuit.",
    arrive: "Dwarka has its own station on the line from Ahmedabad and Rajkot, and the nearest airports are Porbandar, about 100 km away, and Jamnagar, about 130 km.",
    getAround: "Walk around the main temple, and take a shared jeep or hire an auto for Nageshwar, Rukmini temple and Bet Dwarka.",
    attractions: [
      { name: "Dwarkadhish Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Phones are not allowed inside; watch for the flag on the spire, which is changed several times a day." },
      { name: "Gomti Ghat", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Steps lead down from the temple's Swarg Dwar to where the Gomti meets the sea." },
      { name: "Rukmini Devi Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "About 2 km out of town, with carved walls; the priest tells the story of why Rukmini lives apart from Krishna." },
      { name: "Nageshwar Jyotirlinga", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 17 km away on the Bet Dwarka road, with a giant seated Shiva in the garden." },
      { name: "Bet Dwarka", hrs: 3, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Cross the Sudarshan Setu bridge, opened in 2024, instead of taking the old ferry from Okha." },
      { name: "Sudama Setu", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A footbridge over the Gomti with a good view back to the temple spire." },
      { name: "Gopi Talav", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A pond on the Nageshwar road known for its yellow gopi chandan clay." },
      { name: "Shivrajpur Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A Blue Flag beach about 12 km north, cleaner and calmer than the town shore." },
      { name: "Bhadkeshwar Mahadev Temple", hrs: 1, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A small Shiva temple on a rock in the sea, cut off at high tide; watch the sunset from the shore beside it." }
    ],
    food: [
      { name: "Kathiyawadi thali", where: "Restaurants near the temple", note: "Rotla, kadhi, khichdi and sev tameta, with chhaas to finish." },
      { name: "Gathiya and jalebi", where: "Farsan stalls in the main bazaar", note: "The Saurashtra breakfast, with fried green chillies and papaya sambharo on the side." }
    ],
    experiences: [
      { name: "Evening aarti at Dwarkadhish", slot: "evening", hrs: 1, tags: ["spiritual"], note: "The temple fills up for the evening aarti, so arrive early to get near the front." },
      { name: "Janmashtami in Dwarka", slot: "any", hrs: 3, tags: ["spiritual"], note: "Krishna's birthday in August or September brings huge crowds and a midnight celebration." }
    ],
    dayTrips: [
      { name: "Porbandar", hrs: 7, tags: ["heritage"], note: "Gandhi's birthplace, about 100 km down the coast; Kirti Mandir is built around the house where he was born." },
      { name: "Jamnagar", hrs: 8, tags: ["heritage", "spiritual"], note: "Lakhota Lake and the Bala Hanuman temple, where a chant of Ram's name has run without a break since 1964." }
    ],
    wiki: "Dwarkadhish Temple"
  },

  {
    id: "sasan-gir",
    name: "Sasan Gir",
    native: "સાસણ ગીર",
    state: "gujarat",
    lat: 21.1700, lng: 70.5967,
    idealDays: 2,
    bestTime: "December to March; the main park is shut from mid-June to mid-October",
    blurb: "Gir is the last home of the Asiatic lion, and Sasan is the village at its edge where the safaris start. The forest is dry teak and scrub, also home to leopards, deer and crocodiles, and Maldhari herders still live inside it with their buffaloes.",
    arrive: "Junagadh station is about 60 km away, and the nearest airports are Keshod and Rajkot.",
    getAround: "Your hotel can arrange a car, but safaris must use the forest department's gypsies, booked online.",
    attractions: [
      { name: "Gir Jungle Trail safari", hrs: 3, slot: "morning", tags: ["wildlife"], cost: 600, closed: null, note: "Book permits on the official Gir lion site as soon as they open; the morning slot usually sees the most lions." },
      { name: "Kamleshwar Dam", hrs: 1, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A reservoir deep in the park full of mugger crocodiles, reached only on some safari routes." },
      { name: "Kesar mango orchards, Talala", hrs: 1.5, slot: "morning", tags: ["food", "nature"], cost: 0, closed: null, note: "Gir's Kesar mangoes ripen in May and June, and farms around Talala sell boxes straight off the trees." },
      { name: "Devalia Safari Park", hrs: 1.5, slot: "afternoon", tags: ["wildlife"], cost: 150, closed: null, note: "The fenced Gir Interpretation Zone about 12 km from Sasan, open when the main park is shut, where the bus nearly always finds lions." },
      { name: "Crocodile breeding centre", hrs: 0.5, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Next to Sinh Sadan in Sasan; a short stop to see muggers of every size." },
      { name: "Jambur village", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Home of the Siddis, whose families came from East Africa centuries ago; ask ahead about a dhamal dance." }
    ],
    food: [
      { name: "Kathiyawadi thali", where: "Resort kitchens in Sasan", note: "Bajra rotla, ringan no olo and kadhi, often cooked on wood." },
      { name: "Aamras", where: "Farms and stalls around Talala in May and June", note: "Kesar mango pulp eaten with puri, the summer meal of Saurashtra." }
    ],
    experiences: [
      { name: "Siddi dhamal dance", slot: "evening", hrs: 1.5, tags: ["art"], note: "Some resorts host Siddi drummers and dancers in the evening, a tradition with Sufi roots and East African rhythms." }
    ],
    dayTrips: [
      { name: "Ambardi Safari Park", hrs: 5, tags: ["wildlife"], note: "Another fenced lion zone near Dhari, about two hours east, quieter than Devalia." },
      { name: "Somnath", hrs: 6, tags: ["spiritual"], note: "About 45 km away; time it for the 7 pm aarti." },
      { name: "Junagadh", hrs: 7, tags: ["heritage", "spiritual"], note: "Uparkot Fort and the Girnar ropeway, about 60 km north." },
      { name: "Tulsishyam", hrs: 5, tags: ["spiritual", "nature"], note: "Hot springs and a Krishna temple inside the eastern part of the forest." }
    ],
    wiki: "Gir National Park"
  },

  {
    id: "junagadh",
    name: "Junagadh",
    native: "જૂનાગઢ",
    state: "gujarat",
    lat: 21.5222, lng: 70.4579,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Junagadh sits at the foot of Girnar, a sacred hill of Jain and Hindu temples reached by about 10,000 steps or a ropeway. The town has something from almost every age, from Ashoka's rock edicts and Buddhist caves to the Nawabs' onion-domed tombs.",
    arrive: "Junagadh Junction has trains from Ahmedabad and Rajkot, and Keshod Airport is about 40 km away.",
    getAround: "Autos cover the town, Uparkot and Bhavnath, where the Girnar steps and the ropeway both start.",
    attractions: [
      { name: "Uparkot Fort", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Recently restored, with a mosque, two stepwells and Buddhist caves inside its walls." },
      { name: "Adi Kadi Vav and Navghan Kuvo", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Two very different stepwells inside Uparkot, both cut straight down into the rock." },
      { name: "Uparkot Buddhist Caves", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A small two-storey monastery cut into the rock, with carved pillars and a water cistern." },
      { name: "Ashokan Rock Edicts", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A boulder on the Girnar road with Ashoka's edicts, and later inscriptions by Rudradaman and Skandagupta beside them." },
      { name: "Girnar climb", hrs: 4, slot: "morning", tags: ["spiritual", "adventure"], cost: 0, closed: null, note: "Start before 5 am to beat the heat; the Jain temples come first, and the Dattatreya peak is near the top." },
      { name: "Girnar Ropeway", hrs: 3, slot: "morning", tags: ["spiritual", "nature"], cost: 700, closed: null, note: "It runs from Bhavnath to the Amba Mata temple in under ten minutes; book online for weekends." },
      { name: "Damodar Kund", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A sacred tank at the foot of Girnar where pilgrims bathe before the climb." },
      { name: "Mahabat Maqbara", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Two ornate tombs from the 1890s side by side, with onion domes and minarets ringed by spiral stairs." },
      { name: "Sakkarbaug Zoo", hrs: 2, slot: "afternoon", tags: ["wildlife"], cost: 0, closed: null, note: "Gujarat's oldest zoo and a breeding centre for Asiatic lions." },
      { name: "Darbar Hall Museum", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The Nawabs' old darbar hall, with thrones, chandeliers and palanquins." }
    ],
    food: [
      { name: "Gathiya and jalebi", where: "Farsan shops in town", note: "Breakfast the Saurashtra way, with fried chillies on the side." },
      { name: "Kesar mangoes", where: "Fruit markets in May and June", note: "Junagadh district grows the Kesar, so buy it here by the box." },
      { name: "Annakshetra meals", where: "Ashrams around Bhavnath", note: "Free or very cheap meals for pilgrims, open to everyone." }
    ],
    experiences: [
      { name: "Mahashivratri fair at Bhavnath", slot: "any", hrs: 4, tags: ["spiritual"], note: "Naga sadhus gather for a fair of several days that ends with a night procession." },
      { name: "Lili Parikrama", slot: "any", hrs: 4, tags: ["spiritual", "nature"], note: "A walk of about 36 km around Girnar through the forest in Kartik, joined by lakhs of pilgrims." }
    ],
    dayTrips: [
      { name: "Sasan Gir", hrs: 8, tags: ["wildlife"], note: "About 60 km south; Devalia Safari Park is the fallback if you miss a safari permit." },
      { name: "Satadhar", hrs: 4, tags: ["spiritual"], note: "A large ashram on the Ambajal river, known for feeding every visitor." },
      { name: "Somnath", hrs: 8, tags: ["spiritual"], note: "About 95 km away; time it for the evening aarti." }
    ],
    wiki: "Girnar"
  },

  {
    id: "surat",
    name: "Surat",
    native: "સુરત",
    state: "gujarat",
    lat: 21.1702, lng: 72.8311,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Surat was the Mughal empire's busiest port, where the English and Dutch set up some of their early trading posts, and today it cuts and polishes most of the world's diamonds. Locals take food very seriously, and an old Gujarati saying tells you to eat in Surat and die in Kashi.",
    arrive: "Surat Airport is about 12 km from the centre, and Surat station is on the main Mumbai to Ahmedabad line.",
    getAround: "Autos and BRTS buses work for the old city, and you will want a cab for Dumas.",
    attractions: [
      { name: "Surat Castle", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A 16th-century fort on the Tapi, restored as a museum of the city's trading past." },
      { name: "Chintamani Jain Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "An old Jain temple whose wooden interior is covered in 17th-century paintings." },
      { name: "Ambika Niketan Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A busy Durga temple on the Tapi bank, packed during Navratri." },
      { name: "Sarthana Nature Park", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "The city zoo on the Kamrej road, shady and good with children." },
      { name: "Dutch and English cemeteries", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Huge domed tombs of the 17th-century traders who died here, near Katargam Darwaja." },
      { name: "Sardar Patel Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "One of Gujarat's oldest museums, with textiles, old Surat woodwork and coins." },
      { name: "Gopi Talav", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 0, closed: null, note: "A tank first dug in the early 1500s, now redone as a lakeside park with boating." },
      { name: "Textile markets on Ring Road", hrs: 2, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Wholesale saree and dress material markets, where shops will sell single pieces if you ask nicely." },
      { name: "Dumas Beach", hrs: 2, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "A black-sand beach about 20 km out, good for sunset and snack stalls, not for swimming." }
    ],
    food: [
      { name: "Locho", where: "Breakfast stalls across the old city", note: "Soft steamed gram flour topped with oil, spices and sev, Surat's own breakfast." },
      { name: "Surti undhiyu", where: "Farsan shops in winter", note: "Winter vegetables slow-cooked with fenugreek muthiya, at its best around Uttarayan." },
      { name: "Ghari", where: "Jamnadas Ghariwala and other old sweet shops", note: "A rich round sweet filled with mawa and dry fruit, eaten across the city on Chandi Padvo." }
    ],
    experiences: [
      { name: "Chandi Padvo", slot: "evening", hrs: 2, tags: ["food"], note: "The night after Sharad Purnima, Surat eats ghari and bhusu on its terraces under the moon." },
      { name: "Kite flying on Uttarayan", slot: "morning", hrs: 4, tags: ["art"], note: "The rooftops fill with kites on 14 January, and the undhiyu comes out at lunch." }
    ],
    dayTrips: [
      { name: "Dandi", hrs: 4, tags: ["heritage", "beach"], note: "The end point of Gandhi's 1930 Salt March, about 45 km south, with the National Salt Satyagraha Memorial by the sea." },
      { name: "Udvada", hrs: 5, tags: ["spiritual", "heritage"], note: "The Parsis' holiest fire temple is here; non-Parsis cannot go in, but the old town and its bakeries are worth the trip." },
      { name: "Saputara", hrs: 10, tags: ["nature"], note: "Gujarat's hill station in the Dangs, about 170 km away and greenest in the monsoon." }
    ],
    wiki: "Dumas Beach"
  },

  {
    id: "bhavnagar",
    name: "Bhavnagar and Palitana",
    native: "ભાવનગર",
    state: "gujarat",
    lat: 21.7645, lng: 72.1519,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Bhavnagar is a calm old princely city on the Gulf of Khambhat and the easiest base for Palitana, about 55 km away. Shatrunjaya hill above Palitana is covered with over 800 Jain temples, climbed by some 3,700 steps at dawn.",
    arrive: "Bhavnagar Airport has flights from Mumbai, and Bhavnagar Terminus has trains from Ahmedabad and beyond.",
    getAround: "Autos cover Bhavnagar, and a car or bus is the easiest way to Palitana and Velavadar.",
    attractions: [
      { name: "Shatrunjaya Hill, Palitana", hrs: 4, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Start before sunrise, carry no food up, and be down by afternoon, as no one may stay on the hill overnight." },
      { name: "Hastagiri", hrs: 2, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A newer Jain temple on a hill near Palitana, reachable by road and far less crowded than Shatrunjaya." },
      { name: "Victoria Park", hrs: 1.5, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A patch of real scrub forest inside the city, good for birds and a long walk." },
      { name: "Vishal Jain Museum, Palitana", hrs: 1, slot: "afternoon", tags: ["art", "spiritual"], cost: 0, closed: null, note: "Near the foot of the hill, with Jain manuscripts and sculpture; a good stop after the climb." },
      { name: "Barton Museum and Gandhi Smriti", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A 19th-century library and museum with a gallery on Gandhi, who studied at Samaldas College here." },
      { name: "Nilambag Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The royal palace from 1859, now a heritage hotel; book a meal to see inside." },
      { name: "Gaurishankar Lake", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Also called Bor Talav, where locals come for walks and snacks by the water." },
      { name: "Takhteshwar Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "A white marble Shiva temple on a hillock in the city, good for sunset over the Gulf." }
    ],
    food: [
      { name: "Bhavnagari gathiya", where: "Farsan shops across the city", note: "The long, soft gathiya named after the city, eaten with fried chillies and papaya sambharo." },
      { name: "Jain thali", where: "Bhojanshalas in Palitana", note: "Food without onion, garlic or root vegetables, served only before sunset." }
    ],
    experiences: [
      { name: "Kartik Purnima yatra at Palitana", slot: "morning", hrs: 4, tags: ["spiritual"], note: "Shatrunjaya closes to pilgrims for the four monsoon months and reopens with a huge yatra on Kartik Purnima." }
    ],
    dayTrips: [
      { name: "Velavadar Blackbuck National Park", hrs: 5, tags: ["wildlife"], note: "Grassland about 45 km north with big herds of blackbuck and, in winter, harriers coming in to roost." },
      { name: "Gopnath Beach", hrs: 5, tags: ["beach", "spiritual"], note: "A quiet rocky shore about 70 km south, where the poet Narsinh Mehta is said to have meditated." },
      { name: "Alang", hrs: 4, tags: ["markets"], note: "Ships are broken up on the beach here; the yards are off limits, but the roadside shops sell ship fittings and furniture." }
    ],
    wiki: "Palitana temples"
  },

  {
    id: "dholavira",
    name: "Dholavira",
    native: "ધોળાવીરા",
    state: "gujarat",
    lat: 23.8868, lng: 70.2133,
    idealDays: 1,
    bestTime: "November to February",
    blurb: "Dholavira is a Harappan city about 4,500 years old on Khadir Bet, an island in the Great Rann of Kutch, with its reservoirs and citadel still clearly laid out. Few people stay the night, but those who do get the ruins in early light and the white Rann to themselves at sunset.",
    arrive: "Bhuj Airport and Bhuj station are about 220 km away, and Samakhiali, about 150 km away, is the nearest station on the main line.",
    getAround: "Come in your own car with a driver, as there is no transport on the island beyond a few village jeeps.",
    attractions: [
      { name: "Dholavira archaeological site", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Walk the citadel, the middle town and the ceremonial ground, and find the gate where the ten-letter Harappan signboard was found." },
      { name: "ASI site museum", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Next to the gate, with seals, beads and pottery dug up on the site." },
      { name: "Salt flats at sunrise", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "The edge of the Rann is a short drive from the village and empty at dawn." },
      { name: "Eastern reservoir", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The deep rock-cut tank on the east side shows how carefully the city stored every drop of water." },
      { name: "Wood Fossil Park", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Fossilised tree trunks a few kilometres from the village, said to date from the Jurassic." },
      { name: "Dholavira village", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Families here do Kutchi embroidery and sell it from home; ask at your guest house." },
      { name: "Road to Heaven", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The road across the white Rann toward Khavda; drive it at sunset and carry your own water." }
    ],
    food: [
      { name: "Kutchi thali", where: "Toran Dholavira, the Gujarat Tourism resort, and village guest houses", note: "Bajra rotla, kadhi and khichdi; order ahead, as there are no restaurants." },
      { name: "Chhaas", where: "Dhabas on the Rapar road", note: "Spiced buttermilk, the best thing to drink in the desert sun." }
    ],
    experiences: [
      { name: "Stargazing over the Rann", slot: "evening", hrs: 2, tags: ["nature"], note: "With no town lights nearby, the sky is very dark on moonless winter nights; bring a jacket." }
    ],
    dayTrips: [],
    wiki: "Dholavira"
  },

  {
    id: "ekta-nagar",
    name: "Ekta Nagar (Statue of Unity)",
    native: "એકતા નગર",
    state: "gujarat",
    lat: 21.8380, lng: 73.7191,
    idealDays: 2,
    bestTime: "July to February; the dam and falls are best in the monsoon",
    blurb: "Ekta Nagar, earlier called Kevadia, grew up around the Statue of Unity, the 182 m figure of Sardar Patel facing the Sardar Sarovar Dam on the Narmada. Around it the state has built gardens, a jungle safari, boat rides and night shows, so most families stay two days.",
    arrive: "Ekta Nagar station has direct trains from Ahmedabad, Vadodara and beyond, and Vadodara Airport is about 90 km away.",
    getAround: "Electric buses link the sights on a hop-on ticket, and pink e-rickshaws driven by local women run between them too.",
    attractions: [
      { name: "Statue of Unity and viewing gallery", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 380, closed: "Monday", note: "Book online, go early, and take the lift to the gallery at 153 m in the statue's chest." },
      { name: "Sardar Sarovar Dam viewpoint", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Buses run to the viewpoint over the dam, which is most dramatic when the gates are open in the monsoon." },
      { name: "Jungle Safari", hrs: 2.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A large zoo on the hillside with birds and animals from around the world; go early, as it is hot by noon." },
      { name: "Cactus Garden and Butterfly Garden", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Two gardens close together; the butterflies are out on sunny mornings." },
      { name: "Zarwani Waterfall", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A forest stream and waterfall inside the Shoolpaneshwar sanctuary, worth it in and just after the monsoon." },
      { name: "Valley of Flowers", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Gardens on the slope below the statue, with the best angle for photos of it." },
      { name: "Arogya Van", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A garden of medicinal plants laid out around the themes of yoga and Ayurveda." },
      { name: "Ekta Cruise", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A short boat ride on the river with a view of the statue from the water." },
      { name: "Narmada Maha Aarti", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Held at the riverside ghat every evening, with priests waving big brass lamps." },
      { name: "Laser and light show", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Projected on the statue and dam after dark; check the timing when you buy your entry ticket." }
    ],
    food: [
      { name: "Makai no rotlo with ringan nu bharthu", where: "Tent city and resort kitchens", note: "The tribal Narmada district cooks with maize, so try the rotla with smoky mashed aubergine." },
      { name: "Gujarati and Punjabi thalis", where: "Food courts near the statue entrance", note: "Simple vegetarian food, with long queues at lunch, so eat early." }
    ],
    experiences: [
      { name: "A night at the Tent City", slot: "evening", hrs: 3, tags: ["art", "nature"], note: "Stay in a tent by the river, with folk music on most evenings." }
    ],
    dayTrips: [
      { name: "Rajpipla", hrs: 4, tags: ["heritage"], note: "The old royal town about 25 km away, with the Rajvant Palace, now a hotel." },
      { name: "Vadodara", hrs: 9, tags: ["heritage", "art"], note: "About 90 km away, for Laxmi Vilas Palace and the Baroda Museum." }
    ],
    wiki: "Statue of Unity"
  },

  {
    id: "rajkot",
    name: "Rajkot",
    native: "રાજકોટ",
    state: "gujarat",
    lat: 22.3039, lng: 70.8022,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Rajkot is a busy, well-off city where Gandhi spent his boyhood, and its old centre still has the house he grew up in and the school he went to. Shops famously shut for a long lunch and nap in the afternoon, and the evenings are for ganthiya, chikki and ice cream.",
    arrive: "Rajkot International Airport at Hirasar is about 30 km away, and Rajkot Junction has trains from Ahmedabad and Mumbai.",
    getAround: "Autos are everywhere, and most sights are within a few kilometres of Jubilee Garden.",
    attractions: [
      { name: "Kaba Gandhi no Delo", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The family home from 1881, when Gandhi's father was diwan of Rajkot; now a small museum of photographs." },
      { name: "Mahatma Gandhi Museum, Alfred High School", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Gandhi's old school, turned into a museum in 2018 with galleries on his life." },
      { name: "Pradyuman Zoological Park", hrs: 2, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A zoo beside Lalpari lake on the edge of the city, with Asiatic lions and plenty of shade." },
      { name: "Watson Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Inside Jubilee Garden, with paintings and textiles from the princely states of Saurashtra and a marble Queen Victoria." },
      { name: "Rotary Dolls Museum", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Dolls from around the world sent by Rotary clubs; good with children." },
      { name: "Soni Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Rajkot's goldsmith lanes, and the place to see the imitation ornament trade the city is known for." },
      { name: "Ishwariya Park", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A park with a lake and a small hill on the edge of the city, where families come at sunset." },
      { name: "BAPS Swaminarayan Temple", hrs: 1, slot: "evening", tags: ["spiritual", "art"], cost: 0, closed: null, note: "The carved stone temple on Kalawad Road is lit up after dark, and the evening aarti is calm." }
    ],
    food: [
      { name: "Ganthiya", where: "Farsan shops across the city, open from early morning", note: "Soft fried gram flour strips with papaya sambharo and a fried chilli." },
      { name: "Chikki", where: "Sweet shops across the city", note: "Peanut and sesame brittle, at its best in winter around Uttarayan." },
      { name: "Ice cream", where: "Parlours around Race Course and Kalawad Road", note: "Late-night ice cream is a Rajkot habit, and the parlours stay busy well past ten." }
    ],
    experiences: [
      { name: "Evening at Race Course", slot: "evening", hrs: 1.5, tags: ["food"], note: "The ring road around the Race Course fills with families, snack carts and walkers after dark." },
      { name: "Janmashtami Lok Mela", slot: "any", hrs: 3, tags: ["art", "markets"], note: "Five days of rides, stalls and folk music on the Race Course ground around Janmashtami." }
    ],
    dayTrips: [
      { name: "Gondal", hrs: 5, tags: ["heritage"], note: "About 40 km south, with the Naulakha Palace and the royal collection of vintage cars." },
      { name: "Virpur", hrs: 4, tags: ["spiritual"], note: "The Jalaram Bapa temple, about 55 km away, serves free meals and has refused donations since 2000." },
      { name: "Jamnagar", hrs: 8, tags: ["heritage", "spiritual"], note: "About 90 km away, for Lakhota Lake and the Bala Hanuman temple's nonstop Ram dhun." }
    ],
    wiki: "Watson Museum"
  },

  {
    id: "polo-forest",
    name: "Polo Forest",
    native: "પોળો",
    state: "gujarat",
    lat: 23.9690, lng: 73.2650,
    idealDays: 2,
    bestTime: "July to February",
    blurb: "Polo Forest is a dry deciduous forest in the hills of Sabarkantha, with ruined Hindu and Jain temples from about the 10th to 15th centuries scattered along the Harnav river. It turns green and full of streams in the monsoon, and makes a quiet weekend away from Ahmedabad.",
    arrive: "Ahmedabad's airport is about 150 km away, and Himmatnagar station, about 70 km off, is the nearest useful railhead.",
    getAround: "Come with your own car, as the temples are spread over several kilometres of forest road with no public transport.",
    attractions: [
      { name: "Sharneshwar Mahadev Temple", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The best kept of the Polo temples, a Shiva temple with carved walls near the river." },
      { name: "Lakhena Jain Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A ruined Jain temple in the forest with its wall carving still clear." },
      { name: "Sadevant Savlinga Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Named after the lovers of a local folk tale; the shrine is small but well carved." },
      { name: "Abhapur Shakti Temple", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Shakti temple near Abhapur village, one of the older ones in the group." },
      { name: "Vanaj Dam", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small dam on the forest road, with waterbirds in winter." },
      { name: "Harnav Dam", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Full and loud in the monsoon, and a good spot for sunset the rest of the year." }
    ],
    food: [
      { name: "Makai na rotla with urad dal", where: "Dhabas in Vijaynagar", note: "The local tribal food is built on maize, cooked simple and hot." },
      { name: "Packed lunch", where: "Bought in Himmatnagar or Idar on the way in", note: "There is almost nothing to eat inside the forest, so carry food and water." }
    ],
    experiences: [
      { name: "Monsoon trek between the temples", slot: "morning", hrs: 3, tags: ["adventure", "nature"], note: "Walk the trails with a local guide in July and August, when the streams run full." },
      { name: "Polo Utsav", slot: "any", hrs: 3, tags: ["art", "nature"], note: "A winter festival run by Gujarat Tourism, with treks, cycling and tribal music." }
    ],
    dayTrips: [
      { name: "Idar", hrs: 4, tags: ["heritage", "adventure"], note: "An old hill town among granite hills, with a path up to the ruined fort." },
      { name: "Shamlaji", hrs: 5, tags: ["spiritual", "art"], note: "A Vishnu temple with fine stone carving, busy during its Kartik fair." }
    ],
    wiki: "Polo Forest"
  },

  // Dadra and Nagar Haveli and Daman and Diu

  {
    id: "daman",
    name: "Daman",
    native: "દમણ",
    state: "dadra-nagar-haveli-daman-diu",
    lat: 20.3974, lng: 72.8328,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Daman was Portuguese until 1961, and walled Moti Daman still has whitewashed churches, a lighthouse and quiet streets on the river mouth. Across the Daman Ganga, Nani Daman is hotels, beaches and liquor shops, which is why weekenders from dry Gujarat pour in.",
    arrive: "Vapi station on the Mumbai to Ahmedabad line is about 12 km away, and Surat Airport is about 120 km north.",
    getAround: "Autos and rented scooters are the easiest way between Moti Daman, Nani Daman and the beaches.",
    attractions: [
      { name: "Moti Daman Fort", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Walk the ramparts of the old Portuguese walled town, which now holds government offices." },
      { name: "Bom Jesus Church", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built in the early 1600s, with a carved and gilded wooden altar." },
      { name: "Chapel of Our Lady of the Rosary", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small chapel inside the fort with gilded wooden panels of the life of Christ." },
      { name: "Nani Daman Fort", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A smaller fort across the river, with a big statue of St Jerome over the gate." },
      { name: "Jampore Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "Quieter and cleaner than Devka, with casuarina trees and water sports." },
      { name: "Mirasol Lake Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A lake park with boating and a small water park, popular with families." },
      { name: "Moti Daman Lighthouse", hrs: 0.5, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Walk out along the sea wall for sunset over the Arabian Sea." },
      { name: "Devka Beach promenade", hrs: 1.5, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "The busiest beach, with a lit promenade and food stalls; the water is muddy and the tide goes far out." }
    ],
    food: [
      { name: "Fried bombil and prawn curry", where: "Shacks and small hotels in Nani Daman", note: "Fresh catch from the Daman boats, best with plain rice." },
      { name: "Fish curry rice", where: "Family-run eateries in Moti Daman", note: "A simple coastal lunch, cheaper and quieter than the beach strip." }
    ],
    experiences: [
      { name: "Morning cycle around Moti Daman", slot: "morning", hrs: 2, tags: ["heritage"], note: "The walled town is flat and quiet early in the day; loop the walls, the churches and the lighthouse." }
    ],
    dayTrips: [
      { name: "Udvada", hrs: 4, tags: ["spiritual", "heritage"], note: "The Parsi fire temple town, about 25 km away; non-Parsis cannot enter the temple, but the old lanes and bakeries are open to all." },
      { name: "Silvassa", hrs: 6, tags: ["nature", "art"], note: "About 35 km inland, for the tribal museum, lakes and forest." }
    ],
    wiki: "Moti Daman"
  },

  {
    id: "diu",
    name: "Diu",
    native: "દીવ",
    state: "dadra-nagar-haveli-daman-diu",
    lat: 20.7144, lng: 70.9874,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Diu is a small island off the Saurashtra coast that the Portuguese held for over 400 years, and it still has a huge sea fort and whitewashed churches. It is slow and quiet, with beaches, seafood, cheap beer and scooters on empty roads.",
    arrive: "Diu Airport has flights from Mumbai, and Veraval station, about 90 km away, is the most useful railhead.",
    getAround: "Rent a scooter or a bicycle in town, since the island is only about 11 km long.",
    attractions: [
      { name: "Diu Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Built in the 1530s with the sea on three sides; walk the ramparts and look across to Panikotha." },
      { name: "St Paul's Church", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Finished in 1610, with a carved wooden altar and a whitewashed Baroque front." },
      { name: "Diu Museum", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "The old St Thomas Church, now holding Portuguese-era statues and stone carving." },
      { name: "Gangeshwar Mahadev Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Five Shiva lingams set in the rocks at Fudam, washed over by the sea at high tide." },
      { name: "Ghoghla Beach", hrs: 2, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "A long, quiet Blue Flag beach on the mainland side of Diu, with water sports in season." },
      { name: "Panikotha", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A small fort in the middle of the creek, best seen from the main fort or the jetty." },
      { name: "Zampa Gateway", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "The most decorated of the old town gates, with carved lions, angels and a priest." },
      { name: "Naida Caves", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A maze of rock passages left by quarrying, with sunlight falling through holes in the roof." },
      { name: "Nagoa Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A horseshoe bay lined with hokka palms, the palm with branching trunks that grows here." },
      { name: "INS Khukri Memorial", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "A memorial on Chakratirth hill to the frigate lost in the 1971 war; stay for sunset." }
    ],
    food: [
      { name: "Fresh seafood", where: "Restaurants around the market in Diu town", note: "Pick lobster, pomfret or prawns that morning and have them cooked to your taste." },
      { name: "Prawn curry and rice", where: "Beach shacks at Nagoa", note: "Simple and spicy, good after a swim." }
    ],
    experiences: [
      { name: "Cycle the coast road", slot: "morning", hrs: 3, tags: ["nature", "adventure"], note: "The road from Diu town toward Nagoa is flat and quiet; start early to beat the sun." }
    ],
    dayTrips: [
      { name: "Somnath", hrs: 7, tags: ["spiritual"], note: "About 85 km west; leave early and stay for the evening aarti if you can." },
      { name: "Tulsishyam", hrs: 5, tags: ["spiritual", "nature"], note: "Hot springs and a Krishna temple in the Gir forest, inland from Diu." },
      { name: "Ahmedpur Mandvi Beach", hrs: 3, tags: ["beach"], note: "A long sandy beach just across the bridge in Gujarat, with water sports." }
    ],
    wiki: "Diu Fort"
  },

  {
    id: "silvassa",
    name: "Silvassa",
    native: "સેલવાસ",
    state: "dadra-nagar-haveli-daman-diu",
    lat: 20.2738, lng: 73.0083,
    idealDays: 2,
    bestTime: "July to February",
    blurb: "Silvassa is the capital of Dadra and Nagar Haveli, a green district of forests, rivers and Warli, Dhodia and Kokna tribal villages. It was Portuguese until 1954, and today it is a small town of factories and weekend resorts at the edge of the Western Ghats.",
    arrive: "Vapi station is about 18 km away, and the nearest airports are Surat, about 140 km, and Mumbai, about 180 km.",
    getAround: "Autos cover the town, but take a car for Khanvel, Dudhni and the lion safari.",
    attractions: [
      { name: "Tribal Cultural Museum", hrs: 1, slot: "morning", tags: ["art", "heritage"], cost: 0, closed: null, note: "Masks, musical instruments, fishing tools and Warli paintings of the local tribes." },
      { name: "Church of Our Lady of Piety", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Portuguese-era church from 1897 in the middle of town." },
      { name: "Vasona Lion Safari", hrs: 1.5, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A fenced safari park outside town where a bus drives through the lion enclosure; check it is running before you go." },
      { name: "Satmaliya Deer Park", hrs: 1, slot: "morning", tags: ["wildlife"], cost: 0, closed: null, note: "A deer park on the Khanvel road with sambar and chital, and a watchtower over the forest." },
      { name: "Vanganga Lake Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A lake park with Japanese-style bridges and pedal boats, a short ride from town." },
      { name: "Hirwa Van Garden", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small garden of lawns and waterfalls on the edge of town." },
      { name: "Khanvel", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A riverside area of resorts and forest about 20 km out, good for a slow afternoon." },
      { name: "Dudhni Lake", hrs: 2, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A reservoir ringed by hills about 40 km out, with shikara-style boat rides." }
    ],
    food: [
      { name: "Ubadiyu", where: "Roadside stalls on the Vapi road in winter", note: "Vegetables and beans slow-cooked in an upturned clay pot over a fire, a south Gujarat winter dish." },
      { name: "Nagli bhakri", where: "Village homes and stalls at tribal fairs", note: "Finger millet bread, the everyday food of Warli and Kokna families." }
    ],
    experiences: [
      { name: "Warli painting session", slot: "morning", hrs: 2, tags: ["art"], note: "Ask at the Tribal Cultural Museum about local Warli artists who teach the white-on-mud stick figure style." },
      { name: "Tarpa Festival", slot: "any", hrs: 3, tags: ["art"], note: "A festival of tribal music and dance named after the tarpa, a long gourd horn played by the Warli and Kokna." }
    ],
    dayTrips: [
      { name: "Daman", hrs: 6, tags: ["heritage", "beach"], note: "About 35 km away, for the Portuguese fort at Moti Daman and the beaches." },
      { name: "Udvada", hrs: 5, tags: ["spiritual", "heritage"], note: "The Parsi fire temple town on the coast; walk the old lanes and stop at a Parsi bakery." }
    ],
    wiki: "Silvassa"
  }

]);
