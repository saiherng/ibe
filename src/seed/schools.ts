const list = (text: string) => text.split('|')

type SeedCollection = [title: string, description: string, schools: string[]]
type SeedDestination = [name: string, intro: string, legacySlug: string, collections: SeedCollection[]]

/** Every destination, school collection and school from the original static page. */
export const destinations: SeedDestination[] = [
['UK','Start at sixth form, go straight to a degree, or top up a diploma you already have.','uk',[
 ['Bachelor’s and master’s degrees','',list('University of Birmingham|University of Bristol|Cardiff University|Durham University|University of Edinburgh|University of Exeter|University of Glasgow|King’s College London|University of Leeds|University of Liverpool|London School of Economics|University of Manchester|Newcastle University|University of Nottingham|Queen Mary, University of London|Queen’s University Belfast|University of Sheffield|University College London|University of Warwick|University of Sunderland|City University of London|University of East Anglia')],
 ['Sixth-form colleges','For students aged 16 to 18 preparing for advanced-level qualifications.',list('CATS Cambridge|Worthgate School, Canterbury|Guildhouse School, London|Cambridge School of Visual & Performing Arts|St. Michael’s School|Bournemouth Collegiate School|Bosworth Independent College|INTO Newton|Abbey College Cambridge|Abbey College Manchester|Abbey DLD|d’Overbroeck’s|Oxford International College|Oxford Sixth Form College|Cardiff Sixth Form College')],
 ['Top-up degrees','Turn a diploma or foundation degree into a full bachelor’s.',list('UWE Bristol|Middlesex University|Coventry University|Northumbria University|London Metropolitan University|University of Huddersfield|Edinburgh Napier University|University of Sunderland|Teesside University|University of Chester|Oxford Brookes University')]]],
['USA','Enter a university directly, or begin at a community college and transfer.','us',[
 ['Universities','',list('Adelphi University|American University|Auburn University|Cleveland State University|Colorado State University|Drew University|Fairfield University|Florida International University|George Mason University|Gonzaga University|Hofstra University|Illinois State University|Johns Hopkins University|Lakeland University|Louisiana State University|Oklahoma City University|Oregon State University|Queens College (CUNY)|Saint Louis University|Suffolk University|University at Buffalo|University of Alabama at Birmingham|University of Arizona|University of Central Florida|University of Dayton|University of Illinois at Chicago|University of Kansas|University of Massachusetts Amherst|University of Massachusetts Boston|University of South Carolina|University of the Pacific|University of Utah|Utah Tech University|Virginia Wesleyan University')],
 ['Community colleges','Lower tuition, flexible schedules and a route into a four-year degree or work.',list('Berkeley College|College of San Mateo|De Anza College|El Camino College|Green River College|Mohawk Valley Community College|Ohlone College|Orange Coast College|San Jose City College|Santa Monica College|Seattle Central College|Skyline College')]]],
['Australia','Popular choices among our students, from Sydney to Perth.','australia',[
 ['Popular universities','',list('Australian National University|Curtin University|James Cook University|Macquarie University|Monash University|RMIT University|University of Adelaide|University of Canberra|University of Melbourne|University of Newcastle|University of Queensland|University of Sydney|UNSW Sydney|University of Technology Sydney|University of Western Australia|University of Wollongong|Western Sydney University')]]],
['Canada','Degree programs, and co-op programs that build in paid work.','canada',[
 ['Universities and colleges','',list('British Columbia Institute of Technology|Carleton University|Centennial College|Douglas College|Durham College|Georgian College|Langara College|Seneca College|Simon Fraser University|Toronto Metropolitan University|University of Manitoba|University of Ottawa|University of Waterloo|Wilfrid Laurier University')],
 ['Co-op programs','Classroom learning combined with periods of paid work in your field.',list('Centennial College|George Brown College|Humber College|Mohawk College|Seneca College')]]],
['New Zealand','We advise on New Zealand too. Ask a counselor which universities fit your plans.','',[]],
['Switzerland','The place to learn hospitality and culinary arts.','switzerland',[
 ['Schools','',list('Swiss Hotel Management School (SHMS)|César Ritz Colleges Switzerland|Culinary Arts Academy Switzerland')]]],
['Thailand','International study close to home, with our Bangkok office nearby.','thailand',[
 ['Universities include','',list('Rangsit University|Stamford International University|Asian Institute of Hospitality Management (AIHM)')]]],
['Singapore','A short flight away, with our Singapore office on hand.','singapore',[
 ['Schools include','',list('SIM Global Education|PSB Academy|Management Development Institute of Singapore (MDIS)')]]],
['Malaysia','Close to home, with options that include medical study.','malaysia',[
 ['Universities include','',list('Lincoln University College|International Medical University (IMU)|INTI International University')]]]]
