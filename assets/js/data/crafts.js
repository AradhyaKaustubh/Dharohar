window.DH = window.DH || {};

// Living crafts and art forms. `gi` is true only where the craft holds a
// registered Geographical Indication.
DH.crafts = [
  {
    id: "pashmina",
    name: "Pashmina",
    native: "پشمینہ",
    state: "jammu-kashmir",
    place: "Srinagar",
    kind: "weaving",
    gi: true,
    how: "The soft undercoat of the Changthangi goat, raised by Changpa herders on the high plateau of Ladakh, is combed out in spring, cleaned and spun by hand on a charkha, mostly by women. The yarn is woven on handlooms in Srinagar, and the finest shawls are then embroidered with sozni needlework or woven in the kani style with small wooden spools.",
    risk: "Machine-made shawls and blends sold as pashmina undercut hand spinners and weavers, and fewer young people take up the work. The GI tag and a testing centre in Srinagar that labels genuine hand-made pieces help buyers find the real thing.",
    wiki: "Pashmina (material)"
  },
  {
    id: "phulkari",
    name: "Phulkari",
    native: "ਫੁਲਕਾਰੀ",
    state: "punjab",
    place: "Patiala",
    kind: "textile",
    gi: true,
    how: "Women embroider with untwisted silk floss called pat on coarse hand-woven cotton, working a darning stitch from the back of the cloth so that long, shining strokes show on the front. In the densest form, the bagh, the stitches cover the whole cloth and no fabric shows through.",
    risk: "Machine embroidery and printed copies sell for a fraction of the price of hand work. Women's groups around Patiala and the demand for phulkari dupattas at weddings keep the hand-stitched kind alive.",
    wiki: "Phulkari"
  },
  {
    id: "warli-painting",
    name: "Warli painting",
    native: "वारली चित्रकला",
    state: "maharashtra",
    place: "Dahanu and Jawhar, Palghar district",
    kind: "painting",
    gi: true,
    how: "Warli women painted the inner mud walls of their homes with a white paste of rice flour and water, using a chewed bamboo twig as a brush. The figures are built from circles, triangles and lines, showing farming, dancers moving in a spiral and Palaghata, the goddess of marriage.",
    risk: "Printed copies on mugs and fabric use the style without paying Warli artists. Jivya Soma Mashe, who took Warli painting from walls to paper from the 1970s, showed it could earn a living, and buying signed work from Warli painters keeps that income in the community.",
    wiki: "Warli painting"
  },
  {
    id: "rogan-art",
    name: "Rogan art",
    native: "રોગાન",
    state: "gujarat",
    place: "Nirona, Kutch",
    kind: "painting",
    gi: true,
    how: "Castor oil is boiled for hours and mixed with mineral colours into a thick, sticky paste. The artist draws it out into a fine thread with a metal stylus and lays it on cloth without the stylus touching the fabric, then folds the cloth to print a mirror image on the other half.",
    risk: "Rogan once decorated wedding clothes, but that demand faded and the craft came down to a few families in Nirona. A Rogan Tree of Life gifted by the Prime Minister to Barack Obama in 2014 brought new buyers, and the name Kutch Rogan Craft is now a registered GI.",
    wiki: "Rogan painting"
  },
  {
    id: "sankheda-furniture",
    name: "Sankheda furniture",
    native: "સંખેડા ફર્નિચર",
    state: "gujarat",
    place: "Sankheda, Chhota Udaipur district",
    kind: "wood",
    gi: true,
    how: "Teak is turned on a lathe and coloured with lacquer while it spins. In the traditional finish, tin foil is laid under the varnish to give a gold or copper glow, and flowers and borders are painted on by hand.",
    risk: "Factory furniture is cheaper and the slow lacquer work pays the Kharadi craftsmen little. Orders from designers for new pieces, along with the GI tag, keep the Sankheda workshops going.",
    wiki: "Sankheda furniture"
  },
  {
    id: "bidriware",
    name: "Bidriware",
    native: "ಬಿದರಿ ಕಲೆ",
    state: "karnataka",
    place: "Bidar",
    kind: "metal",
    gi: true,
    how: "An alloy of zinc with a little copper is cast into shape, engraved, and the grooves are hammered full of thin silver wire or sheet. The piece is then rubbed with a paste of soil from the old Bidar fort and ammonium chloride, which turns the alloy jet black and leaves the silver shining.",
    risk: "The work is slow, silver is costly and cheaper imitations are sold under its name, so many young people in Bidar leave the trade. Craft fairs and the GI tag help master craftsmen sell directly to buyers.",
    wiki: "Bidriware"
  },
  {
    id: "channapatna-toys",
    name: "Channapatna toys",
    native: "ಚನ್ನಪಟ್ಟಣದ ಗೊಂಬೆಗಳು",
    state: "karnataka",
    place: "Channapatna",
    kind: "toy",
    gi: true,
    how: "Soft wood, traditionally ivory wood, is turned on a lathe, and colour is added by pressing sticks of lac mixed with dye against the spinning toy until the heat of friction melts them on. A dried screwpine leaf is then held against it to polish the surface.",
    risk: "Cheap plastic toys hit the trade hard, and many lathes have gone quiet. Toys made with vegetable colours, safe for small children, and tie-ups with designers have brought back some demand.",
    wiki: "Channapatna toys"
  },
  {
    id: "kalamkari",
    name: "Kalamkari",
    native: "కలంకారి",
    state: "andhra-pradesh",
    place: "Srikalahasti",
    kind: "textile",
    gi: true,
    how: "At Srikalahasti, artists draw freehand on cotton with a bamboo pen, the kalam, dipped in a black made from fermented jaggery and iron, then fill in colours from plants such as indigo, madder and pomegranate rind. The cloth is treated with myrobalan and alum and washed in running water again and again, which can take weeks.",
    risk: "Screen-printed copies made with chemical dyes are sold everywhere for less than the real thing. Buying from the Srikalahasti and Pedana workshops, where every stage is done by hand, keeps the skill paying.",
    wiki: "Kalamkari"
  },
  {
    id: "kanchipuram-silk",
    name: "Kanchipuram silk",
    native: "காஞ்சிபுரம் பட்டு",
    state: "tamil-nadu",
    place: "Kanchipuram",
    kind: "weaving",
    gi: true,
    how: "Weavers use heavy mulberry silk and zari, silk thread wrapped in silver and gilded, on handlooms. The body and the contrasting border are often woven separately and interlocked on the loom in the korvai technique, so the border holds firm for decades.",
    risk: "Powerloom copies and cheap synthetic zari undercut handloom weavers, and many weavers' children choose other work. The GI tag and the Silk Mark help, but the surest support is buying from weavers' cooperatives in Kanchipuram.",
    wiki: "Kanchipuram silk sari"
  },
  {
    id: "aranmula-kannadi",
    name: "Aranmula kannadi",
    native: "ആറന്മുള കണ്ണാടി",
    state: "kerala",
    place: "Aranmula, Pathanamthitta district",
    kind: "metal",
    gi: true,
    how: "An alloy of copper and tin, with proportions kept as a family secret, is cast in clay moulds and then polished by hand for days until it reflects like glass. Because the image forms on the metal surface itself, there is no blur from a layer of glass.",
    risk: "Only a few families in Aranmula still make the mirrors, and fakes in ordinary metal are sold to tourists. The GI tag and buying from the makers' own units in Aranmula help keep the skill with them.",
    wiki: "Aranmula kannadi"
  },
  {
    id: "pattachitra",
    name: "Pattachitra",
    native: "ପଟ୍ଟଚିତ୍ର",
    state: "odisha",
    place: "Raghurajpur, Puri district",
    kind: "painting",
    gi: true,
    how: "Painters stiffen layers of cloth with tamarind-seed gum and chalk to make the canvas, then paint with colours from stones, lamp soot and powdered conch shell, using fine brushes they make themselves. Most paintings show Jagannath or the stories of Krishna inside a decorated border.",
    risk: "Cheaper prints and factory paints have crept in, and painting full time pays little. In Raghurajpur almost every house paints, and buying directly from those homes keeps families in the work.",
    wiki: "Pattachitra"
  },
  {
    id: "madhubani-painting",
    name: "Madhubani painting",
    native: "मधुबनी चित्रकला",
    state: "bihar",
    place: "Madhubani and Jitwarpur, Mithila",
    kind: "painting",
    gi: true,
    how: "Women of Mithila painted the mud walls and floors of their homes for weddings and festivals, filling every space with lines, fish, birds and gods. Today the work is done on paper and cloth with natural colours and nib pens, twigs or matchsticks, in styles such as bharni, filled with colour, and kachni, in fine lines.",
    risk: "Mass-printed copies sell cheaply, and the painters, mostly women, often earn little through middlemen. Artists such as Sita Devi and Ganga Devi showed the world what the form can do, and buying signed work from Mithila painters keeps the income in their hands.",
    wiki: "Madhubani art"
  },
  {
    id: "gond-painting",
    name: "Gond painting",
    native: "गोंड चित्रकला",
    state: "madhya-pradesh",
    place: "Patangarh, Dindori district",
    kind: "painting",
    gi: true,
    how: "Gond artists fill the outlines of animals, trees and spirits with patterns of dots, dashes and fine lines, and each artist keeps a pattern of their own. The village tradition of wall and floor painting moved onto paper and canvas from the 1980s, led by Jangarh Singh Shyam of Patangarh.",
    risk: "Copies made outside the community, and prints sold without credit, cut into what Gond artists earn. The GI tag granted in 2023 for Gond painting from Dindori helps, as does buying from the artists themselves.",
    wiki: "Jangarh Singh Shyam"
  },
  {
    id: "bastar-dhokra",
    name: "Bastar Dhokra",
    native: "ढोकरा",
    state: "chhattisgarh",
    place: "Kondagaon, Bastar",
    kind: "metal",
    gi: true,
    how: "A clay core is covered with a model made of fine beeswax threads, then coated in clay to form a mould. When it is heated, the wax melts out and molten brass is poured into its place, so every piece needs a new mould and no two come out the same.",
    risk: "Brass and beeswax have grown expensive, and casting is hot, slow work for little pay. Cooperatives in Kondagaon and the GI tag help the Ghadwa metalsmiths reach city buyers.",
    wiki: "Dhokra"
  },
  {
    id: "asharikandi-terracotta",
    name: "Asharikandi terracotta",
    native: "আশাৰীকান্দি মৃৎশিল্প",
    state: "assam",
    place: "Asharikandi, Dhubri district",
    kind: "pottery",
    gi: true,
    how: "Potters dig a fine local clay called hiramati near the Gadadhar river, knead it, and shape pots, animals and figures by hand or in moulds before drying and firing them. The best-known piece is the Hatima doll, a woman holding a child on her lap, made famous by Sarala Bala Devi, who won a national award for it in 1982.",
    risk: "Monsoon floods stop the drying and firing for weeks every year, and plastic and steel have taken over from clay pots in most homes. Most families in the village still work in clay, and the GI tag registered in 2024 and orders for decor pieces keep the kilns going.",
    wiki: "Asharikandi"
  },
  {
    id: "muga-silk",
    name: "Muga silk",
    native: "মুগা",
    state: "assam",
    place: "Sualkuchi",
    kind: "weaving",
    gi: true,
    how: "Muga comes from the cocoons of a silkworm found only in Assam, reared outdoors on som and soalu trees. The thread has a natural golden sheen that grows brighter with washing, and it is woven at Sualkuchi into the mekhela chador worn at Bihu and weddings.",
    risk: "The silkworms live in the open, so pollution and swings in weather hit the harvest, and powerloom fabrics sold as muga undercut the weavers. The GI tag and the Silk Mark help buyers trust what they buy.",
    wiki: "Muga silk"
  }
];
