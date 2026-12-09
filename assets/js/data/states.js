/* Dharohar: content for the 28 state and 8 union territory pages.
   Plain browser script, loaded before the page scripts that read DH.states. */
window.DH = window.DH || {};

DH.states = [
  {
    id: "andhra-pradesh",
    code: "AP",
    name: "Andhra Pradesh",
    native: "ఆంధ్ర ప్రదేశ్",
    nativeLang: "te",
    type: "state",
    region: "south",
    capital: "Amaravati",
    languages: ["Telugu", "Urdu"],
    bestTime: "October to March",
    tagline: "Tirumala's queues, Vizag's shipyards and Godavari prawn ponds.",
    intro: "Andhra Pradesh runs along the Bay of Bengal, and the deltas of the Godavari and Krishna make it some of the most fertile rice country in India. Its hills hold Tirumala, one of the most visited shrines in the world, and the Araku valley, where Adivasi farmers grow coffee in the Eastern Ghats.",
    life: "In Guntur, Vijayawada and the Godavari towns, engineering is the default plan, and many families have a son or daughter working in Hyderabad, Bengaluru or the United States. Around Bhimavaram, paddy land has steadily turned into prawn and fish ponds, and Visakhapatnam runs on its port, its steel plant and the Navy's Eastern Command. Sankranti is when everyone comes home, so buses out of Hyderabad are packed for days, and a big Telugu film release still gets fan shows before sunrise.",
    food: [
      { name: "Avakaya", note: "Raw mango pickle with mustard and red chilli, made in bulk every summer." },
      { name: "Gongura pachadi", note: "A sour chutney of sorrel leaves that goes with almost every meal." },
      { name: "Pesarattu", note: "A green gram dosa, often served with upma folded inside." },
      { name: "Pootharekulu", note: "Paper-thin rice starch sheets rolled with ghee and sugar, from Atreyapuram." }
    ],
    festivals: [
      { name: "Sankranti", when: "January", note: "The biggest festival of coastal Andhra, with decorated bulls, Haridasu singers and huge muggulu." },
      { name: "Ugadi", when: "March-April", note: "Telugu New Year, marked with ugadi pachadi, a chutney of six tastes." },
      { name: "Tirumala Brahmotsavam", when: "September-October", note: "Nine days of processions at Tirumala, with the deity carried on a different vahana each day." }
    ],
    arts: [
      { name: "Kuchipudi", kind: "dance", note: "A classical dance-drama named after its home village in Krishna district." },
      { name: "Kalamkari", kind: "textile", note: "Cloth painted with a bamboo pen at Srikalahasti, or block printed at Machilipatnam." },
      { name: "Kondapalli toys", kind: "craft", note: "Light wooden figures carved from tella poniki wood and painted by hand." }
    ],
    places: [
      { name: "Tirumala Venkateswara Temple, Tirupati", note: "Pilgrims climb the steps up the Seshachalam hills, and many offer their hair." },
      { name: "Araku Valley and Borra Caves", note: "Coffee estates and tribal villages, reached by a hill railway from Visakhapatnam." },
      { name: "Gandikota", note: "A red sandstone gorge cut by the Pennar river, with an old fort on its edge." },
      { name: "Veerabhadra Temple, Lepakshi", note: "Painted ceilings from the Vijayanagara period and a giant monolithic Nandi nearby." }
    ],
    wiki: "Gandikota",
    fact: "At the Lepakshi temple, one stone pillar hangs just clear of the floor, and visitors slide a thin cloth under it."
  },
  {
    id: "arunachal-pradesh",
    code: "AR",
    name: "Arunachal Pradesh",
    native: "अरुणाचल प्रदेश",
    nativeLang: "hi",
    type: "state",
    region: "northeast",
    capital: "Itanagar",
    languages: ["Nyishi", "Adi", "Monpa", "Apatani", "Hindi", "English"],
    bestTime: "October to April",
    tagline: "Tawang's monastery, Ziro's music festival and India's first sunrise.",
    intro: "Arunachal Pradesh is the largest state in the northeast, climbing from the Brahmaputra plains to snow passes on the border with Tibet. Dozens of tribes live here, each with its own language, dress and way of farming, from the Buddhist Monpa of Tawang to the Apatani of the Ziro valley.",
    life: "With dozens of tribes and languages, Arunachalis talk to each other in their own easy Hindi, and young people in Itanagar mix it with English and their mother tongue in a single sentence. A government job is still the steady goal for many families, and shared Sumo taxis link the district towns over long mountain roads. Faith is varied, from Donyi-Polo prayer halls and churches to the Buddhist monks of Tawang, and every autumn the Ziro Festival of Music brings indie bands into the Apatani rice valley.",
    food: [
      { name: "Thukpa", note: "Noodle soup with vegetables or meat, eaten all over the Monpa country." },
      { name: "Pika pila", note: "An Apatani pickle of bamboo shoot, pork fat and king chilli." },
      { name: "Apong", note: "Rice beer brewed at home and served at every gathering." }
    ],
    festivals: [
      { name: "Losar", when: "February-March", note: "Tibetan New Year in Tawang, with prayers, butter lamps and masked dances." },
      { name: "Solung", when: "September", note: "The Adi harvest festival, with animal sacrifices and the Ponung dance." },
      { name: "Dree", when: "July", note: "An Apatani festival praying for a good harvest and freedom from pests." }
    ],
    arts: [
      { name: "Mon shugu paper", kind: "craft", note: "Handmade paper from the bark of the shugu sheng shrub, used for Buddhist scriptures." },
      { name: "Ponung", kind: "dance", note: "Adi women dance in a circle while a male lead sings and shakes a sword-like rattle." },
      { name: "Aji Lhamu", kind: "theatre", note: "A masked Monpa dance-drama performed at Losar and other festivals." }
    ],
    places: [
      { name: "Tawang Monastery", note: "A hilltop monastery founded in the 17th century, home to hundreds of monks." },
      { name: "Ziro Valley", note: "A pine-ringed plateau of Apatani villages and wet rice fields." },
      { name: "Sela Pass", note: "A high road pass with a frozen lake, on the way to Tawang." },
      { name: "Namdapha National Park", note: "Dense rainforest on the Myanmar border, home to four big cat species." }
    ],
    wiki: "Tawang Monastery",
    fact: "Tsangyang Gyatso, the sixth Dalai Lama, was born in 1683 at Urgelling, a short walk below Tawang town."
  },
  {
    id: "assam",
    code: "AS",
    name: "Assam",
    native: "অসম",
    nativeLang: "as",
    type: "state",
    region: "northeast",
    capital: "Dispur",
    languages: ["Assamese", "Bengali", "Bodo"],
    bestTime: "November to April",
    tagline: "Brahmaputra ferries, mobile theatre tours and Bihu nights.",
    intro: "Assam is the valley of the Brahmaputra, a river so wide in places that the far bank fades into haze, with the Barak valley in the south. It grows about half of India's tea, holds most of the world's one-horned rhinos in Kaziranga, and spins muga, a golden silk found nowhere else.",
    life: "Upper Assam lives by tea and oil, and its tea gardens are worked largely by Adivasi families whose ancestors were brought from what is now Jharkhand and Odisha in the 1800s. Guwahati draws students and job-seekers from across the northeast, and a day there can run through Assamese, Bengali, Bodo and Hindi. From August, mobile theatre companies tour the towns with full stage shows under canvas, and at Bhogali Bihu in January neighbours feast through the night in hay huts they build in the harvested fields.",
    food: [
      { name: "Masor tenga", note: "A light, sour fish curry made with tomato or elephant apple." },
      { name: "Khar", note: "An alkaline dish made with water filtered through the ash of banana peel." },
      { name: "Pitha", note: "Rice cakes, like sesame-filled til pitha, made in every home for Bihu." },
      { name: "Duck with ash gourd", note: "A winter favourite, slow cooked with black pepper." }
    ],
    festivals: [
      { name: "Rongali Bihu", when: "April", note: "Assamese New Year, with Bihu dances, dhol drums and new gamosas given as gifts." },
      { name: "Magh Bihu", when: "January", note: "The harvest feast, when communities build meji bonfires and eat through the night." },
      { name: "Ambubachi Mela", when: "June", note: "Pilgrims and sadhus gather at Kamakhya temple while it stays closed for three days." }
    ],
    arts: [
      { name: "Sattriya", kind: "dance", note: "A classical dance created by Srimanta Sankardeva and kept alive in the sattras, the Vaishnava monasteries." },
      { name: "Muga silk", kind: "textile", note: "A naturally golden silk that gets glossier with every wash." },
      { name: "Majuli masks", kind: "craft", note: "Masks of bamboo, clay and cloth, made by monks for the bhaona plays." }
    ],
    places: [
      { name: "Kaziranga National Park", note: "Tall elephant grass and wetlands, with rhinos, wild buffalo and tigers." },
      { name: "Majuli", note: "A large river island in the Brahmaputra, dotted with sattras." },
      { name: "Kamakhya Temple, Guwahati", note: "An important Shakti shrine on Nilachal hill." },
      { name: "Sivasagar", note: "The old Ahom capital, with the Rang Ghar pavilion and the Talatal Ghar palace." }
    ],
    wiki: "Kaziranga National Park",
    fact: "The Ahom kings ruled Assam for about six hundred years, from 1228 to 1826, and beat back a Mughal fleet at the Battle of Saraighat in 1671."
  },
  {
    id: "bihar",
    code: "BR",
    name: "Bihar",
    native: "बिहार",
    nativeLang: "hi",
    type: "state",
    region: "east",
    capital: "Patna",
    languages: ["Hindi", "Bhojpuri", "Maithili", "Magahi", "Urdu"],
    bestTime: "October to March",
    tagline: "Chhath trains home, Patna's coaching lanes and Nalanda's ruins.",
    intro: "Bihar was ancient Magadha, the seat of the Maurya and Gupta empires, and its capital Patna was once Pataliputra. The Buddha found enlightenment at Bodh Gaya, Mahavira was born near Vaishali, and the university at Nalanda drew scholars from across Asia, including Xuanzang from China.",
    life: "Many Bihari families have a son or husband working in Delhi, Punjab, Surat or Kerala, and the trains home before Chhath are packed for days. In Patna, the lanes around Ashok Rajpath are full of students in rented rooms preparing for UPSC, BPSC, railway and bank exams, because a government job still carries real weight. At home people speak Bhojpuri, Maithili or Magahi, Bhojpuri songs play from phones and wedding speakers, and politics is followed as closely as cricket.",
    food: [
      { name: "Litti chokha", note: "Wheat balls stuffed with spiced sattu, roasted on coals, with mashed brinjal and potato." },
      { name: "Sattu sharbat", note: "Roasted gram flour drunk with water, salt and green chilli in summer." },
      { name: "Thekua", note: "A hard, sweet biscuit of wheat and jaggery, made as the offering for Chhath." },
      { name: "Khaja", note: "A flaky layered sweet, best known from Silao near Nalanda." }
    ],
    festivals: [
      { name: "Chhath Puja", when: "October-November", note: "Families stand in rivers and ponds to offer prayers to the setting and rising sun." },
      { name: "Sama Chakeva", when: "November", note: "A Mithila festival of brothers and sisters, with clay bird figures and folk songs." },
      { name: "Sonepur Mela", when: "November", note: "A month-long fair at the meeting of the Ganga and Gandak, once famous for its animal trade." }
    ],
    arts: [
      { name: "Madhubani painting", kind: "painting", note: "Line paintings of gods, fish and wedding scenes, first made on the mud walls of Mithila homes." },
      { name: "Sikki grass work", kind: "craft", note: "Golden wild grass coiled into boxes, toys and figures." },
      { name: "Bidesia", kind: "theatre", note: "Bhojpuri folk theatre made popular by Bhikhari Thakur, about men who leave home to find work." }
    ],
    places: [
      { name: "Mahabodhi Temple, Bodh Gaya", note: "Built beside the Bodhi tree, a descendant of the one the Buddha sat under." },
      { name: "Nalanda", note: "Red brick ruins of monasteries and lecture halls from a great Buddhist university." },
      { name: "Rajgir", note: "Hills ringed by old stone walls, with Vulture Peak where the Buddha preached." },
      { name: "Vaishali", note: "An Ashokan pillar with a lion capital, and a stupa said to hold a share of the Buddha's ashes." }
    ],
    wiki: "Nalanda mahavihara",
    fact: "Guru Gobind Singh, the tenth Sikh Guru, was born in Patna in 1666, and Takht Sri Patna Sahib stands at the spot."
  },
  {
    id: "chhattisgarh",
    code: "CG",
    name: "Chhattisgarh",
    native: "छत्तीसगढ़",
    nativeLang: "hi",
    type: "state",
    region: "central",
    capital: "Raipur",
    languages: ["Chhattisgarhi", "Hindi", "Gondi", "Halbi"],
    bestTime: "October to March",
    tagline: "Bhilai steel, Bastar haats and paddy fields around Raipur.",
    intro: "Chhattisgarh is called dhan ka katora, the rice bowl, for the paddy that covers its central plains, and about a third of its people are Adivasi, including Gond, Halba, Muria and Maria communities. In Bastar, the Indravati river pours over the wide horseshoe of Chitrakote, and village smiths still cast brass by the lost-wax method.",
    life: "The plains grow so much paddy that the price the state pays farmers for it can decide an election. Bhilai's steel plant drew workers from every corner of India, so its township hears Telugu, Malayalam and Bengali alongside Chhattisgarhi, while Korba lives by coal and power stations. In Bastar the weekly haat is still where villages trade tamarind, mahua and sal leaf plates, and Bastar Dussehra runs for 75 days with rituals led by local tribal communities.",
    food: [
      { name: "Chila", note: "A thin rice-flour pancake eaten with tomato chutney." },
      { name: "Fara", note: "Steamed rice dumplings, tempered with mustard and curry leaves." },
      { name: "Bore basi", note: "Leftover rice soaked in water overnight, eaten with onion and green chilli." },
      { name: "Chapda chutney", note: "A Bastar chutney of red ants and their eggs, ground with chilli and salt." }
    ],
    festivals: [
      { name: "Bastar Dussehra", when: "July-October", note: "A long festival for the goddess Danteshwari, with a huge wooden chariot pulled through Jagdalpur." },
      { name: "Hareli", when: "July-August", note: "The first festival of the farming year, when tools and cattle are worshipped." },
      { name: "Rajim Mela", when: "February-March", note: "A fair at the meeting of three rivers, from Magh Purnima to Mahashivratri." }
    ],
    arts: [
      { name: "Bastar dhokra", kind: "craft", note: "Brass figures of horses, elephants and deities, cast by the lost-wax method." },
      { name: "Kosa silk", kind: "textile", note: "A tough, honey-coloured tussar silk woven around Champa and Janjgir." },
      { name: "Pandavani", kind: "theatre", note: "A sung and acted retelling of the Mahabharata, made famous by Teejan Bai." }
    ],
    places: [
      { name: "Chitrakote Falls", note: "The Indravati drops over a broad cliff that widens greatly in the monsoon." },
      { name: "Bhoramdeo Temple", note: "An 11th century stone temple with carvings, set among forested hills." },
      { name: "Sirpur", note: "A 7th century brick temple and the ruins of Buddhist monasteries on the Mahanadi." },
      { name: "Kanger Valley National Park", note: "Sal forest with limestone caves and the Tirathgarh waterfall." }
    ],
    wiki: "Chitrakote Falls",
    fact: "Bastar Dussehra runs for about 75 days and honours the goddess Danteshwari, not the story of Rama."
  },
  {
    id: "goa",
    code: "GA",
    name: "Goa",
    native: "गोंय",
    nativeLang: "kok",
    type: "state",
    region: "west",
    capital: "Panaji",
    languages: ["Konkani", "Marathi", "English"],
    bestTime: "November to February",
    tagline: "Village football, tiatr nights and ferries across the Mandovi.",
    intro: "Goa was ruled by the Portuguese for about 450 years, until 1961, and it shows in its whitewashed churches, balcão porches and bakeries selling poi bread. Hindu temples with tall lamp towers sit in the hills of Ponda, and Konkani is the language both communities share.",
    life: "Away from the beach belt, Goa is village football grounds, church and temple feasts, and fish curry rice at lunch most days. Plenty of families have someone on a cruise ship, in the Gulf or in the UK, where many Goans have moved on Portuguese passports, while others work in tourism, pharma units or government offices. Konkani tiatr plays still fill halls, rivers are crossed on free government ferries, and motorcycle taxis called pilots wait at town corners.",
    food: [
      { name: "Xit-kodi", note: "Parboiled red rice with a coconut fish curry, eaten almost daily." },
      { name: "Vindaloo", note: "Pork cooked with vinegar, garlic and Kashmiri chilli, a Portuguese dish made Goan." },
      { name: "Xacuti", note: "Chicken or mutton in a gravy of roasted coconut and many spices." },
      { name: "Bebinca", note: "A layered dessert of coconut milk, egg and jaggery, baked one layer at a time." }
    ],
    festivals: [
      { name: "Shigmo", when: "March", note: "A spring festival with folk troupes and float parades through the towns." },
      { name: "Sao Joao", when: "June", note: "On 24 June young men wear leaf crowns and jump into flooded wells and streams." },
      { name: "Feast of St Francis Xavier", when: "December", note: "Pilgrims crowd Old Goa on 3 December for the saint's feast day." }
    ],
    arts: [
      { name: "Mando", kind: "music", note: "Slow Konkani love songs set to a ballroom-style dance, sung at weddings." },
      { name: "Tiatr", kind: "theatre", note: "Konkani musical plays mixing comedy, songs and sharp social comment." },
      { name: "Kunbi weave", kind: "textile", note: "A red-and-white check sari once worn by Kunbi and Gawda women in the fields." }
    ],
    places: [
      { name: "Basilica of Bom Jesus, Old Goa", note: "A laterite church from the 1590s that holds the body of St Francis Xavier." },
      { name: "Fontainhas, Panaji", note: "Old Latin quarter of narrow lanes and houses painted yellow, blue and green." },
      { name: "Dudhsagar Falls", note: "A tall waterfall on the Mandovi, with a railway bridge crossing in front of it." },
      { name: "Mangeshi Temple, Ponda", note: "A Konkani Hindu temple with a white seven-storey lamp tower." }
    ],
    wiki: "Basilica of Bom Jesus",
    fact: "The body of St Francis Xavier, who died in 1552, lies in a silver casket in the Basilica of Bom Jesus and is brought down for public viewing about once every ten years."
  },
  {
    id: "gujarat",
    code: "GJ",
    name: "Gujarat",
    native: "ગુજરાત",
    nativeLang: "gu",
    type: "state",
    region: "west",
    capital: "Gandhinagar",
    languages: ["Gujarati", "Kutchi", "Hindi"],
    bestTime: "October to March",
    tagline: "Amul's milk societies, Surat's diamond units and Uttarayan kites.",
    intro: "Gujarat has the longest coastline of any Indian state, and its traders have sailed from ports like Lothal, Khambhat, Surat and Mandvi since Harappan times. Inland are Rani ki Vav, a stepwell carved like an upside-down temple, and the Rann of Kutch, a salt flat that turns white once the monsoon water dries.",
    life: "In village after village, farmers pour milk at the dairy cooperative twice a day and are paid by its fat content, the system that built Amul in Anand. Surat cuts diamonds and weaves synthetic cloth with workers from Saurashtra, Odisha and UP, and Ahmedabad now has a metro running past its old pol neighbourhoods. Uttarayan in January puts whole families on their terraces flying kites, and Navratri means nine nights of garba, with dance classes starting weeks before.",
    food: [
      { name: "Dhokla", note: "A soft, steamed cake of fermented gram flour, topped with mustard seeds." },
      { name: "Undhiyu", note: "A winter mix of beans, yam and small brinjals, first cooked in earthen pots buried in the ground." },
      { name: "Thepla", note: "Spiced fenugreek flatbread that keeps for days, so it goes on every train trip." },
      { name: "Khandvi", note: "Thin rolls of gram flour and buttermilk, finished with coconut and coriander." }
    ],
    festivals: [
      { name: "Navratri", when: "September-October", note: "Nine nights of garba and dandiya, danced in circles until well past midnight." },
      { name: "Uttarayan", when: "January", note: "On 14 January the whole state climbs onto its rooftops to fly kites." },
      { name: "Tarnetar Mela", when: "August-September", note: "A fair near Surendranagar where young men carry embroidered umbrellas." }
    ],
    arts: [
      { name: "Patan patola", kind: "textile", note: "A double ikat silk where both warp and weft are dyed before weaving." },
      { name: "Garba", kind: "dance", note: "A circle dance around a lamp or image of the goddess, done at Navratri." },
      { name: "Rogan painting", kind: "craft", note: "Patterns drawn on cloth with a thick castor oil paste, kept alive in Nirona village in Kutch." }
    ],
    places: [
      { name: "Rani ki Vav, Patan", note: "An 11th century stepwell with hundreds of sculptures on its walls." },
      { name: "Rann of Kutch", note: "A huge salt flat near Dhordo, best seen under a full moon." },
      { name: "Sun Temple, Modhera", note: "A carved temple with a stepped tank in front, built in the 11th century." },
      { name: "Gir National Park", note: "Dry teak forest and the last wild home of the Asiatic lion." }
    ],
    wiki: "Rani ki Vav",
    fact: "Gir forest is the only place in the world where Asiatic lions still live in the wild."
  },
  {
    id: "haryana",
    code: "HR",
    name: "Haryana",
    native: "हरियाणा",
    nativeLang: "hi",
    type: "state",
    region: "north",
    capital: "Chandigarh",
    languages: ["Hindi", "Haryanvi", "Punjabi"],
    bestTime: "October to March",
    tagline: "Gurugram towers, Bhiwani boxers and Kurukshetra's old battlefield.",
    intro: "Haryana wraps around Delhi on three sides and holds Kurukshetra, the plain where the Mahabharata war is said to have been fought and the Gita spoken. Its farms helped lead the Green Revolution, and its villages have produced many of India's Olympic wrestlers and boxers.",
    life: "Gurugram's office towers and the car and bike plants at Manesar stand beside villages that sold their fields to them, so one family can own farmland, rent out rooms and hold an office job at once. Sport is a real career path: Bhiwani's boxing clubs and Sonipat's wrestling akharas feed the national camps, and Neeraj Chopra, from a village near Panipat, won India's first Olympic gold in athletics. Haryanvi pop plays from phones and tractor speakers, and the army and police remain the jobs many families hope for.",
    food: [
      { name: "Bajre ki khichdi", note: "Pearl millet and moong cooked soft and eaten with ghee and jaggery in winter." },
      { name: "Kadhi pakora", note: "Gram flour fritters in a sour yoghurt curry." },
      { name: "Besan masala roti", note: "A thick roti of gram flour, onion and chilli, eaten with white butter." }
    ],
    festivals: [
      { name: "Teej", when: "July-August", note: "Swings are hung from trees, and women sing and eat ghevar in the first rains." },
      { name: "Gita Jayanti", when: "November-December", note: "Kurukshetra marks the day the Gita is said to have been spoken, with lamps on Brahma Sarovar." },
      { name: "Surajkund Crafts Mela", when: "February", note: "A large crafts fair near Faridabad with artisans from all over India." }
    ],
    arts: [
      { name: "Saang", kind: "theatre", note: "Open-air folk theatre with songs, often telling old ballads and love stories." },
      { name: "Phag dance", kind: "dance", note: "A Holi-season dance by farmers once the winter crop is sown." },
      { name: "Phulkari", kind: "textile", note: "Silk floss embroidery on coarse cotton, worked in Haryana as well as Punjab." }
    ],
    places: [
      { name: "Brahma Sarovar, Kurukshetra", note: "A huge rectangular tank where pilgrims bathe during solar eclipses." },
      { name: "Pinjore Gardens", note: "A terraced Mughal garden near Panchkula with fountains and pavilions." },
      { name: "Sultanpur National Park", note: "A wetland near Gurugram that fills with migratory birds in winter." },
      { name: "Morni Hills", note: "The only hill station in Haryana, with two small lakes." }
    ],
    wiki: "Brahma Sarovar",
    fact: "Rakhigarhi, a village in Hisar district, sits on one of the largest Harappan cities found so far."
  },
  {
    id: "himachal-pradesh",
    code: "HP",
    name: "Himachal Pradesh",
    native: "हिमाचल प्रदेश",
    nativeLang: "hi",
    type: "state",
    region: "north",
    capital: "Shimla",
    languages: ["Hindi", "Pahari dialects", "Kangri"],
    bestTime: "March to June, September to November",
    tagline: "Apple orchards, Kangra's soldiers and Kullu's village devtas.",
    intro: "Himachal Pradesh climbs from the Kangra valley to the cold desert of Lahaul and Spiti, and every valley has its own village gods, carried in palanquins to meet each other at fairs. In Kullu and Shimla districts, many old houses and temples are built in kath-kuni style, with layers of deodar timber and stone and no mortar.",
    life: "In Shimla and Kinnaur the year builds up to apple season, when crates are packed in the orchards and trucked down to Delhi's mandis. Kangra and Hamirpur send many of their sons into the army, Baddi's pharma factories are the state's industrial belt, and HRTC buses climb to villages on roads most visitors would rather not drive. Every village has its devta, a local deity consulted on disputes and carried in a palanquin to fairs like Kullu Dussehra, while McLeod Ganj is home to a large Tibetan community in exile.",
    food: [
      { name: "Siddu", note: "A steamed wheat bun filled with poppy seed or walnut, eaten with ghee." },
      { name: "Dham", note: "A festive meal cooked by botis, served on leaf plates with madra, rajmah and sweet rice." },
      { name: "Chha gosht", note: "Lamb in a gram flour and yoghurt gravy, a Chamba recipe." },
      { name: "Babru", note: "A deep-fried bread stuffed with black gram, eaten with tamarind chutney." }
    ],
    festivals: [
      { name: "Kullu Dussehra", when: "October", note: "Hundreds of village gods are carried to Kullu to pay respects to Raghunath." },
      { name: "Minjar Mela", when: "July-August", note: "Chamba's week-long fair, where silk tassels of minjar are offered to the Ravi river." },
      { name: "Losar", when: "February-March", note: "New Year in Lahaul and Spiti, with prayers in the gompas." }
    ],
    arts: [
      { name: "Kangra painting", kind: "painting", note: "Fine miniature paintings of Krishna and Radha, in soft greens and pinks." },
      { name: "Chamba rumal", kind: "textile", note: "Embroidered squares that look the same on both sides, once used to cover wedding gifts." },
      { name: "Nati", kind: "dance", note: "A slow line dance done at fairs, with long rows of dancers holding hands." }
    ],
    places: [
      { name: "Key Monastery, Spiti", note: "A white monastery stacked on a hill above the Spiti river." },
      { name: "Hadimba Devi Temple, Manali", note: "A wooden temple from 1553 in a forest of tall deodars." },
      { name: "Masroor Rock Cut Temples", note: "A group of temples carved from one sandstone ridge in Kangra." },
      { name: "Kalka-Shimla Railway", note: "A narrow-gauge line that winds up to Shimla through tunnels and arched bridges." }
    ],
    wiki: "Key Monastery",
    fact: "Hikkim, a village in Spiti, has a working post office at about 4,400 metres, often called the highest in the world."
  },
  {
    id: "jharkhand",
    code: "JH",
    name: "Jharkhand",
    native: "झारखण्ड",
    nativeLang: "hi",
    type: "state",
    region: "east",
    capital: "Ranchi",
    languages: ["Hindi", "Santali", "Mundari", "Ho", "Kurukh", "Khortha"],
    bestTime: "October to March",
    tagline: "Jamshedpur steel, Simdega's hockey players and Sarhul in spring.",
    intro: "Jharkhand, the land of forests, sits on the Chota Nagpur plateau and holds some of India's largest deposits of coal, iron ore and mica. It is home to the Santhal, Munda, Ho and Oraon peoples, whose mud houses are painted with Sohrai and Khovar murals at harvest and wedding time.",
    life: "Jamshedpur grew around the Tata steel works and still feels like a company town, Dhanbad lives by coal, and many village families mix paddy farming with seasonal work in the mines or in other states. Simdega and Khunti have produced many players for India's hockey teams, men's and women's, and Ranchi is proud that MS Dhoni still lives there. Sarhul, when the sal trees flower, and Karam in late summer bring Adivasi communities out to dance at the akhra, and Nagpuri, also called Sadri, is the language different tribes use with each other.",
    food: [
      { name: "Dhuska", note: "A deep-fried bread of rice and lentil batter, eaten with ghugni or potato curry." },
      { name: "Rugra", note: "A wild mushroom that pushes up under sal trees in the monsoon." },
      { name: "Handia", note: "Rice beer brewed at home and shared at festivals." },
      { name: "Pitha", note: "Steamed or fried rice cakes, filled with jaggery or lentils." }
    ],
    festivals: [
      { name: "Sarhul", when: "March-April", note: "Sal blossoms are offered at the sacred grove to welcome the new year." },
      { name: "Karma", when: "August-September", note: "A branch of the karam tree is planted in the akhra and danced around all night." },
      { name: "Sohrai", when: "October-November", note: "A harvest festival for cattle, when walls are painted with new murals." }
    ],
    arts: [
      { name: "Sohrai painting", kind: "painting", note: "Animals and plants painted on mud walls with natural earth colours." },
      { name: "Seraikela Chhau", kind: "dance", note: "A masked dance with slow, sculptural movements, drawn from martial training." },
      { name: "Dhokra", kind: "craft", note: "Brass figures and lamps cast by the lost-wax method, a craft shared with Bastar and Bengal." }
    ],
    places: [
      { name: "Hundru Falls", note: "The Subarnarekha river drops off the plateau near Ranchi." },
      { name: "Netarhat", note: "A cool hilltop plateau known for its sunrise and sunset points." },
      { name: "Betla National Park", note: "Sal and bamboo forest with elephants and the ruins of two forts." },
      { name: "Baidyanath Temple, Deoghar", note: "A major Shiva temple, where pilgrims carry Ganga water on foot in Shravan." }
    ],
    wiki: "Hundru Falls",
    fact: "Jharkhand was carved out of Bihar on 15 November 2000, the birth anniversary of Birsa Munda, who led the Munda uprising against British rule."
  },
  {
    id: "karnataka",
    code: "KA",
    name: "Karnataka",
    native: "ಕರ್ನಾಟಕ",
    nativeLang: "kn",
    type: "state",
    region: "south",
    capital: "Bengaluru",
    languages: ["Kannada", "Tulu", "Konkani", "Kodava", "Urdu"],
    bestTime: "October to March",
    tagline: "Bengaluru's startups, Hoysala stone and Tulu Nadu's Yakshagana nights.",
    intro: "Karnataka holds the ruins of Hampi, capital of the Vijayanagara empire, the carved Hoysala temples of Belur and Halebidu, and the giant Jain statue at Shravanabelagola. Its Western Ghats grow most of India's coffee, in Kodagu and Chikkamagaluru, where the Sufi saint Baba Budan is said to have planted the first beans.",
    life: "Bengaluru's IT parks and startups draw engineers from every state, garment factories on its edges employ mostly women from the nearby districts, and whether newcomers should learn Kannada is a debate that never quite ends. On the coast, Tulu is the home language in Mangaluru and Udupi, many families have someone working in the Gulf, and Yakshagana troupes still perform all night in temple grounds. Kannada films like KGF and Kantara are watched with real pride, and the everyday plate changes by region: ragi mudde with saaru around Mysuru and Mandya, jolada rotti in the north.",
    food: [
      { name: "Bisi bele bath", note: "Rice, lentils and vegetables cooked together with tamarind and spice powder." },
      { name: "Ragi mudde", note: "Finger millet balls, a staple across the villages of southern Karnataka." },
      { name: "Mysore pak", note: "A rich sweet of gram flour, ghee and sugar, first made in the Mysore palace kitchen." },
      { name: "Neer dosa", note: "Thin, lacy rice crepes from the Mangaluru coast, eaten with fish or chicken curry." }
    ],
    festivals: [
      { name: "Mysuru Dasara", when: "September-October", note: "The palace is lit up for ten nights, ending with a procession of decorated elephants." },
      { name: "Ugadi", when: "March-April", note: "New Year, marked by eating bevu-bella, neem with jaggery." },
      { name: "Kambala", when: "November-March", note: "Buffalo races through muddy paddy fields along the coast." }
    ],
    arts: [
      { name: "Yakshagana", kind: "theatre", note: "All-night dance-drama from the coast, with huge headgear and a chenda drum." },
      { name: "Mysore silk", kind: "textile", note: "Pure silk sarees with gold zari, woven in the government factory set up by the Wadiyars." },
      { name: "Channapatna toys", kind: "craft", note: "Wooden toys turned on a lathe and coloured with natural lacquer." }
    ],
    places: [
      { name: "Hampi", note: "Temple ruins, bazaars and royal enclosures spread among granite boulders on the Tungabhadra." },
      { name: "Belur and Halebidu", note: "Hoysala temples with soapstone carvings fine enough to look like lace." },
      { name: "Shravanabelagola", note: "A hilltop Jain pilgrimage site with a giant statue of Bahubali." },
      { name: "Mysuru Palace", note: "The Wadiyar royal palace, lit by thousands of bulbs on Sunday evenings." }
    ],
    wiki: "Hampi",
    fact: "The Gommateshwara statue at Shravanabelagola, about 17 metres tall, was carved from a single granite rock over a thousand years ago."
  },
  {
    id: "kerala",
    code: "KL",
    name: "Kerala",
    native: "കേരളം",
    nativeLang: "ml",
    type: "state",
    region: "south",
    capital: "Thiruvananthapuram",
    languages: ["Malayalam"],
    bestTime: "September to March",
    tagline: "Gulf-built houses, sevens football and Kochi's water metro.",
    intro: "Kerala is a narrow strip between the Western Ghats and the Arabian Sea, laced with lagoons and canals that once carried its pepper and cardamom to Arab, Chinese and European ships. It has the highest literacy rate of any Indian state, and Hindu, Muslim, Syrian Christian and Jewish communities have lived side by side here for centuries.",
    life: "Most Kerala towns have houses built with Gulf money, and a generation later many young Malayalis are leaving instead for nursing, study or jobs in the UK, Canada, Germany or Australia. Malappuram plays sevens football on harvested paddy fields and splits into Brazil and Argentina camps at every World Cup, while Malayalam films are argued over as seriously as the LDF-UDF rivalry. Kochi now has a metro and a water metro of electric boats, but for most families the day still turns on fish curry and rice at lunch.",
    food: [
      { name: "Sadya", note: "The Onam feast, more than twenty dishes served on a banana leaf." },
      { name: "Appam and stew", note: "Lacy rice pancakes with a mild coconut milk stew." },
      { name: "Karimeen pollichathu", note: "Pearl spot fish wrapped in banana leaf with spices and cooked on a pan." },
      { name: "Puttu and kadala", note: "Steamed cylinders of rice and coconut with black chickpea curry." }
    ],
    festivals: [
      { name: "Onam", when: "August-September", note: "The harvest festival, with flower carpets, snake boat races and the sadya." },
      { name: "Thrissur Pooram", when: "April-May", note: "Rows of decorated elephants and a long drum and cymbal performance in Thrissur." },
      { name: "Vishu", when: "April", note: "New Year, when families wake to the vishukkani, a tray of rice, fruit, konna flowers and gold." }
    ],
    arts: [
      { name: "Kathakali", kind: "theatre", note: "Dance-drama with green painted faces and huge skirts, telling stories from the epics." },
      { name: "Theyyam", kind: "dance", note: "Ritual performances in north Kerala where the dancer is believed to become the deity." },
      { name: "Aranmula kannadi", kind: "craft", note: "Mirrors of polished metal alloy, made by a few families in Aranmula." }
    ],
    places: [
      { name: "Alappuzha backwaters", note: "Canals, paddy fields below sea level and kettuvallam houseboats." },
      { name: "Munnar", note: "Tea estates on rolling hills in the Western Ghats." },
      { name: "Fort Kochi and Mattancherry", note: "Chinese fishing nets, Dutch-era houses and a 16th century synagogue." },
      { name: "Padmanabhaswamy Temple, Thiruvananthapuram", note: "A temple with a seven-tier gopuram and a reclining Vishnu inside." }
    ],
    wiki: "Alappuzha",
    fact: "The Paradesi Synagogue in Kochi, built in 1568, is the oldest active synagogue in the Commonwealth of Nations."
  },
  {
    id: "madhya-pradesh",
    code: "MP",
    name: "Madhya Pradesh",
    native: "मध्य प्रदेश",
    nativeLang: "hi",
    type: "state",
    region: "central",
    capital: "Bhopal",
    languages: ["Hindi", "Bundeli", "Malvi", "Bhili", "Gondi"],
    bestTime: "October to March",
    tagline: "Indore's Sarafa nights, Malwa soybean fields and Sanchi's stupa.",
    intro: "Madhya Pradesh sits in the middle of India and holds some of its oldest art, from the rock shelter paintings of Bhimbetka to the stupa at Sanchi and the carved temples of Khajuraho. It is called the tiger state, with the most tigers of any state in India's 2022 count, in parks like Kanha, Bandhavgarh and Pench.",
    life: "Indore is the state's trading city, known for winning the national cleanliness survey year after year, and its people eat poha at street carts before work and head to Sarafa's night food stalls after the gold shops shut. Across Malwa, farmers grow soybean and wheat and follow mandi prices closely, while many young men from Bundelkhand leave for construction work in Delhi and Gujarat. In Gond and Bhil villages, families farm and collect mahua flowers and tendu leaves to sell, and Bhopal's old city still speaks a Hindustani thick with Urdu.",
    food: [
      { name: "Poha-jalebi", note: "Flattened rice with onion and peanuts, eaten with hot jalebi for breakfast." },
      { name: "Bhutte ka kees", note: "Grated corn cooked in milk with green chilli, an Indore street snack." },
      { name: "Dal bafla", note: "Malwa's take on dal baati: wheat balls boiled, then baked and soaked in ghee." },
      { name: "Mawa bati", note: "A dark fried sweet of khoya filled with dry fruit, soaked in syrup." }
    ],
    festivals: [
      { name: "Bhagoria", when: "February-March", note: "Week-long Bhil haats before Holi in Jhabua and Alirajpur, with music and dancing." },
      { name: "Khajuraho Dance Festival", when: "February", note: "Classical dancers perform with the lit-up temples behind them." },
      { name: "Tansen Samaroh", when: "December", note: "A music festival at Tansen's tomb in Gwalior." }
    ],
    arts: [
      { name: "Gond painting", kind: "painting", note: "Animals and trees filled with dots and dashes, made famous by Jangarh Singh Shyam." },
      { name: "Chanderi", kind: "textile", note: "Sheer cotton-silk saris with small gold motifs, woven in Chanderi town." },
      { name: "Dhrupad", kind: "music", note: "The oldest surviving form of Hindustani vocal music, taught at the Dhrupad Sansthan near Bhopal." }
    ],
    places: [
      { name: "Khajuraho", note: "Temples from the 10th and 11th centuries, carved with gods, dancers and couples." },
      { name: "Sanchi", note: "The Great Stupa, first built under Ashoka, with four carved gateways." },
      { name: "Bhimbetka rock shelters", note: "Sandstone shelters with paintings of hunters, animals and dancers." },
      { name: "Kanha National Park", note: "Sal forest and open meadows, home to tigers and the hard-ground barasingha." }
    ],
    wiki: "Khajuraho Group of Monuments",
    fact: "Some of the rock paintings at Bhimbetka, near Bhopal, go back to the Mesolithic period, roughly 10,000 years ago."
  },
  {
    id: "maharashtra",
    code: "MH",
    name: "Maharashtra",
    native: "महाराष्ट्र",
    nativeLang: "mr",
    type: "state",
    region: "west",
    capital: "Mumbai",
    languages: ["Marathi", "Hindi", "Konkani"],
    bestTime: "October to March",
    tagline: "Mumbai locals, Ganeshotsav mandals and Sahyadri forts on weekends.",
    intro: "Maharashtra is the land of Shivaji's hill forts along the Sahyadri, and of the cave temples of Ajanta and Ellora, cut by hand into basalt cliffs. It also has Mumbai, where local trains carry millions of people every day and dabbawalas deliver home-cooked lunches to offices.",
    life: "Mumbai runs on its local trains and on the Marathi-Hindi mix of its streets, and on Sunday mornings Shivaji Park and the maidans are full of cricket. Pune has grown into an IT and student city around Hinjewadi and its colleges, while in western Maharashtra sugar cooperatives shape both farm incomes and politics. Ganeshotsav is the year's biggest public event, with mandals building pandals lane by lane, and every monsoon lakhs of varkaris walk to Pandharpur.",
    food: [
      { name: "Vada pav", note: "A spiced potato fritter in a soft bun, with dry garlic chutney." },
      { name: "Misal pav", note: "A fiery sprouted moth bean curry topped with farsan, eaten with bread." },
      { name: "Puran poli", note: "Flatbread stuffed with sweet chana dal and jaggery, made for Holi and Gudi Padwa." },
      { name: "Sol kadhi", note: "A pink Konkan drink of kokum and coconut milk, served after a fish meal." }
    ],
    festivals: [
      { name: "Ganesh Chaturthi", when: "August-September", note: "Ten days of public pandals, ending with idols carried to the sea or a lake." },
      { name: "Gudi Padwa", when: "March-April", note: "New Year, when a gudi, a pole with silk cloth and a pot, is raised outside homes." },
      { name: "Pandharpur Wari", when: "June-July", note: "Lakhs of pilgrims walk for about three weeks to reach Pandharpur on Ashadhi Ekadashi." }
    ],
    arts: [
      { name: "Lavani", kind: "dance", note: "A fast, teasing dance-song set to the dholki drum." },
      { name: "Paithani", kind: "textile", note: "Silk saris with peacock and lotus motifs on the pallu, from Paithan and Yeola." },
      { name: "Warli painting", kind: "painting", note: "White stick-figure scenes of farming and dance, painted on mud walls." }
    ],
    places: [
      { name: "Ajanta Caves", note: "Buddhist caves with paintings from about 2nd century BCE to 5th century CE." },
      { name: "Ellora Caves", note: "Buddhist, Hindu and Jain cave temples side by side, including the Kailasa temple." },
      { name: "Raigad Fort", note: "Shivaji's capital, where he was crowned in 1674." },
      { name: "Chhatrapati Shivaji Maharaj Terminus, Mumbai", note: "A Victorian Gothic railway station that still handles daily commuter crowds." }
    ],
    wiki: "Ajanta Caves",
    fact: "The Kailasa temple at Ellora was carved downward from the top of a single basalt cliff, with no stone added from outside."
  },
  {
    id: "manipur",
    code: "MN",
    name: "Manipur",
    native: "ꯃꯅꯤꯄꯨꯔ",
    nativeLang: "mni",
    type: "state",
    region: "northeast",
    capital: "Imphal",
    languages: ["Meiteilon (Manipuri)", "Tangkhul", "Thadou", "other tribal languages"],
    bestTime: "October to April",
    tagline: "Ima Keithel, Olympic weightlifters and Loktak's floating islands.",
    intro: "Manipur is a ring of hills around a small oval valley, with Loktak lake at its heart, where floating mats of vegetation called phumdis drift on the water. British planters learned modern polo from Manipuri players in the 1850s, and Manipuri dance, with its swaying Ras Lila, is one of India's classical forms.",
    life: "Manipur sends far more athletes to India's national teams than its size would suggest, and Mary Kom and Mirabai Chanu are names every child knows. Ima Keithel, where every stall is kept by a woman, is still the centre of Imphal's trade, and Meitei homes in the valley mix Vaishnav worship with the older Sanamahi faith, while Naga and Kuki-Zo villages in the hills are largely Christian. Since 2023, violence between communities has displaced many families on both sides, and schooling, work and travel have had to adjust around it.",
    food: [
      { name: "Eromba", note: "Boiled vegetables mashed with chilli and ngari, eaten with rice." },
      { name: "Singju", note: "A crunchy salad of cabbage, lotus stem and herbs, with roasted gram flour." },
      { name: "Chak-hao kheer", note: "A purple pudding made from Manipur's black rice." },
      { name: "Kangshoi", note: "A light stew of seasonal vegetables and dried fish." }
    ],
    festivals: [
      { name: "Yaoshang", when: "February-March", note: "Five days at the Holi full moon, with sports and the Thabal Chongba moonlight dance." },
      { name: "Lai Haraoba", when: "April-May", note: "A festival to please the old Meitei gods, with priestesses called maibis leading the dances." },
      { name: "Ningol Chakouba", when: "October-November", note: "Married daughters are invited back to their parents' home for a feast." }
    ],
    arts: [
      { name: "Manipuri Ras Lila", kind: "dance", note: "A classical dance of Krishna and the gopis, with stiff, mirror-worked skirts." },
      { name: "Pung cholom", kind: "music", note: "Drummers dance and leap while playing the pung, a barrel drum." },
      { name: "Longpi pottery", kind: "craft", note: "Black cooking pots shaped by hand from stone and clay, without a wheel, by Tangkhul potters." }
    ],
    places: [
      { name: "Loktak Lake", note: "The largest freshwater lake in the northeast, with fishing huts on floating phumdis." },
      { name: "Ima Keithel, Imphal", note: "The mothers' market, run entirely by women for centuries." },
      { name: "Kangla Fort", note: "The old seat of Meitei kings, on the banks of the Imphal river." },
      { name: "Ukhrul", note: "Tangkhul Naga hill town, near the slopes where the Shirui lily grows." }
    ],
    wiki: "Loktak Lake",
    fact: "Keibul Lamjao, on Loktak lake, is the only floating national park in the world and the last wild home of the sangai, Manipur's brow-antlered deer."
  },
  {
    id: "meghalaya",
    code: "ML",
    name: "Meghalaya",
    native: "Meghalaya",
    nativeLang: "kha",
    type: "state",
    region: "northeast",
    capital: "Shillong",
    languages: ["Khasi", "Garo", "English"],
    bestTime: "October to April",
    tagline: "Shillong's rock bands, teer archery and Sohra's rain.",
    intro: "Meghalaya is a high plateau of pine and limestone where clouds from the Bay of Bengal hit the hills, and Mawsynram and Sohra record some of the heaviest rainfall on earth. The Khasi, Jaintia and Garo peoples here are matrilineal: children take the mother's clan name, and among the Khasi the youngest daughter inherits the family home.",
    life: "Shillong is a town of church choirs, rock bands and an annual Bob Dylan birthday concert, and Shillong Lajong's football matches draw loud crowds. Khasi and Garo families are matrilineal, so children take their mother's clan name, and among the Khasi the youngest daughter usually keeps the family house. Most afternoons people check the teer results, a state-licensed lottery based on archers shooting at a target, while students from across the northeast fill NEHU and the city's colleges.",
    food: [
      { name: "Jadoh", note: "Red rice cooked with pork and turmeric, a Khasi breakfast." },
      { name: "Dohneiiong", note: "Pork cooked in a thick paste of black sesame." },
      { name: "Tungrymbai", note: "Fermented soybean cooked with pork and herbs, with a strong smell and deep taste." },
      { name: "Pumaloi", note: "Steamed powdered rice, soft and plain, eaten with meat curries." }
    ],
    festivals: [
      { name: "Shad Suk Mynsiem", when: "April", note: "A Khasi thanksgiving dance in Shillong, with unmarried women in silk and gold crowns." },
      { name: "Wangala", when: "November", note: "The Garo harvest festival, known for its hundred-drum dance." },
      { name: "Behdienkhlam", when: "July", note: "A Jaintia festival in Jowai to drive away sickness, with tall decorated towers." }
    ],
    arts: [
      { name: "Living root bridges", kind: "craft", note: "Rubber fig roots trained across streams by Khasi and Jaintia villagers over decades." },
      { name: "Nongkrem dance", kind: "dance", note: "Performed at the Nongkrem festival near Shillong to thank the goddess Ka Blei Synshar." },
      { name: "Ryndia", kind: "textile", note: "Eri silk spun and woven by hand in the Ri-Bhoi villages." }
    ],
    places: [
      { name: "Double-decker root bridge, Nongriat", note: "Two root bridges stacked over a stream, reached by a few thousand steps." },
      { name: "Dawki and the Umngot river", note: "A clear green river where boats seem to float on air." },
      { name: "Mawlynnong", note: "A Khasi village known for its tidy lanes and bamboo dustbins." },
      { name: "Nohkalikai Falls, Sohra", note: "A tall plunge waterfall into a green pool." }
    ],
    wiki: "Nohkalikai Falls",
    fact: "Mawsynram, a village in the East Khasi Hills, is often listed as the wettest inhabited place on earth, with over 11,000 mm of rain a year."
  },
  {
    id: "mizoram",
    code: "MZ",
    name: "Mizoram",
    native: "Mizoram",
    nativeLang: "lus",
    type: "state",
    region: "northeast",
    capital: "Aizawl",
    languages: ["Mizo", "English"],
    bestTime: "October to March",
    tagline: "Aizawl's quiet traffic, church choirs and I-League football.",
    intro: "Mizoram is a state of steep green ridges running north to south between Myanmar and Bangladesh, with towns like Aizawl built along the hilltops. Mizo society runs on tlawmngaihna, a code of putting others first, so neighbours turn up unasked to help at a funeral or with a new house.",
    life: "In Aizawl, cars queue along the ridge roads without honking, and on Sundays the shops shut and the town goes to church, where choirs sing in four-part harmony. The Young Mizo Association turns out for funerals, clean-up drives and emergencies, guided by tlawmngaihna, the Mizo idea of putting others first. Football has been followed closely since Aizawl FC won the I-League in 2017, and Chapchar Kut in March brings everyone out for the Cheraw bamboo dance.",
    food: [
      { name: "Bai", note: "A simple stew of greens, bamboo shoot and a little pork, eaten daily." },
      { name: "Vawksa rep", note: "Smoked pork, often cooked with mustard leaves." },
      { name: "Sawhchiar", note: "Rice cooked with chicken or pork into a thick porridge." }
    ],
    festivals: [
      { name: "Chapchar Kut", when: "March", note: "A spring festival after the jhum fields are cleared, with Cheraw and other dances." },
      { name: "Mim Kut", when: "August-September", note: "A maize harvest festival that also remembers relatives who have died." },
      { name: "Pawl Kut", when: "December-January", note: "A harvest feast after the rice is brought in." }
    ],
    arts: [
      { name: "Cheraw", kind: "dance", note: "Dancers step in and out of bamboo poles clapped together by people kneeling on the ground." },
      { name: "Puan weaving", kind: "textile", note: "Striped wrap skirts woven on back-strap looms, with puanchei the most prized." },
      { name: "Bamboo and cane work", kind: "craft", note: "Baskets, hats and furniture made from the bamboo that covers the hills." }
    ],
    places: [
      { name: "Aizawl", note: "A hill capital of stacked houses, with the Solomon's Temple church and Bara Bazar." },
      { name: "Reiek", note: "A short hike near Aizawl, with views over ridge after ridge." },
      { name: "Phawngpui", note: "The Blue Mountain, Mizoram's highest peak, near the Myanmar border." },
      { name: "Vantawng Falls", note: "A tall, thin waterfall in the bamboo forest near Thenzawl." }
    ],
    wiki: "Reiek",
    fact: "In 2024, Mizoram became the first state to be declared fully literate under the central government's ULLAS programme."
  },
  {
    id: "nagaland",
    code: "NL",
    name: "Nagaland",
    native: "Nagaland",
    nativeLang: "en",
    type: "state",
    region: "northeast",
    capital: "Kohima",
    languages: ["Nagamese", "English", "Angami", "Ao", "Sumi", "Lotha", "Konyak"],
    bestTime: "October to May",
    tagline: "Morungs, Kohima's Christmas and the Hornbill rock contest.",
    intro: "Nagaland is home to more than a dozen major Naga tribes, among them the Angami, Ao, Sumi, Lotha and Konyak, each with its own language, so people from different tribes often talk in Nagamese. Villages sit on ridge tops for defence, and many are still entered through carved wooden gates.",
    life: "Each Naga tribe has its own language, so people switch to Nagamese, a trade creole, or English in Kohima's offices and Dimapur's markets. Most Nagas are Christian, largely Baptist, so Christmas is the biggest week of the year, choirs and rock bands are a normal part of growing up, and the Hornbill Festival in December gives those bands a big stage. A government job is what many families hope for, many young people study in Delhi, Shillong or Bengaluru, and smoked pork with bamboo shoot or axone is still ordinary home food.",
    food: [
      { name: "Smoked pork with bamboo shoot", note: "The dish most Nagas think of as home food." },
      { name: "Axone", note: "Fermented soybean with a strong smell, cooked into chutneys and pork curries." },
      { name: "Galho", note: "An Angami rice porridge with greens and meat." },
      { name: "Raja mircha chutney", note: "A chutney of the king chilli, one of the hottest chillies in the world." }
    ],
    festivals: [
      { name: "Hornbill Festival", when: "December", note: "Ten days at Kisama heritage village, where every tribe shows its songs, dances and food." },
      { name: "Sekrenyi", when: "February", note: "An Angami purification festival, when men bathe at the village well and feast." },
      { name: "Moatsu", when: "May", note: "An Ao festival after sowing, with songs and feasting." }
    ],
    arts: [
      { name: "Naga shawls", kind: "textile", note: "Each tribe has its own patterns, and some designs once showed a man's deeds." },
      { name: "Log drum carving", kind: "craft", note: "Huge drums carved from a single tree trunk, kept in the village." },
      { name: "Warrior dances", kind: "dance", note: "Men in hornbill feathers and spears dance in lines with war cries." }
    ],
    places: [
      { name: "Kohima War Cemetery", note: "Graves of soldiers from the Battle of Kohima, on a terraced hillside." },
      { name: "Khonoma", note: "An Angami village of stone houses and terraced paddy, known for conservation." },
      { name: "Dzukou Valley", note: "A high valley of rolling grass and streams, reached on foot from Kohima." },
      { name: "Kisama Heritage Village", note: "Model morungs of every tribe, where the Hornbill Festival is held." }
    ],
    wiki: "Dzukou Valley",
    fact: "The Kohima War Cemetery is laid out on the old tennis court of the Deputy Commissioner's bungalow, where some of the hardest fighting of 1944 took place."
  },
  {
    id: "odisha",
    code: "OD",
    name: "Odisha",
    native: "ଓଡ଼ିଶା",
    nativeLang: "or",
    type: "state",
    region: "east",
    capital: "Bhubaneswar",
    languages: ["Odia", "Santali", "Ho", "Kui"],
    bestTime: "October to March",
    tagline: "Puri's chariots, Rourkela steel and World Cup hockey.",
    intro: "Odisha was ancient Kalinga, whose bloody conquest turned Ashoka toward Buddhism, and its builders later raised the Lingaraja temple in Bhubaneswar and the Sun Temple at Konark. Every summer at Puri, Jagannath and his siblings ride out on huge wooden chariots built new each year.",
    life: "Many families in Ganjam have someone working in Surat's powerlooms or in Kerala, while Rourkela, Angul and Keonjhar run on steel plants and iron ore mines. Coastal villages know cyclone drills well, and the shelters and evacuations built up since the 1999 super cyclone have saved many lives. Odisha has taken hockey to heart, hosting two men's World Cups and sponsoring the national teams, and in summer pakhala with fried fish or badi chura is the default lunch.",
    food: [
      { name: "Pakhala bhata", note: "Fermented water rice, eaten on hot afternoons." },
      { name: "Dalma", note: "Lentils cooked with vegetables, without onion or garlic, as in the temple kitchen." },
      { name: "Chhena poda", note: "Fresh cheese with sugar, baked until the outside caramelises." },
      { name: "Rasagola", note: "Soft cheese balls in syrup, offered at Puri on the last day of Rath Yatra." }
    ],
    festivals: [
      { name: "Rath Yatra", when: "June-July", note: "Lakhs of people pull the three chariots of Jagannath, Balabhadra and Subhadra through Puri." },
      { name: "Raja Parba", when: "June", note: "Three days celebrating the earth, when girls rest, play on swings and eat poda pitha." },
      { name: "Bali Jatra", when: "October-November", note: "A fair in Cuttack remembering the sea traders who sailed to Bali and Java." }
    ],
    arts: [
      { name: "Odissi", kind: "dance", note: "A classical dance with curved poses that echo the temple sculptures." },
      { name: "Pattachitra", kind: "painting", note: "Painted cloth scrolls of Jagannath stories, made in Raghurajpur." },
      { name: "Sambalpuri ikat", kind: "textile", note: "Saris where threads are tie-dyed before weaving, so patterns have soft edges." }
    ],
    places: [
      { name: "Konark Sun Temple", note: "A 13th century temple shaped like a stone chariot with 24 carved wheels." },
      { name: "Jagannath Temple, Puri", note: "One of the four dhams, whose kitchen cooks for thousands of devotees every day." },
      { name: "Raghurajpur", note: "A village where every house is a painting or palm-leaf workshop." },
      { name: "Udayagiri and Khandagiri Caves", note: "Jain rock-cut caves near Bhubaneswar from the time of King Kharavela." }
    ],
    wiki: "Konark Sun Temple",
    fact: "Chilika, India's largest coastal lagoon, has its own population of Irrawaddy dolphins, often seen near Satapada."
  },
  {
    id: "punjab",
    code: "PB",
    name: "Punjab",
    native: "ਪੰਜਾਬ",
    nativeLang: "pa",
    type: "state",
    region: "north",
    capital: "Chandigarh",
    languages: ["Punjabi", "Hindi"],
    bestTime: "October to March",
    tagline: "IELTS centres, village kabaddi and the Golden Temple's langar.",
    intro: "Punjab, the land of five rivers, was split in 1947, and Indian Punjab is the smaller eastern part, still one of the country's biggest growers of wheat and rice. At the Golden Temple in Amritsar, the langar serves free meals to tens of thousands of people every day, cooked and served by volunteers.",
    life: "In Doaba towns, IELTS coaching centres line the main roads, because a son or daughter studying in Canada, Australia or the UK is the plan in so many families. Ludhiana makes woollens and bicycles, Jalandhar makes sports goods, and in the villages the year swings between wheat and paddy, with the argument over stubble burning returning every autumn. Punjabi pop plays from every car and wedding, kabaddi tournaments fill village grounds, and the gurdwara's langar still feeds anyone who walks in.",
    food: [
      { name: "Sarson da saag and makki di roti", note: "Slow-cooked mustard greens with maize bread and white butter." },
      { name: "Amritsari kulcha", note: "A crisp, stuffed bread from a tandoor, served with chole." },
      { name: "Lassi", note: "Thick sweet or salted yoghurt drink, often topped with malai." },
      { name: "Pinni", note: "Winter sweets of wheat flour, ghee, jaggery and dry fruit." }
    ],
    festivals: [
      { name: "Baisakhi", when: "April", note: "The wheat harvest and the founding day of the Khalsa in 1699." },
      { name: "Lohri", when: "January", note: "Bonfires on the coldest nights, with peanuts, rewri and folk songs." },
      { name: "Hola Mohalla", when: "March", note: "Nihang Sikhs show horse riding and martial skills at Anandpur Sahib." }
    ],
    arts: [
      { name: "Phulkari", kind: "textile", note: "Bright silk floss embroidery that can cover a whole shawl." },
      { name: "Bhangra", kind: "dance", note: "A harvest dance of jumps and shoulder shrugs to the dhol." },
      { name: "Gurbani kirtan", kind: "music", note: "Hymns from the Guru Granth Sahib, sung to set ragas with harmonium and tabla." }
    ],
    places: [
      { name: "Golden Temple, Amritsar", note: "Harmandir Sahib, set in a pool, open on all four sides to everyone." },
      { name: "Jallianwala Bagh, Amritsar", note: "The garden where British troops fired on a peaceful crowd in 1919." },
      { name: "Attari-Wagah border", note: "The evening flag-lowering ceremony with India and Pakistan's guards facing off." },
      { name: "Anandpur Sahib", note: "The town where Guru Gobind Singh founded the Khalsa." }
    ],
    wiki: "Golden Temple",
    fact: "The upper floors of the Golden Temple were covered in gilded copper under Maharaja Ranjit Singh in the early 1800s, which gave the temple its English name."
  },
  {
    id: "rajasthan",
    code: "RJ",
    name: "Rajasthan",
    native: "राजस्थान",
    nativeLang: "hi",
    type: "state",
    region: "west",
    capital: "Jaipur",
    languages: ["Rajasthani dialects", "Hindi"],
    bestTime: "October to March",
    tagline: "Kota's coaching hostels, Bhadla's solar fields and Mehrangarh's walls.",
    intro: "Rajasthan is India's largest state, much of it the Thar desert, ruled for centuries by Rajput clans who built forts like Chittorgarh, Kumbhalgarh and Mehrangarh on the Aravalli ridges. Water was so scarce that towns dug deep stepwells and lakes, and whole communities learned to live on very little rain.",
    life: "Kota is full of teenagers from across India living in hostels and preparing for engineering and medical entrance exams, while Jaipur runs on government offices, a metro and the workshops of its walled city. In Shekhawati, joining the army is a family tradition, and in the far west the Indira Gandhi canal and huge solar parks like Bhadla have changed what desert land is used for. Manganiyar and Langa musicians from Jaisalmer and Barmer now play festivals abroad as well as village weddings, and bajra roti with garlic chutney is still everyday winter food.",
    food: [
      { name: "Dal baati churma", note: "Baked wheat balls dipped in ghee, with lentils and a sweet crumble." },
      { name: "Ker sangri", note: "Desert berries and beans, dried and cooked with spices." },
      { name: "Laal maas", note: "Mutton in a fiery red gravy of Mathania chillies." },
      { name: "Ghevar", note: "A honeycomb-like disc of fried batter soaked in syrup, made for Teej." }
    ],
    festivals: [
      { name: "Teej", when: "July-August", note: "Women in green leheriya saris swing and sing to welcome the monsoon." },
      { name: "Gangaur", when: "March-April", note: "Women pray to Gauri for 18 days, ending in processions with her idol." },
      { name: "Pushkar Camel Fair", when: "October-November", note: "Camel and cattle traders gather by the Pushkar lake around Kartik Purnima." }
    ],
    arts: [
      { name: "Blue pottery", kind: "craft", note: "Jaipur pottery made from quartz paste, not clay, and painted cobalt blue." },
      { name: "Bandhani", kind: "textile", note: "Tie-dye made by tying thousands of tiny knots before dyeing the cloth." },
      { name: "Kalbelia", kind: "dance", note: "A swirling dance in black skirts, from a community that once handled snakes." }
    ],
    places: [
      { name: "Amber Fort, Jaipur", note: "A hill palace of pale sandstone and marble above Maota lake." },
      { name: "Mehrangarh, Jodhpur", note: "A fort on a sheer cliff above a city of blue houses." },
      { name: "Jaisalmer Fort", note: "A golden sandstone fort where people still live and run shops." },
      { name: "Chand Baori, Abhaneri", note: "A deep stepwell with flights of steps on three sides." }
    ],
    wiki: "Hawa Mahal",
    fact: "Jaisalmer Fort, founded in 1156, still has homes, temples and shops inside its walls, so it is often called a living fort."
  },
  {
    id: "sikkim",
    code: "SK",
    name: "Sikkim",
    native: "सिक्किम",
    nativeLang: "ne",
    type: "state",
    region: "northeast",
    capital: "Gangtok",
    languages: ["Nepali", "Bhutia", "Lepcha", "Limbu", "English"],
    bestTime: "March to May, October to December",
    tagline: "Organic farms, Bhaichung's football and Kanchenjunga over Gangtok.",
    intro: "Sikkim is a small state that climbs from warm river valleys to Kanchenjunga, at 8,586 metres the third highest mountain in the world, which the Lepcha and Bhutia honour as a guardian deity. It was a kingdom ruled by the Chogyals until it joined India in 1975, and in 2016 it was declared the first fully organic state in India.",
    life: "Nepali is the common language of Sikkim, used alongside Bhutia and Lepcha, and football matters here, in the state that gave India Bhaichung Bhutia. Sikkim went fully organic in 2016, so farms grow large cardamom, ginger and vegetables without chemical fertiliser, while pharma factories and government offices are the big employers. Monasteries like Rumtek and Pemayangtse are part of ordinary life rather than sights, Losar and Dasain are both home festivals, and a quick lunch in Gangtok is momos or thukpa.",
    food: [
      { name: "Phagshapa", note: "Strips of pork fat stewed with radish and dried chilli." },
      { name: "Gundruk", note: "Fermented and dried mustard or radish leaves, used in soups and pickles." },
      { name: "Sel roti", note: "A ring-shaped, sweet rice bread fried for Dashain and Tihar." },
      { name: "Chhurpi", note: "Yak or cow milk cheese, soft for cooking or dried hard for chewing." }
    ],
    festivals: [
      { name: "Saga Dawa", when: "May-June", note: "Marks the Buddha's birth, enlightenment and death, with processions of holy texts." },
      { name: "Pang Lhabsol", when: "August-September", note: "A festival unique to Sikkim, honouring Kanchenjunga with a warrior dance." },
      { name: "Losoong", when: "December", note: "The Sikkimese New Year and harvest festival of the Bhutia and Lepcha." }
    ],
    arts: [
      { name: "Cham", kind: "dance", note: "Masked monastery dances, performed by monks in silk robes." },
      { name: "Thangka", kind: "painting", note: "Painted Buddhist scrolls with mineral colours, framed in silk." },
      { name: "Lepcha weaving", kind: "textile", note: "Strong cloth woven on a back-strap loom, with bold geometric bands." }
    ],
    places: [
      { name: "Rumtek Monastery", note: "A large Karma Kagyu monastery across the valley from Gangtok." },
      { name: "Tsomgo Lake", note: "A glacial lake on the road to Nathu La, frozen in winter." },
      { name: "Yumthang Valley", note: "A valley of rhododendrons and hot springs in north Sikkim." },
      { name: "Pemayangtse Monastery, Pelling", note: "An old Nyingma monastery with views of Kanchenjunga." }
    ],
    wiki: "Lake Tsomgo",
    fact: "Khangchendzonga National Park became India's first mixed World Heritage Site in 2016, listed for both its nature and its culture."
  },
  {
    id: "tamil-nadu",
    code: "TN",
    name: "Tamil Nadu",
    native: "தமிழ்நாடு",
    nativeLang: "ta",
    type: "state",
    region: "south",
    capital: "Chennai",
    languages: ["Tamil"],
    bestTime: "November to March",
    tagline: "Tiruppur knitwear, CSK jerseys and Thanjavur's thousand-year-old temple.",
    intro: "Tamil is one of the oldest living classical languages in the world, with Sangam poetry composed some two thousand years ago. The state's great temples, from the Chola-built Brihadisvara at Thanjavur to the painted gopurams of Madurai's Meenakshi temple, are still busy, working places of worship.",
    life: "Tamil Nadu is one of India's most industrial states, with car and phone plants around Sriperumbudur, knitwear units in Tiruppur and textile mills in Coimbatore, and many of the workers are young women. Cinema and politics have been tied together since MGR, so fan-club banners go up for film releases and rallies alike, and CSK's yellow jerseys are everywhere in IPL season. Women ride free on town buses, any push for Hindi still starts an argument, and lunch at home is rice with sambar, rasam and a poriyal.",
    food: [
      { name: "Idli and sambar", note: "Steamed rice cakes with a lentil and vegetable stew." },
      { name: "Chettinad chicken", note: "A dark, peppery curry from the Chettiar towns around Karaikudi." },
      { name: "Ven pongal", note: "Rice and moong dal cooked soft with ghee, pepper and cumin." },
      { name: "Kothu parotta", note: "Shredded parotta chopped on a hot griddle with egg and salna, a Madurai night snack." }
    ],
    festivals: [
      { name: "Pongal", when: "January", note: "A four-day harvest festival, when new rice is boiled over in clay pots." },
      { name: "Karthigai Deepam", when: "November-December", note: "Homes are lined with clay lamps, and a huge beacon is lit on Tiruvannamalai hill." },
      { name: "Chithirai Thiruvizha", when: "April-May", note: "Madurai celebrates the wedding of Meenakshi and Sundareswarar." }
    ],
    arts: [
      { name: "Bharatanatyam", kind: "dance", note: "A classical dance of sharp footwork, hand gestures and expressive storytelling." },
      { name: "Kanchipuram silk", kind: "textile", note: "Heavy silk saris with contrast borders joined to the body by hand." },
      { name: "Thanjavur painting", kind: "painting", note: "Devotional paintings with raised gesso work and gold foil." }
    ],
    places: [
      { name: "Brihadisvara Temple, Thanjavur", note: "Rajaraja Chola's granite temple, completed around 1010 CE." },
      { name: "Meenakshi Amman Temple, Madurai", note: "A temple city with fourteen painted gopurams." },
      { name: "Mamallapuram", note: "Pallava rock-cut temples and a shore temple facing the sea." },
      { name: "Chettinad, Karaikudi", note: "Mansions with Burma teak pillars and Athangudi tiled floors." }
    ],
    wiki: "Brihadisvara Temple",
    fact: "In 2004 Tamil became the first language to be declared a classical language by the Government of India."
  },
  {
    id: "telangana",
    code: "TG",
    name: "Telangana",
    native: "తెలంగాణ",
    nativeLang: "te",
    type: "state",
    region: "south",
    capital: "Hyderabad",
    languages: ["Telugu", "Urdu"],
    bestTime: "October to February",
    tagline: "HITEC City towers, Bathukamma flowers and Charminar's old lanes.",
    intro: "Telangana sits on the Deccan plateau with Hyderabad at its centre, a city founded by the Qutb Shahi kings in the 1590s around the Charminar and later ruled by the Nizams. Beyond the city are Kakatiya temples and gateways at Warangal and Ramappa, and villages where women stack flowers into tall Bathukamma cones each autumn.",
    life: "Hyderabad's IT and pharma campuses, from HITEC City to Genome Valley, have drawn people from every state, and the city still talks in Dakhni, a Hyderabadi Urdu that slides easily into Telugu and English. From Nizamabad, Karimnagar and Jagtial many men go to the Gulf for work, while villages across the state grow paddy and cotton and celebrate Bathukamma, when women stack flowers into towers and dance around them each evening. Telangana became a separate state in 2014 after a long movement, and at Bonalu in July Hyderabad's neighbourhoods carry pots of offerings to the goddess through the streets.",
    food: [
      { name: "Hyderabadi biryani", note: "Raw marinated meat and rice cooked together on dum in a sealed pot." },
      { name: "Haleem", note: "Wheat, lentils and meat pounded for hours, sold through Ramzan." },
      { name: "Sarva pindi", note: "A crisp rice-flour pancake with chana dal, peanuts and chilli." },
      { name: "Qubani ka meetha", note: "Stewed dried apricots, served with cream at weddings." }
    ],
    festivals: [
      { name: "Bathukamma", when: "September-October", note: "Nine days when women build flower stacks, sing around them and float them in a lake." },
      { name: "Bonalu", when: "July-August", note: "Women carry pots of rice and jaggery on their heads as offerings to the goddess Mahakali." },
      { name: "Medaram Jatara", when: "January-February", note: "A huge tribal fair held every two years for the goddesses Sammakka and Saralamma." }
    ],
    arts: [
      { name: "Pochampally ikat", kind: "textile", note: "Saris with sharp geometric patterns, the yarn tie-dyed before weaving." },
      { name: "Cheriyal scrolls", kind: "painting", note: "Long painted scrolls in red backgrounds, used by storytellers." },
      { name: "Perini Sivatandavam", kind: "dance", note: "A Kakatiya-era warrior dance to Shiva, revived by Nataraja Ramakrishna." }
    ],
    places: [
      { name: "Charminar and Laad Bazaar", note: "The four-minaret gate of 1591, and the bangle market beside it." },
      { name: "Golconda Fort", note: "A granite hill fort, once the centre of the diamond trade." },
      { name: "Ramappa Temple", note: "A 13th century Kakatiya temple with fine black stone bracket figures." },
      { name: "Thousand Pillar Temple, Hanamkonda", note: "A star-shaped Kakatiya temple with richly carved pillars." }
    ],
    wiki: "Golconda",
    fact: "Ramappa temple is named after its sculptor rather than its deity, and became a UNESCO World Heritage Site in 2021."
  },
  {
    id: "tripura",
    code: "TR",
    name: "Tripura",
    native: "ত্রিপুরা",
    nativeLang: "bn",
    type: "state",
    region: "northeast",
    capital: "Agartala",
    languages: ["Bengali", "Kokborok"],
    bestTime: "October to March",
    tagline: "Rubber estates, Dipa Karmakar's vault and Neermahal's lake palace.",
    intro: "Tripura is almost surrounded by Bangladesh and was ruled for centuries by the Manikya kings, who built the white Ujjayanta Palace in Agartala and the Neermahal water palace in Rudrasagar lake. About a third of its people are from indigenous groups such as the Tripuri, Reang and Jamatia, and most of the rest speak Bengali.",
    life: "Rubber has changed the Tripura hills: many Tripuri and Bengali families tap trees on small holdings and sell the sheets, and the state is second only to Kerala in natural rubber. Bengali and Kokborok are heard side by side in Agartala, Durga Puja and Kharchi Puja are both big occasions, and politics, run by the Left for decades until 2018, is followed closely. Agartala is proud of gymnast Dipa Karmakar, and the Bangladesh border runs right along the city's edge.",
    food: [
      { name: "Mui borok", note: "The Tripuri style of cooking, light on oil and built around berma." },
      { name: "Gudok", note: "Vegetables and berma cooked with very little oil, often inside a bamboo tube." },
      { name: "Wahan mosdeng", note: "Grilled pork tossed with onion, chilli and herbs." }
    ],
    festivals: [
      { name: "Kharchi Puja", when: "July", note: "A week of worship of the fourteen gods at Old Agartala." },
      { name: "Garia Puja", when: "April", note: "A Tripuri festival for Garia, god of wealth and children, with music and dance." }
    ],
    arts: [
      { name: "Hojagiri", kind: "dance", note: "Reang women balance pots and lamps on their heads while dancing slowly on a pitcher." },
      { name: "Bamboo and cane work", kind: "craft", note: "Fine bamboo mats, baskets and furniture, among the best in the northeast." },
      { name: "Risa weaving", kind: "textile", note: "A narrow handwoven cloth given to Tripuri girls at a coming-of-age ceremony." }
    ],
    places: [
      { name: "Ujjayanta Palace, Agartala", note: "A white palace from 1901, now the state museum." },
      { name: "Neermahal, Rudrasagar", note: "A summer palace in the middle of a lake, reached by boat." },
      { name: "Unakoti", note: "Huge Shiva faces and other figures carved into a forested rock face." },
      { name: "Tripura Sundari Temple, Udaipur", note: "One of the Shakti peethas, built in 1501 by Maharaja Dhanya Manikya." }
    ],
    wiki: "Neermahal",
    fact: "Rabindranath Tagore's novel Rajarshi and his play Visarjan were based on the history of Tripura's Manikya kings."
  },
  {
    id: "uttar-pradesh",
    code: "UP",
    name: "Uttar Pradesh",
    native: "उत्तर प्रदेश",
    nativeLang: "hi",
    type: "state",
    region: "north",
    capital: "Lucknow",
    languages: ["Hindi", "Urdu", "Awadhi", "Bhojpuri", "Braj"],
    bestTime: "October to March",
    tagline: "Noida's phone factories, Meerut cricket bats and Varanasi's ghats.",
    intro: "Uttar Pradesh is India's most populous state, crossed by the Ganga and Yamuna, and holds Varanasi, Ayodhya, Mathura and Sarnath, where the Buddha gave his first sermon. It also has Mughal Agra with the Taj Mahal, and Lucknow, whose Nawabs refined Awadhi cooking, Urdu poetry and chikan embroidery.",
    life: "Western UP lives by sugarcane and its mills, while Noida's phone factories and IT offices and Meerut's makers of cricket bats and balls pull young people off the farms. In Prayagraj and Lucknow, rented rooms are full of students preparing for government exams, and from Purvanchal many men still leave for work in Mumbai, Delhi or Surat, coming home for Chhath and weddings. Awadhi, Bhojpuri, Braj and Urdu shade into the Hindi of the cities, and politics is argued over at every tea stall.",
    food: [
      { name: "Galouti kebab", note: "Minced meat kebabs so soft they are said to have been made for a toothless Nawab." },
      { name: "Kachori-sabzi", note: "Fried lentil-stuffed bread with spicy potato, a standard breakfast." },
      { name: "Agra petha", note: "A clear, chewy sweet made from ash gourd." },
      { name: "Malaiyyo", note: "A cloud of saffron milk froth sold on Varanasi winter mornings." }
    ],
    festivals: [
      { name: "Dev Deepawali", when: "November", note: "On Kartik Purnima the ghats of Varanasi are lined with lakhs of lamps." },
      { name: "Lathmar Holi", when: "March", note: "In Barsana, women playfully beat the men of Nandgaon with sticks." },
      { name: "Kumbh Mela", when: "January-February", note: "Held at Prayagraj where the Ganga meets the Yamuna, with the largest gathering every twelve years." }
    ],
    arts: [
      { name: "Kathak", kind: "dance", note: "A classical dance of spins and footwork, with a strong Lucknow gharana." },
      { name: "Chikankari", kind: "textile", note: "White-on-white shadow embroidery from Lucknow, done on fine cotton." },
      { name: "Moradabad brass", kind: "craft", note: "Engraved and enamelled brass vessels, the reason Moradabad is called Peetal Nagri." }
    ],
    places: [
      { name: "Taj Mahal, Agra", note: "Shah Jahan's white marble tomb for Mumtaz Mahal on the Yamuna." },
      { name: "Ghats of Varanasi", note: "Stone steps along the Ganga where people bathe, pray and cremate their dead." },
      { name: "Fatehpur Sikri", note: "Akbar's red sandstone capital, abandoned soon after it was built." },
      { name: "Sarnath", note: "The deer park where the Buddha first taught, with the Dhamek stupa." }
    ],
    wiki: "Taj Mahal",
    fact: "The Bara Imambara in Lucknow was built during the famine of 1784 to give people work, and its main hall is roofed without supporting beams."
  },
  {
    id: "uttarakhand",
    code: "UK",
    name: "Uttarakhand",
    native: "उत्तराखण्ड",
    nativeLang: "hi",
    type: "state",
    region: "north",
    capital: "Dehradun (winter), Gairsain (summer)",
    languages: ["Hindi", "Garhwali", "Kumaoni"],
    bestTime: "March to June, September to November",
    tagline: "Garhwal Rifles, Char Dham buses and Kumaoni bal mithai.",
    intro: "Uttarakhand holds the sources of the Ganga at Gangotri and the Yamuna at Yamunotri, and the hill shrines of Kedarnath and Badrinath, which pilgrims have walked to for centuries. Its two regions, Garhwal in the west and Kumaon in the east, each have their own language, food and gods.",
    life: "Joining the army is still the most respected career in many Garhwali and Kumaoni families, and the Garhwal Rifles and Kumaon Regiment recruit heavily from these hills. Hill villages have been emptying as young people move to Dehradun, Haldwani or Delhi for work, so many houses stay locked except at festivals, while the Char Dham season brings a summer rush of pilgrims, taxis and dhabas. Garhwali and Kumaoni folk songs have found a new audience on YouTube, and Harela in July, the festival of sprouting seedlings, now also means planting trees.",
    food: [
      { name: "Kafuli", note: "A thick green curry of spinach and fenugreek leaves, cooked in an iron pot." },
      { name: "Bhatt ki churkani", note: "Black soybeans cooked into a dark gravy thickened with rice flour." },
      { name: "Aloo ke gutke", note: "Potatoes tossed with chilli and jakhiya seeds, a Kumaoni snack." },
      { name: "Bal mithai", note: "Brown roasted khoya fudge coated with white sugar balls, from Almora." }
    ],
    festivals: [
      { name: "Phool Dei", when: "March", note: "Children go door to door at dawn, leaving flowers and rice on every doorstep." },
      { name: "Harela", when: "July", note: "A festival of sowing and greenery, when seedlings grown at home are offered and trees planted." },
      { name: "Uttarayani Mela", when: "January", note: "A big fair at Bageshwar where the Saryu and Gomti rivers meet." }
    ],
    arts: [
      { name: "Aipan", kind: "painting", note: "Kumaoni floor and wall patterns drawn in white rice paste on red earth." },
      { name: "Chholiya", kind: "dance", note: "A Kumaoni sword dance performed in wedding processions." },
      { name: "Jagar", kind: "music", note: "All-night ritual songs with drums, sung to call local gods into a medium." }
    ],
    places: [
      { name: "Valley of Flowers National Park", note: "A high meadow that blooms with alpine flowers from July to September." },
      { name: "Kedarnath Temple", note: "An old stone Shiva temple at the head of the Mandakini valley." },
      { name: "Rishikesh", note: "Ashrams and suspension bridges where the Ganga leaves the hills." },
      { name: "Jageshwar", note: "A cluster of over a hundred stone temples in a deodar forest in Kumaon." }
    ],
    wiki: "Valley of Flowers National Park",
    fact: "Jim Corbett National Park, set up in 1936 as Hailey National Park, was the first national park in India."
  },
  {
    id: "west-bengal",
    code: "WB",
    name: "West Bengal",
    native: "পশ্চিমবঙ্গ",
    nativeLang: "bn",
    type: "state",
    region: "east",
    capital: "Kolkata",
    languages: ["Bengali", "Nepali", "Santali", "Hindi", "Urdu"],
    bestTime: "October to March",
    tagline: "India's first metro, the Kolkata derby and Puja pandals.",
    intro: "West Bengal runs from the Darjeeling hills, where tea grows on steep slopes, down to the Sundarbans, the largest mangrove forest in the world, shared with Bangladesh. Kolkata was the capital of British India until 1911 and gave the country much of its modern literature, film and politics, from Tagore to Satyajit Ray.",
    life: "Kolkata moves on the metro, India's first, the Howrah and Sealdah local trains and yellow taxis, and its offices range from Salt Lake's IT parks to old trading firms in Burrabazar. Football still splits households between Mohun Bagan and East Bengal, politics is argued over at para clubs and tea shops, and Durga Puja turns whole neighbourhoods into a contest of pandals. Beyond the city, families farm paddy and jute, tea workers pick leaf in the Dooars and Darjeeling, and many young men from Murshidabad and Malda travel south for work in Kerala or Bengaluru.",
    food: [
      { name: "Shorshe ilish", note: "Hilsa steamed or cooked in a sharp mustard paste." },
      { name: "Kosha mangsho", note: "Mutton slow-fried with onions and spices until dark and thick." },
      { name: "Mishti doi", note: "Sweetened yoghurt set in clay pots, which soak up extra water." },
      { name: "Phuchka", note: "Crisp shells filled with spiced potato and tamarind water." }
    ],
    festivals: [
      { name: "Durga Puja", when: "September-October", note: "Five days of themed pandals, dhunuchi dances and food across Kolkata." },
      { name: "Poila Baishakh", when: "April", note: "Bengali New Year, when traders open new account books." },
      { name: "Poush Mela", when: "December", note: "A fair at Santiniketan with Baul singers and village crafts." }
    ],
    arts: [
      { name: "Baul", kind: "music", note: "Wandering mystic singers with the one-stringed ektara." },
      { name: "Kantha", kind: "textile", note: "Running-stitch embroidery, first done to layer old saris into quilts." },
      { name: "Bankura horse", kind: "craft", note: "Long-necked terracotta horses from Panchmura village." }
    ],
    places: [
      { name: "Victoria Memorial, Kolkata", note: "A white marble hall from 1921, now a museum, set in large gardens." },
      { name: "Darjeeling", note: "Tea estates, views of Kanchenjunga and the little Himalayan toy train." },
      { name: "Sundarbans", note: "Mangrove islands and creeks, home to the Bengal tiger." },
      { name: "Bishnupur", note: "Terracotta temples built by the Malla kings, and Baluchari sari looms." }
    ],
    wiki: "Victoria Memorial, Kolkata",
    fact: "Howrah Bridge, opened to traffic in 1943, was built without nuts and bolts, its steel held together entirely by rivets."
  },
  {
    id: "andaman-nicobar",
    code: "AN",
    name: "Andaman and Nicobar Islands",
    native: "अंडमान और निकोबार द्वीपसमूह",
    nativeLang: "hi",
    type: "ut",
    region: "islands",
    capital: "Sri Vijaya Puram (formerly Port Blair)",
    languages: ["Hindi", "Bengali", "Tamil", "Telugu", "Nicobarese"],
    bestTime: "November to April",
    tagline: "Cellular Jail, coral reefs and the ship from Chennai.",
    intro: "The Andaman and Nicobar Islands are a chain of more than 500 islands in the Bay of Bengal, closer to Myanmar and Indonesia than to mainland India, and only a few dozen are inhabited. Some indigenous peoples here, like the Sentinelese and the Jarawa, still live largely apart from the outside world, and the law protects their forests from outsiders.",
    life: "Because families came from Bengal, Kerala, Tamil Nadu, Andhra and Jharkhand, Hindi became the islands' common language, and one school class can hold surnames from all over India. Government jobs, fishing and tourism around Swaraj Dweep and Shaheed Dweep are the main work, and ships from Chennai and Kolkata still take about three days to cross, alongside daily flights. In the Nicobars, villages are organised around tuhet, large family groups that share coconut groves, and the protected Jarawa and Shompen live apart, with outsiders barred from their lands.",
    food: [
      { name: "Coconut fish curry", note: "Fresh reef fish cooked in coconut milk, eaten with rice." },
      { name: "Grilled fish", note: "Whole fish rubbed with chilli and lime and grilled over coals by the beach." },
      { name: "Pandanus", note: "The fruit of the screw pine, boiled into a paste, a staple of the Nicobarese." }
    ],
    festivals: [
      { name: "Island Tourism Festival", when: "January", note: "Music, dance and crafts from the islands and the mainland, held in the capital." },
      { name: "Durga Puja", when: "September-October", note: "Celebrated across the islands by the large Bengali settler community." }
    ],
    arts: [
      { name: "Nicobarese canoes", kind: "craft", note: "Outrigger canoes carved from a single tree, still used for fishing." },
      { name: "Nicobari dance", kind: "dance", note: "Men and women dance in a circle with linked arms at village feasts." },
      { name: "Shell craft", kind: "craft", note: "Lamps, boxes and ornaments made from shells collected on the beaches." }
    ],
    places: [
      { name: "Cellular Jail, Sri Vijaya Puram", note: "A colonial prison with rows of solitary cells, where freedom fighters were held." },
      { name: "Radhanagar Beach, Swaraj Dweep", note: "A long white beach backed by tall forest on Havelock island." },
      { name: "Ross Island", note: "The old British headquarters, now ruins of church and bakery under fig roots." },
      { name: "Baratang", note: "Limestone caves reached through mangrove creeks, and a small mud volcano." }
    ],
    wiki: "Radhanagar Beach",
    fact: "Barren Island, in the Andaman Sea, is the only confirmed active volcano in South Asia."
  },
  {
    id: "chandigarh",
    code: "CH",
    name: "Chandigarh",
    native: "चंडीगढ़",
    nativeLang: "hi",
    type: "ut",
    region: "north",
    capital: "Chandigarh",
    languages: ["Hindi", "Punjabi", "English"],
    bestTime: "October to March",
    tagline: "Sector numbers, tricity commutes and Nek Chand's Rock Garden.",
    intro: "Chandigarh was planned from scratch in the 1950s by the Swiss-French architect Le Corbusier as Punjab's new capital after Lahore went to Pakistan, and today it is the capital of both Punjab and Haryana. The city is laid out in numbered sectors, each meant to have its own shops, school and green space within walking distance.",
    life: "Residents give directions in sector numbers, and the city works as a tricity with Mohali and Panchkula, where IT offices and newer housing have spread. Two state governments run from here, so many families are in government service, and PGI draws patients from across Punjab, Haryana, Himachal and beyond. Panjab University students fill the cafes, Punjabi music plays from passing cars, and evenings mean a walk along Sukhna Lake.",
    food: [
      { name: "Chole bhature", note: "Spicy chickpeas with puffed fried bread, a Sunday favourite." },
      { name: "Paratha with white butter", note: "Stuffed with potato, radish or paneer, at dhabas across the tricity." },
      { name: "Butter chicken", note: "Tandoori chicken in a buttery tomato gravy, a Punjabi restaurant staple." }
    ],
    festivals: [
      { name: "Rose Festival", when: "February", note: "Held at the Zakir Hussain Rose Garden, with flower shows and folk dances." },
      { name: "Baisakhi", when: "April", note: "Marked with bhangra, fairs and visits to the gurdwaras." }
    ],
    arts: [
      { name: "Nek Chand's sculptures", kind: "craft", note: "Figures of people and animals made from broken crockery, tiles and bangles." },
      { name: "Pierre Jeanneret furniture", kind: "craft", note: "Teak and cane chairs designed for the city's offices and courts, now prized by collectors." },
      { name: "Giddha", kind: "dance", note: "A Punjabi women's dance of clapping, folk couplets called boliyan and teasing." }
    ],
    places: [
      { name: "Rock Garden", note: "A maze of courtyards and waterfalls full of sculptures made from waste." },
      { name: "Capitol Complex", note: "Le Corbusier's concrete assembly, high court and secretariat, with the Open Hand monument." },
      { name: "Sukhna Lake", note: "A man-made lake at the foot of the Shivalik hills, for walks and boating." },
      { name: "Zakir Hussain Rose Garden", note: "Thousands of rose bushes of many varieties spread over a large park." }
    ],
    wiki: "Rock Garden of Chandigarh",
    fact: "Nek Chand, a government road inspector, began building the Rock Garden in secret in 1957 on state land, and it was nearly demolished when officials found it."
  },
  {
    id: "dadra-nagar-haveli-daman-diu",
    code: "DH",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    native: "દાદરા અને નગર હવેલી અને દમણ અને દીવ",
    nativeLang: "gu",
    type: "ut",
    region: "west",
    capital: "Daman",
    languages: ["Gujarati", "Hindi", "Marathi", "Warli"],
    bestTime: "October to March",
    tagline: "Silvassa's factories, Daman's weekend crowds and Diu's Portuguese fort.",
    intro: "This union territory joins land the Portuguese held until 1954 and 1961: forested Dadra and Nagar Haveli inland, and the coastal towns of Daman and Diu on the Gujarat coast. They were merged into one UT in 2020, so it now has forts and churches on the coast and Warli and Kokna villages in the hills.",
    life: "Silvassa and Daman are factory towns making yarn, plastics and packaging, with workers from UP, Bihar, Odisha and nearby Gujarat and Maharashtra. Since Gujarat is a dry state, Daman fills up on weekends with visitors from Surat and Vapi and Diu with visitors from Saurashtra, while local fishing families still dry bombil on racks along the shore. Inland, Warli, Kokna and Dhodia families farm paddy and nagli, and many now also take shifts in the Silvassa factories.",
    food: [
      { name: "Prawn curry and rice", note: "A coconut and kokum curry, eaten daily along the coast." },
      { name: "Bombil fry", note: "Bombay duck, a soft fish, coated in semolina and fried crisp." },
      { name: "Nagli bhakri", note: "A flatbread of finger millet, the staple in Warli homes." }
    ],
    festivals: [
      { name: "Nariyal Purnima", when: "August", note: "Fishing communities offer coconuts to the sea before the boats go out again." },
      { name: "Christmas", when: "December", note: "The old churches of Daman and Diu fill for midnight mass." }
    ],
    arts: [
      { name: "Warli painting", kind: "painting", note: "White figures on mud walls showing harvest, dance and village life." },
      { name: "Tarpa dance", kind: "dance", note: "Dancers circle behind a man playing the tarpa, a long wind instrument made from a dried gourd." },
      { name: "Bamboo work", kind: "craft", note: "Baskets and mats made by Warli and Kokna families from forest bamboo." }
    ],
    places: [
      { name: "Diu Fort", note: "A Portuguese sea fort from the 1530s, with cannons still on the walls." },
      { name: "Naida Caves, Diu", note: "Caves and tunnels left by quarrying, with light coming through gaps in the rock." },
      { name: "Moti Daman Fort", note: "A walled town with the Bom Jesus church and old Portuguese houses." },
      { name: "Tribal Cultural Museum, Silvassa", note: "Masks, instruments and tools of the Warli, Kokna and Dhodia." }
    ],
    wiki: "Daman, India",
    fact: "Diu was held by the Portuguese for more than four centuries, from 1535 until December 1961."
  },
  {
    id: "delhi",
    code: "DL",
    name: "Delhi",
    native: "दिल्ली",
    nativeLang: "hi",
    type: "ut",
    region: "north",
    capital: "New Delhi",
    languages: ["Hindi", "Punjabi", "Urdu", "English"],
    bestTime: "October to March",
    tagline: "Metro commutes, Partition-era colonies and Chandni Chowk's lanes.",
    intro: "Delhi has been rebuilt as a capital again and again, and its ruins run from the Delhi Sultanate's Qutb Minar to Mughal Shahjahanabad and Lutyens' New Delhi. Every wave of rulers and refugees, especially the Punjabi families who arrived after Partition in 1947, added its own neighbourhoods and food.",
    life: "Delhi is a city of people from elsewhere: Punjabi families who came after Partition and newer arrivals from Bihar, UP, Uttarakhand and the northeast, all speaking a Hindi laced with Punjabi and English. Many people commute long distances across the NCR on the Metro or DTC buses, where women ride free, and every November the first thing people check is the AQI. Colony life runs through the local market, the RWA WhatsApp group and the neighbourhood park, and momos and chhole bhature are as everyday as the Old Delhi classics.",
    food: [
      { name: "Chole bhature", note: "Spicy chickpeas with puffed fried bread, eaten for a late breakfast." },
      { name: "Parathas of Paranthe Wali Gali", note: "Stuffed flatbreads fried in ghee in a lane off Chandni Chowk." },
      { name: "Nihari", note: "Slow-cooked meat stew, eaten early in the morning in Old Delhi." },
      { name: "Daulat ki chaat", note: "A light froth of milk and saffron, sold only on winter mornings." }
    ],
    festivals: [
      { name: "Republic Day", when: "January", note: "On 26 January a parade of regiments and state floats moves down Kartavya Path." },
      { name: "Phool Walon Ki Sair", when: "September-October", note: "Flower fans are carried to the Yogmaya temple and Bakhtiyar Kaki's dargah in Mehrauli." },
      { name: "Diwali", when: "October-November", note: "Markets like Chandni Chowk overflow with sweets, lights and gifts." }
    ],
    arts: [
      { name: "Qawwali", kind: "music", note: "Sufi devotional songs sung on Thursday evenings at Nizamuddin dargah." },
      { name: "Zardozi", kind: "textile", note: "Heavy metal thread embroidery, still done in Old Delhi workshops." },
      { name: "Ramlila", kind: "theatre", note: "Open-air plays of the Ramayana staged in parks before Dussehra." }
    ],
    places: [
      { name: "Humayun's Tomb", note: "A Mughal garden tomb of red sandstone and white marble from the 1560s." },
      { name: "Qutb Minar", note: "A fluted stone tower begun around 1200, with the Iron Pillar in its courtyard." },
      { name: "Red Fort and Chandni Chowk", note: "Shah Jahan's fort and the market street that runs from its gate." },
      { name: "Hazrat Nizamuddin Dargah", note: "The shrine of a Sufi saint, busy every evening with pilgrims and music." }
    ],
    wiki: "Humayun's tomb",
    fact: "The Iron Pillar at the Qutb complex is around 1,600 years old and has barely rusted."
  },
  {
    id: "jammu-kashmir",
    code: "JK",
    name: "Jammu and Kashmir",
    native: "جموں و کشمیر",
    nativeLang: "ur",
    type: "ut",
    region: "north",
    capital: "Srinagar (summer), Jammu (winter)",
    languages: ["Kashmiri", "Dogri", "Urdu", "Hindi", "Gojri", "Pahari"],
    bestTime: "April to October",
    tagline: "Willow bats, wazwan weddings and the Chenab rail bridge.",
    intro: "Jammu and Kashmir runs from the Dogra temple town of Jammu, over the Pir Panjal range, into the Kashmir valley, a wide bowl of lakes, chinar trees and walnut groves. Sufi shrines, wooden mosques and wazwan feasts fill the valley, and pilgrims climb to the Vaishno Devi shrine above Katra in Jammu.",
    life: "In the valley, many families live off apple orchards, tourism or crafts like pashmina and papier mache, and Kashmir willow from around Anantnag and Pulwama is turned into cricket bats. The coldest forty days of winter, Chillai Kalan, still shape the year with pherans, kangris and noon chai, and no wedding is complete without a wazwan of many courses. Jammu is Dogra country, where Dogri and Hindi are spoken and rajma-chawal is Sunday food, and the Vaishno Devi pilgrimage keeps Katra busy, now linked to Srinagar by a train across the Chenab bridge.",
    food: [
      { name: "Rogan josh", note: "Lamb in a red gravy coloured with Kashmiri chilli and cockscomb flower." },
      { name: "Gushtaba", note: "Pounded meatballs in a yoghurt gravy, the last dish of a wazwan." },
      { name: "Kahwa", note: "Green tea brewed with saffron, cardamom and almonds." },
      { name: "Kalari", note: "A Jammu cheese fried in its own fat and eaten in a kulcha." }
    ],
    festivals: [
      { name: "Tulip Festival", when: "April", note: "Lakhs of tulips bloom in rows at the garden above Dal lake." },
      { name: "Herath", when: "February-March", note: "Shivratri as kept by Kashmiri Pandits, with walnuts soaked in water as prasad." },
      { name: "Eid ul-Fitr", when: "Varies with the lunar calendar", note: "The end of Ramzan, with new clothes, prayers and visits to relatives." }
    ],
    arts: [
      { name: "Pashmina", kind: "textile", note: "Shawls hand-spun and woven from the fine underwool of Himalayan goats." },
      { name: "Papier-mache", kind: "craft", note: "Boxes and ornaments of paper pulp, painted with fine floral patterns." },
      { name: "Sufiana kalam", kind: "music", note: "Sufi poetry sung to the santoor and setar in classical Kashmiri modes." }
    ],
    places: [
      { name: "Dal Lake, Srinagar", note: "Houseboats, shikaras and floating markets against the Zabarwan hills." },
      { name: "Shalimar Bagh", note: "A terraced Mughal garden with water channels and chinar trees." },
      { name: "Gulmarg", note: "A wide meadow that becomes a ski slope in winter, with a high gondola." },
      { name: "Vaishno Devi Shrine", note: "A cave shrine reached by a long climb from Katra." }
    ],
    wiki: "Dal Lake",
    fact: "Pampore, near Srinagar, is one of the few places in the world where saffron is grown, and its flowers are picked by hand in late October and November."
  },
  {
    id: "ladakh",
    code: "LA",
    name: "Ladakh",
    native: "ལ་དྭགས",
    nativeLang: "bo",
    type: "ut",
    region: "north",
    capital: "Leh and Kargil",
    languages: ["Ladakhi", "Purgi", "Balti", "Hindi", "Urdu"],
    bestTime: "June to September",
    tagline: "Frozen-pond ice hockey, cliffside gompas and apricot orchards.",
    intro: "Ladakh is a high cold desert between the Karakoram and the Great Himalaya, where Leh sits at about 3,500 metres and rain hardly falls. Buddhist monasteries like Hemis, Thiksey and Lamayuru perch on rocky spurs above the Indus, while Kargil in the west is largely Shia Muslim and speaks Purgi.",
    life: "Summer in Leh is tourist season, with homestays, taxi unions and bikers on the Manali and Srinagar highways, and the army is both a neighbour and an employer, with many young men in the Ladakh Scouts. In winter the ponds freeze and ice hockey takes over, and many players on India's women's ice hockey team come from Ladakh. Leh is mostly Buddhist and Kargil mostly Shia Muslim, and since Ladakh became a union territory in 2019 both have campaigned together for protections for its land and jobs.",
    food: [
      { name: "Thukpa", note: "Noodle soup with vegetables or mutton, eaten through the cold months." },
      { name: "Skyu", note: "Small thumb-pressed pieces of dough cooked in a vegetable stew." },
      { name: "Gur gur cha", note: "Butter tea churned in a long wooden cylinder." },
      { name: "Khambir", note: "A thick, round wholewheat bread, eaten with butter tea at breakfast." }
    ],
    festivals: [
      { name: "Hemis Tsechu", when: "June-July", note: "Masked dances at Hemis monastery for the birth of Guru Padmasambhava." },
      { name: "Losar", when: "December-January", note: "The Ladakhi New Year, kept about two months before the Tibetan Losar." },
      { name: "Ladakh Festival", when: "September", note: "Parades, polo and archery around Leh." }
    ],
    arts: [
      { name: "Cham", kind: "dance", note: "Masked dances by monks, where each mask stands for a protector deity." },
      { name: "Thangka", kind: "painting", note: "Scroll paintings of Buddhist deities, painted in monastery workshops." },
      { name: "Chiling metalwork", kind: "craft", note: "Copper and brass pots, ladles and teapots made by smiths in Chiling village." }
    ],
    places: [
      { name: "Pangong Tso", note: "A long, narrow high lake that changes colour through the day." },
      { name: "Nubra Valley", note: "Sand dunes at Hunder and the Diskit monastery's large Maitreya statue." },
      { name: "Thiksey Monastery", note: "Stacked white buildings on a hill, often compared to the Potala in Lhasa." },
      { name: "Lamayuru", note: "One of the oldest monasteries in Ladakh, above eroded hills nicknamed moonland." }
    ],
    wiki: "Thikse Monastery",
    fact: "The double-humped Bactrian camels at Hunder in Nubra are descended from animals that carried goods on the old caravan routes to Central Asia."
  },
  {
    id: "lakshadweep",
    code: "LD",
    name: "Lakshadweep",
    native: "ലക്ഷദ്വീപ്",
    nativeLang: "ml",
    type: "ut",
    region: "islands",
    capital: "Kavaratti",
    languages: ["Malayalam (Jeseri)", "Mahl", "English"],
    bestTime: "October to May",
    tagline: "Pole-and-line tuna, Minicoy's Mahl and ships from Kochi.",
    intro: "Lakshadweep is a group of 36 coral islands in the Arabian Sea, only ten of them inhabited, lying roughly 200 to 440 km off the Kerala coast. Almost all islanders are Muslim and speak a Malayalam dialect called Jeseri, except on Minicoy, where people speak Mahl, the language of the Maldives.",
    life: "Islanders reach the mainland on ships from Kochi, so college, hospital visits and big shopping trips mean a long sea crossing, and many students study in Kochi or Kozhikode. Most islanders are Muslim and speak Jeseri, a Malayalam dialect, except on Minicoy, where people speak Mahl, close to the language of the Maldives, and family property often passes through the women's line. Men still fish skipjack tuna with pole and line, government offices are the other big employer, and an undersea cable from Kochi has recently brought fast internet to the islands.",
    food: [
      { name: "Mas podichathu", note: "Shredded tuna fried with coconut, onion and chilli." },
      { name: "Masmin", note: "Tuna that is boiled, smoked and dried until hard, then grated into dishes." },
      { name: "Kilanji", note: "Thin rice crepes eaten with a sweet coconut and jaggery mix." }
    ],
    festivals: [
      { name: "Eid ul-Fitr", when: "Varies with the lunar calendar", note: "The end of Ramzan, with prayers, new clothes and visits across the island." },
      { name: "Milad-un-Nabi", when: "Varies with the lunar calendar", note: "The Prophet's birthday, marked with processions and songs in the mosques." }
    ],
    arts: [
      { name: "Kolkali", kind: "dance", note: "Men dance in pairs, striking short sticks in rhythm with songs." },
      { name: "Lava", kind: "dance", note: "A Minicoy dance performed by men in bright costumes at festivals." },
      { name: "Coir twisting", kind: "craft", note: "Rope spun by hand from soaked coconut husk fibre." }
    ],
    places: [
      { name: "Agatti", note: "The island with the airstrip, ringed by a wide lagoon." },
      { name: "Bangaram", note: "A small, uninhabited teardrop island with a calm lagoon." },
      { name: "Kavaratti", note: "The capital, with the Ujra mosque and its carved wooden ceiling." },
      { name: "Minicoy Lighthouse", note: "A tall lighthouse from 1885 on the southern tip of Minicoy." }
    ],
    wiki: "Minicoy",
    fact: "Lakshadweep is India's smallest union territory, with a total land area of only about 32 square kilometres."
  },
  {
    id: "puducherry",
    code: "PY",
    name: "Puducherry",
    native: "புதுச்சேரி",
    nativeLang: "ta",
    type: "ut",
    region: "south",
    capital: "Puducherry",
    languages: ["Tamil", "Malayalam", "Telugu", "French", "English"],
    bestTime: "October to March",
    tagline: "Four enclaves, French street names and the evening promenade.",
    intro: "Puducherry was the capital of French India until 1954, and the UT is still made of four separate pieces: Puducherry and Karaikal in Tamil Nadu, Mahe in Kerala and Yanam in Andhra Pradesh. Its old town is split by a canal into the French quarter, with yellow villas and streets like Rue Romain Rolland, and the Tamil quarter with its pillared verandahs.",
    life: "Puducherry is spread across four separate pieces of land, so Tamil is spoken in Puducherry and Karaikal, Malayalam in Mahe on the Kerala coast and Telugu in Yanam in Andhra. Weekends bring crowds from Chennai and Bengaluru to the cafes of the French quarter, while JIPMER's hospital draws patients from across Tamil Nadu and students fill the town's colleges. Some families still hold French citizenship, fishing villages line the coast on either side of town, and in the evenings the seafront road closes to traffic for the promenade walk.",
    food: [
      { name: "Meen kuzhambu", note: "A tamarind fish curry, the everyday Tamil coastal meal." },
      { name: "Vadouvan", note: "A French take on the Tamil vadagam, a sun-dried mix of onion, garlic and spices." },
      { name: "Baguette and croissant", note: "Baked fresh in the French quarter's old bakeries." }
    ],
    festivals: [
      { name: "Bastille Day", when: "July", note: "On 14 July French residents and veterans parade and sing the Marseillaise." },
      { name: "Masi Magam", when: "February-March", note: "Temple deities are carried to the sea for a ritual dip." },
      { name: "Pongal", when: "January", note: "The Tamil harvest festival, with sugar cane and new rice." }
    ],
    arts: [
      { name: "Handmade paper", kind: "craft", note: "Made at the Sri Aurobindo Ashram's paper unit from cotton rags." },
      { name: "Villianur terracotta", kind: "craft", note: "Large clay horses and figures made in a village west of the town." },
      { name: "Kolam", kind: "painting", note: "Rice-flour patterns drawn freehand at the doorstep every dawn." }
    ],
    places: [
      { name: "Promenade Beach", note: "A rocky seafront walk lined with old French buildings." },
      { name: "White Town", note: "Quiet streets of yellow villas with bougainvillea over the walls." },
      { name: "Auroville", note: "An experimental township with the gold-domed Matrimandir at its centre." },
      { name: "Arikamedu", note: "An old trading port site on the Ariyankuppam river." }
    ],
    wiki: "Promenade Beach",
    fact: "Archaeologists at Arikamedu, just south of Puducherry, found Roman amphorae and pottery about two thousand years old, proof of trade with the Mediterranean."
  }
];
