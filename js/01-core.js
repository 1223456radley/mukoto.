document.querySelectorAll('link[data-late]').forEach(l=>{l.media='all'});
// DEMO DATA: the six s1-s6 stores and all products are fictional. Pins sit at real Harare suburb centres, not real shop addresses.
// The z-list below is a curated set of real Zimbabwe retailers, big and small. Pins are approximate: they sit at the suburb or city centre, not the exact shop front.
// Photos come from Unsplash (keyword stock photos). Replace with licensed images or store uploads before launch.
/* Lucide icons 0.460.0 (ISC licence). */
const I={"home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />", "bag": "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\" /> <path d=\"M3 6h18\" /> <path d=\"M16 10a4 4 0 0 1-8 0\" />", "ticket": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /> <path d=\"M13 5v2\" /> <path d=\"M13 17v2\" /> <path d=\"M13 11v2\" />", "box": "<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /> <path d=\"M12 22V12\" /> <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\" /> <path d=\"m7.5 4.27 9 5.15\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "back": "<path d=\"m15 18-6-6 6-6\" />", "right": "<path d=\"m9 18 6-6-6-6\" />", "down": "<path d=\"m6 9 6 6 6-6\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />", "nav": "<polygon points=\"3 11 22 2 13 21 11 13 3 11\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "minus": "<path d=\"M5 12h14\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "store": "<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\" /> <path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\" /> <path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\" /> <path d=\"M2 7h20\" /> <path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\" />", "leaf": "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\" /> <path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\" />", "fork": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\" /> <path d=\"m8.5 8.5 7 7\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "grid": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />", "arr": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "truck": "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M15 18H9\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" />", "dl": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <polyline points=\"7 10 12 15 17 10\" /> <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />", "doc": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "edit": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "filter": "<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\" /> <line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\" /> <line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\" /> <line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\" /> <line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\" /> <line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\" /> <line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\" /> <line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\" /> <line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\" />", "card": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" />", "bookmark": "<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\" />", "thumb": "<path d=\"M7 10v12\" /> <path d=\"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z\" />", "play": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polygon points=\"10 8 16 12 10 16 10 8\" />", "chat": "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\" />", "share": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />", "vol": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />", "mute": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\" /> <line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\" />"};
I.walk='<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" /> <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" /> <path d="M16 17h4" /> <path d="M4 13h4" />';I.bike='<circle cx="18.5" cy="17.5" r="3.5" /> <circle cx="5.5" cy="17.5" r="3.5" /> <circle cx="15" cy="5" r="1" /> <path d="M12 17.5V14l-3-3 4-3 2 3h2" />';
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const CATS=[['All','grid'],['Groceries','leaf'],['Restaurants','fork'],['Pharmacy','pill'],['Electronics','zap'],['Fashion','bag'],['Wholesale','box'],['Home','home'],['Agriculture','sprout'],['Nightlife','play'],['Events','ticket'],['Businesses','store']];const CI=Object.fromEntries(CATS);
const COL={All:'#222222',Groceries:'#1a1a1a',Restaurants:'#2e2e2e',Pharmacy:'#3d3d3d',Electronics:'#4d4d4d',Fashion:'#4a4a4a',Wholesale:'#5e5e5e',Home:'#6e6e6e',Agriculture:'#3a3a3b'};I.sprout='<path d="M7 20h10M12 20V10"/><path d="M12 12C12 8 9 5.500 4 5.500 4 10 7 12 12 12Z"/><path d="M12 10c0-4 3-6.500 8-6.500 0 4.500-3 6.500-8 6.500Z"/>';
const KW={Groceries:'supermarket,vegetables',Restaurants:'restaurant,food',Pharmacy:'pharmacy,medicine',Electronics:'electronics,gadgets',Fashion:'clothing,fashion',Wholesale:'warehouse,wholesale',Home:'furniture,homeware'};
const ST=[
{id:'s1',n:'Avondale Fresh Market',c:'Groceries',a:'Avondale',ll:[-17.8040,31.0360],h:'7am–8pm',r:4.6,v:1},
{id:'s2',n:'Borrowdale Kitchen',c:'Restaurants',a:'Borrowdale',ll:[-17.7650,31.0900],h:'10am–9pm',r:4.4,v:1},
{id:'s3',n:'CBD Pharmacy Plus',c:'Pharmacy',a:'CBD',ll:[-17.8292,31.0522],h:'8am–6pm',r:4.7,v:1},
{id:'s4',n:'Eastlea Tech Hub',c:'Electronics',a:'Eastlea',ll:[-17.8200,31.0750],h:'9am–5pm',r:4.1,v:0},
{id:'s5',n:'Mt Pleasant Home Store',c:'Home',a:'Mt Pleasant',ll:[-17.7800,31.0450],h:'8am–5pm',r:4.3,v:1},
{id:'s6',n:'Mbare Fruit & Veg',c:'Groceries',a:'Mbare',ll:[-17.8570,31.0380],h:'6am–6pm',r:4.2,v:1}];
/* Curated Zimbabwe retailers, big and small. Columns: name, category, area, lat, lng, hours, rating. Pins are suburb/city-centre level. */
[['OK Zimbabwe','Groceries','First Street, Harare CBD',-17.8305,31.0510,'8am–7pm',4.3],
['TM Pick n Pay','Groceries','Kamfinsa, Greendale',-17.8120,31.1060,'8am–8pm',4.4],
['TM Pick n Pay','Groceries','Sam Levy\u2019s Village, Borrowdale',-17.7554,31.0900,'8am–8pm',4.5],
['Spar','Groceries','Avondale Shops',-17.8040,31.0360,'7am–9pm',4.3],
['Spar','Groceries','Belvedere',-17.8380,31.0000,'7am–9pm',4.2],
['Food Lover\u2019s Market','Groceries','Sam Levy\u2019s Village',-17.7550,31.0880,'8am–8pm',4.6],
['Bon March\u00e9','Groceries','Borrowdale',-17.7580,31.0930,'8am–7pm',4.5],
['OK Mart','Groceries','Eastgate Mall',-17.8313,31.0521,'8am–8pm',4.2],
['Choppies','Groceries','Kuwadzana',-17.8260,30.9420,'7am–8pm',4.0],
['Choppies','Groceries','Glen View',-17.9060,30.9750,'7am–8pm',4.0],
['Pick n Pay','Groceries','Borrowdale Racecourse',-17.7560,31.0885,'8am–8pm',4.3],
['Mbare Musika Market','Groceries','Mbare',-17.8600,31.0380,'5am–6pm',4.1],
['Avondale Mini Market','Groceries','Avondale',-17.8060,31.0345,'7am–8pm',4.4],
['Avenues Tuckshop','Groceries','Avenues',-17.8250,31.0450,'7am–9pm',4.3],
['Gain Cash & Carry','Wholesale','Southerton',-17.8620,31.0030,'8am–5pm',4.1],
['N. Richards Wholesale','Wholesale','Bulawayo Road',-17.8420,31.0250,'8am–5pm',4.2],
['Metro Peech Wholesale','Wholesale','Graniteside',-17.8430,31.0700,'8am–5pm',4.1],
['Chicken Inn','Restaurants','First Street, Harare CBD',-17.8290,31.0500,'9am–10pm',4.2],
['Bakers Inn','Restaurants','Kwame Nkrumah Ave',-17.8300,31.0480,'7am–9pm',4.4],
['Pizza Inn','Restaurants','Sam Levy\u2019s Village',-17.7556,31.0895,'10am–9pm',4.1],
['Creamy Inn','Restaurants','Speke Avenue',-17.8305,31.0490,'9am–9pm',4.2],
['Nando\u2019s','Restaurants','Avondale',-17.8045,31.0355,'10am–10pm',4.5],
['KFC','Restaurants','Borrowdale',-17.7620,31.0870,'10am–10pm',4.3],
['Dial-a-Pizza','Restaurants','Harare CBD',-17.8320,31.0450,'10am–10pm',4.1],
['Clicks','Pharmacy','Sam Levy\u2019s Village',-17.7552,31.0905,'8am–7pm',4.4],
['Green Light Pharmacy','Pharmacy','Avondale',-17.8035,31.0370,'8am–6pm',4.5],
['Blue Ridge Pharmacy','Pharmacy','Belgravia',-17.8250,31.0300,'8am–6pm',4.4],
['Mancala Pharmacy','Pharmacy','Avenues',-17.8230,31.0480,'8am–6pm',4.3],
['TV Sales & Home','Electronics','Harare CBD',-17.8340,31.0460,'8am–5pm',4.2],
['Electrosales','Electronics','Kelvin Corner',-17.8330,31.0420,'8am–5pm',4.1],
['Power Sales','Electronics','Chikwanha, Ruwa',-17.8120,31.0990,'8am–5pm',4.0],
['Halsteds','Electronics','Coventry Road, Workington',-17.8520,31.0080,'8am–5pm',4.1],
['Nash Paint Centre','Home','Southerton',-17.8650,31.0000,'8am–5pm',4.2],
['Pelhams','Home','Graniteside',-17.8460,31.0760,'8am–5pm',4.3],
['Edgars','Fashion','First Street, Harare CBD',-17.8310,31.0480,'8am–6pm',4.1],
['Truworths','Fashion','Sam Levy\u2019s Village',-17.7548,31.0908,'8am–7pm',4.4],
['Mr Price','Fashion','Eastgate Mall',-17.8313,31.0525,'8am–7pm',4.3],
['Jet','Fashion','OK First Street',-17.8308,31.0508,'8am–6pm',4.0],
['OK Zimbabwe','Groceries','Jason Moyo St, Bulawayo',-20.1520,28.5780,'8am–7pm',4.3],
['TM Pick n Pay','Groceries','Bulawayo CBD',-20.1550,28.5800,'8am–8pm',4.4],
['Haddon & Sly','Home','Bulawayo CBD',-20.1520,28.5750,'8am–5pm',4.2],
['Chicken Inn','Restaurants','Bulawayo CBD',-20.1530,28.5820,'9am–10pm',4.2],
['Sakubva Market','Groceries','Sakubva, Mutare',-18.9750,32.6620,'5am–6pm',4.0],
['OK Zimbabwe','Groceries','Mutare CBD',-18.9700,32.6700,'8am–7pm',4.2],
['TM Pick n Pay','Groceries','Mutare CBD',-18.9720,32.6680,'8am–8pm',4.3],
['OK Zimbabwe','Groceries','Gweru CBD',-19.4500,29.8170,'8am–7pm',4.2],
['Bakers Inn','Restaurants','Gweru CBD',-19.4520,29.8150,'7am–9pm',4.3],
['TM Pick n Pay','Groceries','Masvingo CBD',-20.0700,30.8300,'8am–8pm',4.2],
['OK Zimbabwe','Groceries','Kwekwe CBD',-18.9300,29.8100,'8am–7pm',4.1],
['TM Pick n Pay','Groceries','Chinhoyi CBD',-17.3600,30.2000,'8am–8pm',4.2],
['OK Zimbabwe','Groceries','Victoria Falls',-17.9300,25.8300,'8am–7pm',4.3]
].forEach((a,i)=>ST.push({id:'z'+i,n:a[0],c:a[1],a:a[2],ll:[a[3],a[4]],h:'',r:0,v:0}));
const P=[['p1','s1','Maize meal 10kg','maize,flour',9.5,8.5],['p2','s1','Cooking oil 2L','cooking,oil',5.2],['p3','s1','Tomatoes 1kg','tomatoes',1.8],['p4','s1','Eggs tray (30)','eggs',6,5.4],['p5','s2','Sadza & beef stew','stew,meal',4.5],['p6','s2','Chicken & chips','fried,chicken',5,4.2],['p7','s2','Orange juice 2L','orange,juice',3.5],['p8','s3','Paracetamol x24','tablets,pills',2.2],['p9','s3','Sanitiser 500ml','sanitizer',3],['p10','s3','Vitamin C 30s','vitamins',4.8],['p11','s4','Phone charger 20W','charger,usb',8],['p12','s4','Earphones','earphones',6.5,5.5],['p13','s4','Power bank','powerbank',18],['p14','s5','LED bulb 9W','lightbulb',1.5],['p15','s5','Bucket 20L','bucket',3.8],['p16','s5','Bath towel','towel',7.5,6.5],['p17','s6','Bananas 1kg','bananas',1.4],['p18','s6','Spinach bunch','spinach',.6]].map(a=>({id:a[0],sid:a[1],n:a[2],kw:a[3],p:a[4],o:a[5]||null}));
const STAT=['Pending','Accepted','Preparing','Ready','Assigned','Picked up','In transit','Delivered'];const STATC=['Pending','Accepted','Preparing','Ready for collection','Collected'];const ERRSTAT=['Waiting for runner offers','Runner accepted','Item collected','On the way','Completed','Stopped'];const SL=o=>o.ful==='collect'?STATC:STAT,old=x=>Date.now()-x.t>864e5,fin=o=>old(o)||o.s>=SL(o).length-1;
const ERR=['Grocery collection','Food pickup','Parcel collection','Document collection','Pharmacy collection','Other local errand'];
const PACKS=[['Standard','car'],['Fast','zap'],['Premium','star'],['Exclusive','thumb']];
/* A photo for the pickup marker, keyed off the errand type. */
const ERRPH={'Grocery collection':'photo-1542838132-92c53300491e','Parcel collection':'photo-1553413077-190dd305871c','Document collection':'photo-1568667256549-094345857637','Pharmacy collection':'photo-1587854692152-cbe660dbde88','Other local errand':'photo-1498049794561-7780e7231661'};
/* Where the item actually is right now, per errand type: the store that holds it. "From" defaults to this, "To" to the shopper. */
const ERRSHOP={'Grocery collection':'s1','Parcel collection':'s6','Document collection':'s4','Pharmacy collection':'s3','Other local errand':'s5'};
const FEE=.3,BASE=1,KM=.45;
/* Accounts. Every browser tab keeps its own signed-in account, and personal data (cart, favourites, photo, place) is stored under that account, so a business and a shopper on one phone never share a profile. Orders, errands and shops stay shared, because both sides need them. */
const ACC={get(){try{const v=sessionStorage.getItem('mukotoUser');if(v)return JSON.parse(v);const l=localStorage.getItem('mukotoUser');if(l){sessionStorage.setItem('mukotoUser',l);return JSON.parse(l)}}catch(e){}return null},
set(u){const v=JSON.stringify(u);try{sessionStorage.setItem('mukotoUser',v)}catch(e){}localStorage.setItem('mukotoUser',v)},
clear(){const id=ACC.uid();if(API.on)api('auth/logout',{}).catch(()=>{});try{sessionStorage.removeItem('mukotoUser')}catch(e){}try{const l=JSON.parse(localStorage.getItem('mukotoUser'));if(l&&ACC.uid(l)===id)localStorage.removeItem('mukotoUser')}catch(e){}},
uid(u=ACC.get()){return u?(u.type==='business'?'b:':'c:')+String(u.user||u.email||u.phone||'me').toLowerCase():'guest'},
biz(){const u=ACC.get();return !!u&&u.type==='business'}};
const MINE=['cart','favs','addr','liked','recent','opts','saved','follow','notes','fulBy','biz','pic','place','rlikes','rsaved','seenAt','keepx','bought','wk','wkLater','off','ships'];
let S={tab:'home',scope:'near',snap:'low',act:null,cat:'All',q:'',sid:null,cart:{},orders:[],errands:[],favs:[],me:[-17.8292,31.0522],located:false,show:null,mode:'st',low:false,bounded:false,ful:'delivery',fulBy:{},filt:{area:'',maxKm:0,maxFee:0,minRat:0,sort:'near'},filtOpen:false,nav:null,req:null,job:null,err:{type:ERR[0],desc:'',dest:null,name:'',pickup:null,pickName:'',km:0,min:0,offer:0,coords:null,auto:false,touched:false,routes:null,ri:0,state:'idle',sugg:null,tier:'Standard',tf:'to'}};
let OLD={};try{const d=JSON.parse(localStorage.getItem('mukoto4')||'{}');for(const k of MINE)if(k in d){OLD[k]=d[k];delete d[k]}Object.assign(S,d,{tab:'home',sid:null,show:null,nav:null,mode:'st'});
/* Data saved before accounts were separated waits here for the first shopper who signs in. */
const p=localStorage.getItem('mukotoPic'),pl=localStorage.getItem('mukotoPlace');if(p)OLD.pic=p;if(pl)OLD.place=JSON.parse(pl);
if(Object.keys(OLD).length&&!localStorage.getItem('mukotoMe:old'))localStorage.setItem('mukotoMe:old',JSON.stringify(OLD));localStorage.removeItem('mukotoPic');localStorage.removeItem('mukotoPlace')}catch(e){}
function loadMe(){const u=ACC.get(),k='mukotoMe:'+ACC.uid();let d=null;try{d=JSON.parse(localStorage.getItem(k));
if(!d&&u&&!ACC.biz()){d=JSON.parse(localStorage.getItem('mukotoMe:old'));if(d){delete d.biz;localStorage.setItem(k,JSON.stringify(d));localStorage.removeItem('mukotoMe:old')}}}catch(e){}
for(const f of MINE)delete S[f];
Object.assign(S,{cart:{},favs:[],fulBy:{},off:undefined,ships:undefined,biz:{role:'',name:'',car:'',mode:'walk',online:false,sid:'s1',tab:'jobs'}},d||{});
if(u&&!ACC.biz())[...S.orders,...S.errands].forEach(o=>{if(!o.by)o.by=ACC.uid()});
if(S.place&&S.place.me){S.me=S.place.me;S.located=true;S.radius=S.place.radius}else if(S.radius){S.radius=undefined;S.located=false}
S.req=S.job=S.nav=S.show=null}
loadMe();
const mineO=o=>o.by===ACC.uid(),myO=()=>S.orders.filter(mineO),myE=()=>S.errands.filter(mineO);
(S.xst||[]).forEach(x=>ST.push(x));
let save=()=>{try{localStorage.setItem('mukoto4',JSON.stringify({orders:S.orders,errands:S.errands,closed:S.closed,edits:S.edits,myreels:S.myreels,socs:S.socs,xst:S.xst,msgs:S.msgs,rcom:S.rcom,reports:S.reports}));if(ACC.get())localStorage.setItem('mukotoMe:'+ACC.uid(),JSON.stringify(Object.fromEntries(MINE.map(k=>[k,S[k]]))));return true}catch(e){return false}};
const $=s=>document.querySelector(s),M=n=>'$'+n.toFixed(2),Mp=n=>'$'+(Math.round(n*100)%100?n.toFixed(2):n.toFixed(0)),pr=p=>p.o||p.p,st=i=>ST.find(s=>s.id===i)||PLX[i],pd=i=>{const x=P.find(p=>p.id===i);if(x||!i||!i.includes('@'))return x;const[base,sid]=i.split('@'),t=P.concat(FX).find(p=>p.id===base);return t&&st(sid)?Object.assign({},t,{id:i,sid,base,o:null}):undefined};
/* Sample items for shops that have not uploaded a catalogue yet. */
const FX=[{id:'f1',n:'Mandarin collar shirt',kw:'shirt',p:12},{id:'f2',n:'Cotton T-shirt',kw:'tshirt',p:6}];
const TPL={All:['p1','p5','p8','p11','p14','f1'],Groceries:['p1','p2','p3','p4','p17','p18'],Restaurants:['p5','p6','p7'],Pharmacy:['p8','p9','p10'],Electronics:['p11','p12','p13'],Home:['p14','p15','p16'],Fashion:['f1','f2'],Wholesale:['p1','p2','p4'],Agriculture:['p1','p3','p18']};
try{JSON.parse(localStorage.getItem('mukotoBiz')||'[]').forEach(p=>P.push(p))}catch(e){}
let catalog=s=>P.filter(p=>p.sid===s.id);
const hv=(a,b)=>{const t=x=>x*Math.PI/180,h=Math.sin(t(b[0]-a[0])/2)**2+Math.cos(t(a[0]))*Math.cos(t(b[0]))*Math.sin(t(b[1]-a[1])/2)**2;return 2*6371*Math.asin(Math.sqrt(h))};
const km=s=>+(hv(S.me,s.ll)*1.3).toFixed(1),eta=s=>Math.round(20+km(s)*4+10),fee=s=>+(BASE+KM*km(s)).toFixed(2);
const cnt=()=>Object.values(S.cart).reduce((a,b)=>a+b,0);
let toast=m=>{const t=$('#toast');t.textContent=m;t.className='s';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2400)};
const groups=()=>{const g={};for(const i in S.cart){const p=pd(i);if(!p){delete S.cart[i];continue}(g[p.sid]=g[p.sid]||[]).push([p,S.cart[i]])}return g};
const FREE_AT=30,XP=1.5,tot=(sid,it,c)=>{const s=it.reduce((a,[p,q])=>a+pr(p)*q,0),d=c?0:(s>=FREE_AT?0:fee(st(sid)))+(S.speed==='x'?XP:0);return{s,d,f:FEE,t:s+d+FEE}};
/* Store list, curated around the shopper: only the city they are in, nearest first, then whatever the filter panel asks for. */
const CITYK=['Victoria Falls','Bulawayo','Mutare','Gweru','Masvingo','Kwekwe','Chinhoyi'];
/* Popular places beyond Mukoto's own shops: name, country, kind, position, Wikipedia page for a real photo. */
const HCATS=[['Nightlife','play'],['Events','ticket'],['Sights','star'],['Businesses','store'],['Startups','zap'],['Malls','bag'],['Cities','pin'],['Places','map']],PLX={};HCATS.forEach(([c,i])=>{CI[c]=i;COL[c]='#0A0A0F'});
I.globe='<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.300 15.300 0 0 1 4 10 15.300 15.300 0 0 1-4 10 15.300 15.300 0 0 1-4-10 15.300 15.300 0 0 1 4-10z"/>';
const HUB=`Harare|Zimbabwe|Cities|-17.8292|31.0522
Bulawayo|Zimbabwe|Cities|-20.17|28.58
Mutare|Zimbabwe|Cities|-18.9667|32.6333
Gweru|Zimbabwe|Cities|-19.4533|29.8153
Kwekwe|Zimbabwe|Cities|-18.9167|29.8167
Masvingo|Zimbabwe|Cities|-20.0744|30.8328
Hwange|Zimbabwe|Cities|-18.3647|26.5
Kariba|Zimbabwe|Cities|-16.5167|28.8|Kariba, Zimbabwe
Chimanimani|Zimbabwe|Cities|-19.8|32.86
Beitbridge|Zimbabwe|Cities|-22.2167|30
Victoria Falls|Zimbabwe|Sights|-17.9244|25.8567
Great Zimbabwe|Masvingo, Zimbabwe|Sights|-20.2667|30.9333
Khami Ruins|Bulawayo, Zimbabwe|Sights|-20.1433|28.4234|Khami
Matobo National Park|Matabeleland, Zimbabwe|Sights|-20.55|28.508
Natural History Museum|Bulawayo, Zimbabwe|Sights|-20.1558|28.5965|Natural History Museum of Zimbabwe
Hwange National Park|Zimbabwe|Sights|-18.735|26.955
Mana Pools|Zimbabwe|Sights|-15.75|29.3333|Mana Pools National Park
Chinhoyi Caves|Chinhoyi, Zimbabwe|Sights|-17.35|30.125
Nyanga National Park|Zimbabwe|Sights|-18.287|32.725
Eastgate Centre|Harare, Zimbabwe|Malls|-17.8313|31.0532|Eastgate Centre, Harare
Johannesburg|South Africa|Cities|-26.2044|28.0456
Cape Town|South Africa|Cities|-33.9253|18.4239
Durban|South Africa|Cities|-29.8833|31.05
Polokwane|South Africa|Cities|-23.9|29.45
Musina|South Africa|Cities|-22.3381|30.0417
Mbombela|South Africa|Cities|-25.4658|30.9853
Bloemfontein|South Africa|Cities|-29.1167|26.2167
Gqeberha|South Africa|Cities|-33.9581|25.6
Sandton City|Johannesburg, South Africa|Malls|-26.1083|28.0542
Mall of Africa|Midrand, South Africa|Malls|-26.0148|28.1065
Menlyn Park|Pretoria, South Africa|Malls|-25.7831|28.2752
Canal Walk|Cape Town, South Africa|Malls|-33.8928|18.5108
V&A Waterfront|Cape Town, South Africa|Malls|-33.9031|18.4228
Gateway Theatre of Shopping|uMhlanga, South Africa|Malls|-29.7256|31.0665
Table Mountain|Cape Town, South Africa|Sights|-33.9622|18.4099
Robben Island|Cape Town, South Africa|Sights|-33.805|18.37
Union Buildings|Pretoria, South Africa|Sights|-25.7405|28.212
uShaka Marine World|Durban, South Africa|Sights|-29.8674|31.0459|UShaka Marine World
Kruger National Park|South Africa|Sights|-24|31.5
Gaborone|Botswana|Cities|-24.6581|25.9122
Francistown|Botswana|Cities|-21.1736|27.5125
Maun|Botswana|Cities|-19.9833|23.4167|Maun, Botswana
Chobe National Park|Botswana|Sights|-18.65|24.4
Lusaka|Zambia|Cities|-15.4167|28.2833
Livingstone|Zambia|Cities|-17.85|25.8667|Livingstone, Zambia
Ndola|Zambia|Cities|-12.9689|28.6325
Kitwe|Zambia|Cities|-12.8167|28.2
Maputo|Mozambique|Cities|-25.9689|32.5733
Beira|Mozambique|Cities|-19.8333|34.85|Beira, Mozambique
Vilankulo|Mozambique|Cities|-22|35.3167
Windhoek|Namibia|Cities|-22.57|17.0836
Swakopmund|Namibia|Cities|-22.6833|14.5333
Sossusvlei|Namibia|Sights|-24.7398|15.2877
Mbabane|Eswatini|Cities|-26.3167|31.1333
Maseru|Lesotho|Cities|-29.31|27.48
Lilongwe|Malawi|Cities|-13.9864|33.7681
Blantyre|Malawi|Cities|-15.7861|35.0058
Luanda|Angola|Cities|-8.8272|13.2439
Dar es Salaam|Tanzania|Cities|-6.8161|39.2803
Nairobi|Kenya|Cities|-1.2864|36.8172
Kigali|Rwanda|Cities|-1.9525|30.115
Addis Ababa|Ethiopia|Cities|9.0358|38.7525
Lagos|Nigeria|Cities|6.4561|3.3936
Accra|Ghana|Cities|5.55|-0.2
Cairo|Egypt|Cities|30.0444|31.2358
Dubai Mall|Dubai, UAE|Malls|25.1975|55.2792
Doha|Qatar|Cities|25.2867|51.5333
Istanbul|Türkiye|Cities|41.0136|28.955
London|United Kingdom|Cities|51.5072|-0.1275
Paris|France|Cities|48.8567|2.3522
New York City|United States|Cities|40.7128|-74.0061
São Paulo|Brazil|Cities|-23.55|-46.6333
Mumbai|India|Cities|19.0761|72.8775
Guangzhou|China|Cities|23.13|113.26
Singapore|Singapore|Cities|1.2833|103.8333
Sydney|Australia|Cities|-33.8678|151.21
Victoria Falls Carnival|31 Dec 2027 to 2 Jan 2028, Victoria Falls, Zimbabwe|Events|-17.931|25.831|Victoria Falls, Zimbabwe
HIFA Arts Festival|Next dates not set, Harare, Zimbabwe|Events|-17.822|31.049|Harare International Festival of the Arts
Zimbabwe International Trade Fair|Every April, Bulawayo, Zimbabwe|Events|-20.162|28.602|Zimbabwe International Trade Fair
Shoko Festival|Every September, Harare, Zimbabwe|Events|-17.829|31.05|Shoko Festival
Intwasa Arts Festival|Every September, Bulawayo, Zimbabwe|Events|-20.152|28.583|Intwasa Arts Festival koBulawayo
Harare Agricultural Show|Every August, Harare, Zimbabwe|Events|-17.832|31.03|Harare Agricultural Show
Kariba Tiger Fishing Tournament|Every October, Kariba, Zimbabwe|Events|-16.52|28.8|Kariba, Zimbabwe
National Arts Festival|Every June and July, Makhanda, South Africa|Events|-33.31|26.52|National Arts Festival
Cape Town Jazz Festival|Every year, Cape Town, South Africa|Events|-33.915|18.427|Cape Town International Jazz Festival
Cape Town Minstrel Carnival|Every January, Cape Town, South Africa|Events|-33.927|18.412|Kaapse Klopse
Comrades Marathon|Every June, Durban, South Africa|Events|-29.858|31.022|Comrades Marathon
Durban July|Every July, Durban, South Africa|Events|-29.83|31.013|Durban July Handicap
Lake of Stars Festival|Lake Malawi, Malawi|Events|-14.4|35.2|Lake of Stars Music Festival
Sauti za Busara|Every February, Zanzibar, Tanzania|Events|-6.162|39.187|Sauti za Busara
Calabar Carnival|Every December, Calabar, Nigeria|Events|4.958|8.327|Calabar Carnival
Chale Wote Street Art Festival|Every August, Accra, Ghana|Events|5.533|-0.212|Chale Wote Street Art Festival
Notting Hill Carnival|Every August, London, United Kingdom|Events|51.517|-0.205|Notting Hill Carnival
Glastonbury Festival|June in festival years, Pilton, United Kingdom|Events|51.156|-2.587|Glastonbury Festival
Oktoberfest|Every September and October, Munich, Germany|Events|48.1315|11.5497|Oktoberfest
Tomorrowland|Every July, Boom, Belgium|Events|51.092|4.386|Tomorrowland (festival)
Rio Carnival|Every February or March, Rio de Janeiro, Brazil|Events|-22.9114|-43.1968|Rio Carnival
Coachella|Every April, Indio, United States|Events|33.6803|-116.2374|Coachella (festival)
Songkran|Every April, Bangkok, Thailand|Events|13.7563|100.5018|Songkran (Thailand)
Long Street|Cape Town, South Africa|Nightlife|-33.925|18.416|Long Street, Cape Town
Florida Road|Durban, South Africa|Nightlife|-29.833|31.014|Florida Road, Durban
Bourbon Street|New Orleans, United States|Nightlife|29.9589|-90.0650|Bourbon Street
Las Vegas Strip|Las Vegas, United States|Nightlife|36.1147|-115.1728|Las Vegas Strip
Temple Bar|Dublin, Ireland|Nightlife|53.3455|-6.2642|Temple Bar, Dublin
Berghain|Berlin, Germany|Nightlife|52.5111|13.443|Berghain
Fabric|London, United Kingdom|Nightlife|51.5195|-0.1026|Fabric (club)
Ushuaïa Ibiza|Ibiza, Spain|Nightlife|38.8832|1.4071|Ushuaïa Ibiza Beach Hotel
Pacha Ibiza|Ibiza, Spain|Nightlife|38.918|1.443|Pacha Group
Khaosan Road|Bangkok, Thailand|Nightlife|13.7589|100.4974|Khaosan Road
Lan Kwai Fong|Hong Kong, China|Nightlife|22.281|114.1555|Lan Kwai Fong
Copacabana|Rio de Janeiro, Brazil|Nightlife|-22.971|-43.182|Copacabana, Rio de Janeiro
Vilakazi Street|Soweto, South Africa|Restaurants|-26.2385|27.9088|Vilakazi Street
Carnivore|Nairobi, Kenya|Restaurants|-1.3293|36.8|Carnivore (restaurant)
Jemaa el-Fnaa food stalls|Marrakesh, Morocco|Restaurants|31.6259|-7.9891|Jemaa el-Fnaa
Borough Market|London, United Kingdom|Restaurants|51.5055|-0.091|Borough Market
La Boqueria|Barcelona, Spain|Restaurants|41.3817|2.1716|La Boqueria
Pizzeria Da Michele|Naples, Italy|Restaurants|40.8498|14.2633|L'Antica Pizzeria da Michele
Time Out Market|Lisbon, Portugal|Restaurants|38.7069|-9.1459|Mercado da Ribeira
Katz's Delicatessen|New York, United States|Restaurants|40.7222|-73.9874|Katz's Delicatessen
Tsukiji Outer Market|Tokyo, Japan|Restaurants|35.6655|139.7707|Tsukiji fish market
Maxwell Food Centre|Singapore|Restaurants|1.2803|103.8448|Maxwell Food Centre
Co-Creation Hub|Lagos, Nigeria|Startups|6.51|3.376|Co-Creation Hub
Station F|Paris, France|Startups|48.8342|2.3711|Station F
Silicon Roundabout|London, United Kingdom|Startups|51.5256|-0.0876|East London Tech City
Y Combinator|San Francisco, United States|Startups|37.76|-122.39|Y Combinator
Block71|Singapore|Startups|1.2965|103.787|One-north
Naspers|Cape Town, South Africa|Businesses|-33.917|18.427|Naspers
MTN Group|Johannesburg, South Africa|Businesses|-26.14|27.93|MTN Group
Safaricom|Nairobi, Kenya|Businesses|-1.2592|36.7853|Safaricom
Johannesburg Stock Exchange|Sandton, South Africa|Businesses|-26.1009|28.0588|JSE Limited
Apple Park|Cupertino, United States|Businesses|37.3349|-122.009|Apple Park
Googleplex|Mountain View, United States|Businesses|37.422|-122.0841|Googleplex
The Shard|London, United Kingdom|Businesses|51.5045|-0.0865|The Shard
Lake Kariba|Kariba, Zimbabwe|Sights|-16.9169|27.9914|Lake Kariba
Domboshava|Mashonaland East, Zimbabwe|Sights|-17.61|31.17|Domboshava
National Heroes Acre|Harare, Zimbabwe|Sights|-17.8356|30.9869|National Heroes' Acre (Zimbabwe)
National Gallery of Zimbabwe|Harare, Zimbabwe|Sights|-17.8253|31.0483|National Gallery of Zimbabwe
Gonarezhou National Park|Chiredzi, Zimbabwe|Sights|-21.67|31.67|Gonarezhou National Park
Chimanimani National Park|Chimanimani, Zimbabwe|Sights|-19.8|33.08|Chimanimani National Park
Mosi-oa-Tunya National Park|Livingstone, Zambia|Sights|-17.93|25.86|Mosi-oa-Tunya National Park
Okavango Delta|Botswana|Sights|-19.283|22.75|Okavango Delta
Apartheid Museum|Johannesburg, South Africa|Sights|-26.2378|28.0103|Apartheid Museum
Serengeti National Park|Tanzania|Sights|-2.33|34.57|Serengeti National Park
Mount Kilimanjaro|Tanzania|Sights|-3.0758|37.3533|Mount Kilimanjaro
Giza pyramid complex|Giza, Egypt|Sights|29.9761|31.1328|Giza pyramid complex
Eiffel Tower|Paris, France|Sights|48.8583|2.2945|Eiffel Tower
Tower Bridge|London, United Kingdom|Sights|51.5055|-0.0754|Tower Bridge
Colosseum|Rome, Italy|Sights|41.8902|12.4924|Colosseum
Sagrada Família|Barcelona, Spain|Sights|41.4036|2.1744|Sagrada Família
Burj Khalifa|Dubai, UAE|Sights|25.1972|55.2742|Burj Khalifa
Taj Mahal|Agra, India|Sights|27.175|78.0419|Taj Mahal
Great Wall at Badaling|Beijing, China|Sights|40.3536|116.02|Badaling
Shibuya Crossing|Tokyo, Japan|Sights|35.6595|139.7005|Shibuya Crossing
Statue of Liberty|New York, United States|Sights|40.6892|-74.0445|Statue of Liberty
Christ the Redeemer|Rio de Janeiro, Brazil|Sights|-22.9519|-43.2105|Christ the Redeemer (statue)
Machu Picchu|Cusco, Peru|Sights|-13.1631|-72.545|Machu Picchu
Sydney Opera House|Sydney, Australia|Sights|-33.8572|151.2147|Sydney Opera House
Pretoria|South Africa|Cities|-25.7461|28.1881
Kampala|Uganda|Cities|0.3136|32.5811
Zanzibar City|Tanzania|Cities|-6.165|39.199
Antananarivo|Madagascar|Cities|-18.9386|47.5214
Port Louis|Mauritius|Cities|-20.1644|57.5041
Dakar|Senegal|Cities|14.6928|-17.4467
Marrakesh|Morocco|Cities|31.6295|-7.9811
Dubai|UAE|Cities|25.2048|55.2708
Berlin|Germany|Cities|52.52|13.405
Madrid|Spain|Cities|40.4169|-3.7033
Barcelona|Spain|Cities|41.3828|2.1769
Rome|Italy|Cities|41.8933|12.4828
Amsterdam|Netherlands|Cities|52.3728|4.8936
Lisbon|Portugal|Cities|38.7253|-9.15
Los Angeles|United States|Cities|34.05|-118.25
Miami|United States|Cities|25.7617|-80.1918
Atlanta|United States|Cities|33.749|-84.388
Toronto|Canada|Cities|43.6532|-79.3832
Mexico City|Mexico|Cities|19.4333|-99.1333
Rio de Janeiro|Brazil|Cities|-22.9111|-43.2056
Bangkok|Thailand|Cities|13.7525|100.4942
Tokyo|Japan|Cities|35.6897|139.6922
Beijing|China|Cities|39.9067|116.3975
Hong Kong|China|Cities|22.3|114.2
Melbourne|Australia|Cities|-37.8142|144.9631`.split('\n').map((l,i)=>{const [n,a,c,y,x,w]=l.split('|'),o={id:'h'+i,n,a,c,ll:[+y,+x],w:w||n,v:1};PLX[o.id]=o;return o});
/* The town a position belongs to, worked out from the map rather than guessed from the street name. */
const TOWNS=HUB.filter(h=>h.c==='Cities').map(h=>[h.n,h.ll]).concat([['Victoria Falls',[-17.9300,25.8300]],['Chinhoyi',[-17.3600,30.2000]]]);
const cityAt=ll=>TOWNS.reduce((b,t)=>{const d=hv(ll,t[1]);return d<b[1]?[t[0],d]:b},['Harare',Infinity])[0];
const cityOf=s=>PLX[s.id]?s.a.split(', ').pop():cityAt(s.ll);
const placeLine=s=>PLX[s.id]||s.a.includes(cityOf(s))?s.a:s.a+', '+cityOf(s);
const dur=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':''),kmF=k=>(k>=100?Math.round(k).toLocaleString('en'):+(+k).toFixed(1))+' km',kmT=s=>kmF(km(s));

const CITIES=[...new Set(ST.map(cityOf))];
const nearestCity=()=>cityAt(S.me);
const curCity=()=>nearestCity();
const SORTS=[['near','Nearest'],['cheap','Cheapest delivery'],['rating','Top rated']];
const fulOf=id=>{const f=near(st(id))?S.fulBy[id]||S.ful:'collect';return f==='runner'&&!canRun(id)?'collect':f};
const filtOn=()=>{const f=S.filt;return !!(f.area||f.maxKm||f.maxFee||f.minRat||f.sort!=='near')};
const NEAR=40,near=s=>km(s)<=(S.radius||NEAR);
let list=()=>{const f=S.filt;
const arr=ST.filter(s=>near(s)&&(S.cat==='All'||s.c===S.cat||s.c==='All')&&(!S.q||(s.n+s.a+s.c).toLowerCase().includes(S.q.toLowerCase())||P.some(p=>p.sid===s.id&&p.n.toLowerCase().includes(S.q.toLowerCase())))&&(!f.maxKm||km(s)<=f.maxKm)&&(!f.maxFee||fee(s)<=f.maxFee)&&(!f.minRat||s.r>=f.minRat));
const cmp={near:(a,b)=>km(a)-km(b),cheap:(a,b)=>fee(a)-fee(b)||km(a)-km(b),rating:(a,b)=>b.r-a.r||km(a)-km(b)}[f.sort]||((a,b)=>km(a)-km(b));
return arr.sort(cmp)};
/* Filter panel beside the search field: area, distance, delivery fee, rating and sort. */
const fchip=(label,act,v)=>`<button class="fch ${act?'on':''}" data-a="fset" data-v="${v}">${label}</button>`;
const filtPanel=()=>{const f=S.filt;return `<div class="fpanel">
<div class="row sp"><b style="font:800 15px 'DM Sans'">Filters</b><button class="fclr" data-a="fclear">Clear all</button></div>


<span class="flab">Max distance</span>
<div class="fwrap">${[[0,'Any'],[2,'2 km'],[5,'5 km'],[10,'10 km'],[20,'20 km']].map(([k,l])=>fchip(l,f.maxKm===k,'maxKm:'+k)).join('')}</div>
<span class="flab">Max delivery fee</span>
<div class="fwrap">${[[0,'Any'],[1,'$1'],[2,'$2'],[3,'$3'],[5,'$5']].map(([k,l])=>fchip(l,f.maxFee===k,'maxFee:'+k)).join('')}</div>
<span class="flab">Rating</span>
<div class="fwrap">${[[0,'Any'],[3,'3+ stars'],[4,'4+ stars'],[4.5,'4.5+ stars']].map(([k,l])=>fchip(l,f.minRat===k,'minRat:'+k)).join('')}</div>
<span class="flab">Sort by</span>
<div class="fwrap">${SORTS.map(([k,l])=>fchip(l,f.sort===k,'sort:'+k)).join('')}</div>
<span class="fnote">${ic('pin',13)} Curated around your location${S.located?'':' · allow location for exact distances'}</span></div>`};
const seed=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0),0);
const SP={s1:'photo-1542838132-92c53300491e',s2:'photo-1517248135467-4c7edcad34c4',s3:'photo-1587854692152-cbe660dbde88',s4:'photo-1498049794561-7780e7231661',s5:'photo-1586023492125-27b2c045efd7',s6:'photo-1488459716781-31db52582fe9'};
const CAT={Groceries:SP.s1,Restaurants:SP.s2,Pharmacy:SP.s3,Electronics:SP.s4,Home:SP.s5,Fashion:'photo-1441986300917-64674bd600d8',Wholesale:'photo-1553413077-190dd305871c',Agriculture:'photo-1574323347407-f5e1ad6d020b'},CF=Object.fromEntries(Object.entries(COL).map(([c,v])=>[v,CAT[c]]));
const PH={'maize,flour':'photo-1574323347407-f5e1ad6d020b','cooking,oil':'photo-1474979266404-7eaacbcd87c5','tomatoes':'photo-1592924357228-91a4daadcfea','eggs':'photo-1582722872445-44dc5f7e3c8f','stew,meal':'photo-1547592166-23ac45744acd','fried,chicken':'photo-1626645738196-c2a7c87a8f58','orange,juice':'photo-1600271886742-f049cd451bba','juice':'photo-1600271886742-f049cd451bba','tablets,pills':'photo-1584308666744-24d5c474f2ae','vitamins':'photo-1584308666744-24d5c474f2ae','sanitizer':'photo-1584744982491-665216d95f8b','earphones':'photo-1505740420928-5e560c06d30e','bananas':'photo-1571771894821-ce9b6c11b08e','spinach':'photo-1576045057995-568f588f82fb','towel':'photo-1600369672770-985fd30004eb','lightbulb':'photo-1550985616-10810253b84d','chips':'photo-1566478989037-eec170784d0b','biscuits':'photo-1558961363-fa8fdf82db35','chocolate':'photo-1511381939415-e44015466834'};
/* A product's own photo always wins. Items a shop added without one show a plain tile, never someone else's picture. */
let ownShot=()=>'';
const img=(kw,w,h,id,fb)=>ownShot(id)?`background-image:url(${ownShot(id)})`:/^z[^0-9]/.test(id||'')||/^z\d{12,}/.test(id||'')?'background:#e4e4e8':'background-image:'+[PH[kw]||SP[kw],CF[fb]].filter(Boolean).map(x=>`url(https://images.unsplash.com/${x}?auto=format&fit=crop&q=70&w=${w})`).concat(`linear-gradient(135deg,${fb},${fb}99)`).join(',');
/* A shop's own uploaded photo comes first, then a real photo of the place, then the category picture. */
const ownPic=s=>{let u='';try{const f=X.profile[s.id];u=f&&(f.cover||f.logo)||''}catch(e){}return u||s.img||''};
let sImg=(s,w=640,h=420)=>{const u=ownPic(s);return u?`background-image:url('${u.replace(/'/g,'%27')}')`:PLX[s.id]?`background-image:linear-gradient(135deg,#3a3a3a,#0A0A0F)`:img(s.id,w,h,s.id,COL[s.c])};
const UIMG=(k,w)=>`background-image:url(https://images.unsplash.com/${k}?auto=format&fit=crop&q=70&w=${w})`;
const COLS=[['Forgotten items','All',['photo-1505740420928-5e560c06d30e','photo-1584744982491-665216d95f8b','photo-1584308666744-24d5c474f2ae','photo-1600369672770-985fd30004eb']],['Snacks and drinks','All',['photo-1600271886742-f049cd451bba','photo-1558961363-fa8fdf82db35','photo-1566478989037-eec170784d0b','photo-1511381939415-e44015466834']],['Fresh today','Groceries',['photo-1592924357228-91a4daadcfea','photo-1576045057995-568f588f82fb','photo-1571771894821-ce9b6c11b08e','photo-1582722872445-44dc5f7e3c8f']]];
/* Reels: one product per reel, tied to the shop that sells it. The feed is curated around the shopper: closest shop first. */
const REELS=[
{yt:'AW4gc954eG4',pid:'p1',cap:'Maize meal 10kg down to $8.50 at Avondale Fresh Market, Avondale.'},
{yt:'Q7b7St3owO0',pid:'p2',cap:'Cooking oil 2L, $5.20 at Avondale Fresh Market, Avondale.'},
{yt:'fhqnelGtb2k',pid:'p3',cap:'Ripe tomatoes, $1.80 a kilo, straight from Mbare Fruit & Veg, Mbare.'},
{yt:'meAYmjpC4qw',pid:'p5',cap:'Sadza and beef stew, $4.50 at Borrowdale Kitchen, Borrowdale.'},
{yt:'4F5q3f3HIhI',pid:'p6',cap:'Chicken and chips, $4.20 (save $0.80) at Borrowdale Kitchen, Borrowdale.'},
{yt:'yJvlokYxFXQ',pid:'p13',cap:'Power bank to beat load-shedding, $18 at Eastlea Tech Hub, Eastlea.'},
{yt:'-MpTSrN6F-0',pid:'p16',cap:'Bath towels, $6.50 each at Mt Pleasant Home Store, Mt Pleasant.'},
{yt:'0m7gj1H4-v4',pid:'p18',cap:'Fresh spinach bunches, 60c at Mbare Fruit & Veg, Mbare. Order early, they go fast.'},
{yt:'Spy0a0A7D4U',pid:'p12',cap:'Earphones marked down to $5.50 at Eastlea Tech Hub, Eastlea.'}];
/* Only reels from shops in the shopper's city, closest shop first, so the feed matches where they are. */
let reelList=()=>{const want=[...Object.keys(S.cart).filter(pd).map(i=>pd(i).sid),...myO().map(o=>o.sid),...S.favs.map(i=>pd(i)?pd(i).sid:i)].map(i=>st(i)&&st(i).c).concat(S.liked||[]),sh=r=>st(pd(r.pid).sid),sc=r=>want.filter(c=>c===sh(r).c).length;
const ALL=(S.myreels||[]).concat(REELS).filter(r=>pd(r.pid));let L=ALL.filter(r=>near(sh(r)));if(!L.length)L=ALL;if(S.feed==='f')L=L.filter(r=>(S.follow||[]).includes(sh(r).id));return L.sort((a,b)=>sc(b)-sc(a)||km(sh(a))-km(sh(b))).map(r=>{const s=sh(r);return Object.assign({},r,{shopId:s.id,shop:s.n,area:s.a,ci:cityOf(s)})})};
const ask=ph=>`<div class="pill ask">${ic('search',18)}<input id="q" type="search" placeholder="${ph}" value="${S.q.replace(/"/g,'&quot;')}" aria-label="Search"><span class="go">${ic('arr',16)}</span></div>`;
const cats=()=>`<div class="cats">${CATS.map(([c,i])=>`<button class="cat ${S.cat===c?'on':''}" data-a="cat" data-v="${c}"><i>${ic(i,24)}</i>${c}</button>`).join('')}</div>`;
const sc=(s)=>`<button class="sc big ph" data-a="store" data-v="${s.id}" style="${sImg(s)}"><span class="b">${ic(s.v?'check':'store',14)}${s.v?'Verified':joined(s)?'On Mukoto':'Public listing'}</span><h3>${s.n}</h3><span class="sm" style="max-width:68%">${s.a} · ${km(s)} km · delivery from ${M(fee(s))}</span></button>`;

const homeNews=()=>{try{return newsN()}catch(e){return 0}};
function home(){
const o=myO().find(x=>!fin(x)),deals=P.filter(p=>p.o&&near(st(p.sid)));
return `<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-loc="open" aria-label="Location">${ic('pin')}</button><button class="circ" data-q="notes" aria-label="Notifications">${ic('bell')}${(n=>n?`<i>${n}</i>`:'')(homeNews())}</button><button class="circ ph" data-me style="${pic()?`background-image:url('${pic()}')`:'background-color:#fff'}" aria-label="My profile">${pic()?'':ic('user')}</button></div></div>
<h1 style="font-size:34px;margin-top:18px">${curCity()}? Say less.</h1>${ask('Tell me what you need, I will find it nearby')}
<div class="rail"><button class="story you" data-q="addreel"><div class="ring">${ic('plus',22)}</div>Add</button>${list().slice(0,8).map(s=>`<button class="story" data-a="store" data-v="${s.id}"><div class="ring"><b class="ph" style="${sImg(s,120,120)}"></b></div>${s.n.split(' ')[0]}</button>`).join('')}</div>
${cats()}
${o?`<button class="up" data-a="tab" data-v="orders"><div><span class="mute sm">Up next</span><h2>${o.store}</h2><span class="tg d">${SL(o)[o.s]}</span><span class="tg">Code ${o.code}</span></div><div class="mini"><svg viewBox="0 0 92 92"><path d="M18 70 40 52 58 58 74 22" stroke="#111" stroke-width="3" fill="none"/><circle cx="18" cy="70" r="5" fill="#000"/><circle cx="74" cy="22" r="6" fill="#fff" stroke="#111" stroke-width="3"/></svg></div></button>`:''}
<div class="h"><span class="ht">${ic('zap',22)}Deals near you</span> <button class="va" data-a="deals">View all</button></div><div class="rail">${deals.map(p=>{const s=st(p.sid);return `<button class="sc ph" data-a="prod" data-v="${p.id}" style="${img(p.kw,520,380,p.id,COL[s.c])}"><span class="b">Save ${M(p.p-p.o)}</span><h3>${p.n}</h3><span class="sm">${M(p.o)} at ${s.n}</span></button>`}).join('')}</div>
<div class="h"><span class="ht">${ic('bookmark',22)}Saved</span></div><div class="rail">${COLS.map(([t,cat,ks])=>`<button class="col" data-a="cat" data-v="${cat}"><div class="g">${ks.map(k=>`<span class="ph" style="${UIMG(k,300)}"></span>`).join('')}</div><div style="margin-top:6px;font-weight:700">${t}</div></button>`).join('')}</div>
<div class="h"><span class="ht">${ic('grid',22)}Explore</span> <button class="va" data-a="tab" data-v="explore">View all</button></div><div class="rail xrail">${CATS.slice(1).map(([c])=>`<button class="ex ph" data-a="xcat" data-v="${c}" style="${CAT[c]?UIMG(CAT[c],400):'background:linear-gradient(135deg,#33333b,#0b0b10)'}"><span><b>${c}</b><small>${ST.filter(s=>near(s)&&(s.c===c||s.c==='All')).length} spots</small></span></button>`).join('')}</div>
<div class="h"><span class="ht">${ic('store',22)}Stores near you</span> <button class="va" data-a="tab" data-v="stores">View all</button></div><div class="pgrid">${list().slice(0,8).map(pc).join('')||'<div class="empty">No stores near you yet.</div>'}</div>`}

const back=t=>`<h1 class="tr" style="gap:8px;font-size:19px"><button class="circ" data-a="tab" data-v="home" aria-label="Back">${ic('back')}</button><span class="ht">${ic(t==='All items'?'grid':CI[t]||'store',24)}${t}</span></h1>`;
function stores(){return back(S.cat==='All'?'Stores near you':S.cat)+cats()+`<div class="pgrid">${list().map(pc).join('')||'<div class="empty">No stores match.</div>'}</div>`}
const XD={c:'Food',max:0,deal:false,sort:'near'};S.x=Object.assign({},XD);
const inCat=(p,c)=>{const k=st(p.sid).c;return c==='All'||k==='All'||(c==='Food'?k==='Groceries'||k==='Restaurants':k===c)};
function xItems(){const x=S.x,q=(S.xq||'').toLowerCase(),d=p=>km(st(p.sid));
const L=P.filter(p=>near(st(p.sid))&&inCat(p,x.c)&&(!x.max||pr(p)<=x.max)&&(!x.deal||p.o)&&(p.n+st(p.sid).n).toLowerCase().includes(q)).sort({near:(a,b)=>d(a)-d(b),low:(a,b)=>pr(a)-pr(b),high:(a,b)=>pr(b)-pr(a)}[x.sort]);
return L.map(p=>`<div class="pr" data-a="prod" data-v="${p.id}"><button class="e ph" data-a="prod" data-v="${p.id}" style="${img(p.kw,360,260,p.id,COL[st(p.sid).c])}" aria-label="${p.n}"></button><b>${p.n}</b><span>${M(pr(p))} ${p.o?`<s class="old">${M(p.p)}</s> <span class="tg d">Special</span>`:''}</span><span class="sm mute">${st(p.sid).n}</span><button class="btn y" data-a="inc" data-v="${p.id}">Add${S.cart[p.id]?' ('+S.cart[p.id]+')':''}</button></div>`).join('')||'<div class="empty">No items match these filters.</div>'}
function explore(){const x=S.x,g=(t,k,o)=>`<span class="flab">${t}</span><div class="fwrap">${o.map(([v,l])=>`<button class="fch ${x[k]===v?'on':''}" data-a="xf" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
return back('All items')+`<div class="frow xs"><input id="xq" class="f" type="search" placeholder="Search items" value="${esc(S.xq||'')}"><button class="circ" data-a="xopen" aria-label="Filters" aria-expanded="${!!S.xo}">${ic('filter',20)}</button></div>
${S.xo?`<div class="fpanel">${g('Category','c',['Food','All','Groceries','Restaurants','Pharmacy','Electronics','Home'].map(c=>[c,c]))}${g('Max price','max',[[0,'Any'],[2,'$2'],[5,'$5'],[10,'$10']])}${g('Offers','deal',[[false,'Everything'],[true,'On special']])}${g('Sort by','sort',[['near','Nearest'],['low','Price: low'],['high','Price: high']])}<button class="btn g" data-a="xclear">Clear all</button></div>`:''}<div class="grid" id="xg">${xItems()}</div>`}
const INFO={p1:'Refined white maize meal for sadza and porridge.',p2:'Vegetable cooking oil for frying and everyday meals.',p3:'Ripe tomatoes, sold by the kilogram.',p4:'A tray of 30 fresh eggs.',p5:'Sadza served with slow-cooked beef stew.',p6:'Fried chicken with a portion of chips.',p7:'Two litres of orange juice.',p8:'A pack of 24 paracetamol tablets. Follow the directions on the label.',p9:'500 ml hand sanitiser.',p10:'30 vitamin C tablets. Follow the directions on the label.',p11:'20 W charger for phones and small devices.',p12:'Earphones for calls and music.',p13:'Portable battery to keep your phone charged during power cuts.',p14:'9 W LED bulb that uses less power.',p15:'20 litre bucket for water and household use.',p16:'Soft, absorbent bath towel.',p17:'Bananas, sold by the kilogram.',p18:'A fresh bunch of spinach.'};
const OPT={f1:{Size:['S','M','L','XL'],Color:['#111111','#8a8a8a','#ffffff']},f2:{Size:['S','M','L','XL'],Color:['#111111','#ffffff']},p16:{Size:['S','M','L'],Color:['#111111','#8a8a8a','#ffffff']},p15:{Color:['#111111','#8a8a8a']},p12:{Color:['#111111','#ffffff']},p13:{Color:['#111111','#ffffff']}};
const CN={'#111111':'Black','#8a8a8a':'Grey','#ffffff':'White'};
const okey=id=>id.split('@')[0],picked=(id,k)=>((S.opts||{})[id]||{})[k]||OPT[okey(id)][k][0];
const variant=id=>OPT[okey(id)]?Object.keys(OPT[okey(id)]).map(k=>k==='Color'?CN[picked(id,k)]:picked(id,k)).join(', '):'';
function product(){const p=pd(S.pid),s=st(p.sid),fav=S.favs.includes(p.id),o=OPT[p.base||p.id]||{};
return `<div class="pdp"><div class="pimg ph" style="${img(p.kw,800,800,p.id,COL[s.c])}"><button class="circ" data-a="pback" aria-label="Back">${ic('back')}</button><button class="circ ${fav?'fv':''}" data-a="fav" data-v="${p.id}" aria-label="Favourite">${ic('heart')}</button></div>
<div class="psh"><div class="row sp"><button class="row" data-a="store" data-v="${s.id}"><span class="plogo">${ic(CI[s.c],14)}</span><b>${s.n}</b>${s.v?ic('check',14):''}</button><b class="row" style="gap:4px">${ic('star',15)}${s.r}</b></div>
<h2>${p.n}</h2><div class="row"><b class="pprice">${M(pr(p))}</b>${p.o?`<s class="old">${M(p.p)}</s><span class="tg d">-${Math.round((1-p.o/p.p)*100)}%</span>`:''}</div>
<div class="row popts">${Object.keys(o).map(k=>`<div class="row" style="gap:6px"><b>${k}</b>${o[k].map(v=>`<button class="${k==='Color'?'sw':'szb'} ${picked(p.id,k)===v?'on':''}" data-a="opt" data-k="${k}" data-v="${v}" aria-label="${k} ${CN[v]||v}" ${k==='Color'?`style="background:${v}"`:''}>${k==='Color'?'':v}</button>`).join('')}</div>`).join('')}</div>
<h3>Description</h3><p class="mute pdesc ${S.more?'':'cut'}">${INFO[p.base||p.id]||''} Sold by ${s.n} in ${s.a}. Delivery or collection is chosen at checkout.</p><button class="rm mute" data-a="more">${S.more?'Show less':'Read more'} ${ic('down',14)}</button></div>
<div class="pbar"><button class="btn out" data-a="inc" data-v="${p.id}">Add to cart${S.cart[p.id]?' ('+S.cart[p.id]+')':''}</button><button class="btn" data-a="buynow" data-v="${p.id}">Checkout</button></div></div>`}
function storePage(){
const s=st(S.sid),ps=catalog(s).filter(p=>(!S.q||p.n.toLowerCase().includes(S.q.toLowerCase())));
return `<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-a="back" aria-label="Back">${ic('back')}</button><button class="circ ${S.favs.includes(s.id)?'fv':''}" data-a="fav" data-v="${s.id}" aria-label="Favourite">${ic('heart')}</button></div></div>
<div class="sc big ph" style="${sImg(s,800,520)};margin-top:12px;cursor:default"><span class="b">${ic(s.v?'check':'store',14)}${s.v?'Verified store':'On Mukoto'}</span><h3>${s.n}</h3>${factLine(s)}</div>
<div class="igx" style="margin:0 0 12px"><button data-q="fol" data-v="${s.id}">${(S.follow||[]).includes(s.id)?'Following':'Follow'}</button><button data-q="ask" data-v="${s.id}">Message</button></div><div class="box row">${ic('pin',22)}<div style="flex:1"><b>${placeLine(s)}</b><div class="sm mute">${kmT(s)} from you · ${near(s)?'delivery '+M(fee(s)):'too far to deliver, collection only'}</div></div><button class="btn g sm" style="padding:9px 14px" data-a="mapTo" data-v="${s.id}">${ic('nav',16)}Map</button></div>
${P.some(p=>p.sid===s.id)?'':'<p class="sm mute">Sample items and prices. This shop has not added its own yet.</p>'}${ask('Search this store')}${shelf(s,ps,p=>`<div class="pr" data-a="prod" data-v="${p.id}"><div class="e ph" style="${img(p.kw,360,260,p.id,COL[s.c])}"></div><b>${p.n}</b><div class="num" style="font-size:13px">${M(pr(p))} ${p.o?`<span class="old">${M(p.p)}</span>`:''}</div>${S.cart[p.id]?`<div class="q"><button data-a="dec" data-v="${p.id}" aria-label="Remove one">${ic('minus',16)}</button><b>${S.cart[p.id]}</b><button data-a="inc" data-v="${p.id}" aria-label="Add one">${ic('plus',16)}</button></div>`:`<button class="btn y" ${X.stock[p.id]===0?'disabled':''} data-a="inc" data-v="${p.id}">${X.stock[p.id]===0?'Sold out':'Add'}</button>`}</div>`)}`}

const thumb=p=>`<span class="th ph" style="${img(p.kw,160,160,p.id,COL[st(p.sid).c])}"></span>`;
const tags=(id,c)=>{const s=st(id),f=fulOf(id),n=near(s),r=canRun(id),o=(k,i,t,d,no)=>`<button class="${f===k?'on':''} ${no?'no':''}" ${no?`data-nofr="${id}"`:`data-a="ful" data-v="${id}:${k}"`} aria-pressed="${f===k}">${ic(i,22)}<span><b>${t}</b><small>${d}</small></span>${f===k?ic('check',18):''}</button>`;return `<div class="fop" role="group" aria-label="How do you want to get it?">${n?o('delivery','truck','Delivery','The shop brings it to you · '+M(fee(s))):''}${n?o('runner','user','Send someone',r?'A runner collects it for you. You choose the fare':'Not for cash-only shops',!r):''}${o('collect','store','Go in person',kmT(s)+' away · no delivery fee')}</div>`};
const ln=(a,b,k='')=>`<div class="ln ${k}"><span>${a}</span><span>${b}</span></div>`;
function cart(){const g=groups(),ids=Object.keys(g);
if(!ids.length)return `<h1 class="tr"><span class="ht">${ic('bag',24)}Your cart</span></h1><div class="empty">Your cart is empty.<br><br><button class="btn" data-a="tab" data-v="home">Browse stores</button></div>`;
return `<h1 class="tr"><span class="ht">${ic('bag',24)}Your cart (${cnt()})</span></h1>`+ids.map(id=>{const s=st(id),c=fulOf(id)!=='delivery',t=tot(id,g[id],c),more=catalog(s).find(p=>!S.cart[p.id]);
return `<div class="box cbox"><h3>${s.n}</h3>${tags(id,c)}${c?'':`<div class="sm mute">${t.s>=FREE_AT?'You have free delivery':`You’re <b class="gr">${M(FREE_AT-t.s)}</b> away from free delivery`}</div><div class="bar gb"><i style="width:${Math.min(100,t.s/FREE_AT*100)}%"></i></div>`}
${g[id].map(([p,q])=>`<div class="ci"><button data-a="prod" data-v="${p.id}" aria-label="View ${p.n}">${thumb(p)}</button><div style="flex:1"><b>${p.n}</b>${OPT[okey(p.id)]?`<div class="sm mute">${variant(p.id)}</div>`:''}<div class="stp"><button data-a="dec" data-v="${p.id}" aria-label="Remove one">${ic('minus',16)}</button><b>${q}</b><button data-a="inc" data-v="${p.id}" aria-label="Add one">${ic('plus',16)}</button></div></div><div class="cr"><b>${M(pr(p)*q)}</b><button data-a="del" data-v="${p.id}" aria-label="Delete ${p.n}">${ic('x',18)}</button></div></div>`).join('')}
${more?`<div class="also"><b class="sm">People also add</b><div class="ci">${thumb(more)}<div style="flex:1"><b>${more.n}</b><div>${M(pr(more))}</div></div><button class="btn" data-a="inc" data-v="${more.id}">+ Add</button></div></div>`:''}
${ln('Subtotal',M(t.s))}${c?'':ln('Delivery',t.d?M(t.d):'FREE',t.d?'':'gr')}${ln('Service fee',M(t.f))}<button class="btn w cta" data-a="co" data-v="${id}">Checkout · ${M(t.t)}</button></div>`}).join('')}

const pays=sid=>{const L=pays0(sid);return fulOf(sid)==='runner'?L.filter(x=>x[0]!=='cash'):L};const pays0=sid=>{let on={},f={};try{on=X.accept[sid]||{};f=prof(sid)}catch(e){}const L=[['eco','EcoCash','mob'],['inn','InnBucks','wal'],['bank','Bank transfer','bnk']].filter(([k])=>on[k]&&f[k]).map(x=>[...x,f[x[0]]]);if(on.cash||!L.length)L.unshift(['cash','Pay with cash','csh','']);return L};const paysAll=pays0;
const payOf=sid=>{const L=pays(sid);return L.find(x=>x[0]===S.paym)||L[0]};
function checkout(){const g=groups()[S.co];if(!g){S.tab='cart';return cart()}
const c=fulOf(S.co)!=='delivery',t=tot(S.co,g,c),s=st(S.co),D=S.draft=S.draft||Object.assign({},S.addr);
const f=(id,l,ph,type='text')=>`<div><label for="${id}">${l}</label><input id="${id}" class="f" type="${type}" placeholder="${ph}" value="${esc(D[id]||'')}"></div>`;
const opt=(k,n,sub,price)=>`<button class="opt ${(S.speed||'s')===k?'on':''}" data-a="speed" data-v="${k}"><i></i><span><b>${n}</b><small>${sub}</small></span><b>${price}</b></button>`;
const base=t.s>=FREE_AT?0:fee(s);
return `<h1 class="tr" style="gap:8px;font-size:19px"><button class="circ" data-a="tab" data-v="cart" aria-label="Back">${ic('back')}</button><span class="ht">${ic('card',24)}Checkout</span></h1>${tags(S.co,c)}
<h3><span class="ht">${ic(c?'user':'truck',18)}${c?'Your details':'Delivery information'}</span></h3><div class="grid">${f('fn','First name','Tariro')}${f('ln','Last name','Moyo')}</div>${f('ph','Phone number','0771 234 567','tel')}
${c?`<div class="box row" style="margin-top:12px">${ic(fulOf(S.co)==='runner'?'user':'store',22)}<div><b>${fulOf(S.co)==='runner'?'A runner collects from '+s.n:'Collect from '+s.n}</b>${fulOf(S.co)==='runner'?'<div class="sm">You pay the shop online now. You choose the runner and the fare on the next screen, and pay them in cash when it arrives.</div>':''}<div class="sm mute">${s.a} · ${s.h}</div></div></div>`:`${f('ad','Address','Street and number')}${f('cy','Suburb or city',curCity())}<label class="row"><input type="checkbox" id="sv" checked> Save this address for next time</label>
<h3 style="margin-top:16px"><span class="ht">${ic('clock',18)}Delivery method</span></h3>${opt('s','Standard delivery','About '+eta(s)+' min',base?M(base):'FREE')}${opt('x','Express delivery','About '+Math.round(eta(s)*.7)+' min',M(base+XP))}`}
<h3 style="margin-top:16px"><span class="ht">${ic('card',18)}Payment method</span></h3><div class="pay">${pays(S.co).map(([k,n,i])=>`<button class="${payOf(S.co)[0]===k?'on':''}" data-a="paym" data-v="${k}">${ic(i)}${n}</button>`).join('')}</div>${payOf(S.co)[0]==='cash'?'':`<div class="payi"><b>Pay ${M(t.t)} to ${esc(payOf(S.co)[3])}</b><p class="sm mute" style="margin:4px 0 8px">Send it with ${payOf(S.co)[1]}${prof(S.co).mname?' to '+esc(prof(S.co).mname):''}, then enter the reference from your confirmation message. The store checks it before preparing your order.</p><input id="payref" class="f" placeholder="Payment reference" value="${esc(D.payref||'')}" aria-label="Payment reference"></div>`}
<div class="ci" style="margin-top:14px">${thumb(g[0][0])}<div style="flex:1"><b>Total</b><div class="sm mute">${(n=>n+' item'+(n===1?'':'s'))(g.reduce((a,x)=>a+x[1],0))} · includes ${M(t.f)} service fee</div></div><b style="font-size:22px">${M(t.t)}</b></div>
<button class="btn w cta dk" data-a="place">${ic(payOf(S.co)[0]==='cash'?'csh':'card')}${payOf(S.co)[0]==='cash'?'Pay with cash':'Checkout'} · ${M(t.t)}</button>`}

const bars=c=>{let x=0;return [...c+'MUKOTO'+c].map((ch,i)=>{const w=1+ch.charCodeAt(0)%3,r=`<rect x="${x}" y="0" width="${w}" height="40"/>`;x+=w+1+(i%2);return r}).join('')};
const barSvg=c=>{const b=bars(c),m=[...b.matchAll(/x="(\d+)" y="0" width="(\d+)"/g)].pop();return `<svg viewBox="0 0 ${+m[1]+ +m[2]} 40" preserveAspectRatio="none" width="100%" height="48" aria-hidden="true">${b}</svg>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fm=t=>t?new Date(t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
const bt=(a,v,i,t)=>`<button class="btn g sm" style="padding:9px 14px" data-a="${a}" data-v="${v}">${ic(i,16)}${t}</button>`;
function orders(){const H=!!S.hist,O=myO().filter(o=>old(o)===H),E=myE().filter(e=>old(e)===H);return `<h1 class="tr"><span class="ht">${ic(H?'clock':'ticket',24)}${H?'History':'Orders'}</span></h1><div class="row sp"><p class="sm mute">${H?'Orders and errands older than 24 hours.':'These move to history after 24 hours.'}</p><button class="va" data-a="hist">${H?'Back to current':'View history'}</button></div>${O.length?O.map(o=>{const s=st(o.sid),LS=SL(o),c=o.ful==='collect';return `<div class="tk"><div class="img ph" style="${sImg(s,640,300)}"></div><div class="in"><div class="row sp"><h2>${o.store}</h2><span class="tg d">${c?'Collection':'Delivery'}</span></div><div class="mute sm">${o.ref||''} · ${fm(o.t)}</div><div class="steps">${LS.map((_,k)=>`<span class="${k<=o.s?'d':''}"></span>`).join('')}</div><b>${LS[o.s]}</b> <span class="mute sm">· ${M(o.total)} ${o.payref?o.method+' ref '+esc(o.payref):c?'pay on collection':'cash on delivery'}</span></div><div class="perf"></div><div class="tkbar">${barSvg(o.code)}</div>${o.show?`<div class="code">${o.code}</div>`:''}<button class="sl" data-a="code" data-v="${o.id}"><b>${ic('grid')}</b><span>${o.show?'Hide':'Show'} handover code</span><span style="flex:none;opacity:.7;width:24px">${ic('right',18)}</span></button>
${o.rc?`<div style="padding:0 18px 8px">${o.items.map(i=>`<div class="ln sm"><span>${i[1]}× ${i[0]}</span><span>${M((i[2]||0)*i[1])}</span></div>`).join('')}<div class="ln sm mute"><span>Items</span><span>${M(o.sub||0)}</span></div>${c?'':`<div class="ln sm mute"><span>Delivery</span><span>${M(o.del||0)}</span></div>`}<div class="ln sm mute"><span>Service fee</span><span>${M(o.fee||0)}</span></div><div class="ln tot"><span>Total</span><span>${M(o.total)}</span></div>${!c&&o.addr?`<div class="sm mute">Deliver to: ${esc(o.addr)}</div>`:''}<div class="sm mute">Phone: ${esc(o.phone||'')}</div></div>`:''}
<div class="row acts">${bt('rc',o.id,'doc',o.rc?'Hide receipt':'View receipt')}${bt('pdf',o.id,'dl','PDF')}${old(o)?'':bt('track','o:'+o.id,c?'nav':'truck',c?'Directions':'Track')}${fin(o)||!isDemoC()?'':bt('adv',o.id,'check','Demo: next status')}</div></div>`}).join(''):`<div class="empty">${H?'No past orders.':'No current orders.'}</div>`}
${E.length?`<div class="h"><span class="ht">${ic('box',22)}Errands</span></div>${E.map(errCard).join('')}`:''}<div class="note">The store updates each status as your order moves. Receipts are order summaries, not tax invoices.</div>`}

function pdf(id){const J=window.jspdf;if(!J){toast('PDF library did not load. Check your connection.');return}
const o=S.orders.find(x=>x.id===id),e=!o&&S.errands.find(x=>x.id===id);if(!o&&!e)return;const c=o&&o.ful==='collect';
const X=o?{ref:o.ref,t:o.t,store:o.store,items:o.items,sub:o.sub||0,del:o.del||0,fee:o.fee||0,total:o.total,code:o.code,status:SL(o)[o.s],kind:c?'Collection':'Delivery',pay:o.payref?o.method+' ref '+o.payref:c?'Pay cash in store on collection':'Cash on delivery',addr:o.addr,phone:o.phone}
:{ref:e.ref,t:e.t,store:'Mukoto errand',items:[[e.c+(e.d?': '+e.d:''),1,e.offer]],sub:e.offer,del:0,fee:FEE,total:e.offer+FEE,code:'',status:ERRSTAT[e.s],kind:'Errand',pay:'Cash on completion',addr:e.name,phone:e.carrier?'Runner: '+e.carrier:''};
const d=new J.jsPDF({unit:'mm',format:'a5'}),L0=14,R0=134,T=(a,x,y,op)=>d.text(a,x,y,op);let y=18;
d.setFont('helvetica','bold');d.setFontSize(20);T('Mukoto',L0,y);d.setFontSize(10);d.setFont('helvetica','normal');d.setTextColor(110);T('Receipt - '+curCity(),L0,y+6);d.setTextColor(0);y+=18;
[['Reference',X.ref],['Date',fm(X.t)],['Store',X.store],['Type',X.kind],['Status',X.status],['Payment',X.pay],...(X.phone?[['Phone',X.phone]]:[]),...(X.addr?[['Address',X.addr]]:[])].forEach(([a,b])=>{d.setFont('helvetica','bold');T(a,L0,y);d.setFont('helvetica','normal');const ln=d.splitTextToSize(String(b),80);T(ln,52,y);y+=6*ln.length});
y+=3;d.line(L0,y,R0,y);y+=7;d.setFont('helvetica','bold');T('Item',L0,y);T('Total',R0,y,{align:'right'});d.setFont('helvetica','normal');y+=6;
X.items.forEach(i=>{const ln=d.splitTextToSize(i[1]+' x '+i[0],85);T(ln,L0,y);T(M((i[2]||0)*i[1]),R0,y,{align:'right'});y+=6*ln.length});
y+=2;d.line(L0,y,R0,y);y+=7;[['Items',X.sub],...(X.kind==='Delivery'?[['Delivery',X.del]]:[]),['Service fee',X.fee]].forEach(([a,b])=>{T(a,L0,y);T(M(b),R0,y,{align:'right'});y+=6});
d.setFont('helvetica','bold');d.setFontSize(13);T('Total (USD)',L0,y+3);T(M(X.total),R0,y+3,{align:'right'});y+=14;
if(X.code){d.setFontSize(10);T('Handover code: '+X.code,L0,y);y+=5}
let x=0;const rs=[...(X.code||X.ref)+'MUKOTO'+(X.code||X.ref)].map((ch,i)=>{const w=1+ch.charCodeAt(0)%3,a=x;x+=w+1+(i%2);return[a,w]}),k=100/x;rs.forEach(([a,w])=>d.rect(L0+a*k,y,w*k,14,'F'));y+=22;
d.setFont('helvetica','normal');d.setFontSize(8);d.setTextColor(120);T('Order summary from Mukoto. Not a tax invoice.',L0,y);d.save('Mukoto-'+X.ref+'.pdf')}

const actRows=()=>{const a=[...myO().filter(o=>!fin(o)).map(o=>`<button class="srow" data-a="track" data-v="o:${o.id}"><span class="t row" style="background:#000;color:#fff;justify-content:center">${ic(o.ful==='collect'?'store':'truck',22)}</span><div><b>${o.store}</b><div class="sm mute">${SL(o)[o.s]}</div></div>${ic('right',18)}</button>`),...myE().filter(e=>(e.s<4&&!old(e))).map(e=>`<button class="srow" data-a="track" data-v="e:${e.id}"><span class="t row" style="background:#000;color:#fff;justify-content:center">${ic('box',22)}</span><div><b>${e.c}</b><div class="sm mute">${ERRSTAT[e.s]}</div></div>${ic('right',18)}</button>`)];return a.length?`<div class="sm mute" style="margin:2px 0 4px">Your active orders</div>${a.join('')}<div style="height:10px"></div>`:''};
function navInfo(){const n=S.nav;if(!n)return null;if(n.kind==='x')return{title:n.title,sub:n.sub,from:S.me,to:n.to};
if(n.kind==='d'){const s=st(n.id);return{title:s.n,sub:placeLine(s),from:S.me,to:s.ll}}
if(n.kind==='e'){const e=S.errands.find(x=>x.id===n.id);return e&&{title:e.ride?'Ride to '+(e.name||'your destination'):e.c,sub:(e.ride?'Trip ':'Errand ')+e.ref,from:e.ride?e.pickup:S.me,to:e.dest,o:e,L:ERRSTAT.slice(0,5),pg:[0,0,.25,.6,1],rid:1}}
const o=S.orders.find(x=>x.id===n.id);if(!o)return null;const s=st(o.sid);
return o.ful==='collect'?{title:'Collect from '+s.n,sub:o.ref+' · directions from your location',from:S.me,to:s.ll,o,L:STATC}:{title:'Delivery from '+s.n,sub:o.ref+' · to your location',from:s.ll,to:S.me,o,L:STAT,pg:[0,0,0,0,0,.05,.55,1],rid:1}}
async function loadNav(){const i=navInfo(),N=S.nav;if(!i)return;N.r=null;let r,all=[];
try{all=await getRoutes(i.from,i.to,i.rid?'car':N.how||'car',0);if(all[0])r=all[0]}catch(_){r={approx:true}}
if(!S.nav||S.nav!==N)return;if(!all.length){const none=!r;r={c:[i.from,i.to],k:+hv(i.from,i.to).toFixed(1),m:0,st:[],none,approx:!none}}
N.r=r;N.alts=i.rid||all.length<2?null:all;if(S.mode==='nav'){mapUI();if(map){map.resize();fitCoords([i.from,...r.c,i.to])}}}
function navUI(){const i=navInfo(),r=S.nav&&S.nav.r;if(!i){S.mode='st';return mapUI()}const o=i.o,bz=S.tab==='biz';$('#nav').style.display=NV.on||bz?'none':'flex';if(NV.on){$('#mapui').innerHTML=liveUI();liveText();return}
$('#mapui').innerHTML=`<div class="mtop"><button class="circ" data-a="navx" aria-label="Close">${ic('back')}</button>${bz?'':`<button class="circ" data-a="tab" data-v="cart" aria-label="Cart">${ic('bag')}${cnt()?`<i>${cnt()}</i>`:''}</button>`}</div>
<div class="dock"><button class="loc" data-a="loc" aria-label="My location">${ic('nav',20)}</button><div class="sh ${S.low?'low':''}"><button class="grab" aria-label="Expand or collapse"></button>
<div class="row sp" style="gap:12px">${(sp=>sp?`<span class="navph ph" style="${sImg(sp,200,200)}">${noPic(sp)}</span>`:'')(o?st(o.sid):st(S.nav.id))}<div style="flex:1;min-width:0"><h2 style="font-size:20px">${esc(i.title)}</h2><div class="sm mute">${esc(i.sub)}</div></div>${r?`<div style="text-align:right;flex:none"><b class="num" style="font-size:17px">${r.none?'No route':r.approx?'No live route':dur(r.m)}</b><div class="sm mute">${kmF(r.k)}${r.none||r.approx?' direct':''}</div></div>`:'<span class="sm mute">Finding route</span>'}</div>
${o?`<div style="margin:12px 0 4px">${i.L.map((x,k)=>`<div class="row" style="padding:5px 0;opacity:${k<=o.s?1:.45}"><span style="width:22px;height:22px;border-radius:50%;display:grid;place-items:center;flex:none;${k<=o.s?'background:#000;color:#fff':'background:#e0e0e6'}">${k<=o.s?ic('check',13):''}</span><span style="flex:1;${k===o.s?'font-weight:700':''}">${x}</span><span class="sm mute">${o.hist&&o.hist[k]?fm(o.hist[k]).split(', ').pop():''}</span></div>`).join('')}</div>${i.rid?'<div class="sm mute">The marker moves as the order status changes.</div>':''}`:''}
${navTools(i,r)}
${goLive(i)?`<div class="row" style="gap:8px;margin-top:12px"><button class="btn g" style="flex:1" data-a="navx">Close</button><button class="btn lime" style="flex:2" data-nv="start" ${r&&!r.approx&&!r.none?'':'disabled'}>${ic('nav',18)}Start</button></div>`:`<button class="btn g w" data-a="navx">Close tracking</button>`}
${isDemoC()&&o&&!(o.ful?fin(o):o.s>=4)?`<button class="btn g w" data-a="adv" data-v="${o.id}">Demo: next status</button>`:''}${o?`<button class="btn w" data-a="pdf" data-v="${o.id}">${ic('dl',18)}Download receipt (PDF)</button>`:''}</div></div>`}

/* MAP: OpenFreeMap vector tiles (Liberty style) rendered by MapLibre GL - the same map as the RNB app. OSRM routing, Nominatim search. */
const STYLE='https://tiles.openfreemap.org/styles/liberty';
let map,mkrs=[],pendingRoute=null,mapReady=false,noGL=false;
const ll2=a=>[a[1],a[0]];
const elc=h=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild};
const mark=(ll,html,opt)=>{const m=new maplibregl.Marker(Object.assign({element:elc(html),anchor:'center'},opt||{})).setLngLat(ll2(ll)).addTo(map);mkrs.push(m);return m};
const label=(ll,t)=>{const m=new maplibregl.Marker({element:elc(`<div class="maplbl">${esc(t)}</div>`),anchor:'bottom',offset:[0,-24]}).setLngLat(ll2(ll)).addTo(map);mkrs.push(m);return m};
/* Round photo markers: the pickup point shows the item/store it represents, not just a pin. */
const upic=(k,w=160)=>`https://images.unsplash.com/${k}?auto=format&fit=crop&q=70&w=${w}`;
const mkU=u=>`<div class="mki" style="background-image:url('${u}')"></div>`;
const mkS=s=>`<div class="mki" style="${sImg(s,160,160)}"></div>`;
let pm=null;const pulse=on=>{if(!on){if(pm){pm.remove();pm=null}return}if(!pm)pm=new maplibregl.Marker({element:elc('<div class="pulse"><i></i><i></i><i></i></div>')}).setLngLat(ll2(S.me)).addTo(map);else pm.setLngLat(ll2(S.me))};
function drop(){const j=S.tab==='map'&&S.mode==='err'&&S.errands.find(x=>x.id===S.req);if(!j||j.carrier||!left(j))pulse(0);mkrs.forEach(m=>m.remove());mkrs=[];if(S.mode==='nav'||S.tab!=='biz'&&(S.tab!=='map'||S.mode!=='st')){hmk.forEach(m=>m.remove());hmk=[]}pendingRoute=null;if(map){['rtd','rtx'].forEach(l=>{if(map.getLayer(l))map.removeLayer(l);if(map.getSource(l))map.removeSource(l)});if(map.getLayer('rtw'))map.removeLayer('rtw');if(map.getLayer('rt'))map.removeLayer('rt');if(map.getSource('rt'))map.removeSource('rt')}}
function drawRoute(c){if(!c||!c.length)return;if(!map||!mapReady){pendingRoute=c;return}
const gj={type:'Feature',geometry:{type:'LineString',coordinates:c.map(ll2)}};
if(map.getSource('rt'))map.getSource('rt').setData(gj);
else{map.addSource('rt',{type:'geojson',data:gj});map.addLayer({id:'rtw',type:'line',source:'rt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':11}});map.addLayer({id:'rt',type:'line',source:'rt',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#000000','line-width':6}})}}
function fitCoords(c,pad){if(!map||!c||!c.length)return;const g=c.map(ll2),lng=g.map(p=>p[0]),lat=g.map(p=>p[1]);
const H=map.getContainer().clientHeight,d=$('#mapui .dock')||$('#mapui .sh'),p={top:S.tab==='biz'?140:170,right:60,bottom:Math.min(H*.64,(d?d.offsetHeight:300)+50),left:60};
try{map.setPadding({top:0,right:0,bottom:0,left:0});map.fitBounds([[Math.min(...lng),Math.min(...lat)],[Math.max(...lng),Math.max(...lat)]],{padding:p,duration:600,maxZoom:16})}catch(_){}}
function initMap(){if(map||!window.maplibregl)return;
try{map=new maplibregl.Map({container:'map',style:STYLE,center:ll2(S.me),zoom:13})}catch(e){map=null;noGL=true;return}setTimeout(()=>{if(S.tab==='map'&&S.mode==='st'&&!S.show&&S.scope==='near')nearView()});
map.on('moveend',onMove);map.on('load',()=>{mapReady=true;if(S.mode==='nav')pins();else if(pendingRoute){drawRoute(pendingRoute);pendingRoute=null}});
}
/* Ask the browser for the real position so stores and errands sort by what is actually near the shopper. */
let locAsked=0;
function tryLocate(manual){if(!navigator.geolocation){if(manual)toast('Location is not available on this device');return}
if(!manual&&(S.located||locAsked))return;if(!manual)locAsked=1;
navigator.geolocation.getCurrentPosition(p=>{S.located=true;S.me=[p.coords.latitude,p.coords.longitude];
if(manual)toast('Using your location');if(S.err.name==='My location'){S.err.dest=S.me;S.err.routeKey=null}if(map&&S.tab==='map'){mapUI();if(S.mode==='st'&&S.scope==='near'&&!S.show)nearView()}else if(S.tab!=='biz'&&S.tab!=='checkout')render()},
()=>{if(manual)toast('Allow location access to show places near you')},{enableHighAccuracy:false,timeout:9000,maximumAge:600000})}
function pins(){drop();if(NV.on&&S.mode==='nav'){const m=mark(NV.pos||S.me,pmk(pic()?`background-image:url('${pic()}')`:'background-color:#0A0A0F',pic()?'':ic('user',24),'','mine'));m.getElement().insertAdjacentHTML('afterbegin','<u></u>');m.getElement().style.zIndex=6;NV.mk=m;cone()}else if(S.tab!=='biz'||S.mode==='nav')meMk();
if(S.mode==='nav'){const i=navInfo();if(!i)return;const r=S.nav.r,c=(r&&r.c)||[i.from,i.to];if(r&&!r.approx&&!r.none){drawRoute(c);if(!i.rid)doorLines(c,NV.on?null:i.from,i.to)}else if(r)dashLine(c);
const nm=i.title.replace(/^(Collect|Delivery) from /,''),sp=i.o?st(i.o.sid):st(S.nav.id),far=ll=>hv(ll,S.me)>.02;
if(far(i.to))spot(i.to,sp,S.nav.kind==='e'?'Destination':nm);if(far(i.from))spot(i.from,sp,nm);
if(i.rid&&i.o.s>=(i.L===STAT?4:1)){const p=i.pg[i.o.s];mark(c[Math.min(c.length-1,Math.round(p*(c.length-1)))],`<div class="mk on">${ic('truck',18)}</div>`)}return}
if(S.mode==='err'){const jb=S.errands.find(x=>x.id===(S.req||S.job));if(jb){if(jb.ride){if(jb.pickup&&hv(jb.pickup,S.me)>.02)spot(jb.pickup,null,'Pickup');if(jb.coords)drawRoute(jb.coords)}else if(jb.pickup)mark(jb.pickup,mkU(upic(ERRPH[jb.c]||ERRPH['Other local errand'])));if(jb.dest&&hv(jb.dest,S.me)>.02)spot(jb.dest,null,'Destination');if(jb.coords&&jb.carrier){drawRoute(jb.coords);if(map.getLayer('rt'))map.setPaintProperty('rt','line-color','#000')}if(!jb.carrier){pulse(1);const k=jb.id+':'+jb.until;if(S.zk!==k&&left(jb)){S.zk=k;map.jumpTo({center:ll2(S.me),zoom:16});map.easeTo({center:ll2(S.me),zoom:12.8,duration:30000,offset:[0,-140],easing:t=>t,essential:true})}}if(!jb.carrier&&jb.pickup&&!jb.ride&&isDemoC())[[.004,.003],[-.003,.005],[.002,-.005],[-.005,-.002]].forEach(([y,x],i)=>{const d=DVR[i];mark([jb.pickup[0]+y,jb.pickup[1]+x],`<div class="rn" title="${d[0]}"><b>${d[0][0]}</b><i>${ic(d[5],12)}</i></div>`)});return}
const e=S.err,p=errPickup(),r=e.routes&&e.routes[e.ri];if(p&&e.ride){if(hv(p.ll,S.me)>.02)spot(p.ll,null,'Pickup')}else if(p)mark(p.ll,mkU(upic(ERRPH[e.type]||ERRPH['Other local errand'])));if(e.dest&&hv(e.dest,S.me)>.02)spot(e.dest,null,'Destination');if(r){drawRoute(r.coords);if(map.getLayer('rt'))map.setPaintProperty('rt','line-color','#000')}return}
if(S.mode==='trk')return;
repin()}
/* Round photo markers. Both the shopper and the destination pulse. */
let noPic=s=>PLX[s.id]&&!ownPic(s)?ic(CI[s.c]||'pin',22):'';
const pmk=(style,inner,lbl,cls='')=>`<div class="pmk ${cls}"><i></i><i></i><span class="ph" style="${style}">${inner}</span>${lbl?`<b>${esc(lbl)}</b>`:''}</div>`;
const meMk=()=>{mark(S.me,pmk(pic()?`background-image:url('${pic()}')`:'background-color:#0A0A0F',pic()?'':ic('user',24),S.mode==='nav'?'You':'','mine')).getElement().style.zIndex=5};
const spot=(ll,s,lbl)=>{const m=mark(ll,pmk(s?sImg(s,200,200):'background-color:#0A0A0F',s?noPic(s):ic('pin',24),lbl));m.getElement().style.zIndex=4;return m};

/* Location hub: Mukoto shops, popular places and live map listings, with nearby pins grouped so they never pile up. */
let hmk=[],bizAt=null,bp=null,bpR=null,railBusy=false,liveKey='',liveN=0,hubMsg='',hubPix=false;
const PZ={Cities:11,Sights:12,Malls:14},PRI={Cities:0,Malls:1,Sights:2};
const wideB=f=>{const b=map.getBounds(),x=(b.getEast()-b.getWest())*f,y=(b.getNorth()-b.getSouth())*f;return new maplibregl.LngLatBounds([b.getWest()-x,Math.max(-90,b.getSouth()-y)],[b.getEast()+x,Math.min(90,b.getNorth()+y)])};
const hubOrg=()=>S.tab==='biz'?st(B().sid).ll:S.me;
function hubList(pad){const q=S.tab==='biz'?'':S.q.trim().toLowerCase(),b=map&&(pad?wideB(pad):map.getBounds()),cat=S.tab==='biz'?'All':S.cat,o=hubOrg();
return ST.concat(Object.values(PLX)).filter(s=>(cat==='All'||s.c===cat||s.c==='All')&&(q?(s.q===q||(s.n+' '+s.a+' '+s.c).toLowerCase().includes(q)):!b||b.contains(ll2(s.ll)))).map(s=>[hv(o,s.ll),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
function cluster(L){const wide=map.getZoom()<9,K=[],o=wide?[...L].sort((a,b)=>(PRI[a.c]??3)-(PRI[b.c]??3)):[...L],i=o.findIndex(s=>s.id===S.act);if(i>0)o.unshift(o.splice(i,1)[0]);
for(const s of o){const p=map.project(ll2(s.ll)),k=K.find(k=>Math.abs(k.p.x-p.x)<100&&Math.abs(k.p.y-p.y)<84);if(k)k.n++;else if(K.length<36)K.push({s,p,n:1})}return K}
const railSet=()=>{if(S.scope!=='all')return list();const L=hubList();return map&&!S.q?cluster(L).map(k=>k.s).sort((a,b)=>km(a)-km(b)):L.slice(0,40)};
let railCards=()=>{const all=S.scope==='all',L=railSet().slice(0,40);return L.map(s=>{const pl=!!PLX[s.id],lv=all?'data-live="1"':'';return `<div class="fc ph ${S.act===s.id?'on':''}" role="button" tabindex="0" data-a="pick" ${lv} data-v="${s.id}" style="${sImg(s,520,320)}" aria-label="${esc(s.n)}">${noPic(s)?`<span class="fci">${ic(CI[s.c]||'pin',44)}</span>`:''}<span class="fct">${ic('nav',11)}<i data-trip="${s.id}" data-k="1" style="font-style:normal">${trip(s)?dur(trip(s).m)+' · '+kmF(trip(s).k):kmT(s)}</i></span><button class="fcd" data-a="dir" ${lv} data-v="${s.id}" aria-label="Directions to ${esc(s.n)}">${ic('nav',18)}</button><div class="fcb"><b>${esc(s.n)}</b><span>${pl?esc(s.a):`${s.r?`${ic('star',12)}${s.r} · `:''}${esc(s.a)}`}<em>${!pl&&near(s)?'from '+M(fee(s)):s.c}</em></span></div></div>`}).join('')||`<div class="fc none2">${all?(S.q?'Searching for places…':'No places in view. Zoom out or search.'):'No stores match here. Try Everywhere.'}</div>`};
function repin(){hmk.forEach(m=>m.remove());hmk=[];const biz=S.tab==='biz';if(!map||(biz&&bmt==='req')||(!biz&&(S.tab!=='map'||S.mode!=='st')))return;
const L=(biz||S.scope==='all'?hubList():list()).filter(s=>!biz||s.id!==B().sid),me=map.project(ll2(hubOrg()));
cluster(L).forEach(({s,n,p})=>{if(Math.abs(p.x)>4000||Math.abs(p.y)>4000)return;const on=S.act===s.id||S.show===s.id||bp===s.id,by=Math.hypot(p.x-me.x,p.y-me.y)<34;
const e=elc(`<button class="hp ${on?'on':''}" data-pin="${s.id}" data-n="${n}" aria-label="${esc(s.n)}"><span class="ph" style="${sImg(s,120,120)}">${noPic(s)}</span>${n>1?`<u>${n}</u>`:''}<b>${esc(!PLX[s.id]&&near(s)&&!biz&&n<2?M(fee(s)):s.n)}</b></button>`);
if(on)e.style.zIndex=6;hmk.push(new maplibregl.Marker({element:e,anchor:'center',offset:by?[0,-50]:[0,0]}).setLngLat(ll2(s.ll)).addTo(map))})}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-pin]');if(!t)return;ev.stopPropagation();const id=t.dataset.pin,s=st(id),z=map.getZoom();
if(+t.dataset.n>1&&z<14){map.easeTo({center:ll2(s.ll),zoom:Math.min(15,z+(z<7?3:2))});return}
if(S.tab==='biz'){bizRoute(id);return}
const c=[...document.querySelectorAll('#frail .fc')].find(c=>c.dataset.v===id);if(c&&S.act!==id){S.act=id;c.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});actOnly();return}
S.show=id;S.low=false;mapUI();map.easeTo({center:ll2(s.ll),zoom:Math.max(z,PZ[s.c]||14)})},true);
let actOnly=()=>{document.querySelectorAll('#frail .fc').forEach(c=>c.classList.toggle('on',c.dataset.v===S.act));hmk.forEach(m=>{const e=m.getElement(),on=e.dataset.pin===S.act;e.classList.toggle('on',on);e.style.zIndex=on?6:''})};
/* Scrolling the cards moves the map to the card in the middle. */
let railT;document.addEventListener('scroll',ev=>{const r=ev.target;if(!r||r.id!=='frail')return;clearTimeout(railT);railT=setTimeout(()=>{if(!r.isConnected||!map)return;const w=r.getBoundingClientRect(),mid=r.scrollLeft<8?w.left+60:w.left+w.width/2,cs=[...r.querySelectorAll('.fc[data-v]')],c=cs.find(c=>{const b=c.getBoundingClientRect();return b.left<=mid&&b.right>=mid});
if(!c||c.dataset.v===S.act)return;S.act=c.dataset.v;railBusy=true;if(!trip(st(S.act)))map.easeTo({center:ll2(st(S.act).ll),duration:500});actOnly()},130)},true);
const padMap=()=>{const d=$('#mapui .dock')||$('#mapui .sh');if(!d)return;const b=Math.round(Math.min(d.offsetHeight,map.getContainer().clientHeight*.7));if(Math.abs((map.getPadding().bottom||0)-b)>4)map.setPadding({top:110,right:0,left:0,bottom:b})};
/* Opens on the shopper together with the closest shops. */
let nearView=()=>{const L=[S.me,...list().slice(0,4).map(s=>s.ll)];if(!map)return;if(L.length<2){map.jumpTo({center:ll2(S.me),zoom:13});return}const x=L.map(p=>p[1]),y=L.map(p=>p[0]);railBusy=true;map.fitBounds([[Math.min(...x),Math.min(...y)],[Math.max(...x),Math.max(...y)]],{padding:44,maxZoom:14,duration:0})};
let shownIds='';
function onMove(ev){if(S.mode==='nav')return;if(S.tab==='biz'){if(B().tab==='map')repin();return}if(S.tab!=='map'||S.mode!=='st')return;
/* Zooming out past the city opens the hub by itself. */
if(ev&&ev.originalEvent&&S.scope==='near'&&!S.show&&map.getZoom()<9){S.scope='all';hubPhotos();mapUI();return}
repin();const busy=railBusy;railBusy=false;if(S.scope!=='all'||S.show||busy)return;
if(!S.q){const fr=$('#frail'),k=railSet().map(s=>s.id).join();if(k!==shownIds){shownIds=k;if(fr){fr.innerHTML=railCards();fr.scrollLeft=0}const sh_=$('#mapui .sh');if(sh_&&!sh_.matches('.min')&&(document.activeElement||{}).id!=='q')mapUI()}liveLoad()}}
function setScope(v){S.scope=v;clearLine();S.show=null;S.act=null;S.q='';S.cat='All';if(v==='all')HG.st=Math.max(HG.st||0,.36);shownIds='';railBusy=true;mapUI();if(!map)return;if(v==='all'){hubPhotos();map.easeTo({center:ll2(S.me),zoom:4.6,duration:900})}else nearView()}
const hubStatus=()=>hubMsg==='load'?'<p class="sm mute">Finding places here…</p>':hubMsg==='err'?'<p class="sm mute">More listings could not load. <button class="va" data-a="hretry">Try again</button></p>':map&&map.getZoom()<11&&!S.q?'<p class="sm mute">Zoom in on any town to see its food, shops, businesses, nightlife and sights.</p>':'';
const setHub=m=>{hubMsg=m;const e=$('#hst');if(e)e.innerHTML=hubStatus()};
/* Real photos of popular places, from Wikipedia. Kept on the phone after the first load. */
async function hubPhotos(){if(hubPix)return;hubPix=true;let D={};try{D=JSON.parse(localStorage.getItem('mukotoHubPix2'))||{}}catch(e){}
const use=()=>HUB.forEach(h=>{const d=D[h.w];if(!d)return;if(d[0])h.img=d[0];if(d[2]!=null&&h.c!=='Cities'&&hv(h.ll,[d[1],d[2]])<60)h.ll=[d[1],d[2]]});use();const need=HUB.filter(h=>!(h.w in D));if(!need.length)return;
try{for(let i=0;i<need.length;i+=50){const part=need.slice(i,i+50),j=await(await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages|coordinates&colimit=50&piprop=thumbnail&pithumbsize=500&pilimit=50&titles='+encodeURIComponent(part.map(h=>h.w).join('|')))).json(),to={};
[...(j.query.normalized||[]),...(j.query.redirects||[])].forEach(r=>to[r.from]=r.to);const by={};Object.values(j.query.pages).forEach(p=>by[p.title]=[p.thumbnail&&p.thumbnail.source||'',...(p.coordinates?[p.coordinates[0].lat,p.coordinates[0].lon]:[])]);
part.forEach(h=>{let t=h.w;for(let n=0;n<3&&to[t];n++)t=to[t];D[h.w]=by[t]||''})}
use();try{localStorage.setItem('mukotoHubPix2',JSON.stringify(D))}catch(e){}if(S.tab==='map'&&S.scope==='all'&&!S.q)mapUI();else if(S.tab==='biz')repin()}catch(e){hubPix=false}}
const KIND={supermarket:'Groceries',convenience:'Groceries',greengrocer:'Groceries',bakery:'Groceries',butcher:'Groceries',marketplace:'Groceries',grocery:'Groceries',restaurant:'Restaurants',fast_food:'Restaurants',cafe:'Restaurants',bar:'Nightlife',pub:'Nightlife',biergarten:'Nightlife',nightclub:'Nightlife',casino:'Nightlife',ice_cream:'Restaurants',theatre:'Events',cinema:'Events',arts_centre:'Events',events_venue:'Events',conference_centre:'Events',community_centre:'Events',stadium:'Events',coworking:'Startups',coworking_space:'Startups',it:'Startups',artwork:'Sights',gallery:'Sights',picnic_site:'Sights',nature_reserve:'Sights',park:'Sights',food_court:'Restaurants',pharmacy:'Pharmacy',chemist:'Pharmacy',electronics:'Electronics',mobile_phone:'Electronics',computer:'Electronics',clothes:'Fashion',shoes:'Fashion',boutique:'Fashion',department_store:'Fashion',wholesale:'Wholesale',furniture:'Home',hardware:'Home',doityourself:'Home',houseware:'Home',mall:'Malls',attraction:'Sights',museum:'Sights',viewpoint:'Sights',zoo:'Sights',theme_park:'Sights',city:'Cities',town:'Cities',village:'Cities',suburb:'Cities',administrative:'Cities'};
const clean=t=>String(t||'').replace(/[<>"]/g,'').trim();
const addPlace=(id,n,a,c,ll,x)=>{n=clean(n);if(!n||!isFinite(ll[0])||!isFinite(ll[1]))return;const dup=ST.concat(HUB).find(s=>norm(s.n)===norm(n)&&hv(s.ll,ll)<1.5);if(dup){if(x&&x.q)dup.q=x.q;return dup}
const o=PLX[id]=Object.assign(PLX[id]||{id,v:1},{n,a:clean(a)||cityAt(ll),c,ll},x);return o};
/* Every named shop, restaurant, pharmacy, mall and sight in the area on screen, from OpenStreetMap. */
async function liveLoad(){if(!map||S.scope!=='all'||map.getZoom()<11){if(hubMsg!=='load')setHub('');return}const b=map.getBounds(),r=(v,f)=>(f(v*20)/20).toFixed(2),box=[r(b.getSouth(),Math.floor),r(b.getWest(),Math.floor),r(b.getNorth(),Math.ceil),r(b.getEast(),Math.ceil)].join(',');
if(box===liveKey)return;liveKey=box;const n=++liveN;setHub('load');
const q=`[out:json][timeout:20];(nwr["shop"]["name"](${box});nwr["amenity"~"^(restaurant|fast_food|cafe|bar|pub|biergarten|nightclub|casino|ice_cream|pharmacy|marketplace|food_court|theatre|cinema|arts_centre|events_venue|conference_centre|community_centre|coworking_space)$"]["name"](${box});nwr["tourism"~"^(attraction|museum|gallery|viewpoint|zoo|theme_park|picnic_site)$"]["name"](${box});nwr["office"]["name"](${box});nwr["leisure"~"^(stadium|nature_reserve|park)$"]["name"](${box}););out center 700;`;
{const L_=await osm(q,25000);if(n!==liveN)return;if(L_){const j={elements:L_};
j.elements.forEach(e=>{const g=e.tags,p=e.center||e,k=[g.amenity,g.tourism,g.shop,g.office,g.leisure].find(x=>KIND[x])||'',f=(g.wikimedia_commons||'').replace(/^File:/,'');addPlace('o'+e.type[0]+e.id,g.name,[g['addr:street'],g['addr:suburb']||g['addr:city']].filter(Boolean).join(', '),KIND[k]||(g.shop||g.office?'Businesses':'Places'),[p.lat,p.lon],{img:f&&!/^Category:/.test(f)?'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=500':/^https:\/\/\S+\.(jpe?g|png|webp)$/i.test(g.image||'')?clean(g.image):''})});
setHub('');shownIds='';if(S.tab==='map'&&S.scope==='all'&&!S.show&&S.mode==='st'){shownIds='x';onMove()}return}}
liveKey='';setHub('err')}
/* Search any place in the world. */
let wt,wn=0;function worldSearch(){clearTimeout(wt);const q=S.q.trim(),n=++wn;if(q.length<3)return;wt=setTimeout(async()=>{const lq=q.toLowerCase(),got=[];
try{const j=await(await fetch(`https://photon.komoot.io/api/?limit=15&lat=${S.me[0]}&lon=${S.me[1]}&q=${encodeURIComponent(q)}`)).json();j.features.forEach(f=>{const p=f.properties;got.push(addPlace('p'+p.osm_type+p.osm_id,p.name||p.street,[p.street,p.city||p.county,p.country].filter(Boolean).join(', '),KIND[p.osm_value]||'Places',[f.geometry.coordinates[1],f.geometry.coordinates[0]],{q:lq}))})}
catch(e){try{const j=await(await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=12&accept-language=en&q=${encodeURIComponent(q)}`)).json();j.forEach(r=>got.push(addPlace('p'+r.osm_type[0].toUpperCase()+r.osm_id,r.name||r.display_name.split(',')[0],r.display_name.split(', ').slice(1).filter(x=>!/^\d+$/.test(x)).slice(-3).join(', '),KIND[r.type]||KIND[r.addresstype]||'Places',[+r.lat,+r.lon],{q:lq})))}catch(_){if(n===wn)toast('Search is unreachable. Try again.')}}
if(n!==wn||S.tab!=='map'||S.scope!=='all')return;const foc=document.activeElement&&document.activeElement.id==='q';mapUI();const e=$('#q');if(foc&&e){e.focus();e.setSelectionRange(99,99)}
const L=hubList().slice(0,8);if(L.length&&map){const xs=L.map(s=>s.ll[1]),ys=L.map(s=>s.ll[0]);map.fitBounds([[Math.min(...xs),Math.min(...ys)],[Math.max(...xs),Math.max(...ys)]],{padding:50,maxZoom:13,duration:700})}else if(!L.length&&got.length===0){const r=$('#frail');if(r)r.innerHTML='<div class="fc none2">Nothing found. Check the spelling or add the city.</div>'}},500)}
/* One selected shop or place. */
let selCard=s=>{const pl=!!PLX[s.id],ord=!pl&&near(s);return `<div class="ph selph" style="${sImg(s,640,300)}">${noPic(s)}</div><div class="row sp" style="margin-top:12px"><h2 style="font-size:24px">${esc(s.n)}</h2><button class="circ" style="background:#fff" data-a="x" aria-label="Close">${ic('x',18)}</button></div><div style="margin:6px 0 0">${factLine(s)}</div>${s.w&&s.img?'<p class="mute" style="font-size:11px;margin:4px 0 0">Photo: Wikipedia</p>':''}<div class="row" style="gap:8px;margin-top:12px"><button class="btn g" style="flex:1" data-a="dir" data-live="1" data-v="${s.id}">${ic('nav',18)}Directions</button>${ord?`<button class="btn lime" style="flex:1" data-a="store" data-live="1" data-v="${s.id}">Order</button>`:''}</div>`};
/* Business map: tap any place for its distance and road route from the store. */
async function bizRoute(id){bp=id;bpR=null;S.low=false;mapSheet();const from=st(B().sid).ll,to=st(id).ll;let c=[from,to],k=Math.round(hv(from,to)*1.3),m=0;
try{const r=(await getRoutes(from,to,'car',0))[0];if(r){c=r.c;k=r.k;m=r.m}}catch(e){toast('The route could not load. Try again.')}
if(bp!==id||S.tab!=='biz'||B().tab!=='map')return;bpR={c,k,m};mapSheet();fitCoords(c)}
function bizPlace(sh){const s=st(bp);if(!s){bp=null;return}[...sh.children].forEach(c=>{if(!c.matches('.grab'))c.remove()});
sh.insertAdjacentHTML('beforeend',`<div class="row" style="gap:12px"><span class="navph ph" style="${sImg(s,200,200)}">${noPic(s)}</span><div style="flex:1;min-width:0"><h2 style="font-size:20px">${esc(s.n)}</h2><div class="sm mute">${esc(placeLine(s))}</div></div><button class="circ" data-bpx aria-label="Close">${ic('x',18)}</button></div><div class="row sp" style="margin-top:14px"><span class="mute">From your store</span><b>${bpR?kmF(bpR.k)+(bpR.m?' · '+dur(bpR.m):''):'Finding route…'}</b></div>`);
if(bpR)(bpR.m?drawRoute:dashLine)(bpR.c)}
document.addEventListener('click',ev=>{if(!ev.target.closest('[data-bpx]'))return;bp=bpR=null;mapSheet()});
/* Flick or tap the notch. On the store map: cards only, search, then the full list. */
let gd=null;const SN=['low','peek','full'];
function snapStep(dir,far){const sh=$('#mapui .sh');if(!sh)return;const from=sh.offsetHeight,lst=S.tab==='map'&&S.mode==='st'&&!S.show;
if(lst){const i=SN.indexOf(S.snap);S.snap=dir?SN[Math.max(0,Math.min(2,i+dir*(far?2:1)))]:i===1?'full':'peek'}else S.low=dir?dir<0:!S.low;
mapUI();const n=$('#mapui .sh');if(!n||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const to=n.offsetHeight;n.style.cssText=`height:${from}px;max-height:none;overflow:hidden`;n.offsetHeight;n.style.transition='height .28s cubic-bezier(.2,.8,.2,1)';n.style.height=to+'px';setTimeout(()=>{if(n.isConnected){n.style.cssText=''}},300)}
document.addEventListener('pointerdown',ev=>{const g=ev.target.closest('#mapui .grab');if(!g)return;const sh=g.closest('.sh');gd={y:ev.clientY,dy:0,sh,h:sh.offsetHeight};try{g.setPointerCapture(ev.pointerId)}catch(e){}});
document.addEventListener('pointermove',ev=>{if(!gd)return;gd.dy=ev.clientY-gd.y;if(Math.abs(gd.dy)>6)gd.sh.style.cssText=`height:${Math.max(110,Math.min(innerHeight*.78,gd.h-gd.dy))}px;max-height:none;overflow:hidden`});
document.addEventListener('pointerup',()=>{if(!gd)return;const d=gd.dy;gd=null;snapStep(Math.abs(d)<8?0:d<0?1:-1,Math.abs(d)>260)});
document.addEventListener('pointercancel',()=>{if(gd){gd.sh.style.cssText='';gd=null}});
document.addEventListener('click',ev=>{if(ev.detail===0&&ev.target.closest('#mapui .grab'))snapStep(0)});
document.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.matches&&ev.target.matches('.fc[data-a]'))ev.target.click()});
