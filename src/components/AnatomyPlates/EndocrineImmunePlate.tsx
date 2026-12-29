import React, { useEffect, useState } from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

type EndocrinePlateMode = 'lymph' | 'gland' | 'repro-f' | 'repro-m';

const ENDOCRINE_IMMUNE_PINS: AtlasPin[] = [
  {
    id: 'lymphnode',
    label: 'Lymphknoten (Querschnitt)',
    latin: 'Nodus lymphoideus',
    color: '#22c55e',
    x: 30,
    y: 49,
    desc: {
      grundschule: 'Lymphknoten sind kleine bohnenförmige Filterstationen entlang der Lymphbahnen im ganzen Körper. Sie prüfen die vorbeifließende Gewebeflüssigkeit (Lymphe) gründlich auf Bakterien, Viren und Zellreste. Werden Eindringlinge entdeckt, vermehren sich darin blitzschnell Abwehrzellen – deshalb schwellen Lymphknoten am Hals bei einer Erkältung manchmal tastbar an.',
      matura: 'Jeder Lymphknoten ist von einer Bindegewebskapsel umgeben und filtert die durch mehrere zuführende Gefäße einströmende Lymphe. Im Inneren liegen dicht gepackt zwei Zellzonen: außen kugelige Follikel mit B-Lymphozyten (Antikörperbildung) und dazwischen ein Bereich mit T-Lymphozyten (Zellabwehr). Über das Hilum verlässt die gereinigte Lymphe den Knoten meist durch ein einzelnes abführendes Gefäß.',
      uni: 'Die einströmende Lymphe passiert über mehrere Vasa afferentia den Randsinus (Makrophagen), Intermediärsinus und Marksinus, bevor sie über meist ein Vas efferens am Hilum abfließt. Die Rinde beherbergt B-Zell-Follikel, der Parakortex T-Lymphozyten und hochendotheliale Venolen (HEV) für den gerichteten Eintritt rezirkulierender Lymphozyten aus dem Blut, während die Markstränge Plasmazellen enthalten.'
    }
  },
  {
    id: 'follicles',
    label: 'B-Zell-Follikel & Keimzentrum',
    latin: 'Folliculi lymphoidei',
    color: '#38bdf8',
    x: 28,
    y: 30,
    desc: {
      grundschule: 'In diesen kleinen runden Kammern am Rand des Lymphknotens sitzen spezialisierte Abwehrzellen, die genau passende Antikörper herstellen. Sobald ein unbekannter Erreger gemeldet wird, teilen sie sich hier besonders rasch und entwickeln noch bessere Treffer-Abwehrstoffe. Ein Teil bleibt anschließend als Gedächtniszellen erhalten, damit derselbe Keim beim nächsten Mal sofort erkannt wird.',
      matura: 'Lymphfollikel sind die zentralen Orte der B-Zell-Reifung im Lymphknoten. Nach dem Kontakt mit einem passenden Antigen entsteht in ihrem Inneren ein helles Keimzentrum, in dem sich B-Zellen stark vermehren und gezielt auf den jeweiligen Erreger optimieren. Daraus gehen sowohl kurzlebige Plasmazellen (Massenproduktion von Antikörpern) als auch langlebige Gedächtniszellen hervor.',
      uni: 'In den Sekundärfollikeln erfolgt die T-Zell-abhängige (CD4⁺-Tfh-Zellen) Keimzentrumsreaktion in dunkler Zone (rasche Proliferation und somatische Hypermutation) und heller Zone (Affinitätsselektion über follikuläre dendritische Zellen, FDC). Nach erfolgreichem Klassenwechsel (z. B. IgM → IgG, IgA oder IgE) differenzieren die Klone zu Plasmazellen oder Gedächtnis-B-Zellen.'
    }
  },
  {
    id: 'thyroid',
    label: 'Schilddrüse',
    latin: 'Glandula thyroidea',
    color: '#fb7185',
    x: 76,
    y: 22,
    desc: {
      grundschule: 'Die kleine schmetterlingsförmige Schilddrüse liegt vorne am Hals direkt unter dem Kehlkopf. Sie gibt wichtige Botenstoffe (Hormone) ins Blut ab, die wie ein feines Gaspedal das Tempo deines Körpers regeln: Wie schnell dein Herz schlägt, wie warm dir ist und wie viel Energie deine Zellen verbrauchen. Für ihre Arbeit benötigt sie kleine Mengen Jod aus der Nahrung.',
      matura: 'Die Schilddrüse produziert zwei wichtige Hormongruppen: Die jodhaltigen Hormone T₃ (Trijodthyronin) und T₄ (Thyroxin) steigern den Grundumsatz, die Körperwärme und die Entwicklung des Nervensystems, während Calcitonin den Kalziumspiegel im Blut leicht senkt. Ihre Aktivität wird über einen genauen Regelkreis zwischen Gehirn (Hypothalamus/Hypophyse) und Schilddrüse konstant gehalten.',
      uni: 'Follikulare Epithelzellen (Thyreozyten) synthetisieren mithilfe von Thyreoperoxidase (TPO) und Jodid aus Thyreoglobulin die Hormone T₄ und T₃, gesteuert durch hypophysäres TSH (TRH-TSH-Schilddrüsen-Achse mit negativer Rückkopplung). Parafollikuläre C-Zellen sezernieren kalziumabhängig Calcitonin als Gegenspieler zum Parathormon der Nebenschilddrüsen.'
    }
  },
  {
    id: 'thymus',
    label: 'Thymus',
    latin: 'Thymus',
    color: '#f59e0b',
    x: 76,
    y: 52,
    desc: {
      grundschule: 'Der Thymus liegt geschützt hinter deinem Brustbein und ist vor allem in der Kindheit und Jugend besonders groß und aktiv. In diesem Reifungsorgan lernen junge Abwehrzellen (T-Zellen), fremde Krankheitserreger zuverlässig von deinen eigenen gesunden Körperzellen zu unterscheiden. Später im Erwachsenenalter bildet sich das Organ langsam zurück, weil ein großer Vorrat an geschulten Zellen bereits bereitsteht.',
      matura: 'Der Thymus zählt zu den primären lymphatischen Organen: Hier reifen aus dem Knochenmark eingewanderte Vorläuferzellen zu funktionsfähigen T-Lymphozyten heran. Dabei findet eine strenge Qualitätskontrolle statt — Zellen, die körpereigenes Gewebe angreifen würden, werden gezielt aussortiert, um Autoimmunerkrankungen zu verhindern. Nach der Pubertät wird sein Gewebe schrittweise durch Fettgewebe ersetzt (physiologische Involution).',
      uni: 'In der Thymusrinde (Kortex) erfolgt die positive Selektion (Erkennung körpereigener MHC-Moleküle durch doppelt-positive CD4⁺/CD8⁺-Thymozyten); im Mark (Medulla) sorgt die negative Selektion unter Beteiligung des Transkriptionsfaktors AIRE (Expression gewebespezifischer Selbstantigene durch mTECs) für zentrale Selbsttoleranz. Die Blut-Thymus-Schranke in der Rinde schützt ungeschulte Thymozyten vor verfrühtem Fremdantigenkontakt.'
    }
  },
  {
    id: 'spleen',
    label: 'Milz',
    latin: 'Splen (Lien)',
    color: '#a855f7',
    x: 65,
    y: 81,
    desc: {
      grundschule: 'Die Milz sitzt gut geschützt links unter dem Rippenbogen und arbeitet wie ein großer, feinporiger Blutfilter. Sie fischt alte oder verformte rote Blutkörperchen aus dem Kreislauf heraus, damit ihre wertvollen Eisenbausteine wiederverwendet werden können. Gleichzeitig überprüft sie das gesamte Blut auf Erreger und speichert eine Reserve an Abwehrzellen und Blutplättchen.',
      matura: 'Als größtes sekundäres lymphatisches Organ besteht die Milz aus zwei funktionell getrennten Bereichen: Die rote Pulpa baut gealterte rote Blutkörperchen nach rund 120 Tagen ab (Blutmauserung) und speichert Thrombozyten; die weiße Pulpa beherbergt B- und T-Lymphozyten zur Immunabwehr gegen im Blut kreisende Keime. Wegen ihrer starken Durchblutung ist die Milz besonders wichtig gegen bekapselte Bakterien.',
      uni: 'Die rote Pulpa besteht aus Milzsinus und Billroth-Strängen (offener und geschlossener Kreislauf), in denen Makrophagen unelastische Erythrozyten eliminieren. Die weiße Pulpa gliedert sich in periarterioläre lymphatische Scheiden (PALS, T-Zell-Zone) und Malpighi-Körperchen (B-Zell-Follikel) sowie eine Marginalzone. Nach Splenektomie steigt das Risiko schwerer Infektionen durch bekapselte Erreger (z. B. Pneumokokken, Meningokokken, Haemophilus influenzae — OPSI-Syndrom).'
    }
  },
  {
    id: 'adrenal',
    label: 'Nebenniere (Rinde & Mark)',
    latin: 'Glandula suprarenalis',
    color: '#eab308',
    x: 86,
    y: 81,
    desc: {
      grundschule: 'Die beiden kleinen Nebennieren sitzen wie dreieckige Mützen oben auf den Nieren. Trotz ihrer geringen Größe stellen sie lebenswichtige Hormone her: Ihr innerer Teil schüttet bei Aufregung blitzschnell Adrenalin aus, damit dein Herz schneller schlägt und du sofort hellwach bist. Die äußere Schicht regelt unter anderem deinen Wasser- und Salzhaushalt sowie deinen Umgang mit Stress.',
      matura: 'Die Nebenniere besteht aus zwei völlig unterschiedlich aufgebauten Drüsen in einem Organ: Die äußere Nebennierenrinde bildet Steroidhormone — Aldosteron (Salz-/Wasserhaushalt), Cortisol (Stoffwechsel & Stressantwort) und Vorstufen männlicher Geschlechtshormone. Das innere Nebennierenmark gibt bei Belastung sofort die Stresshormone Adrenalin (~80 %) und Noradrenalin (~20 %) ins Blut ab.',
      uni: 'Histologisch gliedert sich die Rinde (mesodermal) in drei Zonen (Merkfolge GFR): Zona glomerulosa (Mineralokortikoide / Aldosteron, RAAS-reguliert), Zona fasciculata (Glukokortikoide / Cortisol, ACTH-reguliert) und Zona reticularis (Androgene). Das Mark (ektodermal, Neuralleiste) entspricht einem modifizierten sympathischen Ganglion mit chromaffinen Zellen, die Katecholamine über präganglionäre cholinerge Stimulation direkt ins Blut sezernieren.'
    }
  }
];

const REPRO_F_PINS: AtlasPin[] = [
  {
    id: 'uterus',
    label: 'Gebärmutter (Corpus & Fundus)',
    latin: 'Uterus',
    color: '#e11d48',
    x: 52,
    y: 40,
    desc: {
      grundschule: 'Die Gebärmutter ist ein kräftiger, birnenförmiger Muskelbeutel im Inneren des kleinen Beckens. Sie kann sich enorm dehnen, damit ein ungeborenes Kind darin sicher geschützt heranwachsen kann. Ihre weiche Innenschleimhaut baut sich jeden Monat neu auf, um für eine mögliche Einnistung bereit zu sein.',
      matura: 'Der Uterus gliedert sich in oberen Boden (Fundus), Körper (Corpus), Engstelle (Isthmus) und Hals (Cervix). Seine dicke Wand besteht außen aus einer dreischichtigen glatten Muskulatur (Myometrium), die während der Geburt die Wehen erzeugt. Innen kleidet die zyklusabhängige Gebärmutterschleimhaut (Endometrium) die Höhle aus; bleibt eine Befruchtung aus, wird ihre oberste Schicht während der Menstruation abgestoßen.',
      uni: 'Histologisch unterteilt sich das Endometrium in das zyklisch abgestoßene Stratum functionale (mit hormonabhängigen Spiralarterien) und das regenerierende Stratum basale. Die Gefäßversorgung erfolgt primär über die geschlängelte A. uterina (Ast der A. iliaca interna). Durch kräftige Bandapparate (Ligg. sacrouterina, Ligg. cardinalia, Lig. teres uteri) wird der Uterus physiologisch in Anteversio-Anteflexio über der Harnblase gehalten.'
    }
  },
  {
    id: 'tube',
    label: 'Eileiter & Fimbrien',
    latin: 'Tuba uterina',
    color: '#f472b6',
    x: 34,
    y: 34,
    desc: {
      grundschule: 'Die beiden Eileiter sind feine, geschwungene Verbindungsgänge zwischen den Eierstöcken und der Gebärmutter. Am äußeren Ende tragen sie zarte Fransen (Fimbrien), die sich beim Eisprung sanft über den Eierstock legen und die Eizelle auffangen. Winzige Flimmerhärchen im Inneren bewegen sie anschließend sicher in Richtung Gebärmutter weiter.',
      matura: 'Die rund 10–12 cm langen Eileiter (Tubae uterinae) fangen die beim Eisprung freigesetzte Eizelle über ihren gefransten Trichter (Infundibulum mit Fimbrien) auf. Im weiten mittleren Abschnitt (Ampulla) findet bei einer Befruchtung in der Regel das Zusammentreffen von Eizelle und Samenzelle statt. Anschließend befördern koordinierter Flimmerhärchenschlag und feine Muskelwellen den entstehenden Embryo in etwa 4–5 Tagen in die Gebärmutter.',
      uni: 'Anatomisch unterscheidet man Infundibulum, Ampulla, Isthmus und Pars uterina. Die einschichtig-hochprismatische Schleimhaut bildet ein dichtes Labyrinth aus Falten mit Kinozilien-tragenden Zellen (Schlagrichtung uteruswärts, östrogengefördert) und sekretorischen Zellen (Nährflüssigkeit). Entzündliche Verklebungen der Fimbrien oder gestörter Transport erhöhen das Risiko einer Eileiterschwangerschaft (Tubargravidität).'
    }
  },
  {
    id: 'ovary',
    label: 'Eierstock',
    latin: 'Ovarium',
    color: '#d97706',
    x: 72,
    y: 30,
    desc: {
      grundschule: 'Die beiden mandelförmigen Eierstöcke liegen rechts und links im kleinen Becken. In ihnen reifen im weiblichen Zyklus Eizellen heran, und sie produzieren wichtige Botenstoffe (Hormone) wie Östrogen und Progesteron. Diese Hormone steuern den monatlichen Zyklus und viele Veränderungen ab der Pubertät.',
      matura: 'Das Ovar erfüllt eine zweifache Aufgabe: Zum einen reifen in seiner Rinde unter hormoneller Steuerung Follikel mit Eizellen heran, bis etwa in der Zyklusmitte ein sprungreifer Follikel platzt (Eisprung / Ovulation). Zum anderen bildet es die weiblichen Geschlechtshormone Östrogen (vor allem in der ersten Zyklushälfte) und nach dem Eisprung im Gelbkörper (Corpus luteum) Progesteron zur Vorbereitung der Gebärmutterschleimhaut.',
      uni: 'Die Follikulogenese durchläuft Primordial-, Primär-, Sekundär-, Tertiär- und Graaf-Follikel unter Kontrolle der Hypothalamus-Hypophysen-Ovar-Achse (GnRH, FSH, LH-Peak zur Ovulation). Nach der Zwei-Zell-Zwei-Gonadotropin-Theorie bilden Theka-interna-Zellen (LH) Androgene, die Granulosazellen (FSH) mittels Aromatase zu Östradiol umwandeln. Postovulatorisch entsteht das progesteronproduzierende Corpus luteum.'
    }
  },
  {
    id: 'bladder-f',
    label: 'Harnblase (vorne)',
    latin: 'Vesica urinaria',
    color: '#38bdf8',
    x: 51,
    y: 57,
    desc: {
      grundschule: 'Die dehnbare Harnblase liegt direkt vorne vor der Gebärmutter hinter dem Schambein. Sie sammelt den Urin aus den beiden Nieren, bis er über die kurze Harnröhre abgegeben wird. Auf dieser Übersichtsdarstellung ist sie leicht durchsichtig gezeigt, damit die dahinter liegende Gebärmutter gut sichtbar bleibt.',
      matura: 'Die Harnblase (Vesica urinaria) liegt unmittelbar vor dem Uterus und hinter der Schambeinfuge (Symphyse). Bei zunehmender Füllung wölbt sie sich nach oben und schiebt die Gebärmutter leicht nach hinten; umgekehrt spüren Schwangere durch die wachsende Gebärmutter häufig einen stärkeren Harndrang. Ihre dicke Muskelschicht arbeitet mit den Schließmuskeln des Beckenbodens eng zusammen.',
      uni: 'In der weiblichen Beckentopografie folgen von ventral nach dorsal: Symphyse, Spatium retropubicum (Retzius), Vesica urinaria, Uterus/Vagina (dazwischen Excavatio vesicouterina), Excavatio rectouterina (Douglas-Raum) und Rektum. Der Douglas-Raum bildet den tiefsten Punkt der Bauchhöhle im Stehen und ist daher diagnostisch bedeutsam bei freier Flüssigkeit.'
    }
  },
  {
    id: 'cervix',
    label: 'Gebärmutterhals & Vagina',
    latin: 'Cervix uteri & Vagina',
    color: '#c084fc',
    x: 50,
    y: 74,
    desc: {
      grundschule: 'Der Gebärmutterhals bildet den schützenden unteren Eingang zur Gebärmutter und hält diese sicher verschlossen. Ein feiner Schleimpfropf verhindert im Alltag, dass Bakterien nach oben wandern können. Daran schließt sich nach unten die sehr dehnbare Scheide (Vagina) an, die eine schützende Abwehrflora besitzt und bei einer Geburt als Geburtskanal dient.',
      matura: 'Die Cervix uteri ragt mit dem Muttermund zapfenförmig in die Vagina hinein. Ihr Schleim verändert sich im Zyklus: Rund um den Eisprung wird er dünnflüssig und durchlässig für Spermien, sonst bildet er eine dichte Schutzbarriere gegen Keime. Die rund 8–10 cm lange Vagina besteht aus einer elastischen Muskelwand mit unverhornter Schleimhaut, in der nützliche Milchsäurebakterien ein saures Schutzmilieu aufrechterhalten.',
      uni: 'An der Portio vaginalis cervicis grenzt das einschichtige schleimbildende Zylinderepithel des Zervikalkanals an das mehrschichtige unverhornte Plattenepithel der Ektozervix; diese hormonell verschiebliche Transformationszone ist Prädilektionsort für dysplastische Veränderungen (Krebsvorsorge/Pap-Abstrich). In der Vagina bauen Laktobazillen (Döderlein-Flora) östrogenabhängig gespeichertes Glykogen zu Laktat ab (pH ~3,8–4,5).'
    }
  }
];

const REPRO_M_PINS: AtlasPin[] = [
  {
    id: 'bladder-m',
    label: 'Harnblase',
    latin: 'Vesica urinaria',
    color: '#38bdf8',
    x: 43,
    y: 38,
    desc: {
      grundschule: 'Die Harnblase sitzt im kleinen Becken direkt über der Prostata und sammelt den Urin, den die Nieren über beide Harnleiter liefern. Ihre muskulöse Wand kann sich erstaunlich weit dehnen, ohne dass du ständig zur Toilette musst. Erst wenn sie gut gefüllt ist, senden feine Dehnungsfühler das Signal zum Entleeren an dein Gehirn.',
      matura: 'Die Vesica urinaria speichert beim Erwachsenen bequem rund 300–500 ml Urin. Beim Mann sitzt sie unmittelbar auf der Prostata, wodurch beide Systeme anatomisch eng benachbart sind: Eine vergrößerte Prostata kann daher die direkt hindurchziehende Harnröhre einengen und das Wasserlassen erschweren. Innen kleidet dehnbares, wasserdichtes Übergangsepithel (Urothel) die gesamte Blasenwand aus.',
      uni: 'Der dreischichtig verflochtene M. detrusor vesicae wird parasympathisch (S2–S4, Nn. splanchnici pelvici) zur Miktion aktiviert und sympathisch (Th11–L2) gehemmt. Am glattwandigen Trigonum vesicae am Blasenboden liegen die beiden Ureterostien und das innere Orificium urethrae; darunter umschließt die Prostata die Pars prostatica urethrae ringförmig.'
    }
  },
  {
    id: 'prostate',
    label: 'Prostata & Bläschendrüse',
    latin: 'Prostata & Glandula vesiculosa',
    color: '#a855f7',
    x: 44,
    y: 52,
    desc: {
      grundschule: 'Direkt unter der Blase sitzt die kastaniengroße Prostata, und schräg hinter der Blase liegen die beiden kleinen Bläschendrüsen. Sie stellen gemeinsam den größten Teil der schützenden Nährflüssigkeit für die Samenzellen her. So können diese gut ernährt und geschützt auf ihren langen Weg gehen.',
      matura: 'Prostata und Bläschendrüsen sind wichtige Zusatzdrüsen des männlichen Fortpflanzungssystems. Die paarige Bläschendrüse liefert rund 65 % des Samenvolumens mit viel Fruchtzucker (Fruktose) als Energieträger für die Spermien; die Prostata steuert etwa 30 % als milchig-alkalisches Sekret bei, das die Samenzellen beweglich macht und das saure Scheidenmilieu neutralisiert.',
      uni: 'Die Prostata gliedert sich nach McNeal in periphere Zone (~70 %, Hauptlokalisation des Prostatakarzinoms), Transitionszone (Sitz der benignen Prostatahyperplasie, BPH, mit Einengung der Urethra) und zentrale Zone. Sie bildet das prostataspezifische Antigen (PSA, Serinprotease zur Ejakulatverflüssigung) und wandelt Testosteron über die 5α-Reduktase in das wirksamere Dihydrotestosteron (DHT) um.'
    }
  },
  {
    id: 'vas',
    label: 'Samenleiter',
    latin: 'Ductus deferens',
    color: '#eab308',
    x: 72,
    y: 34,
    desc: {
      grundschule: 'Der Samenleiter ist ein fester, schmaler Muskelschlauch, der die reifen Samenzellen vom Nebenhoden im Hodensack nach oben bis hinter die Harnblase transportiert. Er steigt dafür geschützt durch den Leistenkanal in das kleine Becken auf. Bei Bedarf befördert seine kräftige Muskelwand die Samenzellen in Sekundenschnelle vorwärts.',
      matura: 'Der rund 45 cm lange Ductus deferens beginnt am Nebenhodenschwanz, zieht als Teil des Samenstrangs durch den Leistenkanal (Canalis inguinalis) in den Bauchraum und legt sich schließlich über die Harnleiter bis zur Rückseite der Blase. Dort vereinigt er sich mit dem Ausführungsgang der Bläschendrüse zum kurzen Spritzkanal, der in die Harnröhre innerhalb der Prostata mündet.',
      uni: 'Aufgrund seiner extrem dicken, dreischichtigen glatten Muskulatur (innen/außen längs, mittig zirkulär) lässt sich der Ductus deferens im Samenstrang als fester, stricknadeldicker Strang tasten. Zusammen mit dem Gang der Glandula vesiculosa bildet er den Ductus ejaculatorius, der am Colliculus seminalis in die Pars prostatica urethrae mündet. Die sympathische Innervation (Plexus hypogastricus inferior) löst die rasche Transportkontraktion während der Emission aus.'
    }
  },
  {
    id: 'testis',
    label: 'Hoden & Nebenhoden',
    latin: 'Testis & Epididymis',
    color: '#22c55e',
    x: 57,
    y: 81,
    desc: {
      grundschule: 'Die beiden Hoden liegen außen geschützt im Hodensack, weil sie für die Bildung gesunder Samenzellen etwa zwei Grad kühler als der restliche Körper sein müssen. Im Inneren entstehen sowohl die winzigen Samenzellen als auch das Hormon Testosteron. Direkt hinten auf jedem Hoden sitzt wie eine kleine Kappe der Nebenhoden, in dem die Samenzellen heranreifen und gespeichert werden.',
      matura: 'In den stark gewundenen Samenkanälchen der Hoden (Tubuli seminiferi) werden ab der Pubertät kontinuierlich neue Samenzellen gebildet (Spermatogenese, Dauer etwa 64–74 Tage). Dazwischen liegende Zellen stellen das männliche Geschlechtshormon Testosteron her. Im anschließenden Nebenhoden (Epididymis) erlangen die Spermien innerhalb von etwa zwei Wochen ihre vollständige Beweglichkeit und Befruchtungsfähigkeit.',
      uni: 'Sertoli-Zellen bilden über enge Tight Junctions die Blut-Hoden-Schranke zum Schutz der haploiden Keimzellen vor dem eigenen Immunsystem und produzieren Inhibin sowie Androgen-bindendes Protein (ABP). Leydig-Zellen im Interstitium sezernieren LH-abhängig Testosteron. Das venöse Rankengeflecht (Plexus pampiniformis) kühlt das arterielle Zuflussblut nach dem Gegenstromprinzip auf optimale ~34–35 °C.'
    }
  },
  {
    id: 'urethra-m',
    label: 'Schwellkörper & Harnröhre',
    latin: 'Corpora cavernosa & Urethra',
    color: '#fb7185',
    x: 61,
    y: 58,
    desc: {
      grundschule: 'Die männliche Harnröhre zieht von der Harnblase durch die Prostata und den Penis nach draußen. Sie dient als gemeinsamer Weg für Urin und Samenzellen — doch ein eingebauter Sperrmechanismus sorgt zuverlässig dafür, dass beide niemals gleichzeitig austreten. Umgeben wird sie von einem weichen Schwellkörper, während zwei weitere kräftige Schwellkörper darüber verlaufen.',
      matura: 'Die männliche Harnröhre ist rund 20 cm lang und gliedert sich in drei Abschnitte: innerhalb der Prostata, durch den Beckenboden und schließlich durch den unteren Schwellkörper (Corpus spongiosum) des Penis. Die beiden paarigen oberen Schwellkörper (Corpora cavernosa) füllen sich bei sexueller Erregung über entspannte Arterien verstärkt mit Blut und drosseln den venösen Abfluss, sodass das Gewebe fest wird.',
      uni: 'Anatomisch unterscheidet man Pars prostatica, Pars membranacea (umgeben vom willkürlichen M. sphincter urethrae externus im Beckenboden) und Pars spongiosa (im Corpus spongiosum, das distal die Glans penis bildet). Während der Ejakulation verschließt der innere Blasenhals (α₁-adrenerg) den Rückweg in die Harnblase (Schutz vor retrograder Ejakulation). Die S-förmige Krümmung und drei physiologische Engstellen sind für eine schonende Katheterisierung wichtig.'
    }
  }
];

interface Props {
  level: KnowledgeLevel;
  defaultMode?: EndocrinePlateMode;
}

export const EndocrineImmunePlate: React.FC<Props> = ({ level, defaultMode = 'lymph' }) => {
  const [mode, setMode] = useState<EndocrinePlateMode>(defaultMode);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  const isReproF = mode === 'repro-f';
  const isReproM = mode === 'repro-m';

  return (
    <div>
      <div style={{ display: 'flex', gap: 5, marginBottom: 10, flexWrap: 'wrap' }}>
        <button type="button" className={`sim-btn ${!isReproF && !isReproM ? 'primary' : ''}`} onClick={() => setMode('lymph')}>
          Lymph &amp; Hormone
        </button>
        <button type="button" className={`sim-btn ${isReproF ? 'primary' : ''}`} onClick={() => setMode('repro-f')}>
          Fortpflanzung ♀
        </button>
        <button type="button" className={`sim-btn ${isReproM ? 'primary' : ''}`} onClick={() => setMode('repro-m')}>
          Fortpflanzung ♂
        </button>
      </div>

      {isReproF ? (
        <InteractiveAtlasPlate
          title="Weibliches Fortpflanzungssystem — Tafel"
          subtitle={{
            grundschule: 'Eierstöcke, Eileiter, Gebärmutter und Harnblase im anatomischen Überblick.',
            matura: 'Uterus, Tubae uterinae, Ovarien, Cervix & Vagina',
            uni: 'Organa genitalia feminina interna (medizinischer Scan)'
          }}
          imageFile="repro-female.jpg"
          imageAlt="Medizinische Atlas-Tafel des weiblichen Fortpflanzungssystems"
          level={level}
          pins={REPRO_F_PINS}
        />
      ) : isReproM ? (
        <InteractiveAtlasPlate
          title="Männliches Fortpflanzungssystem — Tafel"
          subtitle={{
            grundschule: 'Harnblase, Prostata, Samenleiter, Hoden und Harnröhre im Überblick.',
            matura: 'Organa genitalia masculina mit akzessorischen Drüsen & Harnröhre',
            uni: 'Organa genitalia masculina (medizinischer Scan)'
          }}
          imageFile="repro-male.jpg"
          imageAlt="Medizinische Atlas-Tafel des männlichen Fortpflanzungssystems"
          level={level}
          pins={REPRO_M_PINS}
        />
      ) : (
        <InteractiveAtlasPlate
          title="Immun- & Hormonsystem — Übersichtstafel"
          subtitle={{
            grundschule: 'Lymphknoten, Thymus, Milz, Schilddrüse und Nebenniere auf einen Blick.',
            matura: 'Lymphknoten-Aufbau, Schilddrüse, Thymus, Milz & Nebenniere',
            uni: 'Systema lymphoideum & endocrinium: primäre/sekundäre Organe'
          }}
          imageFile="endocrine-immune.jpg"
          imageAlt="Medizinische Lehrbuchtafel von Lymphknoten, Schilddrüse, Thymus, Milz und Nebenniere"
          level={level}
          pins={ENDOCRINE_IMMUNE_PINS}
        />
      )}
    </div>
  );
};
