// ===== 1. LES DONNÉES : colle ici le tableau des 182 verbes =====

  // ... tes 182 verbes ici ...
const VERBES = [
// GROUPE 1
["aflevere","afleverer","afleverede","har afleveret","livrer, remettre","Jeg afleverer bogen i morgen."],
["arbejde","arbejder","arbejdede","har arbejdet","travailler","Hun arbejder på et kontor."],
["barbere sig","barberer sig","barberede sig","har barberet sig","se raser","Han barberer sig hver morgen."],
["beslutte","beslutter","besluttede","har besluttet","décider","Vi beslutter det i dag."],
["bo","bor","boede","har boet","habiter","Jeg bor i København."],
["bygge","bygger","byggede","har bygget","construire","De bygger et hus."],
["bytte","bytter","byttede","har byttet","échanger","Kan vi bytte plads?"],
["cykle","cykler","cyklede","har/er cyklet","faire du vélo","Jeg cykler til arbejde."],
["danse","danser","dansede","har danset","danser","Børnene danser til musikken."],
["diskutere","diskuterer","diskuterede","har diskuteret","discuter","Vi diskuterer problemet."],
["drille","driller","drillede","har drillet","taquiner","Han driller sin søster."],
["dække","dækker","dækkede","har dækket","couvrir, mettre la table","Hun dækker bordet."],
["eje","ejer","ejede","har ejet","posséder","Jeg ejer en bil."],
["elske","elsker","elskede","har elsket","aimer","Jeg elsker dig."],
["feste","fester","festede","har festet","faire la fête","Vi fester i weekenden."],
["flytte","flytter","flyttede","har/er flyttet","déménager, déplacer","De flytter til Aarhus."],
["forklare","forklarer","forklarede","har forklaret","expliquer","Kan du forklare det igen?"],
["fyre","fyrer","fyrede","har fyret","licencier","Chefen fyrede ham."],
["gifte sig","gifter sig","giftede sig","har giftet sig","se marier","De gifter sig til sommer."],
["glæde sig","glæder sig","glædede sig","har glædet sig","se réjouir","Jeg glæder mig til ferien."],
["grine","griner","grinede","har grinet","rire","Alle griner ad vittigheden."],
["hade","hader","hadede","har hadet","détester","Jeg hader regnvejr."],
["handle om","handler om","handlede om","har handlet om","s'agir de","Filmen handler om kærlighed."],
["hente","henter","hentede","har hentet","aller chercher","Jeg henter børnene kl. 16."],
["huske","husker","huskede","har husket","se souvenir","Kan du huske mit navn?"],
["hygge sig","hygger sig","hyggede sig","har hygget sig","passer un moment cosy","Vi hygger os hjemme."],
["håbe","håber","håbede","har håbet","espérer","Jeg håber, du kommer."],
["invitere","inviterer","inviterede","har inviteret","inviter","Hun inviterer os til middag."],
["kigge","kigger","kiggede","har kigget","regarder","Kig på mig!"],
["klippe","klipper","klippede","har klippet","couper","Frisøren klipper mit hår."],
["koste","koster","kostede","har kostet","coûter","Hvad koster det?"],
["kysse","kysser","kyssede","har kysset","embrasser","Han kysser hende."],
["larme","larmer","larmede","har larmet","faire du bruit","Børnene larmer meget."],
["lave","laver","lavede","har lavet","faire, préparer","Jeg laver mad nu."],
["lege","leger","legede","har leget","jouer","Børnene leger i haven."],
["leje","lejer","lejede","har lejet","louer","Vi lejer en lejlighed."],
["lukke","lukker","lukkede","har lukket","fermer","Luk døren, tak."],
["lytte","lytter","lyttede","har lyttet","écouter","Lyt til læreren."],
["male","maler","malede","har malet","peindre","Hun maler et billede."],
["miste","mister","mistede","har mistet","perdre","Jeg har mistet min nøgle."],
["nå","når","nåede","har/er nået","atteindre","Jeg når ikke bussen."],
["opleve","oplever","oplevede","har oplevet","vivre, expérimenter","Vi oplevede noget sjovt."],
["pakke","pakker","pakkede","har pakket","faire sa valise","Jeg pakker min kuffert."],
["parkere","parkerer","parkerede","har parkeret","se garer","Han parkerer bilen her."],
["passe","passer","passede","har passet","garder, convenir","Hun passer børnene."],
["pleje at","plejer at","plejede at","har plejet at","avoir l'habitude de","Jeg plejer at stå tidligt op."],
["storme","stormer","stormede","har stormet","y avoir une tempête","Det stormer i dag."],
["studere","studerer","studerede","har studeret","étudier","Hun studerer dansk."],
["svare","svarer","svarede","har svaret","répondre","Svar på spørgsmålet."],
["svømme","svømmer","svømmede","har svømmet","nager","Jeg svømmer hver uge."],
["tegne","tegner","tegnede","har tegnet","dessiner","Barnet tegner en hund."],
["tjekke","tjekker","tjekkede","har tjekket","vérifier","Tjek din e-mail."],
["tordne","tordner","tordnede","har tordnet","tonner","Det tordner udenfor."],
["tro","tror","troede","har troet","croire","Jeg tror, det regner."],
["træne","træner","trænede","har trænet","s'entraîner","Han træner tre gange om ugen."],
["vare","varer","varede","har varet","durer","Filmen varer to timer."],
["varme","varmer","varmede","har varmet","chauffer","Jeg varmer suppen."],
["vaske","vasker","vaskede","har vasket","laver","Hun vasker tøj."],
["vente","venter","ventede","har ventet","attendre","Vi venter på toget."],
["vinke","vinker","vinkede","har vinket","faire signe","Barnet vinker til mor."],
["vokse","vokser","voksede","er vokset","grandir, pousser","Planterne vokser hurtigt."],
["vække","vækker","vækkede","har vækket","réveiller","Væk mig kl. 7."],
["vågne","vågner","vågnede","er vågnet","se réveiller","Jeg vågner tidligt."],
["ændre","ændrer","ændrede","har ændret","changer","Vi ændrer planen."],
["ønske","ønsker","ønskede","har ønsket","souhaiter","Hvad ønsker du dig?"],
["åbne","åbner","åbnede","har åbnet","ouvrir","Åbn vinduet, tak."],

// GROUPE 2
["bage","bager","bagte","har bagt","cuire au four","Hun bager en kage."],
["begynde","begynder","begyndte","er begyndt","commencer","Kurset begynder mandag."],
["besøge","besøger","besøgte","har besøgt","rendre visite","Vi besøger mormor."],
["betale","betaler","betalte","har betalt","payer","Jeg betaler med kort."],
["blæse","blæser","blæste","har blæst","souffler","Det blæser meget."],
["bruge","bruger","brugte","har brugt","utiliser","Jeg bruger en computer."],
["dele","deler","delte","har delt","partager","Vi deler regningen."],
["drømme","drømmer","drømte","har drømt","rêver","Jeg drømmer om ferie."],
["føde","føder","fødte","er/har født","accoucher, naître","Hun fødte en pige."],
["føle","føler","følte","har følt","ressentir","Jeg føler mig træt."],
["gemme","gemmer","gemte","har gemt","cacher, garder","Gem pengene her."],
["glemme","glemmer","glemte","har glemt","oublier","Jeg glemte min taske."],
["hilse","hilser","hilste","har hilst","saluer","Hils på Anna."],
["hælde","hælder","hældte","har hældt","verser","Hæld vand i glasset."],
["høre","hører","hørte","har hørt","entendre","Jeg hører musik."],
["kalde","kalder","kaldte","har kaldt","appeler","Hvad kalder man det?"],
["kende","kender","kendte","har kendt","connaître","Kender du ham?"],
["klæde","klæder","klædte","har klædt","habiller, aller bien","Den farve klæder dig."],
["koge","koger","kogte","har kogt","bouillir","Vandet koger nu."],
["købe","køber","købte","har købt","acheter","Jeg køber brød."],
["køre","kører","kørte","har/er kørt","conduire","Han kører bil."],
["lyse","lyser","lyste","har lyst","briller","Solen lyser."],
["lære","lærer","lærte","har lært","apprendre","Jeg lærer dansk."],
["læse","læser","læste","har læst","lire","Hun læser en bog."],
["løse","løser","løste","har løst","résoudre","Vi løser problemet."],
["låne","låner","lånte","har lånt","emprunter, prêter","Kan jeg låne din pen?"],
["møde","møder","mødte","har mødt","rencontrer","Vi møder ham i morgen."],
["rejse","rejser","rejste","har/er rejst","voyager","De rejser til Spanien."],
["råbe","råber","råbte","har råbt","crier","Råb ikke så højt!"],
["sende","sender","sendte","har sendt","envoyer","Jeg sender en besked."],
["skabe","skaber","skabte","har skabt","créer","Kunstneren skaber et værk."],
["ske","sker","skete","er sket","se passer","Hvad sker der?"],
["skynde sig","skynder sig","skyndte sig","har skyndt sig","se dépêcher","Skynd dig!"],
["smage","smager","smagte","har smagt","goûter","Suppen smager godt."],
["spise","spiser","spiste","har spist","manger","Vi spiser kl. 18."],
["søge","søger","søgte","har søgt","chercher","Han søger et job."],
["tale","taler","talte","har talt","parler","Taler du dansk?"],
["tjene","tjener","tjente","har tjent","gagner de l'argent","Hun tjener mange penge."],
["tænde","tænder","tændte","har tændt","allumer","Tænd lyset."],
["tænke","tænker","tænkte","har tænkt","penser","Jeg tænker på dig."],
["vise","viser","viste","har vist","montrer","Vis mig vejen."],

// GROUPE 3
["bede","beder","bad","har bedt","demander, prier","Må jeg bede om regningen?"],
["betyde","betyder","betød","har betydet","signifier","Hvad betyder det?"],
["bide","bider","bed","har bidt","mordre","Hunden bider ikke."],
["binde","binder","bandt","har bundet","attacher","Bind dine sko."],
["blive","bliver","blev","er blevet","devenir","Han bliver læge."],
["bringe","bringer","bragte","har bragt","apporter","Bring bogen med."],
["bryde","bryder","brød","har brudt","casser, rompre","Han brød sit løfte."],
["byde","byder","bød","har budt","offrir","Må jeg byde dig kaffe?"],
["bære","bærer","bar","har båret","porter","Hun bærer en tung taske."],
["drikke","drikker","drak","har drukket","boire","Jeg drikker kaffe."],
["dø","dør","døde","er død","mourir","Blomsten døde."],
["falde","falder","faldt","er faldet","tomber","Pas på, du falder!"],
["finde","finder","fandt","har fundet","trouver","Jeg fandt min nøgle."],
["flyve","flyver","fløj","har fløjet","voler","Fuglen flyver væk."],
["fortsætte","fortsætter","fortsatte","har/er fortsat","continuer","Vi fortsætter i morgen."],
["fortælle","fortæller","fortalte","har fortalt","raconter","Fortæl en historie."],
["fryse","fryser","frøs","har frosset","geler, avoir froid","Jeg fryser."],
["få","får","fik","har fået","recevoir","Jeg fik en gave."],
["gide","gider","gad","har gidet","avoir envie de","Jeg gider ikke."],
["give","giver","gav","har givet","donner","Giv mig bogen."],
["glide","glider","gled","er gledet","glisser","Han gled på isen."],
["gribe","griber","greb","har grebet","attraper","Grib bolden!"],
["græde","græder","græd","har grædt","pleurer","Barnet græder."],
["gøre","gør","gjorde","har gjort","faire","Hvad gør du?"],
["gå","går","gik","har/er gået","aller, marcher","Jeg går en tur."],
["have","har","havde","har haft","avoir","Jeg har en cykel."],
["hedde","hedder","hed","har heddet","s'appeler","Hvad hedder du?"],
["hjælpe","hjælper","hjalp","har hjulpet","aider","Kan du hjælpe mig?"],
["holde","holder","holdt","har holdt","tenir","Hold min hånd."],
["hænge","hænger","hang","har hængt","être suspendu","Billedet hænger på væggen."],
["jage","jager","jog","har jaget","chasser","Katten jager musen."],
["komme","kommer","kom","er kommet","venir","Kom her!"],
["kunne","kan","kunne","har kunnet","pouvoir","Jeg kan tale dansk."],
["lade","lader","lod","har ladet","laisser","Lad mig være."],
["ligge","ligger","lå","har ligget","se trouver, être couché","Bogen ligger på bordet."],
["lyde","lyder","lød","har lydt","sonner, sembler","Det lyder godt."],
["lyve","lyver","løj","har løjet","mentir","Han lyver altid."],
["lægge","lægger","lagde","har lagt","poser","Læg bogen på bordet."],
["løbe","løber","løb","har/er løbet","courir","Hun løber hver morgen."],
["måtte","må","måtte","har måttet","devoir","Jeg må gå nu."],
["nyde","nyder","nød","har nydt","profiter de","Nyd din ferie!"],
["nyse","nyser","nøs","har nyst","éternuer","Han nyser meget."],
["ride","rider","red","har redet","monter à cheval","Hun rider på en hest."],
["rive","river","rev","har revet","déchirer","Riv papiret i stykker."],
["ryge","ryger","røg","har røget","fumer","Han ryger ikke."],
["se","ser","så","har set","voir","Jeg ser en film."],
["sidde","sidder","sad","har siddet","être assis","Sid ned, tak."],
["sige","siger","sagde","har sagt","dire","Hvad sagde du?"],
["skrige","skriger","skreg","har skreget","crier, hurler","Hun skreg af frygt."],
["skrive","skriver","skrev","har skrevet","écrire","Jeg skriver en e-mail."],
["skulle","skal","skulle","har skullet","devoir","Jeg skal arbejde i morgen."],
["skyde","skyder","skød","har skudt","tirer","Han skyder efter målet."],
["skære","skærer","skar","har skåret","couper","Skær brødet."],
["slippe","slipper","slap","har sluppet","lâcher","Slip min arm!"],
["slå","slår","slog","har slået","frapper","Slå ikke!"],
["smide","smider","smed","har smidt","jeter","Smid det ud."],
["sove","sover","sov","har sovet","dormir","Barnet sover nu."],
["springe","springer","sprang","er sprunget","sauter","Han springer højt."],
["spørge","spørger","spurgte","har spurgt","demander","Må jeg spørge om noget?"],
["stige","stiger","steg","er steget","monter, augmenter","Priserne stiger."],
["stikke","stikker","stak","har stukket","piquer","Bien stak ham."],
["stjæle","stjæler","stjal","har stjålet","voler","Nogen stjal min cykel."],
["stryge","stryger","strøg","har strøget","repasser","Hun stryger skjorten."],
["stå","står","stod","har stået","être debout","Han står ved døren."],
["synes","synes","syntes","har syntes","trouver que","Jeg synes, det er godt."],
["synge","synger","sang","har sunget","chanter","Vi synger en sang."],
["sælge","sælger","solgte","har solgt","vendre","De sælger huset."],
["sætte sig","sætter sig","satte sig","har sat sig","s'asseoir","Sæt dig ned."],
["tage","tager","tog","har taget","prendre","Jeg tager bussen."],
["trække","trækker","trak","har trukket","tirer","Træk døren."],
["vide","ved","vidste","har vidst","savoir","Jeg ved det ikke."],
["ville","vil","ville","har villet","vouloir","Jeg vil gerne have kaffe."],
["vinde","vinder","vandt","har vundet","gagner","Holdet vandt kampen."],
["vælge","vælger","valgte","har valgt","choisir","Vælg en farve."],
["være","er","var","har været","être","Jeg er træt."]
];

// ===== 2. LES VARIABLES DE L'APPLICATION =====
const app = document.getElementById("app");
let indexFlash = 0;
let retournee = false;
let score = 0;
let bonneReponse = "";

// ===== 3. ÉCRAN LISTE + RECHERCHE =====
function afficherListe() {
  app.innerHTML =
    '<input placeholder="Chercher : spise, manger..." oninput="chercher(this.value)">' +
    '<div id="resultats"></div>';
  chercher("");
}

function chercher(texte) {
  texte = texte.toLowerCase();
  const trouves = VERBES.filter(v =>
    v[0].includes(texte) || v[4].toLowerCase().includes(texte)
  );
  document.getElementById("resultats").innerHTML = trouves.map(v =>
    `<div class="carte">
       <div class="verbe">at ${v[0]}</div>
       <div><b>${v[4]}</b></div>
       <div>${v[1]} · ${v[2]} · ${v[3]}</div>
       <div><i>${v[5]}</i></div>
     </div>`
  ).join("");
}

// ===== 4. ÉCRAN FLASHCARDS =====
function afficherFlash() {
  const v = VERBES[indexFlash];
  app.innerHTML = `
    <div class="carte flash" onclick="retournee=!retournee;afficherFlash()">
      ${retournee
        ? `<div class="grand">${v[4]}</div>
           <p>${v[1]} · ${v[2]} · ${v[3]}</p>
           <p><i>${v[5]}</i></p>`
        : `<div class="grand">at ${v[0]}</div>
           <p>Clique pour voir la réponse</p>`}
    </div>
    <div class="menu">
      <button onclick="suivante()">Verbe suivant →</button>
    </div>
    <p style="text-align:center">${indexFlash + 1} / ${VERBES.length}</p>`;
}

function suivante() {
  indexFlash = (indexFlash + 1) % VERBES.length;
  retournee = false;
  afficherFlash();
}

// ===== 5. ÉCRAN QUIZ =====
function afficherQuiz() {
  const v = VERBES[Math.floor(Math.random() * VERBES.length)];
  bonneReponse = v[0];

  let choix = [v];
  while (choix.length < 4) {
    const autre = VERBES[Math.floor(Math.random() * VERBES.length)];
    if (!choix.includes(autre)) choix.push(autre);
  }
  choix.sort(() => Math.random() - 0.5);

  app.innerHTML = `
    <div class="carte">
      <p>Comment dit-on en danois :</p>
      <div class="grand">${v[4]}</div>
      <p>Score : ${score}</p>
    </div>
    ${choix.map(c =>
      `<button class="choix" onclick="repondre('${c[0]}')">at ${c[0]}</button>`
    ).join("")}
    <div id="message"></div>`;
}

function repondre(choix) {
  if (choix === bonneReponse) {
    score++;
    document.getElementById("message").innerHTML =
      '<div class="carte">✅ Bravo ! ' +
      '<button onclick="afficherQuiz()">Question suivante</button></div>';
  } else {
    document.getElementById("message").innerHTML =
      `<div class="carte">❌ Non, c'était <b>at ${bonneReponse}</b>.
       <button onclick="afficherQuiz()">Continuer</button></div>`;
  }
}

// ===== 6. DÉMARRAGE =====
afficherListe();