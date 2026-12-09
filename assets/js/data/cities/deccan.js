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
