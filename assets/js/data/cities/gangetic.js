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
