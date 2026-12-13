/* Rentora sample data — replace with real listings before going live */
const U=id=>`https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop`;
const IMG={
 apt:[U('1522708323590-d24dbb6b0267'),U('1560448204-e02f11c3d0e2'),U('1502672260266-1c1ef2d93688'),U('1493809842364-78817add7ffb'),U('1560185127-6ed189bf02f4'),U('1560185007-cde436f6a4d0')],
 house:[U('1600596542815-ffad4c1539a9'),U('1600585154340-be6161a56a0c'),U('1512917774080-9991f1c4c750'),U('1580587771525-78b9dba3b914'),U('1568605114967-8130f3a36994'),U('1570129477492-45c003edd2be')],
 interior:[U('1600607687939-ce8a6c25118c'),U('1600566753086-00f18fb6b3ea'),U('1600210492486-724fe5c67fb0'),U('1616486338812-3dadae4b4ace')],
 office:[U('1497366216548-37526070297c'),U('1497366811353-6870744d04b2'),U('1524758631624-e2822e304c36'),U('1568992687947-868a62a9f521')],
 shop:[U('1441986300917-64674bd600d8'),U('1567401893414-76b7b1e5a7a5'),U('1604719312566-8912e9227c6a')],
 car:[U('1552519507-da3b142c6e3d'),U('1503376780353-7e6692767b70'),U('1494976388531-d1058494cdd8'),U('1502877338535-766e1452684a'),U('1549317661-bd32c8ce0db2'),U('1555215695-3004980ad54e')],
 bike:[U('1558981403-c5f9899a28bc'),U('1568772585407-9361f9bf3a87'),U('1591637333184-19aa84b3e01f'),U('1449426468159-d96dbf08f19f')]
};
const CATS={apartment:{label:'Apartment',icon:'fa-building'},house:{label:'House',icon:'fa-house'},office:{label:'Office',icon:'fa-briefcase'},commercial:{label:'Commercial',icon:'fa-store'},car:{label:'Car',icon:'fa-car'},bike:{label:'Bike',icon:'fa-motorcycle'}};
const CITIES=['Dhaka','Rangpur','Rajshahi','Chittagong','Khulna','Sylhet'];
function L(id,title,cat,city,area,price,img,opts={}){return Object.assign({id,title,cat,city,area,price,unit:(cat==='car'||cat==='bike')?'day':'month',img,
 gallery:[img,...(IMG.interior||[])].slice(0,4),beds:3,baths:2,size:'1,250 sq ft',rating:4.8,reviews:42,featured:false,tag:'',owner:'Rentora Verified Owner',phone:'+880 1712-345678',deposit:price,
 desc:'A bright, well-maintained rental in a prime neighbourhood with easy access to schools, markets, hospitals and public transport. Verified by the Rentora team with clear terms and responsive owner support.',
 amenities:['24/7 Security','Lift & Generator','Gas & Water Supply','Parking Space','High-Speed Internet','CCTV Coverage']},opts)}
const LISTINGS=[
 L(1,'Luxury 3 BHK Apartment in Gulshan','apartment','Dhaka','Gulshan-1',65000,IMG.apt[0],{featured:true,tag:'Premium',beds:3,baths:3,size:'1,850 sq ft',rating:4.9,reviews:128}),
 L(2,'Modern Family Apartment near Dhanmondi Lake','apartment','Dhaka','Dhanmondi',45000,IMG.apt[1],{featured:true,beds:3,size:'1,420 sq ft',rating:4.8,reviews:96}),
 L(3,'Cozy 2 BHK Flat in Uttara Sector 11','apartment','Dhaka','Uttara',28000,IMG.apt[2],{beds:2,size:'980 sq ft',rating:4.6,reviews:54}),
 L(4,'Premium Duplex House with Garden','house','Dhaka','Bashundhara R/A',120000,IMG.house[0],{featured:true,tag:'Featured',beds:5,baths:4,size:'3,600 sq ft',rating:5.0,reviews:87}),
 L(5,'Elegant Villa in Baridhara Diplomatic Zone','house','Dhaka','Baridhara',180000,IMG.house[2],{beds:6,baths:5,size:'5,200 sq ft',rating:4.9,reviews:63}),
 L(6,'Furnished Studio Apartment in Banani','apartment','Dhaka','Banani',35000,IMG.apt[3],{beds:1,baths:1,size:'720 sq ft',rating:4.7,reviews:71,tag:'Furnished'}),
 L(7,'Corporate Office Space in Motijheel','office','Dhaka','Motijheel C/A',95000,IMG.office[0],{beds:0,baths:3,size:'2,400 sq ft',rating:4.8,reviews:39,amenities:['Conference Room','Reception Area','Central AC','Generator Backup','Parking for 6 Cars','24/7 Access']}),
 L(8,'Retail Shop Space in New Market Area','commercial','Dhaka','New Market',55000,IMG.shop[0],{beds:0,baths:1,size:'650 sq ft',rating:4.5,reviews:28,amenities:['High Foot Traffic','Display Frontage','Storage Room','Security Shutter','CCTV Coverage','Signboard Space']}),
];
LISTINGS.push(
 L(9,'Bright 3 BHK Apartment in Rangpur City','apartment','Rangpur','Jahaj Company Mor',18000,IMG.apt[4],{featured:true,size:'1,150 sq ft',rating:4.7,reviews:44}),
 L(10,'Family House near Rangpur Medical College','house','Rangpur','Dhap',25000,IMG.house[3],{beds:4,baths:3,size:'2,100 sq ft',rating:4.6,reviews:31}),
 L(11,'Office Space in Rangpur Press Club Area','office','Rangpur','Station Road',30000,IMG.office[1],{beds:0,size:'1,300 sq ft',rating:4.5,reviews:19}),
 L(12,'Spacious Apartment in Rajshahi Shaheb Bazar','apartment','Rajshahi','Shaheb Bazar',16000,IMG.apt[5],{featured:true,beds:3,size:'1,200 sq ft',rating:4.7,reviews:52}),
 L(13,'Garden House near Padma River','house','Rajshahi','Padma Residential',32000,IMG.house[4],{beds:4,baths:3,size:'2,600 sq ft',rating:4.8,reviews:36,tag:'River View'}),
 L(14,'Commercial Space in Rajshahi New Market','commercial','Rajshahi','New Market',22000,IMG.shop[1],{beds:0,baths:1,size:'800 sq ft',rating:4.4,reviews:17}),
 L(15,'Sea-View Apartment in Chattogram','apartment','Chittagong','Agrabad',38000,IMG.apt[1],{featured:true,size:'1,500 sq ft',rating:4.9,reviews:83,tag:'Sea View'}),
 L(16,'Modern House in Khulshi Residential Area','house','Chittagong','Khulshi',70000,IMG.house[1],{beds:5,baths:4,size:'3,200 sq ft',rating:4.8,reviews:47}),
 L(17,'Business Office in GEC Circle','office','Chittagong','GEC Circle',60000,IMG.office[2],{beds:0,baths:2,size:'1,900 sq ft',rating:4.7,reviews:26}),
 L(18,'Comfortable Apartment in Khulna Sonadanga','apartment','Khulna','Sonadanga',15000,IMG.apt[2],{beds:2,size:'1,050 sq ft',rating:4.6,reviews:38}),
 L(19,'Independent House in Khulna Khalishpur','house','Khulna','Khalishpur',22000,IMG.house[5],{beds:4,baths:2,size:'1,900 sq ft',rating:4.5,reviews:24}),
 L(20,'Tea-Garden View Apartment in Sylhet','apartment','Sylhet','Zindabazar',20000,IMG.apt[3],{featured:true,beds:3,size:'1,300 sq ft',rating:4.8,reviews:59}),
 L(21,'Premium House in Sylhet Upashahar','house','Sylhet','Upashahar',45000,IMG.house[0],{beds:5,baths:4,size:'3,000 sq ft',rating:4.9,reviews:41}),
 L(22,'Office Space in Sylhet Amberkhana','office','Sylhet','Amberkhana',28000,IMG.office[3],{beds:0,size:'1,100 sq ft',rating:4.6,reviews:21}),
 L(23,'Showroom Space in Khulna Dakbangla','commercial','Khulna','Dakbangla',35000,IMG.shop[2],{beds:0,baths:1,size:'1,000 sq ft',rating:4.5,reviews:15})
);
const vehicleAmenities=['AC & Comfort Seats','Experienced Driver Available','Fuel Policy Flexible','GPS Tracking','Free Cancellation (24h)','24/7 Roadside Support'];
LISTINGS.push(
 L(24,'Toyota Corolla Altis — Self Drive / With Driver','car','Dhaka','Gulshan Pickup',4500,IMG.car[0],{featured:true,tag:'Popular',beds:0,baths:0,size:'5 Seats • Automatic',rating:4.9,reviews:212,amenities:vehicleAmenities,gallery:[IMG.car[0],IMG.car[4],IMG.car[5],IMG.car[1]],desc:'Clean, well-maintained sedan ideal for city rides, airport transfers and family trips across Bangladesh. Daily, weekly and monthly packages available.'}),
 L(25,'Toyota Noah Microbus for Family Trips','car','Dhaka','Uttara Pickup',6500,IMG.car[4],{beds:0,baths:0,size:'8 Seats • Automatic',rating:4.8,reviews:164,amenities:vehicleAmenities,gallery:[IMG.car[4],IMG.car[0],IMG.car[3],IMG.car[5]],desc:'Spacious 8-seater microbus perfect for family tours, wedding events and group travel with comfortable captain seats.'}),
 L(26,'Premium SUV — Land Cruiser Style Comfort','car','Chittagong','Agrabad Pickup',12000,IMG.car[2],{beds:0,baths:0,size:'7 Seats • 4WD',rating:5.0,reviews:98,tag:'Premium',amenities:vehicleAmenities,gallery:[IMG.car[2],IMG.car[1],IMG.car[0],IMG.car[3]],desc:'Luxury SUV for VIP travel, hill tours and long highway journeys with maximum comfort and safety.'}),
 L(27,'Economy Sedan for Daily City Rental','car','Rajshahi','Shaheb Bazar Pickup',3200,IMG.car[5],{beds:0,baths:0,size:'5 Seats • Manual',rating:4.6,reviews:87,amenities:vehicleAmenities,gallery:[IMG.car[5],IMG.car[4],IMG.car[0],IMG.car[1]],desc:'Budget-friendly sedan for everyday travel, office duty and short trips around Rajshahi.'}),
 L(28,'Yamaha FZS — Sporty City Bike','bike','Dhaka','Mirpur Pickup',1200,IMG.bike[0],{featured:true,tag:'Popular',beds:0,baths:0,size:'150cc • Petrol',rating:4.8,reviews:176,amenities:['Helmet Included','Full Tank Option','GPS Tracking','Free Cancellation (24h)','24/7 Support','Valid Papers'],gallery:[IMG.bike[0],IMG.bike[1],IMG.bike[2],IMG.bike[3]],desc:'Agile and fuel-efficient 150cc bike, perfect for Dhaka city rides and weekend escapes. Valid licence required.'}),
 L(29,'Royal Enfield Style Cruiser Bike','bike','Sylhet','Zindabazar Pickup',2500,IMG.bike[1],{beds:0,baths:0,size:'350cc • Petrol',rating:4.9,reviews:92,tag:'Premium',amenities:['Helmet Included','Riding Jacket','GPS Tracking','Free Cancellation (24h)','24/7 Support','Valid Papers'],gallery:[IMG.bike[1],IMG.bike[0],IMG.bike[3],IMG.bike[2]],desc:'Classic cruiser for scenic Sylhet tea-garden roads and long comfortable rides.'}),
 L(30,'Honda CB Shine — Daily Commuter Bike','bike','Khulna','Sonadanga Pickup',900,IMG.bike[2],{beds:0,baths:0,size:'125cc • Petrol',rating:4.6,reviews:64,amenities:['Helmet Included','Fuel Efficient','GPS Tracking','Free Cancellation (24h)','24/7 Support','Valid Papers'],gallery:[IMG.bike[2],IMG.bike[3],IMG.bike[0],IMG.bike[1]],desc:'Reliable, economical commuter bike for daily use in Khulna city.'}),
 L(31,'KTM Duke Style Sports Bike','bike','Rangpur','Station Road Pickup',1800,IMG.bike[3],{beds:0,baths:0,size:'200cc • Petrol',rating:4.7,reviews:58,amenities:['Helmet Included','Riding Gloves','GPS Tracking','Free Cancellation (24h)','24/7 Support','Valid Papers'],gallery:[IMG.bike[3],IMG.bike[2],IMG.bike[1],IMG.bike[0]],desc:'Sharp, powerful sports bike for riders who love performance on open roads.'})
);
const LOCATIONS=[
 {city:'Dhaka',img:U('1449824913935-59a10b8d2000'),note:'Capital city rentals'},
 {city:'Rangpur',img:U('1477959858617-67f85cf4f1df'),note:'Northern Bangladesh'},
 {city:'Rajshahi',img:U('1519501025264-65ba15a82390'),note:'Silk city living'},
 {city:'Chittagong',img:U('1480714378408-67cf0d13bc1b'),note:'Port city homes'},
 {city:'Khulna',img:U('1444723121867-7a241cacace9'),note:'Sundarbans gateway'},
 {city:'Sylhet',img:U('1514565131-fce0801e5785'),note:'Tea garden region'}];
const TESTIMONIALS=[
 {name:'Tanvir Hasan',role:'Rented in Gulshan, Dhaka',img:'https://randomuser.me/api/portraits/men/32.jpg',text:'Rentora made finding our Gulshan apartment effortless. Verified photos, transparent rent in BDT, and the booking request took two minutes. Best rental experience in Bangladesh.'},
 {name:'Sharmin Akter',role:'Rented in Zindabazar, Sylhet',img:'https://randomuser.me/api/portraits/women/44.jpg',text:'I compared homes across Sylhet with the filters and saved my favourites. The owner responded the same day and there were no hidden charges at all.'},
 {name:'Ariful Islam',role:'Car rental, Chattogram',img:'https://randomuser.me/api/portraits/men/54.jpg',text:'Booked an SUV for a family trip to Cox’s Bazar. Clean car, professional driver, fair daily price. I now use Rentora for every trip.'},
 {name:'Nusrat Jahan',role:'Rented in Sonadanga, Khulna',img:'https://randomuser.me/api/portraits/women/68.jpg',text:'As a first-time renter I loved the clear deposit breakdown and Bangla-friendly support. The whole process felt safe and professional.'}];
const POSTS=[
 {id:1,title:'10 Things to Check Before Renting a Flat in Dhaka',cat:'Rental Guide',date:'Dec 8, 2026',read:'6 min read',img:U('1560518883-ce09059eeffa'),ex:'From gas line and lift backup to service charges — the complete checklist every Dhaka tenant should use before signing.'},
 {id:2,title:'Rent Agreement in Bangladesh: A Simple Beginner’s Guide',cat:'Legal Tips',date:'Dec 2, 2026',read:'8 min read',img:U('1450101499163-c8848c66ca85'),ex:'What a fair rent agreement should include, how deposits work, and the clauses that protect both tenant and owner.'},
 {id:3,title:'Best Areas to Live in Chattogram for Families',cat:'City Guide',date:'Nov 24, 2026',read:'5 min read',img:U('1600585152220-90363fe7e115'),ex:'Khulshi, Agrabad, Halishahar or Nasirabad? Schools, rent ranges and lifestyle compared for family living.'},
 {id:4,title:'Car Rental vs Ride-Sharing: Which Saves More in BD?',cat:'Smart Living',date:'Nov 16, 2026',read:'4 min read',img:U('1449965408869-eaa3f722e40d'),ex:'Daily car rental, monthly packages or ride-sharing apps — we break down the real monthly cost in taka.'},
 {id:5,title:'How to Make Your Rental Property Attract Good Tenants',cat:'For Owners',date:'Nov 8, 2026',read:'7 min read',img:U('1554224155-6726b3ff858f'),ex:'Pricing, photography and small upgrades that help owners rent faster at a better price.'},
 {id:6,title:'Student Housing Guide: Rangpur, Rajshahi & Khulna',cat:'Student Life',date:'Oct 30, 2026',read:'6 min read',img:U('1522202176988-66273c2fd55f'),ex:'Affordable areas near universities, mess vs flat costs, and safety tips for students living away from home.'}];
