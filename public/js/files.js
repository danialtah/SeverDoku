// File names: the ten most populous cities in each state from the supplied list, plus three
// picked at random (seed 2026). No name repeats. Crude names and the show's own file names are left out.
export const FILES = [
  // Alabama
  'Huntsville', 'Birmingham', 'Montgomery', 'Mobile', 'Tuscaloosa', 'Auburn', 'Dothan', 'Decatur', 'Florence', 'Phenix City', 'Fort Payne', 'Cullman', 'Chickasaw',
  // Alaska
  'Anchorage', 'Fairbanks', 'Juneau', 'Sitka', 'Ketchikan', 'Palmer', 'Kodiak', 'Homer', 'Valdez', 'Nome', 'Cordova', 'Seward', 'Haines',
  // Arizona
  'Phoenix', 'Tucson', 'Mesa', 'Chandler', 'Glendale', 'Scottsdale', 'Tempe', 'Yuma', 'Avondale', 'Flagstaff', 'Clifton', 'Globe', 'Ajo',
  // Arkansas
  'Little Rock', 'Fayetteville', 'Fort Smith', 'Jonesboro', 'Rogers', 'North Little Rock', 'Conway', 'Pine Bluff', 'Hot Springs', 'Benton', 'Arkadelphia', 'Hope', 'Crossett',
  // California
  'Los Angeles', 'San Diego', 'San Jose', 'San Francisco', 'Fresno', 'Sacramento', 'Long Beach', 'Oakland', 'Bakersfield', 'Anaheim', 'Costa Mesa', 'Garden Grove', 'Whittier',
  // Colorado
  'Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Westminster', 'Pueblo', 'Boulder', 'Greeley', 'Longmont', 'Loveland', 'Englewood', 'Littleton', 'Steamboat Springs',
  // Connecticut
  'Bridgeport', 'Stamford', 'New Haven', 'Hartford', 'Waterbury', 'Norwalk', 'Danbury', 'New Britain', 'West Hartford', 'Greenwich', 'Derby', 'Winsted', 'Wethersfield',
  // Delaware
  'Wilmington', 'Dover', 'Newark', 'Smyrna', 'Milford', 'New Castle', 'Lewes',
  // Florida
  'Jacksonville', 'Miami', 'Tampa', 'Orlando', 'Saint Petersburg', 'Hialeah', 'Tallahassee', 'Cape Coral', 'Fort Lauderdale', 'Hollywood', 'Delray Beach', 'Fort Walton Beach', 'Palm Bay',
  // Georgia
  'Atlanta', 'Columbus', 'Augusta', 'Macon', 'Savannah', 'Athens', 'Warner Robins', 'Albany', 'Marietta', 'Valdosta', 'La Grange', 'Fort Valley', 'Rome',
  // Hawaii
  'Honolulu', 'Hilo', 'Kaneohe', 'Kahului', 'Wahiawa', 'Wailuku', 'Lahaina', 'Kapaa', 'Waimea', 'Laie', 'Honaunau', 'Kawaihae', 'Hanalei',
  // Idaho
  'Boise', 'Nampa', 'Idaho Falls', 'Caldwell', 'Pocatello', 'Coeur d’Alene', 'Twin Falls', 'Rexburg', 'Lewiston', 'Moscow', 'Kellogg', 'Bonners Ferry', 'Sun Valley',
  // Illinois
  'Chicago', 'Joliet', 'Naperville', 'Rockford', 'Elgin', 'Springfield', 'Peoria', 'Champaign', 'Waukegan', 'Cicero', 'Brookfield', 'Lincoln', 'Glen Ellyn',
  // Indiana
  'Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Bloomington', 'Hammond', 'Gary', 'Lafayette', 'Muncie', 'Terre Haute', 'Michigan City', 'Hobart', 'Geneva',
  // Iowa
  'Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Iowa City', 'West Des Moines', 'Ames', 'Waterloo', 'Council Bluffs', 'Dubuque', 'Cedar Falls', 'Keokuk', 'Charles City',
  // Kansas
  'Wichita', 'Overland Park', 'Kansas City', 'Olathe', 'Topeka', 'Lawrence', 'Shawnee', 'Manhattan', 'Salina', 'Hutchinson', 'Hays', 'Council Grove', 'Ottawa',
  // Kentucky
  'Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington', 'Richmond', 'Elizabethtown', 'Hopkinsville', 'Henderson', 'Frankfort', 'Harlan', 'Ashland', 'Danville',
  // Louisiana
  'New Orleans', 'Baton Rouge', 'Shreveport', 'Lake Charles', 'Bossier City', 'Monroe', 'Alexandria', 'Houma', 'New Iberia', 'Ruston', 'Thibodaux', 'Natchitoches', 'Gretna',
  // Maine
  'Portland', 'Bangor', 'Scarborough', 'Biddeford', 'Brunswick', 'Saco', 'Waterville', 'York', 'Kittery', 'Presque Isle', 'Boothbay Harbor', 'Farmington', 'Houlton',
  // Maryland
  'Baltimore', 'Columbia', 'Silver Spring', 'Frederick', 'Rockville', 'Towson', 'Bowie', 'Catonsville', 'Hagerstown', 'Annapolis', 'Cumberland', 'Saint Marys City', 'Hyattsville',
  // Massachusetts
  'Boston', 'Worcester', 'Cambridge', 'Lowell', 'Brockton', 'Quincy', 'Lynn', 'New Bedford', 'Fall River', 'Newton', 'Fairhaven', 'Athol', 'Dartmouth',
  // Michigan
  'Detroit', 'Grand Rapids', 'Warren', 'Ann Arbor', 'Lansing', 'Dearborn', 'Livonia', 'Flint', 'Kalamazoo', 'Royal Oak', 'Escanaba', 'Pontiac', 'Ironwood',
  // Minnesota
  'Minneapolis', 'Saint Paul', 'Rochester', 'Duluth', 'Saint Cloud', 'Mankato', 'Moorhead', 'Owatonna', 'Winona', 'Austin', 'Albert Lea', 'Faribault', 'Stillwater',
  // Mississippi
  'Jackson', 'Gulfport', 'Hattiesburg', 'Biloxi', 'Meridian', 'Tupelo', 'Starkville', 'Oxford', 'Pascagoula', 'Vicksburg', 'Laurel', 'Pass Christian', 'Grenada',
  // Missouri
  'Saint Louis', 'Independence', 'Saint Charles', 'Saint Joseph', 'Joplin', 'Florissant', 'Jefferson City', 'Cape Girardeau', 'Sedalia', 'Rolla', 'Maryville', 'Chillicothe', 'Boonville',
  // Montana
  'Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Butte', 'Helena', 'Kalispell', 'Havre', 'Anaconda', 'Miles City', 'Dillon', 'Virginia City', 'Lewistown',
  // Nebraska
  'Omaha', 'Bellevue', 'Grand Island', 'Kearney', 'Fremont', 'Hastings', 'Norfolk', 'North Platte', 'Beatrice', 'Nebraska City', 'McCook', 'Minden', 'Sidney',
  // Nevada
  'Las Vegas', 'Reno', 'North Las Vegas', 'Sparks', 'Carson City', 'Elko', 'Fallon', 'Boulder City', 'Winnemucca', 'Ely', 'Goldfield', 'Genoa',
  // New Hampshire
  'Manchester', 'Nashua', 'Concord', 'Derry', 'Salem', 'Portsmouth', 'Keene', 'Durham', 'Exeter', 'Laconia', 'Berlin', 'Franklin', 'Somersworth',
  // New Jersey
  'Jersey City', 'Paterson', 'Elizabeth', 'Lakewood', 'Edison', 'Woodbridge', 'Trenton', 'Camden', 'Passaic', 'Union City', 'Hoboken', 'Perth Amboy', 'Orange',
  // New Mexico
  'Albuquerque', 'Las Cruces', 'Santa Fe', 'Roswell', 'Hobbs', 'Clovis', 'Carlsbad', 'Alamogordo', 'Gallup', 'Los Alamos', 'Tucumcari', 'Deming', 'Silver City',
  // New York
  'New York City', 'Brooklyn', 'Queens', 'Bronx', 'Hempstead', 'Staten Island', 'Buffalo', 'Yonkers', 'Syracuse', 'North Hempstead', 'Batavia', 'Chautauqua', 'Johnstown',
  // North Carolina
  'Charlotte', 'Raleigh', 'Greensboro', 'Winston-Salem', 'Greenville', 'High Point', 'Asheville', 'Gastonia', 'Chapel Hill', 'Rocky Mount', 'Edenton', 'Burlington', 'Boone',
  // North Dakota
  'Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'Williston', 'Mandan', 'Jamestown', 'Wahpeton', 'Devils Lake', 'Valley City', 'Rugby',
  // Ohio
  'Cleveland', 'Cincinnati', 'Toledo', 'Akron', 'Dayton', 'Parma', 'Canton', 'Lorain', 'Hamilton', 'Youngstown', 'Urbana', 'Milan', 'Defiance',
  // Oklahoma
  'Oklahoma City', 'Tulsa', 'Norman', 'Edmond', 'Lawton', 'Moore', 'Midwest City', 'Enid', 'Muskogee', 'Bartlesville', 'Pryor', 'Tahlequah', 'Woodward',
  // Oregon
  'Eugene', 'Hillsboro', 'Beaverton', 'Bend', 'Medford', 'Corvallis', 'Redmond', 'Lake Oswego', 'Grants Pass', 'Oregon City', 'Ontario', 'The Dalles', 'Seaside',
  // Pennsylvania
  'Philadelphia', 'Pittsburgh', 'Allentown', 'Reading', 'Erie', 'Scranton', 'Bethlehem', 'Lancaster', 'Harrisburg', 'Altoona', 'Pottstown', 'Swarthmore', 'Monroeville',
  // Rhode Island
  'Providence', 'Warwick', 'Cranston', 'Pawtucket', 'East Providence', 'Woonsocket', 'South Kingstown', 'North Kingstown', 'Newport', 'Westerly', 'Tiverton', 'Central Falls', 'Barrington',
  // South Carolina
  'Charleston', 'Mount Pleasant', 'Rock Hill', 'Sumter', 'Spartanburg', 'Myrtle Beach', 'Aiken', 'Anderson', 'Greenwood', 'Hartsville', 'Union', 'Orangeburg', 'Gaffney',
  // South Dakota
  'Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown', 'Mitchell', 'Yankton', 'Pierre', 'Huron', 'Spearfish', 'Sturgis', 'Deadwood', 'Milbank',
  // Tennessee
  'Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville', 'Murfreesboro', 'Johnson City', 'Kingsport', 'Gallatin', 'Cookeville', 'Greeneville', 'Elizabethton', 'Gatlinburg',
  // Texas
  'Houston', 'San Antonio', 'Dallas', 'Fort Worth', 'El Paso', 'Arlington', 'Corpus Christi', 'Plano', 'Laredo', 'Lubbock', 'Freeport', 'Harlingen', 'Pecos',
  // Utah
  'Salt Lake City', 'Provo', 'Orem', 'Saint George', 'Ogden', 'Layton', 'Lehi', 'Murray', 'Bountiful', 'Logan', 'Green River', 'Monticello', 'Heber City',
  // Vermont
  'Essex', 'Rutland', 'Bennington', 'Brattleboro', 'Middlebury', 'Saint Albans', 'Montpelier', 'Winooski', 'Barre', 'Saint Johnsbury', 'Bellows Falls', 'Plymouth', 'Sharon',
  // Virginia
  'Virginia Beach', 'Chesapeake', 'Newport News', 'Hampton', 'Roanoke', 'Suffolk', 'Lynchburg', 'Reston', 'Charlottesville', 'Manassas', 'Bristol', 'Staunton', 'Abingdon',
  // Washington
  'Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Kennewick', 'Renton', 'Yakima', 'Everett', 'Pasco', 'Bellingham', 'Richland', 'Coupeville', 'Kelso',
  // West Virginia
  'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling', 'Weirton', 'Fairmont', 'Martinsburg', 'Beckley', 'Clarksburg', 'South Charleston', 'New Martinsville', 'Buckhannon', 'Bluefield',
  // Wisconsin
  'Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine', 'Appleton', 'Waukesha', 'Eau Claire', 'Oshkosh', 'Janesville', 'Belmont', 'Sturgeon Bay', 'Portage',
  // Wyoming
  'Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Rock Springs', 'Sheridan', 'Evanston', 'Riverton', 'Cody', 'Rawlins', 'Lander', 'Worland', 'Thermopolis',
];
