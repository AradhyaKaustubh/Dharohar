// Destinations for the itinerary planner.
// Each entry lists attractions by time slot, local food, experiences and day trips.
// cost is an indicative entry fee in rupees for an Indian adult; 0 means free.

window.DH = window.DH || {};

DH.destinations = [
  {
    id: "delhi",
    name: "Delhi",
    native: "दिल्ली",
    state: "delhi",
    lat: 28.6139, lng: 77.2090,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Delhi is two cities side by side: the crowded lanes of Shahjahanabad around Chandni Chowk, and the wide, tree-lined avenues of Lutyens' New Delhi. Every few kilometres you run into a tomb, a stepwell or a fort left by one of the older cities built here.",
    arrive: "Indira Gandhi International Airport serves the city, and trains come into New Delhi, Old Delhi and Hazrat Nizamuddin stations.",
    getAround: "The Metro reaches almost every sight on this list, so use a Metro card or QR ticket and take an auto or e-rickshaw for the last stretch.",
    attractions: [
      { name: "Red Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 50, closed: "Monday", note: "Enter through Lahori Gate and walk the covered Chhatta Chowk arcade to the Diwan-i-Aam." },
      { name: "Jama Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Dress modestly, robes are handed out at the gate, and avoid the Friday midday prayer." },
      { name: "Chandni Chowk and Khari Baoli", hrs: 2.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "Khari Baoli is the old wholesale spice market; go before noon when the sacks are open and the lanes still move." },
      { name: "Humayun's Tomb", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 40, closed: null, note: "Stop at Isa Khan's tomb on the way in; it is about twenty years older than the main tomb." },
      { name: "Qutb Minar complex", hrs: 2, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Find the iron pillar in the mosque courtyard, which has stood for some 1,600 years without rusting." },
      { name: "Mehrauli Archaeological Park", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Look for the Jamali Kamali mosque and Rajon ki Baoli stepwell; carry water, the paths have little shade." },
      { name: "Gurudwara Bangla Sahib", hrs: 1, slot: "any", tags: ["spiritual", "food"], cost: 0, closed: null, note: "Cover your head, leave your shoes at the stand and eat at the langar, which is open to everyone." },
      { name: "Lodhi Garden", hrs: 1.5, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "The Bara Gumbad and Sheesh Gumbad tombs sit right in the middle of the lawns." },
      { name: "Hazrat Nizamuddin Dargah", hrs: 1.5, slot: "evening", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Qawwali is sung in the courtyard after the evening prayer, most of all on Thursdays." },
      { name: "India Gate and Kartavya Path", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Families and ice-cream carts fill the lawns after sunset, and the National War Memorial is right next door." },
      { name: "Agrasen ki Baoli", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A tall stone stepwell tucked between office blocks off Hailey Road, a short walk from Connaught Place." },
      { name: "National Museum", hrs: 2.5, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: "Monday", note: "The Harappan gallery holds the bronze Dancing Girl from Mohenjo-daro." }
    ],
    food: [
      { name: "Parathas fried in ghee", where: "Paranthe Wali Gali, Chandni Chowk", note: "Go for aloo or mixed veg first, then try the rabri or khurchan ones if you are curious." },
      { name: "Nihari", where: "Matia Mahal, near Jama Masjid", note: "A slow-cooked mutton stew eaten early in the morning with khamiri roti." },
      { name: "Chole bhature", where: "Sita Ram Diwan Chand, Paharganj", note: "A Paharganj institution; get there before lunch, it closes once the day's batch is done." },
      { name: "Daulat ki chaat", where: "Chandni Chowk street vendors, winter mornings only", note: "Whipped milk foam with saffron and sugar that melts on your tongue; it only appears in the cold months." },
      { name: "Butter chicken and dal makhani", where: "Moti Mahal, Daryaganj", note: "One of the restaurants that claims to have invented both dishes; order with a butter naan." }
    ],
    experiences: [
      { name: "Old Delhi food walk", slot: "morning", hrs: 3, tags: ["food", "markets"], note: "Go with a local guide through Chandni Chowk, Kinari Bazaar and Dariba Kalan before the afternoon crush." },
      { name: "Light and sound show at Red Fort", slot: "evening", hrs: 1, tags: ["heritage"], note: "The fort's story projected onto its own walls after dark; it is off on Mondays along with the fort." },
      { name: "Cycle-rickshaw ride through Chandni Chowk", slot: "morning", hrs: 1, tags: ["markets", "heritage"], note: "Agree the fare before you sit down and ask the rider to stop at the Fatehpuri Masjid end." },
      { name: "Crafts and regional food at Dilli Haat", slot: "evening", hrs: 2, tags: ["art", "markets", "food"], note: "State stalls sell crafts and home food; the Naga, Kashmiri and Bengali counters are worth a look." }
    ],
    dayTrips: [
      { name: "Mathura and Vrindavan", hrs: 10, tags: ["spiritual"], note: "Krishna's birthplace and the temple town next to it, about three hours each way on the Yamuna Expressway." },
      { name: "Sultanpur National Park", hrs: 5, tags: ["wildlife", "nature"], note: "A wetland bird sanctuary near Gurugram; come between November and February for migratory birds." }
    ],
    wiki: "Humayun's tomb"
  },
  {
    id: "agra",
    name: "Agra",
    native: "आगरा",
    state: "uttar-pradesh",
    lat: 27.1767, lng: 78.0081,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Agra is a working city of shoe factories and petha shops that happens to hold three World Heritage Sites. The Yamuna links them, and most of what you came to see stands along its bank.",
    arrive: "Agra Cantt is the main railway station, under two hours from Delhi's Hazrat Nizamuddin on the Gatimaan Express, and the small Agra Airport at Kheria has only a few flights.",
    getAround: "Use prepaid autos or app cabs; petrol vehicles can't go near the Taj, so walk or take the electric shuttle from the parking.",
    attractions: [
      { name: "Taj Mahal", hrs: 3, slot: "morning", tags: ["heritage"], cost: 50, closed: "Friday", note: "Get to the East Gate before sunrise; the main mausoleum needs an extra ₹200 ticket." },
      { name: "Agra Fort", hrs: 2, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "From the Musamman Burj you see the Taj the way Shah Jahan did as a prisoner in his last years." },
      { name: "Tomb of Itimad-ud-Daulah", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 30, closed: null, note: "Called the Baby Taj; look closely at the inlaid wine cups and cypress trees on the marble." },
      { name: "Mehtab Bagh", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 30, closed: null, note: "The garden across the river faces the Taj head on, so come here for sunset." },
      { name: "Akbar's Tomb, Sikandra", hrs: 1.5, slot: "morning", tags: ["heritage", "wildlife"], cost: 30, closed: null, note: "Blackbuck and langurs graze on the lawns around the tomb." },
      { name: "Ram Bagh", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 25, closed: null, note: "Babur laid out this riverside garden in the 1520s; it is usually called the oldest Mughal garden in India." },
      { name: "Jama Masjid, Agra", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built for Shah Jahan's daughter Jahanara; the railway line cut it off from the fort in British times." },
      { name: "Chini ka Rauza", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small riverside tomb that still shows patches of its glazed Persian tilework." },
      { name: "Kinari Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "The old bazaar behind Jama Masjid for wedding trims, spices and petha." },
      { name: "Sadar Bazaar", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Chaat stalls and leather shoe shops, with a mostly local crowd after dark." }
    ],
    food: [
      { name: "Petha", where: "Noori Darwaza, the old petha lanes", note: "Agra's candied ash gourd; try the angoori and kesar versions and buy a box to take home." },
      { name: "Bedai and jalebi", where: "Breakfast stalls in Kinari Bazaar and Sadar", note: "Puffy, spiced bedai with a sharp aloo sabzi, followed by hot jalebi." },
      { name: "Dalmoth", where: "Namkeen shops in Sadar Bazaar", note: "A spicy fried-lentil mix that Agra sells by the kilo." },
      { name: "Aloo tikki and golgappe", where: "Sadar Bazaar chaat stalls", note: "Evening is when the tikki tawas are hottest." }
    ],
    experiences: [
      { name: "Night viewing of the Taj Mahal", slot: "evening", hrs: 1, tags: ["heritage"], note: "Runs on the full moon night and two nights either side; tickets are sold a day ahead at the ASI office on Mall Road." },
      { name: "Mohabbat the Taj show at Kalakriti", slot: "evening", hrs: 1.5, tags: ["art"], note: "A large-cast stage musical about the building of the Taj; touristy, but well staged." },
      { name: "Marble inlay workshop visit", slot: "afternoon", hrs: 1, tags: ["art"], note: "Watch craftsmen cut and set stone the way it was done for the Taj; leave if it turns into a hard sell." }
    ],
    dayTrips: [
      { name: "Fatehpur Sikri", hrs: 5, tags: ["heritage", "spiritual"], note: "Akbar's red sandstone capital, 40 km west; see the Buland Darwaza and Salim Chishti's dargah." },
      { name: "Keoladeo National Park, Bharatpur", hrs: 7, tags: ["wildlife", "nature"], note: "About 1.5 hours away; hire a cycle-rickshaw with a guide and go between November and February for the birds." }
    ],
    wiki: "Mehtab Bagh"
  },
  {
    id: "jaipur",
    name: "Jaipur",
    native: "जयपुर",
    state: "rajasthan",
    lat: 26.9124, lng: 75.7873,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Jaipur's old city is a grid of pink-washed bazaars laid out in 1727, each street once given over to a single trade. The forts sit on the Aravalli ridges around it, and the evenings are for rooftop chai over the walled city.",
    arrive: "Jaipur International Airport is at Sanganer, about 12 km south, and most trains stop at Jaipur Junction.",
    getAround: "Hire a car or auto for a full day to cover Amber, Jaigarh and Nahargarh together, and walk the old city bazaars.",
    attractions: [
      { name: "Amber Fort", hrs: 3, slot: "morning", tags: ["heritage"], cost: 100, closed: null, note: "Walk up from the road instead of taking an elephant, and don't miss the mirror work in the Sheesh Mahal." },
      { name: "Jaigarh Fort", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 100, closed: null, note: "Home of the Jaivana, said to be the largest cannon on wheels ever made." },
      { name: "Nahargarh Fort", hrs: 2, slot: "evening", tags: ["heritage"], cost: 50, closed: null, note: "Stay for sunset over the city, and find the stepwell near the top." },
      { name: "City Palace", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 200, closed: null, note: "In Pritam Niwas Chowk, look for the four painted gates, one for each season." },
      { name: "Jantar Mantar", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "Take a guide; the giant Samrat Yantra sundial tells local time to about two seconds." },
      { name: "Hawa Mahal", hrs: 1, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "The facade faces east, so see it in early light from one of the cafes across the road." },
      { name: "Albert Hall Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 40, closed: null, note: "There is an Egyptian mummy inside, and the building is lit up after dark." },
      { name: "Galta Ji", hrs: 1.5, slot: "evening", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Temples and spring-fed tanks in a gorge full of monkeys; climb to the Surya Mandir on the ridge for sunset." },
      { name: "Panna Meena ka Kund", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "A criss-cross stepwell on the way to Amber; you can photograph it but not walk down the steps." },
      { name: "Jal Mahal", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "You can only see it from the Man Sagar promenade, which is pleasant at dusk." },
      { name: "Bapu Bazaar and Johari Bazaar", hrs: 2, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "Bapu Bazaar for mojris and block-printed cloth; bargain, but stay friendly." },
      { name: "Patrika Gate", hrs: 0.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A hand-painted gateway at Jawahar Circle; go on a weekday for photos without the crowd." }
    ],
    food: [
      { name: "Pyaaz kachori", where: "Rawat Mishthan Bhandar, Station Road", note: "Have it hot with tamarind chutney, then a mawa kachori for something sweet." },
      { name: "Lassi in a kulhad", where: "Lassiwala, MI Road", note: "Thick and creamy; it often sells out by mid-afternoon." },
      { name: "Dal baati churma", where: "Laxmi Mishthan Bhandar (LMB), Johari Bazaar", note: "Baked wheat balls soaked in ghee, with dal and a sweet crumble of churma." },
      { name: "Ghewar", where: "Sweet shops in Johari Bazaar", note: "A honeycomb disc of fried batter in syrup, best during Teej in the monsoon, topped with rabri." },
      { name: "Laal maas", where: "Restaurants along MI Road", note: "Fiery mutton curry coloured red by Mathania chillies; ask for a milder version if you need it." }
    ],
    experiences: [
      { name: "Evening at Chokhi Dhani", slot: "evening", hrs: 3, tags: ["art", "food"], note: "A staged Rajasthani village with folk dance, puppets and a big thali; touristy, but fun with family." },
      { name: "Block printing in Bagru", slot: "morning", hrs: 3, tags: ["art"], note: "Chhipa families in this village 30 km out still print with wooden blocks and natural dyes; book a session." },
      { name: "A film at Raj Mandir cinema", slot: "evening", hrs: 3, tags: ["art"], note: "A pink, meringue-shaped single-screen hall; watch a Hindi film with a full, noisy house." }
    ],
    dayTrips: [
      { name: "Chand Baori, Abhaneri", hrs: 6, tags: ["heritage"], note: "A stepwell of about 3,500 narrow steps over 13 storeys, roughly 95 km away on the Agra road." },
      { name: "Sambhar Salt Lake", hrs: 6, tags: ["nature", "wildlife"], note: "India's largest inland salt lake; flamingos come in winter, and the salt pans glow at sunset." }
    ],
    wiki: "Jal Mahal"
  },
  {
    id: "udaipur",
    name: "Udaipur",
    native: "उदयपुर",
    state: "rajasthan",
    lat: 24.5854, lng: 73.7125,
    idealDays: 3,
    bestTime: "September to March",
    blurb: "Udaipur is a lake town where white palaces and havelis come right down to the water. Life runs around the ghats of Lake Pichola, and the evening light on the Aravalli hills is why most people stay a day longer than planned.",
    arrive: "Maharana Pratap Airport at Dabok is about 22 km east, and trains arrive at Udaipur City station.",
    getAround: "Walk the old city lanes around Jagdish Temple, and take autos for Fateh Sagar and Sajjangarh after agreeing the fare.",
    attractions: [
      { name: "City Palace", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 300, closed: null, note: "The peacock mosaics of Mor Chowk and the views over Pichola are the highlights." },
      { name: "Jagdish Temple", hrs: 0.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Built in 1651; climb the steps and look at the carved bands of elephants and musicians." },
      { name: "Bagore ki Haveli", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 100, closed: null, note: "An old minister's haveli on Gangaur Ghat, now a museum; the evening dance show is held here too." },
      { name: "Saheliyon ki Bari", hrs: 1, slot: "morning", tags: ["nature", "heritage"], cost: 10, closed: null, note: "Lotus pools and marble elephants with fountains that run on water pressure, no pumps." },
      { name: "Sajjangarh (Monsoon Palace)", hrs: 1.5, slot: "evening", tags: ["heritage", "nature"], cost: 100, closed: null, note: "A hilltop palace in a wildlife sanctuary; shared jeeps run up from the gate, and sunset is the time to go." },
      { name: "Fateh Sagar Lake", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Locals walk the lakeside road at dusk; boats go out to Nehru Park on the island." },
      { name: "Ambrai Ghat", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "The best spot to see City Palace lit up across the water at night." },
      { name: "Shilpgram", hrs: 2, slot: "afternoon", tags: ["art", "markets"], cost: 50, closed: null, note: "A crafts village of rebuilt rural homes from western India; the big fair is in late December." },
      { name: "Karni Mata ropeway", hrs: 1, slot: "evening", tags: ["adventure", "nature"], cost: 100, closed: null, note: "A short cable car up Machla Magra hill for a view over Pichola at sunset." },
      { name: "Hathi Pol bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets", "art"], cost: 0, closed: null, note: "Miniature painters work in the shops here; buy from an artist you watched at work." }
    ],
    food: [
      { name: "Rajasthani thali", where: "Natraj Dining Hall", note: "An unlimited thali with dal, baati, kadhi and gatte; come hungry." },
      { name: "Kachori and mirchi vada", where: "Old city lanes around Jagdish Chowk", note: "A mid-morning snack with sweet chai." },
      { name: "Poha and jalebi", where: "Morning stalls around Surajpole", note: "The standard Udaipur breakfast, eaten standing at the cart." },
      { name: "Laal maas with a lake view", where: "Rooftop restaurants at Lal Ghat", note: "Book a table near sunset and ask how spicy they make it." },
      { name: "Malpua with rabri", where: "Sweet shops in Bada Bazaar", note: "Fried, syrup-soaked pancakes topped with thickened milk." }
    ],
    experiences: [
      { name: "Sunset boat ride on Lake Pichola", slot: "evening", hrs: 1, tags: ["nature", "heritage"], note: "Boats leave from Rameshwar Ghat inside City Palace and stop at Jag Mandir island." },
      { name: "Dharohar folk dance show", slot: "evening", hrs: 1, tags: ["art"], note: "Ghoomar, puppets and the pot-balancing bhavai dance at Bagore ki Haveli around 7 pm; queue early." },
      { name: "Miniature painting class", slot: "afternoon", hrs: 2, tags: ["art"], note: "Several studios near Jagdish Temple teach a short lesson with squirrel-hair brushes." }
    ],
    dayTrips: [
      { name: "Kumbhalgarh and Ranakpur", hrs: 9, tags: ["heritage", "spiritual"], note: "Kumbhalgarh's wall runs about 36 km over the hills; the marble Jain temple at Ranakpur is an hour away." },
      { name: "Chittorgarh Fort", hrs: 9, tags: ["heritage"], note: "One of the largest forts in India, about two hours east; see the Vijay Stambh and Padmini's palace." }
    ],
    wiki: "Lake Pichola"
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    native: "जोधपुर",
    state: "rajasthan",
    lat: 26.2389, lng: 73.0243,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Jodhpur is the blue city under Mehrangarh, a fort that rises straight out of a cliff above the old town. Down in the lanes around the clock tower it smells of spices and frying mirchi vada.",
    arrive: "Jodhpur Airport is about 5 km south of the old city, and trains stop at Jodhpur Junction.",
    getAround: "Walk the old city and the climb up to the fort, and use autos for Umaid Bhawan, Mandore and Kaylana.",
    attractions: [
      { name: "Mehrangarh Fort", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 200, closed: null, note: "Take the audio guide, and look for the handprints of royal widows by Loha Pol." },
      { name: "Jaswant Thada", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 50, closed: null, note: "A marble cenotaph whose thin walls glow when the sun hits them." },
      { name: "Rao Jodha Desert Rock Park", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 100, closed: null, note: "Trails through native desert plants below the fort walls; go early, before the rock heats up." },
      { name: "Clock Tower and Sardar Market", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Spices, tie-dye and bangles; busiest in the late afternoon and early evening." },
      { name: "Toorji ka Jhalra", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "An 18th-century stepwell that has been cleaned out and holds water again; sit at a cafe around it." },
      { name: "Umaid Bhawan Palace Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 100, closed: null, note: "Part of the palace is still the royal family's home, so only the museum wing is open." },
      { name: "Mandore Gardens", hrs: 1.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "The old Marwar capital, with red sandstone cenotaphs built like temples." },
      { name: "Blue city walk", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The bluest houses are in Brahmpuri and Navchokiya, just below the fort." },
      { name: "Kaylana Lake", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "A quiet sunset spot about 8 km west of town." }
    ],
    food: [
      { name: "Mirchi vada", where: "Janta Sweet Home, Nai Sarak", note: "A big green chilli stuffed with spiced potato and fried in besan batter." },
      { name: "Makhaniya lassi", where: "Shri Mishrilal Hotel, by the Clock Tower gate", note: "Thick, saffron-flavoured lassi topped with a layer of malai." },
      { name: "Mawa kachori", where: "Sweet shops around the Clock Tower", note: "A sweet kachori filled with mawa and dipped in syrup." },
      { name: "Egg omelette", where: "The omelette stall at the Sardar Market gate", note: "A Jodhpur favourite for decades; there is usually a short queue." }
    ],
    experiences: [
      { name: "Flying Fox ziplines at Mehrangarh", slot: "morning", hrs: 1.5, tags: ["adventure"], note: "A set of ziplines over the fort walls and lakes; book a morning slot before it gets hot." },
      { name: "Bishnoi village visit", slot: "morning", hrs: 4, tags: ["wildlife", "heritage"], note: "Blackbuck graze close to homes in Bishnoi villages, and you can meet potters and weavers." },
      { name: "Sunset from a Navchokiya rooftop", slot: "evening", hrs: 1.5, tags: ["food", "heritage"], note: "Many guesthouse rooftops face the fort, which is lit up after dark." }
    ],
    dayTrips: [
      { name: "Osian", hrs: 6, tags: ["heritage", "spiritual"], note: "Old Jain and Hindu temples about 65 km north, with sand dunes outside town." }
    ],
    wiki: "Mehrangarh"
  },
  {
    id: "jaisalmer",
    name: "Jaisalmer",
    native: "जैसलमेर",
    state: "rajasthan",
    lat: 26.9157, lng: 70.9083,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Jaisalmer is a yellow sandstone town in the Thar, with a living fort where people still run homes, shops and guesthouses inside the walls. It is quiet and dusty, and the dunes start about 40 km out of town.",
    arrive: "Jaisalmer's small airport has mostly winter flights, and Jaisalmer railway station has overnight trains from Jodhpur, Jaipur and Delhi.",
    getAround: "The fort and havelis are walkable; hire a jeep or taxi for Sam, Kuldhara and Bada Bagh.",
    attractions: [
      { name: "Jaisalmer Fort (Sonar Qila)", hrs: 2.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Walking into the fort is free; the Raj Mahal palace museum inside has its own ticket." },
      { name: "Jain temples in the fort", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 50, closed: null, note: "Open to visitors only in the morning; leave leather items outside." },
      { name: "Patwon ki Haveli", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 100, closed: null, note: "Five merchant houses in a row; the first one is restored as a museum with painted rooms." },
      { name: "Salim Singh ki Haveli", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 50, closed: null, note: "The top floor flares out over the street with a curved, peacock-shaped roof." },
      { name: "Nathmal ki Haveli", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Two brothers carved the two halves, which is why the sides don't quite match." },
      { name: "Gadisar Lake", hrs: 1, slot: "morning", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Come at sunrise, when the chhatris and temples reflect in still water." },
      { name: "Bada Bagh", hrs: 1, slot: "evening", tags: ["heritage"], cost: 50, closed: null, note: "Royal cenotaphs on a ridge with wind turbines behind them; go for sunset." },
      { name: "Vyas Chhatri", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 50, closed: null, note: "Sandstone cenotaphs facing the fort; the walls turn gold just before sunset." },
      { name: "Kuldhara", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 50, closed: null, note: "A village of Paliwal Brahmins said to have been left overnight in the 1800s; the ghost stories are local legend." },
      { name: "Sam Sand Dunes", hrs: 3, slot: "evening", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Busy and commercial; ride past the camp strip for quieter dunes at sunset." }
    ],
    food: [
      { name: "Ker sangri with bajra roti", where: "Thali places in the fort and around Gandhi Chowk", note: "Desert beans and dried berries cooked with spices; the taste of the Thar." },
      { name: "Ghotua laddoo", where: "Dhanraj Ranmal Bhatia, Bhatia Market", note: "Small, dense besan laddoos that are Jaisalmer's sweet." },
      { name: "Mirchi bada", where: "Snack stalls near Hanuman Circle", note: "Fat green chillies stuffed with potato and fried; good with tea in the afternoon." },
      { name: "Panchkuta", where: "Rajasthani thali places near Gandhi Chowk", note: "A curry of five desert ingredients, including sangri, ker and kumatiya seeds." }
    ],
    experiences: [
      { name: "Camel ride and a night under the stars", slot: "evening", hrs: 4, tags: ["adventure", "nature"], note: "Pick a camp away from Sam's main strip, and confirm what dinner, the camel and transport cost before paying." },
      { name: "Manganiyar folk music", slot: "evening", hrs: 1.5, tags: ["art"], note: "Most desert camps have Manganiyar singers; the better ones play without loudspeakers." },
      { name: "Haveli walk with a local guide", slot: "morning", hrs: 2, tags: ["heritage"], note: "A guide shows you the carving details and the stories behind each merchant family." }
    ],
    dayTrips: [
      { name: "Tanot Mata temple and Longewala", hrs: 8, tags: ["heritage", "spiritual"], note: "Near the Pakistan border, about 120 km out; Longewala is the 1971 battle site on the way." }
    ],
    wiki: "Jaisalmer Fort"
  },
  {
    id: "varanasi",
    name: "Varanasi",
    native: "वाराणसी",
    state: "uttar-pradesh",
    lat: 25.3176, lng: 82.9739,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Varanasi lives on its ghats along the Ganga, where people bathe, pray, wash clothes and cremate their dead within a few hundred metres of each other. The lanes behind the river are narrow and full of cows, shrines and lassi shops, and the city is up well before dawn.",
    arrive: "Lal Bahadur Shastri International Airport at Babatpur is about 25 km away, and trains stop at Varanasi Junction (Cantt) or Banaras station.",
    getAround: "Cars can't enter the old lanes near the river, so take an auto or e-rickshaw to Godowlia and walk; the ghats are best seen by boat.",
    attractions: [
      { name: "Ganga aarti at Dashashwamedh Ghat", hrs: 1.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Arrive an hour early for a seat on the steps, or watch from a boat on the river." },
      { name: "Kashi Vishwanath Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Phones, bags and pens go in lockers; the new corridor now links the temple straight to the river." },
      { name: "Ghat walk from Assi to Dashashwamedh", hrs: 2, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "About 3 km along the river, past Tulsi, Harishchandra, Kedar and Darbhanga ghats." },
      { name: "Assi Ghat", hrs: 1.5, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Subah-e-Banaras starts before sunrise with aarti, classical music and yoga on the ghat." },
      { name: "Manikarnika Ghat", hrs: 0.5, slot: "afternoon", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "The main cremation ghat; watch quietly from a distance, take no photos, and ignore anyone asking for wood money." },
      { name: "Sarnath", hrs: 3, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "Where the Buddha gave his first sermon; the museum here holds the Ashoka lion capital and shuts on Fridays." },
      { name: "Banaras Hindu University campus", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A leafy campus with the New Vishwanath Temple and the Bharat Kala Bhavan museum of miniatures and textiles." },
      { name: "Sankat Mochan Hanuman Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Tradition links it to Tulsidas; Tuesday and Saturday evenings are the busiest." },
      { name: "Ramnagar Fort", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 75, closed: null, note: "The Kashi royal family's fort across the river, with a dusty museum of palanquins, arms and old cars." },
      { name: "Tulsi Manas Mandir", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Verses of the Ramcharitmanas are carved all over its marble walls." },
      { name: "Vishwanath Gali and Thatheri Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Brassware in Thatheri Bazaar, and silk and bangle shops along the lanes to the temple." }
    ],
    food: [
      { name: "Kachori sabzi and jalebi", where: "Ram Bhandar, Thatheri Bazaar", note: "The classic Banarasi breakfast; it is all over by late morning." },
      { name: "Fruit lassi", where: "Blue Lassi, near Manikarnika Ghat", note: "Thick lassi topped with fruit, served in a clay cup in a tiny shop." },
      { name: "Malaiyyo", where: "Chowk and Pakka Mahal lanes, winter mornings", note: "A saffron milk froth that's only made when the nights are cold." },
      { name: "Tamatar chaat", where: "Kashi Chat Bhandar, Godowlia", note: "Mashed tomato, potato and spices cooked in an iron pan and served with a sweet syrup." },
      { name: "Banarasi paan", where: "Keshav Tambul Bhandar, Lanka", note: "Ask for a sweet paan if you have never chewed one." }
    ],
    experiences: [
      { name: "Dawn boat ride on the Ganga", slot: "morning", hrs: 1.5, tags: ["spiritual", "nature"], note: "Fix the rate before you get in; a rowing boat is quieter than a motorboat." },
      { name: "Banarasi silk weaving visit", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Watch brocade come off the handlooms in the weavers' quarters such as Madanpura." },
      { name: "Evening boat to watch the aarti", slot: "evening", hrs: 1.5, tags: ["spiritual"], note: "A boat gives you a view of both the Dashashwamedh and Assi aartis without the crush on the steps." }
    ],
    dayTrips: [
      { name: "Chunar Fort", hrs: 5, tags: ["heritage"], note: "A riverside sandstone fort about 40 km away, used by rulers from Sher Shah Suri to the British." }
    ],
    wiki: "Dashashwamedh Ghat"
  },
  {
    id: "amritsar",
    name: "Amritsar",
    native: "ਅੰਮ੍ਰਿਤਸਰ",
    state: "punjab",
    lat: 31.6340, lng: 74.8723,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Amritsar grew around the Golden Temple, and the walled city still feels like it turns around it. Expect generous food, loud bazaars and an easy hospitality at the gurdwaras that the city is proud of.",
    arrive: "Sri Guru Ram Dass Jee International Airport is about 11 km out, and Amritsar Junction has fast trains from Delhi.",
    getAround: "E-rickshaws and autos work well in the city, the streets around the Golden Temple are pedestrian, and shared taxis run to Attari for the border ceremony.",
    attractions: [
      { name: "Golden Temple (Harmandir Sahib)", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Cover your head, leave shoes at the free stand and walk the marble parikrama barefoot." },
      { name: "Jallianwala Bagh", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Bullet marks are still visible on the walls, and the Martyrs' Well is preserved." },
      { name: "Partition Museum", hrs: 2, slot: "afternoon", tags: ["heritage"], cost: 10, closed: "Monday", note: "In the old Town Hall; the recorded memories of 1947 stay with you." },
      { name: "Attari-Wagah border ceremony", hrs: 3, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "About 30 km out; arrive at least an hour early, carry ID and leave bags behind." },
      { name: "Gobindgarh Fort", hrs: 2, slot: "evening", tags: ["heritage", "art"], cost: 200, closed: null, note: "A restored fort with museum galleries and evening shows of bhangra and Punjabi folk theatre." },
      { name: "Durgiana Temple", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Built in the style of the Golden Temple, with carved silver doors; calmer in the evening." },
      { name: "Heritage Street", hrs: 1, slot: "evening", tags: ["heritage", "markets"], cost: 0, closed: null, note: "The pedestrian stretch to the temple, with restored facades and stalls open late." },
      { name: "Hall Bazaar", hrs: 1.5, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Phulkari dupattas, embroidered juttis and dry fruit." },
      { name: "Khalsa College", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "See the red-brick main building from the gate; entry to the campus can be restricted." },
      { name: "Ram Tirath", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "About 11 km west; tradition says Valmiki's ashram stood here and Sita stayed in it." }
    ],
    food: [
      { name: "Amritsari kulcha with chole", where: "Kulcha Land, Ranjit Avenue", note: "Crisp, butter-topped stuffed kulcha from a tandoor; order the mixed one." },
      { name: "Dal and phulka", where: "Kesar da Dhaba, Chowk Passian", note: "Running since 1916; the dal simmers overnight, and the phirni comes in clay bowls." },
      { name: "Lassi", where: "Ahuja Milk Bhandar", note: "A tall glass with a lump of white butter on top; it is a meal on its own." },
      { name: "Amritsari fish", where: "Makhan Fish and Chicken Corner, Majitha Road", note: "Batter-fried river fish with ajwain; best in winter." },
      { name: "Jalebi", where: "Sweet shops around Katra Ahluwalia", note: "Thick, crisp jalebi fried in desi ghee." }
    ],
    experiences: [
      { name: "Help out at the Guru Ram Das Langar", slot: "afternoon", hrs: 1.5, tags: ["food", "spiritual"], note: "Eat on the floor with everyone, then help peel garlic or wash plates in the kitchen." },
      { name: "Palki Sahib ceremony", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Late at night the Guru Granth Sahib is carried in a palanquin to the Akal Takht; it returns before dawn." },
      { name: "Evening at Sadda Pind", slot: "evening", hrs: 3, tags: ["art", "food"], note: "A recreated Punjabi village with folk performances, crafts and a long food spread." }
    ],
    dayTrips: [
      { name: "Tarn Taran Sahib", hrs: 4, tags: ["spiritual", "heritage"], note: "About 25 km south, with one of the largest sarovars of any gurdwara." }
    ],
    wiki: "Golden Temple"
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    native: "ऋषिकेश",
    state: "uttarakhand",
    lat: 30.0869, lng: 78.2676,
    idealDays: 3,
    bestTime: "September to November and February to May",
    blurb: "Rishikesh is where the Ganga leaves the hills, fast and green, flowing between ashrams, yoga schools and cafes. The town is vegetarian and alcohol-free, and days start early with a river dip and end with aarti.",
    arrive: "Jolly Grant Airport near Dehradun is about 20 km away, and Yog Nagari Rishikesh station has some trains, though Haridwar Junction, 25 km south, has many more.",
    getAround: "Shared autos run between town, Ram Jhula and Tapovan; on the east bank you mostly walk.",
    attractions: [
      { name: "Triveni Ghat aarti", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The town's biggest evening aarti, with more locals than visitors." },
      { name: "Parmarth Niketan aarti", hrs: 1, slot: "evening", tags: ["spiritual", "art"], cost: 0, closed: null, note: "Sit on the ghat steps early; the aarti starts around sunset with kirtan and singing." },
      { name: "Ram Jhula", hrs: 0.5, slot: "any", tags: ["heritage"], cost: 0, closed: null, note: "The suspension bridge between Shivanand Nagar and Swarg Ashram; watch out for monkeys and scooters." },
      { name: "Swarg Ashram", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The car-free east bank, lined with ashrams, bookshops and ayurvedic stores." },
      { name: "Beatles Ashram (Chaurasi Kutia)", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 150, closed: null, note: "Maharishi Mahesh Yogi's abandoned ashram, its walls now covered in murals." },
      { name: "Neer Garh Waterfall", hrs: 2, slot: "morning", tags: ["nature"], cost: 30, closed: null, note: "A short uphill walk from the Badrinath road to a chain of pools; wear proper shoes." },
      { name: "Vashishta Gufa", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A meditation cave about 25 km upriver, with a quiet sandy beach below it." },
      { name: "Kunjapuri Devi Temple at sunrise", hrs: 3, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Leave by 5 am; on a clear morning you see the snow peaks of the Garhwal Himalaya." },
      { name: "Tera Manzil Temple", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Thirteen storeys of shrines; the upper floors look down on the river." }
    ],
    food: [
      { name: "Thali", where: "Chotiwala, Swarg Ashram", note: "A Rishikesh landmark for decades; look for the man dressed as the mascot outside." },
      { name: "Aloo puri and kachori", where: "Triveni Ghat bazaar", note: "A cheap, filling breakfast after the morning dip." },
      { name: "South Indian breakfast", where: "Madras Cafe, near Ram Jhula", note: "Dosas, idlis and filter coffee, popular with ashram visitors." },
      { name: "Garhwali food: mandua roti and kafuli", where: "Dhabas on the Badrinath road towards Shivpuri", note: "Finger millet rotis with a spinach and fenugreek curry from the hills." }
    ],
    experiences: [
      { name: "White-water rafting from Shivpuri", slot: "morning", hrs: 3, tags: ["adventure", "nature"], note: "The 16 km run from Shivpuri is the usual pick; rafting stops in the monsoon, roughly July to mid-September." },
      { name: "Drop-in yoga class", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Most ashrams in Swarg Ashram and Tapovan take drop-ins; ask the day before." },
      { name: "Bungee jump at Mohan Chatti", slot: "afternoon", hrs: 3, tags: ["adventure"], note: "Jumpin Heights runs it from a platform over a river gorge, about 25 km out." }
    ],
    dayTrips: [
      { name: "Neelkanth Mahadev Temple", hrs: 5, tags: ["spiritual", "nature"], note: "A forest drive of about 30 km; very crowded during the Shravan month." },
      { name: "Rajaji National Park, Chilla range", hrs: 5, tags: ["wildlife"], note: "Jeep safaris for elephants and birds, open roughly mid-November to mid-June." }
    ],
    wiki: "Lakshman Jhula"
  },
  {
    id: "leh",
    name: "Leh",
    native: "लेह",
    state: "ladakh",
    lat: 34.1526, lng: 77.5771,
    idealDays: 5,
    bestTime: "June to September",
    blurb: "Leh sits at about 3,500 metres in the dry Indus valley, with a nine-storey palace above an old town of mud-brick houses. Mornings are cold and bright, the air is thin, and there's a monastery on nearly every hill around.",
    arrive: "Kushok Bakula Rimpochee Airport has daily flights from Delhi; there's no railway, and the roads from Manali and Srinagar open only in summer.",
    getAround: "Taxis from the local union stand are the usual way to reach monasteries and lakes; rest for your first 36 to 48 hours before doing anything tiring.",
    attractions: [
      { name: "Leh Palace", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Climb to the roof for views of Stok Kangri across the valley." },
      { name: "Shanti Stupa", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Built by Japanese monks in 1991; drive up or climb the steps for sunset over Leh." },
      { name: "Namgyal Tsemo Gompa", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 30, closed: null, note: "Prayer flags and a small monastery on the ridge above the palace; steep, so go slowly." },
      { name: "Thiksey Monastery", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 50, closed: null, note: "Reach by 6 am to sit in on the morning prayers with horns and drums." },
      { name: "Hemis Monastery", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 100, closed: null, note: "The largest monastery in Ladakh; its masked dance festival falls in June or July." },
      { name: "Shey Palace", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 30, closed: null, note: "The old summer palace, with a large seated Buddha in gilded copper." },
      { name: "Hall of Fame", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 50, closed: null, note: "An Army museum with sections on Siachen and the Kargil war." },
      { name: "Indus and Zanskar confluence", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "The green Indus meets the muddy Zanskar near Nimmu, about 35 km west of Leh." },
      { name: "Magnetic Hill", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "An optical illusion on the Srinagar road that seems to pull cars uphill." },
      { name: "Gurudwara Pathar Sahib", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Run by the Army, who serve tea and langar to everyone passing." },
      { name: "Leh Main Bazaar and Old Town", hrs: 1.5, slot: "evening", tags: ["markets", "heritage"], cost: 0, closed: null, note: "Apricots, pashmina and thangkas; walk up into the restored Old Town lanes behind the bazaar." }
    ],
    food: [
      { name: "Thukpa", where: "Main Bazaar eateries", note: "Noodle soup with vegetables or mutton; the right food for a cold evening." },
      { name: "Momos", where: "Small cafes in the Old Town lanes", note: "Steamed or fried, with a fiery red chutney." },
      { name: "Skyu", where: "Homestays in Changspa and the villages", note: "A Ladakhi stew of thumb-pressed pasta with vegetables; ask your host a day ahead." },
      { name: "Butter tea (gur gur chai)", where: "Monasteries and homestays", note: "Salty tea churned with butter; it takes some getting used to." },
      { name: "Khambir bread with apricot jam", where: "Bakeries along Main Bazaar", note: "Thick Ladakhi bread, best warm with local apricot jam." }
    ],
    experiences: [
      { name: "Dinner in a Ladakhi home", slot: "evening", hrs: 2, tags: ["food", "heritage"], note: "Village homestays near Leh will cook skyu or thukpa for guests; book through your guesthouse." },
      { name: "River rafting on the Indus", slot: "afternoon", hrs: 3, tags: ["adventure", "nature"], note: "Gentle Indus stretches suit beginners; the Zanskar runs from Chilling are rougher." },
      { name: "Stargazing outside town", slot: "evening", hrs: 1.5, tags: ["nature"], note: "Skies are clear and dark on most summer nights; drive a few kilometres away from the town lights." }
    ],
    dayTrips: [
      { name: "Pangong Tso", hrs: 12, tags: ["nature"], note: "About five hours each way over the Chang La; staying overnight near the lake is easier on the body, and permit rules change, so check first." },
      { name: "Alchi and Likir", hrs: 7, tags: ["heritage", "spiritual"], note: "Alchi has some of the oldest Buddhist wall paintings in Ladakh, from around the 11th century." }
    ],
    wiki: "Leh Palace"
  },
  {
    id: "srinagar",
    name: "Srinagar",
    native: "سرینگر",
    state: "jammu-kashmir",
    lat: 34.0837, lng: 74.7973,
    idealDays: 4,
    bestTime: "April to October",
    blurb: "Srinagar is a lake city of houseboats, Mughal gardens and wooden mosques, with the Zabarwan hills behind it. Shikaras do the work cars do elsewhere, and the old city along the Jhelum is full of papier-mache workshops and bakery smells.",
    arrive: "Sheikh ul-Alam International Airport is about 15 km from the city centre, and Srinagar railway station at Nowgam has direct trains to Katra.",
    getAround: "Use taxis for the gardens along Boulevard Road and shikaras on Dal Lake, and settle the shikara rate by the hour at the ghat.",
    attractions: [
      { name: "Dal Lake and Boulevard Road", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Walk the Boulevard at sunset and watch the houseboat lights come on." },
      { name: "Nishat Bagh", hrs: 1.5, slot: "morning", tags: ["heritage", "nature"], cost: 25, closed: null, note: "Twelve terraces drop down to the lake, with the Zabarwan hills right behind." },
      { name: "Shalimar Bagh", hrs: 1.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 25, closed: null, note: "Jahangir built it for Nur Jahan; the chinar trees turn red in October and November." },
      { name: "Chashme Shahi", hrs: 1, slot: "morning", tags: ["heritage", "nature"], cost: 25, closed: null, note: "The smallest Mughal garden here, built around a freshwater spring." },
      { name: "Pari Mahal", hrs: 1, slot: "evening", tags: ["heritage"], cost: 25, closed: null, note: "Terraced ruins above Chashme Shahi with a wide view of the lake at sunset." },
      { name: "Hazratbal Shrine", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "The white marble shrine on the north shore of Dal; dress modestly, and women may only enter part of it." },
      { name: "Jamia Masjid", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Its roof rests on 378 deodar pillars, each a single tree trunk." },
      { name: "Khanqah-e-Moula", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "A wooden shrine on the Jhelum with painted papier-mache interiors; non-Muslims usually look in from the door." },
      { name: "Shankaracharya Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Around 240 steps up a hill over the city; phones and cameras are usually not allowed." },
      { name: "Indira Gandhi Memorial Tulip Garden", hrs: 1.5, slot: "morning", tags: ["nature"], cost: 75, closed: null, note: "Only open for a few weeks from late March into April, when the tulips bloom." },
      { name: "Old city walk", hrs: 2, slot: "afternoon", tags: ["heritage", "markets"], cost: 0, closed: null, note: "Walk between the old Jhelum bridges; the lanes near Zaina Kadal are full of copper and spice shops." }
    ],
    food: [
      { name: "Wazwan: rista, gushtaba and rogan josh", where: "Ahdoos, Residency Road", note: "A Srinagar restaurant since the early 20th century; order a mixed plate if you can't do a full feast." },
      { name: "Noon chai with girda", where: "Neighbourhood kandur bakeries", note: "Pink salted tea with a round, fresh bread; the bakeries open before dawn." },
      { name: "Harissa", where: "Old city shops around Aali Kadal, winter mornings", note: "Slow-cooked mutton pounded smooth, eaten with bread from about November to March." },
      { name: "Kahwa", where: "Stalls along the Boulevard", note: "Green tea with saffron, cardamom and almonds." },
      { name: "Seekh kebabs", where: "Khayam Chowk, evenings", note: "A street of grills that comes alive after dark." }
    ],
    experiences: [
      { name: "Shikara ride on Dal Lake", slot: "evening", hrs: 2, tags: ["nature"], note: "Go out an hour before sunset and drift past the floating gardens and the Char Chinar island." },
      { name: "Floating vegetable market at dawn", slot: "morning", hrs: 2, tags: ["markets"], note: "Farmers trade from boats on Dal Lake just after first light; book a shikara the night before." },
      { name: "Papier-mache workshop visit", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "In the old city you can watch boxes and ornaments being painted by hand." }
    ],
    dayTrips: [
      { name: "Gulmarg", hrs: 9, tags: ["nature", "adventure"], note: "Ride the Gulmarg Gondola, one of the highest cable cars in the world; book tickets online ahead." },
      { name: "Pahalgam", hrs: 10, tags: ["nature"], note: "The Lidder valley, about 95 km away; Betaab Valley and Aru are short drives from there." }
    ],
    wiki: "Dal Lake"
  },
  {
    id: "manali",
    name: "Manali",
    native: "मनाली",
    state: "himachal-pradesh",
    lat: 32.2432, lng: 77.1892,
    idealDays: 4,
    bestTime: "March to June and September to November",
    blurb: "Manali sits at the head of the Kullu valley, among apple orchards and deodar forest, with the Beas running loud below the town. Old Manali and Vashisht still feel like villages, while the Mall Road side is busy with honeymooners and snow-trip traffic.",
    arrive: "Bhuntar Airport near Kullu is about 50 km south, and the nearest practical railway station is Chandigarh, around eight hours by road; most people come on an overnight Volvo bus from Delhi.",
    getAround: "Walk between Old Manali, Mall Road and Vashisht, and book taxis from the union stand for Solang and the Atal Tunnel.",
    attractions: [
      { name: "Hidimba Devi Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A 16th-century wooden pagoda temple in a deodar grove; go early to beat the queue." },
      { name: "Old Manali", hrs: 2, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "Cafes along the stream, with old wooden village houses further up the lane." },
      { name: "Vashisht hot springs", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Separate baths for men and women next to the temple; the water stays hot all year." },
      { name: "Manu Temple", hrs: 0.5, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Said to be the only temple to the sage Manu, up a steep lane in Old Manali." },
      { name: "Solang Valley", hrs: 3, slot: "morning", tags: ["adventure", "nature"], cost: 0, closed: null, note: "Paragliding and zorbing in summer, snow and beginner skiing in winter; prices are per activity." },
      { name: "Jogini Falls", hrs: 2.5, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A walk of about 3 km from Vashisht through orchards to a tall waterfall." },
      { name: "Mall Road", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Kullu shawls, Himachali caps and roasted corn; the road is pedestrian in the centre." },
      { name: "Himalayan Nyingmapa Gompa", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "A small Tibetan monastery near the Mall, built by refugee families." },
      { name: "Van Vihar", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 20, closed: null, note: "A deodar park along the Beas opposite the Mall, with boating on a small pond." }
    ],
    food: [
      { name: "Siddu", where: "Stalls on Mall Road and in Old Manali", note: "A steamed wheat bun stuffed with walnut or poppy seed paste, eaten with ghee." },
      { name: "Grilled trout", where: "Johnson's Cafe, Circuit House Road", note: "Local trout, a Manali favourite for years; ask for it grilled with lemon butter." },
      { name: "Himachali thali", where: "Restaurants around Mall Road that list a local thali", note: "Look for madra, a chickpea curry in yoghurt, and sepu vadi." },
      { name: "Thukpa and momos", where: "Tibetan cafes near the gompa", note: "Warm and cheap after a cold day out." }
    ],
    experiences: [
      { name: "Paragliding at Solang", slot: "morning", hrs: 1.5, tags: ["adventure"], note: "Short tandem flights; go in the morning when winds are calmer, and check the operator's licence." },
      { name: "Apple orchard walk", slot: "afternoon", hrs: 2, tags: ["nature", "food"], note: "Picking season runs roughly August to October; many homestays let you walk their orchards." },
      { name: "Live music in an Old Manali cafe", slot: "evening", hrs: 2, tags: ["art", "food"], note: "Several cafes host acoustic sets on weekend nights in season." }
    ],
    dayTrips: [
      { name: "Atal Tunnel and Sissu", hrs: 6, tags: ["nature"], note: "The 9 km tunnel opens into Lahaul; Sissu has a waterfall and wide valley views." },
      { name: "Naggar Castle and Roerich Art Gallery", hrs: 5, tags: ["heritage", "art"], note: "The old castle of the Kullu rajas and Nicholas Roerich's estate, about 20 km down the valley." }
    ],
    wiki: "Solang Valley"
  },
  {
    id: "khajuraho",
    name: "Khajuraho",
    native: "खजुराहो",
    state: "madhya-pradesh",
    lat: 24.8318, lng: 79.9199,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Khajuraho is a small, flat town built around the Chandela temples of roughly 950 to 1050 AD, carved inside and out with gods, dancers, warriors and lovers. It is quiet and easy to cycle, and the sandstone looks warmest at sunrise.",
    arrive: "Khajuraho Airport has a few flights from Delhi and Varanasi, and Khajuraho railway station is about 8 km from town.",
    getAround: "Rent a bicycle for the Eastern and Southern groups; the Western Group is a short walk from most hotels.",
    attractions: [
      { name: "Western Group of Temples", hrs: 3, slot: "morning", tags: ["heritage", "art"], cost: 40, closed: null, note: "Kandariya Mahadeva is the largest; the Lakshmana temple has the best-kept friezes." },
      { name: "Matangeshwar Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "The only temple here still in daily worship, right next to the Western Group." },
      { name: "Chausath Yogini Temple", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The oldest temple at Khajuraho, a granite ruin by Shiv Sagar lake." },
      { name: "Eastern Group (Jain temples)", hrs: 1.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The Parsvanath temple has some of the finest carving at Khajuraho and is still a working Jain shrine." },
      { name: "Javari and Vamana temples", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Two small temples in the fields near the old village, usually empty." },
      { name: "Southern Group: Duladeo and Chaturbhuj", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Chaturbhuj faces west, so come for sunset." },
      { name: "Archaeological Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 10, closed: "Friday", note: "Sculptures that fell or were moved from the temples, seen up close at eye level." },
      { name: "Adivart Tribal and Folk Art Museum", hrs: 1, slot: "afternoon", tags: ["art"], cost: 10, closed: null, note: "Homes, crafts and paintings of Madhya Pradesh's tribal communities." },
      { name: "Old village walk", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "The village between the Eastern Group and town still has painted mud houses." }
    ],
    food: [
      { name: "Poha and jalebi", where: "Breakfast stalls near the bus stand", note: "Madhya Pradesh's breakfast, sprinkled with sev and a squeeze of lemon." },
      { name: "Thali on a temple-view terrace", where: "Raja Cafe, facing the Western Group", note: "Long-running cafe on the main square with a view of the temple spires." },
      { name: "Dal bafla", where: "Dhabas around the main square", note: "The MP cousin of dal baati, boiled then baked and soaked in ghee." },
      { name: "Bafauri", where: "Small local eateries in town", note: "Steamed chana dal dumplings, a Bundelkhand snack that's lighter than it sounds." }
    ],
    experiences: [
      { name: "Light and sound show at the Western Group", slot: "evening", hrs: 1, tags: ["heritage"], note: "The English show starts after dark; carry mosquito repellent." },
      { name: "Folk dance evening", slot: "evening", hrs: 1.5, tags: ["art"], note: "Bundeli rai and other Madhya Pradesh dances are staged in town on most evenings in season." },
      { name: "Cycling to the villages", slot: "morning", hrs: 2, tags: ["heritage", "nature"], note: "Flat roads past fields and lakes connect the three temple groups." }
    ],
    dayTrips: [
      { name: "Panna National Park", hrs: 6, tags: ["wildlife", "nature"], note: "A tiger reserve about 25 km away, with jeep safaris and boat rides on the Ken river." },
      { name: "Raneh Falls", hrs: 4, tags: ["nature"], note: "A canyon of red, grey and pink granite on the Ken, about 20 km out; best after the monsoon." }
    ],
    wiki: "Kandariya Mahadeva Temple"
  },
  {
    id: "kutch",
    name: "Kutch",
    native: "કચ્છ",
    state: "gujarat",
    lat: 23.2420, lng: 69.6669,
    idealDays: 3,
    bestTime: "November to February",
    blurb: "Kutch is a huge district of salt desert, grassland and craft villages, with Bhuj as the base. The Great Rann dries to a white crust in winter, and villages such as Bhujodi, Ajrakhpur and Nirona still live by weaving, block printing and rogan painting.",
    arrive: "Bhuj Airport has flights from Mumbai, and Bhuj railway station has overnight trains from Mumbai and Ahmedabad.",
    getAround: "Hire a car with a driver for your whole stay; distances are long, the White Rann is about 80 km from Bhuj, and buses are rare.",
    attractions: [
      { name: "White Rann at Dhordo", hrs: 3, slot: "evening", tags: ["nature"], cost: 100, closed: null, note: "Get the permit online or at the Bhirandiyara checkpost; full moon nights are the busiest." },
      { name: "Kala Dungar", hrs: 1.5, slot: "evening", tags: ["nature", "spiritual"], cost: 0, closed: null, note: "The highest point in Kutch, with a view over the Rann and a Dattatreya temple at the top." },
      { name: "Aina Mahal", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 50, closed: null, note: "An 18th-century palace of mirrors and Venetian glass, partly repaired after the 2001 earthquake." },
      { name: "Prag Mahal", hrs: 1, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "An Italian Gothic palace next door with a clock tower; parts are still damaged from 2001." },
      { name: "Kutch Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 10, closed: null, note: "Gujarat's oldest museum, with Kshatrapa inscriptions and tribal craft galleries." },
      { name: "Bhujodi", hrs: 2, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Vankar weavers work pit looms in their homes; buy straight from the family." },
      { name: "Ajrakhpur", hrs: 1.5, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "Khatri families print ajrakh with wooden blocks and natural dyes; the washing and printing happen in the morning." },
      { name: "Nirona", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A Khatri family here keeps rogan alive, painting cloth with a thick castor-oil paste." },
      { name: "Hodka village", hrs: 1.5, slot: "afternoon", tags: ["art", "heritage"], cost: 0, closed: null, note: "Round bhunga mud houses and fine embroidery by Meghwal and Halepotra families." },
      { name: "Chhari Dhand wetland", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A seasonal wetland where flamingos and cranes gather in winter; take a local guide." },
      { name: "Hamirsar Lake", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The lake in the middle of Bhuj, a quiet place for an evening walk." }
    ],
    food: [
      { name: "Dabeli", where: "Street stalls in Bhuj and Mandvi", note: "Kutch's own spiced potato bun with pomegranate and peanuts; it started in Mandvi." },
      { name: "Kutchi thali with bajra rotla", where: "Thali restaurants in Bhuj town", note: "Millet bread, kadhi, shaak and a big glass of chhaas." },
      { name: "Khichdi and kadhi", where: "Village homes and the Dhordo tent city", note: "The simple evening meal of Kutch, eaten with ghee and garlic chutney." },
      { name: "Chhaas", where: "Any dhaba on the highway", note: "Spiced buttermilk that keeps you going in the desert sun." }
    ],
    experiences: [
      { name: "Rann Utsav at Dhordo", slot: "evening", hrs: 3, tags: ["art", "food"], note: "The tent city runs roughly November to February, with folk music, craft stalls and camel carts." },
      { name: "Full moon on the White Rann", slot: "evening", hrs: 2, tags: ["nature"], note: "The salt glows under a full moon; carry a jacket, it gets cold after dark." },
      { name: "Block printing session in Ajrakhpur", slot: "morning", hrs: 3, tags: ["art"], note: "Several printing families teach a short session; book a day ahead." }
    ],
    dayTrips: [
      { name: "Dholavira", hrs: 10, tags: ["heritage"], note: "A Harappan city on Khadir Bet, about four hours each way; stay overnight if you can." },
      { name: "Mandvi", hrs: 7, tags: ["beach", "heritage"], note: "Wooden dhows are still built by hand at the shipyard, and the Vijay Vilas Palace is just outside town." }
    ],
    wiki: "Rann of Kutch"
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    native: "અમદાવાદ",
    state: "gujarat",
    lat: 23.0225, lng: 72.5714,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Ahmedabad's walled city was India's first UNESCO World Heritage City, a maze of pols, gated lanes of carved wooden houses. It's also a busy business city that eats late, with night food markets going well past midnight.",
    arrive: "Sardar Vallabhbhai Patel International Airport is about 10 km out, and most trains use Ahmedabad Junction at Kalupur.",
    getAround: "Autos are cheap, and the BRTS buses and Metro help with longer hops; walk the pols, where cars can't go.",
    attractions: [
      { name: "Sabarmati Ashram", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Gandhi lived here from 1917 to 1930 and set out on the Dandi March from here." },
      { name: "Sidi Saiyyed Mosque", hrs: 0.5, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Its carved stone window of an intertwined tree is the city's emblem; women view it from outside." },
      { name: "Adalaj Stepwell", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Five storeys deep, built in the late 1400s; the lower levels stay cool even in summer." },
      { name: "Calico Museum of Textiles", hrs: 2.5, slot: "morning", tags: ["art", "heritage"], cost: 0, closed: "Wednesday", note: "Free, but only on a guided tour with limited places, so book well ahead." },
      { name: "Jama Masjid", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Built by Ahmed Shah in 1424, with a forest of 260 pillars in the prayer hall." },
      { name: "Bhadra Fort and Teen Darwaza", hrs: 1, slot: "afternoon", tags: ["heritage", "markets"], cost: 0, closed: null, note: "The street market around Teen Darwaza sells everything from cloth to kitchenware." },
      { name: "Hutheesing Jain Temple", hrs: 1, slot: "morning", tags: ["spiritual", "art"], cost: 0, closed: null, note: "A white marble temple from 1848 with a tall carved pillar in front." },
      { name: "Rani no Hajiro", hrs: 0.5, slot: "afternoon", tags: ["heritage", "markets"], cost: 0, closed: null, note: "The queens' tombs, tucked behind a busy market of bandhani and festival clothes." },
      { name: "Dada Harir Stepwell", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Less visited than Adalaj and right in the city at Asarwa." },
      { name: "Manek Chowk", hrs: 2, slot: "evening", tags: ["food", "markets"], cost: 0, closed: null, note: "Gold and silver shops by day, food stalls from about 9 pm until late." },
      { name: "Kankaria Lake", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 25, closed: null, note: "A round lake with a promenade, toy train and food stalls, busy with families after dark." },
      { name: "Sabarmati Riverfront and Atal Bridge", hrs: 1, slot: "evening", tags: ["nature"], cost: 30, closed: null, note: "The Atal Bridge footbridge lights up after sunset." }
    ],
    food: [
      { name: "Gujarati thali", where: "Agashiye, House of MG, Lal Darwaja", note: "A rooftop thali that keeps coming until you put your hand over the plate." },
      { name: "Fafda and jalebi", where: "Chandravilas, Gandhi Road", note: "One of the city's oldest restaurants, open since around 1900." },
      { name: "Khaman", where: "Das Khaman House", note: "Soft, tangy steamed gram flour cakes with green chutney." },
      { name: "Pav bhaji and chocolate sandwiches", where: "Manek Chowk night market", note: "Butter-heavy and late-night; the queues are the guide." }
    ],
    experiences: [
      { name: "Heritage Walk of the old city", slot: "morning", hrs: 2.5, tags: ["heritage"], note: "The municipal walk starts at 8 am from the Swaminarayan Temple in Kalupur and winds through the pols." },
      { name: "Garba during Navratri", slot: "evening", hrs: 3, tags: ["art"], note: "Nine nights of dancing in September or October; many society garbas welcome visitors in traditional dress." },
      { name: "Law Garden night market", slot: "evening", hrs: 1.5, tags: ["markets", "food"], note: "Mirror-work and embroidered clothes from Kutch and Saurashtra, plus food stalls." },
      { name: "Kite flying on Uttarayan", slot: "morning", hrs: 4, tags: ["art"], note: "On 14 January the whole city is on its rooftops; ask a pol house to host you." }
    ],
    dayTrips: [
      { name: "Rani ki Vav, Patan and Modhera Sun Temple", hrs: 9, tags: ["heritage"], note: "Rani ki Vav is the stepwell on the ₹100 note; Modhera is about 35 km from Patan." },
      { name: "Nal Sarovar", hrs: 5, tags: ["wildlife", "nature"], note: "A large wetland about 60 km away; flamingos and pelicans in winter, best at sunrise." }
    ],
    wiki: "Sabarmati Ashram"
  },
  {
    id: "mumbai",
    name: "Mumbai",
    native: "मुंबई",
    state: "maharashtra",
    lat: 19.0760, lng: 72.8777,
    idealDays: 3,
    bestTime: "November to February",
    blurb: "Mumbai runs on local trains, vada pav and very little sleep. South Mumbai has the Victorian Gothic and Art Deco buildings along the sea, while the suburbs hold the film studios, beaches and the city's best street food.",
    arrive: "Chhatrapati Shivaji Maharaj International Airport handles most flights, and long-distance trains end at CSMT, Mumbai Central, Lokmanya Tilak Terminus or Bandra Terminus.",
    getAround: "Use local trains outside rush hour, the Metro in the suburbs, and black-and-yellow meter taxis in South Mumbai.",
    attractions: [
      { name: "Gateway of India", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Ferries to Elephanta leave from the jetty here; come early before the crowds." },
      { name: "Chhatrapati Shivaji Maharaj Terminus", hrs: 0.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "A working station and a World Heritage Site; see it from across the road when it's lit up." },
      { name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya", hrs: 2.5, slot: "afternoon", tags: ["art", "heritage"], cost: 150, closed: null, note: "The old Prince of Wales Museum; the Indus Valley and miniature painting galleries are the ones to see." },
      { name: "Kala Ghoda", hrs: 1.5, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Galleries, the Jehangir Art Gallery and old cafes; the arts festival is in February." },
      { name: "Marine Drive", hrs: 1.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Sit on the sea wall at sunset and watch the curve light up as the Queen's Necklace." },
      { name: "Girgaum Chowpatty", hrs: 1, slot: "evening", tags: ["beach", "food"], cost: 0, closed: null, note: "Bhel puri and kulfi on the sand; busiest on weekend nights." },
      { name: "Banganga Tank", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An old temple tank in Walkeshwar, surrounded by shrines and old homes." },
      { name: "Haji Ali Dargah", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "Reached by a causeway that goes under water at high tide, so check the tide times." },
      { name: "Mahalaxmi Dhobi Ghat", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "See the open-air laundry from the bridge at Mahalaxmi station." },
      { name: "Colaba Causeway", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Street stalls for clothes and trinkets; Leopold Cafe and Cafe Mondegar are on this stretch." },
      { name: "Crawford Market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Officially Mahatma Jyotiba Phule Mandai; look up at the stone friezes by Lockwood Kipling." },
      { name: "Kanheri Caves", hrs: 2.5, slot: "morning", tags: ["heritage", "nature"], cost: 100, closed: null, note: "Buddhist caves inside Sanjay Gandhi National Park; you pay for the park and the caves separately." }
    ],
    food: [
      { name: "Vada pav", where: "Ashok Vada Pav, near Kirti College, Dadar", note: "The city's snack; this stall is the one locals argue is the best." },
      { name: "Pav bhaji", where: "Sardar Refreshments, Tardeo", note: "Ask for the amul version, it comes swimming in butter." },
      { name: "Berry pulao", where: "Britannia & Co., Ballard Estate", note: "An old Irani cafe that opens only for lunch." },
      { name: "Bun maska and Irani chai", where: "Kyani & Co., Marine Lines", note: "Open since 1904; dunk the bun in the chai." },
      { name: "Bombil fry and prawn gassi", where: "Mahesh Lunch Home, Fort", note: "Mangalorean seafood; ask what came in fresh that day." }
    ],
    experiences: [
      { name: "Dharavi walking tour", slot: "morning", hrs: 2.5, tags: ["art", "markets"], note: "Go with a community-run tour to see recycling, pottery and leather workshops; no photos unless asked." },
      { name: "Local train ride", slot: "afternoon", hrs: 1, tags: ["heritage"], note: "Ride from Churchgate towards Bandra outside rush hour; women can use the ladies' coach." },
      { name: "Bandra Bandstand and Carter Road", slot: "evening", hrs: 2, tags: ["food", "nature"], note: "Seafront walks with snack carts, and Bandra Fort for the sunset." }
    ],
    dayTrips: [
      { name: "Elephanta Caves", hrs: 5, tags: ["heritage", "spiritual"], note: "An hour by ferry from the Gateway; the caves are closed on Mondays, so check the time of the last boat back." }
    ],
    wiki: "Marine Drive, Mumbai"
  },
  {
    id: "aurangabad",
    name: "Chhatrapati Sambhajinagar (Aurangabad)",
    native: "छत्रपती संभाजीनगर",
    state: "maharashtra",
    lat: 19.8762, lng: 75.3433,
    idealDays: 3,
    bestTime: "July to March",
    blurb: "Chhatrapati Sambhajinagar is a Deccan city of old gates, Mughal tombs and himroo weavers, and the base for the Ellora and Ajanta caves. Plan your days around the cave closures and the long drive to Ajanta.",
    arrive: "The city airport at Chikalthana has flights from Delhi, Mumbai and Hyderabad, and the railway station has direct trains from Mumbai and Hyderabad.",
    getAround: "Hire a car for the caves, since Ellora is about 30 km and Ajanta about 100 km away; in town, autos are fine.",
    attractions: [
      { name: "Ellora Caves", hrs: 4, slot: "morning", tags: ["heritage", "spiritual", "art"], cost: 40, closed: "Tuesday", note: "Thirty-four Buddhist, Hindu and Jain caves; start with the Kailasa temple, cave 16, before the tour buses." },
      { name: "Grishneshwar Temple", hrs: 1, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "One of the twelve jyotirlingas, about 1 km from Ellora; men remove their shirts to enter the sanctum." },
      { name: "Khuldabad", hrs: 1, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Aurangzeb's plain open-air grave is here, on the road to Ellora." },
      { name: "Daulatabad Fort", hrs: 2.5, slot: "morning", tags: ["heritage", "adventure"], cost: 25, closed: null, note: "The climb through the dark passage to the top takes about an hour; carry a torch and water." },
      { name: "Bibi ka Maqbara", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 25, closed: null, note: "Built by Aurangzeb's son for his mother; late afternoon light suits the marble best." },
      { name: "Aurangabad Caves", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 25, closed: null, note: "Buddhist caves on the hill behind the university, usually empty." },
      { name: "Panchakki", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 20, closed: null, note: "A 17th-century water mill fed by an underground channel from the hills." },
      { name: "Old city gates walk", hrs: 1.5, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Once called the city of 52 gates; Bhadkal Gate and Delhi Gate still stand." },
      { name: "Gulmandi market", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The old city market for paithani, himroo shawls and street snacks." }
    ],
    food: [
      { name: "Naan qalia", where: "Old city around Buddi Lane", note: "Mutton curry with naan, the city's own dish from its Mughal camp days." },
      { name: "Misal pav", where: "Stalls around Gulmandi", note: "Spicy sprouted moth curry with farsan on top; ask for less tarri if you can't take the heat." },
      { name: "Pithla bhakri", where: "Maharashtrian thali places on Jalna Road", note: "Besan curry with jowar bhakri and raw onion, simple and filling." },
      { name: "Biryani and kebabs", where: "Restaurants around Shahganj", note: "Deccani biryani, milder and more fragrant than the Hyderabadi kind." }
    ],
    experiences: [
      { name: "Himroo weaving workshop", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Himroo, a cotton and silk brocade, is still woven on handlooms in the old city." },
      { name: "Naan qalia dinner in the old city", slot: "evening", hrs: 1.5, tags: ["food"], note: "Go with someone local to the small family places near Buddi Lane." },
      { name: "Sunset at Salim Ali Lake", slot: "evening", hrs: 1, tags: ["nature", "wildlife"], note: "A city lake named after the ornithologist, with herons and egrets at dusk." }
    ],
    dayTrips: [
      { name: "Ajanta Caves", hrs: 10, tags: ["heritage", "art"], note: "About 100 km away and closed on Mondays; take the shuttle bus from the T-junction and see caves 1, 2, 16, 17 and 26." },
      { name: "Lonar Crater", hrs: 10, tags: ["nature"], note: "A lake in a meteor crater, about four hours away, with old temples around the rim." }
    ],
    wiki: "Bibi Ka Maqbara"
  },
  {
    id: "goa",
    name: "Goa",
    native: "गोंय",
    state: "goa",
    lat: 15.4909, lng: 73.8278,
    idealDays: 4,
    bestTime: "November to February",
    blurb: "Goa is a small state with two moods: the busy north around Baga, Anjuna and the clubs, and the slower south of Palolem and Agonda. In between are Portuguese-era churches, whitewashed villages, fish thalis and long lunches.",
    arrive: "Flights land at Dabolim or at Manohar International Airport at Mopa in the north, and the main railway stations are Madgaon and Thivim.",
    getAround: "Rent a scooter or hire a taxi, since buses are slow; agree taxi fares first or use the GoaMiles app.",
    attractions: [
      { name: "Basilica of Bom Jesus", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "St Francis Xavier's remains lie here; cover shoulders and knees." },
      { name: "Se Cathedral", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Across the road from Bom Jesus; its Golden Bell is the largest in Goa." },
      { name: "Fontainhas", hrs: 1.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Panaji's Latin Quarter of yellow and blue houses; walk down Rua 31 de Janeiro." },
      { name: "Our Lady of the Immaculate Conception Church", hrs: 0.5, slot: "evening", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "The white zigzag staircase in central Panaji looks best lit up at night." },
      { name: "Fort Aguada", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "A 17th-century Portuguese fort and lighthouse at Sinquerim; go for sunset." },
      { name: "Chapora Fort", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A short scramble up from Vagator for sunset over the river mouth." },
      { name: "Anjuna Flea Market", hrs: 3, slot: "afternoon", tags: ["markets"], cost: 0, closed: null, note: "Only on Wednesdays, and only in season, from about November to March." },
      { name: "Palolem Beach", hrs: 3, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A calm, curved bay in the south, good for swimming and kayaking." },
      { name: "Mangeshi Temple", hrs: 1, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "A hilltop temple at Priol with a seven-storey lamp tower in the courtyard." },
      { name: "Divar Island", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Take the free ferry from Old Goa and cycle the island's quiet villages." },
      { name: "Cabo de Rama Fort", hrs: 1.5, slot: "afternoon", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A cliff-top fort in the south with a small church and wide sea views." },
      { name: "Reis Magos Fort", hrs: 1, slot: "morning", tags: ["heritage"], cost: 50, closed: null, note: "A restored fort across the Mandovi from Panaji, with displays on Goa's history." }
    ],
    food: [
      { name: "Fish thali", where: "Ritz Classic, Panaji", note: "Fish curry, rice, a fried fish and sol kadhi; there's often a wait at lunch." },
      { name: "Prawn balchao and pork vindaloo", where: "Viva Panjim, Fontainhas", note: "Goan Catholic home food in an old house." },
      { name: "Ros omelette", where: "Street carts in Panaji and Mapusa, evenings", note: "An omelette drowned in xacuti gravy, eaten with pao." },
      { name: "Bebinca", where: "Bakeries in Fontainhas", note: "A layered coconut and egg dessert; buy a slab to take home." },
      { name: "Chorizo pao and poi", where: "Mapusa Friday market", note: "Spicy Goan sausage in local bread from the market stalls." }
    ],
    experiences: [
      { name: "Spice plantation tour in Ponda", slot: "morning", hrs: 3, tags: ["food", "nature"], note: "Most tours end with a buffet lunch; Sahakari and Savoi are the well-known ones." },
      { name: "Sunset cruise on the Mandovi", slot: "evening", hrs: 1, tags: ["art"], note: "Cheesy but fun, with Goan folk dances on deck; boats leave from the Panaji jetty." },
      { name: "Saturday Night Market at Arpora", slot: "evening", hrs: 3, tags: ["markets", "food"], note: "Saturdays in season only, with live music and food stalls till late." },
      { name: "Dolphin spotting boat trip", slot: "morning", hrs: 1.5, tags: ["wildlife"], note: "Boats go from Palolem or Sinquerim; early mornings have calmer water." }
    ],
    dayTrips: [
      { name: "Dudhsagar Falls", hrs: 7, tags: ["nature"], note: "Shared jeeps from Collem drive you in; the jeep route is closed in the monsoon, roughly June to September." }
    ],
    wiki: "Palolem Beach"
  },
  {
    id: "hampi",
    name: "Hampi",
    native: "ಹಂಪಿ",
    state: "karnataka",
    lat: 15.3350, lng: 76.4600,
    idealDays: 3,
    bestTime: "October to February",
    blurb: "Hampi is the ruined capital of the Vijayanagara empire, spread over a landscape of giant granite boulders and banana fields along the Tungabhadra. You can spend days walking between temples, bazaars and royal buildings, and end each one on a hilltop for sunset.",
    arrive: "Hosapete Junction, 13 km away, is the railway station to use; the nearest airport is the small Jindal Vijaynagar Airport at Toranagallu, and Hubballi has more flights.",
    getAround: "Hire a bicycle, scooter or auto for the day, as the ruins are spread over several kilometres.",
    attractions: [
      { name: "Virupaksha Temple", hrs: 1.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Still in worship; inside, a small hole throws an upside-down image of the gopuram onto a wall." },
      { name: "Vittala Temple", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 40, closed: null, note: "Home of the stone chariot and the musical pillars; the same ticket covers the Lotus Mahal that day." },
      { name: "Lotus Mahal, Zenana Enclosure and Elephant Stables", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Your Vittala ticket gets you in here." },
      { name: "Royal Enclosure and Mahanavami Dibba", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "The carved platform where kings watched the Dasara festival, next to the stepped tank." },
      { name: "Hazara Rama Temple", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Its outer walls carry the Ramayana in long carved panels." },
      { name: "Queen's Bath", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Plain from outside, with arched balconies around the pool inside." },
      { name: "Achyutaraya Temple", hrs: 1, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Reached by the long old bazaar street; usually quiet." },
      { name: "Hemakuta Hill", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "An easy sunset climb right above Hampi Bazaar, among small early temples." },
      { name: "Matanga Hill", hrs: 2, slot: "morning", tags: ["nature", "adventure"], cost: 0, closed: null, note: "The highest point in Hampi; climb before dawn for sunrise with someone who knows the path." },
      { name: "Kadalekalu and Sasivekalu Ganesha", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Two giant monolithic Ganeshas on the southern slope of Hemakuta Hill." },
      { name: "Archaeological Museum, Kamalapur", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 10, closed: "Friday", note: "The scale model of the whole site helps you plan the rest of your visit." }
    ],
    food: [
      { name: "North Karnataka meals with jolada rotti", where: "Mess halls in Hosapete", note: "Jowar rotis with ennegai brinjal curry, chutney powders and curd." },
      { name: "Girmit and mirchi bajji", where: "Evening stalls in Hosapete", note: "A spicy puffed rice mix with chilli fritters on the side." },
      { name: "Filter coffee and idli", where: "Small restaurants in Hampi Bazaar", note: "An early breakfast before the sun gets strong." },
      { name: "Tender coconut and sugarcane juice", where: "Stalls on the road to Vittala Temple", note: "You'll need it by midday." }
    ],
    experiences: [
      { name: "Coracle ride on the Tungabhadra", slot: "afternoon", hrs: 1, tags: ["nature"], note: "Round bamboo boats spin between the boulders; skip it when the river is high." },
      { name: "Bouldering", slot: "morning", hrs: 3, tags: ["adventure"], note: "Hampi's granite is famous with climbers; local outfits rent crash pads and guide beginners." },
      { name: "Sunset from Anjanadri Hill", slot: "evening", hrs: 2, tags: ["spiritual", "nature"], note: "About 575 whitewashed steps to a Hanuman temple, with a view over the river and the ruins." }
    ],
    dayTrips: [
      { name: "Anegundi", hrs: 5, tags: ["heritage", "nature"], note: "The older capital across the river, with Pampa Sarovar, village homestays and craft groups." },
      { name: "Daroji Sloth Bear Sanctuary", hrs: 4, tags: ["wildlife"], note: "Sloth bears come out onto the rocks in the late afternoon; about 15 km from Kamalapur." }
    ],
    wiki: "Virupaksha Temple, Hampi"
  },
  {
    id: "mysuru",
    name: "Mysuru",
    native: "ಮೈಸೂರು",
    state: "karnataka",
    lat: 12.2958, lng: 76.6394,
    idealDays: 2,
    bestTime: "October to February",
    blurb: "Mysuru is the old Wodeyar capital, a calm, green city of palaces, wide roads and sandalwood shops. Dasara in October is its big moment, but on any Sunday evening the palace still lights up with close to a lakh bulbs.",
    arrive: "Mysuru Junction has fast trains from Bengaluru, and most people fly into Kempegowda International Airport in Bengaluru, about 3.5 hours away; the small Mysore Airport has a few flights.",
    getAround: "The city is compact and autos are easy to find; city buses run up Chamundi Hill.",
    attractions: [
      { name: "Mysore Palace", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 120, closed: null, note: "Shoes off at the counter; the Durbar Hall and the painted Dasara procession murals are the highlights." },
      { name: "Mysore Palace illumination", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "On Sundays and public holidays the palace is lit for about 45 minutes after 7 pm." },
      { name: "Chamundi Hill", hrs: 2, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "Take the bus up and walk the 1,000-odd steps down past the giant Nandi." },
      { name: "Devaraja Market", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "Flower stalls, heaps of kumkum and Mysore mallige jasmine." },
      { name: "St Philomena's Church", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A neo-Gothic church with twin spires, said to be modelled on Cologne Cathedral." },
      { name: "Mysore Zoo", hrs: 2.5, slot: "morning", tags: ["wildlife"], cost: 150, closed: "Tuesday", note: "One of the oldest zoos in India, opened in 1892." },
      { name: "Karanji Lake", hrs: 1, slot: "morning", tags: ["nature", "wildlife"], cost: 50, closed: null, note: "A lake with a walk-through aviary and good birding at opening time." },
      { name: "Brindavan Gardens", hrs: 2, slot: "evening", tags: ["nature"], cost: 50, closed: null, note: "Terraced gardens below the KRS dam, 20 km out; the musical fountain runs after sunset." },
      { name: "Government Silk Weaving Factory", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Watch Mysore silk sarees being woven, then buy at the showroom on site." }
    ],
    food: [
      { name: "Butter masala dosa", where: "Hotel Mylari, Nazarbad", note: "Soft, spongy dosas with a dollop of butter; expect a queue in the morning." },
      { name: "Mysore pak", where: "Guru Sweet Mart, Sayyaji Rao Road", note: "Run by the family linked to the sweet's creation in the palace kitchens." },
      { name: "Andhra-style meals", where: "Hotel RRR, Gandhi Square", note: "Spicy unlimited meals on a banana leaf; the mutton fry is a favourite." },
      { name: "Idli, vada and filter coffee", where: "Small darshinis around Devaraja Market", note: "Stand-up breakfast places that open early." }
    ],
    experiences: [
      { name: "Ashtanga yoga in Gokulam", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Gokulam is the city's yoga neighbourhood; some shalas take drop-in students." },
      { name: "Wood inlay workshop", slot: "afternoon", hrs: 1, tags: ["art"], note: "Rosewood inlay is a Mysuru craft; small workshops in the old city let you watch." },
      { name: "Mysuru Dasara", slot: "evening", hrs: 3, tags: ["art", "heritage"], note: "Ten days in September or October with palace lights, concerts and the Jamboo Savari procession; book rooms early." }
    ],
    dayTrips: [
      { name: "Srirangapatna", hrs: 4, tags: ["heritage", "spiritual"], note: "Tipu Sultan's island town, 15 km away, with Daria Daulat Bagh and the Ranganathaswamy temple." },
      { name: "Somanathapura", hrs: 4, tags: ["heritage", "art"], note: "A star-shaped Hoysala temple from 1268, about 35 km away." }
    ],
    wiki: "Mysore Palace"
  },
  {
    id: "kochi",
    name: "Kochi",
    native: "കൊച്ചി",
    state: "kerala",
    lat: 9.9312, lng: 76.2673,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Kochi is an old spice port where Portuguese, Dutch, Jewish and British traders left churches, warehouses and a synagogue among the coconut palms. Fort Kochi and Mattancherry are slow and walkable, while Ernakulam across the water is the modern city.",
    arrive: "Cochin International Airport is at Nedumbassery, about 40 km from Fort Kochi, and trains stop at Ernakulam Junction or Ernakulam Town.",
    getAround: "Ferries and the Water Metro link Ernakulam with Fort Kochi; once there, walk or hire a bicycle.",
    attractions: [
      { name: "Chinese fishing nets", hrs: 1, slot: "evening", tags: ["heritage"], cost: 0, closed: null, note: "Watch the nets being lowered at sunset on the Fort Kochi beach front." },
      { name: "St Francis Church", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Vasco da Gama was first buried here in 1524 before his remains went back to Portugal." },
      { name: "Santa Cruz Basilica", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Step in for the painted ceiling." },
      { name: "Fort Kochi heritage walk", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Princess Street and Burgher Street have the best old Dutch and Portuguese houses." },
      { name: "Mattancherry Palace", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 10, closed: "Friday", note: "The Ramayana murals in the royal bedchamber are among the best in Kerala." },
      { name: "Jew Town, Mattancherry", hrs: 1.5, slot: "afternoon", tags: ["heritage", "markets"], cost: 0, closed: null, note: "Antique and spice shops; the Paradesi Synagogue here is shut on Fridays, Saturdays and Jewish holidays." },
      { name: "Bazaar Road spice warehouses", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Ginger, pepper and cardamom are still traded from old godowns along this road." },
      { name: "David Hall", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A restored 17th-century Dutch bungalow with a gallery and a garden cafe." },
      { name: "Marine Drive, Kochi", hrs: 1, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "The Ernakulam waterfront walkway, busy at sunset." },
      { name: "Cherai Beach", hrs: 3, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "About 25 km north on Vypeen island, with backwaters on one side and sea on the other." }
    ],
    food: [
      { name: "Mutton biryani", where: "Kayees Rahmathulla Hotel, Mattancherry", note: "A biryani with a loyal local crowd; go at lunch, as it can sell out." },
      { name: "Appam and stew", where: "Fort Kochi homestays and cafes", note: "Lacy rice pancakes with a mild coconut milk stew, best at breakfast." },
      { name: "Karimeen pollichathu", where: "Restaurants on the Fort Kochi beach road", note: "Pearl spot fish wrapped in banana leaf with masala and cooked on a pan." },
      { name: "Parotta and beef fry", where: "Small hotels in Mattancherry and Ernakulam", note: "Flaky layered parotta with a dark, peppery beef fry." },
      { name: "Fresh catch, cooked to order", where: "Fish stalls by the Chinese nets", note: "Buy fish at the nets and have a stall nearby cook it for a fee." }
    ],
    experiences: [
      { name: "Kathakali at the Kerala Kathakali Centre", slot: "evening", hrs: 2, tags: ["art"], note: "Come early to watch the actors put on their make-up before the show." },
      { name: "Kalaripayattu demonstration", slot: "evening", hrs: 1, tags: ["art", "adventure"], note: "Kerala's martial art with sticks, swords and flying kicks; several halls in Fort Kochi stage it." },
      { name: "Kerala cooking class", slot: "afternoon", hrs: 3, tags: ["food"], note: "Home kitchens in Fort Kochi teach fish curry, thoran and appam." }
    ],
    dayTrips: [
      { name: "Kumbalangi", hrs: 5, tags: ["nature"], note: "An island village of fish farms and nets about 15 km south; locals run canoe trips and walks." },
      { name: "Athirappilly Falls", hrs: 8, tags: ["nature"], note: "Kerala's biggest waterfall, about 2.5 hours away; fullest from June to December." }
    ],
    wiki: "Fort Kochi"
  },
  {
    id: "alappuzha",
    name: "Alappuzha",
    native: "ആലപ്പുഴ",
    state: "kerala",
    lat: 9.4981, lng: 76.3388,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Alappuzha is the gateway to Kerala's backwaters, a web of canals, paddy fields and the big Vembanad lake. Life here happens on the water: ferries, school boats, toddy shops on the banks and ducks herded along the canals.",
    arrive: "Cochin International Airport is about 85 km north, and Alappuzha railway station is on the coastal line between Ernakulam and Kollam.",
    getAround: "Use the state water transport ferries for cheap backwater rides, and autos in town.",
    attractions: [
      { name: "Alappuzha Beach and old pier", hrs: 1, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The ruined pier and the lighthouse are close by; come for sunset." },
      { name: "Canal walk in town", hrs: 1.5, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Walk along the Vadai and Commercial canals past old warehouses and bridges." },
      { name: "Kuttanad paddy fields", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Farmers here grow rice below sea level, behind mud dykes." },
      { name: "Pathiramanal Island", hrs: 2, slot: "morning", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "A small island in Vembanad reached by boat; good for birds early in the day." },
      { name: "Ambalapuzha Sri Krishna Temple", hrs: 1, slot: "morning", tags: ["spiritual", "food"], cost: 0, closed: null, note: "Famous for its pal payasam; a dress code applies and entry is for Hindus only." },
      { name: "Krishnapuram Palace", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: null, note: "Holds the Gajendra Moksham mural, one of the largest in Kerala." },
      { name: "Marari Beach", hrs: 2, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "A quiet fishing-village beach about 15 km north." },
      { name: "St Mary's Forane Church, Champakulam", hrs: 1, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "One of the oldest churches in Kerala, reached by road or by boat through Kuttanad." },
      { name: "Karumadi Kuttan", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "An old black stone Buddha beside a canal near Ambalapuzha." },
      { name: "Mullakkal Rajarajeswari Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "The town-centre temple; come when the evening lamps are lit." }
    ],
    food: [
      { name: "Karimeen fry", where: "Toddy shops in Kuttanad", note: "Pearl spot fish fried crisp with red masala." },
      { name: "Kappa and meen curry", where: "Toddy shops and small hotels in town", note: "Boiled tapioca with a sour, fiery fish curry cooked with kudampuli." },
      { name: "Duck roast", where: "Restaurants in Kuttanad", note: "Kuttanad raises ducks on the paddies; the roast is dark and peppery." },
      { name: "Pal payasam", where: "Ambalapuzha Sri Krishna Temple", note: "A pink rice and milk payasam that the temple is known for." },
      { name: "Appam with chicken stew", where: "Hotels along Mullakkal Road", note: "A soft, simple dinner after a day on the water." }
    ],
    experiences: [
      { name: "Houseboat cruise", slot: "afternoon", hrs: 4, tags: ["nature", "food"], note: "Check-in is around noon and boats must moor before dark; see the boat in person before you book if you can." },
      { name: "Canoe ride through narrow canals", slot: "morning", hrs: 2, tags: ["nature", "wildlife"], note: "Small boats go where houseboats can't; dawn is best for kingfishers." },
      { name: "Toddy shop lunch", slot: "afternoon", hrs: 1.5, tags: ["food"], note: "Spicy fish, kappa and fresh toddy in a palm-shaded shack; go with someone local." },
      { name: "Nehru Trophy Boat Race", slot: "afternoon", hrs: 4, tags: ["art", "heritage"], note: "Snake boats race on Punnamada Lake on the second Saturday of August." }
    ],
    dayTrips: [
      { name: "Kumarakom Bird Sanctuary", hrs: 5, tags: ["wildlife", "nature"], note: "On the far shore of Vembanad; go at dawn in winter for herons and migratory birds." }
    ],
    wiki: "Kuttanad"
  },
  {
    id: "munnar",
    name: "Munnar",
    native: "മൂന്നാർ",
    state: "kerala",
    lat: 10.0889, lng: 77.0595,
    idealDays: 3,
    bestTime: "September to March",
    blurb: "Munnar is tea country, rolling hills clipped into neat rows of tea bushes at around 1,600 metres. Mornings are misty and cool, and the drives between estates, dams and viewpoints are most of what you'll do.",
    arrive: "Cochin International Airport is about 110 km away, roughly four hours by road, and the nearest railway station is Aluva.",
    getAround: "Hire a jeep or taxi for the viewpoints, which are spread along the Top Station and Marayoor roads.",
    attractions: [
      { name: "Eravikulam National Park", hrs: 2.5, slot: "morning", tags: ["wildlife", "nature"], cost: 200, closed: null, note: "Home of the Nilgiri tahr; it shuts for the calving season, roughly February to March." },
      { name: "Tata Tea Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "food"], cost: 150, closed: null, note: "See tea being processed, with old machines and photos from the early estate days." },
      { name: "Mattupetty Dam", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Boating on the reservoir; wild elephants sometimes come down to the shore." },
      { name: "Echo Point", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A lakeside stop on the Top Station road; busy with tour groups." },
      { name: "Kundala Lake", hrs: 1, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "A dam lake further up the same road, with pedal boats and quieter banks." },
      { name: "Top Station", hrs: 2, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "On the Tamil Nadu border, about 35 km out; go early before the clouds roll in." },
      { name: "Attukad Waterfalls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "Best just after the monsoon; a short walk from the road." },
      { name: "Lockhart Gap viewpoint", hrs: 0.5, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A roadside view over tea estates and a deep valley on the Kochi-Dhanushkodi highway." },
      { name: "Pothamedu viewpoint", hrs: 0.5, slot: "evening", tags: ["nature"], cost: 0, closed: null, note: "Views over tea, coffee and cardamom slopes; nice at sunset." },
      { name: "Munnar town market", hrs: 1, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "Homemade chocolates, tea and spices; quality varies, so taste before you buy." }
    ],
    food: [
      { name: "Kerala meals on a banana leaf", where: "Vegetarian hotels in Munnar town", note: "Rice with sambar, avial, thoran and payasam at lunch." },
      { name: "Puttu and kadala curry", where: "Breakfast places in town", note: "Steamed rice cylinders with a black chickpea curry." },
      { name: "Homemade chocolates", where: "Shops in Munnar town", note: "A Munnar thing; try the dark ones with cardamom." },
      { name: "Fresh estate tea", where: "Kanan Devan tea outlets in town", note: "Buy loose leaf here rather than at the roadside stalls." }
    ],
    experiences: [
      { name: "Tea estate walk", slot: "morning", hrs: 2, tags: ["nature"], note: "Walk the paths between the bushes with a guide and watch the pluckers at work." },
      { name: "Kathakali and Kalaripayattu at Punarjani", slot: "evening", hrs: 2, tags: ["art"], note: "Daily evening shows at Punarjani Traditional Village; get there early for front seats." },
      { name: "Kolukkumalai sunrise", slot: "morning", hrs: 4, tags: ["adventure", "nature"], note: "Jeeps leave Suryanelli around 4 am for one of the highest tea estates in the world." },
      { name: "Spice plantation visit", slot: "afternoon", hrs: 1.5, tags: ["food", "nature"], note: "Cardamom, pepper and coffee grow on the slopes below town." }
    ],
    dayTrips: [
      { name: "Marayoor and Chinnar", hrs: 7, tags: ["nature", "wildlife"], note: "Sandalwood forest, jaggery units and ancient dolmens, then grizzled giant squirrels at Chinnar." }
    ],
    wiki: "Eravikulam National Park"
  },
  {
    id: "madurai",
    name: "Madurai",
    native: "மதுரை",
    state: "tamil-nadu",
    lat: 9.9252, lng: 78.1198,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Madurai is one of the oldest cities in South India, laid out in rings of streets around the Meenakshi temple. It keeps late hours, with jasmine sellers, jigarthanda carts and parotta stalls busy well into the night.",
    arrive: "Madurai International Airport is about 12 km south, and Madurai Junction is a major stop on the Chennai to Kanyakumari line.",
    getAround: "Walk the Chithirai and Masi streets around the temple, and use autos for the palace, the Gandhi museum and the Teppakulam.",
    attractions: [
      { name: "Meenakshi Amman Temple", hrs: 2.5, slot: "morning", tags: ["spiritual", "heritage", "art"], cost: 0, closed: null, note: "Phones go in lockers outside; the Thousand Pillar Hall museum inside has a small fee." },
      { name: "Thirumalai Nayak Palace", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 50, closed: null, note: "Giant stucco pillars and domes; the evening sound and light show is held in the courtyard." },
      { name: "Gandhi Memorial Museum", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Holds the blood-stained dhoti Gandhi was wearing when he was shot." },
      { name: "Vandiyur Mariamman Teppakulam", hrs: 0.5, slot: "evening", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A huge temple tank with an island shrine; the float festival is in January or February." },
      { name: "Thiruparankundram Murugan Temple", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "A rock-cut temple, one of Murugan's six abodes, about 8 km south." },
      { name: "Alagar Kovil", hrs: 1.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A Vishnu temple in the forested hills about 20 km north; watch your bags around the monkeys." },
      { name: "Mattuthavani flower market", hrs: 1, slot: "morning", tags: ["markets"], cost: 0, closed: null, note: "Go at dawn to see sacks of Madurai malli jasmine being auctioned." },
      { name: "Samanar Hills", hrs: 1.5, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "Jain rock carvings and stone beds on an outcrop west of the city; climb for sunset." },
      { name: "Koodal Azhagar Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "A Vishnu temple near the bus stand with shrines stacked on three levels." },
      { name: "Masi Streets shopping", hrs: 1.5, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "Sungudi cotton sarees, brass lamps and steel vessels." }
    ],
    food: [
      { name: "Jigarthanda", where: "Famous Jigarthanda, East Marret Street", note: "A cold drink of milk, almond gum, syrup and ice cream; Madurai's own." },
      { name: "Kari dosa", where: "Konar Mess, Simmakkal", note: "A thick dosa layered with egg and minced mutton." },
      { name: "Idli with four chutneys", where: "Murugan Idli Shop", note: "The chain started here; the idlis are soft and the podi is fiery." },
      { name: "Bun parotta and salna", where: "Night stalls around the temple", note: "A sweeter, fluffier parotta torn into spicy gravy." },
      { name: "Paruthi paal", where: "Evening carts in the old city", note: "Warm cottonseed milk with jaggery and coconut." }
    ],
    experiences: [
      { name: "Night ceremony at Meenakshi temple", slot: "evening", hrs: 1, tags: ["spiritual"], note: "Around 9 pm, Sundareswarar is carried in a palanquin to Meenakshi's shrine for the night." },
      { name: "Sound and light show at Thirumalai Nayak Palace", slot: "evening", hrs: 1, tags: ["heritage"], note: "The English show tells the story of the Nayak kings; check the language before you buy." },
      { name: "Sungudi tie-dye visit", slot: "afternoon", hrs: 1.5, tags: ["art"], note: "Saurashtrian families in the old city still knot and dye sungudi cloth by hand." }
    ],
    dayTrips: [
      { name: "Chettinad", hrs: 9, tags: ["heritage", "food"], note: "Mansions of the Chettiar traders around Karaikudi, about 90 km away; stay for a Chettinad lunch." },
      { name: "Rameswaram", hrs: 12, tags: ["spiritual", "beach"], note: "About four hours each way; the Ramanathaswamy temple has long pillared corridors." }
    ],
    wiki: "Meenakshi Temple"
  },
  {
    id: "mahabalipuram",
    name: "Mahabalipuram",
    native: "மாமல்லபுரம்",
    state: "tamil-nadu",
    lat: 12.6208, lng: 80.1945,
    idealDays: 2,
    bestTime: "November to February",
    blurb: "Mahabalipuram is a fishing town on the Coromandel coast where Pallava kings carved temples out of rock in the 7th and 8th centuries. The monuments are a short walk apart, and stone carvers still work in open sheds on every street.",
    arrive: "Chennai International Airport is about 55 km north, and the nearest railway station is Chengalpattu, around 30 km away.",
    getAround: "Walk or cycle between the monuments; buses and cabs run along the East Coast Road to Chennai and Puducherry.",
    attractions: [
      { name: "Shore Temple", hrs: 1, slot: "morning", tags: ["heritage"], cost: 40, closed: null, note: "Go at opening for soft light; the same ticket covers the Five Rathas." },
      { name: "Pancha Rathas", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 0, closed: null, note: "Five temples each carved from one rock, with a stone elephant and lion beside them." },
      { name: "Arjuna's Penance", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A huge open-air rock relief; look for the cat standing in penance near the bottom." },
      { name: "Krishna's Butter Ball", hrs: 0.5, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A giant boulder balanced on a slope; good at sunset." },
      { name: "Varaha Cave Temple", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "A small cave with panels of Vishnu as the boar Varaha lifting the earth." },
      { name: "Mahishasuramardini Mandapa", hrs: 0.5, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Durga fighting the buffalo demon on one wall, Vishnu asleep on the other." },
      { name: "Lighthouse", hrs: 0.5, slot: "afternoon", tags: ["heritage"], cost: 25, closed: null, note: "Climb up for a view over the rock temples and the sea." },
      { name: "Mahabalipuram Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Currents are strong here, so paddle rather than swim." },
      { name: "Tiger Cave", hrs: 1, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "A rock shrine framed by carved tiger heads, about 5 km north at Saluvankuppam." }
    ],
    food: [
      { name: "Grilled fish and prawns", where: "Restaurants on Othavadai Street", note: "Pick your fish from the ice tray and ask for it tandoori or masala fried." },
      { name: "Banana-leaf meals", where: "Vegetarian hotels near the bus stand", note: "Unlimited rice, sambar, rasam and kootu at lunch." },
      { name: "Filter coffee and pongal", where: "Small tiffin places in the main bazaar", note: "Early breakfast before the monuments open." },
      { name: "Crab masala", where: "Seafood places on Othavadai Cross Street", note: "Messy and spicy; ask what came in that morning." }
    ],
    experiences: [
      { name: "Stone carving workshops", slot: "afternoon", hrs: 1, tags: ["art"], note: "Carvers on the main streets work granite with hand chisels and take small orders." },
      { name: "Surf lesson at Kovalam (Covelong)", slot: "morning", hrs: 2, tags: ["adventure", "beach"], note: "About 20 km north; surf schools run beginner lessons on the gentler days." },
      { name: "Mamallapuram Dance Festival", slot: "evening", hrs: 2, tags: ["art"], note: "Classical dance against the backdrop of Arjuna's Penance, usually from December to January." }
    ],
    dayTrips: [
      { name: "DakshinaChitra", hrs: 4, tags: ["heritage", "art"], note: "A museum village of homes rebuilt from across South India, about 25 km north on the ECR." },
      { name: "Kanchipuram", hrs: 7, tags: ["spiritual", "heritage"], note: "A temple town about 65 km inland; see the Kailasanathar temple and the silk weavers." }
    ],
    wiki: "Shore Temple"
  },
  {
    id: "puducherry",
    name: "Puducherry",
    native: "புதுச்சேரி",
    state: "puducherry",
    lat: 11.9416, lng: 79.8083,
    idealDays: 2,
    bestTime: "October to March",
    blurb: "Puducherry is a former French enclave where the yellow villas and bougainvillea of White Town sit across a canal from the busier Tamil Quarter. It's an easy town for long breakfasts, sea-front walks and cycling out to Auroville.",
    arrive: "Most people fly into Chennai International Airport, about 150 km north, or take a train to Puducherry station or Villupuram Junction; the small Puducherry Airport has a few flights.",
    getAround: "Rent a bicycle or scooter for White Town and Auroville, and use autos for everything else.",
    attractions: [
      { name: "Promenade Beach (Rock Beach)", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The beach road is closed to traffic in the evening, and the whole town comes out to walk." },
      { name: "White Town walk", hrs: 2, slot: "morning", tags: ["heritage"], cost: 0, closed: null, note: "Rue Romain Rolland and Rue Dumas have the best colonial villas." },
      { name: "Tamil Quarter walk", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 0, closed: null, note: "Old Tamil houses with thinnai verandas line Vysial Street and the lanes around it." },
      { name: "Sri Aurobindo Ashram", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Silence is expected around the flower-covered samadhi in the courtyard." },
      { name: "Auroville and the Matrimandir viewing point", hrs: 3, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Get a pass at the Visitors Centre; going inside the Matrimandir needs a separate booking." },
      { name: "Basilica of the Sacred Heart of Jesus", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A Gothic revival church with stained glass panels of the life of Christ." },
      { name: "Immaculate Conception Cathedral", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A pale blue and white facade on Mission Street." },
      { name: "Manakula Vinayagar Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Small and busy, with walls painted with dozens of forms of Ganesha." },
      { name: "Serenity Beach", hrs: 1.5, slot: "morning", tags: ["beach", "adventure"], cost: 0, closed: null, note: "North of town, with surf schools for beginners." },
      { name: "Goubert Market", hrs: 1, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "The main fish, flower and vegetable market, just off Gandhi Street." }
    ],
    food: [
      { name: "Croissants and baguettes", where: "Baker Street, Bussy Street", note: "French-style bakery that fills up at breakfast." },
      { name: "Creole prawn curry", where: "Restaurants in White Town", note: "Puducherry's Franco-Tamil cooking; look for it on the menu as Creole." },
      { name: "Dosa and filter coffee", where: "Surguru, Mission Street", note: "A no-fuss vegetarian place popular with families." },
      { name: "Crepes by the sea", where: "Le Cafe, Goubert Avenue", note: "Right on the promenade; good for an evening coffee." }
    ],
    experiences: [
      { name: "Pottery workshop in Auroville", slot: "afternoon", hrs: 2, tags: ["art"], note: "Auroville's potters run short wheel sessions; book a day ahead." },
      { name: "Cycling White Town at dawn", slot: "morning", hrs: 1.5, tags: ["heritage"], note: "The streets are empty and the light is soft before 7 am." },
      { name: "Creole cooking class", slot: "afternoon", hrs: 3, tags: ["food"], note: "Home cooks teach Franco-Tamil dishes like Creole curry and vadouvan-spiced vegetables." }
    ],
    dayTrips: [
      { name: "Gingee Fort", hrs: 6, tags: ["heritage", "adventure"], note: "A fort spread over three hills, about 70 km west; the Rajagiri climb is stiff." },
      { name: "Chidambaram", hrs: 6, tags: ["spiritual", "heritage"], note: "The Nataraja temple, about 65 km south; the evening puja is worth staying for." }
    ],
    wiki: "Promenade Beach"
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    native: "హైదరాబాద్",
    state: "telangana",
    lat: 17.3850, lng: 78.4867,
    idealDays: 3,
    bestTime: "October to February",
    blurb: "Hyderabad is two cities: the old Qutb Shahi town around Charminar, with its bangle bazaars and Irani cafes, and the glass towers of HITEC City to the west. The food, from biryani to haleem, is half the reason to come.",
    arrive: "Rajiv Gandhi International Airport at Shamshabad is about 30 km south, and trains use Secunderabad, Hyderabad Deccan (Nampally) and Kacheguda stations.",
    getAround: "The Metro is clean and covers a lot; use autos or cabs for Golconda and the tombs, and walk the old city.",
    attractions: [
      { name: "Charminar", hrs: 1, slot: "morning", tags: ["heritage"], cost: 25, closed: null, note: "Climb up for a view of Laad Bazaar and the Mecca Masjid courtyard." },
      { name: "Laad Bazaar", hrs: 1.5, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "Lac bangles set with stones, sold by the dozen; busiest after sunset." },
      { name: "Mecca Masjid", hrs: 0.5, slot: "morning", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Some of its bricks are said to be made with soil brought from Mecca." },
      { name: "Chowmahalla Palace", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 80, closed: "Friday", note: "The Nizams' palace, with a hall of crystal chandeliers and a vintage car collection." },
      { name: "Salar Jung Museum", hrs: 2.5, slot: "morning", tags: ["art", "heritage"], cost: 50, closed: "Friday", note: "Find the Veiled Rebecca marble statue and the musical clock that chimes on the hour." },
      { name: "Golconda Fort", hrs: 2.5, slot: "afternoon", tags: ["heritage"], cost: 25, closed: null, note: "Clap under the dome at the Fateh Darwaza entrance and the sound carries up to the top." },
      { name: "Qutb Shahi Tombs", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 20, closed: null, note: "Recently restored domed tombs of the Qutb Shahi kings, set among gardens." },
      { name: "Paigah Tombs", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 0, closed: null, note: "Lace-like stucco and marble screens in the Paigah nobles' tombs, rarely crowded." },
      { name: "Hussain Sagar and the Buddha statue", hrs: 1, slot: "evening", tags: ["nature", "heritage"], cost: 0, closed: null, note: "Take a boat out to the monolithic Buddha; Necklace Road is lively at night." },
      { name: "Birla Mandir", hrs: 1, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "A white marble temple on a hill; phones aren't allowed, but the city view is good." },
      { name: "Shilparamam", hrs: 1.5, slot: "evening", tags: ["art", "markets"], cost: 50, closed: null, note: "A crafts village in Madhapur with stalls and evening dance performances." }
    ],
    food: [
      { name: "Hyderabadi biryani", where: "Shah Ghouse, Shalibanda", note: "Kacchi mutton biryani with mirchi ka salan and raita." },
      { name: "Irani chai and Osmania biscuits", where: "Nimrah Cafe, next to Charminar", note: "Sweet, milky chai with a view of the monument." },
      { name: "Haleem", where: "Pista House, during Ramzan", note: "Wheat and meat pounded together for hours; only made during the fasting month." },
      { name: "Qubani ka meetha", where: "Old city restaurants", note: "Stewed dried apricots topped with cream, the classic wedding dessert." },
      { name: "Fruit biscuits", where: "Karachi Bakery, Moazzam Jahi Market", note: "The original branch; buy a box to take home." }
    ],
    experiences: [
      { name: "Sound and light show at Golconda", slot: "evening", hrs: 1, tags: ["heritage"], note: "The fort's story told after dark; check the day's language before you go." },
      { name: "Ramzan night food walk", slot: "evening", hrs: 3, tags: ["food", "markets"], note: "During Ramzan the lanes around Charminar stay open until dawn with haleem and sweets." },
      { name: "Bidri craft workshop", slot: "afternoon", hrs: 1, tags: ["art"], note: "Silver inlaid into blackened metal, a Deccan craft still made in the old city." }
    ],
    dayTrips: [
      { name: "Ramoji Film City", hrs: 8, tags: ["art"], note: "A huge film studio complex about 35 km out, with guided bus tours of the sets." },
      { name: "Bhongir Fort", hrs: 5, tags: ["heritage", "adventure"], note: "A fort on a single giant rock about 50 km away; the climb takes under an hour." }
    ],
    wiki: "Chowmahalla Palace"
  },
  {
    id: "kolkata",
    name: "Kolkata",
    native: "কলকাতা",
    state: "west-bengal",
    lat: 22.5726, lng: 88.3639,
    idealDays: 3,
    bestTime: "October to February",
    blurb: "Kolkata was the capital of British India, and it is still a city of crumbling mansions, book stalls, yellow taxis and strong opinions on football and food. It's slow to start in the mornings and best explored on foot, with a phuchka in hand.",
    arrive: "Netaji Subhas Chandra Bose International Airport is at Dum Dum, and long-distance trains arrive at Howrah or Sealdah.",
    getAround: "The Metro is cheap and fast; for short hops use yellow taxis, app cabs or the ferries across the Hooghly.",
    attractions: [
      { name: "Victoria Memorial", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 50, closed: "Monday", note: "The galleries are closed on Mondays; the gardens are a good place for an early walk." },
      { name: "Howrah Bridge and Mullick Ghat Flower Market", hrs: 1.5, slot: "morning", tags: ["heritage", "markets"], cost: 0, closed: null, note: "Go at dawn for the marigold market under the bridge." },
      { name: "Indian Museum", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 50, closed: "Monday", note: "India's oldest museum, founded in 1814, with the Bharhut stupa railings." },
      { name: "Kumartuli", hrs: 1, slot: "morning", tags: ["art"], cost: 0, closed: null, note: "The idol makers' lanes; busiest in the two months before Durga Puja." },
      { name: "Dakshineswar Kali Temple", hrs: 1.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Ramakrishna's temple; take the ferry from here across to Belur Math." },
      { name: "Belur Math", hrs: 1.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Headquarters of the Ramakrishna Mission; the evening aarti is calm and musical." },
      { name: "College Street and the Indian Coffee House", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "Book stalls for half a kilometre; climb up to the Coffee House for a cold coffee." },
      { name: "Jorasanko Thakur Bari", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 20, closed: null, note: "Tagore's family home, now a museum on his life and work." },
      { name: "St Paul's Cathedral", hrs: 0.5, slot: "afternoon", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "Look for the stained glass west window." },
      { name: "New Market", hrs: 1.5, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "Nahoum's bakery inside has been running since 1902." },
      { name: "Princep Ghat", hrs: 1, slot: "evening", tags: ["heritage", "nature"], cost: 0, closed: null, note: "A white colonnaded memorial on the river, below the Vidyasagar Setu." },
      { name: "Park Street", hrs: 2, slot: "evening", tags: ["food"], cost: 0, closed: null, note: "Old restaurants with live music, and Christmas lights in December." }
    ],
    food: [
      { name: "Kathi roll", where: "Nizam's, New Market", note: "The place credited with the original kathi roll; get the mutton one." },
      { name: "Phuchka", where: "Vivekananda Park, Ballygunge", note: "Sharp tamarind water and spiced potato; the vendors here are famous." },
      { name: "Kosha mangsho", where: "Golbari, Shyambazar", note: "Slow-cooked, dark mutton curry with parotta." },
      { name: "Biryani with potato", where: "Shiraz Golden Restaurant, Park Circus", note: "Kolkata biryani is lighter, with a whole potato and an egg." },
      { name: "Rosogolla and mishti doi", where: "K.C. Das, Esplanade", note: "Spongy rosogollas from the family that made the canned version famous." }
    ],
    experiences: [
      { name: "Ferry ride on the Hooghly", slot: "afternoon", hrs: 1, tags: ["nature", "heritage"], note: "Commuter ferries from Babughat to Howrah cost a few rupees and give the best view of the bridge." },
      { name: "North Kolkata heritage walk", slot: "morning", hrs: 2.5, tags: ["heritage"], note: "Old Bengali mansions with their courtyards in Shobhabazar and Bagbazar." },
      { name: "Durga Puja pandal hopping", slot: "evening", hrs: 4, tags: ["art", "food"], note: "Usually in October; go late at night to dodge the worst crowds." },
      { name: "Bengali theatre at the Academy of Fine Arts", slot: "evening", hrs: 2.5, tags: ["art"], note: "Kolkata has a strong group-theatre scene; check what's on that week." }
    ],
    dayTrips: [
      { name: "Chandannagar and Bandel", hrs: 6, tags: ["heritage"], note: "A former French town on the Hooghly about 35 km upriver, plus Bandel Church and the Hooghly Imambara nearby." }
    ],
    wiki: "Victoria Memorial, Kolkata"
  },
  {
    id: "darjeeling",
    name: "Darjeeling",
    native: "दार्जिलिङ",
    state: "west-bengal",
    lat: 27.0410, lng: 88.2663,
    idealDays: 3,
    bestTime: "March to May and October to December",
    blurb: "Darjeeling is a hill town strung along a ridge at about 2,000 metres, with tea estates falling away below and Kanchenjunga filling the sky on clear mornings. It's a walking town of steep lanes, old colonial buildings and momos at every corner.",
    arrive: "Bagdogra Airport is about three hours away by road, and New Jalpaiguri (NJP) is the main railway station.",
    getAround: "Shared jeeps leave from the Chowk Bazaar stand; in town, walk, since the roads are narrow and steep.",
    attractions: [
      { name: "Tiger Hill sunrise", hrs: 2.5, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "Leave around 4 am for sunrise on Kanchenjunga, and dress for near-freezing cold." },
      { name: "Batasia Loop", hrs: 0.5, slot: "morning", tags: ["heritage"], cost: 20, closed: null, note: "The toy train spirals around a war memorial and garden; stop here on the way back from Tiger Hill." },
      { name: "Ghoom Monastery", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Yiga Choeling, founded in 1850, with a large statue of the Maitreya Buddha." },
      { name: "Himalayan Mountaineering Institute and Padmaja Naidu Zoo", hrs: 2.5, slot: "morning", tags: ["wildlife", "heritage"], cost: 100, closed: "Thursday", note: "Red pandas and snow leopards at the zoo, and Everest expedition gear at the HMI museum." },
      { name: "Chowrasta and the Mall", hrs: 1.5, slot: "evening", tags: ["markets"], cost: 0, closed: null, note: "The town square for tea, people watching and a slow walk at dusk." },
      { name: "Observatory Hill and Mahakal Temple", hrs: 0.5, slot: "evening", tags: ["spiritual"], cost: 0, closed: null, note: "Hindu and Buddhist shrines share the hilltop under strings of prayer flags." },
      { name: "Happy Valley Tea Estate", hrs: 1, slot: "afternoon", tags: ["nature", "food"], cost: 0, closed: null, note: "Walk down from town; check whether the factory is working before you go." },
      { name: "Japanese Peace Pagoda", hrs: 1, slot: "afternoon", tags: ["spiritual"], cost: 0, closed: null, note: "A white stupa on Jalapahar hill, about 20 minutes' walk from town, with a small Japanese temple next to it." },
      { name: "Darjeeling Ropeway", hrs: 1, slot: "afternoon", tags: ["adventure", "nature"], cost: 200, closed: null, note: "A cable car down over the tea gardens; it stops in bad weather." },
      { name: "Tibetan Refugee Self Help Centre", hrs: 1, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "Set up in 1959; watch carpet weaving and buy straight from the workshop." }
    ],
    food: [
      { name: "Momos and thukpa", where: "Kunga, Gandhi Road", note: "A small Tibetan family restaurant that's been feeding the town for years." },
      { name: "Ham and cheese breakfast", where: "Keventer's, Nehru Road", note: "Eat on the rooftop terrace with a view down the valley." },
      { name: "Cakes and tea", where: "Glenary's, Nehru Road", note: "An old bakery and tearoom; the upstairs window seats are the ones to get." },
      { name: "First-flush Darjeeling tea", where: "Nathmull's, Laden La Road", note: "Taste a few estates before you buy, and ask about the season's flush." }
    ],
    experiences: [
      { name: "Toy train joy ride", slot: "morning", hrs: 2, tags: ["heritage"], note: "The joy ride runs Darjeeling to Ghoom and back via Batasia Loop; book on IRCTC well ahead." },
      { name: "Tea tasting session", slot: "afternoon", hrs: 1, tags: ["food"], note: "Tea shops on Nehru Road and Laden La Road will brew three or four estates side by side." },
      { name: "Evening at the Mall", slot: "evening", hrs: 1.5, tags: ["food", "markets"], note: "Grab hot momos and watch the town light up on the hillsides below." }
    ],
    dayTrips: [
      { name: "Mirik", hrs: 6, tags: ["nature"], note: "A lake town about 50 km west, reached through tea gardens and pine forest." },
      { name: "Kalimpong", hrs: 8, tags: ["heritage", "nature"], note: "Flower nurseries, monasteries and Dr Graham's Homes, about 50 km away." }
    ],
    wiki: "Batasia Loop"
  },
  {
    id: "gangtok",
    name: "Gangtok",
    native: "गान्तोक",
    state: "sikkim",
    lat: 27.3389, lng: 88.6065,
    idealDays: 3,
    bestTime: "March to May and October to December",
    blurb: "Gangtok is Sikkim's capital, built up the side of a ridge with monasteries above and the Ranikhola valley below. MG Marg in the centre is free of cars, litter and spitting, and the town takes those rules seriously.",
    arrive: "Pakyong Airport has a few flights, but most people fly into Bagdogra or take a train to New Jalpaiguri (NJP), both about four to five hours away by road.",
    getAround: "Shared and private taxis are the only transport; book permits for Tsomgo Lake through a registered travel agent.",
    attractions: [
      { name: "MG Marg", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "A car-free promenade with benches and cafes; littering and smoking are fined." },
      { name: "Enchey Monastery", hrs: 1, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "About 3 km above town among pines; masked dances are held here in winter." },
      { name: "Rumtek Monastery", hrs: 2.5, slot: "morning", tags: ["spiritual", "heritage"], cost: 10, closed: null, note: "About 24 km away; carry photo ID for the security check at the gate." },
      { name: "Namgyal Institute of Tibetology", hrs: 1, slot: "morning", tags: ["heritage", "art"], cost: 20, closed: null, note: "Thangkas, old manuscripts and ritual objects, next to the Do Drul Chorten." },
      { name: "Do Drul Chorten", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Walk around it turning the 108 prayer wheels." },
      { name: "Hanuman Tok", hrs: 1, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A temple looked after by the Army, with one of the best Kanchenjunga views on clear mornings." },
      { name: "Ganesh Tok", hrs: 0.5, slot: "morning", tags: ["spiritual", "nature"], cost: 0, closed: null, note: "A tiny hilltop shrine with a view over the whole town." },
      { name: "Tashi View Point", hrs: 0.5, slot: "morning", tags: ["nature"], cost: 0, closed: null, note: "Go at sunrise for Kanchenjunga before the clouds come up." },
      { name: "Banjhakri Falls", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 50, closed: null, note: "A waterfall in a landscaped park themed on Sikkim's shaman traditions." },
      { name: "Gangtok Ropeway", hrs: 0.5, slot: "evening", tags: ["adventure", "nature"], cost: 100, closed: null, note: "A short cable car over the town; the light is best in the late afternoon." },
      { name: "Lal Bazaar", hrs: 1, slot: "afternoon", tags: ["markets", "food"], cost: 0, closed: null, note: "The local market for churpi, fermented greens and dried yak cheese." }
    ],
    food: [
      { name: "Momos", where: "Cafes along MG Marg", note: "Pork, chicken or cheese, with a sharp tomato chutney." },
      { name: "Thukpa and thenthuk", where: "Small eateries off MG Marg", note: "Noodle soups; thenthuk has hand-pulled flat noodles." },
      { name: "Phagshapa", where: "Local eateries around Lal Bazaar", note: "Strips of pork fat stewed with radish and dried chillies." },
      { name: "Sha phaley", where: "Tibetan snack stalls around Lal Bazaar", note: "Fried bread pockets stuffed with spiced minced meat." },
      { name: "Sel roti with churpi", where: "Lal Bazaar stalls", note: "A ring-shaped rice bread, with a piece of hard yak cheese to chew on." }
    ],
    experiences: [
      { name: "Morning prayers at Rumtek", slot: "morning", hrs: 1.5, tags: ["spiritual"], note: "Sit at the back quietly while the monks chant; ask before taking photos." },
      { name: "Sikkimese home cooking", slot: "afternoon", hrs: 2, tags: ["food"], note: "Homestays will teach momos, gundruk soup and sel roti if you ask a day ahead." },
      { name: "Tandem paragliding at Bulbuley", slot: "morning", hrs: 1.5, tags: ["adventure"], note: "Short flights over the valley from a ridge just above town, weather permitting." }
    ],
    dayTrips: [
      { name: "Tsomgo Lake and Baba Mandir", hrs: 7, tags: ["nature", "spiritual"], note: "About 40 km up at around 3,700 metres; permits go through an agent, so carry ID and passport photos." }
    ],
    wiki: "Lake Tsomgo"
  },
  {
    id: "shillong",
    name: "Shillong",
    native: "Shillong",
    state: "meghalaya",
    lat: 25.5788, lng: 91.8933,
    idealDays: 3,
    bestTime: "October to April",
    blurb: "Shillong is the capital of the Khasi hills, a pine-scented town of wooden cottages, churches and a real love of rock music. It's the base for Sohra's waterfalls and living root bridges, and for the clear river at Dawki.",
    arrive: "Lokpriya Gopinath Bordoloi International Airport in Guwahati is about three hours away by road, Shillong Airport at Umroi has a few flights, and the nearest major railway station is Guwahati.",
    getAround: "Shared and private taxis do everything; Police Bazaar is walkable, but plan day trips with a hired car.",
    attractions: [
      { name: "Ward's Lake", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 20, closed: null, note: "A small lake in the town centre with a wooden bridge and paddle boats." },
      { name: "Shillong Peak", hrs: 1, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "Inside an Air Force area, so carry photo ID; clear mornings show the whole town below." },
      { name: "Elephant Falls", hrs: 1, slot: "morning", tags: ["nature"], cost: 20, closed: null, note: "Three tiers of falls reached by a set of steps; fullest after the monsoon." },
      { name: "Don Bosco Museum", hrs: 2, slot: "afternoon", tags: ["heritage", "art"], cost: 100, closed: null, note: "Seven floors on the peoples of the North-East; end on the rooftop skywalk." },
      { name: "Police Bazaar", hrs: 1.5, slot: "evening", tags: ["markets", "food"], cost: 0, closed: null, note: "The town centre for shopping and street food after dark." },
      { name: "Laitlum Canyons", hrs: 2, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "Deep valleys about 25 km from town; the steps down to Rasong village are steep." },
      { name: "Umiam Lake", hrs: 1.5, slot: "afternoon", tags: ["nature", "adventure"], cost: 0, closed: null, note: "A big reservoir on the Guwahati road, with kayaking at the water sports complex." },
      { name: "Cathedral of Mary Help of Christians", hrs: 0.5, slot: "any", tags: ["heritage", "spiritual"], cost: 0, closed: null, note: "A tall cathedral with stained glass, on a hill in Laitumkhrah." },
      { name: "Bara Bazaar (Iewduh)", hrs: 1.5, slot: "morning", tags: ["markets", "food"], cost: 0, closed: null, note: "One of the biggest traditional markets in the North-East, run largely by Khasi women." },
      { name: "Mawphlang Sacred Forest", hrs: 2, slot: "morning", tags: ["nature", "heritage"], cost: 50, closed: null, note: "A sacred grove where nothing, not even a leaf, may be taken out; go with a local guide." }
    ],
    food: [
      { name: "Jadoh", where: "Khasi eateries around Police Bazaar", note: "Rice cooked with pork and turmeric, often with a side of fried pork." },
      { name: "Dohneiiong", where: "Khasi eateries in Laitumkhrah", note: "Pork in a thick black sesame gravy." },
      { name: "Tungrymbai", where: "Stalls at Iewduh market", note: "Fermented soybean cooked with pork and black sesame; strong and earthy." },
      { name: "Pumaloi and sweet tea", where: "Breakfast stalls around Police Bazaar", note: "Steamed rice cakes, a simple Khasi breakfast." }
    ],
    experiences: [
      { name: "Live music night", slot: "evening", hrs: 2.5, tags: ["art"], note: "Shillong takes its rock and blues seriously; cafes in Laitumkhrah and Police Bazaar host bands." },
      { name: "Watching teer archery", slot: "afternoon", hrs: 1, tags: ["art", "heritage"], note: "Archers shoot at a target at the Polo Ground in the afternoon for a local lottery game." },
      { name: "Evening walk through Laitumkhrah", slot: "evening", hrs: 1.5, tags: ["food", "markets"], note: "Cafes, bakeries and church bells in Shillong's student neighbourhood." }
    ],
    dayTrips: [
      { name: "Sohra (Cherrapunji)", hrs: 10, tags: ["nature", "adventure"], note: "Nohkalikai Falls, Mawsmai Cave and the double-decker root bridge at Nongriat, about 3,500 steps down and back up." },
      { name: "Mawlynnong and Dawki", hrs: 10, tags: ["nature"], note: "A tidy village with a single-decker root bridge, then a boat on the clear Umngot river." }
    ],
    wiki: "Ward's Lake (Shillong)"
  },
  {
    id: "kaziranga",
    name: "Kaziranga",
    native: "কাজিৰঙা",
    state: "assam",
    lat: 26.5900, lng: 93.4100,
    idealDays: 2,
    bestTime: "November to April",
    blurb: "Kaziranga is a floodplain park of tall elephant grass, swamps and the Brahmaputra, home to about two-thirds of the world's one-horned rhinos. The park opens roughly from November to April, and days run around dawn and afternoon safaris.",
    arrive: "Jorhat Airport is about 95 km away and Guwahati's airport about five hours by road; Furkating Junction is the nearest main railway station.",
    getAround: "Stay near Kohora, the central range, and let your lodge or the range office book safari jeeps.",
    attractions: [
      { name: "Central Range (Kohora) jeep safari", hrs: 2.5, slot: "morning", tags: ["wildlife"], cost: 100, closed: null, note: "The surest range for rhinos, wild buffalo and swamp deer; jeep hire is paid separately." },
      { name: "Western Range (Bagori) jeep safari", hrs: 2.5, slot: "afternoon", tags: ["wildlife"], cost: 100, closed: null, note: "A short route known for the highest density of rhinos in the park." },
      { name: "Eastern Range (Agaratoli) jeep safari", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 100, closed: null, note: "The best range for birds, with pelicans and storks on the wetlands." },
      { name: "Burapahar Range", hrs: 3, slot: "morning", tags: ["wildlife", "nature"], cost: 100, closed: null, note: "Hilly and quiet, with far fewer jeeps." },
      { name: "Elephant safari", hrs: 1, slot: "morning", tags: ["wildlife"], cost: 1000, closed: null, note: "Runs at dawn in the Central and Western ranges; book through the forest office the evening before." },
      { name: "Kaziranga National Orchid and Biodiversity Park", hrs: 1.5, slot: "afternoon", tags: ["nature"], cost: 100, closed: null, note: "Hundreds of orchid species plus cane and bamboo displays, near Kohora." },
      { name: "Kakochang Waterfall", hrs: 1, slot: "afternoon", tags: ["nature"], cost: 0, closed: null, note: "A small waterfall among tea and rubber plantations near Bokakhat." },
      { name: "Panbari Reserve Forest", hrs: 2, slot: "morning", tags: ["wildlife", "nature"], cost: 0, closed: null, note: "A forest patch near the Burapahar range with hoolock gibbons and good birding." },
      { name: "Tea gardens around Kohora", hrs: 1.5, slot: "evening", tags: ["nature", "food"], cost: 0, closed: null, note: "Walk the estate roads at sunset; ask your lodge about factory visits." }
    ],
    food: [
      { name: "Masor tenga", where: "Lodges and dhabas in Kohora", note: "A light, sour fish curry made with tomato or elephant apple." },
      { name: "Duck with ash gourd", where: "Dhabas around Kohora", note: "A winter favourite in Assamese homes." },
      { name: "Pork with bamboo shoot", where: "Mising village homestays", note: "Smoky and sour; ask your host if they cook it." },
      { name: "Assam tea", where: "Tea estates around Kohora", note: "Strong and malty; buy loose leaf from an estate shop." },
      { name: "Pitha", where: "Assamese homes during Magh Bihu in January", note: "Rice cakes stuffed with sesame or coconut and jaggery." }
    ],
    experiences: [
      { name: "Bihu and Jhumur dance evening", slot: "evening", hrs: 1.5, tags: ["art"], note: "Several lodges near Kohora host Bihu and tea-garden Jhumur performances." },
      { name: "Mising village walk", slot: "afternoon", hrs: 2, tags: ["heritage", "art"], note: "Stilt houses and looms in Mising villages near the park; go with a local guide." },
      { name: "Assamese dinner at a homestay", slot: "evening", hrs: 1.5, tags: ["food"], note: "Ask for a full Assamese thali with khar, pitika and a fish tenga." }
    ],
    dayTrips: [
      { name: "Hoollongapar Gibbon Sanctuary", hrs: 7, tags: ["wildlife"], note: "Hoolock gibbons, India's only apes, in a forest near Jorhat about two hours away." },
      { name: "Majuli", hrs: 12, tags: ["heritage", "spiritual"], note: "A river island of Vaishnavite satras, reached by ferry from Nimati Ghat; much better as an overnight trip." }
    ],
    wiki: "Kaziranga National Park"
  },
  {
    id: "puri",
    name: "Puri",
    native: "ପୁରୀ",
    state: "odisha",
    lat: 19.8135, lng: 85.8312,
    idealDays: 3,
    bestTime: "October to March",
    blurb: "Puri is a pilgrim town on the Bay of Bengal, built around the Jagannath temple and a long, busy beach. Konark's Sun Temple is about 35 km up the coast road, and the craft villages of Raghurajpur and Pipili are close by.",
    arrive: "Biju Patnaik International Airport in Bhubaneswar is about 60 km away, and Puri railway station has direct trains from Kolkata, Delhi and Bhubaneswar.",
    getAround: "Autos and cycle-rickshaws work in town; for Konark and Raghurajpur, hire a car or take one of the frequent buses on the marine drive.",
    attractions: [
      { name: "Jagannath Temple", hrs: 2, slot: "morning", tags: ["spiritual", "heritage"], cost: 0, closed: null, note: "Only Hindus may enter; others can see the temple from rooftops across the main road." },
      { name: "Puri Beach", hrs: 1.5, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "The Blue Flag stretch near the hotels is the cleanest; sand artists often work here." },
      { name: "Swargadwar", hrs: 1, slot: "evening", tags: ["markets", "spiritual"], cost: 0, closed: null, note: "A beachfront market and cremation ground, busy with pilgrims in the evening." },
      { name: "Gundicha Temple", hrs: 0.5, slot: "morning", tags: ["spiritual"], cost: 0, closed: null, note: "Where the three chariots go during the Rath Yatra; entry is for Hindus only." },
      { name: "Konark Sun Temple", hrs: 2, slot: "morning", tags: ["heritage", "art"], cost: 40, closed: null, note: "Built as a stone chariot on 24 carved wheels, which also work as sundials." },
      { name: "Konark Archaeological Museum", hrs: 1, slot: "afternoon", tags: ["heritage", "art"], cost: 10, closed: "Friday", note: "Sculptures that fell from the Sun Temple, seen up close." },
      { name: "Chandrabhaga Beach", hrs: 1, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "Near Konark, good at sunrise." },
      { name: "Ramachandi Beach", hrs: 1, slot: "afternoon", tags: ["beach", "nature"], cost: 0, closed: null, note: "Where the Kushabhadra river meets the sea, on the Konark road." },
      { name: "Raghurajpur", hrs: 2, slot: "afternoon", tags: ["art"], cost: 0, closed: null, note: "A village where nearly every house paints pattachitra; ask before taking photos inside homes." },
      { name: "Pipili", hrs: 1, slot: "afternoon", tags: ["art", "markets"], cost: 0, closed: null, note: "Bright appliqué lanterns, bags and canopies like the ones made for the Rath Yatra." },
      { name: "Sakshigopal Temple", hrs: 0.5, slot: "any", tags: ["spiritual"], cost: 0, closed: null, note: "Tradition says a visit to Puri isn't complete without a stop here." }
    ],
    food: [
      { name: "Mahaprasad", where: "Ananda Bazaar inside the Jagannath Temple (Hindus only)", note: "Rice, dal and sweets cooked in clay pots in the temple kitchen." },
      { name: "Khaja", where: "Sweet shops on Grand Road", note: "Flaky layered sweets that pilgrims carry home in boxes." },
      { name: "Chhena poda", where: "Sweet shops on Grand Road", note: "Baked cottage cheese with a caramelised crust." },
      { name: "Dalma and macha besara", where: "Odia restaurants in town", note: "Dal with vegetables, and fish in a mustard gravy." },
      { name: "Rasagola", where: "Pahala, on the way to Bhubaneswar", note: "A highway stretch lined with sweet shops; the Odia rasagola is softer and creamier." }
    ],
    experiences: [
      { name: "Pattachitra painting session in Raghurajpur", slot: "afternoon", hrs: 2, tags: ["art"], note: "Artists teach the basics on cloth or palm leaf; you can buy straight from the family." },
      { name: "Konark Dance Festival", slot: "evening", hrs: 2.5, tags: ["art"], note: "Classical dance at an open-air stage near the Sun Temple, held each December." },
      { name: "Rath Yatra", slot: "morning", hrs: 4, tags: ["spiritual", "heritage"], note: "The chariot festival in June or July draws huge crowds; book rooms months ahead." }
    ],
    dayTrips: [
      { name: "Chilika Lake at Satapada", hrs: 6, tags: ["wildlife", "nature"], note: "Boats go out to see Irrawaddy dolphins near the sea mouth; early morning is best." },
      { name: "Bhubaneswar temples", hrs: 8, tags: ["heritage", "spiritual"], note: "Lingaraj, Mukteswar and Rajarani temples, plus the Udayagiri and Khandagiri caves." }
    ],
    wiki: "Konark Sun Temple"
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    native: "अंडमान द्वीपसमूह",
    state: "andaman-nicobar",
    lat: 11.6234, lng: 92.7265,
    idealDays: 5,
    bestTime: "November to April",
    blurb: "The Andamans are forested islands in the Bay of Bengal with clear water, coral reefs and long white beaches. Sri Vijaya Puram (Port Blair) holds the history, and Swaraj Dweep (Havelock) is where most people go to swim, dive and slow right down.",
    arrive: "Veer Savarkar International Airport in Sri Vijaya Puram has flights from Chennai, Kolkata and Bengaluru; there is no railway, and ferries link the islands.",
    getAround: "Book inter-island ferries ahead in season; on each island, rent a scooter or use autos and taxis.",
    attractions: [
      { name: "Cellular Jail", hrs: 1.5, slot: "afternoon", tags: ["heritage"], cost: 30, closed: null, note: "The colonial prison where freedom fighters were kept in solitary cells; climb the central tower for the harbour view." },
      { name: "Netaji Subhas Chandra Bose Dweep (Ross Island)", hrs: 2, slot: "morning", tags: ["heritage", "nature"], cost: 50, closed: null, note: "Ruins of the old British headquarters wrapped in fig roots, with deer and peacocks wandering about." },
      { name: "North Bay Island", hrs: 3, slot: "morning", tags: ["beach", "adventure"], cost: 0, closed: null, note: "Glass-bottom boats and snorkelling over coral; its lighthouse was on the old ₹20 note." },
      { name: "Corbyn's Cove", hrs: 1, slot: "afternoon", tags: ["beach"], cost: 0, closed: null, note: "The closest beach to town, with water sports and snack stalls." },
      { name: "Chidiya Tapu", hrs: 1.5, slot: "evening", tags: ["nature", "wildlife"], cost: 0, closed: null, note: "The southern tip of South Andaman, known for birds and sunsets." },
      { name: "Samudrika Naval Marine Museum", hrs: 1, slot: "afternoon", tags: ["nature", "heritage"], cost: 50, closed: null, note: "Run by the Navy, with shells, corals and a good intro to the islands' tribes and reefs." },
      { name: "Mount Manipur (Mount Harriet)", hrs: 2, slot: "morning", tags: ["nature"], cost: 50, closed: null, note: "A forested hill with trails and views over the islands, a ferry and drive from town." },
      { name: "Radhanagar Beach", hrs: 3, slot: "evening", tags: ["beach"], cost: 0, closed: null, note: "Beach No. 7 on Swaraj Dweep; stay for sunset and swim only between the lifeguard flags." },
      { name: "Elephant Beach", hrs: 3, slot: "morning", tags: ["beach", "adventure"], cost: 0, closed: null, note: "Reached by boat or a forest trail from Havelock; the shallow reef is good for snorkelling." },
      { name: "Kalapathar Beach", hrs: 1, slot: "morning", tags: ["beach"], cost: 0, closed: null, note: "A quiet beach on Havelock's east coast, lovely at sunrise." }
    ],
    food: [
      { name: "Fish thali", where: "Aberdeen Bazaar, Sri Vijaya Puram", note: "Rice with Bengali-style fish curry, dal and fries; cheap and filling." },
      { name: "Grilled fish and lobster", where: "Havelock's Beach No. 3 market area", note: "Ask the price per kilo before they cook it." },
      { name: "Crab curry", where: "Small restaurants near the Havelock jetty", note: "Mud crab in a spicy coconut gravy." },
      { name: "Tender coconut", where: "Beachside stalls", note: "The cheapest way to stay hydrated in the sun." }
    ],
    experiences: [
      { name: "Light and sound show at Cellular Jail", slot: "evening", hrs: 1, tags: ["heritage"], note: "Held in the jail courtyard after dark; buy tickets early in the day." },
      { name: "Scuba diving at Havelock", slot: "morning", hrs: 3, tags: ["adventure", "beach"], note: "Dive schools run try dives for beginners; don't fly within 24 hours of a dive." },
      { name: "Night kayaking in the mangroves", slot: "evening", hrs: 2, tags: ["adventure", "nature"], note: "Paddle through mangroves to see glowing plankton; best on moonless nights." }
    ],
    dayTrips: [
      { name: "Shaheed Dweep (Neil Island)", hrs: 10, tags: ["beach", "nature"], note: "A short ferry from Havelock or Sri Vijaya Puram; see the natural rock bridge at Laxmanpur." },
      { name: "Baratang limestone caves", hrs: 12, tags: ["nature"], note: "A long day by road and boat through mangroves; the road crosses the Jarawa reserve, where stopping and photos are banned." }
    ],
    wiki: "Radhanagar Beach"
  }
];
