const STORAGE_KEY = "wwii-exhibit-events-v1";
const SETTINGS_KEY = "wwii-exhibit-settings-v1";
const LOGIN_KEY = "wwii-exhibit-curator";
const DEFAULT_HERO_BACKGROUND = "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1800&q=80";

const defaultSettings = {
  "heroEyebrow": "Sophia Martin's Second Period Global Studies Project",
  "heroTitle": "A History of WWII",
  "heroSummary": "Move through the war as a gallery visitor: read the visible annotation cards, open each date for artifacts and sources, and use the controls to advance through the story.",
  "heroChecklistNote": "This project contains images, videos and audio of the events of WWII",
  "heroBackground": ""
};

const seedEvents = [
  {
    "id": "76ac9248-dbb1-4c30-bf87-66de5fb9187a",
    "date": "1938-09-30",
    "title": "The Munich Agreement",
    "category": "Europe",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/76/Munich_Agreement_Bundesarchiv_Bild_183-R69173.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/7/76/Munich_Agreement_Bundesarchiv_Bild_183-R69173.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 38,
    "media": "",
    "source": "https://www.bbc.co.uk/teach/articles/z6pjgwx",
    "sources": [
      "https://www.bbc.co.uk/teach/articles/z6pjgwx"
    ],
    "annotation": "Great Britain wanted to avoid another war in Europe. But Nazi Germany wanted to expand by taking over other countries including Czechoslovakia. British Prime Minister Neville Chamberlain along with France and Adolf Hitler of Germany, signed an agreement on September 30, 1938 called the Munich Agreement. This gave the region of Sudetenland to Germany. The agreement also made Germany promise not to take over any more countries.",
    "significance": "This agreement was a failed attempt to prevent another war in Europe."
  },
  {
    "id": "poland-invasion",
    "date": "1939-09-01",
    "title": "WWII Begins: Germany invades Poland",
    "category": "Europe",
    "image": "https://www.nationalww2museum.org/sites/default/files/2023-10/Defilada_wojsk_niemieckich_w_Warszawie_%282-105%29.jpg",
    "images": [
      "https://www.nationalww2museum.org/sites/default/files/2023-10/Defilada_wojsk_niemieckich_w_Warszawie_%282-105%29.jpg",
      "https://encyclopedia.ushmm.org/images/large/6b473ced-71b7-474b-9519-969ed787dda8.jpeg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 34,
    "media": "",
    "source": "https://www.history.com/this-day-in-history/september-1/germany-invades-poland",
    "sources": [
      "https://www.history.com/this-day-in-history/september-1/germany-invades-poland"
    ],
    "annotation": "On September 1, 1939, Germany invaded Poland by bombing them from the air and land. The Germans used a type of warfare called \"blitzkrieg\" that involved bombing aircraft, railroads, communications and supplies. After bombing, Germany sent troops into Poland to take over the country. Poland was not strong enough to defeat the Germans.",
    "significance": "This was the beginning of World War II which would last many years. 15,000,000 soldiers and 45,000,000 civilians died due to the war."
  },
  {
    "id": "a3433c6a-963c-4a67-8ad4-582cd3b4d2c5",
    "date": "1939-09-03",
    "title": "Britain, France, Australia and New Zealand Declare War on Germany",
    "category": "Europe",
    "image": "https://img.newspapers.com/img/img?clippingId=84598783",
    "images": [
      "https://img.newspapers.com/img/img?clippingId=84598783",
      "https://sccd.royalnavy.mod.uk/-/media/rnweb/news/heritage/171006-sunk-by-u-boats-wreck-of-liner-athenia-discovered/athenia.jpg"
    ],
    "media": "",
    "source": "https://www.history.com/this-day-in-history/september-3/britain-and-france-declare-war-on-germany",
    "sources": [
      "https://www.history.com/this-day-in-history/september-3/britain-and-france-declare-war-on-germany"
    ],
    "annotation": "On September 3, 1939, Britain and France began bombing Germany after the Germans invaded Poland. Soon after, a British ocean liner named the Athenia, was sunk by a German submarine. 1,100 people including 112 Americans were killed in the attack.",
    "significance": "Many other countries were becoming involved, expanding the size of the war."
  },
  {
    "id": "7383176f-741d-4f42-85b7-967523522f45",
    "date": "1939-11-30",
    "title": "Soviet Union Invades Finland",
    "category": "Europe",
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b7/A_Finnish_Maxim_M-32_machine_gun_nest_during_the_Winter_War.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/A_Finnish_Maxim_M-32_machine_gun_nest_during_the_Winter_War.jpg",
      "https://primary.jwwb.nl/public/p/n/u/temp-drutgektdyvefhccyffm/828kwo/bombing1.jpg"
    ],
    "media": "",
    "source": "https://www.history.com/this-day-in-history/november-30/ussr-attacks-finland",
    "sources": [
      "https://www.history.com/this-day-in-history/november-30/ussr-attacks-finland"
    ],
    "annotation": "The Soviet Army crossed into Finland with 465,000 men and 1,000 aircraft. The Soviets thought the battle would be easy and even wore summer uniforms. But when Helsinki, Finland was invaded, many people died and others were injured. Photos of the dead and injured were hung up everywhere to inspire Finland to keep fighting. On March, 1940, Finland lost a land bridge to the Soviet Union.",
    "significance": "Russia was now part of World War II through its invadion of Denmark and Norway. This became known as the Winter War."
  },
  {
    "id": "16d01d2f-1d4c-4be4-a7d0-f8ca41326fd6",
    "date": "1940-04-09",
    "title": "Germany Invades Denmark & Norway",
    "category": "Europe",
    "image": "https://www.annefrank.org/media/filer_public_thumbnails/filer_public/34/ef/34efbf74-08a6-4878-8c93-9dc35831dfa4/bild_101i-757-0031n-27a.jpg__1536x1536_q85_subsampling-2.jpg",
    "images": [
      "https://www.annefrank.org/media/filer_public_thumbnails/filer_public/34/ef/34efbf74-08a6-4878-8c93-9dc35831dfa4/bild_101i-757-0031n-27a.jpg__1536x1536_q85_subsampling-2.jpg"
    ],
    "media": "",
    "source": "https://www.annefrank.org/en/timeline/61/germany-invades-denmark-and-norway/",
    "sources": [
      "https://www.annefrank.org/en/timeline/61/germany-invades-denmark-and-norway/"
    ],
    "annotation": "Nazi Germany invaded Denmark and Norway in a military operation called Operation Weserübung. Denmark surrendered the same day, but Norway fought back for about two months before surrendering on June 9, 1940. Britain and France tried to help Norway, but they had to leave when Germany attacked them too.\n\nGermany invaded because it wanted control of important land and sea routes. Germany also wanted to protect shipments of iron ore from Sweden, which was important for making weapons and supplies during the war.",
    "significance": "During World War II, even neutral countries could be attacked."
  },
  {
    "id": "b4c6ce88-3598-4dab-8900-b8eb4c0a269c",
    "date": "1940-05-10",
    "title": "Germany Invades France",
    "category": "Europe",
    "image": "https://cdn.britannica.com/78/177078-050-EFCF854A/Adolf-Hitler-front-Paris-Eiffel-Tower-France-June-1940.jpg",
    "images": [
      "https://cdn.britannica.com/78/177078-050-EFCF854A/Adolf-Hitler-front-Paris-Eiffel-Tower-France-June-1940.jpg"
    ],
    "thumbFocusX": 32,
    "thumbFocusY": 75,
    "media": "",
    "source": "https://www.britannica.com/event/Battle-of-France-World-War-II",
    "sources": [
      "https://www.britannica.com/event/Battle-of-France-World-War-II"
    ],
    "annotation": "Germany invaded France in May 1940 by first attacking Belgium and the Netherlands. The Allies thought Germany would attack the same way they did in World War I, but Germany surprised them. German tanks moved through the Ardennes Forest, where the Allies did not expect a big attack. Germany’s fast attacks and strong air force helped them break through defenses very quickly. Many Allied soldiers became trapped, and France surrendered only weeks later.",
    "significance": "The invasion of France was important because Germany was able to take over France very quickly using fast attacks and surprise."
  },
  {
    "id": "350919f8-4dfa-4224-8789-ef0c1cb51ec0",
    "date": "1940-05-26",
    "title": "Dunkirk",
    "category": "Europe",
    "image": "https://encyclopedia.ushmm.org/images/large/8e47585a-e0e4-42e7-9dee-65cc1d66b203.jpeg",
    "images": [
      "https://encyclopedia.ushmm.org/images/large/8e47585a-e0e4-42e7-9dee-65cc1d66b203.jpeg"
    ],
    "media": "",
    "source": "https://www.britannica.com/event/Dunkirk-evacuation",
    "sources": [
      "https://www.britannica.com/event/Dunkirk-evacuation"
    ],
    "annotation": "The Dunkirk evacuation happened in 1940 during World War II when Allied soldiers were trapped in France by the German army. Britain used navy ships and hundreds of civilian boats to rescue the troops from the beaches of Dunkirk and bring them safely to England. About 338,000 British, French, and Belgian soldiers were saved.",
    "significance": "The Dunkirk evacuation was important because it saved hundreds of thousands of Allied soldiers so they could continue fighting in World War II."
  },
  {
    "id": "71f27714-e40e-4324-b59d-287a507b0e73",
    "date": "1940-07-10",
    "title": "Battle of Britain",
    "category": "Europe",
    "image": "https://www.nationalww2museum.org/sites/default/files/2025-08/Heinkel_He_111_over_Wapping%2C_East_London.jpg",
    "images": [
      "https://www.nationalww2museum.org/sites/default/files/2025-08/Heinkel_He_111_over_Wapping%2C_East_London.jpg",
      "https://www.nationalww2museum.org/sites/default/files/2025-08/large_000000%20%2823%29.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 13,
    "media": "",
    "source": "https://www.nationalww2museum.org/war/articles/blitz-1940",
    "sources": [
      "https://www.nationalww2museum.org/war/articles/blitz-1940"
    ],
    "annotation": "After France fell in 1940, Great Britain was left to fight Germany alone in Europe. Germany began attacking Britain from the air in what became known as the Battle of Britain and the Blitz. The Royal Air Force (RAF) defended the skies while German bombers attacked cities, factories, and ports. Many civilians were killed, injured, or forced to leave their homes, especially in London and other large cities. Even though the bombings caused fear and destruction, most British people kept going to work and continued supporting the war effort. Germany hoped the attacks would make Britain surrender, but the British people refused to give up.",
    "significance": "The Battle of Britain and the Blitz were important because Britain successfully defended itself against Germany and showed that the Nazis could be stopped."
  },
  {
    "id": "f62984f7-2d7a-4cc1-becd-51a7d21af2f8",
    "date": "1941-06-22",
    "title": "Germany Invades Soviet Union",
    "category": "Europe",
    "image": "https://www.annefrank.org/media/filer_public_thumbnails/filer_public/3e/68/3e6880a7-883d-4bed-971b-4ab82ba485fe/niod_15542.jpg__1536x1536_q85_subsampling-2.jpg",
    "images": [
      "https://www.annefrank.org/media/filer_public_thumbnails/filer_public/3e/68/3e6880a7-883d-4bed-971b-4ab82ba485fe/niod_15542.jpg__1536x1536_q85_subsampling-2.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 71,
    "media": "",
    "source": "https://www.annefrank.org/en/timeline/28/operation-barbarossa-germany-invades-the-soviet-union/",
    "sources": [
      "https://www.annefrank.org/en/timeline/28/operation-barbarossa-germany-invades-the-soviet-union/"
    ],
    "annotation": "On June 22, 1941, Germany invaded the Soviet Union in a huge attack called Operation Barbarossa. About three million German soldiers crossed the border and attacked in three directions toward the north, Moscow, and southern Russia. The Soviet Union was caught by surprise, and German forces quickly moved forward at first. Hitler wanted to take control of Soviet land, food supplies, and oil to help Germany win the war. The fighting became extremely deadly, and millions of soldiers and civilians died. German forces also treated many people cruelly because the Nazis believed certain groups were inferior.",
    "significance": "Operation Barbarossa became one of the deadliest conflicts in history."
  },
  {
    "id": "bb21c7db-5986-454c-8e72-16f7505b241b",
    "date": "1941-12-07",
    "title": "Pearl Harbor",
    "category": "Pacific",
    "image": "https://www.nationalww2museum.org/sites/default/files/styles/wide_medium/public/2021-12/USS%20West%20Virginia%20Pearl%20Harbor%20Attack%20-%20Naval%20History%20and%20Heritage%20Command%2C%2097398-3.jpg",
    "images": [
      "https://www.nationalww2museum.org/sites/default/files/styles/wide_medium/public/2021-12/USS%20West%20Virginia%20Pearl%20Harbor%20Attack%20-%20Naval%20History%20and%20Heritage%20Command%2C%2097398-3.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 53,
    "media": "",
    "source": "https://www.nationalww2museum.org/war/topics/pearl-harbor-december-7-1941",
    "sources": [
      "https://www.nationalww2museum.org/war/topics/pearl-harbor-december-7-1941"
    ],
    "annotation": "On December 7, 1941, Japan launched a surprise attack on the United States naval base at Attack on Pearl Harbor in Hawaii. Japanese planes bombed ships and airfields, destroying many aircraft and warships and killing over 2,400 Americans. The attack badly damaged the U.S. Pacific Fleet, including the battleship USS Arizona. Japan hoped the strike would stop the United States from interfering with its plans to take control of more land and resources in Asia. Instead, the attack shocked Americans and united the country. The next day, the United States officially entered World War II.",
    "significance": "The attack on Attack on Pearl Harbor was important because it brought the United States into World War II."
  },
  {
    "id": "e9f0731b-5ff7-43d7-8a7c-96dbfcea9564",
    "date": "1942-06-03",
    "title": "Battle of Midway",
    "category": "Pacific",
    "image": "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/battle-of-midway-gettyimages-2642510?_a=BAVMn6DY0",
    "images": [
      "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/battle-of-midway-gettyimages-2642510?_a=BAVMn6DY0"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://www.history.com/articles/battle-of-midway",
    "sources": [
      "https://www.history.com/articles/battle-of-midway"
    ],
    "annotation": "The Battle of Midway happened in June 1942 during World War II. Japan planned to attack Midway Island, but the United States found out about the plan ahead of time. American planes attacked Japanese ships and destroyed four aircraft carriers. Japan lost many planes and soldiers during the battle. After Midway, Japan started losing power in the Pacific. The battle was an important win for the United States.",
    "significance": "The Battle of Midway was important because it stopped Japan’s advance in the Pacific."
  },
  {
    "id": "f9f2de25-6590-49c3-807a-08208b06b97c",
    "date": "1942-07-05",
    "title": "Anne Frank Goes Into Hiding",
    "category": "Europe",
    "image": "https://hmd.org.uk/wp-content/uploads/2018/05/annefrankschoolphoto.jpg",
    "images": [
      "https://hmd.org.uk/wp-content/uploads/2018/05/annefrankschoolphoto.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 18,
    "media": "",
    "source": "https://www.annefrank.org/en/anne-frank/who-was-anne-frank/",
    "sources": [
      "https://www.annefrank.org/en/anne-frank/who-was-anne-frank/"
    ],
    "annotation": "Anne Frank was a Jewish girl who lived in the Netherlands during World War II. When the Nazis began forcing Jewish people to follow strict rules and report to camps, Anne’s family went into hiding in a secret area behind her father’s business in Amsterdam. Anne was only 13 years old when she went into hiding. While hiding, she wrote in her diary about her fears, thoughts, and daily life. Anne and her family stayed hidden for about two years before they were discovered by the Nazis.",
    "significance": "Anne Frank’s story helped people understand what life was like for Jewish families hiding from the Nazis during World War II."
  },
  {
    "id": "b9879a17-8463-4760-b671-74c754a757e1",
    "date": "1942-07-17",
    "title": "Battle of Stalingrad",
    "category": "Europe",
    "image": "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/battle-stalingrad-gettyimages-107759352?_a=BAVMn6DY0",
    "images": [
      "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/battle-stalingrad-gettyimages-107759352?_a=BAVMn6DY0"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://www.history.com/articles/battle-of-stalingrad",
    "sources": [
      "https://www.history.com/articles/battle-of-stalingrad"
    ],
    "annotation": "The Battle of Stalingrad was fought between Germany and the Soviet Union from 1942 to 1943 during World War II. The battle took place in the city of Stalingrad in Russia and became one of the deadliest battles in history. Soldiers fought in the streets, buildings, and ruins of the city for months. Millions of people were killed or injured during the fighting, including many civilians. In early 1943, Soviet forces defeated the German army and captured thousands of German soldiers. After the battle, Germany began losing power on the Eastern Front.",
    "significance": "The Battle of Stalingrad was important because it was a major turning point in World War II and marked the beginning of Germany’s defeat in the east."
  },
  {
    "id": "4ac47033-9589-457a-ab60-536eeae6ab48",
    "date": "1943-09-03",
    "title": "Allies Invade Italy's Mainland",
    "category": "Europe",
    "image": "https://www.nationalww2museum.org/sites/default/files/styles/wide_large/public/2022-05/PattononSicilyJuly1943.jpg?h=a6df17fa",
    "images": [
      "https://www.nationalww2museum.org/sites/default/files/styles/wide_large/public/2022-05/PattononSicilyJuly1943.jpg?h=a6df17fa",
      "https://e54brx69fnk.exactdn.com/wp-content/uploads/2016/06/American-troops-roll-Past-Colosseum.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 8,
    "media": "",
    "source": "https://www.history.com/this-day-in-history/september-3/allies-invade-italian-mainland",
    "sources": [
      "https://www.history.com/this-day-in-history/september-3/allies-invade-italian-mainland"
    ],
    "annotation": "In July 1943, the Allies invaded Sicily, an island controlled by Italy during World War II. American and British troops quickly captured the island and defeated Axis forces there. The invasion helped cause Italian leader Benito Mussolini to lose power and be arrested. Soon after, Italy agreed to surrender to the Allies, although German troops continued fighting in Italy. The Allies then invaded mainland Italy and slowly moved north through the country.",
    "significance": "The invasion of Sicily and Italy was important because it weakened the Axis powers and helped the Allies move closer to defeating Germany in Europe."
  },
  {
    "id": "58a68be5-0747-40ba-8cb7-58b9b1d3a58a",
    "date": "1944-06-06",
    "title": "D-Day",
    "category": "Europe",
    "image": "https://cdn.britannica.com/38/180238-138-F7BE5C7E/Overview-Normandy-Invasion.jpg",
    "images": [
      "https://cdn.britannica.com/38/180238-138-F7BE5C7E/Overview-Normandy-Invasion.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 66,
    "media": "",
    "source": "https://www.history.com/this-day-in-history/september-3/allies-invade-italian-mainland",
    "sources": [
      "https://www.history.com/this-day-in-history/september-3/allies-invade-italian-mainland"
    ],
    "annotation": "On June 6, 1944,  Allied soldiers from the United States, Britain, Canada, and other countries landed on beaches of Normandy, France that were controlled by Germany. Paratroopers also landed behind German lines to help the attack. The fighting was very hard, especially at Omaha Beach, where many American soldiers were hurt or killed. By the end of the day, the Allies had taken the beaches and started pushing Germany back. D-Day helped the Allies begin freeing Europe from Nazi control.",
    "significance": "D-Day was important because it helped the Allies begin freeing Western Europe from Nazi control and pushed Germany closer to defeat."
  },
  {
    "id": "43042d61-9559-435b-9ab9-ef1685d6a120",
    "date": "1944-08-25",
    "title": "Liberation of Paris",
    "category": "Europe",
    "image": "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/0bf336c6-94d7-4bce-ba2f-0ce3b39693ab?_a=BAVMn6DY0",
    "images": [
      "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/0bf336c6-94d7-4bce-ba2f-0ce3b39693ab?_a=BAVMn6DY0"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://www.history.com/this-day-in-history/august-25/paris-liberated",
    "sources": [
      "https://www.history.com/this-day-in-history/august-25/paris-liberated"
    ],
    "annotation": "The Liberation of Paris happened on August 25, 1944, during World War II. Allied soldiers and French fighters entered Paris and forced the German army to surrender. People in Paris celebrated in the streets because they were finally free from Nazi control after four years. German leader Adolf Hitler had ordered Paris to be destroyed, but the German commander refused to do it. The next day, Charles de Gaulle led a big march through the city to celebrate the victory.",
    "significance": "The liberation of Paris was important because it showed that the Allies were winning the war in Europe."
  },
  {
    "id": "40a9c241-2993-4cbd-9888-4a5d1f2c06e3",
    "date": "1945-01-27",
    "title": "Liberation of Auschwitz",
    "category": "Europe",
    "image": "https://www.polin.pl/sites/default/files/styles/galeria_mala/public/pictures/child_survivors_of_auschwitz.jpeg",
    "images": [
      "https://www.polin.pl/sites/default/files/styles/galeria_mala/public/pictures/child_survivors_of_auschwitz.jpeg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://www.nationalww2museum.org/war/articles/liberation-auschwitz",
    "sources": [
      "https://www.nationalww2museum.org/war/articles/liberation-auschwitz"
    ],
    "annotation": "Auschwitz concentration camp was the largest Nazi concentration and death camp during World War II. Located in Poland, it was a place where millions of people, mostly Jewish people, were imprisoned and killed by the Nazis. Many prisoners died from gas chambers, starvation, sickness, hard labor, and terrible treatment. As Soviet soldiers moved closer in 1945, the Nazis tried to destroy evidence of what happened there and forced many prisoners on deadly marches out of the camp. On January 27, 1945, Soviet troops liberated Auschwitz and found thousands of sick and starving prisoners still alive.",
    "significance": "Auschwitz showed the cruelty and murder carried out by the Nazis during World War II."
  },
  {
    "id": "ba4a11aa-8a11-482b-aa4f-477a400dfd4a",
    "date": "1945-04-30",
    "title": "Hitler's Death",
    "category": "Europe",
    "image": "https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL0hpdGxlcjEuanBnIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjoiMTIwMCJ9fX0=",
    "images": [
      "https://media.hswstatic.com/eyJidWNrZXQiOiJjb250ZW50Lmhzd3N0YXRpYy5jb20iLCJrZXkiOiJnaWZcL0hpdGxlcjEuanBnIiwiZWRpdHMiOnsicmVzaXplIjp7IndpZHRoIjoiMTIwMCJ9fX0="
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 22,
    "media": "",
    "source": "https://www.britannica.com/biography/Adolf-Hitler/World-War-II",
    "sources": [
      "https://www.britannica.com/biography/Adolf-Hitler/World-War-II"
    ],
    "annotation": "By 1944 and 1945, Germany was losing World War II. Allied forces were pushing into Germany from the west, and Soviet forces were attacking from the east. Some German officers even tried to kill Adolf Hitler in 1944, but the plan failed. Hitler stayed in a bunker in Berlin as the war got worse and refused to give up. In April 1945, Soviet troops entered Berlin and surrounded the city. On April 30, 1945, Hitler killed himself in the bunker as Germany’s defeat became certain.",
    "significance": "Hitler’s death was the end of Nazi Germany and the end of World War II in Europe."
  },
  {
    "id": "900b3271-cd2e-4949-8a35-d7502f8c782a",
    "date": "1945-05-08",
    "title": "Victory in Europe Day (VE Day)",
    "category": "Europe",
    "image": "https://www.nationalww2museum.org/sites/default/files/2025-05/VE_Day_celebrations_on_Bay_Street_1945.png",
    "images": [
      "https://www.nationalww2museum.org/sites/default/files/2025-05/VE_Day_celebrations_on_Bay_Street_1945.png",
      "https://news.syr.edu/wp-content/uploads/2025/05/Screenshot-2025-05-05-105459-3.png",
      "https://media.defense.gov/2020/May/04/2002294069/-1/-1/1/200504-D-RB598-001.JPG"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://www.nationalww2museum.org/war/topics/v-e-day-victory-europe",
    "sources": [
      "https://www.nationalww2museum.org/war/topics/v-e-day-victory-europe"
    ],
    "annotation": "A few days after Hitler's death, Germany officially surrendered to the Allies. May 8, 1945, became known as V-E Day, which stands for Victory in Europe Day. People across Europe and the United States celebrated in the streets because the war in Europe was finally over. Even though the fighting had ended in Europe, World War II was still continuing in the Pacific against Japan.",
    "significance": "V-E Day was important because it marked the end of World War II in Europe and the defeat of Nazi Germany."
  },
  {
    "id": "201961ed-8c50-4df1-aeb9-2b208237ba09",
    "date": "1945-08-06",
    "title": "The Atomic Bomb",
    "category": "Pacific",
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/54/Atomic_bombing_of_Japan.jpg",
    "images": [
      "https://upload.wikimedia.org/wikipedia/commons/5/54/Atomic_bombing_of_Japan.jpg"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 50,
    "media": "",
    "source": "https://visit.archives.gov/whats-on/explore-exhibits/atomic-bombing-hiroshima-and-nagasaki",
    "sources": [
      "https://visit.archives.gov/whats-on/explore-exhibits/atomic-bombing-hiroshima-and-nagasaki"
    ],
    "annotation": "In August 1945, near the end of World War II, the United States dropped atomic bombs on the Japanese cities of Hiroshima and Nagasaki. The first bomb was dropped on Hiroshima on August 6, and the second bomb was dropped on Nagasaki on August 9. The explosions destroyed large parts of both cities and killed many thousands of people. The bombs also caused fires, injuries, and sickness from radiation. After the bombings and the Soviet Union’s attack on Japan, Japan agreed to surrender.",
    "significance": "The atomic bombings were important because they helped end World War II."
  },
  {
    "id": "c71de063-fbfe-44c5-aac0-b324a315800b",
    "date": "1945-08-15",
    "title": "Victory in Japan Day (VJ Day)",
    "category": "Pacific",
    "image": "https://th-thumbnailer.cdn-si-edu.com/8s9DPi8UiKO8q9Co4DJjblzzr7k=/1026x684/filters:no_upscale()/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/4e/1c/4e1c1292-dc5c-4c57-9100-55e1d14522a6/gettyimages-75554969.jpg",
    "images": [
      "https://th-thumbnailer.cdn-si-edu.com/8s9DPi8UiKO8q9Co4DJjblzzr7k=/1026x684/filters:no_upscale()/https://tf-cmsv2-smithsonianmag-media.s3.amazonaws.com/filer/4e/1c/4e1c1292-dc5c-4c57-9100-55e1d14522a6/gettyimages-75554969.jpg",
      "https://www.nationalww2museum.org/sites/default/files/styles/wide_medium/public/2025-08/War_Ends.jpg?h=07f9aabd"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 0,
    "media": "",
    "source": "https://www.history.com/articles/v-j-day",
    "sources": [
      "https://www.history.com/articles/v-j-day"
    ],
    "annotation": "Victory over Japan Day, also called V-J Day, happened in August 1945 when Japan agreed to surrender to the Allies. The surrender came after years of fighting in the Pacific, heavy bombing of Japan, and the atomic bomb attacks on Hiroshima and Nagasaki. People around the world celebrated because World War II was finally ending.",
    "significance": "V-J Day was important because it marked the official end of World War II."
  },
  {
    "id": "ca5b6a3b-a510-4756-8f0a-f84f72dee67c",
    "date": "1945-09-02",
    "title": "End of World War II",
    "category": "Diplomacy",
    "image": "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/gettyimages-3208513?_a=BAVMn6DY0",
    "images": [
      "https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_1920,h_960,g_auto/dpr_auto/f_auto/q_auto:eco/v1/gettyimages-3208513?_a=BAVMn6DY0"
    ],
    "thumbFocusX": 50,
    "thumbFocusY": 20,
    "media": "",
    "source": "https://www.history.com/articles/v-j-day",
    "sources": [
      "https://www.history.com/articles/v-j-day"
    ],
    "annotation": "On September 2, 1945, aboard the USS Missouri in Tokyo Bay, Japan officially surrendered. After six years of war, peace had finally returned to much of the world.",
    "significance": ""
  }
];

let events = loadEvents();
let settings = loadSettings();
let activeIndex = 0;
let activeImageIndex = 0;
let filter = "all";
let editingEventId = null;

const timelineList = document.querySelector("#timelineList");
const template = document.querySelector("#timelineItemTemplate");
const hero = document.querySelector(".hero");
const heroEyebrow = document.querySelector("#heroEyebrow");
const pageTitle = document.querySelector("#pageTitle");
const heroSummary = document.querySelector("#heroSummary");
const heroChecklistNote = document.querySelector("#heroChecklistNote");
const currentStop = document.querySelector("#currentStop");
const eventCount = document.querySelector("#eventCount");
const annotationCount = document.querySelector("#annotationCount");
const sourceDomainCount = document.querySelector("#sourceDomainCount");
const categoryFilter = document.querySelector("#categoryFilter");
const eventDialog = document.querySelector("#eventDialog");
const editorDialog = document.querySelector("#editorDialog");
const ambientAudio = document.querySelector("#ambientAudio");
const audioPlayPause = document.querySelector("#audioPlayPause");
const audioRestart = document.querySelector("#audioRestart");
const audioLoop = document.querySelector("#audioLoop");

function loadEvents() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [...seedEvents].sort(byDate);
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...seedEvents].sort(byDate);
  } catch {
    return [...seedEvents].sort(byDate);
  }
}

function loadSettings() {
  const saved = localStorage.getItem(SETTINGS_KEY);
  if (!saved) return { ...defaultSettings };
  try {
    return { ...defaultSettings, ...JSON.parse(saved) };
  } catch {
    return { ...defaultSettings };
  }
}

function saveEvents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

async function loadPublishedProject() {
  // Hardcoded presentation copy: use bundled data unless this browser has local edits.
}

function renderSettings() {
  const background = settings.heroBackground || DEFAULT_HERO_BACKGROUND;
  heroEyebrow.textContent = settings.heroEyebrow;
  pageTitle.textContent = settings.heroTitle;
  heroSummary.textContent = settings.heroSummary;
  heroChecklistNote.textContent = settings.heroChecklistNote;
  hero.style.backgroundImage = `linear-gradient(90deg, rgba(22, 18, 15, 0.96), rgba(22, 18, 15, 0.73), rgba(22, 18, 15, 0.5)), url("${background}")`;
  document.title = `${settings.heroTitle} | Annotated Timeline`;
  fillHeroForm();
}

function fillHeroForm() {
  document.querySelector("#heroEyebrowInput").value = settings.heroEyebrow;
  document.querySelector("#heroTitleInput").value = settings.heroTitle;
  document.querySelector("#heroSummaryInput").value = settings.heroSummary;
  document.querySelector("#heroChecklistInput").value = settings.heroChecklistNote;
  document.querySelector("#heroBackgroundInput").value = settings.heroBackground || "";
}

function byDate(a, b) {
  return a.date.localeCompare(b.date);
}

function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function filteredEvents() {
  return events.filter((event) => filter === "all" || event.category === filter);
}

function renderCategoryFilter() {
  const usedCategories = [...new Set(events.map((event) => event.category).filter(Boolean))].sort();
  if (filter !== "all" && !usedCategories.includes(filter)) filter = "all";
  categoryFilter.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All theaters";
  categoryFilter.append(allOption);
  usedCategories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
  categoryFilter.value = filter;
}

function fallbackPoster(event) {
  const label = encodeURIComponent(`${formatDate(event.date)}\n${event.title}`);
  return `linear-gradient(135deg, rgba(32,24,17,.84), rgba(82,96,61,.72)), url("https://dummyimage.com/900x1200/5c3f2a/faf4e5&text=${label}")`;
}

function renderTimeline() {
  renderCategoryFilter();
  const list = filteredEvents();
  timelineList.replaceChildren();
  list.forEach((event, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.id = event.id;
    const [thumbnail] = getEventImages(event);
    const thumb = node.querySelector(".event-thumb");
    if (thumbnail) {
      thumb.classList.remove("hidden");
      thumb.style.backgroundImage = `url("${thumbnail}")`;
      thumb.style.backgroundPosition = getThumbPosition(event);
      thumb.addEventListener("click", () => openEvent(index));
    }
    node.querySelector("time").dateTime = event.date;
    node.querySelector("time").textContent = formatDate(event.date);
    node.querySelector(".category-pill").textContent = event.category;
    node.querySelector("h3").textContent = event.title;
    node.querySelector("p").textContent = event.annotation;
    node.querySelector(".date-pin").addEventListener("click", () => openEvent(index));
    node.querySelector(".read-more").addEventListener("click", () => openEvent(index));
    timelineList.append(node);
  });

  if (activeIndex >= list.length) activeIndex = Math.max(0, list.length - 1);
  updateCounts();
  setActive(activeIndex, false);
}

function updateCounts() {
  const annotated = events.filter((event) => event.annotation).length;
  const domains = new Set(events.flatMap(getEventSources).map(getPrimaryDomain).filter(Boolean));
  eventCount.textContent = `${events.length} historical dates`;
  annotationCount.textContent = `${annotated} annotated entries`;
  sourceDomainCount.textContent = `${domains.size} unique source ${domains.size === 1 ? "domain" : "domains"}`;
}

function setActive(index, scroll = true) {
  const list = filteredEvents();
  if (!list.length) return;
  activeIndex = Math.max(0, Math.min(index, list.length - 1));
  document.querySelectorAll(".timeline-item").forEach((item, itemIndex) => {
    item.classList.toggle("active-stop", itemIndex === activeIndex);
  });
  currentStop.textContent = `${formatDate(list[activeIndex].date)} - ${list[activeIndex].title}`;
  if (scroll) {
    document.querySelectorAll(".timeline-item")[activeIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function openEvent(index = activeIndex) {
  const list = filteredEvents();
  if (!list.length) return;
  setActive(index, false);
  const event = list[activeIndex];
  document.querySelector("#dialogDate").textContent = `${formatDate(event.date)} / ${event.category}`;
  document.querySelector("#dialogTitle").textContent = event.title;
  document.querySelector("#dialogAnnotation").textContent = event.annotation;
  const significance = event.significance?.trim() || "";
  document.querySelector("#significanceBlock").classList.toggle("hidden", !significance);
  document.querySelector("#dialogSignificance").textContent = significance;
  renderDialogSources(event);
  activeImageIndex = 0;
  renderDialogImages(event);

  renderMediaEmbed(event.media);
  if (!eventDialog.open) eventDialog.showModal();
}

function simplifyUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Open source";
  }
}

function getPrimaryDomain(url) {
  try {
    const parts = new URL(url).hostname.replace(/^www\./, "").split(".");
    if (parts.length <= 2) return parts.join(".");
    const secondLevelTlds = new Set(["co", "com", "edu", "gov", "org", "net", "ac"]);
    const keepThree = parts.at(-1).length === 2 && secondLevelTlds.has(parts.at(-2));
    return parts.slice(keepThree ? -3 : -2).join(".");
  } catch {
    return "";
  }
}

function getEventSources(event) {
  if (Array.isArray(event.sources) && event.sources.filter(Boolean).length) return event.sources.filter(Boolean);
  return event.source ? [event.source] : [];
}

function getEventImages(event) {
  if (Array.isArray(event.images) && event.images.filter(Boolean).length) return event.images.filter(Boolean);
  return event.image ? [event.image] : [];
}

function getThumbPosition(event) {
  const x = Number.isFinite(Number(event.thumbFocusX)) ? Number(event.thumbFocusX) : 50;
  const y = Number.isFinite(Number(event.thumbFocusY)) ? Number(event.thumbFocusY) : 50;
  return `${x}% ${y}%`;
}

function renderDialogImages(event) {
  const media = document.querySelector("#dialogMedia");
  media.replaceChildren();
  const images = getEventImages(event);
  if (!images.length) {
    media.style.backgroundImage = fallbackPoster(event);
    return;
  }

  activeImageIndex = Math.max(0, Math.min(activeImageIndex, images.length - 1));
  media.style.backgroundImage = `linear-gradient(rgba(20,16,12,.16), rgba(20,16,12,.44)), url("${images[activeImageIndex]}")`;
  if (images.length < 2) return;

  const controls = document.createElement("div");
  controls.className = "slideshow-controls";
  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "slide-arrow slide-arrow-prev";
  previous.textContent = "‹";
  previous.setAttribute("aria-label", "Previous image");
  const status = document.createElement("span");
  status.className = "slide-status";
  status.textContent = `${activeImageIndex + 1} / ${images.length}`;
  const next = document.createElement("button");
  next.type = "button";
  next.className = "slide-arrow slide-arrow-next";
  next.textContent = "›";
  next.setAttribute("aria-label", "Next image");
  previous.addEventListener("click", () => {
    activeImageIndex = activeImageIndex === 0 ? images.length - 1 : activeImageIndex - 1;
    renderDialogImages(event);
  });
  next.addEventListener("click", () => {
    activeImageIndex = activeImageIndex === images.length - 1 ? 0 : activeImageIndex + 1;
    renderDialogImages(event);
  });
  controls.append(status);
  media.append(previous, next, controls);
}

function renderDialogSources(event) {
  const sourceList = document.querySelector("#dialogSources");
  sourceList.replaceChildren();
  const sources = getEventSources(event);
  if (!sources.length) {
    const empty = document.createElement("li");
    empty.textContent = "No source added";
    sourceList.append(empty);
    return;
  }
  sources.forEach((url) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = simplifyUrl(url);
    item.append(link);
    sourceList.append(item);
  });
}

function renderMediaEmbed(url) {
  const host = document.querySelector("#dialogMediaEmbed");
  host.replaceChildren();
  if (!url) return;

  if (url.includes("youtube.com/embed") || url.includes("player.vimeo.com")) {
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = "Timeline media";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    host.append(iframe);
    return;
  }

  const isAudio = /\.(mp3|ogg|wav)(\?|$)/i.test(url);
  const element = document.createElement(isAudio ? "audio" : "video");
  element.src = url;
  element.controls = true;
  if (!isAudio) element.playsInline = true;
  host.append(element);
}

function step(delta, open = false) {
  const next = activeIndex + delta;
  const max = filteredEvents().length - 1;
  setActive(next > max ? 0 : next < 0 ? max : next);
  if (open) openEvent(activeIndex);
}

function renderEditList() {
  const editList = document.querySelector("#editList");
  editList.replaceChildren();
  events.forEach((event, index) => {
    const row = document.createElement("div");
    row.className = "edit-row";
    row.draggable = true;
    row.dataset.id = event.id;
    row.classList.toggle("editing", event.id === editingEventId);
    const handle = document.createElement("span");
    handle.className = "drag-handle";
    handle.textContent = "Move";
    const date = document.createElement("time");
    date.dateTime = event.date;
    date.textContent = formatDate(event.date);
    const title = document.createElement("strong");
    title.textContent = event.title;
    const actions = document.createElement("div");
    actions.className = "edit-row-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "edit-button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => startEditing(event.id));
    const up = document.createElement("button");
    up.type = "button";
    up.className = "move-button";
    up.textContent = "Up";
    up.disabled = index === 0;
    up.addEventListener("click", () => moveEvent(event.id, -1));
    const down = document.createElement("button");
    down.type = "button";
    down.className = "move-button";
    down.textContent = "Down";
    down.disabled = index === events.length - 1;
    down.addEventListener("click", () => moveEvent(event.id, 1));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      if (!confirm(`Delete "${event.title}"?`)) return;
      events = events.filter((item) => item.id !== event.id);
      if (editingEventId === event.id) clearEditorForm();
      saveEvents();
      renderTimeline();
      renderEditList();
    });
    row.addEventListener("dragstart", (dragEvent) => {
      dragEvent.dataTransfer.setData("text/plain", event.id);
      row.classList.add("dragging");
    });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
    row.addEventListener("dragover", (dragEvent) => dragEvent.preventDefault());
    row.addEventListener("drop", (dropEvent) => {
      dropEvent.preventDefault();
      const draggedId = dropEvent.dataTransfer.getData("text/plain");
      moveEventBefore(draggedId, event.id);
    });
    row.append(handle, date, title);
    actions.append(edit, up, down, remove);
    row.append(actions);
    editList.append(row);
  });
}

function moveEvent(id, delta) {
  const index = events.findIndex((event) => event.id === id);
  const nextIndex = index + delta;
  if (index < 0 || nextIndex < 0 || nextIndex >= events.length) return;
  const reordered = [...events];
  const [event] = reordered.splice(index, 1);
  reordered.splice(nextIndex, 0, event);
  events = reordered;
  saveEvents();
  renderTimeline();
  renderEditList();
}

function moveEventBefore(draggedId, targetId) {
  if (!draggedId || draggedId === targetId) return;
  const dragged = events.find((event) => event.id === draggedId);
  if (!dragged) return;
  const withoutDragged = events.filter((event) => event.id !== draggedId);
  const targetIndex = withoutDragged.findIndex((event) => event.id === targetId);
  withoutDragged.splice(targetIndex, 0, dragged);
  events = withoutDragged;
  saveEvents();
  renderTimeline();
  renderEditList();
}

function eventFromForm(id) {
  const images = [...document.querySelectorAll(".image-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  const sources = [...document.querySelectorAll(".source-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  return {
    id,
    date: document.querySelector("#eventDate").value,
    title: document.querySelector("#eventTitle").value.trim(),
    category: document.querySelector("#eventCategory").value,
    image: images[0] || "",
    images,
    thumbFocusX: Number(document.querySelector("#thumbFocusX").value),
    thumbFocusY: Number(document.querySelector("#thumbFocusY").value),
    media: document.querySelector("#eventMedia").value.trim(),
    source: sources[0] || "",
    sources,
    annotation: document.querySelector("#eventAnnotation").value.trim(),
    significance: document.querySelector("#eventSignificance").value.trim()
  };
}

function updateThumbPreview() {
  const preview = document.querySelector("#thumbPreview");
  const [image] = [...document.querySelectorAll(".image-input")]
    .map((input) => input.value.trim())
    .filter(Boolean);
  if (!image) {
    preview.classList.add("empty");
    preview.style.backgroundImage = "";
    preview.textContent = "Add an image to preview the timeline crop.";
    return;
  }
  preview.classList.remove("empty");
  preview.textContent = "";
  preview.style.backgroundImage = `url("${image}")`;
  preview.style.backgroundPosition = `${document.querySelector("#thumbFocusX").value}% ${document.querySelector("#thumbFocusY").value}%`;
}

function createImageField(value = "", removable = true) {
  const row = document.createElement("div");
  row.className = "image-field-row";
  const input = document.createElement("input");
  input.className = "image-input";
  input.type = "url";
  input.placeholder = "https://...";
  input.value = value;
  input.addEventListener("input", updateThumbPreview);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "image-remove";
  remove.textContent = "Remove";
  remove.disabled = !removable;
  remove.addEventListener("click", () => {
    row.remove();
    updateThumbPreview();
  });
  row.append(input, remove);
  return row;
}

function renderImageInputs(images = [""]) {
  const imageFields = document.querySelector("#imageFields");
  imageFields.replaceChildren();
  const normalized = images.length ? images : [""];
  normalized.forEach((image, index) => {
    imageFields.append(createImageField(image, index > 0));
  });
}

function createSourceField(value = "", removable = true) {
  const row = document.createElement("div");
  row.className = "source-field-row";
  const input = document.createElement("input");
  input.className = "source-input";
  input.type = "url";
  input.placeholder = "https://...";
  input.value = value;
  if (!removable) input.required = true;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "source-remove";
  remove.textContent = "Remove";
  remove.disabled = !removable;
  remove.addEventListener("click", () => row.remove());
  row.append(input, remove);
  return row;
}

function renderSourceInputs(sources = [""]) {
  const sourceFields = document.querySelector("#sourceFields");
  sourceFields.replaceChildren();
  const normalized = sources.length ? sources : [""];
  normalized.forEach((source, index) => {
    sourceFields.append(createSourceField(source, index > 0));
  });
}

function fillEditorForm(event) {
  document.querySelector("#eventDate").value = event.date;
  document.querySelector("#eventTitle").value = event.title;
  document.querySelector("#eventCategory").value = event.category;
  renderImageInputs(getEventImages(event));
  document.querySelector("#thumbFocusX").value = Number.isFinite(Number(event.thumbFocusX)) ? event.thumbFocusX : 50;
  document.querySelector("#thumbFocusY").value = Number.isFinite(Number(event.thumbFocusY)) ? event.thumbFocusY : 50;
  updateThumbPreview();
  document.querySelector("#eventMedia").value = event.media || "";
  renderSourceInputs(getEventSources(event));
  document.querySelector("#eventAnnotation").value = event.annotation;
  document.querySelector("#eventSignificance").value = event.significance;
}

function setEditorMode(mode) {
  const isEditing = mode === "edit";
  document.querySelector("#editorModeTitle").textContent = isEditing ? "Edit event" : "Add an event";
  document.querySelector("#saveEventButton").textContent = isEditing ? "Update Event" : "Save Event";
  document.querySelector("#eventWorkspace").classList.remove("hidden");
}

function startEditing(id) {
  const event = events.find((item) => item.id === id);
  if (!event) return;
  editingEventId = id;
  fillEditorForm(event);
  setEditorMode("edit");
  renderEditList();
  document.querySelector("#eventWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

function clearEditorForm() {
  editingEventId = null;
  document.querySelector("#eventForm").reset();
  renderImageInputs();
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
  renderSourceInputs();
  setEditorMode("add");
  document.querySelector("#eventWorkspace").classList.add("hidden");
}

function startNewEvent() {
  editingEventId = null;
  document.querySelector("#eventForm").reset();
  renderImageInputs();
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
  renderSourceInputs();
  setEditorMode("add");
  renderEditList();
  document.querySelector("#eventWorkspace").scrollIntoView({ behavior: "smooth", block: "start" });
}

function unlockEditor() {
  document.querySelector("#loginView").classList.add("hidden");
  document.querySelector("#editorView").classList.remove("hidden");
  renderEditList();
}

function downloadJson() {
  const project = {
    settings,
    events
  };
  const blob = new Blob([JSON.stringify(project, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "project-data.json";
  link.click();
  URL.revokeObjectURL(url);
}

function buildDocText() {
  const lines = [
    settings.heroTitle,
    settings.heroEyebrow,
    "",
    settings.heroSummary,
    "",
    "Annotated Timeline",
    ""
  ];

  events.forEach((event, index) => {
    lines.push(`${index + 1}. ${formatDate(event.date)} - ${event.title}`);
    lines.push(`Category: ${event.category}`);
    lines.push(`Description: ${event.annotation || ""}`);
    if (event.significance?.trim()) {
      lines.push(`Significance: ${event.significance.trim()}`);
    }

    const sources = getEventSources(event);
    if (sources.length) {
      lines.push("Sources:");
      sources.forEach((source) => lines.push(`- ${source}`));
    }

    lines.push("");
  });

  return lines.join("\n");
}

function downloadTextFile(filename, text) {
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

document.querySelector("#prevEvent").addEventListener("click", () => step(-1));
document.querySelector("#nextEvent").addEventListener("click", () => step(1));
document.querySelector("#dialogPrev").addEventListener("click", () => step(-1, true));
document.querySelector("#dialogNext").addEventListener("click", () => step(1, true));
document.querySelector("#closeDialog").addEventListener("click", () => eventDialog.close());
document.querySelector("#startTour").addEventListener("click", () => openEvent(0));

categoryFilter.addEventListener("change", (event) => {
  filter = event.target.value;
  activeIndex = 0;
  renderTimeline();
});

function updateAudioButtons() {
  const isPlaying = !ambientAudio.paused;
  audioPlayPause.querySelector("span").textContent = isPlaying ? "⏸" : "▶";
  audioPlayPause.title = isPlaying ? "Pause music" : "Play music";
  audioPlayPause.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  audioPlayPause.classList.toggle("active", isPlaying);
  audioLoop.classList.toggle("active", ambientAudio.loop);
  audioLoop.title = ambientAudio.loop ? "Loop music on" : "Loop music off";
  audioLoop.setAttribute("aria-label", ambientAudio.loop ? "Loop music on" : "Loop music off");
  audioLoop.setAttribute("aria-pressed", String(ambientAudio.loop));
}

async function playAmbientAudio() {
  ambientAudio.volume = 0.18;
  try {
    await ambientAudio.play();
  } catch {
    alert("Add your MP3 at audio/boogie-woogie.mp3, then refresh the page.");
  }
  updateAudioButtons();
}

async function tryAutoplayAmbientAudio() {
  ambientAudio.volume = 0.18;
  try {
    await ambientAudio.play();
  } catch {
    // Most browsers block sound until the first click; the play button remains available.
  }
  updateAudioButtons();
}

audioPlayPause.addEventListener("click", async () => {
  if (ambientAudio.paused) {
    await playAmbientAudio();
  } else {
    ambientAudio.pause();
    updateAudioButtons();
  }
});

audioRestart.addEventListener("click", async () => {
  ambientAudio.currentTime = 0;
  await playAmbientAudio();
});

audioLoop.addEventListener("click", () => {
  ambientAudio.loop = !ambientAudio.loop;
  updateAudioButtons();
});

ambientAudio.addEventListener("play", updateAudioButtons);
ambientAudio.addEventListener("pause", updateAudioButtons);
ambientAudio.addEventListener("ended", updateAudioButtons);

document.querySelector("#openEditor").addEventListener("click", () => {
  if (sessionStorage.getItem(LOGIN_KEY) === "true") unlockEditor();
  editorDialog.showModal();
});

document.querySelector("#closeEditor").addEventListener("click", () => editorDialog.close());

document.querySelector("#loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value;
  if (username === "Sophia" && password === "8388") {
    sessionStorage.setItem(LOGIN_KEY, "true");
    unlockEditor();
  } else {
    alert("The username or password was not correct.");
  }
});

document.querySelector("#heroForm").addEventListener("submit", (event) => {
  event.preventDefault();
  settings = {
    heroEyebrow: document.querySelector("#heroEyebrowInput").value.trim(),
    heroTitle: document.querySelector("#heroTitleInput").value.trim(),
    heroSummary: document.querySelector("#heroSummaryInput").value.trim(),
    heroChecklistNote: document.querySelector("#heroChecklistInput").value.trim(),
    heroBackground: document.querySelector("#heroBackgroundInput").value.trim()
  };
  saveSettings();
  renderSettings();
});

document.querySelector("#resetHero").addEventListener("click", () => {
  if (!confirm("Reset the top section text?")) return;
  settings = { ...defaultSettings };
  saveSettings();
  renderSettings();
});

document.querySelector("#addSource").addEventListener("click", () => {
  document.querySelector("#sourceFields").append(createSourceField());
});

document.querySelector("#addImage").addEventListener("click", () => {
  document.querySelector("#imageFields").append(createImageField());
  updateThumbPreview();
});

document.querySelector("#thumbFocusX").addEventListener("input", updateThumbPreview);
document.querySelector("#thumbFocusY").addEventListener("input", updateThumbPreview);
document.querySelector("#resetThumbCrop").addEventListener("click", () => {
  document.querySelector("#thumbFocusX").value = 50;
  document.querySelector("#thumbFocusY").value = 50;
  updateThumbPreview();
});

document.querySelector("#newEventButton").addEventListener("click", startNewEvent);

document.querySelector("#sortByDate").addEventListener("click", () => {
  if (!confirm("Sort the timeline chronologically by date?")) return;
  events = [...events].sort(byDate);
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.querySelector("#eventForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (editingEventId) {
    const updatedEvent = eventFromForm(editingEventId);
    events = events.map((item) => (item.id === editingEventId ? updatedEvent : item));
  } else {
    const id = globalThis.crypto?.randomUUID ? crypto.randomUUID() : `event-${Date.now()}`;
    events = [...events, eventFromForm(id)];
  }
  saveEvents();
  clearEditorForm();
  renderTimeline();
  renderEditList();
});

document.querySelector("#cancelEdit").addEventListener("click", () => {
  clearEditorForm();
  renderEditList();
});

document.querySelector("#copyDocText").addEventListener("click", async () => {
  const text = buildDocText();
  try {
    await navigator.clipboard.writeText(text);
    alert("Timeline text copied. You can paste it into Google Docs.");
  } catch {
    downloadTextFile("wwii-timeline-google-doc.txt", text);
    alert("Clipboard was blocked, so I downloaded a text file instead.");
  }
});

document.querySelector("#downloadDocText").addEventListener("click", () => {
  downloadTextFile("wwii-timeline-google-doc.txt", buildDocText());
});

document.querySelector("#exportJson").addEventListener("click", downloadJson);

document.querySelector("#importJson").addEventListener("change", async (event) => {
  const [file] = event.target.files;
  if (!file) return;
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (Array.isArray(parsed)) {
    events = parsed;
  } else if (Array.isArray(parsed.events)) {
    events = parsed.events;
    settings = { ...defaultSettings, ...(parsed.settings || {}) };
    saveSettings();
    renderSettings();
  } else {
    throw new Error("Timeline JSON must be an array or project export.");
  }
  clearEditorForm();
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.querySelector("#resetData").addEventListener("click", () => {
  if (!confirm("Reset the timeline and top section to the original project?")) return;
  events = [...seedEvents].sort(byDate);
  settings = { ...defaultSettings };
  saveSettings();
  renderSettings();
  clearEditorForm();
  saveEvents();
  renderTimeline();
  renderEditList();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") step(1, eventDialog.open);
  if (event.key === "ArrowLeft") step(-1, eventDialog.open);
});

async function initializeApp() {
  await loadPublishedProject();
  renderSettings();
  renderImageInputs();
  updateThumbPreview();
  renderSourceInputs();
  renderTimeline();
  updateAudioButtons();
  await tryAutoplayAmbientAudio();
}

initializeApp();
