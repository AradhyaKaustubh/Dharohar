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
