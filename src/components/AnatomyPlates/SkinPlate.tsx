import React from 'react';
import type { KnowledgeLevel } from '../../types/anatomy';
import { InteractiveAtlasPlate, type AtlasPin } from './InteractiveAtlasPlate';

const PINS: AtlasPin[] = [
  {
    id: 'epidermis',
    label: 'Oberhaut',
    latin: 'Epidermis',
    color: '#f59e0b',
    x: 48,
    y: 35,
    desc: {
      grundschule: 'Die Oberhaut bildet die äußerste, wasserfeste Schutzschicht deines Körpers gegen Schmutz, Reibung und Krankheitserreger. An ihrer Oberfläche trägt sie winzige verhornte Zellen, die wir täglich ganz unbemerkt abschuppen und von unten her erneuern. Gleichzeitig geben Pigmentzellen der Haut ihren individuellen Farbton und schützen vor starker Sonne.',
      matura: 'Die gefäßfreie Oberhaut (Epidermis) besteht aus mehrschichtig verhorntem Plattenepithel und erneuert sich vollständig etwa alle 28 Tage. Während sich in der tiefsten Zellschicht ständig neue Hautzellen bilden, wandern sie nach oben, lagern stabiles Keratin ein und verhornen schließlich zur schützenden Hornschicht. Melanozyten schützen die Zellkerne vor UV-Strahlung, während Langerhans-Zellen als frühe Immunwächter dienen.',
      uni: 'Die Epidermis gliedert sich von tief nach oberflächlich in Stratum basale, Stratum spinosum, Stratum granulosum, Stratum lucidum (nur Leistenhaut) und Stratum corneum. Die Ernährung erfolgt ausschließlich per Diffusion aus den Kapillarschlingen der dermalen Papillen. Desmosomen (Desmogleine) sichern den Zellverband; Störungen der Barrierefunktion (z. B. Filaggrin-Mangel) begünstigen entzündliche Dermatosen wie die atopische Dermatitis.'
    }
  },
  {
    id: 'dermis',
    label: 'Lederhaut',
    latin: 'Dermis (Corium)',
    color: '#fb7185',
    x: 24,
    y: 47,
    desc: {
      grundschule: 'Direkt unter der Oberhaut liegt die elastische und reißfeste Lederhaut. Hier verlaufen unzählige feine Blutgefäße, die die Haut ernähren und bei Wärme rot schimmern lassen, sowie die meisten Sinnesfühler für Berührung, Temperatur und Schmerz. Durch ihr dichtes Netz aus elastischen Fasern springt deine Haut nach einem Kneifen sofort wieder glatt zurück.',
      matura: 'Die Lederhaut (Dermis) besteht aus straffem, elastischem Bindegewebe voller Kollagenfasern, Blut- und Lymphgefäßen, Haarwurzeln, Drüsen und Nervenendigungen. Sie ernährt die gefäßfreie Oberhaut und verleiht der Haut sowohl Zugfestigkeit als auch Elastizität. Ihre obersten wellenförmigen Erhebungen (Papillen) verzahnen beide Schichten fest miteinander und formen an den Fingern das individuelle Fingerabdruck-Muster.',
      uni: 'Man unterscheidet das lockerer gebaute Stratum papillare (mit Meissner-Tastkörperchen und Kapillarschlingen) vom derberen, kollagen-I-reichen Stratum reticulare (mit Ruffini-Körperchen, Schweiß- und Talgdrüsen sowie Haarfollikeln). Arteriovenöse Anastomosen (Hoyer-Grosser-Organe) regulieren die periphere Durchblutung und Wärmeabgabe. Freie Nervenendigungen vermitteln Schmerz- (Nozizeptoren) und Temperaturwahrnehmung.'
    }
  },
  {
    id: 'hair',
    label: 'Haarfollikel & Talgdrüse',
    latin: 'Folliculus pili & Glandula sebacea',
    color: '#a16207',
    x: 29,
    y: 56,
    desc: {
      grundschule: 'Jedes Haar wächst aus einem kleinen eingestülpten Trichter tief in der Lederhaut heraus, dem Haarfollikel. Direkt daneben sitzt die kleine Talgdrüse und gibt ein feines, natürliches Hautfett ab. Dieses Fett legt sich wie ein hauchdünner Schutzfilm über Haar und Haut, damit sie nicht austrocknen oder spröde werden.',
      matura: 'Der Haarfollikel verankert das Haar fest in der Lederhaut und versorgt die sich teilenden Wachstumszellen an seiner Wurzel (Haarpapille) mit Blut und Nährstoffen. In den oberen Teil des Haarkanals münden meist eine oder mehrere Talgdrüsen, deren öliges Sekret (Sebum) Haut und Haar geschmeidig hält und den leicht sauren Schutzmantel unterstützt. Eine Überproduktion oder Verstopfung des Kanals kann zu Mitessern und Entzündungen führen.',
      uni: 'Der zyklische Haarwechsel gliedert sich in Anagen- (Wachstum), Katagen- (Übergang) und Telogenphase (Ruhe); Stammzellen liegen in der Wulstregion (Bulge). Talgdrüsen arbeiten holokrin (vollständiger Zellzerfall zur Sebumfreisetzung), sind androgenabhängig und fehlen an der Leistenhaut (Handflächen, Fußsohlen).'
    }
  },
  {
    id: 'arrector',
    label: 'Haarbalgmuskel',
    latin: 'Musculus arrector pili',
    color: '#ef4444',
    x: 37,
    y: 48,
    desc: {
      grundschule: 'Dieser winzige Muskel sitzt schräg zwischen der Haarwurzel und der Unterseite der Oberhaut. Wenn dir kalt ist oder du erschrickst, zieht er sich ganz von selbst zusammen und richtet das Haar steil auf – so entsteht die typische Gänsehaut. Du kannst ihn nicht mit deinem Willen steuern.',
      matura: 'Der kleine Haarbalgmuskel (M. arrector pili) besteht aus glatter Muskulatur und wird vom unwillkürlichen Nervensystem (Sympathikus) gesteuert. Bei Kälte oder starker Aufregung kontrahiert er sich und stellt das Haar auf (Piloerektion). Während dieser Reflex bei behaarten Säugetieren eine isolierende Luftschicht erzeugt, ist die Wirkung beim Menschen vor allem als Gänsehaut sichtbar.',
      uni: 'Die sympathisch-noradrenerge Innervation erfolgt über α₁-Adrenozeptoren. Bei seiner Kontraktion zieht der M. arrector pili nicht nur den Haarfollikel steiler, sondern drückt zugleich die benachbarte Talgdrüse aus und erleichtert so die Abgabe des Sebums in den Follikelkanal. Da er nicht willkürlich ansteuerbar ist, gilt er als klassischer autonomer Effektormuskel.'
    }
  },
  {
    id: 'sweat',
    label: 'Schweißdrüse',
    latin: 'Glandula sudorifera',
    color: '#38bdf8',
    x: 53,
    y: 62,
    desc: {
      grundschule: 'Die kleinen knäuelförmigen Schweißdrüsen wirken wie die eingebaute Klimaanlage deines Körpers. Wenn dir beim Spielen, Rennen oder im Sommer zu warm wird, geben sie winzige Tropfen wässrigen Schweißes durch feine Kanäle auf die Hautoberfläche ab. Verdunstet diese Flüssigkeit an der Luft, zieht sie überschüssige Wärme ab und kühlt dich angenehm herunter.',
      matura: 'Die über den gesamten Körper verteilten ekkrinen Schweißdrüsen produzieren bei Hitze oder Anstrengung täglich mehrere Liter wässriges Sekret zur Kühlung durch Verdunstungskälte. Auf dem Weg durch den langen Ausführungsgang holt die Drüse einen Teil des Salzes wieder zurück, damit der Körper nicht zu viele Mineralstoffe verliert. Zudem bildet der leicht saure Schweiß gemeinsam mit Talg den schützenden Säureschutzmantel der Haut.',
      uni: 'Ekkrine Schweißdrüsen sind unverzweigte tubulöse Knäueldrüsen, deren Endstücke an der Grenze Dermis/Subkutis liegen. Besonderheit: Obwohl sie dem Sympathikus unterstehen, erfolgt die postganglionäre Übertragung cholinerg über Acetylcholin an M₃-Rezeptoren. Der isotone Primärschweiß wird im Ausführungsgang durch NaCl-Rückresorption (ENaC/CFTR) zum hypotonen Endschweiß modifiziert.'
    }
  },
  {
    id: 'pacini',
    label: 'Vater-Pacini-Lamellenkörperchen',
    latin: 'Corpusculum lamellosum',
    color: '#facc15',
    x: 42,
    y: 64,
    desc: {
      grundschule: 'Dieses zwiebelartig geschichtete Sinneskörperchen liegt tief in der Haut und wirkt wie ein hochfeiner Vibrationsmelder. Es reagiert sofort, wenn sich ein Druck plötzlich ändert oder etwas fein brummt und zittert – etwa beim Berühren einer Lautsprechermembran oder beim Greifen eines Werkzeugs. Bleibt ein Druck völlig gleichmäßig bestehen, meldet es bald nichts mehr, damit dein Gehirn nicht unnötig abgelenkt wird.',
      matura: 'Das Vater-Pacini-Körperchen ist ein rasch adaptierender Mechanorezeptor für schnelle Druckwechsel und hochfrequente Vibrationen. Seine zwiebelschalenartig geschichtete Bindegewebskapsel filtert langsamen Dauerdruck heraus und leitet nur rasche Bewegungsänderungen an die zentrale Nervenfaser weiter. Dadurch spüren wir beispielsweise feine Vibrationen eines Handys oder Unebenheiten beim Entlanggleiten eines Stiftes über Papier.',
      uni: 'Als RA-II-Rezeptor (rapidly adapting type II) besitzt das Corpusculum lamellosum ein großes rezeptives Feld und spricht maximal auf Vibrationen von etwa 100–400 Hz an. Die konzentrischen Perineuralzell-Lamellen wirken als mechanischer Hochpassfilter: Bei konstantem Druck verschiebt sich Flüssigkeit zwischen den Schichten, sodass das zentrale Axon schnell wieder repolarisiert. Es liegt typischerweise tief in Dermis, Subkutis, Periost und Mesenterien.'
    }
  },
  {
    id: 'subcutis',
    label: 'Unterhaut (Fettgewebe)',
    latin: 'Tela subcutanea (Subcutis)',
    color: '#eab308',
    x: 56,
    y: 84,
    desc: {
      grundschule: 'Ganz unten unter der Lederhaut liegt die weiche Unterhaut aus polsterndem Fettgewebe. Sie speichert wertvolle Energie als Reserve, isoliert den Körper wie eine eingebaute Wärmedecke vor Kälte und fängt kleine Stöße sanft ab. Gleichzeitig ziehen größere Blutgefäße und Nerven sicher eingebettet durch diese Schicht zu den oberen Hautetagen.',
      matura: 'Die Unterhaut (Subcutis) verbindet die Lederhaut locker mit den darunter liegenden Muskeln und Faszien, sodass sich die Haut gut verschieben lässt. Ihre Fettläppchen dienen als langfristiger Energiespeicher, thermischer Isolator und mechanisches Schutzpolster (besonders dick etwa an Fersen und Gesäß). Zudem ist Fettgewebe ein aktives Hormonorgan, das unter anderem das Sättigungssignal Leptin abgibt.',
      uni: 'Die Tela subcutanea besteht aus läppchenartig gegliedertem univakuolärem (weißem) Fettgewebe, durchzogen von straffen bindegewebigen Haltebändern (Retinacula cutis), die das Hautrelief und die Verschieblichkeit bestimmen. Größere Gefäßplexus (Plexus subcutaneus) und Hautnerven verlaufen hier vor ihrem Aufstieg in die Dermis. Bei subkutanen Injektionen wird die gute Resorptionsfähigkeit dieser Schicht gezielt genutzt.'
    }
  }
];

export const SkinPlate: React.FC<{ level: KnowledgeLevel }> = ({ level }) => {
  return (
    <InteractiveAtlasPlate
      title="Haut — 3D-Blockansicht (Tafel)"
      subtitle={{
        grundschule: 'Oberhaut, Lederhaut, Unterhaut, Haarfollikel, Schweißdrüse und Fühler im Schnitt.',
        matura: 'Schichtenaufbau, Hautanhangsgebilde, Gefäße & Mechanorezeptoren',
        uni: 'Integumentum commune mit Adnexorganen & Nervenendigungen'
      }}
      imageFile="skin.jpg"
      imageAlt="Medizinische Lehrbuchtafel eines dreidimensionalen Haut-Querschnitts"
      level={level}
      pins={PINS}
    />
  );
};
