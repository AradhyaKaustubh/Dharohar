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
