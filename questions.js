const QUESTIONS = [
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Ärztin mit Abschluss aus einem Drittstaat möchte die Kenntnisprüfung in Mecklenburg-Vorpommern ablegen. Bei welcher Stelle stellt sie den Antrag auf Zulassung zur Prüfung?",
    "options": {
      "A": "Bei der Ärztekammer Mecklenburg-Vorpommern in Schwerin als zuständiger Prüfungsbehörde",
      "B": "Beim Bundesministerium für Gesundheit in Berlin als oberster Approbationsbehörde",
      "C": "Bei der Kassenärztlichen Vereinigung Mecklenburg-Vorpommern am künftigen Praxisort",
      "D": "Beim Landesamt für Gesundheit und Soziales (LAGuS), Landesprüfungsamt für Heilberufe"
    },
    "answer": "D",
    "explanation": "Den Antrag nimmt das Landesprüfungsamt für Heilberufe beim LAGuS entgegen und es erlässt auch den Bescheid. Die Ärztekammer ist für Termin, Einladung, Gebühren und die Durchführung zuständig. Bundesministerium und Kassenärztliche Vereinigung sind für dieses Verfahren nicht zuständig.",
    "id": 1
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling hat vom Landesprüfungsamt den Zulassungsbescheid erhalten und fragt, wen er wegen Prüfungstermin und Gebühren kontaktieren muss. Wohin verweisen Sie ihn?",
    "options": {
      "A": "An das Landesprüfungsamt beim LAGuS, das Termine und Gebührenbescheide selbst ausstellt",
      "B": "An die Approbationsbehörde seines Herkunftslandes, die den Termin nachträglich bestätigt",
      "C": "An die Ärztekammer Mecklenburg-Vorpommern, die Termin, Einladung und Gebühren abwickelt",
      "D": "An die Krankenhausverwaltung seines Arbeitgebers, die Prüfungstermine zentral vergibt"
    },
    "answer": "C",
    "explanation": "Die Ärztekammer M-V organisiert Termin, Einladung und Gebühren, die Prüfung findet bei ihr statt. Das Landesprüfungsamt bleibt für Antrag und Bescheid zuständig. Herkunftsland und Arbeitgeber haben keine Rolle bei der Terminvergabe.",
    "id": 2
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Dr. K. hat die Fachsprachenprüfung noch nicht bestanden, möchte aber schon einen Termin für die Kenntnisprüfung buchen, weil er die Prüfungsinhalte gut beherrscht. Was gilt?",
    "options": {
      "A": "Die Fachsprachenprüfung kann am selben Tag im Anschluss an die Kenntnisprüfung abgelegt werden",
      "B": "Die bestandene Fachsprachenprüfung ist Voraussetzung und muss vor der Kenntnisprüfung vorliegen",
      "C": "Die Fachsprachenprüfung ersetzt bei guten Fachkenntnissen die mündliche Prüfung vor der Kommission",
      "D": "Die Fachsprachenprüfung wird erst nach bestandener Kenntnisprüfung für die Approbation verlangt"
    },
    "answer": "B",
    "explanation": "Der Nachweis der bestandenen Fachsprachenprüfung der Ärztekammer ist laut LAGuS-Hinweisblatt vor der Kenntnisprüfung zu erbringen. Sie ersetzt die Kenntnisprüfung nicht und folgt ihr auch nicht erst danach.",
    "id": 3
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wie lange dauert die Kenntnisprüfung für einen einzelnen Prüfling nach dem Hinweisblatt des LAGuS Mecklenburg-Vorpommern?",
    "options": {
      "A": "Mindestens 60 und höchstens 90 Minuten je Prüfling",
      "B": "Genau 30 Minuten je Prüfling, unabhängig von der Zahl der Kandidaten",
      "C": "Mindestens 120 und höchstens 180 Minuten je Prüfling in zwei Teilen",
      "D": "Mindestens 45 Minuten, aber bei Bedarf bis zu 150 Minuten je Prüfling"
    },
    "answer": "A",
    "explanation": "Das Hinweisblatt nennt 60 bis 90 Minuten je Kandidat. Kürzere oder deutlich längere Zeiten entsprechen nicht dem Verfahren.",
    "id": 4
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wie viele Personen gehören der Prüfungskommission bei der ärztlichen Kenntnisprüfung an?",
    "options": {
      "A": "Zwei: ein Vertreter der Ärztekammer und ein Vertreter des Gesundheitsamtes",
      "B": "Drei: ein Vorsitzender und zwei weitere Mitglieder, vom Landesprüfungsamt bestellt",
      "C": "Fünf: ein Vorsitzender und vier Fachprüfer, die vom Prüfling vorgeschlagen werden",
      "D": "Vier: je ein Prüfer für Innere Medizin, Chirurgie, Notfallmedizin und Rechtsfragen"
    },
    "answer": "B",
    "explanation": "Die Kommission besteht aus dem Vorsitzenden und zwei Mitgliedern, die das Landesprüfungsamt bestellt. Eine Benennung durch den Prüfling ist nicht vorgesehen.",
    "id": 5
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Bis zu wie vielen Kandidaten kann eine Prüfungskommission an einem Prüfungstag gleichzeitig prüfen?",
    "options": {
      "A": "Bis zu zehn Kandidaten werden gemeinsam in einem Hörsaal geprüft",
      "B": "Es wird einzeln geprüft, eine gemeinsame Prüfung mehrerer Kandidaten ist nicht vorgesehen",
      "C": "Bis zu vier Kandidaten werden gemeinsam geprüft",
      "D": "Bis zu sechs Kandidaten werden gemeinsam, getrennt nach Herkunftsland, geprüft"
    },
    "answer": "C",
    "explanation": "Nach dem Hinweisblatt und § 37 Abs. 10 ÄApprO können bis zu vier Kandidaten gleichzeitig geprüft werden. Eine Einzelprüfung ist möglich, aber nicht vorgeschrieben.",
    "id": 6
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Nach der Prüfung fragt eine Kandidatin, welche Note sie erhalten hat. Was ist zutreffend?",
    "options": {
      "A": "Die Prüfung wird mit Noten von 1 bis 5 bewertet, bestanden ist ab Note 4",
      "B": "Es wird ein Prozentwert errechnet, bestanden ist die Prüfung ab 60 Prozent",
      "C": "Die Kommission vergibt Punkte je Fach, bestanden ist ab der Hälfte der Gesamtpunkte",
      "D": "Es werden keine Noten vergeben, das Ergebnis lautet bestanden oder nicht bestanden"
    },
    "answer": "D",
    "explanation": "Die Kenntnisprüfung kennt weder Noten noch Prozentwerte. Es gibt nur die Entscheidung bestanden oder nicht bestanden aufgrund einer Gesamtbetrachtung.",
    "id": 7
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling hat die Kenntnisprüfung nicht bestanden. Wie oft kann er sie insgesamt versuchen?",
    "options": {
      "A": "Die Prüfung ist zweimal wiederholbar, also insgesamt drei Versuche",
      "B": "Die Prüfung ist einmal wiederholbar, also insgesamt zwei Versuche",
      "C": "Die Prüfung ist beliebig oft wiederholbar, bis sie bestanden ist",
      "D": "Die Prüfung ist dreimal wiederholbar, also insgesamt vier Versuche"
    },
    "answer": "A",
    "explanation": "Das Hinweisblatt nennt zwei Wiederholungen, damit drei Versuche insgesamt. Eine unbegrenzte Wiederholung ist ausgeschlossen.",
    "id": 8
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Herr A. ist in Rostock durchgefallen und arbeitet inzwischen in einem anderen Bundesland. Wo findet die Wiederholungsprüfung in der Regel statt?",
    "options": {
      "A": "In der Regel im Bundesland des aktuellen Arbeitsortes, ohne weitere Genehmigung",
      "B": "In der Regel im Bundesland, in dem die Prüfung nicht bestanden wurde",
      "C": "In der Regel im Bundesland des Hauptwohnsitzes seiner Familie im Herkunftsland",
      "D": "In der Regel in Berlin bei einer zentralen Bundesprüfungsstelle für Wiederholer"
    },
    "answer": "B",
    "explanation": "Die Wiederholung erfolgt in der Regel im Bundesland des Nichtbestehens, den Bescheid erlässt das dortige Landesprüfungsamt. Eine zentrale Bundesstelle gibt es nicht.",
    "id": 9
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Für wen ist die Kenntnisprüfung nach § 37 ÄApprO vorgesehen?",
    "options": {
      "A": "Für Ärzte mit Abschluss aus einem EU-Staat, wenn wesentliche Unterschiede in der Ausbildung bestehen und ein Ausgleich verlangt wird",
      "B": "Für deutsche Absolventen, die ihre Approbation nach einer Berufspause erneuern möchten",
      "C": "Für Ärzte mit Abschluss aus einem Drittstaat, wenn die Gleichwertigkeit nicht gegeben oder nur mit unangemessenem Aufwand feststellbar ist",
      "D": "Für alle Fachärzte, die eine Zusatzbezeichnung der Ärztekammer neu erwerben möchten"
    },
    "answer": "C",
    "explanation": "§ 37 ÄApprO regelt die Kenntnisprüfung bei Drittstaaten-Abschlüssen. Für EU-Abschlüsse mit wesentlichen Unterschieden gilt die Eignungsprüfung nach § 36. Weiterbildung und Berufspause sind andere Verfahren.",
    "id": 10
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Arzt mit rumänischem Diplom (EU-Staat) soll wesentliche Ausbildungsunterschiede ausgleichen. Welche Prüfung kommt in Betracht?",
    "options": {
      "A": "Die Kenntnisprüfung nach § 37 ÄApprO",
      "B": "Die Fachsprachenprüfung nach § 12 BÄO",
      "C": "Das Zweite Staatsexamen nach § 28 ÄApprO",
      "D": "Die Eignungsprüfung nach § 36 ÄApprO"
    },
    "answer": "D",
    "explanation": "Die Eignungsprüfung nach § 36 betrifft EU-Abschlüsse mit wesentlichen Unterschieden. Die Kenntnisprüfung nach § 37 gilt für Drittstaaten.",
    "id": 11
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welcher Unterschied zwischen Kenntnisprüfung und Eignungsprüfung ist richtig?",
    "options": {
      "A": "Die Kenntnisprüfung betrifft Drittstaaten-Abschlüsse, die Eignungsprüfung betrifft EU-Abschlüsse mit wesentlichen Unterschieden",
      "B": "Die Kenntnisprüfung betrifft EU-Abschlüsse, die Eignungsprüfung betrifft Drittstaaten-Abschlüsse",
      "C": "Beide Prüfungen unterscheiden sich im Prüfungsort, der Inhalt ist gesetzlich identisch festgelegt und gilt für alle Abschlüsse",
      "D": "Die Kenntnisprüfung ist schriftlich, die Eignungsprüfung ist ein reiner Sprachtest der Kammer"
    },
    "answer": "A",
    "explanation": "Die Zuordnung ist nach Herkunft des Abschlusses getrennt: Drittstaat gleich § 37, EU mit wesentlichen Unterschieden gleich § 36. Eine Vertauschung ist die klassische Prüfungsfalle.",
    "id": 12
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling ist krank und möchte von der Prüfung zurücktreten, um keinen Versuch zu verlieren. Was sagt das Hinweisblatt?",
    "options": {
      "A": "Ein Rücktritt ist ohne Begründung bis zum Prüfungsbeginn formlos möglich",
      "B": "Ein Rücktritt ist nicht vorgesehen, ein Fehlen zählt als Fehlversuch",
      "C": "Ein Rücktritt ist möglich, wenn die Ärztekammer telefonisch zustimmt, ein Antrag entfällt",
      "D": "Ein Rücktritt ist auf Antrag aus wichtigem Grund möglich"
    },
    "answer": "D",
    "explanation": "Rücktritt kommt nur auf Antrag und bei wichtigem Grund in Betracht, etwa bei Krankheit. Er wird beim Landesprüfungsamt beantragt, nicht formlos bei der Kammer.",
    "id": 13
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Dr. L. hat die Kenntnisprüfung in Schleswig-Holstein beantragt und möchte zusätzlich einen Antrag in Mecklenburg-Vorpommern stellen, um schneller einen Termin zu bekommen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Das geht, weil beide Länder getrennt prüfen und Doppelanträge ausdrücklich erlaubt sind",
      "B": "Das geht nicht, denn ein Antrag in einem anderen Bundesland darf nicht gestellt sein",
      "C": "Das geht, wenn er der Behörde in M-V den zweiten Antrag schriftlich ankündigt",
      "D": "Das geht, solange der erste Termin in Schleswig-Holstein noch nicht feststeht"
    },
    "answer": "B",
    "explanation": "Eine Voraussetzung im Hinweisblatt lautet, dass kein Antrag in einem anderen Bundesland gestellt wurde. Doppelanträge dienen nicht der Terminbeschleunigung.",
    "id": 14
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Bedingung muss für einen Antrag beim LAGuS M-V zum Wohn- oder Beschäftigungsort erfüllt sein?",
    "options": {
      "A": "Beschäftigungsstelle oder Hauptwohnsitz muss in Mecklenburg-Vorpommern liegen",
      "B": "Der Hauptwohnsitz muss seit mindestens fünf Jahren in Mecklenburg-Vorpommern liegen",
      "C": "Die Beschäftigungsstelle muss ein Universitätsklinikum in Mecklenburg-Vorpommern sein",
      "D": "Ein Wohnsitz in Deutschland genügt, ein Bezug zu Mecklenburg-Vorpommern ist unnötig"
    },
    "answer": "A",
    "explanation": "Das Hinweisblatt verlangt Beschäftigungsstelle oder Hauptwohnsitz im Land. Mindestdauer oder Klinikart werden nicht vorgeschrieben.",
    "id": 15
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Kandidatin wohnt in Hamburg und hat dort weder Arbeitsstelle noch Verbindung zu M-V. Sie möchte den Antrag trotzdem in Schwerin stellen. Was ist richtig?",
    "options": {
      "A": "Der Antrag wird angenommen, weil die Länder Anträge aus ganz Deutschland gemeinsam bearbeiten",
      "B": "Der Antrag wird angenommen, wenn sie einen Prüfungstermin bei der Ärztekammer M-V nachweist",
      "C": "Der Antrag kann nicht angenommen werden, solange weder Beschäftigungsstelle noch Hauptwohnsitz in M-V liegen",
      "D": "Der Antrag wird angenommen, wenn sie die Gebühren vorab an das LAGuS überweist"
    },
    "answer": "C",
    "explanation": "Ohne Beschäftigungsstelle oder Hauptwohnsitz in M-V fehlt die örtliche Zuständigkeit des Landesprüfungsamts. Gebührenzahlung heilt das nicht.",
    "id": 16
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Fächer sind nach § 37 Abs. 5 ÄApprO Gegenstand der Kenntnisprüfung?",
    "options": {
      "A": "Innere Medizin und Chirurgie, ergänzend Psychotherapie, Sozialmedizin, medizinische Statistik und Arbeitsmedizin",
      "B": "Innere Medizin und Chirurgie, ergänzend unter anderem Notfallmedizin, Pharmakologie, Bildgebung, Strahlenschutz und Rechtsfragen",
      "C": "Allgemeinmedizin, Pädiatrie, Gynäkologie und Orthopädie als gleichgewichtete Kernfächer",
      "D": "Anatomie, Physiologie, Biochemie und Pathologie als vorklinische Grundlagenfächer"
    },
    "answer": "B",
    "explanation": "Kernfächer sind Innere Medizin und Chirurgie. Ergänzend werden Notfallmedizin, Klinische Pharmakologie, bildgebende Verfahren, Strahlenschutz und Rechtsfragen geprüft.",
    "id": 17
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wann gilt die Kenntnisprüfung nach dem Hinweisblatt als bestanden?",
    "options": {
      "A": "Wenn die Gesamtleistung trotz ihrer Mängel noch den Anforderungen genügt",
      "B": "Wenn in jedem Fach eine fehlerfreie Leistung gezeigt wurde",
      "C": "Wenn mindestens drei Viertel der gestellten Fragen richtig beantwortet wurden",
      "D": "Wenn die Patientenvorstellung besser als die Fragen in den Fächern bewertet wurde"
    },
    "answer": "A",
    "explanation": "Maßstab ist eine Gesamtbetrachtung: Bestanden ist, wenn die Leistung trotz Mängeln noch genügt. Fehlerfreiheit oder feste Quoten werden nicht verlangt.",
    "id": 18
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wie erfährt der Prüfling das Ergebnis am Prüfungstag?",
    "options": {
      "A": "Per Einschreiben der Ärztekammer innerhalb von drei Werktagen vor Ort",
      "B": "Durch einen Aushang der Ergebnisse im Gebäude der Ärztekammer am Abend",
      "C": "Durch eine E-Mail der Approbationsbehörde des Herkunftslandes am Folgetag",
      "D": "Mündlich durch den Vorsitzenden der Prüfungskommission"
    },
    "answer": "D",
    "explanation": "Das Ergebnis wird mündlich vom Vorsitzenden mitgeteilt. Der formale Bescheid kommt später vom Landesprüfungsamt.",
    "id": 19
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling will wissen, welche Behörde seinen Bescheid über Bestehen oder Nichtbestehen ausstellt. Was ist richtig?",
    "options": {
      "A": "Die Ärztekammer M-V stellt den Bescheid als Prüfungsbehörde aus",
      "B": "Der Vorsitzende der Kommission stellt den Bescheid persönlich aus",
      "C": "Das Landesprüfungsamt für Heilberufe beim LAGuS stellt den Bescheid aus",
      "D": "Das Bundesgesundheitsministerium stellt den Bescheid nach Berichtseingang aus"
    },
    "answer": "C",
    "explanation": "Das Landesprüfungsamt entscheidet per Bescheid. Die Kammer führt die Prüfung durch, der Vorsitzende teilt nur mündlich das Ergebnis mit.",
    "id": 20
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wie ist der Ablauf vor der eigentlichen Prüfung laut Hinweisblatt?",
    "options": {
      "A": "Der Prüfling zieht eine Karteikarte mit einer Diagnose und schreibt einen Aufsatz ohne Patientenkontakt",
      "B": "Ein Patient wird zugewiesen, Anamnese und Untersuchung erfolgen unter Aufsicht, danach folgt ein schriftlicher Bericht",
      "C": "Der Prüfling löst einen schriftlichen Test mit 100 Multiple-Choice-Fragen in einem Raum",
      "D": "Der Prüfling begleitet einen Tag eine Visite und berichtet am Folgetag mündlich"
    },
    "answer": "B",
    "explanation": "Vorbereitung ist die Arbeit an einem zugewiesenen Patienten mit Anamnese und Untersuchung unter Aufsicht, gefolgt vom schriftlichen Bericht.",
    "id": 21
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ihr zugewiesener Patient hat eine rheumatoide Arthritis. Wie viel Zeit steht für Anamnese und Untersuchung nach dem Hinweisblatt zur Verfügung?",
    "options": {
      "A": "Bis zu 45 Minuten",
      "B": "Bis zu 10 Minuten",
      "C": "Bis zu 60 Minuten",
      "D": "Bis zu 20 Minuten"
    },
    "answer": "D",
    "explanation": "Für Anamnese und Untersuchung unter Aufsicht nennt das Hinweisblatt bis zu 20 Minuten. Der schriftliche Bericht folgt danach.",
    "id": 22
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Bestandteile soll der schriftliche Bericht nach der Patientenuntersuchung enthalten?",
    "options": {
      "A": "Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise",
      "B": "Anamnese, Abrechnungsziffern, Therapiekosten und Entlassmanagement",
      "C": "Befundbeschreibung, Gutachten für die Krankenkasse und Hilfsmittelverordnung",
      "D": "Aufklärungsbogen, Einwilligung, Fotodokumentation und Pflegeplanung"
    },
    "answer": "A",
    "explanation": "Der Bericht umfasst Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise. Abrechnung, Gutachten und Pflegeplanung gehören nicht dazu.",
    "id": 23
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wie viel Zeit hat der Prüfling nach § 37 Abs. 4 ÄApprO für den schriftlichen Bericht?",
    "options": {
      "A": "Bis zu 90 Minuten",
      "B": "Bis zu 15 Minuten",
      "C": "Bis zu 30 Minuten",
      "D": "Bis zu 60 Minuten"
    },
    "answer": "C",
    "explanation": "Nach der Zusammenfassung zu § 37 Abs. 4 stehen bis zu 30 Minuten für den Bericht bereit, die Untersuchung dauert bis zu 20 Minuten.",
    "id": 24
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Literatur empfiehlt die Ärztekammer M-V zur Vorbereitung auf die Kenntnisprüfung?",
    "options": {
      "A": "Pschyrembel Klinisches Wörterbuch, ein Lehrbuch der Anatomie und das Deutsche Arzneibuch in der aktuellen Fassung",
      "B": "Das Bürgerliche Gesetzbuch, die Berufsordnung und die Gebührenordnung für Ärzte",
      "C": "Ein Atlas der Histologie, das Lehrbuch der Biochemie und die Röntgenverordnung",
      "D": "Herold Innere Medizin, ein Kompaktlehrbuch der Chirurgie und aktuelle Reanimationsleitlinien"
    },
    "answer": "D",
    "explanation": "Empfohlen werden Herold Innere Medizin, ein Chirurgie-Kompaktlehrbuch und aktuelle Reanimationsleitlinien.",
    "id": 25
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Ärztin arbeitet mit Berufserlaubnis nach § 10 BÄO an einer Klinik in Greifswald. Was trifft zu?",
    "options": {
      "A": "Die Berufserlaubnis ist unbefristet und gleichwertig mit der Approbation",
      "B": "Die Berufserlaubnis berechtigt zur eigenständigen Niederlassung in freier Praxis",
      "C": "Die Berufserlaubnis ist zeitlich befristet und ersetzt die Approbation nicht",
      "D": "Die Berufserlaubnis erlischt mit bestandener Fachsprachenprüfung ohne weiteres Verfahren"
    },
    "answer": "C",
    "explanation": "Die Berufserlaubnis nach § 10 BÄO ist eine befristete, beschränkte Erlaubnis zur ärztlichen Tätigkeit. Die Approbation ist die unbefristete Berufszulassung.",
    "id": 26
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Aussage über die Approbation im Unterschied zur Berufserlaubnis stimmt?",
    "options": {
      "A": "Die Approbation gilt für die Dauer der Weiterbildung am jeweiligen Haus",
      "B": "Die Approbation ist die unbefristete Zulassung zum ärztlichen Beruf",
      "C": "Die Approbation wird von der Kassenärztlichen Vereinigung erteilt",
      "D": "Die Approbation wird für ein Fachgebiet ausgestellt und muss jährlich erneuert werden"
    },
    "answer": "B",
    "explanation": "Die Approbation berechtigt unbefristet zur Ausübung des Arztberufs. Sie wird von der zuständigen Landesbehörde erteilt, nicht von der KV.",
    "id": 27
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Wofür dient die Gleichwertigkeitsprüfung, die vor der Kenntnisprüfung liegen kann?",
    "options": {
      "A": "Sie vergleicht die Ausbildung mit der deutschen anhand der vorgelegten Unterlagen",
      "B": "Sie testet die Deutschkenntnisse der Antragstellerin im Gespräch mit einem Arzt",
      "C": "Sie prüft die Zuverlässigkeit anhand von Führungszeugnis und ärztlichem Attest vor der Berufszulassung",
      "D": "Sie bewertet das praktische Können am Patienten durch eine Prüfungskommission"
    },
    "answer": "A",
    "explanation": "Bei der Gleichwertigkeitsprüfung handelt es sich um einen Aktenvergleich der Ausbildung. Sprache und Praxis werden in anderen Verfahren geprüft. Die aktuelle Rechtslage ist im Blueprint als nicht abschließend bestätigt vermerkt.",
    "id": 28
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Aussage über das Format der Kenntnisprüfung in M-V ist FALSCH?",
    "options": {
      "A": "Die Prüfung ist mündlich-praktisch mit Patientenvorstellung",
      "B": "Die Prüfung findet an einem Tag statt und wird von drei Prüfern abgenommen",
      "C": "Die Prüfung wird in deutscher Sprache abgelegt",
      "D": "Die Prüfung besteht aus einem Multiple-Choice-Test mit Prozentgrenze"
    },
    "answer": "D",
    "explanation": "Die echte Prüfung ist mündlich-praktisch auf Deutsch. Ein Multiple-Choice-Test mit Prozentgrenze gehört nicht dazu, die Übungsbank hier ist nur ein Trainingsformat.",
    "id": 29
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Lernender fragt, ob das 70-Prozent-Ziel im Simulator der amtliche Bestehenswert sei. Was antworten Sie?",
    "options": {
      "A": "Ja, die Ärztekammer legt 70 Prozent als amtliche Grenze für das Bestehen fest und teilt sie im Vorfeld mit",
      "B": "Ja, das LAGuS rechnet die mündliche Leistung nach der Prüfung in Prozent um",
      "C": "Nein, es ist nur die Voreinstellung des Simulators, die echte Prüfung kennt keinen Prozentwert",
      "D": "Nein, amtlich gelten 50 Prozent je Fach, 70 Prozent gelten für Fachärzte"
    },
    "answer": "C",
    "explanation": "Die Kenntnisprüfung hat keine Punkte und keinen Prozentwert, bewertet wird in Gesamtschau. Die 70 Prozent sind eine Einstellung im Simulator.",
    "id": 30
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche der folgenden Aufgaben gehört NICHT zur Ärztekammer M-V im Rahmen der Kenntnisprüfung?",
    "options": {
      "A": "Die Einladung zum Prüfungstermin",
      "B": "Die Entscheidung über Zulassung zur Prüfung und den Bescheid zum Ergebnis",
      "C": "Die Erhebung der Prüfungsgebühren",
      "D": "Die Bereitstellung der Prüfung bei der Kammer und die Organisation des Ablaufs am Prüfungstag"
    },
    "answer": "B",
    "explanation": "Zulassung und Ergebnisbescheid liegen beim Landesprüfungsamt. Einladung, Gebühren und Durchführung gehören zur Ärztekammer.",
    "id": 31
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche der folgenden Aufgaben gehört NICHT zum Landesprüfungsamt beim LAGuS?",
    "options": {
      "A": "Die Festsetzung der Gebühren und Einladung zum konkreten Termin",
      "B": "Die Entgegennahme des Antrags auf Zulassung und die Prüfung der Unterlagen",
      "C": "Die Bestellung der Prüfungskommission",
      "D": "Der Bescheid über das Prüfungsergebnis"
    },
    "answer": "A",
    "explanation": "Termin, Einladung und Gebühren organisiert die Ärztekammer. Antrag, Kommissionsbestellung und Bescheid liegen beim Landesprüfungsamt.",
    "id": 32
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling hat zweimal nicht bestanden und bereitet den dritten Versuch vor. Was gilt für ihn?",
    "options": {
      "A": "Es folgt ein vierter Versuch, wenn er eine Wartezeit von einem Jahr einhält",
      "B": "Es folgt ein Wechsel auf die Eignungsprüfung, weil sie leichter bewertet wird",
      "C": "Es folgt eine Verlängerung der Berufserlaubnis, die den Versuch ersetzt",
      "D": "Es ist der letzte Versuch, eine weitere Wiederholung ist nicht vorgesehen"
    },
    "answer": "D",
    "explanation": "Drei Versuche sind insgesamt möglich. Ein vierter Versuch oder ein Wechsel in ein anderes Verfahren ist nicht vorgesehen.",
    "id": 33
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Nach welcher Vorschrift richtet sich der Nachweis eines gleichwertigen Kenntnisstandes im Rahmen der Kenntnisprüfung?",
    "options": {
      "A": "Nach § 3 der Bundesärzteordnung in Verbindung mit § 37 ÄApprO",
      "B": "Nach § 630e BGB in Verbindung mit der Berufsordnung der Ärztekammer",
      "C": "Nach dem Infektionsschutzgesetz in Verbindung mit der Strahlenschutzverordnung",
      "D": "Nach dem Sozialgesetzbuch V in Verbindung mit dem Heilberufsgesetz des Landes"
    },
    "answer": "A",
    "explanation": "Die Bundesärzteordnung fordert den gleichwertigen Kenntnisstand, § 37 ÄApprO regelt die Prüfung. BGB, IfSG und SGB V regeln andere Gebiete.",
    "id": 34
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welcher Satz zur Bewertung ist zutreffend?",
    "options": {
      "A": "Die Patientenvorstellung wird getrennt benotet und die Fachfragen werden einzeln gewichtet",
      "B": "Patientenvorstellung und Fachfragen werden in einer Gesamtbetrachtung gewertet",
      "C": "Die Fachfragen entscheiden über das Ergebnis, die Patientenvorstellung dient der Übung",
      "D": "Alle Kommissionsmitglieder geben eine Note und der Durchschnitt entscheidet"
    },
    "answer": "B",
    "explanation": "Das Hinweisblatt beschreibt eine Gesamtbetrachtung aus Patientenvorstellung und Fächern. Einzelnoten gibt es nicht.",
    "id": 35
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Prüfling plant, am Prüfungstag zuerst den Bericht über einen schon vorher bekannten Patienten aus seiner Klinik vorzustellen. Was ist richtig?",
    "options": {
      "A": "Der Patient darf frei gewählt werden, wenn er Einverständnis gibt und Arbeitskollege ist",
      "B": "Der Patient wird vom Prüfling vorgeschlagen und von der Kammer lediglich bestätigt",
      "C": "Der Patient wird ihm für die Prüfung zugewiesen, er wählt ihn nicht selbst",
      "D": "Ein Patient wird ersetzt durch eine Fallbeschreibung, die der Prüfling mitbringt"
    },
    "answer": "C",
    "explanation": "Die Kommission weist den Patienten zu. So wird verhindert, dass ein vorbereiteter Fall präsentiert wird.",
    "id": 36
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Rolle hat die Aufsicht während der Anamnese und Untersuchung am Patienten?",
    "options": {
      "A": "Sie beobachtet das Vorgehen, die Prüfung selbst findet später mit der Kommission statt",
      "B": "Sie führt die Untersuchung stellvertretend durch und der Prüfling schaut zu",
      "C": "Sie bewertet die Fragen der Anamnese mit einer Punktzahl",
      "D": "Sie greift ein, sobald die Untersuchung länger als zehn Minuten dauert"
    },
    "answer": "A",
    "explanation": "Anamnese und Untersuchung erfolgen unter Aufsicht, bewertet wird in Gesamtschau später in der Prüfung. Punktzahlen gibt es nicht.",
    "id": 37
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Aussage zur Fachsprachenprüfung ist richtig?",
    "options": {
      "A": "Sie wird vom Landesprüfungsamt als Teil der Kenntnisprüfung am selben Tag abgenommen",
      "B": "Sie wird vom Bundesamt für Migration abgenommen und gilt für die ganze EU",
      "C": "Sie wird erst nach der Approbation für die Niederlassung von der KV verlangt",
      "D": "Sie wird bei der Ärztekammer abgelegt und ist vor der Kenntnisprüfung nachzuweisen"
    },
    "answer": "D",
    "explanation": "Die Fachsprachenprüfung ist eine eigene Prüfung bei der Ärztekammer und Voraussetzung für die Kenntnisprüfung.",
    "id": 38
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Kandidatin fragt, ob sie ihre Anamnese in ihrer Muttersprache vortragen darf, wenn sie den Fall dann besser erklärt. Was gilt?",
    "options": {
      "A": "Die Prüfung kann nach Wunsch in Englisch oder Deutsch geführt werden",
      "B": "Die Anamnese darf in der Muttersprache erfolgen, der Bericht ist deutsch",
      "C": "Die Prüfung findet auf Deutsch statt, ein Vortrag in der Muttersprache ist nicht vorgesehen",
      "D": "Ein Dolmetscher übernimmt das Gespräch mit der Kommission auf Antrag und trägt den Fall in Deutsch vor"
    },
    "answer": "C",
    "explanation": "Die Kenntnisprüfung ist eine staatliche Prüfung auf Deutsch, die Sprachfähigkeit ist durch die Fachsprachenprüfung belegt.",
    "id": 39
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Warum prüft die Kommission neben Innerer Medizin und Chirurgie auch Rechtsfragen der ärztlichen Berufsausübung?",
    "options": {
      "A": "Weil sie als einziges Fach amtlich in Prozent bewertet wird",
      "B": "Weil § 37 Abs. 5 ÄApprO sie als ergänzenden Prüfungsgegenstand nennt",
      "C": "Weil sie auf Wunsch des Prüflings anstelle eines Fachs gewählt werden kann",
      "D": "Weil die Kammer sie als Ersatz für die Fachsprachenprüfung ansieht"
    },
    "answer": "B",
    "explanation": "Rechtsfragen sind in § 37 Abs. 5 ÄApprO ausdrücklich genannt. Sie sind nicht wählbar und ersetzen keine andere Prüfung.",
    "id": 40
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Voraussetzung gehört NICHT zum Antrag bei der Kenntnisprüfung?",
    "options": {
      "A": "Die bestandene Fachsprachenprüfung",
      "B": "Beschäftigungsstelle oder Hauptwohnsitz im Land",
      "C": "Der Nachweis einer abgeschlossenen deutschen Facharztweiterbildung",
      "D": "Der Verzicht auf einen Parallelantrag in einem anderen Bundesland"
    },
    "answer": "C",
    "explanation": "Die Facharztweiterbildung folgt erst nach der Approbation. Voraussetzungen sind Fachsprachenprüfung, örtlicher Bezug und kein Antrag in einem anderen Land.",
    "id": 41
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Prüfungskandidatin glaubt, das Landesprüfungsamt führe selbst die mündliche Prüfung durch. Was ist richtig?",
    "options": {
      "A": "Die Prüfung wird von Mitarbeitern des LAGuS in deren Dienststelle in Rostock durchgeführt und bewertet",
      "B": "Die Prüfung wird von der Universitätsmedizin in Rostock abgenommen und bewertet",
      "C": "Die Prüfung wird vom Arbeitgeber als hausinterne Prüfung mit Zeugen abgenommen",
      "D": "Die Prüfung wird von der durch das Landesprüfungsamt bestellten Kommission bei der Ärztekammer durchgeführt"
    },
    "answer": "D",
    "explanation": "Das Landesprüfungsamt bestellt die Kommission, der Prüfungsort ist die Ärztekammer M-V.",
    "id": 42
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Folge hat es, wenn eine Voraussetzung zum Zeitpunkt der Antragstellung fehlt?",
    "options": {
      "A": "Der Antrag kann nicht positiv beschieden werden, bis die Voraussetzung erfüllt ist",
      "B": "Der Antrag wird bewilligt und die fehlende Voraussetzung wird nach der Prüfung eingefordert",
      "C": "Der Antrag wird bewilligt, jedoch mit einer Gebührenerhöhung für den Termin",
      "D": "Der Antrag wird an die Ärztekammer weitergegeben und von dort frei entschieden"
    },
    "answer": "A",
    "explanation": "Zulassung setzt voraus, dass die Anforderungen erfüllt sind, etwa die bestandene Fachsprachenprüfung.",
    "id": 43
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Ein Arzt mit Abschluss aus Syrien arbeitet in Stralsund. Welche Prüfung ist bei nicht feststellbarer Gleichwertigkeit des Studiums vorgesehen?",
    "options": {
      "A": "Die Eignungsprüfung nach § 36 ÄApprO",
      "B": "Die Kenntnisprüfung nach § 37 ÄApprO",
      "C": "Das Hammerexamen nach dem Medizinstudium",
      "D": "Die Facharztprüfung bei der Ärztekammer"
    },
    "answer": "B",
    "explanation": "Syrien ist ein Drittstaat, für Drittstaaten-Abschlüsse gilt die Kenntnisprüfung. Die Eignungsprüfung ist für EU-Abschlüsse.",
    "id": 44
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Aussage über die Prüfungszeit ist richtig, wenn zwei Kandidaten gleichzeitig geprüft werden?",
    "options": {
      "A": "Beide teilen sich die Zeit von 60 bis 90 Minuten insgesamt",
      "B": "Die Zeit beträgt je Kandidat 30 Minuten, die Hälfte der Einzelprüfung",
      "C": "Die Zeit wird von der Kammer nach Zahl der Kandidaten frei verlängert",
      "D": "Jeder Kandidat hat eine Prüfungszeit von mindestens 60 und höchstens 90 Minuten"
    },
    "answer": "D",
    "explanation": "Die Zeitangabe gilt je Kandidat, auch bei gemeinsamer Prüfung mehrerer Kandidaten.",
    "id": 45
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Was ist die richtige Reihenfolge der Schritte bis zur Kenntnisprüfung?",
    "options": {
      "A": "Fachsprachenprüfung, Antrag beim Landesprüfungsamt, Termin über die Ärztekammer, Prüfung",
      "B": "Antrag bei der Ärztekammer, Prüfung, Fachsprachenprüfung, Bescheid vom Landesprüfungsamt nach der Prüfung",
      "C": "Prüfungstermin, Fachsprachenprüfung, Antrag beim LAGuS, Zahlung der Gebühren",
      "D": "Bescheid vom LAGuS, Antrag bei der Ärztekammer, Prüfung, Fachsprachenprüfung"
    },
    "answer": "A",
    "explanation": "Die Fachsprachenprüfung liegt vor der Kenntnisprüfung, danach läuft Antrag beim Landesprüfungsamt, Terminvergabe über die Kammer und Prüfung.",
    "id": 46
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Aussage zur Dauer der Prüfung am Prüfungstag stimmt?",
    "options": {
      "A": "Die Prüfung verteilt sich auf zwei aufeinanderfolgende Tage",
      "B": "Die Prüfung findet an einem Tag statt",
      "C": "Die Prüfung beginnt mit einem schriftlichen Teil und endet eine Woche später mündlich",
      "D": "Die Prüfung wird auf mehrere Wochen in einzelne Fächer aufgeteilt"
    },
    "answer": "B",
    "explanation": "Die Kenntnisprüfung wird an einem Tag abgelegt.",
    "id": 47
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Welche Information gehört NICHT in das Hinweisblatt der Kenntnisprüfung?",
    "options": {
      "A": "Die Dauer der Prüfung je Kandidat und der Ablauf der Prüfungsteile",
      "B": "Die Regeln zur Wiederholung",
      "C": "Die Angabe einer Mindestpunktzahl für das Bestehen",
      "D": "Die empfohlene Literatur"
    },
    "answer": "C",
    "explanation": "Eine Mindestpunktzahl gibt es nicht, weil die Prüfung ohne Punkte bewertet wird.",
    "id": 48
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Eine Kandidatin ist unsicher, ob das Nichtbestehen auch ihre bestandene Fachsprachenprüfung entwertet. Was ist richtig?",
    "options": {
      "A": "Die Fachsprachenprüfung wird mit der Kenntnisprüfung gemeinsam wiederholt, wenn der erste Versuch misslingt",
      "B": "Die Fachsprachenprüfung wird aberkannt und muss neu abgelegt werden",
      "C": "Die Fachsprachenprüfung gilt als bestanden, wenn der dritte Versuch gelingt",
      "D": "Die Fachsprachenprüfung ist ein eigener Nachweis und bleibt vom Ergebnis der Kenntnisprüfung unberührt"
    },
    "answer": "D",
    "explanation": "Beide Prüfungen sind getrennte Verfahren. Das Ergebnis der einen entwertet die andere nicht.",
    "id": 49
  },
  {
    "domain": "verfahren_zustaendigkeit_mv",
    "question": "Was gilt für Kandidaten, die in der Prüfung eine Zusatzfrage zur Bildgebung bekommen?",
    "options": {
      "A": "Bildgebende Verfahren sind in der Kenntnisprüfung nicht vorgesehen",
      "B": "Bildgebende Verfahren gehören zu den ergänzenden Prüfungsgegenständen nach § 37 Abs. 5",
      "C": "Bildgebende Verfahren werden auf Wunsch des Prüflings geprüft",
      "D": "Bildgebende Verfahren werden in einer schriftlichen Zusatzklausur geprüft"
    },
    "answer": "B",
    "explanation": "Bildgebende Verfahren und Strahlenschutz sind in § 37 Abs. 5 ÄApprO ausdrücklich genannt.",
    "id": 50
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine 58-jährige Patientin mit rheumatoider Arthritis soll Methotrexat beginnen. Wer darf nach dem Behandlungsvertragsrecht (§ 630e BGB) die erforderliche Aufklärung durchführen?",
    "options": {
      "A": "Der Behandelnde selbst oder eine Person mit entsprechender Ausbildung für die Maßnahme",
      "B": "Eine Pflegefachkraft der Station, wenn die Patientin den Bogen bereits gelesen hat und zustimmt",
      "C": "Ein Student im Praktischen Jahr nach kurzer Einweisung, wenn die Patientin zuvor unterschrieben hat",
      "D": "Die Apotheke bei der Abgabe des Medikaments, weil dort Wirkstoffe und Nebenwirkungen bekannt sind"
    },
    "answer": "A",
    "explanation": "Aufklärung ist ärztliche Aufgabe im weiteren Sinn: Sie muss mündlich durch jemanden erfolgen, der die Maßnahme fachlich beherrscht. Pflegekräfte, Studierende ohne entsprechende Ausbildung und die Apotheke erfüllen diese Voraussetzung nicht.",
    "id": 51
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Bei einer Patientin mit Harnleiterstein ist eine geplante Ureterorenoskopie angesetzt. Wann ist die Aufklärung nach § 630e BGB zeitlich ausreichend?",
    "options": {
      "A": "Am Operationstag im Einleitungsraum, sobald die Prämedikation gegeben und die Unterschrift eingeholt ist",
      "B": "Frühestens sieben Tage vor dem Eingriff, denn eine frühere Aufklärung verliert dann ihre Gültigkeit",
      "C": "So rechtzeitig, dass die Patientin in Ruhe überlegen und Fragen stellen kann",
      "D": "Nach der Narkoseeinleitung, wenn die Patientin ruhig ist und keine Einwände mehr erheben kann"
    },
    "answer": "C",
    "explanation": "Das Gesetz verlangt keine feste Frist, sondern eine Aufklärung, die eine wohlüberlegte Entscheidung ermöglicht. Aufklärung unter Zeitdruck im Einleitungsraum oder nach Einleitung der Narkose ist unwirksam, eine starre Sieben-Tage-Frist gibt es nicht.",
    "id": 52
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine bewusstlose Patientin wird mit Paracetamolvergiftung eingeliefert. Angehörige sind nicht erreichbar, eine Patientenverfügung liegt nicht vor. Auf welcher Grundlage wird die Acetylcystein-Therapie begonnen?",
    "options": {
      "A": "Auf Grundlage einer richterlichen Genehmigung, die telefonisch beim Amtsgericht eingeholt werden muss",
      "B": "Auf Grundlage der mutmaßlichen Einwilligung, weil die Maßnahme unaufschiebbar ist",
      "C": "Auf Grundlage der Zustimmung des diensthabenden Oberarztes, der stellvertretend unterschreibt",
      "D": "Auf Grundlage der Zustimmung der Polizei, die den Notfall vor Ort bestätigt und freigibt"
    },
    "answer": "B",
    "explanation": "Ist eine Maßnahme unaufschiebbar und kann die Einwilligung nicht rechtzeitig eingeholt werden, gilt die mutmaßliche Einwilligung. Weder ein Gericht noch Polizei oder ein Vorgesetzter können Einwilligung ersetzen oder nötig machen.",
    "id": 53
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient hat der Gabe eines Biologikums zugestimmt und möchte am Tag der Infusion doch nicht mehr behandelt werden. Was gilt für den Widerruf der Einwilligung?",
    "options": {
      "A": "Der Widerruf ist wirksam, wenn er schriftlich mit einer begründenden Stellungnahme erfolgt",
      "B": "Sie kann jederzeit ohne Begründung und ohne besondere Form widerrufen werden",
      "C": "Nach der Unterschrift ist ein Widerruf bis zum Ende der Behandlungsserie ausgeschlossen",
      "D": "Ein Widerruf ist möglich, benötigt aber die Zustimmung des Behandelnden nach Prüfung"
    },
    "answer": "B",
    "explanation": "Nach § 630d BGB kann die Einwilligung jederzeit und formlos widerrufen werden. Eine Begründung oder Zustimmung des Arztes ist nicht erforderlich; die Unterschrift bindet den Patienten nicht.",
    "id": 54
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Arzt bemerkt, dass er in der Akte einer Patientin mit Riesenzellarteriitis eine Dosisangabe falsch notiert hat. Was ist nach § 630f BGB zulässig?",
    "options": {
      "A": "Das Schwärzen der falschen Angabe, damit in der Akte kein Widerspruch zur späteren Notiz bleibt",
      "B": "Das Löschen des Eintrags und eine neue Notiz mit aktuellem Datum ohne Hinweis auf die Änderung",
      "C": "Das Entfernen der Seite und die Neuanlage der Akte, wenn die Patientin davon weiß",
      "D": "Die Berichtigung, wenn der ursprüngliche Inhalt und der Zeitpunkt erkennbar bleiben"
    },
    "answer": "D",
    "explanation": "Änderungen der Patientenakte sind erlaubt, solange der ursprüngliche Inhalt erkennbar bleibt und sich ergibt, wann die Änderung erfolgte. Löschen, Schwärzen oder Austauschen von Seiten würde die Dokumentation fälschen.",
    "id": 55
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Wie lange sind Patientenakten nach der Berufsordnung und § 630f BGB mindestens aufzubewahren?",
    "options": {
      "A": "Zwei Jahre nach dem letzten Kontakt, weil danach die Regelverjährung eintritt",
      "B": "Fünf Jahre nach Beginn der Behandlung, abhängig vom weiteren Verlauf der Erkrankung",
      "C": "Dreißig Jahre nach der Behandlung, da Haftungsansprüche so lange geltend gemacht werden können",
      "D": "Zehn Jahre nach Abschluss der Behandlung, soweit keine andere Frist gilt"
    },
    "answer": "D",
    "explanation": "Die allgemeine Aufbewahrungsfrist beträgt zehn Jahre nach Abschluss der Behandlung. Längere Fristen gibt es nur in Sonderfällen, etwa im Strahlenschutz; zwei oder fünf Jahre sind zu kurz.",
    "id": 56
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit Gicht fordert Einsicht in seine vollständige Patientenakte und Kopien. Was gilt nach § 630g BGB?",
    "options": {
      "A": "Einsicht nach schriftlicher Begründung und einer Bearbeitungsfrist von vier Wochen",
      "B": "Anspruch besteht bei richterlicher Anordnung, da die Akte der Praxis gehört",
      "C": "Unverzügliche Einsicht; die erste Kopie ist nach DSGVO kostenfrei, weitere gegen Entgelt",
      "D": "Kostenlose Kopien, wobei die Einsicht auf die Entlassungsbriefe beschränkt bleibt"
    },
    "answer": "C",
    "explanation": "Der Patient hat ein Recht auf unverzügliche Einsicht in die vollständige Akte. Nach Art. 15 DSGVO und der Rechtsprechung des EuGH ist die erste Kopie kostenlos, eine Begründung ist nicht nötig. Für weitere Kopien darf ein angemessenes Entgelt verlangt werden.",
    "id": 57
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "In einer Klage behauptet eine Patientin, über das Risiko einer Hautreaktion unter Allopurinol nicht informiert worden zu sein. In der Akte fehlt die Notiz zur Aufklärung. Welche Folge hat das nach § 630h BGB?",
    "options": {
      "A": "Die Klage wird abgewiesen, weil eine fehlende Notiz für die Beweislage nicht ausreicht",
      "B": "Die nicht dokumentierte Maßnahme gilt als nicht erfolgt, der Arzt muss das Gegenteil beweisen",
      "C": "Die Patientin muss beweisen, dass das Gespräch nicht stattgefunden hat, da sie klagt",
      "D": "Der Arzt gilt als entlastet, wenn er sich erinnert und dies mündlich angibt"
    },
    "answer": "B",
    "explanation": "Nach § 630h Abs. 3 BGB gilt eine nicht dokumentierte medizinisch gebotene Maßnahme als nicht getroffen. Deshalb ist die zeitnahe Dokumentation der Aufklärung wichtig; Erinnerung allein ersetzt sie nicht.",
    "id": 58
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Der Ehemann einer Patientin mit systemischem Lupus erythematodes ruft auf Station an und fragt nach den aktuellen Befunden. Die Patientin hat keine Erklärung abgegeben. Wie handeln Sie?",
    "options": {
      "A": "Allgemeine Auskunft zum Zustand, da Ehepartner eine gesetzliche Auskunftsberechtigung haben",
      "B": "Auskunft zu den Befunden, wenn der Anrufer die Geburtsdaten der Patientin korrekt nennt",
      "C": "Keine Auskunft, bis die Patientin zugestimmt hat und festlegt, wem Auskunft erlaubt ist",
      "D": "Auskunft zur Diagnose, nicht aber zur Medikation, weil das Medikamentengeheimnis strenger geschützt ist"
    },
    "answer": "C",
    "explanation": "Die Schweigepflicht nach § 203 StGB gilt auch gegenüber nahen Angehörigen. Ohne ausdrückliche oder erkennbar mutmaßliche Zustimmung der Patientin dürfen weder Diagnose noch Therapie mitgeteilt werden.",
    "id": 59
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient ist verstorben. Seine Tochter möchte wissen, woran er litt. Was gilt für die ärztliche Schweigepflicht?",
    "options": {
      "A": "Sie endet mit dem Tod, weil Geheimnisse eines Verstorbenen nicht mehr geschützt sind",
      "B": "Sie endet nach Ablauf eines Jahres, danach können Angehörige Auskunft ohne Prüfung verlangen",
      "C": "Sie besteht fort, doch Verwandten ersten Grades darf frei Auskunft erteilt werden",
      "D": "Sie besteht über den Tod hinaus; Auskunft setzt Entbindung oder erkennbaren Willen voraus"
    },
    "answer": "D",
    "explanation": "Die Schweigepflicht endet nicht mit dem Tod. Auskunft an Angehörige ist nur zulässig, wenn der Verstorbene entbunden hat oder ein entsprechender mutmaßlicher Wille erkennbar ist.",
    "id": 60
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein psychotischer Patient äußert auf Station ernsthaft, seinen früheren Arbeitgeber töten zu wollen, und nennt Ort und Mittel. Unter welcher Voraussetzung darf der Arzt die Polizei informieren?",
    "options": {
      "A": "Wenn der Patient dem Informieren der Polizei zuvor schriftlich zugestimmt hat",
      "B": "Wenn der Chefarzt dies anordnet, denn Vorgesetzte können die Schweigepflicht für Mitarbeiter aufheben",
      "C": "Wenn der Arzt unsicher ist, ob die Drohung ernst gemeint ist, besteht Meldepflicht",
      "D": "Wenn die Abwägung ein höherrangiges Rechtsgut schützt (rechtfertigender Notstand)"
    },
    "answer": "D",
    "explanation": "Bei einer gegenwärtigen Gefahr für Leben eines Dritten darf die Schweigepflicht nach § 34 StGB durchbrochen werden, wenn das geschützte Gut überwiegt. Eine Zustimmung des Patienten oder eine Anordnung des Chefarztes ist nicht erforderlich.",
    "id": 61
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient unter Phenprocoumon (Marcumar) erhält ein neues Antibiotikum. Der Arzt weist ihn auf Blutungszeichen hin und bittet um engmaschige INR-Kontrollen. Wie heißt diese Informationspflicht?",
    "options": {
      "A": "Eingriffsaufklärung über die Risiken der Maßnahme, damit der Patient einwilligen kann",
      "B": "Wirtschaftliche Aufklärung, die den Patienten über die Kosten der INR-Kontrollen informiert",
      "C": "Therapeutische Aufklärung (Sicherungsaufklärung) zur Sicherung des Behandlungserfolgs",
      "D": "Verlaufsaufklärung, die erst nach Abschluss der Behandlung im Entlassungsbrief erfolgt"
    },
    "answer": "C",
    "explanation": "Hinweise zu Verhalten, Kontrollen und Warnzeichen dienen der Sicherung des Therapieerfolgs und der Gefahrenabwehr (§ 630c Abs. 2 BGB). Die Eingriffsaufklärung dient dagegen der Einwilligung in die Maßnahme.",
    "id": 62
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit beginnender Demenz soll in eine Therapie mit Prednisolon einwilligen. Er versteht Nutzen und Risiken im Gespräch gut. Wie bewerten Sie seine Einwilligungsfähigkeit?",
    "options": {
      "A": "Er ist einwilligungsunfähig, weil bei einer Demenzdiagnose ein Betreuer bestellt werden muss",
      "B": "Er ist einwilligungsfähig, wenn er geschäftsfähig ist, denn diese ersetzt die Prüfung der Einsicht",
      "C": "Seine Fähigkeit hängt vom Alter ab; ab 75 Jahren muss die Zustimmung der Angehörigen vorliegen",
      "D": "Er kann einwilligungsfähig sein; entscheidend ist, ob er Bedeutung und Tragweite erfasst"
    },
    "answer": "D",
    "explanation": "Einwilligungsfähigkeit wird für die jeweilige Entscheidung geprüft und ist nicht mit der Geschäftsfähigkeit identisch. Eine Diagnose oder ein Lebensalter allein macht niemanden einwilligungsunfähig.",
    "id": 63
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin ist nach einem Schlaganfall nicht einwilligungsfähig. Ihr erwachsener Sohn ist nicht bevollmächtigt, ein Betreuer wurde nicht bestellt, sie ist nicht verheiratet. Die Entscheidung ist nicht dringlich. Wie gehen Sie vor?",
    "options": {
      "A": "Der Sohn entscheidet allein über die weitere Behandlung, weil volljährige Kinder gesetzliche Vertreter sind",
      "B": "Das Betreuungsgericht wird eingeschaltet, damit ein Betreuer bestellt werden kann",
      "C": "Die behandelnde Ärztin entscheidet nach dem Wohl der Patientin und dokumentiert dies im Verlauf",
      "D": "Die Familie stimmt per Mehrheitsentscheid ab, und das Ergebnis bindet die Behandlung"
    },
    "answer": "B",
    "explanation": "Ohne Vollmacht oder Betreuer kann nicht jeder Angehörige Einwilligungen ersetzen, auch Kinder nicht. Das Ehegattennotvertretungsrecht gilt nur für Ehegatten. Für nicht dringende Entscheidungen wird über das Betreuungsgericht ein Betreuer bestellt; im Notfall greift die mutmaßliche Einwilligung.",
    "id": 64
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit schwerer Sepsis nach Urosepsis ist intubiert. Seine Patientenverfügung schließt Beatmung bei unumkehrbarer Hirnschädigung aus; seine Situation ist aber potenziell reversibel. Wie ist vorzugehen?",
    "options": {
      "A": "Die Verfügung wird auf die aktuelle Situation geprüft; trifft sie nicht zu, wird weiterbehandelt",
      "B": "Die Beatmung wird beendet, weil die Patientenverfügung den ärztlichen Entscheidungsspielraum ersetzt",
      "C": "Die Verfügung gilt nicht, wenn sie älter als zwei Jahre ist, und bleibt unbeachtet",
      "D": "Die Angehörigen entscheiden über die Wirksamkeit der Verfügung, der Arzt darf nicht darüber befinden"
    },
    "answer": "A",
    "explanation": "Eine Patientenverfügung bindet, wenn sie auf die konkrete Situation zutrifft. Passt sie nicht, ist der aktuelle Wille zu ermitteln. Eine feste Gültigkeitsdauer gibt es nicht.",
    "id": 65
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin hat ihrer Tochter eine Vorsorgevollmacht erteilt. Bei einer lebensgefährlichen Maßnahme sind Ärztin und Tochter uneinig, ob sie dem Willen der Patientin entspricht. Wer klärt das?",
    "options": {
      "A": "Die Tochter hat das letzte Wort, da die Vollmacht Gerichte und Ärzte bindet",
      "B": "Die Ärztin entscheidet allein, da sie die medizinische Verantwortung trägt",
      "C": "Die Ethikkommission der Klinik entscheidet verbindlich anstelle von Tochter und Ärztin",
      "D": "Das Betreuungsgericht muss bei Dissens über den Patientenwillen und schwerer Gefahr genehmigen"
    },
    "answer": "D",
    "explanation": "Besteht zwischen Bevollmächtigtem und Arzt Dissens über den Patientenwillen bei schwerwiegender Entscheidung, ist die Genehmigung des Betreuungsgerichts nötig. Ein Ethikkonsil kann beraten, aber nicht verbindlich entscheiden.",
    "id": 66
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine verheiratete Patientin ist nach einer Anaphylaxie vorübergehend nicht einwilligungsfähig und hat keine Vollmacht erteilt. Welche Regelung kann ihr Ehemann nach dem seit 2023 geltenden Recht nutzen?",
    "options": {
      "A": "Das unbefristete Vertretungsrecht, das mit der Eheschließung entsteht und fortgilt",
      "B": "Das Vertretungsrecht für Notfälle, das auf höchstens 72 Stunden begrenzt ist",
      "C": "Das Vertretungsrecht, das erst nach Bestätigung durch das Betreuungsgericht entsteht",
      "D": "Das Notvertretungsrecht für Ehegatten, zeitlich auf bis zu sechs Monate begrenzt"
    },
    "answer": "D",
    "explanation": "Seit 2023 können sich Ehegatten in Angelegenheiten der Gesundheitssorge bei akuter Einwilligungsunfähigkeit für höchstens sechs Monate gegenseitig vertreten. Das Recht ist befristet und entsteht ohne Gericht.",
    "id": 67
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein 16-jähriger Junge mit bekannter Allergie kommt allein mit einer Reaktion in die Notaufnahme. Welche Aussage zur Einwilligung ist richtig?",
    "options": {
      "A": "Er kann nicht einwilligen, weil Minderjährige bis zur Volljährigkeit die Eltern benötigen",
      "B": "Maßgeblich ist seine Einsichts- und Urteilsfähigkeit; bei Reife willigt er selbst ein",
      "C": "Er kann ab dem 14. Geburtstag auch in große Operationen allein einwilligen",
      "D": "Seine Einwilligung gilt, wenn zusätzlich die Schule oder der Hausarzt schriftlich zustimmt"
    },
    "answer": "B",
    "explanation": "Für Minderjährige gibt es keine feste Altersgrenze, sondern es zählt die individuelle Einsichts- und Urteilsfähigkeit gegenüber dem konkreten Eingriff. Bei schweren Eingriffen sollten zusätzlich die Sorgeberechtigten einbezogen werden.",
    "id": 68
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein 14-jähriger Junge hat nachts akute Hodenschmerzen, der Verdacht auf Hodentorsion besteht. Die Eltern sind nicht erreichbar. Wie handeln Sie?",
    "options": {
      "A": "Die Operation wird verschoben, bis die Eltern persönlich unterschrieben haben",
      "B": "Zuerst wird das Familiengericht informiert und dessen Beschluss vor Beginn abgewartet",
      "C": "Notoperation auf Grundlage der mutmaßlichen Einwilligung, da Zuwarten den Hoden gefährdet",
      "D": "Es erfolgt eine Schmerztherapie, bis die Eltern erreicht sind und zustimmen können"
    },
    "answer": "C",
    "explanation": "Bei Hodentorsion zählt die Zeit; der Eingriff ist unaufschiebbar. Sind die Sorgeberechtigten nicht erreichbar, rechtfertigt die mutmaßliche Einwilligung die Notoperation. Gericht oder Zuwarten würden den Organverlust riskieren.",
    "id": 69
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eltern lehnen bei ihrem Kind mit lebensbedrohlicher Blutung aus religiösen Gründen eine Bluttransfusion ab. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Der Wille der Eltern ist verbindlich, daher wird auf die Transfusion verzichtet",
      "B": "Das Kindeswohl geht vor; es wird transfundiert und das Familiengericht informiert",
      "C": "Die Transfusion unterbleibt, bis die Eltern von drei Ärzten erneut beraten wurden",
      "D": "Das Kind wird in eine andere Klinik verlegt, damit die Verantwortung dort übernommen wird"
    },
    "answer": "B",
    "explanation": "Das Elternrecht endet, wo das Kindeswohl gefährdet ist. Bei unmittelbarer Lebensgefahr wird behandelt, anschließend wird das Familiengericht informiert. Verlegung oder Warten gefährden das Kind weiter.",
    "id": 70
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit Prostatakarzinom möchte keine Details zur Prognose hören und überlässt die Entscheidung dem Arzt. Welche Rechtslage gilt?",
    "options": {
      "A": "Ein Verzicht auf Aufklärung ist rechtlich unwirksam, die Aufklärung muss erfolgen",
      "B": "Der Verzicht ist wirksam, wenn ein Angehöriger an seiner Stelle auf das Gespräch verzichtet",
      "C": "Der Verzicht ist möglich, danach entfällt aber die Pflicht zur Dokumentation des Gesprächs",
      "D": "Der Patient kann ausdrücklich verzichten; der Verzicht wird dokumentiert"
    },
    "answer": "D",
    "explanation": "Nach § 630e Abs. 3 BGB ist die Aufklärung entbehrlich, wenn der Patient ausdrücklich darauf verzichtet hat. Der Verzicht muss vom Patienten selbst kommen und wird zur Beweissicherung dokumentiert.",
    "id": 71
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Bei einer Patientin mit Riesenzellarteriitis stehen zwei gleichermaßen indizierte Therapiestrategien mit unterschiedlichen Risiken zur Wahl. Was verlangt § 630e BGB?",
    "options": {
      "A": "Der Arzt wählt die Methode, die er bevorzugt; über Alternativen muss er nicht sprechen",
      "B": "Über Alternativen wird gesprochen, wenn sie in der Leitlinie als gleichwertig mit der teuersten Option gelten",
      "C": "Auf die Alternativen ist hinzuweisen, wenn mehrere gleichermaßen indizierte Methoden bestehen",
      "D": "Es genügt, die günstigste Methode zu nennen, da wirtschaftliche Aspekte Vorrang haben"
    },
    "answer": "C",
    "explanation": "Bestehen mehrere indizierte Methoden mit wesentlich unterschiedlichen Belastungen oder Risiken, muss die Patientin darüber informiert werden, damit sie wählen kann. Kosten oder Vorlieben des Arztes ersetzen dies nicht.",
    "id": 72
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Vor Beginn einer Methotrexat-Therapie klärt ein Arzt nur über häufige Beschwerden wie Übelkeit auf. Er verschweigt das seltene, aber schwerwiegende Risiko einer Lungenfibrose. Wie ist das zu beurteilen?",
    "options": {
      "A": "Unvollständig: Auch seltene, schwerwiegende und typische Risiken sind mitzuteilen",
      "B": "Ausreichend, weil seltene Komplikationen bei der Aufklärung keine Rolle spielen",
      "C": "Ausreichend, wenn der Beipackzettel mitgegeben wird, auch ohne mündliches Gespräch",
      "D": "Unvollständig, weil auch rein theoretische Risiken mit Prozentangabe genannt werden müssen"
    },
    "answer": "A",
    "explanation": "Maßgeblich ist nicht die Häufigkeit allein, sondern ob das Risiko für die Behandlung typisch ist und die Lebensführung schwer belasten würde. Ein Beipackzettel ersetzt das mündliche Gespräch nicht.",
    "id": 73
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein türkischsprachiger Patient mit Gichtanfall spricht kaum Deutsch. Die Aufklärung steht an. Welches Vorgehen ist rechtlich vorzuziehen?",
    "options": {
      "A": "Der zwölfjährige Sohn übersetzt, da er gut Deutsch spricht und die Familie ihm vertraut",
      "B": "Ein deutscher Aufklärungsbogen, den der Patient nach dem Lesen unterschreibt, genügt",
      "C": "Ein qualifizierter Dolmetscher oder Sprachmittler wird hinzugezogen, damit verständlich aufgeklärt wird",
      "D": "Die Aufklärung wird auf das Nötigste beschränkt und im Verlauf ergänzt"
    },
    "answer": "C",
    "explanation": "Aufklärung muss für den Patienten verständlich sein. Dazu eignen sich Dolmetscher oder geschulte Sprachmittler; Kinder als Übersetzer sind ungeeignet, und ein unverstandenes Formular ersetzt keine wirksame Aufklärung.",
    "id": 74
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Nach einer Gabe des falschen Medikaments bemerkt eine Ärztin den Fehler und fragt, ob sie dem Patienten davon berichten muss. Was regelt § 630c Abs. 2 BGB?",
    "options": {
      "A": "Eine Pflicht besteht nicht, solange der Patient keinen Schaden bemerkt hat",
      "B": "Sie muss erst informieren, wenn die Haftpflichtversicherung dies erlaubt hat",
      "C": "Auf Nachfrage oder zur Gefahrenabwehr muss sie über Behandlungsfehler informieren",
      "D": "Sie darf den Vorgesetzten informieren, weil der Patient in der Akutphase zu belastet wäre"
    },
    "answer": "C",
    "explanation": "Das Gesetz verlangt Information über erkennbare Behandlungsfehler, wenn der Patient danach fragt oder dies zur Abwendung von Gefahren nötig ist. Die Aussage darf in einem Straf- oder Bußgeldverfahren nur mit Zustimmung gegen den Behandelnden verwendet werden.",
    "id": 75
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin wünscht eine zusätzliche, von der Krankenkasse nicht bezahlte Laboruntersuchung. Welche Pflicht trifft die Praxis nach § 630c Abs. 3 BGB?",
    "options": {
      "A": "Vor der Leistung in Textform über die voraussichtlichen Kosten informieren",
      "B": "Die Kosten im Nachhinein nennen, sobald die Rechnung geschrieben wird",
      "C": "Keine Information, weil Kosten allein die Abrechnungsabteilung betreffen",
      "D": "Die Kosten mündlich in der Sprechstunde nennen, ein Schriftstück ist nicht vorgesehen"
    },
    "answer": "A",
    "explanation": "Wenn der Behandelnde weiß, dass eine Kostenübernahme nicht gesichert ist, muss er den Patienten vorab in Textform über die voraussichtlichen Kosten informieren. Eine spätere Mitteilung reicht nicht.",
    "id": 76
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Welche Aussage über den Behandlungsvertrag nach § 630a BGB trifft zu?",
    "options": {
      "A": "Der Behandelnde schuldet einen bestimmten Heilungserfolg, sonst entfällt der Vergütungsanspruch",
      "B": "Der Vertrag kommt erst mit der Unterschrift auf dem Aufklärungsbogen zustande",
      "C": "Der Behandelnde schuldet die fachgerechte Behandlung, nicht aber einen Heilungserfolg",
      "D": "Der Vertrag ist ein Werkvertrag, bei dem die Leistung abgenommen werden muss"
    },
    "answer": "C",
    "explanation": "Der Behandlungsvertrag ist ein Dienstvertrag besonderer Art. Geschuldet ist die Behandlung nach dem zum Behandlungszeitpunkt bestehenden fachlichen Standard, kein Erfolg. Er kann formlos, auch konkludent, entstehen.",
    "id": 77
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin mit Gicht nimmt verordnete Medikamente nicht ein und erscheint nicht zu Kontrollen. Was sieht § 630c Abs. 1 BGB vor?",
    "options": {
      "A": "Der Arzt trägt die Verantwortung für den Erfolg und darf keine Mitwirkung erwarten",
      "B": "Behandelnde und Patient sollen bei der Durchführung der Behandlung zusammenwirken",
      "C": "Der Behandlungsvertrag erlischt, sobald der Patient einen Termin versäumt hat",
      "D": "Der Arzt muss die Patientin zur Einnahme drängen, sobald eine Kontrolle ausgeblieben ist"
    },
    "answer": "B",
    "explanation": "Das Gesetz sieht ein Zusammenwirken von Behandelndem und Patient vor. Der Arzt informiert und motiviert; ein Zwang zur Einnahme besteht nicht, und ein Vertragsende tritt nicht automatisch ein.",
    "id": 78
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Krankenhaus führt die Akte elektronisch. Welche Anforderung gilt für nachträgliche Änderungen nach § 630f BGB?",
    "options": {
      "A": "Änderungen erfolgen ohne Spur, da die elektronische Akte die neueste Fassung zeigt",
      "B": "Änderungen sind in der elektronischen Akte untersagt, auch bei Schreibfehlern",
      "C": "Änderungen müssen mit Zeitpunkt nachvollziehbar sein, der ursprüngliche Inhalt bleibt erkennbar",
      "D": "Änderungen sind erlaubt, wenn die Praxisleitung und der Patient schriftlich zugestimmt haben"
    },
    "answer": "C",
    "explanation": "Auch elektronische Dokumentation muss Änderungen mit Zeitpunkt kenntlich machen und die ursprüngliche Fassung erhalten. Eine spurlose Überschreibung wäre ebenso unzulässig wie ein Änderungsverbot.",
    "id": 79
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Hausarzt überweist eine Patientin mit Verdacht auf Sjögren-Syndrom zum Rheumatologen und sendet den Befundbericht mit. Darf er das ohne ausdrückliche Erklärung?",
    "options": {
      "A": "Nein, die Weitergabe an andere Ärzte erfordert eine schriftliche Schweigepflichtentbindung",
      "B": "Ja, bei Überweisung ist von einem Einverständnis zur Weitergabe auszugehen",
      "C": "Ja, auch frühere Befunde dürfen unabhängig vom Zweck der Überweisung weitergegeben werden",
      "D": "Nein, Befunde gelangen über die Patientin selbst an Fachärzte, nicht direkt"
    },
    "answer": "B",
    "explanation": "Bei einer Überweisung ist von einem Einverständnis zur Weitergabe der für die Mitbehandlung nötigen Informationen auszugehen. Die Weitergabe darf dabei den Zweck nicht überschreiten.",
    "id": 80
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Arbeitgeber verlangt von der behandelnden Ärztin die Diagnose einer Mitarbeiterin mit Lupus. Wie verhält sie sich?",
    "options": {
      "A": "Sie nennt die Diagnose, da der Arbeitgeber das Gehalt fortzahlt und ein Anrecht hat",
      "B": "Sie nennt die Diagnose, wenn der Personalleiter am Telefon seine Identität belegt",
      "C": "Sie teilt keine Diagnose mit; die Bescheinigung für den Arbeitgeber nennt keine",
      "D": "Sie gibt die Diagnose weiter, wenn die Erkrankung ansteckend sein könnte"
    },
    "answer": "C",
    "explanation": "Die Schweigepflicht gilt gegenüber dem Arbeitgeber. Die für ihn bestimmte Ausfertigung der AU-Bescheinigung nennt keine Diagnose; eine Weitergabe wäre nur mit Entbindung zulässig.",
    "id": 81
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Die Polizei ruft in der Notaufnahme an und fragt, ob ein bestimmter Mann mit Alkoholentzugsdelir dort liegt und welche Diagnose er hat. Was ist richtig?",
    "options": {
      "A": "Die Auskunft ist zulässig, weil Polizisten Amtsträger sind und Ärzte ihnen gegenüber auskunftspflichtig sind",
      "B": "Ohne Entbindung oder gesetzliche Befugnis erteilt sie keine Auskunft, auch nicht telefonisch",
      "C": "Die Auskunft ist zulässig, wenn die Polizei sich glaubhaft ausweist und den Anlass nennt",
      "D": "Es darf die Diagnose genannt werden, der Aufenthalt auf der Station bleibt geheim"
    },
    "answer": "B",
    "explanation": "Polizei und Staatsanwaltschaft haben ohne gesetzliche Grundlage oder Entbindung keinen Anspruch auf Patientendaten. Auch die Mitteilung, dass jemand Patient ist, unterliegt der Schweigepflicht.",
    "id": 82
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Staatsanwalt lädt eine Ärztin als Zeugin in einem Strafverfahren gegen ihren Patienten. Was gilt für die Aussage?",
    "options": {
      "A": "Sie muss aussagen, da Strafverfolgung die ärztliche Verschwiegenheit aufhebt",
      "B": "Sie muss aussagen, soweit es um Befunde geht, die nicht als Diagnose gelten",
      "C": "Sie darf schweigen, wenn sie den Patienten länger als zehn Jahre behandelt",
      "D": "Sie hat ein Zeugnisverweigerungsrecht, solange der Patient sie nicht entbunden hat"
    },
    "answer": "D",
    "explanation": "Ärzte können sich auf das Zeugnisverweigerungsrecht berufen, wenn sie nicht entbunden wurden. Bei wirksamer Entbindung entscheiden sie selbst, ob sie aussagen.",
    "id": 83
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Die Söhne eines verstorbenen Patienten verlangen Einsicht in die Akte, weil sie einen Behandlungsfehler vermuten. Was gilt nach § 630g BGB?",
    "options": {
      "A": "Erben können Einsicht verlangen, soweit der Wille des Verstorbenen nicht entgegensteht",
      "B": "Erben haben keinen Anspruch, da das Recht höchstpersönlich ist und mit dem Tod erlischt",
      "C": "Die Söhne erhalten Einsicht auch dann, wenn der Verstorbene sie ausdrücklich ausgeschlossen hat",
      "D": "Einsicht erhält allein die Staatsanwaltschaft, die Familie hat keinen Anspruch"
    },
    "answer": "A",
    "explanation": "Nach dem Tod können Erben und nächste Angehörige Einsicht verlangen, wenn sie vermögensrechtliche oder immaterielle Interessen geltend machen. Ein entgegenstehender Wille des Verstorbenen schließt dies aus.",
    "id": 84
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein 74-jähriger Patient im Delir zieht sich wiederholt Zugänge und will die Station verlassen. Der Arzt erwägt eine Fixierung. Welche rechtliche Anforderung besteht?",
    "options": {
      "A": "Der Arzt ordnet die Fixierung nach eigenem Ermessen an und führt sie über längere Zeit fort",
      "B": "Gerichtliche Genehmigung nötig; bei Gefahr im Verzug ist sie unverzüglich nachzuholen",
      "C": "Die Zustimmung der Pflegedienstleitung genügt, ein Gericht ist nicht beteiligt",
      "D": "Die Fixierung ist zulässig, sobald ein Angehöriger telefonisch zugestimmt hat"
    },
    "answer": "B",
    "explanation": "Fixierung ist ein schwerer Eingriff in die Freiheit. Nach Rechtsprechung und Gesetz braucht sie eine richterliche Genehmigung; bei akuter Gefahr ist sie sofort zulässig, die Genehmigung muss aber unverzüglich nachgeholt werden.",
    "id": 85
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Betreuerin möchte für ihren Betreuten eine ärztliche Zwangsmaßnahme gegen dessen natürlichen Willen durchsetzen. Welche Bedingung verlangt das Betreuungsrecht?",
    "options": {
      "A": "Stationär, als letztes Mittel, mit gerichtlicher Genehmigung und nach Überzeugungsversuch",
      "B": "Zulässig, sobald der Betreuer zustimmt und die Maßnahme dem Betreuten als vorteilhaft gilt",
      "C": "Ambulant in der Praxis, wenn der Hausarzt die Notwendigkeit bescheinigt",
      "D": "Sie ist bei Minderjährigen vorgesehen und für Erwachsene untersagt"
    },
    "answer": "A",
    "explanation": "Eine Zwangsbehandlung kommt nur als Ultima Ratio in Betracht: stationär, nach ernsthaftem Überzeugungsversuch und mit Genehmigung des Gerichts. Eine bloße Zustimmung des Betreuers genügt nicht.",
    "id": 86
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient hat mündlich in eine Lumbalpunktion eingewilligt, aber keinen Bogen unterschrieben. Ist die Einwilligung wirksam?",
    "options": {
      "A": "Nein, ohne Unterschrift ist die Einwilligung unwirksam und die Maßnahme ein Behandlungsfehler",
      "B": "Ja, die Einwilligung ist formfrei; die Unterschrift dient dem Nachweis",
      "C": "Ja, wenn zwei Zeugen im Raum waren und das Gespräch bestätigen",
      "D": "Nein, bei Punktionen muss die Einwilligung notariell beglaubigt werden"
    },
    "answer": "B",
    "explanation": "Die Einwilligung unterliegt keiner Formvorschrift. Die Unterschrift ist ein Beweismittel, aber keine Wirksamkeitsvoraussetzung; die Dokumentation sollte das Gespräch trotzdem festhalten.",
    "id": 87
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin unterschreibt einen Aufklärungsbogen, ohne mit der Ärztin gesprochen zu haben. Wie beurteilt das Recht diese Situation?",
    "options": {
      "A": "Das Gespräch wird nicht ersetzt; die Aufklärung muss mündlich erfolgen",
      "B": "Die Aufklärung ist wirksam, wenn der Bogen ausgefüllt und unterschrieben ist",
      "C": "Die Aufklärung ist wirksam, wenn die Patientin Medizinerin ist, auch ohne Gespräch",
      "D": "Das Gespräch kann durch ein Video ersetzt werden, in dem keine Rückfragen möglich sind"
    },
    "answer": "A",
    "explanation": "Nach § 630e BGB muss die Aufklärung mündlich erfolgen; Unterlagen in Textform sind ergänzend. Eine Unterschrift ohne Gespräch belegt keine wirksame Aufklärung.",
    "id": 88
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Vor einer Therapie mit einem TNF-Inhibitor (Biologikum) bei Spondyloarthritis fehlen Hinweise auf Infektrisiko und Tuberkulose-Screening im Gespräch. Welche Aussage trifft zu?",
    "options": {
      "A": "Hinweise zum Infektrisiko sind entbehrlich, weil die Fachinformation das bereits enthält",
      "B": "Schwere Infektionen und Tuberkulose-Reaktivierung zählen zu den typischen Risiken und sind zu nennen",
      "C": "Es genügt, über die Kosten zu informieren, medizinische Risiken sind Sache des Herstellers",
      "D": "Über Risiken muss erst aufgeklärt werden, wenn der Patient danach fragt"
    },
    "answer": "B",
    "explanation": "Zu den typischen, schwerwiegenden Risiken einer TNF-Inhibitor-Therapie zählen schwere Infektionen und die Reaktivierung einer latenten Tuberkulose. Darüber ist auch ungefragt aufzuklären.",
    "id": 89
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Arzt möchte ein Medikament außerhalb seiner Zulassung (Off-Label-Use) bei einer seltenen Vaskulitis einsetzen. Was muss er der Patientin mitteilen?",
    "options": {
      "A": "Dass die Zulassung fehlt, wie die Datenlage ist und welche Risiken und Alternativen bestehen",
      "B": "Nichts Besonderes, denn zugelassene Wirkstoffe dürfen unabhängig von der Indikation eingesetzt werden",
      "C": "Dass die Krankenkasse die Kosten übernimmt, damit sie dem Einsatz zustimmt",
      "D": "Dass der Einsatz ein Heilversuch ist, für den keine Aufklärung geschuldet ist"
    },
    "answer": "A",
    "explanation": "Beim Off-Label-Use muss besonders sorgfältig aufgeklärt werden: über die fehlende Zulassung, die Datenlage, Risiken und Alternativen. Eine Kostenübernahme ist nicht gesichert.",
    "id": 90
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Bei einer klinischen Prüfung eines neuen Biologikums bei rheumatoider Arthritis soll ein Patient aufgenommen werden. Welche Voraussetzung gehört zur rechtlichen Absicherung?",
    "options": {
      "A": "Die Zustimmung des Krankenhausträgers, eine Ethikkommission ist nicht beteiligt",
      "B": "Die Information über die Teilnahme nach der Behandlung, um ihn nicht zu verunsichern",
      "C": "Eine Zulassung im Ausland, dann entfällt die Einwilligung des Patienten",
      "D": "Eine positive Bewertung der Ethikkommission und die informierte Einwilligung des Patienten"
    },
    "answer": "D",
    "explanation": "Klinische Prüfungen am Menschen setzen eine Bewertung durch die Ethikkommission und die informierte, freiwillige Einwilligung voraus. Eine Aufklärung im Nachhinein oder eine Auslandszulassung ersetzt dies nicht.",
    "id": 91
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit Dialysepflicht lehnt wegen einer Patientenverfügung die Fortsetzung ab, obwohl er einwilligungsfähig ist. Wie ist das zu werten?",
    "options": {
      "A": "Der Abbruch ist Tötung auf Verlangen und strafbar, daher muss weiterbehandelt werden",
      "B": "Die Ablehnung gilt, wenn zwei Fachärzte der Nephrologie sie bestätigen",
      "C": "Der Wunsch ist zu respektieren; Beratung und Palliativversorgung werden angeboten",
      "D": "Der Patient darf ablehnen, wenn die Familie dem zustimmt"
    },
    "answer": "C",
    "explanation": "Ein einwilligungsfähiger Patient darf jede Behandlung ablehnen, auch lebenserhaltende. Das Beenden einer Behandlung auf seinen Wunsch ist keine strafbare Tötung auf Verlangen, die aktive Tötung (§ 216 StGB) bleibt verboten.",
    "id": 92
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit weit fortgeschrittener Krebserkrankung bittet seine Ärztin, ihm ein tödliches Medikament zu spritzen. Welche Aussage trifft zu?",
    "options": {
      "A": "Aktive Tötung auf Verlangen bleibt strafbar; Symptomlinderung und Therapieverzicht sind erlaubt",
      "B": "Sie ist zulässig, wenn der Patient zwei Wochen lang auf dem Wunsch besteht und zweimal ärztlich beraten wurde",
      "C": "Sie ist zulässig, wenn ein Zweitarzt die Prognose bestätigt hat",
      "D": "Sie ist strafbar, wenn Angehörige gegen den Wunsch protestieren"
    },
    "answer": "A",
    "explanation": "Die Tötung auf Verlangen ist nach § 216 StGB strafbar. Zulässig ist es, auf Wunsch lebensverlängernde Maßnahmen zu beenden und Beschwerden zu lindern.",
    "id": 93
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Bei einem 7-jährigen Kind soll eine einfache Blutentnahme erfolgen. Die Mutter ist anwesend, der Vater nicht. Wie ist die Einwilligung zu beurteilen?",
    "options": {
      "A": "Beide Eltern müssen auch bei einer Blutentnahme persönlich unterschreiben, sonst ist sie unwirksam",
      "B": "Das Kind entscheidet selbst, da es sich um einen kleinen Eingriff handelt",
      "C": "Bei Routineeingriffen darf auf die Einwilligung des anwesenden Elternteils vertraut werden",
      "D": "Die Einwilligung der Schule genügt, wenn die Klassenlehrerin den Termin bestätigt"
    },
    "answer": "C",
    "explanation": "Nach der Rechtsprechung gilt eine Abstufung: Bei Routineeingriffen darf der Arzt auf die Zustimmung des anwesenden Elternteils vertrauen. Bei schweren oder risikoreichen Eingriffen müssen beide Sorgeberechtigten einwilligen.",
    "id": 94
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine 16-Jährige bittet ohne Wissen ihrer Eltern um Beratung zu Verhütung. Was gilt für die Schweigepflicht?",
    "options": {
      "A": "Die Eltern müssen informiert werden, weil Minderjährige keine eigenen Gesundheitsdaten haben",
      "B": "Die Schweigepflicht gilt für Volljährige und endet bei Minderjährigen mit der Behandlung",
      "C": "Der Arzt darf der Schule Auskunft geben, damit das Kindeswohl gewahrt bleibt",
      "D": "Auch gegenüber den Eltern besteht Schweigepflicht; die Einsichtsfähige entscheidet selbst"
    },
    "answer": "D",
    "explanation": "Auch Minderjährige haben Anspruch auf Vertraulichkeit. Ist die Jugendliche einsichts- und urteilsfähig, entscheidet sie über Beratung und Weitergabe; Eltern erfahren nichts ohne ihre Zustimmung.",
    "id": 95
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit schwerer Anaphylaxie lehnt trotz Bewusstsein und Verständnis die intramuskuläre Adrenalingabe ab. Wie handeln Sie?",
    "options": {
      "A": "Sie respektieren die informierte Ablehnung, klären nochmals auf und dokumentieren",
      "B": "Sie geben das Adrenalin dennoch, weil Lebensrettung Vorrang vor dem Patientenwillen hat",
      "C": "Sie lassen den Patienten unbeaufsichtigt, da keine Behandlungspflicht mehr besteht",
      "D": "Sie lassen die Angehörigen entscheiden, obwohl der Patient ansprechbar ist"
    },
    "answer": "A",
    "explanation": "Ein einwilligungsfähiger Patient darf auch lebensrettende Maßnahmen ablehnen. Der Arzt klärt über die Folgen auf, bleibt behandlungsbereit und dokumentiert die Ablehnung.",
    "id": 96
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient war wegen eines Alkoholentzugsdelirs für zwei Tage nicht einwilligungsfähig und wurde währenddessen notfallmäßig behandelt. Er ist nun klar. Was folgt?",
    "options": {
      "A": "Er wird nicht informiert, weil die Behandlung bereits abgeschlossen ist",
      "B": "Er wird nachträglich informiert und entscheidet über weitere Schritte selbst",
      "C": "Die bisherigen Entscheidungen bleiben bindend, auch für weitere Therapieschritte",
      "D": "Er wird über Nebenwirkungen der verabreichten Medikamente informiert, mehr nicht"
    },
    "answer": "B",
    "explanation": "Sobald die Einwilligungsfähigkeit zurückkehrt, entscheidet der Patient wieder selbst. Er hat Anspruch auf nachträgliche Information über die Notfallmaßnahmen und auf Mitbestimmung bei weiteren Schritten.",
    "id": 97
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin mit Verdacht auf Riesenzellarteriitis lehnt die Steroidtherapie ab und möchte erst eine Zweitmeinung einholen. Wie beziehen Sie das Risiko in die Aufklärung ein?",
    "options": {
      "A": "Die Erblindungsgefahr wird nicht erwähnt, um die Patientin nicht zu beunruhigen",
      "B": "Das Steroid wird trotzdem verschrieben und die Patientin ohne Notiz entlassen",
      "C": "Auch die Folgen der Nichtbehandlung, etwa Erblindung, sind aufzuklären",
      "D": "Die weitere Behandlung wird abgelehnt, weil die Patientin der Empfehlung nicht folgt"
    },
    "answer": "C",
    "explanation": "Zur Aufklärung gehört auch, welche Folgen es hat, auf die Behandlung zu verzichten. Hier ist die drohende Erblindung entscheidend. Eine informierte Ablehnung wird dokumentiert, und die Behandlungsbereitschaft bleibt bestehen.",
    "id": 98
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein bewusstloser Patient wird reanimationspflichtig. Seine Angehörigen legen eine unklare Verfügung vor, deren Echtheit niemand prüfen kann. Wie ist zu verfahren?",
    "options": {
      "A": "Die Reanimation unterbleibt, weil Angehörige die Verfügung vorgelegt haben",
      "B": "Zuerst entscheidet ein Gericht über die Gültigkeit der Verfügung, dann wird gehandelt",
      "C": "Bei Unklarheit wird begonnen und später überprüft, was der Patient wollte",
      "D": "Der Notarzt entscheidet nach persönlicher Überzeugung ohne weitere Prüfung"
    },
    "answer": "C",
    "explanation": "Im Zweifel hat der Lebensschutz Vorrang: Die Behandlung wird begonnen, später kann sie bei nachweisbar entgegenstehendem Willen beendet werden. Eine unklare Verfügung bindet den Arzt nicht.",
    "id": 99
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientenakte liegt in der Praxis einer Rheumatologin. Wem steht das Eigentum an der Akte und wem das Einsichtsrecht zu?",
    "options": {
      "A": "Die Praxis hat das Aktenmaterial, die Patientin hat Einsichtsrecht in die Inhalte",
      "B": "Die Akte gehört der Patientin, die das Original verlangen kann",
      "C": "Die Akte gehört der Krankenkasse, da sie die Behandlung bezahlt hat",
      "D": "Die Akte gehört dem Gesundheitsamt, das die Unterlagen verwaltet und aufbewahrt"
    },
    "answer": "A",
    "explanation": "Die Akte verbleibt als Unterlage der Praxis bei der Ärztin, die Patientin hat aber Anspruch auf Einsicht und auf Abschriften. Die Krankenkasse hat kein Eigentumsrecht.",
    "id": 100
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Welche Aussage zur Berufsordnung der Ärztinnen und Ärzte trifft zu?",
    "options": {
      "A": "Sie müssen sich ausreichend gegen Haftpflichtansprüche versichern",
      "B": "Eine Berufshaftpflichtversicherung ist freiwillig und wird Selbstständigen empfohlen",
      "C": "Die Versicherung ist Sache des Arbeitgebers, die Berufsordnung regelt dazu nichts",
      "D": "Die Pflicht entfällt, wenn die Ärztin im Krankenhaus angestellt arbeitet"
    },
    "answer": "A",
    "explanation": "Die Berufsordnung verpflichtet Ärztinnen und Ärzte, sich ausreichend gegen Haftpflichtansprüche zu versichern. Auch Angestellte prüfen, ob der Arbeitgeber sie mit abdeckt; frei von der Pflicht sind sie nicht.",
    "id": 101
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Pharmaunternehmen bietet einem Rheumatologen eine Reise zu einem Kongress an, deren Kosten es trägt, dazu eine Verordnungsempfehlung für sein Biologikum. Wie ist das berufsrechtlich zu sehen?",
    "options": {
      "A": "Die Annahme ist erlaubt, wenn der Betrag unter 500 Euro liegt und versteuert wird",
      "B": "Zuwendungen, die die Unabhängigkeit beeinflussen können, dürfen nicht angenommen werden",
      "C": "Die Annahme ist erlaubt, wenn der Arzt schriftlich seine Unabhängigkeit zusichert",
      "D": "Die Annahme ist erlaubt, wenn er das Biologikum bereits häufig verordnet hat"
    },
    "answer": "B",
    "explanation": "Ärzte dürfen keine Geschenke oder Vorteile annehmen, die geeignet sind, ihre Unabhängigkeit bei Verordnungen zu gefährden. Betragsgrenzen oder Zusicherungen heilen den Interessenkonflikt nicht.",
    "id": 102
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Ärztin delegiert an eine Pflegefachkraft die subkutane Gabe eines Biologikums bei einer Patientin mit rheumatoider Arthritis. Welche Aussage zur Delegation trifft zu?",
    "options": {
      "A": "Medikamentengaben dürfen nicht delegiert werden, sondern erfolgen persönlich durch den Arzt",
      "B": "Delegierbar mit ärztlicher Anordnung und Kontrolle; Diagnose und Indikation bleiben beim Arzt",
      "C": "Mit der Delegation geht die Verantwortung auf die Pflegekraft über",
      "D": "Delegation ist zulässig, wenn die Patientin schriftlich zugestimmt hat und eine Zweitärztin anwesend ist"
    },
    "answer": "B",
    "explanation": "Ärztliche Kernleistungen wie Diagnosestellung und Indikation sind nicht delegierbar. Einfache Injektionen können qualifizierten Pflegekräften übertragen werden, wobei Anordnung und Überwachung beim Arzt bleiben.",
    "id": 103
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Assistenzärztin im ersten Jahr soll nachts allein eine schwierige Spinalanästhesie durchführen, die sie bisher nie gesehen hat. Welches Rechtsprinzip ist dabei von Bedeutung?",
    "options": {
      "A": "Das Übernahmeverschulden bei Maßnahmen, denen der Arzt nicht gewachsen ist",
      "B": "Das Vertrauensprinzip, nach dem Ärzte für Fehler von Berufsanfängern nicht haften",
      "C": "Das Delegationsverbot, das Assistenzärzten das Durchführen von Eingriffen untersagt",
      "D": "Das Schmerzensgeldprinzip, wonach bei Anfängern die Haftung ausgeschlossen ist"
    },
    "answer": "A",
    "explanation": "Es gilt der Facharztstandard. Wer die Maßnahme nicht beherrscht, muss die Übernahme ablehnen und Hilfe anfordern, sonst haftet er wegen Übernahmeverschuldens.",
    "id": 104
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Nach welchem Maßstab ist ärztliches Handeln nach § 630a Abs. 2 BGB zu beurteilen?",
    "options": {
      "A": "Nach dem zum Behandlungszeitpunkt bestehenden anerkannten fachlichen Standard",
      "B": "Nach dem neuesten Studienstand, auch wenn er noch nicht anerkannt ist",
      "C": "Nach dem Standard der Region, in der der Patient wohnt",
      "D": "Nach den Wünschen des Patienten, die den medizinischen Standard ersetzen"
    },
    "answer": "A",
    "explanation": "Maßgeblich ist der zum Zeitpunkt der Behandlung anerkannte fachliche Standard, nicht erst später gewonnene Erkenntnisse. Abweichungen sind nur bei entsprechender Vereinbarung und Aufklärung zulässig.",
    "id": 105
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Arzt stellt einer gesunden Bekannten auf Wunsch eine Bescheinigung aus, sie sei wegen einer Krankheit arbeitsunfähig, ohne sie untersucht zu haben. Welche Folge ist möglich?",
    "options": {
      "A": "Es ist ein Kavaliersdelikt ohne rechtliche Folgen, sofern die Bekannte zustimmt",
      "B": "Es ist zulässig, wenn der Arzt die Bekannte schon lange kennt",
      "C": "Es verstößt gegen interne Praxisregeln, die die Kasse nicht beanstandet",
      "D": "Das Ausstellen unrichtiger Gesundheitszeugnisse ist strafbar und berufsrechtlich relevant"
    },
    "answer": "D",
    "explanation": "Unrichtige Gesundheitszeugnisse auszustellen, ist strafbar. Eine Bescheinigung setzt eine ärztliche Untersuchung voraus; persönliche Bekanntschaft ersetzt sie nicht.",
    "id": 106
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Ein Patient mit Verdacht auf eine hereditäre Erkrankung möchte das Ergebnis eines Gentests ausdrücklich nicht erfahren. Wie ist das einzuordnen?",
    "options": {
      "A": "Es besteht eine Pflicht, das Testergebnis dem Patienten mitzuteilen, damit er entscheiden kann",
      "B": "Das Ergebnis muss den Angehörigen mitgeteilt werden, damit sie sich schützen können",
      "C": "Das Ergebnis wird dem Arbeitgeber gemeldet, weil dieser eine Fürsorgepflicht hat",
      "D": "Das Recht auf Nichtwissen ist zu achten; der Verzicht wird dokumentiert"
    },
    "answer": "D",
    "explanation": "Zur Selbstbestimmung gehört auch das Recht, bestimmte Informationen nicht erfahren zu wollen. Der Arzt respektiert den Verzicht und gibt Ergebnisse nicht an Dritte weiter.",
    "id": 107
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Die Patientin mit SLE möchte eine Zweitmeinung einholen und bittet um die Unterlagen. Wie reagieren Sie?",
    "options": {
      "A": "Sie unterstützen den Wunsch und stellen Befunde und Kopien bereit, die erste Kopie ist kostenfrei",
      "B": "Sie raten ab, weil eine Zweitmeinung das Vertrauensverhältnis zerstört",
      "C": "Sie händigen die Entlassungsbriefe aus und behalten Laborwerte und Bilder zurück",
      "D": "Sie verlangen, dass die Patientin das Honorar der Zweitmeinung zuvor beglichen hat"
    },
    "answer": "A",
    "explanation": "Das Recht auf eine Zweitmeinung gehört zur Selbstbestimmung der Patientin. Befunde und Abschriften sind herauszugeben; nach Art. 15 DSGVO ist die erste Kopie kostenlos.",
    "id": 108
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Patientin berichtet, ihr Hausarzt habe der Versicherung ohne ihre Zustimmung einen vollständigen Befundbericht übersandt. Wie ist die Weitergabe zu beurteilen?",
    "options": {
      "A": "Sie war zulässig, weil Versicherungen Anspruch auf Einsicht in sämtliche Befunde haben",
      "B": "Sie war zulässig, wenn der Bericht per verschlüsselter E-Mail versandt wurde",
      "C": "Sie war zulässig, da die Patientin bei Vertragsschluss stillschweigend zugestimmt hat",
      "D": "Sie war ohne Entbindung unzulässig und kann strafbar sein"
    },
    "answer": "D",
    "explanation": "Private Versicherungen dürfen Befunde nur mit wirksamer Entbindung von der Schweigepflicht erhalten. Verschlüsselung oder angebliche stillschweigende Zustimmung machen die Weitergabe nicht rechtmäßig.",
    "id": 109
  },
  {
    "domain": "berufsrecht_aufklaerung",
    "question": "Eine Ärztin informiert sich im Intranet über Behandlungsstandards und stellt fest, dass ihre Aufklärung bei einer Gichtpatientin lückenhaft dokumentiert war. Was ist beweisrechtlich ratsam?",
    "options": {
      "A": "Die Dokumentation unterlassen, weil sie erst bei einem Rechtsstreit relevant wird",
      "B": "Die Dokumentation erst nach Abschluss der Behandlung nachträglich zusammenfassen",
      "C": "Die Aufklärung durch eine Standardformel im Formular ersetzen, ohne Hinweise zum Gespräch",
      "D": "Aufklärung, Inhalt, Zeitpunkt und Einwilligung zeitnah und individuell in der Akte festhalten"
    },
    "answer": "D",
    "explanation": "Gerichte werten nicht dokumentierte Maßnahmen als nicht erfolgt. Deshalb sollten wesentliche Inhalte der Aufklärung zeitnah und individuell festgehalten werden; ein bloßes Formular ersetzt das nicht.",
    "id": 110
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Bei der Leichenschau in der Wohnung eines 84-jährigen Mannes finden Sie fehlende Atmung, keinen tastbaren Puls, weite lichtstarre Pupillen und kühle Haut. Welcher Befund gilt als zuverlässiges Todeszeichen?",
    "options": {
      "A": "Weite, lichtstarre Pupillen auf beiden Seiten",
      "B": "Fehlender Radialispuls bei fehlender Atmung",
      "C": "Abgekühlte Haut an Händen und Füßen",
      "D": "Totenflecken an den abhängigen Körperstellen des Rumpfes"
    },
    "answer": "D",
    "explanation": "Zu den sicheren Todeszeichen zählen Totenflecken, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen. Pupillenweite, Puls und Hauttemperatur können bei Unterkühlung, Vergiftung oder Schock täuschen und beweisen den Tod nicht.",
    "id": 111
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Eine Leiche liegt seit etwa vier Stunden auf dem Rücken. Bei der Untersuchung wird sie in Bauchlage gedreht. Wie verhalten sich die Totenflecken?",
    "options": {
      "A": "Sie bleiben am Rücken unverändert und fixiert, weil nach vier Stunden bereits die Hämolyse abgeschlossen ist",
      "B": "Sie verschwinden und treten erst nach zwölf Stunden erneut auf",
      "C": "Sie lassen sich noch wegdrücken und wandern teilweise in die neu abhängigen Regionen",
      "D": "Sie färben sich grün, was beginnende Fäulnis anzeigt"
    },
    "answer": "C",
    "explanation": "Totenflecken entstehen nach etwa 20 bis 60 Minuten und sind in den ersten Stunden noch verlagerbar. Erst nach rund 12 Stunden sind sie weitgehend fixiert. Grünliche Verfärbungen gehören zur Fäulnis und treten erst nach Tagen auf.",
    "id": 112
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Aussage zur Totenstarre trifft zu?",
    "options": {
      "A": "Sie beginnt an den Füßen und schreitet zum Kopf fort, weil dort die Muskelmasse am größten ist",
      "B": "Sie ist nach 30 Minuten ausgeprägt, bei Kälte noch schneller",
      "C": "Sie bleibt bei Raumtemperatur etwa zwei Wochen erhalten",
      "D": "Sie beginnt meist an Kiefer und Nacken und breitet sich nach unten aus"
    },
    "answer": "D",
    "explanation": "Die Totenstarre folgt der Nysten-Regel und beginnt nach 2 bis 4 Stunden an den kleinen Kaumuskeln. Sie ist nach 6 bis 12 Stunden voll ausgeprägt und löst sich nach 2 bis 3 Tagen. Kälte verzögert, Wärme beschleunigt den Ablauf.",
    "id": 113
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Eine 79-jährige Patientin stürzte vor sechs Wochen in der Küche und erlitt eine Schenkelhalsfraktur. Nach der Operation entwickelte sie eine Pneumonie und starb gestern im Pflegeheim. Welche Todesart tragen Sie in die Todesbescheinigung ein?",
    "options": {
      "A": "Natürlicher Tod, weil die Pneumonie die unmittelbare Todesursache war",
      "B": "Ungeklärte Todesart, weil zwischen Sturz und Tod sechs Wochen liegen",
      "C": "Natürlicher Tod, weil die Patientin im Pflegeheim ärztlich betreut wurde",
      "D": "Nichtnatürlicher Tod, weil die Kausalkette mit dem Sturz als äußerem Ereignis beginnt"
    },
    "answer": "D",
    "explanation": "Liegt ein Unfall oder ein anderes äußeres Ereignis am Anfang der Kausalkette, ist der Tod nichtnatürlich, auch wenn er Wochen später durch eine Komplikation eintritt. Der zeitliche Abstand und der Sterbeort ändern daran nichts. Die Polizei ist zu verständigen.",
    "id": 114
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 71-jähriger Mann mit metastasiertem Bronchialkarzinom wird seit drei Monaten palliativ zu Hause betreut und ist am Morgen im Beisein seiner Frau verstorben. Sie kennen den Verlauf seit Wochen. Welche Todesart ist passend?",
    "options": {
      "A": "Ungeklärte Todesart, weil der Tod nicht im Krankenhaus eingetreten und kein Arzt anwesend war",
      "B": "Natürlicher Tod, Grundleiden metastasiertes Bronchialkarzinom",
      "C": "Ungeklärte Todesart, weil keine Obduktion vorliegt",
      "D": "Nichtnatürlicher Tod, weil eine palliative Opioidtherapie lief"
    },
    "answer": "B",
    "explanation": "Ein erwarteter Tod an einer bekannten, fortgeschrittenen Erkrankung ohne Hinweis auf äußere Einwirkung ist ein natürlicher Tod. Sterbeort und fehlende Obduktion sind kein Grund für eine andere Einstufung, und eine fachgerechte Schmerztherapie macht den Tod nicht nichtnatürlich.",
    "id": 115
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Die Angehörigen einer verstorbenen 58-jährigen Frau bitten Sie, aus Pietätsgründen auf das Entkleiden zu verzichten. Wie gehen Sie vor?",
    "options": {
      "A": "Sie erläutern, dass die Untersuchung am entkleideten Körper nötig ist, und führen sie respektvoll durch",
      "B": "Sie verzichten auf das Entkleiden, wenn der Tod zuvor zu erwarten war und die Angehörigen es ausdrücklich wünschen",
      "C": "Sie untersuchen Gesicht, Hände und Brustkorb, da Rücken und Beine kaum Hinweise liefern",
      "D": "Sie lassen die Angehörigen entkleiden und bestätigen, dass nichts auffällig war"
    },
    "answer": "A",
    "explanation": "Die Leichenschau erfolgt am unbekleideten Körper einschließlich Rücken, behaarter Kopfhaut und Körperöffnungen. Nur so werden Einstichstellen, Würgemale oder Verletzungen erkannt. Auch bei erwartetem Tod darf darauf nicht verzichtet werden.",
    "id": 116
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Bei der Leichenschau finden Sie Würgemale am Hals eines 45-jährigen Mannes in dessen Wohnung. Was ist das richtige Vorgehen?",
    "options": {
      "A": "Todesart ungeklärt ankreuzen, die Angehörigen informieren und die Bestattung freigeben, sobald diese es wünschen",
      "B": "Die Todesursache vermuten, den Leichnam säubern und zur Bestattung freigeben",
      "C": "Todesart nichtnatürlich ankreuzen, Polizei verständigen, Leichnam unverändert lassen",
      "D": "Todesart nichtnatürlich ankreuzen und die Meldung dem Hausarzt überlassen"
    },
    "answer": "C",
    "explanation": "Bei Hinweisen auf Fremdeinwirkung ist ein nichtnatürlicher Tod anzunehmen. Die Polizei muss verständigt werden, und der Leichnam sowie der Fundort dürfen nicht verändert werden, damit Spuren erhalten bleiben. Die Meldung kann nicht delegiert werden.",
    "id": 117
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 66-jähriger Patient verstirbt wenige Stunden, nachdem er laut Dokumentation versehentlich die zehnfache Dosis eines Medikaments erhalten hat. Wie bewerten Sie die Todesart?",
    "options": {
      "A": "Natürlich, weil der Patient in ärztlicher Obhut verstarb",
      "B": "Ungeklärt, bis der Chefarzt die Dokumentation geprüft und freigegeben hat",
      "C": "Nichtnatürlich, weil ein Medikationsfehler als äußeres Ereignis vorliegt",
      "D": "Natürlich, solange keine Obduktion den Fehler belegt"
    },
    "answer": "C",
    "explanation": "Ein Behandlungs- oder Medikationsfehler gilt als äußere Einwirkung. Der Tod ist nichtnatürlich, und die zuständigen Behörden sind zu informieren. Die Obhut im Krankenhaus oder eine interne Freigabe verändern die Einstufung nicht.",
    "id": 118
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Heimbewohner wird morgens um 7 Uhr leblos im Bett gefunden. Die Totenstarre ist am Kiefer und an den Armen ausgeprägt, die Totenflecken sind noch wegdrückbar. Zuletzt wurde er um 23 Uhr lebend gesehen. Was tragen Sie als Zeitangabe ein?",
    "options": {
      "A": "Sieben Uhr als Todeszeitpunkt, weil dies der Zeitpunkt der Feststellung durch den Arzt ist und alles andere Spekulation wäre",
      "B": "Auffindezeitpunkt 7 Uhr und einen geschätzten Zeitraum des Todes, als Schätzung gekennzeichnet",
      "C": "Dreiundzwanzig Uhr, weil der Patient zuletzt um diese Zeit lebend gesehen wurde",
      "D": "Keine Zeitangabe, weil sie für die Bescheinigung ohne Bedeutung ist"
    },
    "answer": "B",
    "explanation": "Auffindezeitpunkt und geschätzter Todeszeitpunkt werden getrennt angegeben. Der Befund passt zu einem Tod vor etwa sechs bis acht Stunden, ist aber nur eine Schätzung und muss als solche gekennzeichnet werden.",
    "id": 119
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wie ist die Todesursache in der Todesbescheinigung korrekt anzugeben?",
    "options": {
      "A": "Als Herz-Kreislauf-Stillstand, weil er den Tod beschreibt und den Ablauf abschließt",
      "B": "Als Auflistung aller Nebendiagnosen ohne Reihenfolge",
      "C": "Als Kausalkette von der unmittelbaren Ursache bis zum auslösenden Grundleiden",
      "D": "Als Vermutung der Angehörigen über den Ablauf des Sterbens"
    },
    "answer": "C",
    "explanation": "Der Herz-Kreislauf-Stillstand ist der Mechanismus jedes Todes und keine Todesursache. Gefragt ist die Kausalkette, in der das Grundleiden die Erkrankung ist, die den Ablauf in Gang gesetzt hat.",
    "id": 120
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Notfallsanitäter trifft als Erster bei einer leblosen Person mit Totenflecken und Totenstarre ein. Wer stellt die Todesbescheinigung aus?",
    "options": {
      "A": "Ein Arzt, weil Leichenschau und Todesbescheinigung Ärzten vorbehalten sind",
      "B": "Der Notfallsanitäter, weil er Totenflecken und Totenstarre zuverlässig als Todeszeichen erkennt",
      "C": "Der Bestatter, nachdem er den Leichnam übernommen und überführt hat",
      "D": "Ein Polizeibeamter am Auffindeort"
    },
    "answer": "A",
    "explanation": "Die Leichenschau und die Ausstellung der Todesbescheinigung sind Ärzten vorbehalten. Notfallsanitäter und Pflegekräfte dürfen den Tod nicht rechtsverbindlich feststellen, sondern müssen einen Arzt hinzuziehen.",
    "id": 121
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wer zeigt den Sterbefall beim Standesamt an, und bis wann muss dies geschehen?",
    "options": {
      "A": "Der leichenschauende Arzt, spätestens nach vierzehn Tagen, zusammen mit der Todesbescheinigung",
      "B": "Das Gesundheitsamt, innerhalb von sieben Tagen",
      "C": "Die Krankenkasse, am Tag nach dem Tod",
      "D": "Meist Bestatter oder Angehörige, spätestens am dritten Werktag nach dem Tod"
    },
    "answer": "D",
    "explanation": "Nach dem Personenstandsgesetz ist der Sterbefall spätestens am dritten auf den Tod folgenden Werktag beim Standesamt anzuzeigen. Das übernehmen in der Regel Bestatter oder Angehörige. Der Arzt stellt die Todesbescheinigung aus, zeigt den Sterbefall aber nicht an.",
    "id": 122
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Aussage zum vertraulichen Teil der Todesbescheinigung trifft zu?",
    "options": {
      "A": "Er enthält Todesart und Todesursache und wird verschlossen weitergegeben, Angehörige und Bestatter sehen ihn nicht",
      "B": "Er ist für den Bestatter bestimmt, damit dieser die Art der Bestattung und Überführung festlegen kann, ohne nachzufragen",
      "C": "Er enthält Name und Adresse und wird den Angehörigen ausgehändigt",
      "D": "Er wird nach dem Ausfüllen vernichtet, weil die Daten im nichtvertraulichen Teil stehen"
    },
    "answer": "A",
    "explanation": "Der vertrauliche Teil dient Gesundheitsbehörden und Statistik und trägt die medizinischen Angaben zu Todesart und Todesursache. Er wird im verschlossenen Umschlag weitergegeben und nicht an Angehörige oder Bestatter gegeben.",
    "id": 123
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Sie werden zu einer tot aufgefundenen Frau gerufen, deren Umgebung auf ein Verbrechen hindeuten könnte. Wie verhalten Sie sich am Fundort?",
    "options": {
      "A": "Den Leichnam zuerst ins Bett legen, damit die Angehörigen würdevoll Abschied nehmen können",
      "B": "Möglichst wenig verändern, nur Nötiges bewegen und Veränderungen dokumentieren",
      "C": "Fenster öffnen und lüften, um Gerüche zu beseitigen",
      "D": "Gegenstände in der Nähe des Leichnams einsammeln und dem Bestatter mitgeben"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf ein Verbrechen sind Spuren zu erhalten. Der Arzt bewegt nur, was für die Leichenschau nötig ist, hält jede Veränderung schriftlich fest und verständigt die Polizei.",
    "id": 124
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Toter wird mit einer Rektaltemperatur von 31 °C gefunden, die Raumtemperatur beträgt 20 °C. Mit der Faustregel eines Temperaturabfalls von etwa 0,5 bis 1 °C pro Stunde ab 37 °C schätzen Sie den Todeszeitpunkt. Welche Aussage passt?",
    "options": {
      "A": "Der Tod liegt etwa 31 Stunden zurück, weil Grad und Stunden einander entsprechen",
      "B": "Der Tod liegt weniger als zwei Stunden zurück, weil die Abkühlung zuerst schnell verläuft",
      "C": "Der Tod liegt grob zwischen sechs und zwölf Stunden zurück, die Schätzung bleibt ungenau",
      "D": "Der Tod liegt mehr als 24 Stunden zurück, weil die Abkühlung bei 20 °C zum Stillstand kommt"
    },
    "answer": "C",
    "explanation": "Ein Abfall von 6 °C entspricht bei 0,5 bis 1 °C pro Stunde grob sechs bis zwölf Stunden. Die Methode ist wegen Körperbau, Kleidung und Umgebung ungenau und dient nur der Orientierung.",
    "id": 125
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Eine bekannte Opiatabhängige wird mit Einstichstelle und Spritze neben dem Körper tot aufgefunden. Wie bewerten Sie die Todesart?",
    "options": {
      "A": "Natürlich, weil Abhängigkeit eine Krankheit ist und der Tod durch deren Folgen eintrat",
      "B": "Natürlich, solange keine Obduktion eine Überdosis belegt",
      "C": "Nichtnatürlich, weil Hinweise auf eine Vergiftung durch Drogenkonsum bestehen",
      "D": "Ungeklärt, jedoch ohne Verständigung der Polizei, weil die Abhängigkeit bekannt war"
    },
    "answer": "C",
    "explanation": "Eine Überdosis oder Vergiftung ist ein äußeres Ereignis, der Tod ist deshalb nichtnatürlich. Die Polizei ist zu verständigen. Die bekannte Abhängigkeit ersetzt weder die Einstufung noch die Meldung.",
    "id": 126
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wann kreuzen Sie bei der Todesart die Angabe 'ungeklärt' an?",
    "options": {
      "A": "Wenn die Angehörigen der Leichenschau widersprechen oder eine Obduktion ausdrücklich ablehnen wollen",
      "B": "Wenn der Tod außerhalb eines Krankenhauses eintrat",
      "C": "Wenn Umstände keine Zuordnung erlauben und ein nichtnatürlicher Tod nicht auszuschließen ist",
      "D": "Wenn mehr als eine Vorerkrankung bekannt war"
    },
    "answer": "C",
    "explanation": "Ungeklärt ist die Todesart, wenn Befunde und Umstände weder einen natürlichen noch einen nichtnatürlichen Tod belegen und ein nichtnatürlicher Tod nicht auszuschließen ist. Dann wird wie bei einem nichtnatürlichen Tod die Polizei verständigt.",
    "id": 127
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wie schnell muss die Leichenschau nach der Aufforderung durch Angehörige oder Pflegepersonal erfolgen?",
    "options": {
      "A": "Innerhalb von 48 Stunden, nachts erst am folgenden Morgen",
      "B": "Unverzüglich, also ohne schuldhaftes Zögern",
      "C": "Am nächsten Werktag während der Sprechzeiten",
      "D": "Erst nach Ablauf der Totenstarre, etwa nach zwölf Stunden"
    },
    "answer": "B",
    "explanation": "Die Leichenschau ist unverzüglich durchzuführen. Sprechzeiten oder das Abwarten der Totenstarre sind keine Gründe, den Termin hinauszuschieben.",
    "id": 128
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein sechsjähriger Junge zeigt Fieber, Konjunktivitis, Husten, Koplik-Flecken und ein beginnendes Exanthem hinter den Ohren. Welche Pflicht ergibt sich für Sie nach dem Infektionsschutzgesetz?",
    "options": {
      "A": "Meldung erst nach Labornachweis, und zwar durch das Labor und nicht durch den behandelnden Arzt selbst",
      "B": "Nichtnamentliche Meldung binnen sieben Tagen an das Robert Koch-Institut",
      "C": "Namentliche Meldung des Verdachts an das Gesundheitsamt, unverzüglich, spätestens binnen 24 Stunden",
      "D": "Meldung erst bei Eintritt von Komplikationen wie einer Enzephalitis"
    },
    "answer": "C",
    "explanation": "Bei Masern sind Verdacht, Erkrankung und Tod namentlich meldepflichtig. Der feststellende Arzt meldet unverzüglich, spätestens binnen 24 Stunden nach Kenntnis, an das Gesundheitsamt. Der Labornachweis muss nicht abgewartet werden.",
    "id": 129
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 35-jähriger Patient mit Husten, Nachtschweiß und Gewichtsverlust hat im Röntgenbild Kavernen. Sie beginnen eine Tuberkulosetherapie, der Erregernachweis steht aus. Wie ist die Meldepflicht?",
    "options": {
      "A": "Namentliche Meldung der behandlungsbedürftigen Erkrankung, auch ohne Erregernachweis",
      "B": "Keine Meldepflicht, solange keine Kultur das Mycobacterium tuberculosis bestätigt hat",
      "C": "Meldung erst bei nachgewiesener Multiresistenz des Erregers",
      "D": "Nichtnamentliche Meldung, weil Patientendaten bei Tuberkulose geschützt sind"
    },
    "answer": "A",
    "explanation": "Meldepflichtig ist die Erkrankung an einer behandlungsbedürftigen Tuberkulose auch ohne bakteriologischen Nachweis, ebenso der Tod daran. Die Meldung ist namentlich und geht an das Gesundheitsamt.",
    "id": 130
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Bei einer Patientin wurde im Labor erstmals eine HIV-Infektion bestätigt. Wie ist die Meldung nach dem Infektionsschutzgesetz geregelt?",
    "options": {
      "A": "Der Arzt meldet namentlich an das Gesundheitsamt innerhalb von 24 Stunden nach der Diagnosestellung",
      "B": "Der Arzt meldet namentlich an den Arbeitgeber, damit Schutzmaßnahmen möglich sind",
      "C": "Das Labor meldet nichtnamentlich an das Robert Koch-Institut, eine namentliche Arztmeldung entfällt",
      "D": "Der Arzt meldet nichtnamentlich an das Gesundheitsamt binnen einer Woche"
    },
    "answer": "C",
    "explanation": "Der Nachweis von HIV wird vom Labor nichtnamentlich direkt an das Robert Koch-Institut gemeldet. Die Anonymität der Betroffenen soll gewahrt bleiben, daher gibt es keine namentliche Meldung durch den Arzt.",
    "id": 131
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 28-jähriger Koch in einer Kantine hat eine akute Hepatitis A mit positivem IgM. Welche Maßnahmen sind richtig?",
    "options": {
      "A": "Meldung erst bei Transaminasen über dem Fünffachen der Norm und sichtbarem Ikterus",
      "B": "Keine Meldung, aber Krankschreibung für eine Woche",
      "C": "Namentliche Meldung an das Gesundheitsamt und Tätigkeitsverbot im Lebensmittelbereich",
      "D": "Meldung an den Betriebsarzt der Kantine, der das Weitere veranlasst"
    },
    "answer": "C",
    "explanation": "Die akute Virushepatitis ist namentlich meldepflichtig. Im Lebensmittelbereich Tätige unterliegen zudem einem Tätigkeitsverbot nach dem Infektionsschutzgesetz, das das Gesundheitsamt aufhebt.",
    "id": 132
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Innerhalb welcher Frist muss eine namentliche Meldung nach § 6 Infektionsschutzgesetz an das Gesundheitsamt erfolgen?",
    "options": {
      "A": "Unverzüglich, spätestens binnen 24 Stunden nach Kenntnis",
      "B": "Innerhalb von 72 Stunden nach dem ersten Auftreten von Symptomen",
      "C": "Binnen einer Woche nach Vorliegen des Befundes",
      "D": "Am Quartalsende gesammelt mit der Abrechnung"
    },
    "answer": "A",
    "explanation": "Die Meldung hat unverzüglich zu erfolgen, spätestens innerhalb von 24 Stunden nach erlangter Kenntnis. Frist und Meldeweg sind nicht an Abrechnung oder Quartal gebunden.",
    "id": 133
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welches Gesundheitsamt ist für die Meldung einer Erkrankung in der Regel zuständig?",
    "options": {
      "A": "Das Gesundheitsamt am Praxissitz des meldenden Arztes, an dem die Diagnose gestellt wurde",
      "B": "Das für den Aufenthaltsort des Patienten zuständige Gesundheitsamt",
      "C": "Das Gesundheitsamt am Geburtsort des Patienten",
      "D": "Das Gesundheitsamt am Sitz des Arbeitgebers"
    },
    "answer": "B",
    "explanation": "Zuständig ist das Gesundheitsamt, in dessen Bezirk sich der Betroffene aufhält. Der Praxissitz des Arztes ist dafür nicht entscheidend, Geburtsort und Arbeitgeber ebenso wenig.",
    "id": 134
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Nach einer Impfung entwickelt ein Patient eine Enzephalitis. Besteht eine Meldepflicht?",
    "options": {
      "A": "Nein, Impfkomplikationen werden freiwillig an den Impfstoffhersteller und an die Aufsichtsbehörde gemeldet",
      "B": "Ja, aber nichtnamentlich an die Ständige Impfkommission",
      "C": "Ja, der Verdacht auf eine über die übliche Impfreaktion hinausgehende Schädigung ist namentlich meldepflichtig",
      "D": "Nein, erst wenn die Erkrankung länger als vier Wochen anhält"
    },
    "answer": "C",
    "explanation": "Der Verdacht einer gesundheitlichen Schädigung, die über das übliche Ausmaß einer Impfreaktion hinausgeht, ist nach dem Infektionsschutzgesetz namentlich an das Gesundheitsamt zu melden. Eine Mindestdauer ist nicht vorgesehen.",
    "id": 135
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "In einem Pflegeheim erkranken innerhalb von zwei Tagen sieben Bewohner an Erbrechen und Durchfall. Wie ist das nach dem Infektionsschutzgesetz zu bewerten?",
    "options": {
      "A": "Eine Meldung ist erst bei Blutbeimengung im Stuhl nötig",
      "B": "Pflegeheime melden Erkrankungen an die Heimaufsicht, nicht an das Gesundheitsamt",
      "C": "Gemeldet wird erst, wenn derselbe Erreger bei mindestens fünf Bewohnern nachgewiesen wurde",
      "D": "Ein Ausbruch mit wahrscheinlichem Zusammenhang ist unverzüglich dem Gesundheitsamt zu melden"
    },
    "answer": "D",
    "explanation": "Das gehäufte Auftreten gleichartiger Erkrankungen mit wahrscheinlichem epidemischem Zusammenhang ist meldepflichtig. Ein Erregernachweis oder eine Mindestzahl ist nicht Voraussetzung.",
    "id": 136
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Auf einer Intensivstation treten innerhalb einer Woche vier MRSA-Bakteriämien mit demselben Stamm auf. Wie melden Sie?",
    "options": {
      "A": "Erst nach Auswertung durch die Krankenhaushygiene, gesammelt am Ende des Quartals",
      "B": "Namentlich an den Arbeitgeber der betroffenen Patienten",
      "C": "Als gehäuftes nosokomiales Auftreten nichtnamentlich und unverzüglich an das Gesundheitsamt",
      "D": "An das Robert Koch-Institut statt an das Gesundheitsamt"
    },
    "answer": "C",
    "explanation": "Das gehäufte Auftreten nosokomialer Infektionen mit vermutetem epidemischem Zusammenhang ist nichtnamentlich unverzüglich, spätestens binnen 24 Stunden, dem Gesundheitsamt zu melden.",
    "id": 137
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Wanderer wird von einem auffällig zutraulichen Fuchs in die Hand gebissen. Wie verhalten Sie sich?",
    "options": {
      "A": "Es besteht keine Meldepflicht, weil Deutschland offiziell als tollwutfrei gilt und Füchse nicht infiziert sind",
      "B": "Die Meldung erfolgt erst, wenn Symptome einer Tollwut auftreten",
      "C": "Die Meldung erfolgt nichtnamentlich an das Veterinäramt",
      "D": "Wunde versorgen, die Verletzung namentlich melden und Postexpositionsprophylaxe prüfen"
    },
    "answer": "D",
    "explanation": "Die Verletzung eines Menschen durch ein tollwutverdächtiges Tier ist namentlich meldepflichtig, unabhängig von Symptomen. Die Wunde wird gründlich gereinigt, und die Indikation zur Postexpositionsprophylaxe wird geprüft.",
    "id": 138
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Mitarbeiter einer Großküche hat Durchfall, im Stuhl wurden Salmonellen nachgewiesen. Was gilt?",
    "options": {
      "A": "Er darf weiterarbeiten, wenn er Handschuhe trägt und die Hände regelmäßig desinfiziert",
      "B": "Tätigkeitsverbot im Umgang mit Lebensmitteln nach § 42 Infektionsschutzgesetz",
      "C": "Er darf arbeiten, sobald der Durchfall 24 Stunden abgeklungen ist",
      "D": "Er darf arbeiten, solange er keine Fleischverarbeitung übernimmt"
    },
    "answer": "B",
    "explanation": "Wer an Salmonellen erkrankt ist oder diese ausscheidet, darf im Lebensmittelbereich nicht tätig sein. Das Verbot besteht, bis das Gesundheitsamt oder der Arzt die Gefahr ausgeschlossen hat.",
    "id": 139
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wer erteilt die Erstbelehrung nach § 43 Infektionsschutzgesetz vor der erstmaligen Tätigkeit mit Lebensmitteln?",
    "options": {
      "A": "Der Arbeitgeber, ohne ärztliche Beteiligung",
      "B": "Das Gesundheitsamt oder ein von ihm beauftragter Arzt, mit schriftlicher Bescheinigung",
      "C": "Die Berufsgenossenschaft bei der Anmeldung",
      "D": "Der Hausarzt des Beschäftigten, der ein Gesundheitszeugnis nach eigener Untersuchung ausstellt"
    },
    "answer": "B",
    "explanation": "Die Erstbelehrung erteilt das Gesundheitsamt oder ein von ihm beauftragter Arzt und bescheinigt sie schriftlich. Folgebelehrungen übernimmt später der Arbeitgeber.",
    "id": 140
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein siebenjähriges Kind hatte Windpocken und möchte zurück in die Grundschule. Wann ist der Besuch frühestens wieder möglich?",
    "options": {
      "A": "Nach 14 Tagen, auch wenn noch frische Bläschen vorhanden sind",
      "B": "Sobald das Fieber gesunken ist, auch bei frischen Bläschen",
      "C": "Erst nach negativer PCR aus dem Bläscheninhalt des Kindes",
      "D": "Wenn alle Bläschen verkrustet sind und kein Neuausbruch mehr erfolgt"
    },
    "answer": "D",
    "explanation": "Nach dem Infektionsschutzgesetz gilt für Gemeinschaftseinrichtungen ein Besuchsverbot bei Windpocken, bis die Hautveränderungen abgeheilt sind. In der Regel genügt die Verkrustung aller Bläschen, eine PCR ist nicht erforderlich.",
    "id": 141
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Aussage zum Masernschutz nach dem Infektionsschutzgesetz trifft zu?",
    "options": {
      "A": "Nach 1970 Geborene in Gemeinschafts- oder medizinischen Einrichtungen müssen Impfschutz oder Immunität nachweisen",
      "B": "Der Nachweis gilt für Personen, die vor 1970 geboren sind und in medizinischen Einrichtungen mit Patientenkontakt arbeiten",
      "C": "Die Nachweispflicht entfällt für medizinisches Personal, weil es beruflich geschult ist",
      "D": "Ärzte melden fehlenden Nachweis dem Hausarzt des Betroffenen"
    },
    "answer": "A",
    "explanation": "Das Masernschutzgesetz verlangt einen Nachweis über zwei Impfungen oder Immunität für nach 1970 geborene Personen in Gemeinschaftseinrichtungen und medizinischen Einrichtungen, auch für das Personal. Fehlt der Nachweis, informiert die Leitung das Gesundheitsamt.",
    "id": 142
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Angabe gehört zur namentlichen Meldung einer Erkrankung nach dem Infektionsschutzgesetz?",
    "options": {
      "A": "Name der Krankenkasse samt Versichertennummer und Angaben zum Hausarzt des Betroffenen",
      "B": "Name, Anschrift, Geburtsdatum, Geschlecht, Diagnose oder Verdacht und Infektionsquelle",
      "C": "Religionszugehörigkeit des Patienten",
      "D": "Sozialversicherungsnummer des Arbeitgebers"
    },
    "answer": "B",
    "explanation": "Die namentliche Meldung enthält Personalien, Diagnose oder Verdacht, Untersuchungsbefunde und Angaben zu Infektionsquelle und Expositionsort. Versicherungs- und Religionsdaten gehören nicht dazu.",
    "id": 143
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 17-Jähriger hat Fieber, Kopfschmerz, Nackensteifigkeit und Petechien. Sie vermuten eine Meningokokkenerkrankung. Wie verfahren Sie?",
    "options": {
      "A": "Zuerst die Liquorkultur abwarten, damit das Gesundheitsamt gesicherte Daten und einen Erreger erhält",
      "B": "Die Therapie beginnt nach der Meldung, damit diese lückenlos ist",
      "C": "Die Meldung erfolgt nichtnamentlich und nach Abschluss der Behandlung",
      "D": "Sofort Antibiotika geben, den Verdacht namentlich melden und Kontaktpersonen abklären lassen"
    },
    "answer": "D",
    "explanation": "Bei Verdacht auf eine Meningokokken-Meningitis oder -Sepsis zählt jede Minute, die Therapie wird nicht aufgeschoben. Der Verdacht ist namentlich meldepflichtig, und das Gesundheitsamt koordiniert die Chemoprophylaxe der Kontaktpersonen.",
    "id": 144
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Eine Schreinerin schneidet sich bei der Arbeit tief in den Daumen, die Sehne ist betroffen, Arbeitsunfähigkeit über den Unfalltag hinaus ist zu erwarten. Wie gehen Sie vor?",
    "options": {
      "A": "Behandlung zu Lasten der Krankenkasse mit schriftlichem Hinweis an den Arbeitgeber über den Hergang",
      "B": "Vorstellung bei einem Durchgangsarzt, da ein Arbeitsunfall der gesetzlichen Unfallversicherung vorliegt",
      "C": "Selbst behandeln und den Arbeitgeber über die Verletzung informieren",
      "D": "Überweisung zur Betriebsärztin, die den Unfall der Krankenkasse meldet"
    },
    "answer": "B",
    "explanation": "Arbeitsunfälle fallen in die gesetzliche Unfallversicherung, nicht in die Krankenkasse. Bei Arbeitsunfähigkeit über den Unfalltag hinaus ist die Vorstellung bei einem Durchgangsarzt vorgesehen.",
    "id": 145
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wann muss der Arbeitgeber einen Arbeitsunfall dem Unfallversicherungsträger anzeigen?",
    "options": {
      "A": "Bei einer Verletzung, die einen Verbandwechsel erfordert, am selben Tag durch den Arzt",
      "B": "Bei Tod oder Arbeitsunfähigkeit über drei Kalendertage, binnen drei Tagen nach Kenntnis",
      "C": "Bei Arbeitsunfähigkeit von mehr als sechs Wochen, binnen vier Wochen",
      "D": "Bei Verletzungen mit Krankenhausaufenthalt, binnen vierzehn Tagen"
    },
    "answer": "B",
    "explanation": "Nach dem Sozialgesetzbuch VII ist ein Unfall anzuzeigen, wenn er zum Tod oder zu einer Arbeitsunfähigkeit von mehr als drei Kalendertagen führt. Die Frist beträgt drei Tage ab Kenntnis, zuständig ist der Arbeitgeber.",
    "id": 146
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Fliesenleger entwickelt ein Handekzem, das sich an Arbeitstagen verschlechtert und im Urlaub bessert. Welche Pflicht haben Sie als Arzt?",
    "options": {
      "A": "Die Anzeige liegt allein in der Entscheidung des Patienten, der dazu schriftlich zustimmen muss",
      "B": "Die Anzeige erfolgt erst nach Bestätigung durch den Betriebsarzt",
      "C": "Die Anzeige erfolgt an das Gesundheitsamt, nicht an die Unfallversicherung",
      "D": "Bei begründetem Verdacht besteht Anzeigepflicht an den Unfallversicherungsträger"
    },
    "answer": "D",
    "explanation": "Ärzte haben den begründeten Verdacht einer Berufskrankheit anzuzeigen. Der Patient wird informiert, seine Zustimmung ist nicht Voraussetzung. Zuständig ist der Unfallversicherungsträger.",
    "id": 147
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 32-jähriger Mann in akuter Psychose droht, sich aus dem Fenster zu stürzen, und lehnt jede Behandlung ab. Welche Voraussetzung muss für eine Unterbringung nach dem PsychKG erfüllt sein?",
    "options": {
      "A": "Erhebliche Gefahr für sich oder andere infolge der Erkrankung, nicht anders abwendbar",
      "B": "Die Ablehnung der Behandlung durch den Patienten genügt, wenn ein Arzt die Diagnose bestätigt hat",
      "C": "Die bloße Diagnose Schizophrenie bei Behandlungsverweigerung",
      "D": "Die Anordnung durch den Hausarzt ohne Beteiligung von Behörde oder Gericht"
    },
    "answer": "A",
    "explanation": "Eine Unterbringung gegen den Willen setzt eine erhebliche Selbst- oder Fremdgefährdung infolge einer psychischen Erkrankung voraus, die nicht auf mildere Weise abzuwenden ist. Diagnose oder Behandlungsverweigerung allein genügen nicht.",
    "id": 148
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Wer entscheidet über eine Unterbringung gegen den Willen des Betroffenen?",
    "options": {
      "A": "Der Chefarzt der Klinik, dessen schriftliche Anordnung für die gesamte Dauer ausreichend ist",
      "B": "Das Gesundheitsamt, dessen Amtsarzt endgültig entscheidet",
      "C": "Die Polizei, die eine Freiheitsentziehung über mehrere Wochen anordnet",
      "D": "Ein Richter, bei Gefahr im Verzug vorläufig, die Entscheidung folgt unverzüglich"
    },
    "answer": "D",
    "explanation": "Eine Freiheitsentziehung darf nach dem Grundgesetz nur durch einen Richter angeordnet werden. Bei Gefahr im Verzug ist ein vorläufiges Handeln möglich, die richterliche Entscheidung folgt dann unverzüglich.",
    "id": 149
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Rolle hat der Arzt im Verfahren einer Unterbringung?",
    "options": {
      "A": "Er stellt ein ärztliches Zeugnis zu Erkrankung und Gefährdung aus, das Gericht entscheidet",
      "B": "Er ordnet die Unterbringung an, das Gericht bestätigt sie anschließend ohne eigene Prüfung des Falls",
      "C": "Er unterschreibt den Antrag der Angehörigen, eine Begründung ist nicht erforderlich",
      "D": "Er informiert die Polizei, die den Betroffenen ohne weitere Prüfung unterbringt"
    },
    "answer": "A",
    "explanation": "Der Arzt belegt mit einem ärztlichen Zeugnis oder Gutachten Erkrankung, Gefährdung und fehlende Alternativen. Über die Unterbringung entscheidet das Gericht nach eigener Prüfung.",
    "id": 150
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein verwirrter Patient soll auf Station mit einer Fünf-Punkt-Fixierung gesichert werden, die voraussichtlich drei Stunden dauert. Was gilt?",
    "options": {
      "A": "Eine ärztliche Anordnung genügt für die ersten 24 Stunden, danach wird der Betreuer informiert",
      "B": "Die Anordnung der Stationsleitung ist ausreichend, wenn die Angehörigen schriftlich zustimmen",
      "C": "Die mündliche Einwilligung der Angehörigen ersetzt die richterliche Genehmigung bei Verwirrtheit",
      "D": "Sie ist eine Freiheitsentziehung, über etwa 30 Minuten braucht sie richterliche Genehmigung"
    },
    "answer": "D",
    "explanation": "Nach der Rechtsprechung des Bundesverfassungsgerichts ist eine nicht nur kurzzeitige Fixierung, also mehr als etwa 30 Minuten, eine Freiheitsentziehung mit Richtervorbehalt. Zudem ist eine ständige persönliche Überwachung nötig.",
    "id": 151
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein 18 Monate alter Junge wird mit Unterarmfraktur vorgestellt. Die Erklärung der Mutter wechselt, es bestehen Hämatome in verschiedenen Stadien. Was ist rechtlich zulässig?",
    "options": {
      "A": "Die Schweigepflicht untersagt die Weitergabe, solange kein Gerichtsbeschluss und keine Strafanzeige vorliegt",
      "B": "Nach Erörterung mit den Eltern darf das Jugendamt informiert werden, wenn Hilfe anders nicht erreichbar ist",
      "C": "Die Mutter muss schriftlich einwilligen, bevor das Jugendamt informiert werden darf",
      "D": "Das Jugendamt ist ohne vorherige Gespräche mit den Eltern zu informieren"
    },
    "answer": "B",
    "explanation": "Das Gesetz zur Kooperation und Information im Kinderschutz (KKG) erlaubt Geheimnisträgern, bei gewichtigen Anhaltspunkten das Jugendamt zu informieren, wenn Hilfe bei den Eltern nicht erreicht wird. Eine Einwilligung ist nicht nötig.",
    "id": 152
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Bei einem dreijährigen Mädchen bestehen akute Hinweise auf sexuellen Missbrauch durch einen Haushaltsangehörigen. Eine Rückkehr nach Hause droht. Wie gehen Sie vor?",
    "options": {
      "A": "Die Eltern auffordern, das Kind am nächsten Tag zur Kontrolle vorzustellen",
      "B": "Kind stationär schützen, sofort das Jugendamt einschalten und Befunde gerichtsverwertbar dokumentieren",
      "C": "Zuerst den Verdacht ausführlich mit den Eltern besprechen, bevor weitere Schritte eingeleitet werden",
      "D": "Auf die Bestätigung durch die Rechtsmedizin warten, bevor jemand informiert wird"
    },
    "answer": "B",
    "explanation": "Bei akuter Gefahr darf die Schweigepflicht im Rahmen des rechtfertigenden Notstands durchbrochen werden. Das Kind wird geschützt und das Jugendamt sofort eingeschaltet, ohne Täterkontakt durch ein Gespräch vorab.",
    "id": 153
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Sie sind unsicher, ob ein Verdacht auf Kindeswohlgefährdung ausreicht. Welche Möglichkeit sieht das Gesetz zur Kooperation und zum Kinderschutz vor?",
    "options": {
      "A": "Anspruch auf Beratung durch eine insoweit erfahrene Fachkraft mit pseudonymisierten Daten",
      "B": "Anspruch auf Beratung durch das Familiengericht, wobei die Identität des Kindes offengelegt wird",
      "C": "Anspruch auf Beratung durch die Staatsanwaltschaft vor einer Meldung",
      "D": "Pflicht, den Verdacht zunächst der Ärztekammer zu melden"
    },
    "answer": "A",
    "explanation": "Berufsgeheimnisträger haben Anspruch auf Beratung durch eine insoweit erfahrene Fachkraft, wobei die Daten pseudonymisiert werden. Das hilft, die Gefährdung einzuschätzen, bevor das Jugendamt informiert wird.",
    "id": 154
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Welche Aussage zu Notfallsanitätern trifft zu?",
    "options": {
      "A": "Sie benötigen für invasive Maßnahmen vorab eine schriftliche Anweisung des Hausarztes des Patienten",
      "B": "Sie dürfen bis zum Eintreffen des Arztes erlernte heilkundliche Maßnahmen gegen Lebensgefahr durchführen",
      "C": "Sie dürfen Medikamente verordnen und Rezepte für die weitere Behandlung ausstellen",
      "D": "Sie dürfen nach der Reanimation die Todesbescheinigung ausstellen"
    },
    "answer": "B",
    "explanation": "Das Notfallsanitätergesetz erlaubt Notfallsanitätern, in Notfällen heilkundliche Maßnahmen durchzuführen, die sie beherrschen und die zur Abwendung von Lebensgefahr nötig sind. Rezepte und Todesbescheinigungen bleiben Ärzten vorbehalten.",
    "id": 155
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Bei welcher Situation ist ein Notarzt laut Indikationskatalog vorgesehen?",
    "options": {
      "A": "Akuter Thoraxschmerz mit Infarktverdacht und instabilem Kreislauf",
      "B": "Leichte Knöchelverstauchung mit Schwellung und guter Beweglichkeit, Kreislauf stabil",
      "C": "Verdacht auf einen unkomplizierten Harnwegsinfekt mit Dysurie",
      "D": "Chronische Rückenschmerzen seit drei Monaten ohne neurologische Ausfälle"
    },
    "answer": "A",
    "explanation": "Ein Notarzt wird bei akuter Lebensgefahr oder drohender schwerer Funktionsstörung gerufen, etwa bei Verdacht auf Infarkt mit Instabilität. Stabile Beschwerden ohne Gefährdung gehören in die ambulante oder hausärztliche Versorgung.",
    "id": 156
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Erwachsener hat nachts Fieber von 38,5 °C und Halsschmerzen, die Vitalzeichen sind stabil. Wen ruft die Familie am sinnvollsten?",
    "options": {
      "A": "Den ärztlichen Bereitschaftsdienst unter 116117, da keine Lebensgefahr besteht",
      "B": "Den Rettungsdienst unter 112, weil bei Fieber eine Sepsis drohen könnte",
      "C": "Die Notaufnahme per Krankentransport auf eigene Kosten",
      "D": "Den Giftnotruf, weil Halsschmerzen eine Vergiftung anzeigen können"
    },
    "answer": "A",
    "explanation": "Bei stabilen Vitalzeichen und fehlender Lebensgefahr ist der ärztliche Bereitschaftsdienst unter 116117 der richtige Weg. Die 112 ist Notfällen mit akuter Gefahr vorbehalten.",
    "id": 157
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein vier Monate alter Säugling wird tot im Bettchen gefunden, ohne Verletzungen und ohne bekannte Vorerkrankung. Wie gehen Sie vor?",
    "options": {
      "A": "Natürlicher Tod, weil Säuglinge im Schlaf versterben können und keine weitere Abklärung nötig ist",
      "B": "Nichtnatürlicher Tod, weil die Eltern ohne weitere Hinweise verdächtig sind",
      "C": "Ungeklärt, doch die Eltern dürfen den Leichnam sofort selbst zum Bestatter bringen",
      "D": "Ungeklärte Todesart, Polizei und Rechtsmedizin einschalten, Eltern einfühlsam begleiten"
    },
    "answer": "D",
    "explanation": "Beim plötzlichen Säuglingstod ist die Ursache ohne Obduktion nicht zu klären, ein nichtnatürlicher Tod bleibt möglich. Deshalb wird die Todesart als ungeklärt angegeben und die Polizei verständigt. Die Eltern werden ohne Vorwurf begleitet.",
    "id": 158
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "Ein Mann wird tot in seinem Wagen in einer geschlossenen Garage gefunden, die Totenflecken sind auffallend hellrot. Wie deuten Sie den Befund?",
    "options": {
      "A": "Hinweis auf Kohlenmonoxidvergiftung, also nichtnatürlicher Tod, Polizei verständigen",
      "B": "Typischer Befund beim Verbluten, daher ist die Rechtsmedizin nicht erforderlich",
      "C": "Typischer Befund nach Ertrinken, daher natürlicher Tod",
      "D": "Normalbefund bei Herzinfarkt, daher natürlicher Tod"
    },
    "answer": "A",
    "explanation": "Kirschrote Totenflecken weisen auf Kohlenmonoxid, seltener auf Zyanid oder Kälte hin. In der Garage liegt eine Vergiftung nahe, der Tod ist nichtnatürlich, und die Polizei wird verständigt.",
    "id": 159
  },
  {
    "domain": "recht_leichenschau_meldung_mv",
    "question": "In einem Pflegeheim stirbt nachts ein Bewohner mit Palliativverfügung. Muss ein Arzt die Leichenschau übernehmen?",
    "options": {
      "A": "Ja, ein Arzt muss unverzüglich kommen, Pflegekräfte dürfen den Tod nicht rechtsverbindlich feststellen",
      "B": "Nein, die Pflegekraft darf bei erwartetem Tod die Todesbescheinigung selbst unterschreiben",
      "C": "Nein, bei erwartetem Tod kann die Leichenschau bis zum Wochenende warten",
      "D": "Nein, die telefonische Bestätigung des Hausarztes genügt"
    },
    "answer": "A",
    "explanation": "Auch bei erwartetem Tod ist die Leichenschau durch einen Arzt unverzüglich nötig. Pflegekräfte dürfen den Tod nicht rechtsverbindlich bescheinigen, und eine Fernbestätigung ersetzt die Untersuchung nicht.",
    "id": 160
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 47-jährige Patientin mit Verdacht auf Lupus erythematodes berichtet über eine Appendektomie vor 20 Jahren, eine Schilddrüsenunterfunktion und zwei frühere Klinikaufenthalte. In welchen Abschnitt der Anamnese gehören diese Angaben?",
    "options": {
      "A": "Familienanamnese mit den Erkrankungen naher Blutsverwandter",
      "B": "Vorerkrankungen und Operationen (Eigenanamnese)",
      "C": "Sozialanamnese mit Beruf, Wohnsituation und Unterstützung im Alltag",
      "D": "Systemanamnese als Befragung zu Beschwerden aller Organsysteme"
    },
    "answer": "B",
    "explanation": "Frühere Operationen, Klinikaufenthalte und chronische Erkrankungen bilden die Eigenanamnese. Die Familienanamnese betrifft Verwandte, die Sozialanamnese Lebensumstände, und die Systemanamnese fragt aktuelle Symptome je Organsystem ab.",
    "id": 161
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie untersuchen einen 66-jährigen Mann mit Harnverhalt und Unterbauchschmerz. Welche Reihenfolge ist bei der Untersuchung des Abdomens üblich?",
    "options": {
      "A": "Palpation, Perkussion, Auskultation und zum Schluss die Inspektion",
      "B": "Inspektion, Auskultation, Perkussion und zuletzt die Palpation",
      "C": "Perkussion zuerst, danach Palpation und erst am Ende die Auskultation",
      "D": "Auskultation nach tiefer Palpation, damit die Darmgeräusche besser hörbar werden"
    },
    "answer": "B",
    "explanation": "Am Abdomen wird erst geschaut und gehört, bevor getastet wird, weil Palpation und Perkussion die Darmgeräusche verändern können. Außerdem verschont man so einen schmerzhaften Bereich bis zum Schluss.",
    "id": 162
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 29-jährige Patientin kommt mit Schmerzen im Unterbauch zum Erstgespräch. Welche Einstiegsfrage ist am besten geeignet?",
    "options": {
      "A": "Haben Sie Schmerzen im Unterbauch, die in den Rücken ausstrahlen oder brennen?",
      "B": "Was führt Sie heute zu mir, und wie hat es angefangen?",
      "C": "Sind die Schmerzen eher stechend oder eher dumpf und ziehend, wenn Sie sich bewegen?",
      "D": "Sie waren bestimmt schon bei Ihrer Frauenärztin deswegen, oder?"
    },
    "answer": "B",
    "explanation": "Eine offene Einstiegsfrage lässt die Patientin in eigenen Worten erzählen und liefert die meisten Informationen. Geschlossene oder suggestive Fragen lenken das Gespräch zu früh und können wichtige Angaben verdecken.",
    "id": 163
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 52-jähriger Mann schildert plötzlich einsetzende Flankenschmerzen mit Übelkeit. Welche Angaben erfasst eine strukturierte Schmerzanamnese?",
    "options": {
      "A": "Schmerzstärke auf einer Skala von 0 bis 10 sowie Einnahme von Schmerzmitteln",
      "B": "Beruf, Familienstand, Wohnsituation und Anzahl der Kinder im Haushalt",
      "C": "Beginn, Lokalisation, Ausstrahlung, Charakter, Stärke, Verlauf und Begleitsymptome",
      "D": "Impfstatus, Reiseanamnese und Kontakt mit Tieren in den letzten Monaten"
    },
    "answer": "C",
    "explanation": "Die Schmerzanamnese beschreibt den Schmerz nach Zeit, Ort, Ausstrahlung, Qualität, Intensität, Verlauf und Begleitsymptomen. Die Stärke allein und Sozialdaten reichen nicht, um Ursachen einzugrenzen.",
    "id": 164
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 71-jähriger Patient gibt an, er nehme morgens eine weiße Tablette. Welches Vorgehen ist in der Medikamentenanamnese richtig?",
    "options": {
      "A": "Der Angabe des Patienten vertrauen und die Tablette als Blutdruckmittel notieren",
      "B": "Die Apotheke befragen und rezeptfreie Präparate weglassen, da sie unbedeutend sind",
      "C": "Medikamentenplan oder Packungen prüfen und auch rezeptfreie sowie pflanzliche Mittel erfragen",
      "D": "Den Patienten bitten, die Tabletten aus dem Gedächtnis zu nennen und Dosierungen sowie Einnahmezeiten zu schätzen"
    },
    "answer": "C",
    "explanation": "Eine verlässliche Medikamentenanamnese stützt sich auf Plan, Packungen oder Rücksprache mit Hausarzt oder Apotheke. Auch rezeptfreie und pflanzliche Mittel können Wechselwirkungen auslösen und gehören dazu.",
    "id": 165
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Nach der Untersuchung eines zugewiesenen Patienten sollen Sie einen schriftlichen Bericht anfertigen. Welche Gliederung ist vorgesehen?",
    "options": {
      "A": "Anamnese, Untersuchungsbefund, Laborwerte, Medikamentenliste und Entlassmanagement",
      "B": "Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise",
      "C": "Aufnahmegrund, Röntgenbefund, Pflegeplanung, Kostenübernahme und Entlassdatum",
      "D": "Beschwerden, Differenzialdiagnosen ohne Festlegung, Aufklärungsprotokoll und Rechtsgrundlage"
    },
    "answer": "B",
    "explanation": "Der Bericht der Kenntnisprüfung enthält Anamnese, Diagnose, Prognose, Behandlungsplan und Epikrise. Eine bloße Auflistung von Befunden oder Verwaltungsangaben zeigt nicht, dass Sie klinisch denken und planen können.",
    "id": 166
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine Patientin mit Gicht wird nach dem stationären Aufenthalt entlassen. Was beschreibt die Epikrise im Arztbrief?",
    "options": {
      "A": "Chronologische Wiedergabe der Pflegeeinträge mit Uhrzeiten der Medikamentengabe",
      "B": "Auflistung der Laborparameter und Vitalwerte ohne Bewertung und ohne Bezug zum Krankheitsverlauf der Patientin",
      "C": "Zusammenfassende Beurteilung von Verlauf, Diagnostik, Therapie und Ergebnis mit Empfehlungen",
      "D": "Vorgeschichte der Erkrankung nach den Angaben der Angehörigen vor der Aufnahme"
    },
    "answer": "C",
    "explanation": "Die Epikrise fasst den Krankheitsverlauf, die Überlegungen, die Behandlung und den Zustand bei Entlassung zusammen und gibt Empfehlungen für die Weiterbehandlung. Rohdaten und Pflegeprotokolle ersetzen diese ärztliche Bewertung nicht.",
    "id": 167
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie stellen der Kommission einen Patienten vor. Welcher einleitende Satz ist am besten geeignet?",
    "options": {
      "A": "Der Patient ist ein Mann, der zu uns kam, weil es ihm schlecht ging, und ich habe ihn untersucht",
      "B": "Herr M., 68 Jahre alt, mit seit zwei Tagen bestehenden Flankenschmerzen rechts bei bekannter Steinanamnese",
      "C": "Ich habe zuerst die Laborwerte betrachtet und danach die Sonographie des Patienten ausgewertet",
      "D": "Herr M. hat vermutlich einen Nierenstein, deshalb schlage ich eine Operation vor"
    },
    "answer": "B",
    "explanation": "Ein guter Einleitungssatz nennt Alter, Geschlecht, Leitsymptom, Dauer und die wichtigste Vorgeschichte. Eine Diagnose oder ein Therapievorschlag ohne Begründung am Anfang wirkt voreilig, und vage Sätze enthalten zu wenig Information.",
    "id": 168
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie müssen einer 55-jährigen Patientin mitteilen, dass die Biopsie ein Mammakarzinom ergab. Welcher Schritt des SPIKES-Protokolls folgt nach der Gestaltung eines ruhigen Gesprächsrahmens?",
    "options": {
      "A": "Perception: Erfragen, was die Patientin bereits über ihre Erkrankung weiß",
      "B": "Knowledge: Die Diagnose in klaren Worten und ohne Umschweife mitteilen, sobald der Rahmen steht",
      "C": "Strategy: Den Behandlungsplan mit Terminen vorstellen",
      "D": "Emotions: Auf die Gefühle der Patientin eingehen und sie benennen"
    },
    "answer": "A",
    "explanation": "SPIKES steht für Setting, Perception, Invitation, Knowledge, Emotions und Strategy. Nach dem Rahmen wird zuerst der Wissensstand der Patientin erfragt, damit die Mitteilung daran anknüpfen kann.",
    "id": 169
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Formulierung passt zum Schritt Knowledge im SPIKES-Protokoll bei der Mitteilung einer Krebsdiagnose?",
    "options": {
      "A": "Ich muss Ihnen leider mitteilen, dass die Untersuchung einen bösartigen Tumor in der Brust gezeigt hat.",
      "B": "Es gibt da eine kleine Auffälligkeit, die man später vielleicht einmal beobachten könnte.",
      "C": "Die Histologie ergab ein invasiv duktales Karzinom G2 pT1c pN0 mit positivem Östrogenrezeptor.",
      "D": "Haben Sie schon eine Vorstellung davon, worüber wir heute sprechen werden, und was Ihnen bereits gesagt wurde?"
    },
    "answer": "A",
    "explanation": "Die Mitteilung erfolgt nach einer Vorwarnung in klarer, verständlicher Sprache ohne Verharmlosung. Fachjargon überfordert die Patientin, und die Frage nach dem Vorwissen gehört zum früheren Schritt Perception.",
    "id": 170
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein türkischsprachiger 60-jähriger Mann mit Verdacht auf Prostatakarzinom versteht wenig Deutsch. Sein 14-jähriger Enkel ist dabei. Wie gehen Sie vor?",
    "options": {
      "A": "Den Enkel übersetzen lassen, da er die Familie kennt und Vertrauen besteht",
      "B": "Professionelle Sprachmittlung hinzuziehen und den Enkel nicht als Übersetzer einsetzen",
      "C": "Die Diagnose in einfachem Deutsch mitteilen und Einzelheiten dem Enkel erklären",
      "D": "Auf Gesten und Zeichnungen ausweichen und die Aufklärung später schriftlich nachholen"
    },
    "answer": "B",
    "explanation": "Bei sensiblen Inhalten sollen qualifizierte Dolmetscher eingesetzt werden. Minderjährige Angehörige sind überfordert und können Inhalte verfälschen oder beschönigen, außerdem verletzt es die Vertraulichkeit.",
    "id": 171
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 74-jährige Frau berichtet seit einer Woche über einen neuen, pochenden Kopfschmerz. Welche gezielte Anamnese ist bei Verdacht auf Riesenzellarteriitis sinnvoll?",
    "options": {
      "A": "Schmerzen beim Kauen, Sehstörungen, Berührungsempfindlichkeit der Kopfhaut und Steifigkeit in Schulter und Hüfte",
      "B": "Reiseanamnese, Zeckenstich, Hautausschlag und Fieber in den letzten Tagen",
      "C": "Schwindel beim Aufstehen, Sturzereignisse, nächtlicher Harndrang und Stuhlgang",
      "D": "Menstruationszyklus, Verhütung, frühere Schwangerschaften, Hormonersatztherapie und Vorsorgeuntersuchungen der Frau"
    },
    "answer": "A",
    "explanation": "Kiefer-Claudicatio, Visusstörungen, schmerzhafte Temporalarterien und Polymyalgie-Symptome sind die Leitzeichen der Riesenzellarteriitis. Die erfragten Alternativen betreffen andere Erkrankungen.",
    "id": 172
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 45-jähriger Mann zeigt Tremor und Schwitzen und trinkt nach eigener Angabe wenig. Welches Instrument eignet sich zur strukturierten Erfassung problematischen Alkoholkonsums?",
    "options": {
      "A": "PHQ-9 zur Erfassung der Schwere einer depressiven Episode",
      "B": "Mini-Mental-Status-Test mit Orientierung, Gedächtnis und Rechnen",
      "C": "Barthel-Index zur Beurteilung der Selbstständigkeit bei Alltagsaktivitäten und des Pflegebedarfs im Alter",
      "D": "CAGE-Fragebogen mit vier Fragen zu Reduktionswunsch, Kritik, Schuldgefühl und Morgentrunk"
    },
    "answer": "D",
    "explanation": "CAGE und AUDIT sind kurze Screeninginstrumente für Alkoholprobleme. PHQ-9, Mini-Mental-Status-Test und Barthel-Index prüfen Depression, Kognition und Alltagsfunktion.",
    "id": 173
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 34-jährige Patientin mit Depression wirkt hoffnungslos und sozial zurückgezogen. Wie gehen Sie bei der Anamnese zur Suizidalität vor?",
    "options": {
      "A": "Das Thema meiden, damit die Patientin nicht erst auf Gedanken kommt",
      "B": "Direkt und ruhig nach Suizidgedanken, Plänen, Mitteln und Absprachefähigkeit fragen",
      "C": "Erst nach Abschluss der körperlichen Untersuchung beiläufig und indirekt nachfragen",
      "D": "Die Angehörigen nach der Suizidalität befragen und die Patientin nicht darauf ansprechen"
    },
    "answer": "B",
    "explanation": "Die direkte Frage nach Suizidgedanken erhöht das Risiko nicht, sondern entlastet und ermöglicht eine Einschätzung. Pläne, Mittel und Absprachefähigkeit bestimmen die weitere Sicherung.",
    "id": 174
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Wie läuft die Patientenvorstellung in der Kenntnisprüfung für Ärztinnen und Ärzte ab?",
    "options": {
      "A": "Schriftlicher Test mit 200 Multiple-Choice-Fragen am Computer und anschließender Fallbesprechung mit der Gruppe im Plenum",
      "B": "Mündliche Prüfung ohne Patientenkontakt anhand ausgedruckter Fallbeispiele",
      "C": "Praktische Prüfung an mehreren Stationen mit Simulatoren und Bewertung nach Punkten",
      "D": "Anamnese und Untersuchung eines zugewiesenen Patienten, danach schriftlicher Bericht und mündliche Prüfung vor der Kommission"
    },
    "answer": "D",
    "explanation": "Die Prüfung ist mündlich-praktisch und umfasst einen real zugewiesenen Patienten. Sie ist weder ein Multiple-Choice-Test noch ein Stationenparcours mit Punktebewertung.",
    "id": 175
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie schreiben den Untersuchungsbericht zu einem Patienten mit Pyelonephritis. Welche Angabe gehört in den Untersuchungsbefund?",
    "options": {
      "A": "Beginn der Beschwerden vor drei Tagen und Schüttelfrost am Vorabend",
      "B": "Metformin 1000 mg zweimal täglich und bekannte Penicillinallergie",
      "C": "Temperatur 39,1 Grad, Puls 112 pro Minute und Klopfschmerz im rechten Nierenlager",
      "D": "Verdacht auf akute Pyelonephritis mit geplanter Therapie durch Ceftriaxon intravenös und stationärer Aufnahme"
    },
    "answer": "C",
    "explanation": "Vitalzeichen und körperliche Befunde bilden den Untersuchungsbefund. Beschwerdebeginn, Medikamente und Allergien gehören in die Anamnese, die Verdachtsdiagnose und Therapie in die Beurteilung.",
    "id": 176
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein Patient hat Schmerzen im Hoden, die Ursache ist noch unklar. Wie formulieren Sie die Diagnoseabschnitte des Berichts?",
    "options": {
      "A": "Die wahrscheinlichste Diagnose nennen und Alternativen weglassen, um Sicherheit und Entschlossenheit gegenüber der Kommission zu zeigen",
      "B": "Eine Liste denkbarer Diagnosen ohne Gewichtung oder Begründung aufführen",
      "C": "Die wahrscheinlichste Diagnose nennen, Differenzialdiagnosen begründen und offene Punkte der Abklärung benennen",
      "D": "Auf eine Diagnose verzichten, solange der endgültige Laborbefund fehlt"
    },
    "answer": "C",
    "explanation": "Ein Bericht zeigt klinisches Denken, wenn eine Arbeitsdiagnose benannt und gegen Alternativen abgewogen wird. Eine ungewichtete Liste oder das Verweigern einer Festlegung hilft dem weiterbehandelnden Arzt nicht.",
    "id": 177
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Aussage passt in den Abschnitt Prognose bei einer 40-jährigen Patientin mit rheumatoider Arthritis unter Methotrexat?",
    "options": {
      "A": "Die Erkrankung ist heilbar, sobald die Entzündungswerte im Blut wieder normal sind",
      "B": "Die Prognose lässt sich nicht einschätzen, solange das Ergebnis des Rheumafaktors und der Anti-CCP-Antikörper fehlt",
      "C": "Bei früher Therapie ist eine Remission erreichbar, ohne Behandlung drohen Erosionen und Funktionsverlust",
      "D": "Gelenkschäden sind auch bei konsequenter Therapie und niedriger Krankheitsaktivität zu erwarten"
    },
    "answer": "C",
    "explanation": "Die Prognose beschreibt den erwarteten Verlauf mit und ohne Behandlung. Bei rheumatoider Arthritis verbessert eine frühe, konsequente Therapie die Aussichten deutlich, eine Heilung gibt es aber nicht.",
    "id": 178
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie planen die Behandlung einer 28-jährigen Patientin mit Nierenkolik, 4 mm großem Harnleiterstein, ohne Fieber und ohne Harnstauung. Was gehört in den Behandlungsplan?",
    "options": {
      "A": "Analgesie mit NSAR, ausreichende Trinkmenge, Mobilisation und Wiedervorstellung bei Fieber oder anhaltender Kolik",
      "B": "Sofortige Ureterorenoskopie am selben Tag mit Steinzertrümmerung",
      "C": "Antibiotische Therapie mit Ceftriaxon über sieben Tage ohne Infektzeichen",
      "D": "Bettruhe und Nahrungskarenz bis zum Steinabgang unter Infusionstherapie mit täglichen Kontrollen der Entzündungswerte"
    },
    "answer": "A",
    "explanation": "Kleine Steine gehen oft spontan ab, daher genügen Schmerztherapie und Beobachtung mit klaren Warnzeichen. Ein Eingriff oder Antibiotika sind ohne Stau und Infekt nicht angezeigt.",
    "id": 179
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine Patientin mit Lupus erythematodes beginnt während der Anamnese zu weinen. Welche Reaktion ist angemessen?",
    "options": {
      "A": "Das Gespräch zügig fortsetzen, weil die Prüfungszeit begrenzt ist",
      "B": "Eine Pause lassen, die Gefühle benennen und Unterstützung anbieten, bevor die Anamnese weitergeht",
      "C": "Die Patientin beruhigen, indem Sie sagen, alles sei halb so schlimm",
      "D": "Das Gespräch beenden und die Untersuchung ohne weitere Fragen durchführen, damit die Patientin sich beruhigen kann"
    },
    "answer": "B",
    "explanation": "Emotionen ernst zu nehmen stärkt die Beziehung und verbessert die Informationen, die der Patient gibt. Beschwichtigen oder Übergehen schadet dem Vertrauen.",
    "id": 180
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 75-jähriger Patient hat neue Medikamente erhalten. Wie prüfen Sie am besten, ob er Ihre Erklärung verstanden hat?",
    "options": {
      "A": "Ihn bitten, das Besprochene in eigenen Worten wiederzugeben (Teach-back)",
      "B": "Fragen, ob er alles verstanden habe, und bei Zustimmung fortfahren",
      "C": "Einen Informationsflyer aushändigen und auf die Packungsbeilage verweisen",
      "D": "Die Erklärung wortgleich wiederholen, bis der Patient nickt"
    },
    "answer": "A",
    "explanation": "Beim Teach-back gibt der Patient den Inhalt mit eigenen Worten wieder, so erkennen Sie Lücken. Zustimmung auf eine Ja-Frage oder Nicken zeigt noch kein Verständnis.",
    "id": 181
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Bei einer 38-jährigen Patientin besteht der Verdacht auf eine Spondyloarthritis. Welche Angaben erfragen Sie zur Familienanamnese?",
    "options": {
      "A": "Berufliche Belastung, Rauchverhalten, Ernährungsgewohnheiten und körperliche Aktivität der Patientin in der Freizeit",
      "B": "Impfstatus der Patientin und frühere Reisen in tropische Länder",
      "C": "Rückenschmerzen, Psoriasis, Uveitis oder chronisch entzündliche Darmerkrankung bei Verwandten",
      "D": "Medikamente, die die Patientin seit Jahren regelmäßig einnimmt"
    },
    "answer": "C",
    "explanation": "Spondyloarthritiden treten familiär gehäuft auf und sind mit Psoriasis, Uveitis und Darmentzündungen verbunden. Die übrigen Angaben betreffen Sozial-, Impf- oder Medikamentenanamnese.",
    "id": 182
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 70-jähriger Mann kommt nach einem Sturz. Er lebt allein im dritten Stock ohne Aufzug. Welche Angabe gehört zur Sozialanamnese?",
    "options": {
      "A": "Frühere Hüftoperation und bestehender Diabetes mellitus",
      "B": "Wohnsituation, Treppen, Pflegeunterstützung und Selbstständigkeit im Alltag",
      "C": "Schlaganfall des Vaters im Alter von 60 Jahren",
      "D": "Häufigkeit von Schwindel, Gewichtsverlust und Husten in letzter Zeit"
    },
    "answer": "B",
    "explanation": "Die Sozialanamnese erfasst Lebens- und Wohnverhältnisse, Unterstützung und Alltagsfähigkeit. Vorerkrankungen, familiäre Erkrankungen und Symptome anderer Organsysteme gehören in andere Abschnitte.",
    "id": 183
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Wer ist der Hauptadressat eines Arztbriefs, und was braucht er?",
    "options": {
      "A": "Der Patient; er braucht eine ausführliche Darstellung der Pathophysiologie seiner Erkrankung in Laiensprache",
      "B": "Die Krankenkasse; sie braucht Kostenaufstellung und Abrechnungsziffern",
      "C": "Der Pflegedienst; er braucht die Dienstpläne der Station",
      "D": "Der weiterbehandelnde Arzt; er braucht Diagnosen, Therapie, Medikation und klare Empfehlungen"
    },
    "answer": "D",
    "explanation": "Der Arztbrief übergibt die Behandlung an die nächste ärztliche Stelle und muss Diagnosen, Therapie, Medikamente und offene Aufgaben knapp enthalten. Er ist weder Abrechnungsdokument noch Patientenlehrbuch.",
    "id": 184
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Angaben gehören zu einem vollständigen Eintrag in der Medikationsliste eines Berichts?",
    "options": {
      "A": "Wirkstoff, Dosis mit Einheit, Einnahmezeitpunkt und Indikation",
      "B": "Handelsname und Packungsgröße der Präparate sowie das Datum der Verordnung",
      "C": "Wirkstoff, Hersteller und Chargennummer",
      "D": "Dosis ohne Einheit und Preis pro Packung"
    },
    "answer": "A",
    "explanation": "Eine nutzbare Medikationsliste nennt Wirkstoff, Dosis mit Einheit, Einnahmezeitpunkt und den Grund der Verordnung. Handelsnamen allein oder Preise reichen nicht aus und fördern Verwechslungen.",
    "id": 185
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein Patient sagt: Ich habe Wasser in den Beinen. Wie gehen Sie in der Anamnese weiter vor?",
    "options": {
      "A": "Nachfragen, was er damit meint, seit wann die Schwellung besteht und ob sie beidseits auftritt",
      "B": "Die Aussage als Herzinsuffizienz dokumentieren und zur nächsten Frage übergehen",
      "C": "Ihm erklären, dass es sich nicht um Wasser, sondern um Fett handelt",
      "D": "Ihn auffordern, genaue medizinische Begriffe zu verwenden"
    },
    "answer": "A",
    "explanation": "Laienbegriffe müssen geklärt werden, bevor eine Deutung erfolgt. Dauer, Seitenverteilung und Begleitsymptome der Beinschwellung führen zu den möglichen Ursachen.",
    "id": 186
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Beschreibung entspricht einer korrekten Dokumentation des Gelenkstatus bei einem Patienten mit rheumatoider Arthritis?",
    "options": {
      "A": "Gesamteindruck gut beweglich, ohne Angabe einzelner Gelenke",
      "B": "Schmerzstärke von 0 bis 10 für den gesamten Bewegungsapparat",
      "C": "Röntgenbefund der Hände und Füße, Laborwerte von Rheumafaktor, Anti-CCP und CRP sowie Befund der Gelenksonographie",
      "D": "Schwellung, Überwärmung, Druckschmerz, Beweglichkeit nach der Neutral-Null-Methode und Fehlstellungen je Gelenk"
    },
    "answer": "D",
    "explanation": "Der Gelenkstatus beschreibt jedes untersuchte Gelenk nach Entzündungszeichen, Beweglichkeit und Stellung. Pauschale Angaben oder Zusatzbefunde ersetzen den körperlichen Befund nicht.",
    "id": 187
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein Patient mit Gonarthritis kann das Knie bis 10 Grad Streckdefizit strecken und bis 100 Grad beugen. Welche Dokumentation nach der Neutral-Null-Methode ist korrekt?",
    "options": {
      "A": "S 0-10-100",
      "B": "S 10-0-100 mit Überstreckung um zehn Grad",
      "C": "S 100-10-0 mit Beugung vor Streckung",
      "D": "F 0-10-100 in der Frontalebene des Kniegelenks"
    },
    "answer": "A",
    "explanation": "In der Neutral-Null-Methode steht bei Sagittalebene S, erst die Bewegung vom Körper weg, dann die Neutralstellung, dann die Bewegung zum Körper hin. Ein Streckdefizit erscheint in der Mitte, die Frontalebene wird mit F bezeichnet.",
    "id": 188
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Sie beschreiben einen Hautbefund bei Verdacht auf Lupus erythematodes. Wie dokumentieren Sie ihn im Bericht korrekt?",
    "options": {
      "A": "Die Verdachtsdiagnose nennen, zum Beispiel typisches Lupus-Erythem im Gesicht mit Schmetterlingsform über beiden Wangen und Nase",
      "B": "Farbe und Größe schätzen, die Oberfläche aber weglassen, weil sie subjektiv ist",
      "C": "Den Befund mit dem Patienten besprechen und gemeinsam wertend beschreiben",
      "D": "Lokalisation, Größe, Farbe, Oberfläche, Begrenzung und Verteilung nüchtern beschreiben, ohne die Diagnose vorwegzunehmen"
    },
    "answer": "D",
    "explanation": "Der Befund soll beschreibend sein, damit andere ihn nachvollziehen können. Eine Diagnose im Befund vermischt Beobachtung und Interpretation.",
    "id": 189
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Bei einer Patientin ist unklar, ob sie Allergien hat, sie kann sich nicht erinnern. Wie gehen Sie im Bericht damit um?",
    "options": {
      "A": "Die Allergien als negativ eintragen, damit der Bericht abgeschlossen wirkt",
      "B": "Die Lücke verschweigen, damit die Kommission eine Unsicherheit nicht bemerkt",
      "C": "Eine plausible Allergie ergänzen, die zum Krankheitsbild passt",
      "D": "Die Lücke benennen, als nicht sicher erhoben vermerken und einen Plan zur Klärung nennen"
    },
    "answer": "D",
    "explanation": "Ehrlich dokumentierte Lücken schützen vor Fehlern, etwa bei Antibiotikawahl. Erfundene oder stillschweigend als negativ eingetragene Angaben gefährden die Patientensicherheit.",
    "id": 190
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein Patient erzählt in der Anamnese sehr ausführlich und kommt nicht zum Kernproblem. Die Zeit ist begrenzt. Wie lenken Sie das Gespräch?",
    "options": {
      "A": "Den Patienten freundlich unterbrechen und ihn ab jetzt mit Ja-Nein-Fragen führen",
      "B": "Das Gespräch bis zum Ende laufen lassen und die Untersuchung verkürzen",
      "C": "Den Anamnesebogen ausfüllen lassen und auf eigene Fragen verzichten",
      "D": "Das Gesagte zusammenfassen und mit einer gezielten Frage höflich zum Kernproblem zurückführen"
    },
    "answer": "D",
    "explanation": "Zusammenfassen würdigt den Patienten und strukturiert zugleich. Eine gezielte Nachfrage gewinnt Zeit, ohne ihn abzuwürgen, was Vertrauen kosten würde.",
    "id": 191
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 77-jährige Patientin wurde mit einem Delir entlassen, Amitriptylin wurde abgesetzt. Was muss die Epikrise dazu enthalten?",
    "options": {
      "A": "Die Mitteilung des Absetzens ohne Begründung, damit der Arztbrief kurz und übersichtlich bleibt und schnell gelesen wird",
      "B": "Eine Aufzählung aller Medikamente, die die Patientin je eingenommen hat",
      "C": "Den Grund der Absetzung, die neue Medikation und die Empfehlung zur Kontrolle beim Hausarzt",
      "D": "Die Kosten des Medikamentenwechsels für die Krankenkasse"
    },
    "answer": "C",
    "explanation": "Medikationsänderungen müssen begründet und mit Handlungsempfehlungen versehen sein, sonst setzt der Hausarzt das Mittel womöglich wieder an. Kostenaufstellungen oder komplette Medikamentengeschichten helfen nicht.",
    "id": 192
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Womit beginnen Sie das Gespräch mit dem zugewiesenen Patienten?",
    "options": {
      "A": "Direkt mit der Systemanamnese beginnen, um Zeit zu sparen",
      "B": "Den Patienten auffordern, sich zu entkleiden, damit die Untersuchung beginnen kann",
      "C": "Die Krankenakte gründlich lesen und erst danach den ersten Kontakt zum Patienten aufnehmen, um besser vorbereitet und gelassen zu sein",
      "D": "Sich mit Namen und Funktion vorstellen, die Identität des Patienten klären und sein Einverständnis zum Gespräch einholen"
    },
    "answer": "D",
    "explanation": "Vorstellung, Identitätsprüfung und Einverständnis schaffen die Grundlage für ein respektvolles Gespräch. Ohne diese Schritte besteht das Risiko der Verwechslung und des Vertrauensverlusts.",
    "id": 193
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Die Tochter eines 80-jährigen Patienten möchte beim Gespräch dabei sein und Einzelheiten zur Erkrankung wissen. Wie gehen Sie vor?",
    "options": {
      "A": "Der Tochter Auskunft geben, weil nahe Angehörige einen Auskunftsanspruch haben",
      "B": "Die Tochter hinausschicken, ohne den Patienten zu fragen",
      "C": "Die Tochter nach dem Gespräch ohne Einwilligung über die Diagnosen unterrichten",
      "D": "Den Patienten fragen, ob die Tochter anwesend sein und informiert werden darf"
    },
    "answer": "D",
    "explanation": "Die Schweigepflicht gilt auch gegenüber Angehörigen, die Weitergabe von Informationen setzt die Einwilligung des Patienten voraus. Das gilt ebenso für die Anwesenheit beim Gespräch.",
    "id": 194
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Bei einer 62-jährigen Patientin besteht der klinische Verdacht auf eine Riesenzellarteriitis. Was gehört in den Behandlungsplan?",
    "options": {
      "A": "Die Biopsie abwarten und erst bei positivem Befund Prednisolon beginnen",
      "B": "Methotrexat als Initialtherapie mit Kontrolle nach vier Wochen",
      "C": "Acetylsalicylsäure als Schmerzmittel einsetzen und Wiedervorstellung bei Sehverlust oder Zunahme der Kopfschmerzen",
      "D": "Hochdosiert Prednisolon sofort beginnen und eine Biopsie der Temporalarterie zeitnah veranlassen"
    },
    "answer": "D",
    "explanation": "Wegen des Risikos einer Erblindung wird bei klinischem Verdacht sofort mit Glukokortikoiden begonnen. Die Biopsie bleibt auch kurz danach noch aussagekräftig.",
    "id": 195
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "In welcher Reihenfolge tragen Sie einen Fall mündlich der Kommission vor?",
    "options": {
      "A": "Plan, Befunde, einleitender Satz, Vorgeschichte und zuletzt die aktuellen Beschwerden",
      "B": "Laborwerte, Beurteilung, Beschwerden, Plan und am Schluss die Befunde",
      "C": "Einleitender Satz, aktuelle Beschwerden, Vorgeschichte, Befunde, Beurteilung und Plan",
      "D": "Vorgeschichte der Familie, Plan, Beschwerden, Befunde und Beurteilung"
    },
    "answer": "C",
    "explanation": "Eine bewährte Struktur folgt dem Gedankengang vom Leitsymptom zum Handeln. Dadurch kann die Kommission jeder Überlegung folgen.",
    "id": 196
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 82-jährige Patientin nimmt neun Medikamente ein und ist gestürzt. Welche Fragen ergänzen die Medikamentenanamnese sinnvoll?",
    "options": {
      "A": "Welche Tabletten die höchste Zuzahlung verursachen und welche Apotheke liefert",
      "B": "Welche Medikamente die Familie am liebsten absetzen würde und welche davon der Patientin lästig sind",
      "C": "Wer richtet die Tabletten, werden sie regelmäßig eingenommen und gab es kürzlich Änderungen",
      "D": "Ob die Patientin die Beipackzettel gelesen hat und versteht"
    },
    "answer": "C",
    "explanation": "Bei Polypharmazie sind Einnahmetreue, Verantwortlichkeit für das Richten und kürzliche Änderungen wichtig, weil sie Sturzrisiko und Nebenwirkungen erklären können.",
    "id": 197
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 55-jähriger Mann hat eine akute Entzündung des Großzehengrundgelenks. Welche gezielte Frage hilft bei Verdacht auf Gicht am meisten?",
    "options": {
      "A": "Nach Impfungen der letzten Jahre und Auslandsaufenthalten",
      "B": "Nach Alkoholkonsum, purinreicher Kost, Diuretika und früheren ähnlichen Anfällen",
      "C": "Nach sportlicher Belastung der Schulter und Ergonomie am Arbeitsplatz",
      "D": "Nach Familienplanung und Verhütung des Partners"
    },
    "answer": "B",
    "explanation": "Alkohol, purinreiche Nahrung, Schleifendiuretika und frühere Anfälle sind klassische Auslöser und Hinweise auf Gicht. Die übrigen Fragen führen zu anderen Krankheitsbildern.",
    "id": 198
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine bewusstlose Patientin wird nach einem Wespenstich mit Verdacht auf Anaphylaxie eingeliefert. Wie erheben Sie die Anamnese?",
    "options": {
      "A": "Fremdanamnese bei Begleitpersonen erfragen sowie Allergiepass, Notfallausweis und Medikamentenliste prüfen",
      "B": "Die Anamnese verschieben, bis die Patientin selbst Auskunft geben kann",
      "C": "Die Anamnese erst nach Aufnahme auf der Normalstation erheben",
      "D": "Die Angehörigen um eine Schätzung der Medikation bitten und auf die Prüfung von Dokumenten und Ausweisen verzichten"
    },
    "answer": "A",
    "explanation": "Bei nicht auskunftsfähigen Patienten stützt sich die Anamnese auf Begleitpersonen und mitgeführte Dokumente. Sie wird parallel zur Akutversorgung erhoben und nicht auf später verschoben.",
    "id": 199
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Die Kommission stellt Ihnen eine Frage, deren Antwort Sie nicht kennen. Wie reagieren Sie?",
    "options": {
      "A": "Die Wissenslücke ehrlich einräumen und Ihr Vorgehen nennen, etwa Leitlinie nachlesen oder Rücksprache halten",
      "B": "Eine überzeugend klingende Vermutung als Tatsache vortragen",
      "C": "Das Thema wechseln und auf ein bekanntes Gebiet ausweichen",
      "D": "Die Frage an die Kommission zurückgeben und diese höflich um die richtige Antwort sowie um einen Hinweis bitten"
    },
    "answer": "A",
    "explanation": "Ärztliche Sicherheit heißt, Grenzen zu erkennen und sicher damit umzugehen. Eine erfundene Antwort gefährdet Patienten, Ausweichen zeigt Unsicherheit.",
    "id": 200
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine 43-jährige Patientin berichtet, ihre Mutter sei mit 45 Jahren an Brustkrebs erkrankt. Welche Angaben zur Familienanamnese sind für die Risikoeinschätzung wichtig?",
    "options": {
      "A": "Erkrankungen der Mutter und der Schwestern, entferntere Verwandte bleiben ohne Bedeutung",
      "B": "Verwandtschaftsgrad, Erkrankungsalter, einseitiger oder beidseitiger Befall und Eierstockkrebs in der Familie",
      "C": "Beruf der Verwandten, Wohnort, Anzahl der Geschwister sowie Wohnsituation und Lebensstil der Angehörigen der Patientin",
      "D": "Impfstatus der Verwandten und frühere Operationen der Patientin"
    },
    "answer": "B",
    "explanation": "Für ein erbliches Risiko zählen Grad der Verwandtschaft, junges Erkrankungsalter, beidseitiger Befall und gehäufte Ovarialkarzinome. Auch entferntere Verwandte können relevant sein.",
    "id": 201
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 84-jähriger Patient ist seit gestern verwirrt. Sie befragen die Tochter. Welche Angaben sind für die Unterscheidung von Delir und Demenz wichtig?",
    "options": {
      "A": "Akuter Beginn, Schwankungen im Tagesverlauf, neue Medikamente, Infekt und Schmerzen",
      "B": "Schleichender Beginn über Jahre mit stabilem Verlauf und Gedächtnisverlust für Namen",
      "C": "Schulbildung, Berufsweg, Hobbys und Freizeitgestaltung als Hinweis auf die mögliche Ursache der Verwirrtheit",
      "D": "Blutgruppe, frühere Spenden und Impfung gegen Hepatitis"
    },
    "answer": "A",
    "explanation": "Ein akuter Beginn mit Schwankungen und auslösenden Faktoren wie Infekten, Schmerz oder Medikamenten spricht für ein Delir. Schleichender Verlauf spricht für eine Demenz.",
    "id": 202
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Formulierung entspricht sachlicher ärztlicher Dokumentation?",
    "options": {
      "A": "Der Patient jammert seit Tagen über Schmerzen und übertreibt vermutlich, um krankgeschrieben zu werden.",
      "B": "Der Patient hat eine Nierenkolik, weil er zu wenig trinkt.",
      "C": "Der Patient berichtet über seit drei Tagen bestehende Schmerzen im rechten Flankenbereich.",
      "D": "Schmerzen, ziemlich lange, wohl rechts, irgendwie."
    },
    "answer": "C",
    "explanation": "Sachliche Dokumentation gibt Aussagen des Patienten neutral wieder und trennt sie von der Interpretation. Wertungen, vorschnelle Kausalbehauptungen und vage Angaben gehören nicht in Berichte.",
    "id": 203
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Wie läuft ein Gespräch mit professioneller Sprachmittlung ab?",
    "options": {
      "A": "Man spricht mit der Dolmetscherin über den Patienten und lässt sie das Gespräch anschließend kurz zusammenfassen und bewerten",
      "B": "Die Dolmetscherin bewertet die Aussagen und kürzt Unwichtiges",
      "C": "Man spricht direkt zum Patienten in kurzen Sätzen, die Dolmetscherin übersetzt Satz für Satz ohne eigene Zusätze",
      "D": "Die Dolmetscherin entscheidet über den Umfang der Aufklärung"
    },
    "answer": "C",
    "explanation": "Der Blickkontakt bleibt beim Patienten, kurze Sätze erleichtern die Übersetzung. Die Dolmetscherin gibt wieder, sie wertet, kürzt und entscheidet nicht.",
    "id": 204
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein Patient antwortet nur knapp und wirkt zurückhaltend. Welche Technik fördert, dass er mehr erzählt?",
    "options": {
      "A": "Rasche Folge geschlossener Fragen zu den Organsystemen",
      "B": "Die Beschwerden vorwegnehmen und bestätigen lassen",
      "C": "Die Antworten des Patienten loben und zügig das Thema wechseln",
      "D": "Aktives Zuhören mit Pausen, Spiegeln und offenen Nachfragen"
    },
    "answer": "D",
    "explanation": "Pausen, Wiederholen des Gesagten und offene Fragen laden zum Erzählen ein. Schnelle Fragekaskaden und Vorwegnahmen führen zu knappen oder gefälligen Antworten.",
    "id": 205
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Ein 40-jähriger Patient unter Lithium hat Tremor und Durchfall. Welche Anamnese ist für die Beurteilung wichtig?",
    "options": {
      "A": "Koffein- und Kaffeekonsum erfragen, da er den Lithiumspiegel anhebt und Tremor sowie Durchfall verstärkt",
      "B": "NSAR, ACE-Hemmer, Diuretika und Flüssigkeitsverlust erfragen, da sie den Lithiumspiegel erhöhen",
      "C": "Antazida erfragen, da sie die Lithiumaufnahme verdoppeln",
      "D": "Impfungen der letzten Jahre erfragen, da sie Lithium verdrängen"
    },
    "answer": "B",
    "explanation": "Lithium wird renal ausgeschieden, Natrium- und Flüssigkeitsverlust sowie NSAR, ACE-Hemmer und Diuretika erhöhen den Spiegel. Eine Intoxikation zeigt sich mit Tremor, Durchfall und Übelkeit.",
    "id": 206
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Welche Frage gehört zur Systemanamnese?",
    "options": {
      "A": "Welche Operationen wurden bei Ihnen in der Vergangenheit durchgeführt, und wann war das ungefähr der Fall und wie verlief sie?",
      "B": "Wie viele Zigaretten rauchen Sie pro Tag und seit wann?",
      "C": "Gab es in Ihrer Familie Herzinfarkte vor dem 60. Lebensjahr?",
      "D": "Haben Sie in letzter Zeit Gewichtsverlust, Nachtschweiß, Husten oder Veränderungen des Stuhlgangs bemerkt?"
    },
    "answer": "D",
    "explanation": "Die Systemanamnese befragt systematisch nach Beschwerden aller Organsysteme. Operationen gehören in die Eigenanamnese, Rauchen in die Noxenanamnese, Herzinfarkte der Familie in die Familienanamnese.",
    "id": 207
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Eine Patientin berichtet, nach Penicillin in der Kindheit einen Hautausschlag bekommen zu haben. Im Bericht steht: Allergien keine. Wie bewerten Sie das?",
    "options": {
      "A": "Unproblematisch, da Reaktionen in der Kindheit später an Bedeutung verlieren",
      "B": "Fehler: Die Unverträglichkeit gehört mit Art der Reaktion in den Bericht, weil sie die Antibiotikawahl lenkt",
      "C": "Unproblematisch, weil ein Ausschlag eher auf einen Infekt als auf eine Allergie hinweist",
      "D": "Fehler, weil die Allergie in den Allergiepass, aber nicht in den Bericht gehört"
    },
    "answer": "B",
    "explanation": "Eine berichtete Betalaktam-Reaktion beeinflusst die Antibiotikawahl und muss dokumentiert werden. Man kann sie später prüfen, aber nicht stillschweigend ignorieren.",
    "id": 208
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Wie begründen Sie in der Fallvorstellung Ihre Arbeitsdiagnose?",
    "options": {
      "A": "Anamnese und Befunde nennen, die dafür sprechen, und solche, die dagegen sprechen",
      "B": "Befunde nennen, die die Arbeitsdiagnose stützen, und Gegenargumente weglassen",
      "C": "Die Diagnose mit einer Leitlinie begründen, ohne den Patienten zu erwähnen",
      "D": "Auf die Erfahrung des Oberarztes verweisen"
    },
    "answer": "A",
    "explanation": "Eine überzeugende Begründung wägt Argumente dafür und dagegen ab und bezieht sich auf den Patienten. Das Weglassen von Gegenargumenten führt zu Fehleinschätzungen.",
    "id": 209
  },
  {
    "domain": "patientenvorstellung_bericht",
    "question": "Während der Anamnese bekommt ein 61-jähriger Patient mit Verdacht auf Urosepsis Schüttelfrost, sein Blutdruck liegt bei 85 zu 50 mmHg. Wie verhalten Sie sich?",
    "options": {
      "A": "Die Anamnese unterbrechen, Notfallmaßnahmen einleiten, Hilfe holen und die Erhebung später nachholen",
      "B": "Die Anamnese beenden, damit der Bericht lückenlos bleibt, und erst danach Hilfe holen und den Patienten überwachen",
      "C": "Den Patienten zur Ruhe bitten und die Anamnese ohne Unterbrechung fortsetzen",
      "D": "Zuerst den Bericht schreiben, weil die Prüfungszeit begrenzt ist"
    },
    "answer": "A",
    "explanation": "Bei akuter Verschlechterung hat die Patientensicherheit Vorrang vor jeder Prüfungsaufgabe. Notfallmaßnahmen und Hilfe haben Priorität, das Gespräch wird später ergänzt.",
    "id": 210
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine 34-jährige Patientin kommt mit linksseitiger Flankenschmerzkolik und Hämaturie in die Notaufnahme. Welches bildgebende Verfahren ist zuerst sinnvoll, um eine Hydronephrose zu erkennen?",
    "options": {
      "A": "Eine native CT des Abdomens, weil sie die höchste Auflösung für Steine hat",
      "B": "Die Sonographie der Nieren, weil sie ohne Strahlenbelastung einen Harnstau zeigt",
      "C": "Eine Urographie mit jodhaltigem Kontrastmittel, weil sie die Nierenfunktion zeigt",
      "D": "Eine MRT des Abdomens, weil sie Steine direkt in der Niere darstellt"
    },
    "answer": "B",
    "explanation": "Die Sonographie ist strahlenfrei, schnell und zeigt eine Hydronephrose. Eine Low-Dose-CT bleibt bei unklarem Befund oder Komplikation Option. Urographie und MRT sind für die Akutdiagnostik nicht Methode der ersten Wahl.",
    "id": 211
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Mann mit Nierenkolik soll bei fortbestehender Unklarheit eine CT erhalten. Welches Vorgehen entspricht dem Strahlenschutzprinzip der Optimierung?",
    "options": {
      "A": "Eine CT mit mehreren Kontrastmittelphasen, um alle Organe gleichzeitig zu beurteilen",
      "B": "Eine CT in Standarddosis, weil eine niedrigere Dosis rechtlich nicht zulässig ist und das Bild verschlechtert",
      "C": "Eine wiederholte CT nach sechs Stunden, um den Verlauf besser abzubilden",
      "D": "Eine Low-Dose-CT ohne Kontrastmittel mit möglichst niedriger Dosis, die die Frage noch beantwortet"
    },
    "answer": "D",
    "explanation": "Optimierung heißt, die Dosis so niedrig zu halten, dass die Fragestellung beantwortet wird. Bei Steinsuche genügt oft eine native Low-Dose-Untersuchung.",
    "id": 212
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche zwei Prinzipien bilden den Kern des Strahlenschutzes bei ärztlicher Anwendung ionisierender Strahlung?",
    "options": {
      "A": "Dokumentation der Anwendung und Archivierung der Bilder",
      "B": "Wirtschaftlichkeit der Anwendung und Terminierung der Untersuchung",
      "C": "Rechtfertigung der Anwendung und Optimierung der Dosis",
      "D": "Genehmigung durch die Kasse und Einwilligung der Angehörigen"
    },
    "answer": "C",
    "explanation": "Jede Anwendung braucht eine rechtfertigende Indikation. Die Dosis wird so niedrig wie vernünftigerweise erreichbar gehalten (ALARA). Kassengenehmigung ist kein Strahlenschutzprinzip.",
    "id": 213
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Wer darf die rechtfertigende Indikation für eine Röntgenuntersuchung stellen?",
    "options": {
      "A": "Ein Arzt mit der erforderlichen Fachkunde im Strahlenschutz, der den Patienten persönlich untersucht",
      "B": "Ein approbierter Arzt, sobald der Patient der Untersuchung mündlich zustimmt",
      "C": "Die medizinisch-technische Radiologieassistentin nach Rücksprache mit dem Dienstplan und der Praxisleitung",
      "D": "Der Patient selbst, wenn er die Untersuchung wünscht und dies schriftlich bestätigt"
    },
    "answer": "A",
    "explanation": "Die rechtfertigende Indikation setzt Fachkunde voraus und ist eine ärztliche Aufgabe. Die technische Durchführung kann delegiert werden, die Indikation nicht.",
    "id": 214
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Ärztlicher Leiter fragt, wer die technische Durchführung einer Röntgenaufnahme übernehmen darf. Was ist zutreffend?",
    "options": {
      "A": "Eine Pflegekraft ohne zusätzliche Qualifikation auf Anweisung des Stationsleiters und mit mündlicher Einweisung",
      "B": "Der Patient selbst, wenn ihm die Einstellung am Gerät erklärt wurde",
      "C": "Ein Verwaltungsmitarbeiter, der die Röntgenanlage bedienen darf",
      "D": "Entsprechend qualifiziertes Personal, etwa MTR, unter Verantwortung des fachkundigen Arztes"
    },
    "answer": "D",
    "explanation": "Die Technik darf an Personal mit entsprechender Qualifikation übertragen werden, die Verantwortung bleibt beim fachkundigen Arzt.",
    "id": 215
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Einheit gibt die Energiedosis an, also die absorbierte Energie je Masse?",
    "options": {
      "A": "Sievert (Sv), das entspricht Joule pro Kubikmeter",
      "B": "Gray (Gy), das entspricht Joule pro Kilogramm",
      "C": "Becquerel (Bq), das entspricht Zerfälle je Sekunde",
      "D": "Coulomb (C), das entspricht Ladung je Kilogramm Gewebe"
    },
    "answer": "B",
    "explanation": "Die Energiedosis wird in Gray angegeben. Sievert dient der gewichteten Äquivalent- und effektiven Dosis, Becquerel der Aktivität.",
    "id": 216
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Einheit verwendet man für die effektive Dosis, die das Strahlenrisiko verschiedener Untersuchungen vergleichbar macht?",
    "options": {
      "A": "Gray (Gy), meist als Milligray angegeben, bezogen auf die absorbierte Energie je Masse",
      "B": "Becquerel (Bq), meist als Kilobecquerel angegeben",
      "C": "Sievert (Sv), meist als Millisievert (mSv) angegeben",
      "D": "Röntgen (R), meist als Milliröntgen angegeben"
    },
    "answer": "C",
    "explanation": "Die effektive Dosis berücksichtigt Strahlenart und Organempfindlichkeit und wird in Sievert angegeben. Becquerel misst Aktivität, Gray die Energiedosis.",
    "id": 217
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine Patientin mit Verdacht auf Pneumothorax und eine zweite mit CT-Abdomen werden verglichen. Welche Aussage zur effektiven Dosis ist richtig?",
    "options": {
      "A": "Die CT des Abdomens hat eine deutlich höhere effektive Dosis als eine Röntgenaufnahme des Thorax",
      "B": "Die Röntgenaufnahme des Thorax hat eine höhere effektive Dosis als die CT des Abdomens",
      "C": "Beide Untersuchungen haben dieselbe effektive Dosis, da dieselben Strahlen genutzt werden",
      "D": "Die CT des Abdomens ist dosisärmer, weil die Aufnahmezeit pro Schicht kürzer ist"
    },
    "answer": "A",
    "explanation": "Eine Thoraxaufnahme liegt im Bereich unter 0,1 mSv, eine Abdomen-CT bei einigen mSv bis zehn mSv. Die CT ist die dosisreichere Methode.",
    "id": 218
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche der folgenden Untersuchungen setzt den Patienten KEINER ionisierenden Strahlung aus?",
    "options": {
      "A": "Die Computertomographie mit Kontrastmittel",
      "B": "Die Magnetresonanztomographie",
      "C": "Die konventionelle Röntgenaufnahme des Beckens",
      "D": "Die Szintigraphie des Skeletts"
    },
    "answer": "B",
    "explanation": "MRT und Sonographie verwenden keine ionisierende Strahlung. CT, Röntgen und Szintigraphie arbeiten mit ionisierender Strahlung.",
    "id": 219
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Bei einer 28-jährigen Schwangeren in der 22. Woche besteht Verdacht auf eine tiefe Beinvenenthrombose. Welche Bildgebung ist zuerst angezeigt?",
    "options": {
      "A": "Die Kompressionssonographie der Beinvenen, weil sie ohne Strahlenbelastung auskommt",
      "B": "Eine CT-Venographie des Beckens mit Kontrastmittel, weil sie die Thrombose sicherer darstellt",
      "C": "Eine konventionelle Phlebographie mit jodhaltigem Kontrastmittel im Bein",
      "D": "Eine Szintigraphie der Beinvenen mit radioaktivem Tracer"
    },
    "answer": "A",
    "explanation": "In der Schwangerschaft wird strahlenfreie Bildgebung bevorzugt. Die Kompressionssonographie ist die Methode der Wahl bei Verdacht auf Beinvenenthrombose.",
    "id": 220
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine Frau im gebärfähigen Alter soll eine Röntgenuntersuchung des Abdomens erhalten, ihre Periode ist überfällig. Was ist vor der Untersuchung zu tun?",
    "options": {
      "A": "Die Untersuchung durchführen und das Ergebnis später mit dem Frauenarzt besprechen",
      "B": "Die Strahlendosis verdoppeln, damit eine einzige Aufnahme genügt",
      "C": "Die Untersuchung auf nächste Woche verschieben, ohne weitere Prüfung der Schwangerschaft",
      "D": "Eine Schwangerschaft ausschließen oder die Indikation und das Vorgehen neu abwägen"
    },
    "answer": "D",
    "explanation": "Bei überfälliger Periode und Untersuchung im Bereich von Abdomen oder Becken muss eine Schwangerschaft zuvor ausgeschlossen oder die Indikation überdacht werden.",
    "id": 221
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Patient mit Verdacht auf Riesenzellarteriitis (Visusverlust, Kopfschmerz, BSG erhöht) soll untersucht werden. Welche bildgebende Methode kann ergänzend Hinweise liefern?",
    "options": {
      "A": "Die Mammographie, weil sie Gefäßwände darstellt",
      "B": "Die Szintigraphie der Nieren, weil sie Gefäßentzündungen erfasst",
      "C": "Die Sonographie der Temporalarterien, die ein Halo-Zeichen zeigen kann",
      "D": "Die Röntgenaufnahme des Schädels, weil sie die Arterie direkt abbildet"
    },
    "answer": "C",
    "explanation": "Die Duplexsonographie der Temporalarterien kann ein dunkles Halo-Zeichen zeigen. Die Behandlung mit Glukokortikoid darf wegen drohender Erblindung nicht auf Bildgebung warten.",
    "id": 222
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage zur Bildgebung bei Verdacht auf axiale Spondyloarthritis ist richtig?",
    "options": {
      "A": "Die MRT der Iliosakralgelenke kann Entzündung früher zeigen als das konventionelle Röntgenbild",
      "B": "Das konventionelle Röntgenbild zeigt Entzündung früher als die MRT der Iliosakralgelenke",
      "C": "Die Sonographie der Wirbelsäule ersetzt die Beurteilung der Iliosakralgelenke",
      "D": "Die Szintigraphie ist die Methode der Wahl und ersetzt Röntgen und MRT"
    },
    "answer": "A",
    "explanation": "Die MRT stellt Knochenmarködem und Entzündung früh dar, das Röntgenbild zeigt strukturelle Veränderungen erst später.",
    "id": 223
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Bei einem Patienten mit rheumatoider Arthritis und Methotrexat-Therapie tritt neuer trockener Husten mit Dyspnoe auf. Welche Bildgebung ist zur Abklärung einer Lungenbeteiligung am besten geeignet?",
    "options": {
      "A": "Die Sonographie der Lunge, weil sie Fibrose zuverlässig differenziert",
      "B": "Die hochauflösende CT des Thorax, die interstitielle Veränderungen feiner zeigt als das Röntgenbild",
      "C": "Die MRT der Lendenwirbelsäule, weil sie Lungenparenchym mit abbildet",
      "D": "Die konventionelle Tomographie der Halswirbelsäule als Basisuntersuchung bei Husten und Dyspnoe"
    },
    "answer": "B",
    "explanation": "Interstitielle Lungenerkrankungen werden mit der HRCT besser erfasst als im Röntgenbild. Die Strahlenindikation ist durch den klinischen Verdacht gerechtfertigt.",
    "id": 224
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein 3-jähriges Kind mit kolikartigen Bauchschmerzen und blutigem Stuhl soll auf eine Invagination untersucht werden. Welche Untersuchung ist zuerst sinnvoll?",
    "options": {
      "A": "Die CT des Abdomens mit Kontrastmittel in Narkose",
      "B": "Die Szintigraphie des Abdomens mit markierten Leukozyten zur Suche nach einer Entzündung",
      "C": "Die konventionelle Röntgenaufnahme des Beckens im Stehen",
      "D": "Die Abdomensonographie, die ohne Strahlen das typische Kokardenzeichen zeigen kann"
    },
    "answer": "D",
    "explanation": "Bei Kindern wird strahlenarme Diagnostik bevorzugt. Die Sonographie zeigt bei Invagination typischerweise ein Kokardenphänomen.",
    "id": 225
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein 5 Wochen alter Säugling erbricht schwallartig nach jeder Mahlzeit. Welche Bildgebung bestätigt eine hypertrophe Pylorusstenose am besten?",
    "options": {
      "A": "Die CT des Abdomens mit oraler Kontrastgabe",
      "B": "Die MRT des Abdomens in Sedierung, weil sie die Muskelverdickung ohne Strahlen darstellt",
      "C": "Die Sonographie mit Messung der verdickten Pylorusmuskulatur",
      "D": "Die Röntgenaufnahme des Thorax im Liegen"
    },
    "answer": "C",
    "explanation": "Die Pylorusstenose wird sonographisch an der verdickten Muskulatur und dem verlängerten Kanal erkannt. Strahlung ist nicht nötig.",
    "id": 226
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein 6-jähriger Junge mit fünf Tagen Fieber, Konjunktivitis und Lippenrötung hat den Verdacht auf Kawasaki-Syndrom. Welche Bildgebung gehört zur Basisdiagnostik?",
    "options": {
      "A": "Die CT des Schädels zur Beurteilung der Hirngefäße",
      "B": "Die Sonographie der Schilddrüse zum Ausschluss einer Struma",
      "C": "Die MRT des Abdomens zur Suche nach Lymphomen",
      "D": "Die Echokardiographie zur Beurteilung der Koronararterien"
    },
    "answer": "D",
    "explanation": "Beim Kawasaki-Syndrom drohen Koronaraneurysmen. Die Echokardiographie ist strahlenfrei und beurteilt die Koronararterien.",
    "id": 227
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine Patientin mit Schmerzen im Unterbauch, positivem Schwangerschaftstest und fehlender intrauteriner Fruchthöhle soll abgeklärt werden. Welche Untersuchung ist am hilfreichsten?",
    "options": {
      "A": "Die transvaginale Sonographie, die eine Extrauteringravidität oder freie Flüssigkeit zeigen kann",
      "B": "Die CT des Beckens mit Kontrastmittel, weil sie eine Fruchthöhle sicher darstellt",
      "C": "Die Szintigraphie des Beckens, weil sie Gewebsaktivität zeigt",
      "D": "Das Röntgenbild des Abdomens im Stehen, weil es freie Luft zeigt"
    },
    "answer": "A",
    "explanation": "Bei positivem Test und leerem Uterus ist die transvaginale Sonographie die Methode der Wahl. Ionisierende Strahlung gilt es in der Schwangerschaft zu vermeiden.",
    "id": 228
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein 17-jähriger Patient hat plötzlich einsetzende Hodenschmerzen links seit 3 Stunden. Welche Untersuchung ist, wenn sie die Operation nicht verzögert, sinnvoll?",
    "options": {
      "A": "Die CT des Skrotums mit Kontrastmittel, um die Torsion zu sichern",
      "B": "Die Röntgenaufnahme des Beckens, um den Hoden zu lokalisieren",
      "C": "Die Farbduplexsonographie des Skrotums, um die Perfusion zu beurteilen",
      "D": "Die MRT des Beckens in Sedierung vor der Operation, um die Torsion sicher auszuschließen"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Hodentorsion zählt jede Minute. Die Duplexsonographie kann die Durchblutung prüfen, darf aber die operative Freilegung nicht verzögern.",
    "id": 229
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage zum Mammographie-Screening in Deutschland ist richtig?",
    "options": {
      "A": "Frauen von 30 bis 50 Jahren werden jährlich eingeladen",
      "B": "Frauen von 50 bis 75 Jahren werden alle zwei Jahre eingeladen",
      "C": "Frauen ab 40 Jahren werden alle sechs Monate eingeladen",
      "D": "Frauen ab 60 Jahren werden einmalig zur Untersuchung eingeladen"
    },
    "answer": "B",
    "explanation": "Das Mammographie-Screening richtet sich an Frauen zwischen 50 und 75 Jahren im Abstand von zwei Jahren.",
    "id": 230
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Vor einer Kontrastmittel-CT nimmt ein Patient mit Diabetes Metformin ein. Seine eGFR beträgt 24 ml/min. Wie ist zu verfahren?",
    "options": {
      "A": "Metformin wird in doppelter Dosis weitergegeben, damit der Blutzucker stabil bleibt",
      "B": "Metformin wird erst nach der CT begonnen, weil es dann das Kontrastmittel besser ausscheiden hilft",
      "C": "Metformin wird pausiert, die Indikation für jodhaltiges Kontrastmittel ist kritisch zu prüfen",
      "D": "Metformin wird unverändert weitergegeben, weil Kontrastmittel auf die Niere nicht wirkt"
    },
    "answer": "C",
    "explanation": "Bei deutlich eingeschränkter eGFR besteht ein erhöhtes Risiko für eine kontrastmittelassoziierte Nierenschädigung und damit für eine Laktatazidose unter Metformin. Daher wird pausiert und die Indikation sorgfältig abgewogen.",
    "id": 231
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Patient mit bekannter manifester Hyperthyreose soll eine CT mit jodhaltigem Kontrastmittel erhalten. Welches Risiko ist zu beachten?",
    "options": {
      "A": "Eine Hypokalzämie durch die Bindung von Kalzium im Kontrastmittel mit Tetanie als Folge",
      "B": "Eine Hyperkaliämie durch die Hemmung der Aldosteronwirkung",
      "C": "Eine Hypoglykämie durch die Stimulation der Insulinfreisetzung",
      "D": "Eine Thyreotoxikose durch die Jodzufuhr, die eine Vorbeugung oder Überwachung erfordern kann"
    },
    "answer": "D",
    "explanation": "Jodhaltige Kontrastmittel können bei Hyperthyreose oder Autonomie eine thyreotoxische Krise auslösen. Der Nutzen wird gegen das Risiko abgewogen.",
    "id": 232
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Nebenwirkung ist bei gadoliniumhaltigem MRT-Kontrastmittel bei schwer eingeschränkter Nierenfunktion von Bedeutung?",
    "options": {
      "A": "Die nephrogene systemische Fibrose bei Anwendung bestimmter Gadolinium-Kontrastmittel",
      "B": "Die Hyperthyreose durch die enthaltene Jodmenge bei Gabe im Spätstadium der Nierenschädigung",
      "C": "Die Laktatazidose durch die Hemmung der Gluconeogenese",
      "D": "Die Hypoglykämie durch die erhöhte Insulinausschüttung"
    },
    "answer": "A",
    "explanation": "Die nephrogene systemische Fibrose ist mit bestimmten gadoliniumhaltigen Kontrastmitteln bei schwerer Niereninsuffizienz beschrieben. Gadolinium enthält kein Jod.",
    "id": 233
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Patient mit älterem, nicht MRT-tauglichem Herzschrittmacher soll eine MRT der Lendenwirbelsäule erhalten. Was ist richtig?",
    "options": {
      "A": "Die MRT ist problemlos möglich, weil Schrittmacher bei Röntgen stören, nicht im Magnetfeld",
      "B": "Ein nicht MRT-tauglicher Schrittmacher ist eine Kontraindikation, eine andere Bildgebung ist zu erwägen",
      "C": "Die MRT ist möglich, wenn die Untersuchung unter laufender Reanimationsbereitschaft stattfindet",
      "D": "Die MRT ist erlaubt, wenn das Gerät auf die niedrigste Feldstärke gestellt wird"
    },
    "answer": "B",
    "explanation": "Nicht für MRT zugelassene Schrittmacher sind eine Kontraindikation. Alternativen sind CT oder andere Verfahren. MRT-taugliche Systeme erfordern ein festgelegtes Protokoll.",
    "id": 234
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Angabe vor einer MRT ist wichtig, um einen gefährlichen Zwischenfall zu vermeiden?",
    "options": {
      "A": "Der Hinweis auf eine vorangegangene Impfung gegen Tetanus",
      "B": "Der Hinweis auf eine bekannte Allergie gegen Hausstaubmilben",
      "C": "Der Hinweis auf ein früheres Zahnfüllungsmaterial aus Kunststoff und auf eine Zahnspange",
      "D": "Der Hinweis auf Metallsplitter im Auge, Cochleaimplantat oder Herzschrittmacher"
    },
    "answer": "D",
    "explanation": "Metallische Fremdkörper im Auge, Cochleaimplantate und nicht tauglicher Schrittmacher sind relevante Gefahren im Magnetfeld. Impfung und Hausstauballergie sind unerheblich.",
    "id": 235
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine beruflich strahlenexponierte Röntgenassistentin meldet ihre Schwangerschaft. Welche Aussage zum Schutz des ungeborenen Kindes trifft zu?",
    "options": {
      "A": "Für das ungeborene Kind gilt ein Grenzwert von 20 mSv wie für die Mutter",
      "B": "Für das ungeborene Kind gilt ab Mitteilung der Schwangerschaft ein Dosisgrenzwert von 1 mSv bis zum Ende der Schwangerschaft",
      "C": "Für das ungeborene Kind gilt der Grenzwert der Mutter mit, sie wird weiter wie bisher überwacht und eingesetzt",
      "D": "Für das ungeborene Kind gilt ein Grenzwert von 6 mSv pro Quartal"
    },
    "answer": "B",
    "explanation": "Das Strahlenschutzgesetz begrenzt die Dosis des ungeborenen Kindes auf 1 mSv ab Mitteilung der Schwangerschaft. Die Arbeitsbedingungen werden entsprechend angepasst.",
    "id": 236
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welcher Grenzwert der effektiven Dosis gilt für beruflich strahlenexponierte Personen pro Kalenderjahr?",
    "options": {
      "A": "1 Millisievert",
      "B": "100 Millisievert",
      "C": "20 Millisievert",
      "D": "6 Millisievert"
    },
    "answer": "C",
    "explanation": "Der Grenzwert für beruflich exponierte Personen liegt bei 20 mSv pro Kalenderjahr. 1 mSv gilt für die Bevölkerung, 6 mSv ist die Schwelle für Kategorie A beziehungsweise den Kontrollbereich.",
    "id": 237
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Wie verändert sich die Dosisleistung einer punktförmigen Strahlenquelle, wenn der Abstand von 1 m auf 2 m verdoppelt wird?",
    "options": {
      "A": "Sie sinkt auf ein Viertel",
      "B": "Sie sinkt auf die Hälfte",
      "C": "Sie sinkt auf ein Achtel",
      "D": "Sie bleibt gleich, weil die Abschirmung entscheidet"
    },
    "answer": "A",
    "explanation": "Nach dem Abstandsquadratgesetz nimmt die Dosisleistung mit dem Quadrat des Abstands ab. Der doppelte Abstand ergibt ein Viertel.",
    "id": 238
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche drei Maßnahmen gehören zum praktischen Strahlenschutz für das Personal?",
    "options": {
      "A": "Dosis erhöhen, Aufnahmezeit verlängern und Bleischürze ablegen",
      "B": "Patienten fixieren, Raum lüften und Handschuhe wechseln",
      "C": "Aufnahmen wiederholen, Archiv prüfen und Protokoll unterschreiben",
      "D": "Abstand halten, Aufenthaltszeit verkürzen und Abschirmung nutzen"
    },
    "answer": "D",
    "explanation": "Abstand, Zeit und Abschirmung senken die Exposition des Personals.",
    "id": 239
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Pfleger fragt, ab welcher Jahresdosis ein Bereich als Kontrollbereich ausgewiesen wird. Was ist richtig?",
    "options": {
      "A": "Wenn dort eine effektive Dosis von mehr als 0,1 mSv im Kalenderjahr auftreten kann",
      "B": "Wenn dort eine effektive Dosis von mehr als 6 mSv im Kalenderjahr auftreten kann",
      "C": "Wenn dort mehr als 50 mSv im Kalenderjahr auftreten kann",
      "D": "Wenn dort mehr als 1 mSv im Kalenderjahr auftreten kann"
    },
    "answer": "B",
    "explanation": "Ein Kontrollbereich liegt vor, wenn mehr als 6 mSv effektive Dosis möglich sind. Der Überwachungsbereich beginnt bei mehr als 1 mSv.",
    "id": 240
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage zur natürlichen Strahlenexposition in Deutschland ist richtig?",
    "options": {
      "A": "Sie liegt im Mittel bei etwa 20 bis 30 mSv pro Jahr",
      "B": "Sie liegt im Mittel bei etwa 0,02 mSv pro Jahr",
      "C": "Sie liegt im Mittel bei etwa 2 bis 3 mSv pro Jahr",
      "D": "Sie liegt im Mittel bei etwa 200 mSv pro Jahr"
    },
    "answer": "C",
    "explanation": "Die natürliche Strahlenexposition beträgt in Deutschland im Mittel etwa 2 bis 3 mSv jährlich, vor allem durch Radon und terrestrische Strahlung.",
    "id": 241
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Untersuchung kommt bei einer stabilen Schwangeren mit Verdacht auf Appendizitis zuerst in Betracht?",
    "options": {
      "A": "Die Sonographie, bei unklarem Befund anschließend die MRT",
      "B": "Die CT des Abdomens als Basisdiagnostik mit oraler und intravenöser Kontrastierung",
      "C": "Die Szintigraphie mit Technetium zum Entzündungsnachweis",
      "D": "Das Röntgenbild des Abdomens in zwei Ebenen"
    },
    "answer": "A",
    "explanation": "In der Schwangerschaft wird zuerst strahlenfrei untersucht. Die MRT ist die Alternative, wenn die Sonographie nicht entscheidet.",
    "id": 242
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aufnahme dient bei Verdacht auf Pneumothorax als schnell verfügbare Basisdiagnostik?",
    "options": {
      "A": "Die MRT des Thorax in Atemanhaltetechnik, weil sie Luft im Pleuraspalt am besten zeigt",
      "B": "Die Szintigraphie der Lunge mit Technetium",
      "C": "Das Röntgenbild des Thorax, in vielen Fällen ergänzt durch Sonographie",
      "D": "Die Mammographie in zwei Ebenen"
    },
    "answer": "C",
    "explanation": "Röntgen-Thorax und Lungensonographie sind rasch verfügbar. Bei instabilem Spannungspneumothorax wird allerdings klinisch entlastet, ohne Bildgebung abzuwarten.",
    "id": 243
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage über die CT-Pulmonalisangiographie bei Verdacht auf Lungenembolie ist richtig?",
    "options": {
      "A": "Sie ist die Standardmethode bei mittlerer Wahrscheinlichkeit, der Einsatz setzt jodhaltiges Kontrastmittel voraus",
      "B": "Sie braucht ein Kontrastmittel auf Gadoliniumbasis und arbeitet ohne ionisierende Strahlung",
      "C": "Sie ist bei Nierenfunktionsstörung die einzige zulässige Methode",
      "D": "Sie ist in der Schwangerschaft das Mittel der Wahl, weil Sonographie nicht möglich ist"
    },
    "answer": "A",
    "explanation": "Die CTPA nutzt jodhaltiges Kontrastmittel und ionisierende Strahlung. In der Schwangerschaft und bei Niereninsuffizienz werden Alternativen und Nutzen-Risiko-Abwägung bedacht.",
    "id": 244
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Bei einer Patientin mit akuter Gicht soll ein Gelenk bildgebend untersucht werden. Welches Verfahren kann Harnsäurekristallablagerungen ohne Gelenkpunktion andeuten?",
    "options": {
      "A": "Die Mammographie mit Kontrastmittel, weil sie Kristalle darstellt",
      "B": "Die Sonographie mit Doppelkontur-Zeichen, alternativ die Dual-Energy-CT",
      "C": "Die Szintigraphie der Schilddrüse mit radioaktivem Jod zur Messung der Kristalle",
      "D": "Die Röntgenaufnahme des Thorax im Liegen als Basisverfahren"
    },
    "answer": "B",
    "explanation": "Sonographie und Dual-Energy-CT können Harnsäureablagerungen anzeigen. Der Goldstandard bleibt der Kristallnachweis im Gelenkpunktat.",
    "id": 245
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage zur Einwilligung vor einer Untersuchung mit Kontrastmittel ist zutreffend?",
    "options": {
      "A": "Eine Aufklärung ist entbehrlich, weil Kontrastmittel als harmlos gelten",
      "B": "Eine Aufklärung erfolgt erst nach der Untersuchung zusammen mit dem Befund",
      "C": "Eine Aufklärung übernimmt der Hersteller des Kontrastmittels durch den Beipackzettel",
      "D": "Der Patient wird über mögliche Kontrastmittelreaktionen aufgeklärt und willigt ein"
    },
    "answer": "D",
    "explanation": "Die Aufklärung über Risiken wie Unverträglichkeit, Nierenschädigung und Schilddrüsenwirkung ist ärztliche Aufgabe vor der Untersuchung.",
    "id": 246
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Maßnahme gehört zur Kontrastmittelprophylaxe bei Patienten mit eingeschränkter Nierenfunktion?",
    "options": {
      "A": "Eine Flüssigkeitsbeschränkung, NSAR zusätzlich geben und die Kontrastmittelmenge verdoppeln",
      "B": "Eine ausreichende Hydrierung, nephrotoxische Medikamente vermeiden und möglichst wenig Kontrastmittel einsetzen",
      "C": "Eine Gabe von Kalium, ACE-Hemmer erhöhen und das Kontrastmittel zügig injizieren",
      "D": "Eine Gabe von Digoxin, Diuretika erhöhen und die Untersuchung wiederholen"
    },
    "answer": "B",
    "explanation": "Hydrierung, Meidung nephrotoxischer Mittel und sparsame Kontrastmittelmenge reduzieren das Risiko einer Kontrastmittelnephropathie.",
    "id": 247
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Patient mit anaphylaktischer Reaktion auf jodhaltiges Kontrastmittel in der Vorgeschichte benötigt erneut eine Kontrastmittel-CT. Was ist richtig?",
    "options": {
      "A": "Die Untersuchung ist ohne Vorsichtsmaßnahme möglich, weil die Reaktion damals ein Zufall war und nicht wiederkehrt",
      "B": "Die Untersuchung ist möglich, wenn eine Antihistaminikagabe am Tag danach erfolgt",
      "C": "Die Indikation ist besonders streng zu prüfen, Alternativen sind zu erwägen und eine Notfallbereitschaft ist sicherzustellen",
      "D": "Die Untersuchung ist möglich, wenn das Kontrastmittel mit halber Flussrate läuft"
    },
    "answer": "C",
    "explanation": "Nach früherer schwerer Reaktion besteht ein erhöhtes Risiko. Es braucht Alternativen oder Prophylaxe unter ärztlicher Verantwortung und Notfallbereitschaft.",
    "id": 248
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein Patient mit Verdacht auf Kreuzbandriss soll nach dem Röntgenbild weiter untersucht werden. Welches Verfahren eignet sich für die Weichteilbeurteilung am besten?",
    "options": {
      "A": "Die MRT des Kniegelenks",
      "B": "Die Szintigraphie der Schilddrüse",
      "C": "Die Mammographie in zwei Ebenen",
      "D": "Die Röntgenaufnahme des Handgelenks"
    },
    "answer": "A",
    "explanation": "Bänder, Menisken und Knorpel werden in der MRT am besten dargestellt.",
    "id": 249
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Bedeutung hat die Strahlenpass-Dokumentation bei Patienten?",
    "options": {
      "A": "Sie ersetzt die rechtfertigende Indikation bei einer neuen Untersuchung",
      "B": "Sie berechtigt zur Anwendung höherer Dosen bei Patienten mit früheren Untersuchungen",
      "C": "Sie macht eine Aufklärung des Patienten vor der Untersuchung überflüssig",
      "D": "Sie hilft, unnötige Wiederholungsuntersuchungen zu vermeiden und frühere Dosen nachzuvollziehen"
    },
    "answer": "D",
    "explanation": "Eine Dokumentation früherer Untersuchungen vermeidet Doppeluntersuchungen. Sie ersetzt weder Indikation noch Aufklärung.",
    "id": 250
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Ein 7-jähriges Kind benötigt eine Röntgenaufnahme. Welche Besonderheit gilt für den Strahlenschutz bei Kindern?",
    "options": {
      "A": "Kinder sind strahlenempfindlicher und haben eine längere Lebenserwartung, daher gilt die Indikation besonders streng",
      "B": "Kinder sind weniger strahlenempfindlich, deshalb kann die Dosis erhöht werden",
      "C": "Kinder werden ohne Abschirmung untersucht, um Zeit zu sparen",
      "D": "Kinder erhalten dieselbe Dosis wie Erwachsene, damit die Bildqualität gleich bleibt und Wiederholungen entfallen"
    },
    "answer": "A",
    "explanation": "Kinder reagieren empfindlicher und haben mehr Lebenszeit für Spätfolgen. Dosis und Indikation werden besonders sorgfältig gewählt.",
    "id": 251
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Information gehört zwingend in die Anforderung einer Röntgenuntersuchung?",
    "options": {
      "A": "Die Versichertennummer des Angehörigen und die Kontonummer der Praxis",
      "B": "Die klinische Fragestellung und der Verdacht, damit die rechtfertigende Indikation geprüft werden kann",
      "C": "Die Hobbys des Patienten und der Name des Hausarztes seiner Eltern",
      "D": "Die gewünschte Bildgröße, die Farbe der Dokumentenmappe und die Uhrzeit der Anforderung"
    },
    "answer": "B",
    "explanation": "Ohne klinische Fragestellung kann die Notwendigkeit nicht beurteilt werden. Rechtfertigung ist ein Kernprinzip.",
    "id": 252
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Aussage über die Sonographie ist richtig?",
    "options": {
      "A": "Sie verwendet Röntgenstrahlen niedriger Dosis und ist untersucherunabhängig",
      "B": "Sie verwendet Magnetfelder und ist bei Metallimplantaten untersagt",
      "C": "Sie verwendet Ultraschall, ist strahlenfrei und untersucherabhängig",
      "D": "Sie verwendet radioaktive Tracer und ist im Krankenhaus möglich"
    },
    "answer": "C",
    "explanation": "Ultraschall ist nicht ionisierend, kostengünstig und mobil, die Aussagekraft hängt aber vom Untersucher ab.",
    "id": 253
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Bei einem Patienten mit Verdacht auf Aortendissektion und stabiler Kreislaufsituation wird eine Bildgebung benötigt. Welche Methode wird typischerweise gewählt?",
    "options": {
      "A": "Die konventionelle Röntgenaufnahme des Thorax im Stehen",
      "B": "Die Sonographie der Halsgefäße mit Dopplerverfahren",
      "C": "Die Mammographie beider Seiten",
      "D": "Die CT-Angiographie der Aorta"
    },
    "answer": "D",
    "explanation": "Die CT-Angiographie ist bei stabilen Patienten die Methode der Wahl zur Diagnostik der Aortendissektion.",
    "id": 254
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Rolle spielt die Röntgenverordnung im aktuellen Strahlenschutzrecht in Deutschland?",
    "options": {
      "A": "Sie ist weiterhin das maßgebliche Gesetz für alle Anwendungen ionisierender Strahlung",
      "B": "Sie regelt heute die Anwendung von Ultraschall",
      "C": "Sie wurde durch das Strahlenschutzgesetz und die Strahlenschutzverordnung abgelöst",
      "D": "Sie regelt heute den Umgang mit Kontrastmitteln"
    },
    "answer": "C",
    "explanation": "Seit 2019 sind das Strahlenschutzgesetz und die Strahlenschutzverordnung die maßgeblichen Vorschriften, die frühere Röntgenverordnung ist abgelöst.",
    "id": 255
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welcher Grundsatz gilt, wenn ein Patient eine Röntgenuntersuchung wünscht, aber keine medizinische Indikation besteht?",
    "options": {
      "A": "Die Untersuchung darf auf Wunsch des Patienten durchgeführt werden",
      "B": "Die Untersuchung darf durchgeführt werden, wenn der Patient die Kosten übernimmt",
      "C": "Die Untersuchung darf durchgeführt werden, wenn eine Bleischürze getragen wird",
      "D": "Ohne rechtfertigende Indikation darf die Untersuchung nicht durchgeführt werden"
    },
    "answer": "D",
    "explanation": "Rechtfertigung ist Voraussetzung. Ein Wunsch ersetzt die ärztliche Indikation nicht.",
    "id": 256
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine stillende Mutter erhält eine CT mit jodhaltigem Kontrastmittel. Was ist nach allgemeiner Empfehlung zutreffend?",
    "options": {
      "A": "Der Übergang in die Muttermilch ist hoch, Abstillen ist erforderlich",
      "B": "Der Übergang in die Muttermilch ist gering, eine Stillpause ist in der Regel nicht nötig",
      "C": "Der Übergang in die Muttermilch ist beträchtlich, daher gilt ein Stillverbot von sieben Tagen",
      "D": "Der Übergang ist unbekannt, deshalb muss die Milch abgepumpt und verworfen werden"
    },
    "answer": "B",
    "explanation": "Jodhaltige Kontrastmittel gehen nur in sehr geringer Menge in die Milch über. Eine Stillpause wird in der Regel nicht für nötig gehalten.",
    "id": 257
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Welche Untersuchung eignet sich bei stabilem Verdacht auf Choledocholithiasis zunächst als nicht-invasive Basisdiagnostik?",
    "options": {
      "A": "Die Sonographie des Oberbauchs",
      "B": "Die diagnostische Laparotomie",
      "C": "Die Szintigraphie der Nieren",
      "D": "Die Röntgenaufnahme der Wirbelsäule"
    },
    "answer": "A",
    "explanation": "Die Oberbauchsonographie ist die Basisdiagnostik bei Gallenwegserkrankungen.",
    "id": 258
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine 29-jährige Patientin in der 34. Schwangerschaftswoche hat Oberbauchschmerzen, Blutdruck 165/105 mmHg und erhöhte Transaminasen. Welche Bildgebung hilft bei Verdacht auf ein Leberhämatom im Rahmen eines HELLP-Syndroms?",
    "options": {
      "A": "Die CT des Abdomens mit Kontrastmittel, weil sie in der Schwangerschaft als Standard gilt",
      "B": "Die Röntgenaufnahme des Abdomens im Liegen, weil sie Flüssigkeit sicher abgrenzt",
      "C": "Die Szintigraphie der Leber mit Technetium, weil sie die Entzündung zeigt",
      "D": "Die Sonographie des Oberbauchs, weil sie ohne Strahlenbelastung ein Hämatom zeigen kann"
    },
    "answer": "D",
    "explanation": "Bei HELLP-Syndrom ist die Oberbauchsonographie die erste Wahl, auch in der Schwangerschaft. Strahlenbelastung wird vermieden, eine MRT bleibt Alternative bei unklarem Befund.",
    "id": 259
  },
  {
    "domain": "strahlenschutz_bildgebung",
    "question": "Eine Patientin mit Lupus erythematodes hat Brustschmerz beim Einatmen und Dyspnoe. Welche Untersuchung zeigt einen Perikarderguss rasch und ohne Strahlenbelastung?",
    "options": {
      "A": "Die Szintigraphie des Herzens mit radioaktivem Tracer",
      "B": "Die Echokardiographie am Krankenbett",
      "C": "Die Mammographie in zwei Ebenen",
      "D": "Die Röntgenaufnahme der Halswirbelsäule seitlich"
    },
    "answer": "B",
    "explanation": "Die Echokardiographie erkennt einen Perikarderguss schnell und ohne ionisierende Strahlung. Sie ist bei Serositis im Rahmen eines SLE ein Standardverfahren.",
    "id": 260
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 54-jährige Frau berichtet seit acht Wochen über symmetrische Schwellungen der Fingergrundgelenke und eine Morgensteifigkeit von 90 Minuten. Anti-CCP und Rheumafaktor sind positiv. Welche Erstbehandlung ist leitliniengerecht?",
    "options": {
      "A": "Methotrexat einmal pro Woche, mit Folsäure an einem anderen Wochentag",
      "B": "Methotrexat in niedriger Dosis täglich, mit Folsäure am selben Tag",
      "C": "Adalimumab als Monotherapie, ohne ein konventionelles Basistherapeutikum",
      "D": "Ibuprofen als Dauertherapie, bis sich die Gelenke röntgenologisch verändern"
    },
    "answer": "A",
    "explanation": "Methotrexat ist das Basistherapeutikum der ersten Wahl bei rheumatoider Arthritis und wird wöchentlich dosiert. Folsäure wird an einem anderen Tag gegeben, um Nebenwirkungen zu senken. Eine tägliche Gabe kann tödliche Knochenmarkschäden verursachen. Ein Biologikum folgt erst bei unzureichendem Ansprechen, NSAR lindern nur Symptome.",
    "id": 261
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Klassifikation wird zur frühen Einordnung einer rheumatoiden Arthritis genutzt, und ab welcher Punktzahl gilt die Diagnose als klassifiziert?",
    "options": {
      "A": "ACR/EULAR 2010, mindestens 4 von 10 Punkten",
      "B": "ACR 1987, mindestens 6 von 10 Punkten",
      "C": "ACR/EULAR 2010, mindestens 8 von 10 Punkten",
      "D": "ACR/EULAR 2010, mindestens 6 von 10 Punkten"
    },
    "answer": "D",
    "explanation": "Die Kriterien von 2010 bewerten Gelenkbefall, Serologie, Akutphasenparameter und Symptomdauer. Ab 6 von 10 Punkten gilt eine rheumatoide Arthritis als klassifiziert. Die ältere Klassifikation von 1987 arbeitete mit 4 von 7 Kriterien und erfasste frühe Formen schlechter.",
    "id": 262
  },
  {
    "domain": "rheumatologie",
    "question": "Bei einem Patienten mit Verdacht auf rheumatoide Arthritis soll der Laborbefund mit der höchsten Spezifität bestimmt werden. Welcher Marker ist das?",
    "options": {
      "A": "Rheumafaktor, der auch bei Infekten und Sjögren-Syndrom positiv ausfällt",
      "B": "Antinukleäre Antikörper in hohem Titer, die bei Gesunden selten sind",
      "C": "Anti-CCP-Antikörper, die zudem eine ungünstigere Prognose anzeigen",
      "D": "HLA-B27, das die rheumatoide Arthritis beweist"
    },
    "answer": "C",
    "explanation": "Anti-CCP-Antikörper haben eine Spezifität von etwa 95 Prozent und deuten auf erosive Verläufe hin. Der Rheumafaktor ist unspezifischer. ANA sind für die rheumatoide Arthritis nicht typisch, und HLA-B27 gehört zu den Spondyloarthritiden.",
    "id": 263
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin mit rheumatoider Arthritis wird nach dem Treat-to-target-Prinzip behandelt. Ab welchem DAS28-Wert gilt die Remission als erreicht?",
    "options": {
      "A": "Unter 3,2",
      "B": "Unter 4,0",
      "C": "Unter 5,1",
      "D": "Unter 2,6"
    },
    "answer": "D",
    "explanation": "Eine DAS28-Remission liegt unter 2,6. Werte bis 3,2 zeigen eine niedrige Krankheitsaktivität, Werte über 5,1 eine hohe. Die Therapie wird angepasst, bis das Ziel erreicht ist, meist mit Kontrollen im Abstand von ein bis drei Monaten.",
    "id": 264
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient unter Methotrexat 15 mg pro Woche erhält wegen eines Harnwegsinfekts Cotrimoxazol. Zehn Tage später zeigen sich Stomatitis, Leukopenie und Thrombopenie. Was erklärt das Bild am besten?",
    "options": {
      "A": "Cotrimoxazol induziert CYP3A4 und senkt den Methotrexatspiegel, daher fehlt die Wirkung",
      "B": "Trimethoprim verstärkt die Antifolatwirkung von Methotrexat und hemmt zusätzlich die Blutbildung",
      "C": "Die Stomatitis ist eine reine Allergie auf Sulfonamide ohne Bezug zur Basistherapie",
      "D": "Methotrexat hebt die Wirkung von Cotrimoxazol auf, daher kommt es zu Blutbildveränderungen"
    },
    "answer": "B",
    "explanation": "Trimethoprim hemmt wie Methotrexat den Folsäurestoffwechsel, die Kombination führt zu schwerer Knochenmarksuppression. Auch die renale Ausscheidung von Methotrexat wird beeinträchtigt. Die Kombination wird vermieden oder engmaschig überwacht.",
    "id": 265
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin hat versehentlich 15 mg Methotrexat täglich statt wöchentlich eingenommen und zeigt eine schwere Stomatitis. Welches Antidot wird gegeben?",
    "options": {
      "A": "Calciumfolinat in ausreichend hoher Dosis",
      "B": "Folsäure in der Standarddosis von 5 mg als Einmalgabe",
      "C": "Acetylcystein intravenös über 21 Stunden",
      "D": "Mesna intravenös zur Bindung der toxischen Metaboliten"
    },
    "answer": "A",
    "explanation": "Calciumfolinat umgeht die durch Methotrexat blockierte Dihydrofolat-Reduktase und begrenzt die Schäden an Schleimhaut und Knochenmark. Folsäure in Standarddosis reicht nicht aus. Acetylcystein ist das Antidot bei Paracetamol, Mesna schützt bei Cyclophosphamid die Harnwege.",
    "id": 266
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Frau mit rheumatoider Arthritis unter Leflunomid möchte schwanger werden. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Leflunomid absetzen und vier Wochen später die Verhütung beenden",
      "B": "Leflunomid unverändert fortführen, da kein Risiko für das Kind bekannt ist",
      "C": "Leflunomid auf die halbe Dosis senken und in der Schwangerschaft belassen",
      "D": "Leflunomid absetzen und mit Colestyramin auswaschen"
    },
    "answer": "D",
    "explanation": "Leflunomid ist teratogen und hat wegen seines aktiven Metaboliten eine sehr lange Halbwertszeit. Die Elimination wird mit Colestyramin beschleunigt, danach wird der Spiegel kontrolliert. Eine reine Wartezeit von vier Wochen genügt nicht.",
    "id": 267
  },
  {
    "domain": "rheumatologie",
    "question": "Vor Beginn eines TNF-Inhibitors bei einer Patientin mit rheumatoider Arthritis werden Voruntersuchungen geplant. Welche gehören dazu?",
    "options": {
      "A": "Bestimmung von Anti-CCP und Rheumafaktor zur Bestätigung der Diagnose",
      "B": "Knochendichtemessung und Bestimmung des Vitamin-D-Spiegels",
      "C": "Echokardiographie und Lungenfunktionsprüfung als Ausgangsbefund",
      "D": "Tuberkulose-Screening mit Interferon-Gamma-Test"
    },
    "answer": "D",
    "explanation": "TNF-Inhibitoren können eine latente Tuberkulose oder Virushepatitis reaktivieren. Deshalb werden vor Beginn ein IGRA, die Hepatitisserologie und der Impfstatus geprüft. Die Diagnose ist bereits gestellt, Knochendichte und Echo sind nicht Teil der Pflichtvorbereitung.",
    "id": 268
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 66-jähriger Patient mit Herzinsuffizienz NYHA III hat eine aktive rheumatoide Arthritis. Welche Aussage zu TNF-Inhibitoren trifft zu?",
    "options": {
      "A": "Sie verbessern die Herzinsuffizienz durch die Senkung der Entzündung deutlich",
      "B": "Sie sind bei Herzinsuffizienz das Mittel der ersten Wahl zur Gelenkkontrolle",
      "C": "Sie dürfen bei Herzinsuffizienz ohne Kontrolle in doppelter Dosis gegeben werden",
      "D": "Sie sind bei Herzinsuffizienz NYHA III bis IV kontraindiziert"
    },
    "answer": "D",
    "explanation": "Bei fortgeschrittener Herzinsuffizienz verschlechterten TNF-Inhibitoren in Studien die Prognose. Deshalb gelten sie bei NYHA III und IV als kontraindiziert. Alternativen mit anderem Wirkprinzip werden gewählt.",
    "id": 269
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 68-jähriger Raucher mit Diabetes und früherem Herzinfarkt soll wegen rheumatoider Arthritis einen JAK-Inhibitor erhalten. Welche Warnung ist zu beachten?",
    "options": {
      "A": "JAK-Inhibitoren senken das Risiko für Thrombosen und Herzinfarkte im Vergleich zu TNF-Inhibitoren",
      "B": "Bei Alter über 65 Jahren nur ohne Alternative einsetzen",
      "C": "Das Risiko für Herpes zoster ist unter JAK-Inhibitoren niedriger als in der Allgemeinbevölkerung",
      "D": "Bei Rauchern ist die Wirkung zu schwach, daher ist eine Dosiserhöhung auf das Doppelte nötig"
    },
    "answer": "B",
    "explanation": "Für JAK-Inhibitoren gelten Warnhinweise zu Thrombosen, schweren Herz-Kreislauf-Ereignissen, Malignomen und Infektionen, besonders ab 65 Jahren, bei Rauchern und Gefäßrisiken. Der Einsatz erfolgt dann nur, wenn keine Alternative vorhanden ist.",
    "id": 270
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin soll Rituximab erhalten. HBsAg ist negativ, Anti-HBc ist positiv. Was ist zu veranlassen?",
    "options": {
      "A": "Nichts, denn bei negativem HBsAg ist eine Reaktivierung nicht möglich",
      "B": "Eine Hepatitis-B-Impfung am selben Tag, da dies die Reaktivierung verhindert",
      "C": "Der Verzicht auf Kontrollen, solange die Leberwerte normal bleiben",
      "D": "Eine antivirale Prophylaxe mit Entecavir"
    },
    "answer": "D",
    "explanation": "Rituximab depletiert B-Zellen, dadurch kann eine ausgeheilte Hepatitis B mit Anti-HBc reaktivieren. Eine Prophylaxe mit Entecavir oder Tenofovir und Verlaufskontrollen werden empfohlen. Die Impfung schützt eine bereits Infizierte nicht.",
    "id": 271
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient nimmt seit sechs Monaten 10 mg Prednisolon täglich wegen einer Polymyalgia rheumatica. Welche Begleitmaßnahme gehört zur Behandlung?",
    "options": {
      "A": "Ein Kaliumpräparat, weil Glukokortikoide regelmäßig zu Hypokaliämie führen",
      "B": "Calcium und Vitamin D, Knochendichte beurteilen und je nach Risiko ein Bisphosphonat erwägen",
      "C": "Eine Therapie mit Eisen, weil Glukokortikoide den Eisenspiegel senken",
      "D": "Ein Verzicht auf Calcium, weil dieses die Wirkung der Glukokortikoide abschwächt"
    },
    "answer": "B",
    "explanation": "Ab etwa 7,5 mg Prednisolonäquivalent über mehr als drei Monate steigt das Frakturrisiko. Calcium, Vitamin D und bei erhöhtem Risiko ein Bisphosphonat gehören zur Prophylaxe der Glukokortikoid-Osteoporose.",
    "id": 272
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient nimmt seit zwei Jahren 7,5 mg Prednisolon täglich und soll operiert werden. Was ist zu bedenken?",
    "options": {
      "A": "Das Prednisolon am Vortag absetzen, damit die Wundheilung nicht gestört wird",
      "B": "Die Dosis unverändert lassen, eine Nebenniereninsuffizienz ist bei dieser Dosis ausgeschlossen",
      "C": "Eine perioperative Stressdosis, etwa Hydrocortison",
      "D": "Die Dosis halbieren und auf eine Stressdosis verzichten, da die Operation klein ist"
    },
    "answer": "C",
    "explanation": "Nach längerer Glukokortikoidtherapie kann die körpereigene Cortisolbildung unterdrückt sein. Bei Operationen oder schweren Infekten wird deshalb eine Stressdosis gegeben, sonst droht eine Addison-Krise.",
    "id": 273
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 58-jähriger Mann hat seit vier Stunden ein stark gerötetes, geschwollenes Großzehengrundgelenk. Harnsäure 9,2 mg/dl, eGFR 28 ml/min. Welche Akuttherapie ist hier am besten geeignet?",
    "options": {
      "A": "Ibuprofen in hoher Dosis über zehn Tage, wie bei normaler Nierenfunktion",
      "B": "Prednisolon oral über wenige Tage",
      "C": "Colchicin 3 mg täglich über eine Woche, bis die Schmerzen abklingen",
      "D": "Allopurinol 300 mg als erste Dosis, um die Harnsäure am selben Tag zu senken"
    },
    "answer": "B",
    "explanation": "Bei eGFR unter 30 sind NSAR ungünstig und Colchicin nur stark reduziert vertretbar. Kurzzeitig Glukokortikoide sind wirksam und nierenschonend. Die Harnsäuresenkung wird erst nach Abklingen des Anfalls begonnen.",
    "id": 274
  },
  {
    "domain": "rheumatologie",
    "question": "Welcher Zielwert der Serumharnsäure gilt unter harnsäuresenkender Therapie bei Gicht?",
    "options": {
      "A": "Unter 7,5 mg/dl, entsprechend etwa 450 µmol/l",
      "B": "Unter 8 mg/dl, entsprechend etwa 480 µmol/l",
      "C": "Unter 6 mg/dl, entsprechend etwa 360 µmol/l",
      "D": "Unter 9 mg/dl, entsprechend etwa 540 µmol/l"
    },
    "answer": "C",
    "explanation": "Unter 6 mg/dl lösen sich Uratkristalle allmählich auf, und Anfälle werden seltener. Bei Tophi wird teils ein noch niedrigerer Wert unter 5 mg/dl angestrebt. Höhere Werte genügen nicht, um Ablagerungen abzubauen.",
    "id": 275
  },
  {
    "domain": "rheumatologie",
    "question": "Warum wird beim Beginn einer Therapie mit Allopurinol zunächst eine niedrige Dosis gewählt und eine Anfallsprophylaxe mit Colchicin gegeben?",
    "options": {
      "A": "Allopurinol ist in hoher Dosis wirkungslos, deshalb braucht es eine langsame Steigerung",
      "B": "Die Prophylaxe dient der Vorbeugung einer Hypokaliämie unter Allopurinol",
      "C": "Die Mobilisierung von Uratablagerungen kann akute Gichtanfälle auslösen",
      "D": "Allopurinol hemmt die Colchicinwirkung, deshalb wird dieses vorsorglich gegeben"
    },
    "answer": "C",
    "explanation": "Beim Absinken der Harnsäure lösen sich Kristalle und können einen Anfall triggern. Eine niedrige Startdosis, langsam gesteigert, senkt das Risiko für Hypersensitivitätsreaktionen. Colchicin deckt die ersten Monate ab.",
    "id": 276
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient mit Gicht hatte einen Herzinfarkt und verträgt Allopurinol nicht. Welche Aussage zu Febuxostat trifft zu?",
    "options": {
      "A": "Es kommt nur nach sorgfältiger Abwägung in Frage",
      "B": "Es ist bei früherem Herzinfarkt das Mittel der ersten Wahl und frei von Warnhinweisen",
      "C": "Es wirkt über eine Hemmung der Harnsäureausscheidung und ist bei Nierensteinen ideal",
      "D": "Es ist bei Herzerkrankung kontraindiziert, weil es die Harnsäure zu stark absenkt"
    },
    "answer": "A",
    "explanation": "Febuxostat ist ein Xanthinoxidase-Hemmer. Wegen einer Studie mit erhöhter kardiovaskulärer Sterblichkeit wird es bei Herz-Kreislauf-Vorerkrankung nur eingesetzt, wenn Allopurinol nicht geeignet ist.",
    "id": 277
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient erhält bei akuter Gicht dreimal täglich 1 mg Colchicin und klagt über starken Durchfall. Was bedeutet das?",
    "options": {
      "A": "Durchfall zeigt die gute Wirkung an, die Dosis wird bis zum Anfallsende gesteigert",
      "B": "Durchfall ist ein frühes Zeichen der Überdosierung",
      "C": "Durchfall ist ein Zeichen einer Allergie, Colchicin wird durch Allopurinol ersetzt",
      "D": "Durchfall tritt bei intravenöser Gabe auf und weist auf eine Infusionsreaktion hin"
    },
    "answer": "B",
    "explanation": "Colchicin hat eine enge therapeutische Breite. Gastrointestinale Beschwerden sind ein frühes Warnzeichen, später drohen Knochenmarkschäden und Multiorganversagen. Die Dosis wird reduziert, besonders bei Niereninsuffizienz.",
    "id": 278
  },
  {
    "domain": "rheumatologie",
    "question": "Im Punktat eines geschwollenen Kniegelenks finden sich rhomboide, schwach positiv doppelbrechende Kristalle. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Gicht durch nadelförmige, negativ doppelbrechende Uratkristalle",
      "B": "Chondrokalzinose mit akuter Pseudogicht durch Calciumpyrophosphat",
      "C": "Septische Arthritis, die durch Kristalle belegt wird",
      "D": "Rheumatoide Arthritis mit typischen Kristallen im Punktat"
    },
    "answer": "B",
    "explanation": "Calciumpyrophosphat bildet rhomboide, schwach positiv doppelbrechende Kristalle, Urat dagegen nadelförmige, negativ doppelbrechende. Bei Pseudogicht ist das Röntgen mit Chondrokalzinose oft wegweisend.",
    "id": 279
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 70-jähriger Patient mit rheumatoider Arthritis unter Prednisolon hat ein heißes, schmerzhaftes Knie, Fieber und im Punktat 80.000 Leukozyten pro µl. Wie ist vorzugehen?",
    "options": {
      "A": "NSAR geben und nach drei Tagen klinisch kontrollieren, da die Entzündung rheumatisch ist",
      "B": "Eine intraartikuläre Glukokortikoidinjektion, um die Entzündung rasch zu dämpfen",
      "C": "Blutkulturen und Punktatkultur abnehmen",
      "D": "Colchicin geben, da die hohe Zellzahl für Gicht spricht"
    },
    "answer": "C",
    "explanation": "Eine septische Arthritis ist ein Notfall mit Gefahr der Gelenkzerstörung. Nach Materialgewinnung beginnt sofort die Antibiose, parallel erfolgen Punktion, Spülung oder Arthroskopie. Eine Steroidinjektion wäre gefährlich.",
    "id": 280
  },
  {
    "domain": "rheumatologie",
    "question": "Bei einer Gelenkpunktion werden Uratkristalle gefunden. Warum wird trotzdem eine Kultur des Punktats angelegt?",
    "options": {
      "A": "Uratkristalle entstehen in infizierten Gelenken regelmäßig als Folge der Bakterien",
      "B": "Die Kultur ersetzt die Kristalluntersuchung, die ohnehin unsicher ist",
      "C": "Die Kultur ist bei Immunsupprimierten sinnvoll, bei sonst Gesunden unnötig",
      "D": "Gicht und septische Arthritis können gleichzeitig bestehen"
    },
    "answer": "D",
    "explanation": "Kristalle und Erreger können nebeneinander im selben Gelenk vorkommen. Bei klinischem Verdacht auf einen Infekt sind Gram-Präparat und Kultur nötig, besonders bei Fieber und hoher Zellzahl.",
    "id": 281
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Punktat ist klar-gelblich, enthält 12.000 Leukozyten pro µl mit 70 Prozent Granulozyten, Kristalle fehlen. Wie wird der Befund eingeordnet?",
    "options": {
      "A": "Nichtentzündlicher Erguss wie bei Arthrose mit normaler Zellzahl",
      "B": "Entzündliche Gelenkflüssigkeit",
      "C": "Septischer Erguss, der mit dieser Zellzahl bewiesen ist",
      "D": "Normalbefund einer Gelenkflüssigkeit ohne Krankheitswert"
    },
    "answer": "B",
    "explanation": "Normale und degenerative Ergüsse haben meist unter 2.000 Zellen pro µl, entzündliche liegen zwischen etwa 2.000 und 50.000. Septische Ergüsse liegen oft darüber. Eine Kultur bleibt bei Verdacht trotzdem wichtig.",
    "id": 282
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 28-jährige Frau hat ein Schmetterlingserythem, Gelenkschmerzen und eine Proteinurie von 1,2 g pro Tag. Welche Antikörper sind für die Diagnose besonders spezifisch?",
    "options": {
      "A": "Anti-dsDNA und Anti-Sm",
      "B": "Anti-CCP und Rheumafaktor",
      "C": "Anti-Scl-70 und Anti-Zentromer",
      "D": "Anti-Jo-1 und Anti-Mi-2"
    },
    "answer": "A",
    "explanation": "Anti-dsDNA und Anti-Sm sind für den systemischen Lupus erythematodes spezifisch. Anti-CCP und Rheumafaktor gehören zur rheumatoiden Arthritis, Anti-Scl-70 und Anti-Zentromer zur Sklerodermie, Anti-Jo-1 und Anti-Mi-2 zu den Myositiden.",
    "id": 283
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Laborkonstellation zeigt eine aktive Lupusnephritis typischerweise an?",
    "options": {
      "A": "Normale Anti-dsDNA bei erhöhtem C3 und C4",
      "B": "Erhöhte Rheumafaktoren bei normalem Komplement",
      "C": "Anstieg von Anti-dsDNA bei erniedrigtem C3 und C4",
      "D": "Negativer ANA-Test bei normalem Komplement"
    },
    "answer": "C",
    "explanation": "Bei hoher Aktivität des Lupus werden Komplementfaktoren durch Immunkomplexe verbraucht, und Anti-dsDNA steigt. Das CRP bleibt häufig niedrig. Eine Proteinurie über 0,5 g pro Tag führt zur Nierenbiopsie.",
    "id": 284
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Dauertherapie wird bei nahezu allen Patienten mit systemischem Lupus erythematodes empfohlen?",
    "options": {
      "A": "Methotrexat 25 mg täglich als Standard bei Lupus, mit Folsäure als Begleittherapie",
      "B": "Hochdosiertes Prednisolon über 60 mg täglich",
      "C": "Hydroxychloroquin, mit augenärztlichen Kontrollen wegen des Retinopathierisikos",
      "D": "Allopurinol zur Senkung der Immunkomplexe"
    },
    "answer": "C",
    "explanation": "Hydroxychloroquin senkt Schübe, Organschäden und Thromboserisiko. Die Tagesdosis liegt bei höchstens 5 mg pro kg Körpergewicht, und es sind regelmäßige Augenuntersuchungen nötig.",
    "id": 285
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin wiegt 60 kg und erhält Hydroxychloroquin. Wie hoch ist die empfohlene Tageshöchstdosis?",
    "options": {
      "A": "Höchstens 7 mg pro kg, also 420 mg pro Tag",
      "B": "Höchstens 8 mg pro kg, also 480 mg pro Tag",
      "C": "Höchstens 5 mg pro kg, also 300 mg pro Tag",
      "D": "Höchstens 10 mg pro kg, also 600 mg pro Tag"
    },
    "answer": "C",
    "explanation": "Das Risiko der Retinopathie hängt von der kumulativen Dosis ab. Deshalb wird die Tagesdosis auf 5 mg pro kg Körpergewicht begrenzt und die Netzhaut regelmäßig kontrolliert.",
    "id": 286
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Schwangere mit systemischem Lupus hat Anti-SSA(Ro)-Antikörper. Welches Risiko besteht für das Kind?",
    "options": {
      "A": "Ein Neuralrohrdefekt durch Folsäuremangel",
      "B": "Eine hämolytische Erkrankung durch Rhesusinkompatibilität",
      "C": "Ein vorzeitiger Verschluss des Ductus arteriosus durch Antikörper",
      "D": "Ein kongenitaler AV-Block bis hin zum kompletten Block"
    },
    "answer": "D",
    "explanation": "Mütterliche Anti-Ro-Antikörper passieren die Plazenta und können das Reizleitungssystem des Fetus schädigen. Die fetale Herzfrequenz und das PR-Intervall werden ab der Mitte der Schwangerschaft überwacht.",
    "id": 287
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin mit Venenthrombose und wiederholten Aborten ist dreifach positiv für Lupusantikoagulans, Anticardiolipin und Anti-β2-Glykoprotein I. Welche Antikoagulation ist empfohlen?",
    "options": {
      "A": "Ein DOAK wie Rivaroxaban, da es dem Vitamin-K-Antagonisten überlegen ist",
      "B": "Ein Vitamin-K-Antagonist mit Ziel-INR 2 bis 3",
      "C": "Acetylsalicylsäure 100 mg als Monotherapie",
      "D": "Ein DOAK in halber Dosis zur Senkung des Blutungsrisikos"
    },
    "answer": "B",
    "explanation": "Beim dreifach positiven Antiphospholipid-Syndrom zeigten DOAK mehr Thromboembolien als Vitamin-K-Antagonisten. Deshalb wird Marcumar oder Phenprocoumon mit INR 2 bis 3 bevorzugt.",
    "id": 288
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient unter Hydralazin entwickelt Arthralgien, Serositis und positive ANA mit Anti-Histon-Antikörpern, Anti-dsDNA ist negativ. Was ist die wichtigste Maßnahme?",
    "options": {
      "A": "Das auslösende Medikament absetzen",
      "B": "Cyclophosphamid beginnen, wie bei der Lupusnephritis",
      "C": "Hydralazin steigern, damit sich der Körper daran gewöhnt",
      "D": "Eine Nierenbiopsie planen, weil ein Lupus bei Frauen die Niere befällt"
    },
    "answer": "A",
    "explanation": "Hydralazin, Procainamid und Isoniazid können einen Lupus auslösen, typisch sind Anti-Histon-Antikörper. Nach Absetzen bessert sich das Bild meist innerhalb von Wochen. Schwere Organbeteiligung ist selten.",
    "id": 289
  },
  {
    "domain": "rheumatologie",
    "question": "Welcher Antikörper kennzeichnet die Mischkollagenose (Sharp-Syndrom) mit Überlappung von Lupus, Sklerodermie und Myositis?",
    "options": {
      "A": "Anti-U1-RNP in hohem Titer",
      "B": "Anti-Histon",
      "C": "Anti-Zentromer",
      "D": "Anti-Sm als alleiniger Marker"
    },
    "answer": "A",
    "explanation": "Hochtitrige Anti-U1-RNP-Antikörper sind das Merkmal der Mischkollagenose. Anti-Histon passt zum medikamenteninduzierten Lupus, Anti-Zentromer zur limitierten Sklerodermie, Anti-Sm zum Lupus.",
    "id": 290
  },
  {
    "domain": "rheumatologie",
    "question": "Eine gesunde 30-jährige Frau ohne Beschwerden hat zufällig einen ANA-Titer von 1:80. Wie ist vorzugehen?",
    "options": {
      "A": "Beginn von Hydroxychloroquin zur Vorbeugung eines Lupus, mit jährlicher Kontrolle der Nierenwerte",
      "B": "Keine weitere Therapie, ANA kommen bei Gesunden häufig vor, eine Abklärung ist nur bei Symptomen nötig",
      "C": "Nierenbiopsie, um eine stumme Lupusnephritis zu finden",
      "D": "Methotrexat zur Senkung des Titers"
    },
    "answer": "B",
    "explanation": "Niedrige ANA-Titer sind bei Gesunden verbreitet und haben ohne klinische Zeichen keinen Krankheitswert. Titer ab 1:160 und passende Symptome führen zur Abklärung mit spezifischen Antikörpern.",
    "id": 291
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 26-jähriger Mann hat seit Monaten Rückenschmerzen in der zweiten Nachthälfte, die sich durch Bewegung bessern. HLA-B27 ist positiv. Welche Bildgebung ist zum Nachweis einer frühen Sakroiliitis am besten?",
    "options": {
      "A": "Röntgen der Lendenwirbelsäule im Stehen, das früh sichere Veränderungen zeigt",
      "B": "Skelettszintigraphie, die klar zwischen Sakroiliitis und Arthrose trennt",
      "C": "CT des Thorax zur Beurteilung der Rippengelenke",
      "D": "MRT der Iliosakralgelenke mit Nachweis eines Knochenmarködems"
    },
    "answer": "D",
    "explanation": "Im Röntgenbild treten Veränderungen der Iliosakralgelenke erst nach Jahren auf. Das MRT zeigt Entzündung und Knochenmarködem früh. Ein positives HLA-B27 unterstützt die Diagnose, beweist sie aber nicht.",
    "id": 292
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Therapie ist bei axialer Spondyloarthritis erste Wahl, und was folgt bei unzureichendem Ansprechen?",
    "options": {
      "A": "Methotrexat, danach Cyclophosphamid",
      "B": "Systemische Glukokortikoide über Jahre, danach Allopurinol",
      "C": "Sulfasalazin als wirksamste axiale Therapie, danach Rituximab",
      "D": "NSAR in ausreichender Dosis, danach ein TNF- oder IL-17-Inhibitor"
    },
    "answer": "D",
    "explanation": "NSAR werden zuerst und in Volldosis versucht. Bei Versagen nach mehreren Wochen folgen TNF-Inhibitoren oder IL-17-Hemmer. Klassische Basistherapeutika wirken bei axialer Beteiligung kaum.",
    "id": 293
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient mit Spondyloarthritis hat ein plötzlich gerötetes, schmerzhaftes Auge mit Lichtscheu. Was ist am wahrscheinlichsten und was ist zu tun?",
    "options": {
      "A": "Akute Uveitis anterior, rasche augenärztliche Vorstellung und lokale Glukokortikoide",
      "B": "Bindehautentzündung durch Allergie, Antihistaminikatropfen genügen und eine Kontrolle ist nicht nötig",
      "C": "Katarakt als Altersveränderung, Kontrolle in einem Jahr",
      "D": "Glaukomanfall ohne Zusammenhang, Kühlung"
    },
    "answer": "A",
    "explanation": "Die Uveitis anterior ist die häufigste extraartikuläre Manifestation der Spondyloarthritis, vor allem bei HLA-B27. Sie bedarf zeitnaher augenärztlicher Behandlung, um Synechien und Visusverlust zu vermeiden.",
    "id": 294
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient mit Psoriasis hat eine wurstförmig geschwollene Zehe und Befall der Fingerendgelenke. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Heberden-Arthrose der Fingerendgelenke",
      "B": "Rheumatoide Arthritis mit typischem DIP-Befall",
      "C": "Psoriasisarthritis mit Daktylitis",
      "D": "Septische Arthritis der Zehe"
    },
    "answer": "C",
    "explanation": "Daktylitis, Nagelveränderungen und Befall der Endgelenke kennzeichnen die Psoriasisarthritis. Die rheumatoide Arthritis spart die Endgelenke meist aus. Bei der Heberden-Arthrose fehlen Entzündungszeichen und Daktylitis.",
    "id": 295
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Aussage zu Heberden- und Bouchard-Knoten ist richtig?",
    "options": {
      "A": "Heberden-Knoten betreffen die Fingerendgelenke",
      "B": "Heberden-Knoten betreffen die Mittelgelenke, Bouchard-Knoten die Endgelenke",
      "C": "Beide betreffen die Grundgelenke und sind typisch für die rheumatoide Arthritis",
      "D": "Beide betreffen die Handwurzel und entstehen bei der Gicht"
    },
    "answer": "A",
    "explanation": "Heberden steht für das Endgelenk (DIP), Bouchard für das Mittelgelenk (PIP). Beide sind Zeichen der Fingerpolyarthrose, die Grundgelenke bleiben meist frei.",
    "id": 296
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 30-jähriger Mann entwickelt zwei Wochen nach einer Chlamydien-Urethritis eine Gonarthritis und eine Konjunktivitis. Das Punktat ist steril. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Gonokokkenarthritis mit positiver Kultur im Punktat",
      "B": "Reaktive Arthritis mit Assoziation zu HLA-B27",
      "C": "Rheumatoide Arthritis mit akutem Beginn",
      "D": "Gicht mit reaktiver Bindehautentzündung"
    },
    "answer": "B",
    "explanation": "Eine reaktive Arthritis folgt Wochen nach einer Infektion des Urogenital- oder Darmtrakts und ist steril. Auslöser sind Chlamydien, Yersinien, Salmonellen oder Campylobacter. Die Therapie umfasst NSAR und Behandlung des Auslösers.",
    "id": 297
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 62-jährige Patientin hat trockene Augen und einen trockenen Mund. Welcher Befund beim Schirmer-Test spricht für ein Sjögren-Syndrom?",
    "options": {
      "A": "Befeuchtung des Filterpapiers um mehr als 15 mm in 5 Minuten",
      "B": "Befeuchtung des Filterpapiers um höchstens 5 mm in 5 Minuten",
      "C": "Befeuchtung des Filterpapiers um mehr als 30 mm in 10 Minuten",
      "D": "Befeuchtung des Filterpapiers um 10 bis 14 mm in 5 Minuten"
    },
    "answer": "B",
    "explanation": "Der Schirmer-Test misst die Tränenproduktion. Bei Sjögren ist sie stark erniedrigt, eine Befeuchtung von höchstens 5 mm in 5 Minuten gilt als pathologisch. Anti-SSA-Antikörper unterstützen die Diagnose.",
    "id": 298
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin mit Sjögren-Syndrom hat eine zunehmende Schwellung der Ohrspeicheldrüse, Purpura und ein erniedrigtes C4. Woran ist zu denken?",
    "options": {
      "A": "An ein B-Zell-Lymphom, besonders vom Marginalzonen-Typ",
      "B": "An ein Thymom mit Myasthenie",
      "C": "An ein Bronchialkarzinom durch Rauchen",
      "D": "An einen Morbus Hodgkin mit Lymphknotenbefall am Hals"
    },
    "answer": "A",
    "explanation": "Sjögren-Patienten haben ein erhöhtes Risiko für Non-Hodgkin-Lymphome. Warnzeichen sind Parotisschwellung, Purpura, Kryoglobulinämie und niedriges C4.",
    "id": 299
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient mit systemischer Sklerose hat plötzlich einen Blutdruck von 220/130 mmHg und einen Kreatininanstieg. Was ist die richtige Therapie?",
    "options": {
      "A": "Hochdosiertes Prednisolon als Stoßtherapie zur Senkung der Entzündung",
      "B": "Ein Betablocker als einzige Maßnahme",
      "C": "Ein ACE-Hemmer sofort, Glukokortikoide in höherer Dosis sind zu vermeiden",
      "D": "Ein Schleifendiuretikum zur raschen Entwässerung"
    },
    "answer": "C",
    "explanation": "Eine sklerodermische Nierenkrise ist ein Notfall, der durch ACE-Hemmer behandelt wird. Höhere Glukokortikoiddosen erhöhen das Risiko einer solchen Krise und sollten vermieden werden.",
    "id": 300
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Kombination aus Antikörper und typischer Organkomplikation ist bei systemischer Sklerose richtig?",
    "options": {
      "A": "Anti-Zentromer bei schnell fortschreitender Lungenfibrose",
      "B": "Anti-Jo-1 bei Sklerodaktylie und Nierenkrise",
      "C": "Anti-dsDNA bei Sklerodaktylie und Raynaud-Syndrom",
      "D": "Anti-Scl-70 bei diffuser Form mit Lungenfibrose"
    },
    "answer": "D",
    "explanation": "Anti-Scl-70 ist mit diffuser Sklerose und interstitieller Lungenerkrankung verknüpft. Anti-Zentromer passt zur limitierten Form mit pulmonaler Hypertonie, Anti-Jo-1 zum Antisynthetase-Syndrom.",
    "id": 301
  },
  {
    "domain": "rheumatologie",
    "question": "Welche medikamentöse Erstmaßnahme wird bei Raynaud-Syndrom mit starken Beschwerden empfohlen?",
    "options": {
      "A": "Ein Betablocker wie Propranolol zur Senkung der Gefäßspannung",
      "B": "Ein Glukokortikoid in hoher Dosis",
      "C": "Ein ACE-Hemmer zur Verbesserung der Durchblutung der Finger",
      "D": "Ein Dihydropyridin-Calciumantagonist wie Nifedipin"
    },
    "answer": "D",
    "explanation": "Calciumantagonisten erweitern die Fingerarterien. Betablocker können die Durchblutungsstörung verstärken. Kälteschutz und Rauchverzicht sind die Basis.",
    "id": 302
  },
  {
    "domain": "rheumatologie",
    "question": "Mit welcher Untersuchung lassen sich frühe mikrovaskuläre Veränderungen bei Raynaud-Syndrom und Sklerodermie nachweisen?",
    "options": {
      "A": "Mit der Röntgenaufnahme der Hände",
      "B": "Mit der Szintigraphie der Schilddrüse",
      "C": "Mit der Lungenfunktionsprüfung",
      "D": "Mit der Nagelfalzkapillarmikroskopie"
    },
    "answer": "D",
    "explanation": "Die Kapillarmikroskopie des Nagelfalzes zeigt Riesenkapillaren, Blutungen und Kapillarverlust. Sie unterscheidet ein primäres vom sekundären Raynaud-Syndrom.",
    "id": 303
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 62-jähriger Mann hat proximale Muskelschwäche, ein Heliotrop-Exanthem und eine CK von 2.400 U/l. Welche zusätzliche Abklärung ist besonders wichtig?",
    "options": {
      "A": "Die Abklärung auf Hämochromatose mittels Ferritin",
      "B": "Die Suche nach einem Tumor, da die Dermatomyositis oft paraneoplastisch auftritt",
      "C": "Der Ausschluss einer hereditären Muskeldystrophie durch Genpanel",
      "D": "Die Diagnostik auf Myasthenie mittels Acetylcholinrezeptor-Antikörpern"
    },
    "answer": "B",
    "explanation": "Bei erwachsenen Dermatomyositis-Patienten ist das Risiko für Tumoren erhöht. Daher werden eine altersgerechte Tumorsuche, Bildgebung und Vorsorge veranlasst.",
    "id": 304
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Kombination beschreibt das Antisynthetase-Syndrom?",
    "options": {
      "A": "Anti-Jo-1, Myositis, interstitielle Lungenerkrankung",
      "B": "Anti-dsDNA, Nephritis, Schmetterlingserythem und Serositis",
      "C": "Anti-CCP, Gelenkerosionen, Rheumaknoten und Lungenrundherde",
      "D": "Anti-Zentromer, Sklerodaktylie, Teleangiektasien und Kalzinose"
    },
    "answer": "A",
    "explanation": "Anti-Jo-1 ist der häufigste Antisynthetase-Antikörper. Typisch sind Myositis, Lungenfibrose, Raynaud-Syndrom, Fieber und rissige Haut an den Fingerkuppen.",
    "id": 305
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 72-jährige Frau hat neue Schläfenkopfschmerzen, Kieferclaudicatio, eine BSG von 98 mm in der ersten Stunde und plötzliche Visusminderung rechts. Was ist die richtige Sofortmaßnahme?",
    "options": {
      "A": "Das Ergebnis der Biopsie abwarten und erst dann mit Glukokortikoiden beginnen",
      "B": "Sofort hochdosiert Prednisolon geben",
      "C": "Acetylsalicylsäure 100 mg täglich und Kontrolle in einer Woche",
      "D": "Antibiotische Therapie wegen Verdachts auf eine Meningitis"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf Riesenzellarteriitis drohen Erblindung und Schlaganfall. Glukokortikoide werden ohne Verzögerung begonnen, bei Visusbedrohung intravenös hochdosiert. Die Biopsie bleibt über Tage bis Wochen aussagekräftig.",
    "id": 306
  },
  {
    "domain": "rheumatologie",
    "question": "Eine Patientin mit Riesenzellarteriitis hat bei der Steroidreduktion mehrfach einen Rückfall. Welches Biologikum ist für diese Erkrankung zugelassen?",
    "options": {
      "A": "Adalimumab, ein TNF-Inhibitor, der in Studien überlegen war",
      "B": "Rituximab, ein Antikörper gegen CD20",
      "C": "Anakinra, ein Interleukin-1-Rezeptorantagonist",
      "D": "Tocilizumab, ein Antikörper gegen den Interleukin-6-Rezeptor"
    },
    "answer": "D",
    "explanation": "Tocilizumab senkt Rückfälle und Steroidbedarf bei Riesenzellarteriitis. TNF-Inhibitoren zeigten in Studien keinen Nutzen. Vorsicht gilt, weil das CRP unter der Therapie nicht mehr verlässlich ist.",
    "id": 307
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 70-jährige Frau hat seit drei Wochen Schmerzen und Steifigkeit in Schulter- und Beckengürtel, BSG 80 mm. Wie ist die Behandlung der Polymyalgia rheumatica?",
    "options": {
      "A": "Methotrexat als Monotherapie ohne Glukokortikoid",
      "B": "Ein NSAR in Höchstdosis über sechs Monate",
      "C": "Prednisolon in niedriger Dosis",
      "D": "Cyclophosphamid als Pulstherapie"
    },
    "answer": "C",
    "explanation": "Die Polymyalgia rheumatica spricht typischerweise innerhalb weniger Tage auf Prednisolon an. Ein fehlendes Ansprechen stellt die Diagnose in Frage. Dosis wird langsam reduziert, und auf eine begleitende Riesenzellarteriitis ist zu achten.",
    "id": 308
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 25-jährige Frau hat Blutdruckunterschiede zwischen den Armen, abgeschwächte Pulse und Claudicatio der Arme. Welche Vaskulitis liegt nahe?",
    "options": {
      "A": "Riesenzellarteriitis, die typischerweise vor dem 50. Lebensjahr beginnt",
      "B": "Kawasaki-Syndrom, das überwiegend im Erwachsenenalter auftritt",
      "C": "Takayasu-Arteriitis",
      "D": "Morbus Behçet, der sich als Großgefäßvaskulitis der Beine zeigt"
    },
    "answer": "C",
    "explanation": "Die Takayasu-Arteriitis ist eine Großgefäßvaskulitis, die meist junge Frauen betrifft und Aortenbogen und Äste einengt. Die Riesenzellarteriitis beginnt dagegen nach dem 50. Lebensjahr.",
    "id": 309
  },
  {
    "domain": "rheumatologie",
    "question": "Ein 45-jähriger Mann hat blutigen Schnupfen, Hämoptysen und eine rasch progrediente Glomerulonephritis. Welcher Befund stützt die Diagnose?",
    "options": {
      "A": "p-ANCA mit Antikörpern gegen Myeloperoxidase als typischer Marker",
      "B": "Antikörper gegen die glomeruläre Basalmembran als Leitbefund",
      "C": "c-ANCA mit Antikörpern gegen Proteinase 3",
      "D": "Anti-dsDNA in hohem Titer"
    },
    "answer": "C",
    "explanation": "Die Granulomatose mit Polyangiitis ist meist c-ANCA/PR3-positiv. Bei der mikroskopischen Polyangiitis überwiegen p-ANCA/MPO. Anti-GBM-Antikörper kennzeichnen das Goodpasture-Syndrom.",
    "id": 310
  },
  {
    "domain": "rheumatologie",
    "question": "Wie wird eine schwere ANCA-assoziierte Vaskulitis mit Nierenbeteiligung initial behandelt?",
    "options": {
      "A": "Hochdosierte Glukokortikoide plus Rituximab oder Cyclophosphamid",
      "B": "Azathioprin als Monotherapie über sechs Wochen, danach Kontrolle der Entzündungswerte",
      "C": "Niedrig dosiertes Prednisolon mit einem NSAR",
      "D": "Colchicin und Allopurinol als Kombination"
    },
    "answer": "A",
    "explanation": "Die Induktion schwerer Verläufe erfolgt mit Glukokortikoiden und Rituximab oder Cyclophosphamid. Azathioprin dient später der Erhaltung. NSAR sind bei Nierenbeteiligung ungeeignet.",
    "id": 311
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient mit spät beginnendem Asthma hat 25 Prozent Eosinophile im Differentialblutbild und eine Mononeuritis multiplex. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Granulomatose mit Polyangiitis mit Nierenbeteiligung",
      "B": "Panarteriitis nodosa mit Hepatitis-B-Bezug",
      "C": "Allergische bronchopulmonale Aspergillose",
      "D": "Eosinophile Granulomatose mit Polyangiitis"
    },
    "answer": "D",
    "explanation": "Asthma, ausgeprägte Eosinophilie und Neuropathie sind typisch für die EGPA. Die ANCA sind bei etwa 40 Prozent positiv, meist p-ANCA/MPO. Die Granulomatose mit Polyangiitis zeigt eher Nasen- und Nierenbefall.",
    "id": 312
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Patient hat Hodenschmerzen, Neuropathie, Hypertonie und im Angiogramm Mikroaneurysmen der Nierenarterien. ANCA sind negativ. Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Panarteriitis nodosa, mit möglichem Zusammenhang zu einer Hepatitis B",
      "B": "Granulomatose mit Polyangiitis mit c-ANCA und Befall der oberen Atemwege",
      "C": "Takayasu-Arteriitis mit Aortenbogenbefall",
      "D": "Eosinophile Granulomatose mit Asthma"
    },
    "answer": "A",
    "explanation": "Die Panarteriitis nodosa befällt mittelgroße Arterien, ist ANCA-negativ und zeigt im Angiogramm Aneurysmen. Eine Hepatitis-B-Infektion kann Auslöser sein und wird ausgeschlossen.",
    "id": 313
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Erwachsener hat palpable Purpura an den Unterschenkeln, Bauchschmerzen und Hämaturie. Welcher Laborbefund hilft, die Purpura von einer Immunthrombozytopenie zu unterscheiden?",
    "options": {
      "A": "Eine stark erniedrigte Thrombozytenzahl unter 20.000 pro µl",
      "B": "Ein verlängerter Quick-Wert",
      "C": "Eine normale Thrombozytenzahl",
      "D": "Eine Anämie mit Fragmentozyten"
    },
    "answer": "C",
    "explanation": "Bei der IgA-Vaskulitis ist die Purpura palpabel und die Thrombozytenzahl normal, weil die Blutung durch Gefäßentzündung entsteht. Bei der Immunthrombozytopenie fehlen Thrombozyten.",
    "id": 314
  },
  {
    "domain": "rheumatologie",
    "question": "Welcher Test hilft bei Verdacht auf Morbus Behçet, und wie fällt er positiv aus?",
    "options": {
      "A": "Schirmer-Test mit Befeuchtung unter 5 mm in 5 Minuten als Hinweis auf Sicca-Syndrom",
      "B": "Prick-Test mit einer Quaddel nach 15 Minuten",
      "C": "Pathergie-Test mit Pustelbildung 24 bis 48 Stunden nach einem Nadelstich",
      "D": "Tuberkulintest mit einer Induration nach 72 Stunden"
    },
    "answer": "C",
    "explanation": "Beim Morbus Behçet reagiert die Haut auf einen Nadelstich mit einer Pustel. Die Erkrankung zeigt orale Aphthen, genitale Ulzera und Uveitis. Die anderen Tests gehören zu Sjögren, Allergie und Tuberkulose.",
    "id": 315
  },
  {
    "domain": "rheumatologie",
    "question": "Ein junger Mann hat ein Erythema nodosum, bihiläre Lymphadenopathie und Sprunggelenksarthritis. Was trifft zu?",
    "options": {
      "A": "Lungentuberkulose, die mit einer Vierfachtherapie behandelt werden muss",
      "B": "Löfgren-Syndrom der Sarkoidose",
      "C": "Hodgkin-Lymphom, das eine Chemotherapie erfordert",
      "D": "Systemischer Lupus erythematodes mit Nierenbeteiligung"
    },
    "answer": "B",
    "explanation": "Das Löfgren-Syndrom ist eine akute Form der Sarkoidose mit der Trias aus Erythema nodosum, hilärer Lymphadenopathie und Arthritis. Behandelt wird symptomatisch mit NSAR, die Spontanheilung ist häufig.",
    "id": 316
  },
  {
    "domain": "rheumatologie",
    "question": "Ein Kind mit familiärem Mittelmeerfieber hat wiederkehrende Fieberschübe mit Bauchschmerzen. Welche Dauertherapie beugt Schüben und Amyloidose vor?",
    "options": {
      "A": "Colchicin als Dauertherapie",
      "B": "Allopurinol als Dauertherapie",
      "C": "Methotrexat in wöchentlicher Dosis",
      "D": "Prednisolon in täglicher Hochdosis"
    },
    "answer": "A",
    "explanation": "Beim familiären Mittelmeerfieber verhindert Colchicin Schübe und vor allem die AA-Amyloidose als gefürchtete Komplikation. Allopurinol senkt Harnsäure und hat keinen Einfluss.",
    "id": 317
  },
  {
    "domain": "rheumatologie",
    "question": "Unter Sulfasalazin ist eine Kontrolle des Blutbilds nötig. Welche Vorerkrankung ist eine Gegenanzeige?",
    "options": {
      "A": "Eine bekannte Penicillinallergie",
      "B": "Eine bekannte Sulfonamidallergie oder ein Glukose-6-Phosphat-Dehydrogenase-Mangel",
      "C": "Ein Bluthochdruck mit ACE-Hemmer-Therapie und Hyperkaliämie in der Vorgeschichte",
      "D": "Eine Hypothyreose mit Levothyroxin"
    },
    "answer": "B",
    "explanation": "Sulfasalazin enthält eine Sulfonamidkomponente und kann bei G6PD-Mangel Hämolyse auslösen. Das Blutbild wird regelmäßig kontrolliert, weil Leukopenie und Agranulozytose auftreten können.",
    "id": 318
  },
  {
    "domain": "rheumatologie",
    "question": "Eine 45-jährige Frau hat seit Jahren diffuse Schmerzen, Schlafstörungen und Müdigkeit. Entzündungswerte und Untersuchungsbefund sind unauffällig. Welche Behandlung steht an erster Stelle?",
    "options": {
      "A": "Aufklärung und regelmäßiges aerobes Training",
      "B": "Langzeittherapie mit Opioiden in steigender Dosis",
      "C": "Prednisolon 20 mg täglich über drei Monate",
      "D": "Ein Biologikum wie Adalimumab"
    },
    "answer": "A",
    "explanation": "Bei Fibromyalgie sind Aufklärung, Bewegung und multimodale Programme die Basis. Opioide und Glukokortikoide werden nicht empfohlen. Antidepressiva können im Einzelfall helfen.",
    "id": 319
  },
  {
    "domain": "rheumatologie",
    "question": "Welche Aussage zum Rheumafaktor ist richtig?",
    "options": {
      "A": "Er kommt auch bei Infektionen, Sjögren-Syndrom und bei einem Teil der Gesunden vor und ist weniger spezifisch als Anti-CCP",
      "B": "Er ist bei rheumatoider Arthritis regelhaft positiv und schließt bei Negativität die Erkrankung aus",
      "C": "Er ist spezifisch für die Spondyloarthritis",
      "D": "Er ist ein Marker der Lupusnephritis und steigt mit der Aktivität"
    },
    "answer": "A",
    "explanation": "Der Rheumafaktor ist ein Autoantikörper gegen das Fc-Stück von IgG. Er ist bei etwa zwei Dritteln der Patienten positiv, aber unspezifisch. Eine seronegative Form schließt die Erkrankung nicht aus.",
    "id": 320
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein 30-jähriger Mann wird nach einem Wespenstich bewusstlos mit Blutdruck 70/40 mmHg, Stridor und generalisierter Urtikaria gefunden. Welche Sofortmaßnahme hat die höchste Priorität?",
    "options": {
      "A": "Prednisolon intravenös als Bolus, weil es die Reaktion am schnellsten stoppt",
      "B": "Cetirizin oral, weil es die Urtikaria rasch beseitigt",
      "C": "Adrenalin intramuskulär in den lateralen Oberschenkel",
      "D": "Salbutamol-Inhalation als erste Maßnahme, weil der Stridor im Vordergrund steht"
    },
    "answer": "C",
    "explanation": "Bei Anaphylaxie mit Kreislaufbeteiligung ist Adrenalin i.m. das Mittel der ersten Wahl. Glukokortikoide und Antihistaminika wirken zu langsam und sind nur ergänzend.",
    "id": 321
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Adrenalin-Dosis wird bei einem Erwachsenen mit Anaphylaxie initial intramuskulär gegeben?",
    "options": {
      "A": "0,3 bis 0,5 mg Adrenalin (Lösung 1 mg/ml unverdünnt) intramuskulär",
      "B": "3 bis 5 mg Adrenalin (Lösung 1 mg/ml unverdünnt) intramuskulär",
      "C": "0,03 bis 0,05 mg Adrenalin (Lösung 1 mg/ml unverdünnt) intramuskulär",
      "D": "0,3 bis 0,5 mg Adrenalin, mit 20 ml Kochsalz verdünnt, intravenös als Bolus"
    },
    "answer": "A",
    "explanation": "Die i.m.-Dosis beträgt bei Erwachsenen 0,3 bis 0,5 mg. Eine Zehnerpotenz mehr oder weniger ist die typische Fehlerquelle, ein intravenöser Bolus ist dem Kreislaufstillstand und speziellen Settings vorbehalten.",
    "id": 322
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein 20 kg schweres Kind erleidet nach einer Erdnuss eine Anaphylaxie mit Atemnot. Wie wird Adrenalin nach Gewicht angesetzt?",
    "options": {
      "A": "0,1 mg pro kg Körpergewicht intramuskulär, bei 20 kg also 2 mg",
      "B": "0,01 mg pro kg Körpergewicht intramuskulär, bei 20 kg also 0,2 mg",
      "C": "0,001 mg pro kg Körpergewicht intramuskulär, bei 20 kg also 0,02 mg",
      "D": "0,05 mg pro kg Körpergewicht intramuskulär, bei 20 kg also 1 mg"
    },
    "answer": "B",
    "explanation": "Die kindliche Dosis beträgt 0,01 mg/kg i.m. Bei 20 kg ergibt das 0,2 mg, also 0,2 ml der Lösung 1 mg/ml.",
    "id": 323
  },
  {
    "domain": "immunologie_allergie",
    "question": "Wo wird Adrenalin bei der Anaphylaxie intramuskulär bevorzugt injiziert?",
    "options": {
      "A": "In den Musculus deltoideus der Gegenseite, nach Entkleiden des Patienten",
      "B": "Subkutan in die Bauchhaut, weil die Aufnahme hier am schnellsten ist",
      "C": "In die Gesäßmuskulatur, weil sie die größte Muskelmasse hat",
      "D": "In die Außenseite des Oberschenkels, auch durch die Kleidung"
    },
    "answer": "D",
    "explanation": "Der laterale Oberschenkel (M. vastus lateralis) führt zu schnellen Spitzenspiegeln. Der Autoinjektor kann durch die Kleidung ausgelöst werden.",
    "id": 324
  },
  {
    "domain": "immunologie_allergie",
    "question": "Wie lässt sich der Schweregrad der Anaphylaxie nach Ring und Messmer einordnen, wenn ein Bronchospasmus mit Schock vorliegt?",
    "options": {
      "A": "Als Grad III, schwere Reaktion mit Bronchospasmus oder Schock",
      "B": "Als Grad I, leichte Reaktion mit Hautsymptomen",
      "C": "Als Grad II, Reaktion mit leichter Atem- oder Kreislaufbeteiligung",
      "D": "Als Grad IV, Herz-Kreislauf-Stillstand"
    },
    "answer": "A",
    "explanation": "Grad III umfasst Bronchospasmus, Schock und Bewusstseinsverlust. Grad IV ist der Herz-Kreislauf-Stillstand.",
    "id": 325
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Lagerung ist bei einem Patienten mit anaphylaktischem Schock und niedrigem Blutdruck angezeigt?",
    "options": {
      "A": "Aufrecht sitzend mit hängenden Beinen, auch bei Kreislaufversagen",
      "B": "Bauchlage mit erhöhtem Oberkörper bei Kreislaufversagen",
      "C": "Flach mit hochgelagerten Beinen, bei Atemnot sitzend",
      "D": "Stabile Seitenlage mit tiefgelagertem Kopf bei erhaltenem Bewusstsein"
    },
    "answer": "C",
    "explanation": "Bei Kreislaufversagen werden die Beine hoch gelagert. Bei Atemnot erleichtert das Sitzen die Atmung. Plötzliches Aufrichten kann bei Schock gefährlich sein.",
    "id": 326
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Maßnahme gehört bei Anaphylaxie zur Zusatztherapie nach der Adrenalingabe?",
    "options": {
      "A": "Sauerstoffentzug, Flüssigkeitsrestriktion und inhalatives Anticholinergikum bei Urtikaria",
      "B": "Sauerstoff, intravenöse kristalloide Volumengabe und bei Bronchospasmus inhalatives Beta-2-Mimetikum",
      "C": "Betablocker intravenös, Flüssigkeitsrestriktion und Antibiotikagabe prophylaktisch",
      "D": "Digoxin intravenös, Sauerstoffentzug und Gabe von Heparin als Standardtherapie"
    },
    "answer": "B",
    "explanation": "Die Basistherapie umfasst Sauerstoff, Volumen und bei Bronchospasmus Beta-2-Mimetika. Glukokortikoid und Antihistaminikum sind ergänzend.",
    "id": 327
  },
  {
    "domain": "immunologie_allergie",
    "question": "Nach erfolgreicher Behandlung einer Anaphylaxie ist der Patient beschwerdefrei. Welche Überwachung ist sinnvoll?",
    "options": {
      "A": "Eine Entlassung nach fünf Minuten, wenn das Adrenalin gewirkt hat",
      "B": "Eine Entlassung ohne Beobachtung, wenn der Patient einen Autoinjektor besitzt",
      "C": "Eine Beobachtung bei Kindern über mehrere Stunden, bei Erwachsenen entfällt sie nach Besserung",
      "D": "Eine Beobachtung über mehrere Stunden, weil eine biphasische Reaktion auftreten kann"
    },
    "answer": "D",
    "explanation": "Nach der Erstreaktion kann eine zweite Phase auftreten. Daher wird mehrere Stunden überwacht, bei schweren Verläufen länger.",
    "id": 328
  },
  {
    "domain": "immunologie_allergie",
    "question": "Wann sollte zur nachträglichen Sicherung einer Anaphylaxie idealerweise die Serumtryptase bestimmt werden?",
    "options": {
      "A": "Unmittelbar vor Symptombeginn und danach täglich über eine Woche, bis der Wert normal ist",
      "B": "Etwa ein bis drei Stunden nach Symptombeginn, zusätzlich eine Basalwert-Kontrolle später",
      "C": "Erst nach vier Wochen, weil der Wert dann am höchsten ist",
      "D": "Nach der Gabe von Adrenalin, da der Wert dadurch erst steigt"
    },
    "answer": "B",
    "explanation": "Die Tryptase steigt in den ersten Stunden an und hat ihren Gipfel nach etwa ein bis zwei Stunden. Ein Basalwert im beschwerdefreien Intervall hilft bei der Beurteilung.",
    "id": 329
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient mit Betablocker-Dauertherapie erleidet eine Anaphylaxie und spricht auf Adrenalin kaum an. Was ist hier zusätzlich in Betracht zu ziehen?",
    "options": {
      "A": "Atenolol intravenös, weil es die Herzfrequenz stabilisiert",
      "B": "Digoxin oral, weil es die Kontraktilität erhöht",
      "C": "Glucagon intravenös, weil es die Betablockade umgehen kann",
      "D": "Furosemid intravenös, weil es das Lungenödem lindert"
    },
    "answer": "C",
    "explanation": "Betablocker können die Wirkung von Adrenalin abschwächen. Glucagon wirkt über einen anderen Rezeptorweg und kann helfen.",
    "id": 330
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient entwickelt wenige Minuten nach der Gabe eines Penicillins Quaddeln, Atemnot und Blutdruckabfall. Welchem Reaktionstyp entspricht das?",
    "options": {
      "A": "Dem Soforttyp (Typ I), vermittelt durch IgE und Mastzellen",
      "B": "Dem zytotoxischen Typ (Typ II), vermittelt durch IgG-Antikörper gegen Zelloberflächen",
      "C": "Dem Immunkomplex-Typ (Typ III), vermittelt durch Antigen-Antikörper-Komplexe",
      "D": "Dem verzögerten Typ (Typ IV), vermittelt durch sensibilisierte T-Zellen"
    },
    "answer": "A",
    "explanation": "Reaktionen innerhalb von Minuten sind Typ I mit IgE. Typ IV tritt erst nach Stunden bis Tagen auf.",
    "id": 331
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Erkrankung ist ein klassisches Beispiel für eine Typ-II-Reaktion (zytotoxisch)?",
    "options": {
      "A": "Die Kontaktdermatitis auf Nickel",
      "B": "Das allergische Asthma bronchiale",
      "C": "Die Serumkrankheit nach Fremdserum",
      "D": "Die autoimmune hämolytische Anämie"
    },
    "answer": "D",
    "explanation": "Bei Typ II binden Antikörper an Zelloberflächen und führen zur Zerstörung, so bei der autoimmunen hämolytischen Anämie. Kontaktdermatitis ist Typ IV, Asthma Typ I, Serumkrankheit Typ III.",
    "id": 332
  },
  {
    "domain": "immunologie_allergie",
    "question": "Eine Patientin mit SLE entwickelt eine Glomerulonephritis durch Ablagerung zirkulierender Komplexe. Welcher Reaktionstyp liegt zugrunde?",
    "options": {
      "A": "Der Immunkomplex-Typ (Typ III)",
      "B": "Der Soforttyp (Typ I), vermittelt durch IgE auf Mastzellen",
      "C": "Der zytotoxische Typ (Typ II), vermittelt durch Antikörper gegen Zellen",
      "D": "Der verzögerte Typ (Typ IV), vermittelt durch T-Zellen im Gewebe"
    },
    "answer": "A",
    "explanation": "Beim SLE lagern sich Immunkomplexe in den Glomeruli ab und aktivieren Komplement. Das entspricht einer Typ-III-Reaktion.",
    "id": 333
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Krankenpfleger bekommt 48 Stunden nach Kontakt mit einem Nickelarmband ein Ekzem. Welcher Typ der Überempfindlichkeit liegt vor?",
    "options": {
      "A": "Der Soforttyp (Typ I), vermittelt durch IgE",
      "B": "Der zytotoxische Typ (Typ II), vermittelt durch IgG",
      "C": "Der Immunkomplex-Typ (Typ III), vermittelt durch Komplexe aus Antigen und Antikörper",
      "D": "Der verzögerte Typ (Typ IV), vermittelt durch T-Lymphozyten"
    },
    "answer": "D",
    "explanation": "Kontaktekzeme entwickeln sich Stunden bis Tage nach Kontakt und sind T-zellvermittelt, also Typ IV. Der Epikutantest weist sie nach.",
    "id": 334
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient mit hereditärem Angioödem (C1-Esterase-Inhibitor-Mangel) hat eine Schwellung der Zunge und Atemnot. Welche Therapie ist spezifisch wirksam?",
    "options": {
      "A": "Cetirizin hochdosiert als Dauertherapie",
      "B": "C1-Esterase-Inhibitor-Konzentrat oder ein Bradykinin-Rezeptorantagonist wie Icatibant",
      "C": "Prednisolon intravenös als Basistherapie",
      "D": "Adrenalin als Dauertherapie ohne weitere Maßnahmen, weil Bradykinin dadurch gehemmt wird"
    },
    "answer": "B",
    "explanation": "Beim hereditären Angioödem vermittelt Bradykinin die Schwellung. Antihistaminika und Steroide wirken nicht ausreichend, spezifisch sind C1-INH und Icatibant. Bei drohender Atemwegsverlegung ist die Atemwegssicherung vorrangig.",
    "id": 335
  },
  {
    "domain": "immunologie_allergie",
    "question": "Eine 55-jährige Patientin unter Ramipril entwickelt wiederholt Schwellungen der Lippen ohne Urtikaria. Welche Maßnahme ist am ehesten richtig?",
    "options": {
      "A": "Die Dosis des ACE-Hemmers verdoppeln, um die Reaktion zu unterdrücken",
      "B": "Einen zweiten ACE-Hemmer zusätzlich verordnen, um Gegenregulation zu erreichen",
      "C": "Den ACE-Hemmer absetzen, weil ein ACE-Hemmer-induziertes Angioödem möglich ist",
      "D": "Den ACE-Hemmer beibehalten und Cetirizin zusätzlich geben"
    },
    "answer": "C",
    "explanation": "ACE-Hemmer hemmen den Bradykininabbau und können Angioödeme auslösen. Das Absetzen ist die Maßnahme der Wahl.",
    "id": 336
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein 8-Monate altes Kind hat wiederholt schwere bakterielle Infekte. Im Labor fehlen B-Zellen und alle Immunglobuline. Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Ein selektiver IgA-Mangel mit erhaltenen B-Zellen und normalem IgG",
      "B": "Ein hereditäres Angioödem mit Mangel an C1-Esterase-Inhibitor",
      "C": "Eine Mastozytose mit Anaphylaxie und erhöhter Basaltryptase",
      "D": "Eine X-chromosomale Agammaglobulinämie (Morbus Bruton)"
    },
    "answer": "D",
    "explanation": "Bei Morbus Bruton fehlen reife B-Zellen und Immunglobuline, Infekte treten nach Abfall der mütterlichen Antikörper auf. Das IgA-Mangelsyndrom ist meist leichter.",
    "id": 337
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welcher Immundefekt ist der häufigste angeborene und bleibt oft symptomlos?",
    "options": {
      "A": "Die X-chromosomale Agammaglobulinämie",
      "B": "Der schwere kombinierte Immundefekt (SCID)",
      "C": "Der selektive IgA-Mangel",
      "D": "Das DiGeorge-Syndrom"
    },
    "answer": "C",
    "explanation": "Der selektive IgA-Mangel ist der häufigste primäre Immundefekt und oft unauffällig. Ein Teil der Betroffenen hat Infekte oder Reaktionen auf Blutprodukte.",
    "id": 338
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient mit selektivem IgA-Mangel und Anti-IgA-Antikörpern soll eine Transfusion erhalten. Welches Risiko besteht?",
    "options": {
      "A": "Eine anaphylaktische Transfusionsreaktion gegen IgA-haltige Blutprodukte",
      "B": "Eine Hämolyse durch ABO-Unverträglichkeit, unabhängig von der IgA-Konzentration im Produkt",
      "C": "Eine Hyperkaliämie durch lange Lagerung des Produkts",
      "D": "Eine Hepatitis-Infektion durch das Produkt trotz Testung"
    },
    "answer": "A",
    "explanation": "Anti-IgA-Antikörper können bei Zufuhr von IgA anaphylaktische Reaktionen auslösen. Gewaschene oder IgA-arme Produkte sind Alternativen.",
    "id": 339
  },
  {
    "domain": "immunologie_allergie",
    "question": "Eine Frau mit Immundefekt und rezidivierenden Neisserien-Infektionen hat vermutlich welchen Mangel?",
    "options": {
      "A": "Einen Defekt des C1-Esterase-Inhibitors mit wiederkehrenden Schwellungen und Neisserien-Infekten",
      "B": "Einen Defekt der späten Komplementfaktoren (C5 bis C9)",
      "C": "Einen Mangel an IgE",
      "D": "Einen Defekt der Thrombozytenfunktion"
    },
    "answer": "B",
    "explanation": "Defekte der terminalen Komplementkomponenten führen zu rezidivierenden Neisserien-Infektionen, etwa Meningokokken.",
    "id": 340
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Impfung ist bei einem Patienten unter hochdosierter Immunsuppression und schwerem Immundefekt in der Regel kontraindiziert?",
    "options": {
      "A": "Die Influenza-Impfung mit inaktiviertem Impfstoff in der saisonalen Standarddosis",
      "B": "Die Pneumokokken-Impfung mit Konjugatimpfstoff",
      "C": "Die Tetanus-Auffrischung mit Totimpfstoff",
      "D": "Eine Lebendimpfung, etwa gegen Masern-Mumps-Röteln oder Gelbfieber"
    },
    "answer": "D",
    "explanation": "Lebendimpfstoffe können bei starker Immunsuppression Erkrankungen auslösen. Inaktivierte Impfstoffe sind sicher und werden empfohlen, auch wenn das Ansprechen vermindert sein kann.",
    "id": 341
  },
  {
    "domain": "immunologie_allergie",
    "question": "Vor Beginn einer Therapie mit einem TNF-Inhibitor bei rheumatoider Arthritis wird welche Untersuchung empfohlen?",
    "options": {
      "A": "Eine Bestimmung des Vitamin-D-Spiegels und der Harnsäure",
      "B": "Eine Echokardiographie und eine Koronarangiographie",
      "C": "Ein Screening auf latente Tuberkulose, etwa mit einem Interferon-Gamma-Test, und auf Hepatitis B",
      "D": "Eine Lungenfunktion und ein Sehtest ohne weitere Labordiagnostik, da Augenschäden im Vordergrund stehen"
    },
    "answer": "C",
    "explanation": "TNF-Hemmer können eine latente Tuberkulose oder Hepatitis B reaktivieren. Ein Screening ist deshalb vor Beginn Standard.",
    "id": 342
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient mit RA unter Rituximab soll gegen Influenza geimpft werden. Was ist zutreffend?",
    "options": {
      "A": "Die Impfung ist kontraindiziert, weil Totimpfstoffe unter Rituximab schaden",
      "B": "Die Impfung mit Totimpfstoff ist empfohlen, das Impfansprechen kann aber vermindert sein",
      "C": "Die Impfung ist wirkungslos und sollte deshalb unterbleiben",
      "D": "Die Impfung erfolgt mit Lebendimpfstoff, damit das Ansprechen verstärkt wird"
    },
    "answer": "B",
    "explanation": "Totimpfstoffe sind unter Immunsuppression sicher und sinnvoll, die Immunantwort ist unter B-Zell-Depletion jedoch abgeschwächt. Der Impfzeitpunkt wird nach Möglichkeit geplant.",
    "id": 343
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Mann mit Nierentransplantat erhält Tacrolimus. Er soll ein Makrolidantibiotikum (Clarithromycin) erhalten. Welches Risiko besteht?",
    "options": {
      "A": "Ein Anstieg des Tacrolimus-Spiegels durch Hemmung von CYP3A4 mit Nephrotoxizität",
      "B": "Ein Abfall des Tacrolimus-Spiegels durch Induktion von CYP3A4 mit Abstoßung",
      "C": "Ein Anstieg der Nierenfunktion durch eine Wirkungsverstärkung des Transplantats",
      "D": "Ein Abfall des Kalium-Spiegels durch die Hemmung der renalen Ausscheidung"
    },
    "answer": "A",
    "explanation": "Clarithromycin hemmt CYP3A4 und erhöht den Tacrolimus-Spiegel. Dosisanpassung und Spiegelkontrolle sind nötig.",
    "id": 344
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Form der Transplantatabstoßung tritt innerhalb von Minuten bis Stunden durch präformierte Antikörper auf?",
    "options": {
      "A": "Die akute zelluläre Abstoßung nach Wochen",
      "B": "Die chronische Abstoßung nach Jahren",
      "C": "Die hyperakute Abstoßung",
      "D": "Die Graft-versus-Host-Reaktion nach Knochenmarktransplantation"
    },
    "answer": "C",
    "explanation": "Präformierte Antikörper, etwa gegen ABO oder HLA, verursachen eine hyperakute Abstoßung. Eine sorgfältige Kreuzprobe soll dies verhindern.",
    "id": 345
  },
  {
    "domain": "immunologie_allergie",
    "question": "Bei einer Patientin mit Verdacht auf Mastozytose liegt ein erhöhter Tryptase-Basiswert vor. Welcher Wert gilt als deutlicher Hinweis?",
    "options": {
      "A": "Eine Basaltryptase unter 1 ng/ml",
      "B": "Eine Basaltryptase von genau 5 ng/ml",
      "C": "Eine Basaltryptase unter 3 ng/ml",
      "D": "Eine Basaltryptase über 20 ng/ml"
    },
    "answer": "D",
    "explanation": "Eine Basaltryptase über 20 ng/ml spricht für eine systemische Mastozytose. Normwerte liegen deutlich darunter.",
    "id": 346
  },
  {
    "domain": "immunologie_allergie",
    "question": "Nach einem Insektengiftstich mit systemischer Reaktion wünscht ein Patient eine dauerhafte Vorbeugung. Welche Therapie kann das Risiko erneuter Reaktionen senken?",
    "options": {
      "A": "Eine tägliche Gabe von Prednisolon als Dauertherapie",
      "B": "Eine Allergen-Immuntherapie mit dem Gift des betreffenden Insekts",
      "C": "Eine Impfung gegen Tetanus im Abstand von drei Monaten",
      "D": "Eine Dauergabe von Betablockern zur Unterdrückung der Reaktion beim nächsten Stich"
    },
    "answer": "B",
    "explanation": "Die Hyposensibilisierung (Allergen-Immuntherapie) mit Insektengift ist eine wirksame Prävention. Dauerhafte Steroide sind ungeeignet.",
    "id": 347
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Ausstattung gehört bei einem Patienten mit Risiko für Anaphylaxie zur Notfallbereitschaft für den Alltag?",
    "options": {
      "A": "Ein Adrenalin-Autoinjektor, ein Antihistaminikum, ein Glukokortikoid und ein schriftlicher Notfallplan",
      "B": "Ein Blutdruckmessgerät, eine Taschenlampe und ein Thermometer für die tägliche Kontrolle der Vitalwerte",
      "C": "Ein Insulin-Pen, ein Glukometer und Traubenzucker",
      "D": "Ein Nitrospray, Acetylsalicylsäure und ein Sauerstoffgerät"
    },
    "answer": "A",
    "explanation": "Betroffene brauchen einen Autoinjektor, Antihistaminikum und Glukokortikoid sowie Schulung und einen Notfallplan.",
    "id": 348
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Kind hat nach dem Verzehr von Hühnerei Urtikaria und Erbrechen. Welcher Test weist eine IgE-vermittelte Sensibilisierung am ehesten nach?",
    "options": {
      "A": "Ein Epikutantest mit Ablesung nach 72 Stunden auf dem Rücken des Kindes",
      "B": "Ein Pricktest oder die Bestimmung des spezifischen IgE",
      "C": "Ein Tuberkulintest mit Ablesung nach 48 Stunden",
      "D": "Ein Coombs-Test aus Vollblut"
    },
    "answer": "B",
    "explanation": "Sensibilisierungen vom Soforttyp werden mit Pricktest oder spezifischem IgE nachgewiesen. Der Epikutantest ist für Typ-IV-Reaktionen gedacht.",
    "id": 349
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Reaktion gilt als typische Kreuzallergie bei einer bekannten Latexallergie?",
    "options": {
      "A": "Reaktionen auf Penicillin und Cephalosporine",
      "B": "Reaktionen auf Nickel und Kobalt in Schmuck",
      "C": "Reaktionen auf Hausstaubmilben, Schimmelpilze und Tierhaare der Haustiere",
      "D": "Reaktionen auf manche Früchte wie Banane oder Kiwi"
    },
    "answer": "D",
    "explanation": "Latex zeigt Kreuzreaktionen mit bestimmten Früchten, das sogenannte Latex-Frucht-Syndrom.",
    "id": 350
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Aussage zur Serumkrankheit ist richtig?",
    "options": {
      "A": "Sie ist eine Typ-I-Reaktion, die Sekunden nach Kontakt mit dem Allergen auftritt",
      "B": "Sie ist eine Typ-IV-Reaktion, die an der Haut abläuft",
      "C": "Sie ist eine Typ-III-Reaktion mit Immunkomplexen, die Tage nach Gabe von Fremdeiweiß auftritt",
      "D": "Sie ist eine Typ-II-Reaktion, die als hämolytische Anämie verläuft"
    },
    "answer": "C",
    "explanation": "Die Serumkrankheit ist eine Immunkomplexreaktion mit Fieber, Exanthem und Arthralgien einige Tage nach Gabe von Fremdeiweiß oder bestimmten Medikamenten.",
    "id": 351
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein Patient mit schwerer Anaphylaxie nach Nahrungsmittelkontakt kollabiert, Puls und Atmung fehlen. Was ist zu tun?",
    "options": {
      "A": "Reanimation nach aktueller Leitlinie mit Adrenalin und intravenösem Volumen",
      "B": "Beobachtung und Wiederholung der Messung des Blutdrucks nach zehn Minuten bei Bereitschaft",
      "C": "Gabe von Antihistaminikum oral und Abwarten der Wirkung",
      "D": "Lagerung auf der Seite und Verlegung ohne weitere Maßnahmen"
    },
    "answer": "A",
    "explanation": "Beim Herz-Kreislauf-Stillstand durch Anaphylaxie gelten die Reanimationsleitlinien mit Adrenalin und Volumengabe.",
    "id": 352
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Aussage zu Glukokortikoiden bei Anaphylaxie ist richtig?",
    "options": {
      "A": "Sie sind das Mittel der ersten Wahl mit sofortigem Wirkungseintritt bei Kreislaufschock",
      "B": "Sie wirken in wenigen Sekunden auf Blutdruck und Bronchospasmus",
      "C": "Sie sind eine Zusatztherapie mit verzögertem Wirkungseintritt und ersetzen Adrenalin nicht",
      "D": "Sie sind kontraindiziert, weil sie die Reaktion verlängern"
    },
    "answer": "C",
    "explanation": "Glukokortikoide wirken erst nach Stunden und sollen späte Verläufe mildern, die Akuttherapie ist Adrenalin.",
    "id": 353
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welches Vorgehen ist bei Verdacht auf eine Penicillinallergie in der Vorgeschichte sinnvoll, wenn eine Penicillin-Therapie wichtig wäre?",
    "options": {
      "A": "Ein Verzicht auf weitere Abklärung, da die Diagnose feststeht",
      "B": "Eine allergologische Abklärung, da viele angegebene Allergien sich nicht bestätigen",
      "C": "Eine Gabe des Penicillins in doppelter Dosis zur Entwicklung einer Toleranz bei Bedarf",
      "D": "Eine Gabe von Betablockern vorab zur Dämpfung der Reaktion"
    },
    "answer": "B",
    "explanation": "Viele Patienten mit angegebener Penicillinallergie sind nicht allergisch. Eine Abklärung kann bessere Antibiotikaoptionen eröffnen.",
    "id": 354
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Aussage über die Wirkung von Antihistaminika bei akuter Anaphylaxie stimmt?",
    "options": {
      "A": "Sie beenden zuverlässig Schock und Bronchospasmus und können das Adrenalin ersetzen",
      "B": "Sie erhöhen den Blutdruck innerhalb von Sekunden bei Kreislaufversagen",
      "C": "Sie hemmen die Freisetzung von Histamin aus Mastzellen",
      "D": "Sie lindern Juckreiz und Urtikaria, behandeln aber nicht Schock oder Bronchospasmus"
    },
    "answer": "D",
    "explanation": "H1-Antihistaminika lindern Hautsymptome. Lebensbedrohliche Symptome erfordern Adrenalin.",
    "id": 355
  },
  {
    "domain": "immunologie_allergie",
    "question": "Eine Patientin mit systemischem Lupus erythematodes soll gegen Pneumokokken geimpft werden, sie nimmt Prednisolon 15 mg täglich und Azathioprin. Was gilt?",
    "options": {
      "A": "Die Impfung ist mit einem Totimpfstoff empfohlen, das Ansprechen kann abgeschwächt sein",
      "B": "Die Impfung ist wegen der Immunsuppression verboten",
      "C": "Die Impfung wird erst nach Absetzen aller Medikamente für ein Jahr erlaubt",
      "D": "Die Impfung erfolgt mit Lebendimpfstoff"
    },
    "answer": "A",
    "explanation": "Pneumokokkenimpfstoffe sind inaktiviert und werden bei Immunsuppression empfohlen. Die Immunantwort kann geringer ausfallen.",
    "id": 356
  },
  {
    "domain": "immunologie_allergie",
    "question": "Ein 40-jähriger Mann hat seit Jahren wiederkehrende Sinusitiden und Pneumonien, im Labor ist IgG deutlich erniedrigt bei normalen B-Zellzahlen. Welche Diagnose kommt in Betracht?",
    "options": {
      "A": "Eine Morbus-Bruton-Erkrankung im Säuglingsalter",
      "B": "Ein variables Immundefektsyndrom (CVID)",
      "C": "Ein hereditäres Angioödem",
      "D": "Ein Mastozytose-Syndrom"
    },
    "answer": "B",
    "explanation": "CVID tritt oft im Erwachsenenalter auf und zeigt erniedrigtes IgG mit rezidivierenden Atemwegsinfekten. Die Therapie ist Immunglobulinsubstitution.",
    "id": 357
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Therapie ist bei CVID mit rezidivierenden Infekten ein wesentlicher Bestandteil?",
    "options": {
      "A": "Die Dauergabe von Colchicin",
      "B": "Die Gabe von Betablockern zur Infektprophylaxe",
      "C": "Die Gabe von Allopurinol zur Senkung der Harnsäure",
      "D": "Die Substitution von Immunglobulin"
    },
    "answer": "D",
    "explanation": "Immunglobulinsubstitution schützt vor Infekten bei Antikörpermangel. Colchicin und Allopurinol sind bei Gicht üblich.",
    "id": 358
  },
  {
    "domain": "immunologie_allergie",
    "question": "Welche Aussage zur Graft-versus-Host-Krankheit ist korrekt?",
    "options": {
      "A": "Sie entsteht, wenn Empfänger-T-Zellen das Transplantat nach Wochen angreifen",
      "B": "Sie entsteht durch präformierte Antikörper gegen Spender-Antigene",
      "C": "Sie entsteht, wenn Spender-T-Zellen Gewebe des Empfängers angreifen",
      "D": "Sie entsteht bei Organspenden von lebenden Verwandten"
    },
    "answer": "C",
    "explanation": "Bei der GvHD sind Spenderlymphozyten das angreifende Element, vor allem nach Stammzelltransplantation. Der umgekehrte Weg beschreibt die Abstoßung.",
    "id": 359
  },
  {
    "domain": "immunologie_allergie",
    "question": "Eine Patientin hat nach einem Insektenstich nur großflächige Lokalreaktion mit Schwellung über 10 cm ohne Allgemeinsymptome. Was gilt?",
    "options": {
      "A": "Es handelt sich um eine Lokalreaktion, die eine Adrenalingabe in der Regel nicht erfordert",
      "B": "Es handelt sich um Anaphylaxie Grad IV, die eine sofortige Reanimation erfordert",
      "C": "Es handelt sich um Anaphylaxie Grad III, die eine Intubation erfordert",
      "D": "Es handelt sich um eine Serumkrankheit, die eine Plasmapherese erfordert"
    },
    "answer": "A",
    "explanation": "Eine große Lokalreaktion ohne Allgemeinsymptome ist keine Anaphylaxie. Lokale Maßnahmen und Antihistaminika genügen meist.",
    "id": 360
  },
  {
    "domain": "psychiatrie",
    "question": "Eine 45-jährige Lehrerin berichtet seit drei Wochen über gedrückte Stimmung, Interessenverlust, Antriebsmangel, Schlafstörung und Schuldgefühle. Welche Einordnung nach ICD-10 passt am besten?",
    "options": {
      "A": "Anpassungsstörung, weil die Beschwerden kürzer als vier Wochen bestehen und eine Belastung vorausging",
      "B": "Dysthymie, weil sie bereits ab zwei Wochen Beschwerden diagnostiziert wird",
      "C": "Depressive Episode, mindestens mittelgradig, da Haupt- und mehrere Zusatzsymptome länger als zwei Wochen bestehen",
      "D": "Bipolare Störung, weil Schlafstörung als Leitsymptom der Manie gilt"
    },
    "answer": "C",
    "explanation": "Nach ICD-10 sind gedrückte Stimmung, Interessenverlust und Antriebsmangel die Hauptsymptome. Drei Hauptsymptome und zwei Zusatzsymptome über mehr als zwei Wochen entsprechen mindestens einer mittelgradigen Episode. Dysthymie verlangt mindestens zwei Jahre Dauer.",
    "id": 361
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient beginnt Sertralin und sagt nach fünf Tagen, das Medikament wirke nicht. Wie beraten Sie ihn?",
    "options": {
      "A": "Nach einer Woche ohne Effekt wird üblicherweise gewechselt, weil sonst keine Wirkung zu erwarten ist",
      "B": "Die antidepressive Wirkung setzt meist nach zwei bis vier Wochen ein, deshalb Weiterführen und Verlaufskontrolle",
      "C": "Die Dosis wird verdoppelt, bis nach drei Tagen eine Wirkung eintritt",
      "D": "Das Medikament wird abgesetzt und durch ein Benzodiazepin über Monate ersetzt"
    },
    "answer": "B",
    "explanation": "Antidepressiva haben eine Wirklatenz von meist zwei bis vier Wochen. Zu früher Wechsel oder rasche Dosissteigerung sind nicht sinnvoll. Benzodiazepine behandeln die Depression nicht und bergen Abhängigkeitsrisiko.",
    "id": 362
  },
  {
    "domain": "psychiatrie",
    "question": "Sie zögern, eine 17-jährige Patientin mit Hoffnungslosigkeit nach Suizidgedanken zu fragen, weil Sie fürchten, diese dadurch zu fördern. Stimmt das?",
    "options": {
      "A": "Ja, Nachfragen kann Suizidgedanken erst auslösen, deshalb ist Zurückhaltung geboten",
      "B": "Nein, direktes Nachfragen erhöht das Suizidrisiko nicht und wirkt für Betroffene oft entlastend",
      "C": "Ja, bei Jugendlichen gilt das, bei Erwachsenen dagegen nicht",
      "D": "Nein, aber die Frage soll durch einen Psychiater gestellt werden, nicht durch Hausärzte"
    },
    "answer": "B",
    "explanation": "Studien zeigen, dass offenes Fragen nach Suizidgedanken das Risiko nicht steigert. Es schafft Vertrauen und ermöglicht Hilfe. Die Frage gehört in jede ärztliche Hand, nicht nur zur Psychiatrie.",
    "id": 363
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Faktor erhöht das Suizidrisiko am stärksten?",
    "options": {
      "A": "Weibliches Geschlecht bei bestehender Depression ohne weitere Risikofaktoren",
      "B": "Berufstätigkeit in Vollzeit mit stabilem sozialem Umfeld",
      "C": "Ein früherer Suizidversuch",
      "D": "Eine leichte depressive Episode in der Vorgeschichte ohne Behandlung"
    },
    "answer": "C",
    "explanation": "Frühere Suizidversuche sind der stärkste einzelne Risikofaktor. Frauen unternehmen zwar mehr Versuche, Männer sterben jedoch häufiger durch Suizid. Soziale Einbindung und Berufstätigkeit wirken eher schützend.",
    "id": 364
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient sagt, er habe keine Hoffnung mehr. Auf Nachfrage berichtet er, er habe einen Plan mit Tabletten, die zu Hause bereitliegen. Wie schätzen Sie die Lage ein?",
    "options": {
      "A": "Niedriges Risiko, solange der Patient noch nichts Konkretes getan hat und freundlich im Gespräch bleibt",
      "B": "Akute Suizidgefahr mit konkretem Plan, daher Begleitung und stationäre Aufnahme erwägen",
      "C": "Mäßiges Risiko, eine ambulante Wiedervorstellung in vier Wochen genügt",
      "D": "Kein Handlungsbedarf, weil ein Suizidvertrag den Patienten zuverlässig schützt"
    },
    "answer": "B",
    "explanation": "Konkreter Plan, Mittel und Hoffnungslosigkeit weisen auf akute Gefahr hin. Der Patient soll nicht allein bleiben, und eine stationäre Aufnahme ist zu erwägen. Ein sogenannter Suizidvertrag schützt nicht.",
    "id": 365
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 22-Jähriger hört seit sechs Wochen Stimmen, die über ihn sprechen, und glaubt, Gedanken würden ihm von außen eingegeben. Welche Diagnose liegt am nächsten?",
    "options": {
      "A": "Dissoziative Störung, weil die Stimmen eine Folge seelischer Belastung und Überforderung sind",
      "B": "Schizophrene Psychose, da Symptome nach Schneider über einen Monat bestehen",
      "C": "Schizoide Persönlichkeitsstörung, weil sozialer Rückzug im Vordergrund steht",
      "D": "Zwangsstörung, weil sich Gedanken aufdrängen und gegen den Willen bleiben"
    },
    "answer": "B",
    "explanation": "Dialogisierende Stimmen und Gedankeneingebung sind Symptome ersten Ranges nach Schneider. Nach ICD-10 genügt für die Diagnose Schizophrenie ein Bestehen von mindestens einem Monat.",
    "id": 366
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 30-Jähriger mit Schizophrenie spricht auf zwei Antipsychotika in ausreichender Dosis und Dauer nicht an. Welche Option ist leitliniengerecht?",
    "options": {
      "A": "Haloperidol in doppelter Maximaldosis, bis die Symptome nach mehreren Wochen abklingen",
      "B": "Lithium als Monotherapie, weil es antipsychotisch wirkt und gut verträglich ist",
      "C": "Clozapin, wegen belegter Wirksamkeit bei Therapieresistenz, mit Blutbildkontrollen",
      "D": "Ein Benzodiazepin über Monate zur Dämpfung der Positivsymptomatik"
    },
    "answer": "C",
    "explanation": "Bei Therapieresistenz nach zwei adäquaten Antipsychotikaversuchen ist Clozapin das Mittel der Wahl. Es erfordert Blutbildkontrollen wegen des Agranulozytoserisikos. Dosierungen über dem Maximum bringen keinen Vorteil.",
    "id": 367
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kontrolle ist in den ersten 18 Wochen einer Clozapintherapie vorgeschrieben?",
    "options": {
      "A": "Wöchentliche Bestimmung des Prolaktinspiegels wegen möglicher Galaktorrhö",
      "B": "Monatliches Elektroenzephalogramm wegen des Krampfrisikos",
      "C": "Wöchentliches Blutbild wegen des Risikos einer Neutropenie oder Agranulozytose",
      "D": "Vierteljährliche Bestimmung der Harnsäure wegen Gichtgefahr"
    },
    "answer": "C",
    "explanation": "Unter Clozapin treten Neutropenie und Agranulozytose auf, besonders früh. Das Blutbild wird in den ersten 18 Wochen wöchentlich, danach monatlich kontrolliert. Zusätzlich ist auf Myokarditis in den ersten Wochen zu achten.",
    "id": 368
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 24-Jähriger erhält Haloperidol intramuskulär. Nach zwei Stunden treten Zungen- und Schlundverkrampfungen sowie ein Blickkrampf auf. Was geben Sie?",
    "options": {
      "A": "Biperiden intravenös, ein Anticholinergikum, bei Frühdyskinesie",
      "B": "Eine weitere Haloperidolgabe zur Beruhigung",
      "C": "Dantrolen intravenös, weil es sich um eine maligne Hyperthermie handelt",
      "D": "Propranolol intravenös, das Mittel der Wahl bei Akathisie"
    },
    "answer": "A",
    "explanation": "Eine Frühdyskinesie tritt Stunden bis Tage nach Beginn eines hochpotenten Antipsychotikums auf und spricht rasch auf Biperiden an. Propranolol hilft bei Akathisie. Dantrolen gehört zur malignen Hyperthermie.",
    "id": 369
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient unter Aripiprazol klagt über quälende innere Unruhe und kann nicht sitzen bleiben. Was ist sinnvoll?",
    "options": {
      "A": "Dosisreduktion, Propranolol oder ein niedrig dosiertes Benzodiazepin",
      "B": "Dosiserhöhung des Antipsychotikums, weil die Unruhe Zeichen der Psychose ist",
      "C": "Ein zweites Antipsychotikum zusätzlich, damit sich die Wirkung ergänzt",
      "D": "Dantrolen intravenös, um die Muskelaktivität zu bremsen"
    },
    "answer": "A",
    "explanation": "Die Beschreibung entspricht einer Akathisie. Sie bessert sich durch Dosisreduktion, Propranolol oder Benzodiazepine. Mehr Antipsychotikum verschlimmert sie meist.",
    "id": 370
  },
  {
    "domain": "psychiatrie",
    "question": "Eine 60-jährige Patientin hat nach Jahren unter Haloperidol schmatzende Mundbewegungen entwickelt. Wie gehen Sie vor?",
    "options": {
      "A": "Biperiden über Jahre zusätzlich geben, da es Spätdyskinesien zuverlässig lindert",
      "B": "Die Haloperidoldosis verdoppeln, bis die Bewegungen aufhören",
      "C": "Abwarten, weil sich die Störung innerhalb einer Woche zurückbildet",
      "D": "Umstellung auf ein Antipsychotikum mit geringerem Risiko, Anticholinergika meiden"
    },
    "answer": "D",
    "explanation": "Das Bild entspricht einer Spätdyskinesie. Anticholinergika bessern sie nicht und können sie verstärken. Ein Wechsel auf ein Antipsychotikum mit geringem Risiko ist sinnvoll.",
    "id": 371
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 35-Jähriger unter Haloperidol seit zehn Tagen hat 40,2 °C Fieber, Rigor, Bewusstseinstrübung, CK 14000 U/l und schwankenden Blutdruck. Was liegt vor, und was tun Sie?",
    "options": {
      "A": "Serotoninsyndrom: Cyproheptadin geben und die Haloperidoldosis zur Beruhigung des Patienten weiter steigern",
      "B": "Malignes neuroleptisches Syndrom: Antipsychotikum absetzen, kühlen, intensivmedizinisch überwachen",
      "C": "Katatonie: Haloperidol steigern und Biperiden geben, um den Rigor zu lösen",
      "D": "Meningitis: Haloperidol fortsetzen und die Lumbalpunktion verschieben"
    },
    "answer": "B",
    "explanation": "Fieber, Rigor, Bewusstseinsstörung, vegetative Instabilität und CK-Erhöhung unter einem Neuroleptikum kennzeichnen das maligne neuroleptische Syndrom. Das auslösende Medikament wird abgesetzt, supportiv und intensivmedizinisch behandelt, ggf. mit Dantrolen oder Bromocriptin.",
    "id": 372
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Befund spricht eher für ein Serotoninsyndrom als für ein malignes neuroleptisches Syndrom?",
    "options": {
      "A": "Bleirohrrigor mit abgeschwächten Reflexen und Beginn nach Tagen bis Wochen",
      "B": "Generalisierte Muskelsteifigkeit mit verlangsamten Reflexen",
      "C": "CK-Erhöhung als alleiniges Leitsymptom ohne Neuromotorik",
      "D": "Beginn innerhalb von 24 Stunden mit Klonus und Hyperreflexie"
    },
    "answer": "D",
    "explanation": "Das Serotoninsyndrom beginnt rasch, meist binnen 24 Stunden, mit Klonus, Hyperreflexie, Tremor, Mydriasis und Diarrhoe. Das maligne neuroleptische Syndrom entwickelt sich über Tage und zeigt Rigor mit eher abgeschwächten Reflexen.",
    "id": 373
  },
  {
    "domain": "psychiatrie",
    "question": "Eine Frau unter Citalopram erhält zusätzlich Tramadol. Sechs Stunden später bestehen Unruhe, Schwitzen, Durchfall, Tremor, Klonus und 39 °C Fieber. Was ist angezeigt?",
    "options": {
      "A": "Serotonerge Substanzen absetzen, Benzodiazepine, Kühlung, bei Persistenz Cyproheptadin",
      "B": "Dantrolen als Mittel der Wahl und Citalopram weiter aufdosieren, bis die Temperatur sinkt",
      "C": "Haloperidol zur Sedierung, weil es serotonerge Wirkungen blockiert",
      "D": "Citalopram erhöhen, weil die Symptome Entzugszeichen sind"
    },
    "answer": "A",
    "explanation": "Es handelt sich um ein Serotoninsyndrom durch die Kombination. Auslöser werden abgesetzt, Benzodiazepine dämpfen Agitation und Muskelaktivität, Cyproheptadin ist ein Antidot. Haloperidol und Dosissteigerung sind ungeeignet.",
    "id": 374
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Lithiumspiegel gilt in der Erhaltungstherapie als Ziel, und wann wird er bestimmt?",
    "options": {
      "A": "Etwa 1,2 bis 1,8 mmol/l, zwei Stunden nach der Einnahme am Spitzenwert",
      "B": "Etwa 0,6 bis 0,8 mmol/l, etwa zwölf Stunden nach der letzten Einnahme",
      "C": "Etwa 0,1 bis 0,3 mmol/l, nüchtern am Morgen",
      "D": "Etwa 2,0 bis 2,5 mmol/l, zu beliebiger Tageszeit"
    },
    "answer": "B",
    "explanation": "In der Phasenprophylaxe liegt der Zielspiegel meist bei 0,6 bis 0,8 mmol/l, gemessen etwa zwölf Stunden nach der letzten Dosis. Spiegel ab etwa 1,5 mmol/l sind toxisch.",
    "id": 375
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient mit Lithiumspiegel 0,7 mmol/l nimmt wegen Rückenschmerzen dreimal täglich Ibuprofen 600 mg. Er zeigt Tremor, Übelkeit und Verwirrtheit. Was ist die Ursache?",
    "options": {
      "A": "Ibuprofen induziert CYP3A4 und senkt den Lithiumspiegel unter die Wirkschwelle",
      "B": "Lithium wird in der Leber abgebaut, und Ibuprofen hemmt diesen Abbau",
      "C": "Ibuprofen steigert die renale Ausscheidung und löst Entzugssymptome aus",
      "D": "NSAR senken die renale Lithiumausscheidung, der Spiegel steigt in den toxischen Bereich"
    },
    "answer": "D",
    "explanation": "Lithium wird unverändert renal ausgeschieden. NSAR, ACE-Hemmer, Sartane und Thiazide mindern die Ausscheidung und erhöhen den Spiegel. Die Beschwerden sprechen für eine Lithiumintoxikation.",
    "id": 376
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Langzeitnebenwirkungen sind unter Lithium typisch?",
    "options": {
      "A": "Hypokaliämie mit Hyperaldosteronismus und Muskelschwäche",
      "B": "Nephrogener Diabetes insipidus, Hypothyreose und Tremor",
      "C": "Agranulozytose und Myokarditis in den ersten Wochen",
      "D": "Hyperprolaktinämie mit Gynäkomastie und Gewichtsabnahme"
    },
    "answer": "B",
    "explanation": "Lithium beeinträchtigt die Konzentrierung des Urins, hemmt die Schilddrüsenhormonfreisetzung und führt häufig zu Tremor. Agranulozytose und Myokarditis gehören zu Clozapin.",
    "id": 377
  },
  {
    "domain": "psychiatrie",
    "question": "Eine Frau mit bipolarer Störung unter Lithium wünscht sich ein Kind. Welche Aussage trifft zu?",
    "options": {
      "A": "Risiko für Neuralrohrdefekte, daher Folsäure 4 mg täglich und Wechsel auf Valproat",
      "B": "Kein Risiko, Lithium gilt als sicherster Stimmungsstabilisierer in der Schwangerschaft",
      "C": "Erhöhtes Risiko für Herzfehler wie die Ebstein-Anomalie, daher Nutzen-Risiko-Abwägung",
      "D": "Risiko für Lippen-Kiefer-Gaumen-Spalten, daher Wechsel auf Carbamazepin ohne weitere Kontrollen"
    },
    "answer": "C",
    "explanation": "Lithium ist mit einem erhöhten Risiko für Herzfehler assoziiert. Neuralrohrdefekte betreffen eher Valproat, und Carbamazepin ist ebenfalls teratogen. Ein Wechsel muss individuell abgewogen werden.",
    "id": 378
  },
  {
    "domain": "psychiatrie",
    "question": "Bei einem Patienten wird ein Lithiumspiegel von 3,2 mmol/l gemessen, er krampft. Welche Maßnahme ist bei dieser schweren Vergiftung angezeigt?",
    "options": {
      "A": "Lithium absetzen, Volumen geben und Hämodialyse erwägen",
      "B": "Aktivkohle als Mittel der Wahl, weil Lithium dadurch gut gebunden wird",
      "C": "Forcierte Diurese mit Furosemid zur beschleunigten Ausscheidung",
      "D": "Flumazenil intravenös zur Antagonisierung"
    },
    "answer": "A",
    "explanation": "Lithium wird von Aktivkohle kaum gebunden. Schleifendiuretika verstärken den Volumenmangel und erhöhen den Spiegel. Bei schwerer Vergiftung mit neurologischen Zeichen ist die Hämodialyse das Verfahren der Wahl.",
    "id": 379
  },
  {
    "domain": "psychiatrie",
    "question": "Ein 74-Jähriger zeigt nach einer Hüftoperation fluktuierende Aufmerksamkeit, nachts Halluzinationen und Desorientierung seit gestern. Was ist der erste Schritt?",
    "options": {
      "A": "Sofort hochdosiertes Lorazepam zur Sedierung und zur Schlafnormalisierung in der Nacht",
      "B": "Eine Demenz diagnostizieren und Donepezil beginnen, da die Verwirrtheit anhält",
      "C": "Auslöser suchen und nichtmedikamentös behandeln, etwa Infekt, Schmerz, Elektrolyte",
      "D": "Eine Fixierung zur Sturzprophylaxe als Erstmaßnahme anordnen, bis Ruhe einkehrt"
    },
    "answer": "C",
    "explanation": "Ein Delir ist ein akuter, fluktuierender Zustand mit Ursache. Zuerst werden auslösende Faktoren behandelt und Orientierungshilfen sowie Schlafhygiene eingesetzt. Benzodiazepine können das Delir verstärken.",
    "id": 380
  },
  {
    "domain": "psychiatrie",
    "question": "Bei einem Patienten mit Morbus Parkinson wird wegen eines ausgeprägten Delirs ein Antipsychotikum nötig. Was ist geeignet?",
    "options": {
      "A": "Haloperidol, weil es die stärkste antipsychotische Potenz besitzt und rasch wirkt",
      "B": "Quetiapin oder Clozapin, weil Haloperidol die Parkinsonsymptome verschlechtert",
      "C": "Metoclopramid, um die Übelkeit und die Unruhe zu dämpfen",
      "D": "Risperidon in hoher Dosis, weil es die Motorik verbessert"
    },
    "answer": "B",
    "explanation": "Dopaminblockierende Stoffe wie Haloperidol, Metoclopramid und Risperidon verschlechtern den Parkinson. Quetiapin und Clozapin binden schwach am D2-Rezeptor und sind besser geeignet.",
    "id": 381
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Substanzklasse ist bei einem Alkoholentzugsdelir die Therapie der Wahl?",
    "options": {
      "A": "Haloperidol als Monotherapie, weil Halluzinationen im Vordergrund stehen",
      "B": "Propranolol, weil die Tachykardie und der Tremor führen",
      "C": "Naltrexon zur Linderung der Entzugssymptome",
      "D": "Benzodiazepine, oder Clomethiazol unter stationären Bedingungen"
    },
    "answer": "D",
    "explanation": "Benzodiazepine senken Krampf- und Delirrisiko. Haloperidol senkt die Krampfschwelle und wird höchstens ergänzend gegeben. Naltrexon dient der Rückfallprophylaxe.",
    "id": 382
  },
  {
    "domain": "psychiatrie",
    "question": "Wann tritt ein Delirium tremens typischerweise nach dem letzten Alkoholkonsum auf?",
    "options": {
      "A": "Bereits nach etwa zwei Stunden gemeinsam mit dem ersten Tremor",
      "B": "Nach sieben bis zehn Tagen Abstinenz",
      "C": "Meist nach 48 bis 72 Stunden",
      "D": "Zeitgleich mit dem Rausch, noch während des Trinkens"
    },
    "answer": "C",
    "explanation": "Tremor und Schwitzen beginnen nach 6 bis 24 Stunden, Entzugskrämpfe nach 12 bis 48 Stunden. Das Delirium tremens folgt meist nach 48 bis 72 Stunden.",
    "id": 383
  },
  {
    "domain": "psychiatrie",
    "question": "Ein alkoholkranker Mann ist verwirrt, hat einen Nystagmus und Gangataxie, die Glukose beträgt 52 mg/dl. Was ist die richtige Reihenfolge?",
    "options": {
      "A": "Zuerst oder gleichzeitig Thiamin parenteral, dann Glukose",
      "B": "Glukose allein, Thiamin ist erst bei einem Krampfanfall nötig",
      "C": "Zuerst Vitamin B12 intramuskulär, danach Glukose",
      "D": "Zuerst Magnesium oral, danach Thiamin am nächsten Tag"
    },
    "answer": "A",
    "explanation": "Die Befunde sprechen für eine Wernicke-Enzephalopathie. Thiamin muss vor oder mit Glukose gegeben werden, weil Glukose bei Mangel den Thiaminverbrauch steigert und die Erkrankung verschlimmern kann.",
    "id": 384
  },
  {
    "domain": "psychiatrie",
    "question": "Wofür wird die CIWA-Ar im Alkoholentzug verwendet?",
    "options": {
      "A": "Zur Einschätzung des Rückfallrisikos nach der Entgiftung und der Abstinenzmotivation",
      "B": "Zur Beurteilung der Leberfunktion anhand klinischer Zeichen",
      "C": "Zur Berechnung der Alkoholmenge der letzten Woche",
      "D": "Zur Erfassung des Schweregrads der Entzugssymptome und der Medikamentensteuerung"
    },
    "answer": "D",
    "explanation": "Die CIWA-Ar bewertet Tremor, Schwitzen, Angst, Agitation, Übelkeit und Orientierung. Werte über etwa 15 weisen auf schweren Entzug hin und leiten die symptomorientierte Gabe von Benzodiazepinen.",
    "id": 385
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient erleidet einen Krampfanfall im Alkoholentzug. Was ist angezeigt?",
    "options": {
      "A": "Phenytoin als Therapie der Wahl, über mehrere Wochen weitergegeben nach dem Anfall",
      "B": "Haloperidol intravenös, das die Krampfschwelle erhöht",
      "C": "Carbamazepin intravenös als alleinige Akutgabe",
      "D": "Ein Benzodiazepin wie Lorazepam, Antikonvulsiva als Dauertherapie sind unnötig"
    },
    "answer": "D",
    "explanation": "Entzugskrämpfe sind provozierte Anfälle. Benzodiazepine unterbrechen sie und verhindern Rezidive. Haloperidol senkt die Krampfschwelle.",
    "id": 386
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Trias beschreibt die Wernicke-Enzephalopathie?",
    "options": {
      "A": "Tremor, Rigor und Bradykinese mit kleinschrittigem Gang",
      "B": "Fieber, Nackensteifigkeit und Kopfschmerz mit Lichtscheu und Erbrechen",
      "C": "Ptose, Dysphagie und belastungsabhängige Muskelschwäche der Extremitäten",
      "D": "Augenbewegungsstörung, Ataxie und Verwirrtheit"
    },
    "answer": "D",
    "explanation": "Die klassische Trias besteht aus Nystagmus oder Ophthalmoplegie, Ataxie und Verwirrtheit. Ursache ist ein Thiaminmangel, häufig bei Alkoholkrankheit.",
    "id": 387
  },
  {
    "domain": "psychiatrie",
    "question": "Ein erregter 28-Jähriger in akuter Psychose ist kooperativ und bereit, Tabletten zu nehmen. Was wählen Sie?",
    "options": {
      "A": "Haloperidol 20 mg intramuskulär als Startdosis bei kooperativem Patienten",
      "B": "Diazepam 20 mg intravenös als Monotherapie ohne Antipsychotikum",
      "C": "Ein orales Antipsychotikum wie Olanzapin oder Risperidon",
      "D": "Lithium zur Akutbehandlung der Positivsymptome in der Akutphase"
    },
    "answer": "C",
    "explanation": "Bei kooperativen Patienten wird die orale Gabe bevorzugt. Hohe Anfangsdosen von Haloperidol erhöhen das Risiko für Dyskinesien und QT-Zeit-Verlängerung, Lithium hat keine akute antipsychotische Wirkung.",
    "id": 388
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kontrolle ist vor intravenöser Haloperidolgabe wichtig?",
    "options": {
      "A": "Ein EKG zur Beurteilung der QTc-Zeit",
      "B": "Die Bestimmung des Haloperidolspiegels im Serum",
      "C": "Ein Röntgenbild des Thorax",
      "D": "Die Bestimmung des Prolaktinspiegels"
    },
    "answer": "A",
    "explanation": "Haloperidol kann die QT-Zeit verlängern und Torsades de pointes auslösen, besonders intravenös. Ein EKG ist daher vor und während der Gabe sinnvoll.",
    "id": 389
  },
  {
    "domain": "psychiatrie",
    "question": "Welches Antipsychotikum erhöht den Prolaktinspiegel deutlich?",
    "options": {
      "A": "Risperidon",
      "B": "Aripiprazol, da es partieller Agonist am D2-Rezeptor ist",
      "C": "Clozapin, wegen seiner starken Bindung an D2-Rezeptoren",
      "D": "Quetiapin, wegen seiner Hemmung der Dopaminfreisetzung"
    },
    "answer": "A",
    "explanation": "Risperidon blockiert D2-Rezeptoren in der Hypophyse und führt häufig zu Hyperprolaktinämie. Aripiprazol senkt den Prolaktinspiegel eher, Clozapin und Quetiapin erhöhen ihn kaum.",
    "id": 390
  },
  {
    "domain": "psychiatrie",
    "question": "Wie behandeln Sie eine schwere depressive Episode mit psychotischen Symptomen?",
    "options": {
      "A": "Ein Antidepressivum allein in niedriger Dosis, weil Antipsychotika kontraindiziert sind",
      "B": "Antidepressivum plus Antipsychotikum oder Elektrokonvulsionstherapie",
      "C": "Ein Benzodiazepin über mehrere Monate als Hauptmedikation",
      "D": "Johanniskrautextrakt als alleinige Behandlung"
    },
    "answer": "B",
    "explanation": "Psychotische Depressionen sprechen auf Antidepressivum allein schlecht an. Die Kombination mit einem Antipsychotikum oder die EKT gelten als wirksam.",
    "id": 391
  },
  {
    "domain": "psychiatrie",
    "question": "Warum werden junge Patienten in den ersten Wochen einer Antidepressivatherapie engmaschig beobachtet?",
    "options": {
      "A": "Weil Serotonin in der Anfangsphase sedierend wirkt und Suizid dadurch unwahrscheinlicher macht",
      "B": "Der Antrieb kann vor der Stimmung steigen, bei jungen Patienten steigt die Suizidalität",
      "C": "Weil die Wirkung nach einer Woche eintritt und dann überprüft werden muss",
      "D": "Weil Antidepressiva in dieser Phase das Gewicht stark senken"
    },
    "answer": "B",
    "explanation": "Zu Beginn kann der Antrieb zunehmen, bevor die Stimmung sich bessert. Dadurch steigt die Gefahr von Suizidhandlungen, besonders bei jungen Menschen. Eine engmaschige Begleitung ist erforderlich.",
    "id": 392
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient setzt Paroxetin abrupt ab und berichtet nach zwei Tagen über Schwindel, Parästhesien und Übelkeit. Was liegt vor?",
    "options": {
      "A": "Ein Absetzsyndrom, behandelt durch Wiederaufnahme und langsames Ausschleichen",
      "B": "Ein Rezidiv der Depression, daher ist die Dosis zu verdoppeln und zu beobachten",
      "C": "Ein Serotoninsyndrom, das durch Absetzen entsteht",
      "D": "Eine allergische Reaktion vom Typ IV auf den Wirkstoff"
    },
    "answer": "A",
    "explanation": "Paroxetin hat eine kurze Halbwertszeit und führt bei abruptem Absetzen häufig zu Schwindel, sensiblen Störungen und gastrointestinalen Beschwerden. Die Medikation sollte über Wochen ausgeschlichen werden.",
    "id": 393
  },
  {
    "domain": "psychiatrie",
    "question": "Wie behandeln Sie eine akute Manie?",
    "options": {
      "A": "Steigerung des Antidepressivums, damit die Stimmung stabil bleibt und der Schlaf besser wird",
      "B": "Antipsychotikum wie Olanzapin oder Quetiapin, ggf. Lithium, Antidepressivum absetzen",
      "C": "Ein Benzodiazepin als Monotherapie über Wochen",
      "D": "Methylphenidat zur Verbesserung der Konzentration"
    },
    "answer": "B",
    "explanation": "Bei Manie stehen Antipsychotika und Stimmungsstabilisierer im Vordergrund. Antidepressiva können eine Manie verstärken und werden abgesetzt.",
    "id": 394
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Voraussetzung gehört zu einer ärztlichen Zwangsmaßnahme nach dem Betreuungsrecht?",
    "options": {
      "A": "Die Einwilligung der Angehörigen und eine ärztliche Dokumentation des Vorgehens genügen als Grundlage",
      "B": "Ernsthafter Zustimmungsversuch, drohender erheblicher Schaden und Genehmigung des Betreuungsgerichts",
      "C": "Eine schriftliche Anweisung des Stationsarztes ohne Betreuer und ohne Gericht",
      "D": "Die Zustimmung der Krankenkasse nach Kostenprüfung und Antrag"
    },
    "answer": "B",
    "explanation": "Zwangsbehandlung ist Ultima Ratio, setzt Einwilligungsunfähigkeit, einen Überzeugungsversuch, stationäre Betreuung und die gerichtliche Genehmigung voraus. Angehörige und Krankenkasse können sie nicht ersetzen.",
    "id": 395
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient mit Psychose lehnt eine notwendige Operation ab. Wann ist er einwilligungsfähig?",
    "options": {
      "A": "Wenn er Informationen versteht, abwägt und entscheiden kann, die Diagnose allein ändert nichts",
      "B": "Gar nicht, weil bereits die Diagnose Psychose Einwilligungsunfähigkeit begründet und ein Betreuer entscheidet",
      "C": "Sobald er volljährig ist und keine Betreuung eingerichtet wurde",
      "D": "Wenn die Angehörigen zustimmen und kein Betreuer bestellt wurde"
    },
    "answer": "A",
    "explanation": "Einwilligungsfähigkeit ist eine Fähigkeit zum Zeitpunkt der Entscheidung. Sie wird nach Verstehen, Bewerten, Abwägen und Ausdrücken beurteilt. Eine psychische Diagnose bedeutet nicht automatisch Unfähigkeit.",
    "id": 396
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kriterien sprechen gegen einen ambulanten Alkoholentzug?",
    "options": {
      "A": "Ein Alter unter 30 Jahren bei erstem Entzug und gesicherter Wohnsituation",
      "B": "Ein Konsum von weniger als einem Liter Bier täglich bei gutem Allgemeinzustand und Arbeit",
      "C": "Frühere Delirien oder Krampfanfälle, schwere Begleiterkrankungen, fehlendes Umfeld",
      "D": "Eine ausgeprägte Motivation zur Abstinenz und Unterstützung durch Angehörige"
    },
    "answer": "C",
    "explanation": "Anamnestische Delirien und Krampfanfälle, internistische Erkrankungen und fehlende Betreuung erhöhen das Risiko. In diesen Fällen ist die stationäre Entgiftung angezeigt.",
    "id": 397
  },
  {
    "domain": "psychiatrie",
    "question": "Eine Patientin nimmt seit drei Jahren Lorazepam und setzt es abrupt ab. Nach zwei Tagen krampft sie. Was liegt vor?",
    "options": {
      "A": "Eine Lorazepamüberdosis, die mit Flumazenil behandelt wird und rasch abklingt",
      "B": "Ein Benzodiazepinentzug, der Krampfanfälle auslösen kann, daher Ausschleichen",
      "C": "Ein Alkoholentzug, obwohl kein Alkohol konsumiert wurde",
      "D": "Ein Serotoninsyndrom durch das Absetzen"
    },
    "answer": "B",
    "explanation": "Das abrupte Absetzen von Benzodiazepinen kann zu Krampfanfällen führen. Das Ausschleichen über Wochen oder die Umstellung auf ein lang wirksames Präparat ist der richtige Weg.",
    "id": 398
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Rezidivprophylaxe gilt nach einer ersten schizophrenen Episode?",
    "options": {
      "A": "Therapie über mindestens ein Jahr nach Remission, bei Rezidiven länger",
      "B": "Absetzen nach einer Woche Symptomfreiheit, weil dann kein Rückfall droht",
      "C": "Obligate lebenslange Behandlung nach der ersten Episode",
      "D": "Beendigung bei erstem Nachlassen der Beschwerden nach vier Wochen"
    },
    "answer": "A",
    "explanation": "Nach einer Ersterkrankung wird die Medikation mindestens ein bis zwei Jahre fortgesetzt, weil das Rückfallrisiko nach Absetzen hoch ist. Bei mehreren Episoden ist eine längere Therapie sinnvoll.",
    "id": 399
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient liegt starr im Bett, spricht nicht und reagiert kaum, Katatonie wird vermutet. Was ist die Therapie der ersten Wahl?",
    "options": {
      "A": "Lorazepam, bei Nichtansprechen EKT, Antipsychotika nur vorsichtig",
      "B": "Hochdosiertes Haloperidol, weil es den Stupor löst und den Rigor beseitigt",
      "C": "Lithium zur Stimmungsstabilisierung als Erstmaßnahme",
      "D": "Thiamin intravenös als Therapie der Katatonie"
    },
    "answer": "A",
    "explanation": "Katatonie spricht auf Benzodiazepine und EKT an. Antipsychotika können ein malignes neuroleptisches Syndrom auslösen und sollten nur zurückhaltend eingesetzt werden.",
    "id": 400
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Höchstdosis gilt laut Fachinformation für Citalopram bei über 65-Jährigen wegen der QT-Verlängerung?",
    "options": {
      "A": "40 mg pro Tag, wie bei jüngeren Erwachsenen",
      "B": "60 mg pro Tag bei guter Verträglichkeit",
      "C": "5 mg pro Tag wegen Nierenfunktion",
      "D": "20 mg pro Tag"
    },
    "answer": "D",
    "explanation": "Citalopram verlängert die QT-Zeit dosisabhängig. Bei über 65-Jährigen und bei Leberfunktionsstörung sind höchstens 20 mg zugelassen, bei jüngeren Erwachsenen 40 mg.",
    "id": 401
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Wirkstoff passt zu einer Depression mit Schlafstörung und Gewichtsverlust?",
    "options": {
      "A": "Bupropion, das aktivierend wirkt und den Appetit senkt",
      "B": "Venlafaxin, das den Blutdruck senkt und den Schlaf vertieft",
      "C": "Fluoxetin, das einschläfernd wirkt und Gewicht zunimmt",
      "D": "Mirtazapin, das sedierend wirkt und den Appetit steigert"
    },
    "answer": "D",
    "explanation": "Mirtazapin blockiert H1- und 5-HT2-Rezeptoren, wirkt dadurch schlaffördernd und appetitsteigernd. Bupropion und Fluoxetin sind eher aktivierend, Venlafaxin kann den Blutdruck erhöhen.",
    "id": 402
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Kontrollen gehören zur Betreuung unter Olanzapin?",
    "options": {
      "A": "Ein wöchentliches Blutbild in den ersten 18 Wochen wie bei Clozapin",
      "B": "Monatliche Bestimmung des Troponins wegen Myokarditis",
      "C": "Halbjährliche Lungenfunktionsprüfung wegen Fibrose",
      "D": "Gewicht, Blutzucker oder HbA1c, Blutfette und Blutdruck"
    },
    "answer": "D",
    "explanation": "Olanzapin begünstigt Gewichtszunahme und ein metabolisches Syndrom. Regelmäßige Kontrollen von Gewicht, Glukose, Lipiden und Blutdruck sind daher Standard.",
    "id": 403
  },
  {
    "domain": "psychiatrie",
    "question": "Wie verhalten Sie sich bei einem aggressiven, psychotischen Patienten zur Deeskalation?",
    "options": {
      "A": "Direkten Blickkontakt halten und den Patienten körperlich bedrängen, damit er sich beruhigt",
      "B": "Sofort mehrere Personen zur Fixierung rufen und zunächst nicht sprechen",
      "C": "Ruhig sprechen, Abstand halten, den Fluchtweg frei lassen und freiwillig Medikation anbieten",
      "D": "Mit dem Patienten über den Wahn diskutieren, bis er seinen Irrtum einsieht"
    },
    "answer": "C",
    "explanation": "Deeskalation beruht auf Ruhe, Abstand, Wertschätzung und Angeboten. Körperliche Bedrängung, Diskussion über Wahninhalte und voreilige Fixierung steigern die Anspannung.",
    "id": 404
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Aussage zum PHQ-9 trifft zu?",
    "options": {
      "A": "Er umfasst neun Depressionsfragen, ein Wert ab 10 spricht für mindestens mittelgradige Ausprägung",
      "B": "Er umfasst 21 Fragen zu Angstsymptomen, ein Wert ab 10 spricht für eine generalisierte Angststörung",
      "C": "Er prüft das Suizidrisiko, ein Wert ab 5 bedeutet akute Gefahr",
      "D": "Er wird vom Arzt ausgefüllt und erfasst manische Symptome"
    },
    "answer": "A",
    "explanation": "Der PHQ-9 ist ein Selbstbeurteilungsbogen mit neun Items und Summenwerten von 0 bis 27. Werte ab 10 deuten auf eine mittelgradige, ab 20 auf eine schwere Symptomatik. Er ersetzt keine Diagnostik.",
    "id": 405
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Medikamente werden zur Rückfallprophylaxe bei Alkoholabhängigkeit nach der Entgiftung eingesetzt?",
    "options": {
      "A": "Disulfiram als Mittel der ersten Wahl nach der aktuellen Leitlinie, ohne Kontrollen",
      "B": "Clomethiazol als Dauermedikation über viele Monate",
      "C": "Acamprosat oder Naltrexon, Naltrexon nicht bei Opioidtherapie",
      "D": "Benzodiazepine über mehrere Monate gegen das Verlangen"
    },
    "answer": "C",
    "explanation": "Acamprosat und Naltrexon senken das Rückfallrisiko. Naltrexon ist bei Opioidgabe kontraindiziert. Clomethiazol und Benzodiazepine bergen selbst Abhängigkeitspotenzial.",
    "id": 406
  },
  {
    "domain": "psychiatrie",
    "question": "Welcher Faktor erhöht das Risiko für ein malignes neuroleptisches Syndrom?",
    "options": {
      "A": "Ein Alter über 80 Jahre ohne Antipsychotikaeinnahme",
      "B": "Langsames Aufdosieren bei guter Flüssigkeitszufuhr",
      "C": "Die Monotherapie mit einem niedrigpotenten Antipsychotikum",
      "D": "Rasche Dosissteigerung bei Exsikkose und Agitation"
    },
    "answer": "D",
    "explanation": "Risikofaktoren sind Exsikkose, Agitation, rasche Dosissteigerung, Depotpräparate, Kombination mehrerer Antipsychotika und hochpotente Substanzen. Langsames Aufdosieren und ausreichende Flüssigkeit senken das Risiko.",
    "id": 407
  },
  {
    "domain": "psychiatrie",
    "question": "Welche Aussage zum hypoaktiven Delir trifft zu?",
    "options": {
      "A": "Es ist harmlos, weil keine Agitation vorliegt, und eine Ursachensuche ist nicht nötig",
      "B": "Es tritt beim Alkoholentzug typischerweise auf und muss mit Benzodiazepinen behandelt werden",
      "C": "Es ist durch Halluzinationen und Aggression gekennzeichnet und bei ruhigen Patienten ausgeschlossen",
      "D": "Es wird oft übersehen, weil Betroffene still und somnolent wirken, und geht mit schlechterer Prognose einher"
    },
    "answer": "D",
    "explanation": "Das hypoaktive Delir zeigt Apathie, Schläfrigkeit und Verlangsamung und wird daher häufig nicht erkannt. Es ist eine ernste Komplikation, deren Ursache gesucht werden muss.",
    "id": 408
  },
  {
    "domain": "psychiatrie",
    "question": "Welches Instrument eignet sich zum Delirscreening am Krankenbett?",
    "options": {
      "A": "Die geriatrische Depressionsskala, weil sie die Stimmungslage und den Antrieb am Krankenbett erfasst",
      "B": "Der Barthel-Index, weil er die Alltagsfunktion beurteilt",
      "C": "Die Confusion Assessment Method (CAM) mit akutem Beginn, Aufmerksamkeitsstörung und Denkstörung",
      "D": "Der Mini-Mental-Status-Test als alleiniges Delirinstrument"
    },
    "answer": "C",
    "explanation": "Die CAM erfasst akuten Beginn mit Fluktuation, Aufmerksamkeitsstörung und Denkstörung oder Bewusstseinsveränderung. Demenz- und Funktionsskalen unterscheiden das Delir nicht verlässlich.",
    "id": 409
  },
  {
    "domain": "psychiatrie",
    "question": "Ein Patient nach Suizidversuch mit Tabletten ist medizinisch stabil. Wie geht es weiter?",
    "options": {
      "A": "Psychiatrische Beurteilung der Suizidalität vor Entlassung und Anschlussversorgung",
      "B": "Entlassung nach der Unterschrift, dass er sich nichts antut, und Rückruf in vier Wochen",
      "C": "Entlassung mit großen Packungen Schlafmitteln zur Beruhigung des Schlafs zu Hause",
      "D": "Ein Konsil erst bei einem zweiten Suizidversuch innerhalb eines Jahres"
    },
    "answer": "A",
    "explanation": "Nach einem Suizidversuch ist die psychiatrische Evaluation vor der Entlassung nötig. Eine Anschlussversorgung und der Zugang zu Mitteln werden besprochen, Schlafmittelvorräte sind zu vermeiden.",
    "id": 410
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine 24-jährige Patientin gibt an, vor etwa zwei Stunden eine unbekannte Menge Paracetamol eingenommen zu haben. Wann ist die Beurteilung des Spiegels im Rumack-Matthew-Nomogramm sinnvoll?",
    "options": {
      "A": "Sofort bei Aufnahme, da der frühe Spiegel die Prognose der Leberschädigung am besten wiedergibt und keine Wartezeit nötig ist",
      "B": "Erst nach 24 Stunden, wenn die Transaminasen deutlich angestiegen sind und der Verlauf klar ist",
      "C": "Frühestens vier Stunden nach der Einnahme, weil erst dann die Resorption weitgehend abgeschlossen ist",
      "D": "Nach zwölf Stunden, weil das Nomogramm erst dann den Zeitverlauf der Leberschädigung abbildet"
    },
    "answer": "C",
    "explanation": "Das Nomogramm gilt erst ab vier Stunden nach der Einnahme, weil frühere Spiegel durch die noch laufende Resorption falsch hoch oder niedrig ausfallen. Ein sofortiger Wert ist nicht verwertbar. Auf Transaminasen zu warten verzögert das Antidot unnötig.",
    "id": 411
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein 60 kg schwerer Mann hat nach eigener Angabe 12 g Paracetamol auf einmal eingenommen. Als Schwelle für ein relevantes Vergiftungsrisiko gelten etwa 150 mg/kg. Wie ist die Lage einzuordnen?",
    "options": {
      "A": "Die Schwelle liegt bei 9 g, die eingenommene Menge überschreitet sie, daher ist eine Antidot-Therapie zu erwägen",
      "B": "Die Schwelle liegt bei 15 g, daher genügt zunächst eine reine Beobachtung ohne Antidot und mit Kontrolle am Folgetag",
      "C": "Die Schwelle liegt bei 6 g, gilt aber unabhängig vom Körpergewicht für Erwachsene gleich",
      "D": "Die Schwelle liegt bei 30 g, erst darüber sind Leberschäden zu erwarten und Therapie nötig"
    },
    "answer": "A",
    "explanation": "150 mg/kg bei 60 kg ergeben 9 g. Die eingenommenen 12 g liegen darüber, deshalb sind Spiegelkontrolle und Acetylcystein angezeigt. Die Schwelle hängt vom Körpergewicht ab, deshalb sind pauschale Grenzwerte ohne Gewicht irreführend.",
    "id": 412
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welches Dosierungsschema entspricht dem üblichen intravenösen Dreistufenschema mit Acetylcystein bei Paracetamolvergiftung des Erwachsenen?",
    "options": {
      "A": "150 mg/kg über eine Stunde, danach 50 mg/kg über vier Stunden, danach 100 mg/kg über 16 Stunden",
      "B": "100 mg/kg über eine Stunde, danach 150 mg/kg über vier Stunden, danach 50 mg/kg über 16 Stunden",
      "C": "50 mg/kg über eine Stunde, danach 100 mg/kg über vier Stunden, danach 150 mg/kg über 16 Stunden",
      "D": "300 mg/kg als Kurzinfusion über 15 Minuten, danach zunächst Beobachtung mit Spiegelkontrolle"
    },
    "answer": "A",
    "explanation": "Das übliche Schema (Prescott) beginnt mit der höchsten Dosis von 150 mg/kg in der ersten Stunde, es folgen 50 mg/kg über vier und 100 mg/kg über 16 Stunden. Die anderen Reihenfolgen vertauschen die Stufen, eine einzelne Kurzinfusion von 300 mg/kg ist nicht üblich.",
    "id": 413
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Patientin wird bewusstlos aufgefunden, neben ihr liegen leere Paracetamolpackungen. Der Einnahmezeitpunkt ist unbekannt. Was ist richtig?",
    "options": {
      "A": "Zunächst 24 Stunden abwarten, ob die Transaminasen ansteigen, und erst bei auffälligen Werten Acetylcystein beginnen",
      "B": "Eine Magenspülung durchführen und die Entscheidung über ein Antidot auf den Folgetag verschieben",
      "C": "Acetylcystein sofort beginnen, weil das Nomogramm ohne bekannten Zeitpunkt nicht angewendet werden kann",
      "D": "Flumazenil als Antidot einsetzen, weil die Bewusstlosigkeit auf eine Sedativa-Wirkung hindeutet"
    },
    "answer": "C",
    "explanation": "Bei unbekanntem Zeitpunkt oder wiederholter Einnahme lässt sich das Nomogramm nicht nutzen. Dann wird Acetylcystein ohne Verzögerung begonnen, weil sein Nutzen mit früher Gabe am größten ist. Abwarten gefährdet die Leber.",
    "id": 414
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welches Organ steht bei einer schweren Paracetamolvergiftung im Vordergrund, und welcher Befund zeigt die Schädigung früh an?",
    "options": {
      "A": "Die Niere, erkennbar an einem schnellen Anstieg von Kreatinin und Harnstoff in den ersten Stunden",
      "B": "Das Herz, erkennbar an einer Erhöhung von Troponin und CK-MB mit Rhythmusstörungen",
      "C": "Die Lunge, erkennbar an einem Abfall der Sauerstoffsättigung ohne Veränderung im Labor",
      "D": "Die Leber, erkennbar an steigenden Transaminasen und einem verlängerten INR"
    },
    "answer": "D",
    "explanation": "Der giftige Metabolit NAPQI führt bei erschöpftem Glutathion zu einer zentrolobulären Lebernekrose. Transaminasen und INR zeigen sie an. Nierenschäden können später hinzukommen, stehen aber nicht im Vordergrund.",
    "id": 415
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein 35-jähriger Mann wird im Park mit einer Atemfrequenz von 5 pro Minute, stecknadelkopfgroßen Pupillen und Somnolenz gefunden. Was ist der erste Schritt?",
    "options": {
      "A": "Sofort 2 mg Naloxon als Bolus intravenös geben, da die Beatmung das Antidot verzögert",
      "B": "Flumazenil 0,2 mg intravenös geben, weil Pupillen und Atmung auf ein Benzodiazepin hindeuten",
      "C": "Atemweg sichern, mit Beutel und Maske beatmen und Naloxon danach titrierend geben",
      "D": "Einen Zugang legen und die Atemfrequenz eine Stunde beobachten, bevor ein Antidot erwogen wird"
    },
    "answer": "C",
    "explanation": "Miosis, Atemdepression und Bewusstseinsminderung bilden die Opioid-Trias. Zuerst muss oxygeniert werden, danach wird Naloxon in kleinen Schritten gegeben. Ein Bolus von 2 mg kann ein schweres Entzugssyndrom auslösen.",
    "id": 416
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Warum muss ein Patient nach erfolgreicher Naloxon-Gabe weiter überwacht werden?",
    "options": {
      "A": "Naloxon verursacht verzögert eine Leberschädigung, die über mehrere Stunden laborchemisch kontrolliert werden muss",
      "B": "Naloxon wirkt etwa 30 bis 90 Minuten, viele Opioide wirken länger, sodass die Atemdepression wiederkehren kann",
      "C": "Naloxon senkt nach einigen Stunden den Blutdruck, weshalb eine Kreislaufüberwachung von zwölf Stunden vorgeschrieben ist",
      "D": "Naloxon wird im Körper zu einem aktiven Opioid umgebaut und verlängert dadurch die Sedierung"
    },
    "answer": "B",
    "explanation": "Die kurze Wirkdauer von Naloxon ist kürzer als die vieler Opioide, etwa von Methadon oder retardierten Präparaten. Nach dem Abklingen kann die Atemdepression erneut auftreten, deshalb sind Überwachung und gegebenenfalls Perfusor nötig.",
    "id": 417
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Ampulle enthält 0,4 mg Naloxon in 1 ml. Sie verdünnen den Inhalt auf insgesamt 10 ml und möchten 0,08 mg geben. Wie viel der verdünnten Lösung ziehen Sie auf?",
    "options": {
      "A": "0,2 ml der verdünnten Lösung",
      "B": "8 ml der verdünnten Lösung",
      "C": "0,8 ml der verdünnten Lösung",
      "D": "2 ml der verdünnten Lösung"
    },
    "answer": "D",
    "explanation": "0,4 mg in 10 ml ergeben 0,04 mg/ml. Für 0,08 mg braucht man 0,08 geteilt durch 0,04, also 2 ml. Die anderen Werte entstehen durch Komma- oder Rechenfehler.",
    "id": 418
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Warum wird Naloxon bei einem bekannt opioidabhängigen Patienten in kleinen Schritten titriert?",
    "options": {
      "A": "Eine zu hohe Dosis verstärkt bei Abhängigen paradox die Atemdepression und verlängert die Sedierung",
      "B": "Bei Abhängigen wirkt Naloxon wegen der Toleranz erst nach einer Gesamtdosis von mehr als 10 mg",
      "C": "Eine zu hohe Dosis kann ein akutes Entzugssyndrom mit Erbrechen und Agitation auslösen, das auch die Aspiration begünstigt",
      "D": "Naloxon senkt bei Abhängigen die Krampfschwelle und wird daher intramuskulär statt intravenös gegeben"
    },
    "answer": "C",
    "explanation": "Ziel ist eine ausreichende Spontanatmung, nicht das vollständige Aufwecken. Ein Entzug mit Erbrechen, Unruhe und Kreislaufreaktion ist gefährlich. Naloxon antagonisiert Opioide, es verstärkt die Atemdepression nicht.",
    "id": 419
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine 78-jährige Patientin wird mit Atemdepression aufgenommen, auf ihrem Rücken kleben drei Fentanylpflaster. Was ist zusätzlich zu Naloxon wichtig?",
    "options": {
      "A": "Pflaster belassen, weil ein Entfernen die Schmerztherapie unterbricht und der Wirkstoff sofort gestoppt wäre",
      "B": "Eine einzelne Naloxon-Dosis genügt, weil ein Pflaster nach etwa 30 Minuten keine Wirkung mehr entfaltet",
      "C": "Pflaster entfernen und Naloxon per Perfusor geben, weil das Hautdepot weiter Wirkstoff freisetzt",
      "D": "Wärme auf die Pflaster legen, damit der Wirkstoff rascher abgegeben wird und die Wirkung früher endet"
    },
    "answer": "C",
    "explanation": "Aus dem Hautdepot wird Fentanyl noch viele Stunden aufgenommen, selbst nach Entfernen. Naloxon muss deshalb über längere Zeit gegeben werden. Wärme steigert die Aufnahme und verschlimmert die Vergiftung.",
    "id": 420
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Aussage zu Flumazenil bei einer Benzodiazepinvergiftung trifft zu?",
    "options": {
      "A": "Die Wirkdauer ist kürzer als die vieler Benzodiazepine, die Sedierung kann erneut auftreten",
      "B": "Es kann bei langjähriger Benzodiazepineinnahme bedenkenlos in hoher Dosis gegeben werden",
      "C": "Es hebt die Wirkung der Benzodiazepine dauerhaft auf, sodass keine weitere Überwachung nötig ist",
      "D": "Es hebt zusätzlich die atemdepressive Wirkung von Opioiden an deren Rezeptoren auf"
    },
    "answer": "A",
    "explanation": "Flumazenil hat eine Halbwertszeit von etwa einer Stunde. Viele Benzodiazepine wirken länger, deshalb ist ein Rebound möglich. Bei Dauereinnahme drohen Entzugskrämpfe, Opioide hemmt es nicht.",
    "id": 421
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Bei welchem Patienten sollte Flumazenil vermieden werden?",
    "options": {
      "A": "Bei einer Patientin mit Übersedierung nach Midazolam während einer Magenspiegelung ohne Vorerkrankungen",
      "B": "Bei einem Patienten mit Schlafapnoe, der vor einer Untersuchung Diazepam als Prämedikation erhielt",
      "C": "Bei einem Patienten mit leichter Somnolenz nach einmaliger Einnahme einer Schlaftablette zur Nacht",
      "D": "Bei einem Epilepsiepatienten mit Einnahme eines Trizyklikums wegen Krampfgefahr"
    },
    "answer": "D",
    "explanation": "Flumazenil kann die krampfhemmende Wirkung der Benzodiazepine aufheben. Bei Epilepsie oder Ko-Ingestion krampfauslösender Substanzen wie Trizyklika drohen Anfälle. Bei einfacher Sedierung ohne diese Risiken ist es vertretbar.",
    "id": 422
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Fünf Personen kommen nach einem Gasheizungsunfall im Keller mit Kopfschmerz und Übelkeit. Die Pulsoxymetrie zeigt 99 Prozent. Welche Schlussfolgerung ist richtig?",
    "options": {
      "A": "Eine Sättigung von 99 Prozent schließt eine relevante Kohlenmonoxidvergiftung praktisch aus, weitere Tests sind nicht nötig",
      "B": "Der Wert ist bei Rauchern falsch hoch, bei Nichtrauchern aber verlässlich und beruhigend",
      "C": "Der hohe Wert zeigt, dass kein Therapiebedarf besteht, solange die Atemfrequenz normal ist",
      "D": "Das Pulsoxymeter unterscheidet Carboxyhämoglobin nicht von Oxyhämoglobin, CO-Oxymetrie ist nötig"
    },
    "answer": "D",
    "explanation": "Das Standard-Pulsoxymeter misst Carboxyhämoglobin wie Oxyhämoglobin und zeigt daher falsch normale Werte. Beweisend ist der CO-Hb-Wert aus Blutgasanalyse mit CO-Oxymetrie. Das gilt für Raucher und Nichtraucher.",
    "id": 423
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Erstmaßnahme gehört zur Behandlung einer Kohlenmonoxidvergiftung?",
    "options": {
      "A": "Aus der Gefahrenzone bringen und 100 Prozent Sauerstoff über eine Maske mit Reservoir geben",
      "B": "Sauerstoff mit niedrigem Fluss über eine Nasenbrille geben, um eine Sauerstofftoxizität zu vermeiden",
      "C": "Hydroxocobalamin intravenös als spezifisches Antidot gegen Kohlenmonoxid geben",
      "D": "Methylenblau intravenös geben, damit das Carboxyhämoglobin gespalten wird"
    },
    "answer": "A",
    "explanation": "Zuerst Eigenschutz und Rettung, dann Sauerstoff in höchster Konzentration. Er verdrängt CO vom Hämoglobin und verkürzt die Halbwertszeit. Hydroxocobalamin gehört zur Cyanidvergiftung, Methylenblau zur Methämoglobinämie.",
    "id": 424
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Wie verändert die Gabe von 100 Prozent Sauerstoff die Halbwertszeit von Carboxyhämoglobin?",
    "options": {
      "A": "Sie verkürzt sich von etwa 4 bis 6 Minuten unter Raumluft auf wenige Sekunden",
      "B": "Sie verkürzt sich von etwa 12 Stunden unter Raumluft auf etwa 8 Stunden",
      "C": "Sie verkürzt sich von etwa 4 bis 6 Stunden unter Raumluft auf etwa eine Stunde",
      "D": "Sie bleibt unverändert, weil Sauerstoff Kohlenmonoxid am Hämoglobin nicht verdrängen kann"
    },
    "answer": "C",
    "explanation": "Unter Raumluft beträgt die Halbwertszeit von COHb etwa 4 bis 6 Stunden, unter reinem Sauerstoff etwa 60 bis 90 Minuten. Sauerstoff konkurriert mit CO um die Bindung, daher wirkt die Therapie deutlich.",
    "id": 425
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Patientin erholt sich nach einer CO-Vergiftung, entwickelt aber nach drei Wochen Gedächtnisstörungen und Parkinson-ähnliche Symptome. Was liegt am ehesten vor?",
    "options": {
      "A": "Verzögerte neurologische Folgeschäden nach CO-Vergiftung mit Beteiligung von Basalganglien und weißer Substanz",
      "B": "Eine Wernicke-Enzephalopathie durch einen begleitenden Thiaminmangel",
      "C": "Eine Alzheimer-Demenz, die zufällig zum gleichen Zeitpunkt begonnen hat und mit der Vergiftung nichts zu tun hat",
      "D": "Eine Spätfolge der Methanolvergiftung mit Atrophie der Sehnerven"
    },
    "answer": "A",
    "explanation": "Nach scheinbarer Erholung kann nach Tagen bis Wochen ein verzögertes neurologisches Syndrom auftreten, mit Gedächtnisstörung, Persönlichkeitsänderung und Parkinsonismus. Es ist eine bekannte Folge der CO-Vergiftung.",
    "id": 426
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Mann trinkt selbstgebrannten Schnaps und klagt nach 18 Stunden über verschwommenes Sehen. Blutgasanalyse: pH 7,05, Basenüberschuss minus 20. Was ist indiziert?",
    "options": {
      "A": "Acetylcystein intravenös zum Schutz des Sehnervs und der Leber nach Aufnahme des Giftes",
      "B": "Naloxon intravenös bei vermuteter Mischintoxikation mit einem Opioid",
      "C": "Fomepizol zur Hemmung der Alkoholdehydrogenase und Hämodialyse bei schwerer Azidose",
      "D": "Thiamin und Glukose zur Behandlung einer Wernicke-Enzephalopathie"
    },
    "answer": "C",
    "explanation": "Sehstörungen und schwere Azidose nach Selbstgebranntem sprechen für eine Methanolvergiftung. Fomepizol blockiert die Bildung von Formiat, die Dialyse entfernt Methanol und Formiat. Die anderen Mittel wirken nicht gegen Methanol.",
    "id": 427
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welcher Metabolit des Methanols ist hauptsächlich für Sehnervschädigung und Azidose verantwortlich?",
    "options": {
      "A": "Oxalsäure, entstanden über Glykolaldehyd",
      "B": "Acetaldehyd, entstanden durch die Aldehyddehydrogenase",
      "C": "Milchsäure, entstanden durch gehemmte Gluconeogenese",
      "D": "Ameisensäure (Formiat), entstanden über Formaldehyd"
    },
    "answer": "D",
    "explanation": "Methanol wird über die Alkoholdehydrogenase zu Formaldehyd und dann zu Ameisensäure abgebaut. Formiat hemmt die Atmungskette im Sehnerv und führt zur Azidose. Oxalsäure ist der Metabolit des Ethylenglykols.",
    "id": 428
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Laborwerte: Natrium 140 mmol/l, Chlorid 100 mmol/l, Bikarbonat 10 mmol/l. Wie groß ist die Anionenlücke, und was bedeutet sie bei Verdacht auf eine Alkoholvergiftung?",
    "options": {
      "A": "30 mmol/l, erhöht, passend zu einer Vergiftung mit Methanol oder Ethylenglykol",
      "B": "10 mmol/l, normal, daher ist eine Vergiftung mit toxischen Alkoholen unwahrscheinlich",
      "C": "30 mmol/l, erhöht, typisch für Durchfall mit Bikarbonatverlust über den Darm",
      "D": "50 mmol/l, stark erhöht, typisch für eine Überdosierung von Opioiden"
    },
    "answer": "A",
    "explanation": "Anionenlücke gleich Natrium minus Chlorid minus Bikarbonat, also 140 minus 100 minus 10, gleich 30 mmol/l. Normal sind etwa 8 bis 16. Eine erhöhte Lücke mit Azidose spricht für Säurebildner wie Formiat oder Oxalat. Durchfall verursacht eine Azidose mit normaler Lücke.",
    "id": 429
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient hat Frostschutzmittel getrunken. Welcher Befund spricht typischerweise für eine Ethylenglykolvergiftung?",
    "options": {
      "A": "Sehstörungen mit Papillenödem als führendes Symptom schon nach wenigen Stunden",
      "B": "Ausgeprägte Hyperglykämie mit Ketonkörpern im Urin als einziger Hinweis",
      "C": "Calciumoxalatkristalle im Urin mit akutem Nierenversagen und Hypokalzämie",
      "D": "Bradykardie mit Gelbsehen und Übelkeit sowie ein auffälliger Kaliumanstieg"
    },
    "answer": "C",
    "explanation": "Ethylenglykol wird zu Oxalsäure abgebaut. Oxalat bindet Calcium und fällt in der Niere als Kristalle aus. Sehstörungen sind eher typisch für Methanol, Gelbsehen für Digitalis.",
    "id": 430
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Wie wirkt Fomepizol bei einer Vergiftung mit Methanol oder Ethylenglykol?",
    "options": {
      "A": "Es bindet die Alkohole im Darm und verhindert deren Aufnahme in das Blut nach dem Trinken",
      "B": "Es hemmt die Alkoholdehydrogenase und verhindert so die Bildung der toxischen Metabolite",
      "C": "Es alkalisiert den Urin und beschleunigt die renale Ausscheidung der Metabolite",
      "D": "Es aktiviert die Aldehyddehydrogenase und baut Formiat schneller zu Wasser ab"
    },
    "answer": "B",
    "explanation": "Fomepizol blockiert das Enzym, das Methanol und Ethylenglykol in giftige Säuren umwandelt. Die unveränderten Alkohole werden dann renal oder per Dialyse eliminiert. Es bindet nichts im Darm.",
    "id": 431
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine 82-jährige Patientin unter Digoxin mit Niereninsuffizienz klagt über Übelkeit und Gelbsehen. EKG: AV-Block II. Grades, Kalium 6,4 mmol/l. Was kommt in Betracht?",
    "options": {
      "A": "Atropin als alleinige Therapie, da Digoxin dadurch rascher aus dem Körper ausgeschieden wird",
      "B": "Digitalis-Antitoxin (Fab-Fragmente), da ein hohes Kalium auf eine schwere Vergiftung hinweist",
      "C": "Calciumgluconat intravenös als Bolus, um das Kalium rasch zu senken",
      "D": "Amiodaron intravenös zur Stabilisierung der Herzfrequenz, Digoxin kann weiterlaufen"
    },
    "answer": "B",
    "explanation": "Bei akuter oder chronischer Digoxinvergiftung mit Rhythmusstörungen und Hyperkaliämie sind Fab-Fragmente das spezifische Antidot. Atropin lindert nur die Bradykardie, Calcium gilt bei Digitalisvergiftung als riskant.",
    "id": 432
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Warum erhöht eine Hypokaliämie das Risiko einer Digitalisintoxikation?",
    "options": {
      "A": "Kaliummangel steigert die Proteinbindung von Digoxin und verlängert dessen Halbwertszeit im Blut",
      "B": "Bei Kaliummangel verschiebt sich Kalium in die Zellen und schwächt dadurch die Digoxinwirkung ab",
      "C": "Digitalis und Kalium konkurrieren an der Na-K-ATPase, bei Kaliummangel bindet Digitalis stärker",
      "D": "Kaliummangel aktiviert den hepatischen Abbau von Digoxin und verhindert die renale Elimination"
    },
    "answer": "C",
    "explanation": "Digitalis hemmt die Na-K-ATPase am Kaliumbindungsplatz. Fehlt Kalium im Serum, besetzt Digitalis den Platz leichter und die Wirkung nimmt zu. Deshalb ist die Kaliumkontrolle unter Digoxin wichtig.",
    "id": 433
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welcher EKG-Befund passt zu einer Digitalisintoxikation?",
    "options": {
      "A": "Hohe, spitze T-Wellen mit verbreitertem QRS-Komplex als Leitbefund einer Hyperkaliämie",
      "B": "ST-Hebungen in allen Ableitungen zusammen mit einer PR-Senkung",
      "C": "Eine Deltawelle mit verkürzter PQ-Zeit und Tachykardie",
      "D": "Ventrikuläre Extrasystolen im Bigeminus oder AV-Blockierungen, auch eine Vorhoftachykardie mit Block"
    },
    "answer": "D",
    "explanation": "Digitalis kann nahezu jede Rhythmusstörung auslösen. Typisch sind Kammerextrasystolen im Bigeminus, AV-Blockierungen und Vorhoftachykardie mit Block. Hohe T-Wellen sprechen für Hyperkaliämie, die Deltawelle für ein WPW-Syndrom.",
    "id": 434
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Landwirt wird nach Kontakt mit einem Insektizid mit Miosis, Hypersalivation, Bradykardie und Bronchorrhoe eingeliefert. Welches Antidot ist das Mittel der ersten Wahl?",
    "options": {
      "A": "Physostigmin intravenös, um die Acetylcholinesterase wieder zu aktivieren",
      "B": "Atropin intravenös in steigender Dosis bis die Bronchialsekretion abnimmt",
      "C": "Naloxon intravenös wegen der drohenden Atemdepression",
      "D": "Hydroxocobalamin intravenös zur Bindung des Insektizids"
    },
    "answer": "B",
    "explanation": "Das Bild ist ein cholinerges Syndrom durch Organophosphate. Atropin blockiert die muskarinergen Rezeptoren, dosiert wird nach der Bronchialsekretion. Physostigmin hemmt die Cholinesterase und würde die Lage verschlechtern.",
    "id": 435
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Maßnahme ergänzt bei einer Organophosphatvergiftung die Atropingabe, wenn sie früh erfolgt?",
    "options": {
      "A": "Obidoxim oder Pralidoxim als Reaktivator der Acetylcholinesterase",
      "B": "Fomepizol als Hemmer der Alkoholdehydrogenase zur Verhinderung toxischer Metabolite",
      "C": "Glukagon zur Steigerung der Herzfrequenz",
      "D": "Neostigmin zur Verstärkung der cholinergen Übertragung"
    },
    "answer": "A",
    "explanation": "Oxime lösen das Organophosphat vom Enzym, bevor die Bindung irreversibel wird (Alterung). Sie sind deshalb früh wirksam. Neostigmin würde die cholinerge Wirkung verstärken, Fomepizol und Glukagon haben keine Rolle.",
    "id": 436
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Nach einer Amitriptylin-Überdosierung zeigt eine Patientin Tachykardie, trockene Haut und weite Pupillen. Das EKG zeigt einen QRS-Komplex von 140 ms. Was ist indiziert?",
    "options": {
      "A": "Physostigmin intravenös, um die anticholinergen Symptome zu beseitigen",
      "B": "Natriumbikarbonat intravenös zur Behandlung der QRS-Verbreiterung",
      "C": "Amiodaron intravenös zur Rhythmuskontrolle der Tachykardie",
      "D": "Flumazenil intravenös zur Antagonisierung der Sedierung"
    },
    "answer": "B",
    "explanation": "Trizyklika blockieren Natriumkanäle, der QRS wird breit. Natriumbikarbonat gibt Natrium und hebt den pH, was die Blockade abschwächt. Physostigmin kann Krämpfe auslösen, Amiodaron verlängert zusätzlich das QT-Intervall.",
    "id": 437
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welches Mittel wird bei schwerer Betablockerintoxikation mit Bradykardie und Schock eingesetzt?",
    "options": {
      "A": "Glukagon intravenös, das den Betarezeptor umgeht und den cAMP-Spiegel in der Herzmuskelzelle anhebt",
      "B": "Adenosin intravenös zur Beschleunigung der AV-Überleitung",
      "C": "Digitalis-Antitoxin zur Bindung des Betablockers im Blut",
      "D": "Physostigmin zur Steigerung der Herzfrequenz über Cholinesterasehemmung im Herzmuskel"
    },
    "answer": "A",
    "explanation": "Glukagon wirkt über einen eigenen Rezeptor und steigert cAMP ohne den blockierten Betarezeptor. Adenosin würde die Überleitung weiter bremsen. Die anderen Substanzen haben keinen Bezug zu Betablockern.",
    "id": 438
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient hat zur Selbsttötung Verapamil eingenommen und ist hypotensiv und bradykard. Welche Therapie gehört neben Katecholaminen zum Konzept?",
    "options": {
      "A": "Calciumchlorid oder Calciumgluconat intravenös, später hochdosiert Insulin mit Glukose",
      "B": "Magnesiumsulfat intravenös zur Dämpfung der Reizleitung und zur Stabilisierung des Herzrhythmus",
      "C": "Kaliumchlorid intravenös zum Ausgleich der Hypokaliämie",
      "D": "Natriumbikarbonat intravenös zur Alkalisierung des Blutes"
    },
    "answer": "A",
    "explanation": "Calcium überwindet den Kanalblock am Calciumkanal. Bei schwerem Schock wird zusätzlich hochdosiert Insulin eingesetzt. Magnesium würde die Kanäle weiter blockieren.",
    "id": 439
  },
  {
    "domain": "intoxikation_notfall",
    "question": "In welcher Situation ist die Gabe von Aktivkohle sinnvoll?",
    "options": {
      "A": "Bei einem bewusstlosen, nicht intubierten Patienten nach einer Mischintoxikation mit Tabletten",
      "B": "Bei einem Patienten mit Laugenverätzung, um die Lauge im Magen zu binden und zu neutralisieren",
      "C": "Bei einem Patienten mit Lithiumintoxikation, um die weitere Aufnahme zu verhindern",
      "D": "Bei einem wachen Patienten mit geschütztem Atemweg nach früher Einnahme von Carbamazepin-Tabletten"
    },
    "answer": "D",
    "explanation": "Aktivkohle bindet viele Substanzen im Darm, wenn sie früh (etwa in der ersten Stunde) gegeben wird und der Atemweg geschützt ist. Bei Bewusstlosigkeit besteht Aspirationsgefahr, Laugen und Lithium werden schlecht gebunden.",
    "id": 440
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Bei welcher Gruppe von Substanzen bindet Aktivkohle schlecht und ist daher nicht sinnvoll?",
    "options": {
      "A": "Paracetamol, Carbamazepin und Digoxin",
      "B": "Trizyklische Antidepressiva und Phenobarbital",
      "C": "Theophyllin, Chinin und Salicylate",
      "D": "Lithium, Eisen und Alkohole"
    },
    "answer": "D",
    "explanation": "Kleine polare Stoffe wie Alkohole, Metallionen wie Lithium und Eisen sowie Säuren und Laugen haften kaum an Kohle. Die anderen genannten Gruppen werden gut gebunden.",
    "id": 441
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Aussage zur primären Giftelimination ist richtig?",
    "options": {
      "A": "Das Auslösen von Erbrechen mit Ipecac wird nicht mehr empfohlen und kann schaden",
      "B": "Eine Magenspülung gehört bei jeder Intoxikation in den ersten sechs Stunden zur Standardtherapie",
      "C": "Salzwasser zum Erbrechen ist bei Kindern eine sichere Erstmaßnahme zu Hause",
      "D": "Abführmittel ersetzen die Aktivkohle bei den meisten Substanzen und sind daher vorzuziehen"
    },
    "answer": "A",
    "explanation": "Ipecac und Salzwasser werden nicht mehr empfohlen, Salzwasser kann sogar zu einer Hypernatriämie führen. Eine Magenspülung ist nur selten bei lebensbedrohlicher Dosis kurz nach Einnahme erwogen.",
    "id": 442
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Kleinkind hat Rohrreiniger (Lauge) getrunken. Was ist richtig?",
    "options": {
      "A": "Kein Erbrechen auslösen, Mund ausspülen, Giftinformationszentrum rufen, Endoskopie planen",
      "B": "Erbrechen auslösen, damit die Lauge rasch aus dem Magen entfernt wird",
      "C": "Aktivkohle geben, um die Lauge im Magen zu binden und zu neutralisieren",
      "D": "Essigwasser trinken lassen, um die Lauge zu neutralisieren und die Verätzung zu begrenzen"
    },
    "answer": "A",
    "explanation": "Bei Ätzmitteln wird erneutes Passieren der Speiseröhre vermieden. Neutralisationsversuche erzeugen Wärme, Kohle bindet Laugen nicht und erschwert die Endoskopie. Die Endoskopie beurteilt das Ausmaß der Verätzung.",
    "id": 443
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Kleinkind hat Lampenöl getrunken und hustet. Was ist das Hauptrisiko?",
    "options": {
      "A": "Ein akutes Leberversagen, deshalb wird sofort Acetylcystein gegeben",
      "B": "Eine Aspirationspneumonie, deshalb wird kein Erbrechen ausgelöst",
      "C": "Eine Hyperkaliämie, deshalb wird zuerst ein EKG abgeleitet",
      "D": "Ein Hirnödem, deshalb wird frühzeitig eine osmotische Therapie begonnen"
    },
    "answer": "B",
    "explanation": "Kohlenwasserstoffe haben niedrige Viskosität und gelangen leicht in die Lunge, wo sie eine chemische Pneumonie auslösen. Erbrechen würde diese Gefahr erhöhen.",
    "id": 444
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Kind hat Spülmittel getrunken und schäumt aus dem Mund. Was ist sinnvoll?",
    "options": {
      "A": "Entschäumer wie Simeticon geben und das Giftinformationszentrum einbeziehen",
      "B": "Hochdosiert Aktivkohle geben, um die Tenside zu binden",
      "C": "Erbrechen mit Salzwasser auslösen, damit der Schaum entfernt wird",
      "D": "Eine sofortige Magenspülung über eine Magensonde durchführen, um die Reste zu entfernen"
    },
    "answer": "A",
    "explanation": "Tenside sind meist wenig giftig, der Schaum kann aber aspiriert werden. Ein Entschäumer wirkt dagegen. Erbrechen und Spülung erhöhen das Aspirationsrisiko.",
    "id": 445
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient nach Aspirin-Überdosierung hat Tinnitus, Hyperventilation und Fieber. Was passt zur Situation?",
    "options": {
      "A": "Eine reine respiratorische Azidose, die mit Intubation und kontrollierter Hyperventilation behandelt wird, sowie Gabe von Bikarbonat",
      "B": "Eine reine metabolische Alkalose, die durch Ansäuerung des Urins behandelt wird",
      "C": "Eine Kombination aus respiratorischer Alkalose und metabolischer Azidose, mit Urinalkalisierung und bei schwerem Verlauf Hämodialyse",
      "D": "Eine reine Laktatazidose, die mit Fomepizol und Ethanol behandelt wird"
    },
    "answer": "C",
    "explanation": "Salicylate stimulieren das Atemzentrum und stören den Stoffwechsel, daher entsteht eine gemischte Störung. Alkalischer Urin beschleunigt die Ausscheidung. Intubation ohne Hyperventilation kann die Azidose gefährlich vertiefen.",
    "id": 446
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient unter Lithium hat nach Durchfall und Dehydratation Tremor, Ataxie und Verwirrtheit, der Spiegel liegt bei 2,8 mmol/l. Was gilt?",
    "options": {
      "A": "Aktivkohle ist das Mittel der Wahl, eine Dialyse bringt bei Lithium keinen Vorteil",
      "B": "Aktivkohle bindet Lithium nicht, es werden Natriumchlorid-Infusionen gegeben und bei hohem Spiegel eine Hämodialyse erwogen",
      "C": "Forcierte Diurese mit Furosemid beschleunigt die Ausscheidung deutlich und genügt als Therapie bei erhöhtem Spiegel",
      "D": "Ein Thiaziddiuretikum senkt den Spiegel rasch und sollte zusätzlich gegeben werden"
    },
    "answer": "B",
    "explanation": "Lithium ist ein kleines Ion, das Kohle nicht bindet, aber gut dialysierbar ist. Volumen mit NaCl fördert die renale Ausscheidung. Thiazide und Dehydratation erhöhen den Spiegel.",
    "id": 447
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient unter Sertralin erhält zusätzlich Tramadol und entwickelt Unruhe, Klonus, Hyperreflexie, Fieber von 39,5 Grad und Durchfall. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Auslöser absetzen, Benzodiazepine und Kühlung einsetzen, bei Bedarf Cyproheptadin",
      "B": "Haloperidol zur Beruhigung geben und die Medikation fortführen",
      "C": "Dantrolen als Mittel der ersten Wahl geben und die auslösende Medikation unverändert weiter einnehmen lassen",
      "D": "Bromocriptin geben und die Dosis von Sertralin erhöhen"
    },
    "answer": "A",
    "explanation": "Es handelt sich um ein Serotoninsyndrom. Wichtig sind Absetzen der Auslöser, Sedierung mit Benzodiazepinen und Kühlung, bei schwerem Verlauf Cyproheptadin. Bromocriptin kann das Syndrom verstärken, Neuroleptika sind nicht Mittel der Wahl.",
    "id": 448
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Mann hat Kokain konsumiert und zeigt Agitation, Blutdruck 190/110 mmHg, Puls 140 und Brustschmerz. Welche Wirkstoffgruppe wird initial bevorzugt?",
    "options": {
      "A": "Benzodiazepine, bei Bedarf ergänzt durch Nitrate",
      "B": "Betablocker zur Senkung der Herzfrequenz und des Blutdrucks",
      "C": "Haloperidol zur Beruhigung und Verhinderung einer Psychose",
      "D": "Naloxon zur Antagonisierung der Kokainwirkung"
    },
    "answer": "A",
    "explanation": "Bei sympathomimetischer Vergiftung dämpfen Benzodiazepine Unruhe, Tachykardie und Blutdruck. Betablocker können bei Kokain eine unopponierte Alphawirkung und Koronarspasmen auslösen.",
    "id": 449
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient nach Einnahme atropinhaltiger Beeren ist heiß, rot, trocken, hat weite Pupillen und ein Delir. Welches Antidot kommt bei schwerer Ausprägung infrage?",
    "options": {
      "A": "Neostigmin intravenös, weil es die Acetylcholinesterase im Gehirn hemmt",
      "B": "Atropin intravenös in niedriger Dosis zur Beruhigung",
      "C": "Glukagon intravenös als Gegenspieler des Atropins",
      "D": "Physostigmin langsam intravenös unter EKG-Überwachung"
    },
    "answer": "D",
    "explanation": "Physostigmin passiert die Blut-Hirn-Schranke und hemmt die Cholinesterase, sodass Acetylcholin ansteigt. Neostigmin erreicht das Gehirn nicht, Atropin würde die Vergiftung verstärken.",
    "id": 450
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Nach einem Wohnungsbrand ist ein Patient bewusstlos, Laktat 12 mmol/l, Rauchgasexposition. Welches Antidot kommt zusätzlich zum Sauerstoff in Betracht?",
    "options": {
      "A": "Methylenblau 2 mg/kg intravenös bei Verdacht auf CO-Vergiftung",
      "B": "Fomepizol 15 mg/kg intravenös bei Verdacht auf Alkoholvergiftung",
      "C": "Hydroxocobalamin 5 g intravenös bei Verdacht auf Cyanidvergiftung",
      "D": "Naloxon 0,4 mg intravenös, wiederholt, bei Verdacht auf Opioidüberdosierung mit Atemdepression"
    },
    "answer": "C",
    "explanation": "Bei Rauchgas kann Cyanid freigesetzt werden. Hohes Laktat und Bewusstlosigkeit sprechen dafür. Hydroxocobalamin bindet Cyanid zu Cyanocobalamin. Methylenblau dient der Methämoglobinämie.",
    "id": 451
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient hat nach Einnahme von Dapson eine Zyanose, die Sättigung liegt bei 85 Prozent trotz Sauerstoff, das Blut ist schokoladenbraun. Welches Antidot ist angezeigt?",
    "options": {
      "A": "Hydroxocobalamin intravenös",
      "B": "Acetylcystein intravenös",
      "C": "Methylenblau intravenös",
      "D": "Protamin intravenös"
    },
    "answer": "C",
    "explanation": "Dapson kann Methämoglobin bilden, das keinen Sauerstoff transportiert. Methylenblau reduziert Methämoglobin zu Hämoglobin. Die anderen Mittel sind Antidote anderer Gifte.",
    "id": 452
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Kleinkind hat 30 Eisentabletten seiner Mutter geschluckt und erbricht blutig. Welches Antidot kommt infrage?",
    "options": {
      "A": "Deferoxamin",
      "B": "Dimercaprol",
      "C": "Acetylcystein",
      "D": "Pyridoxin"
    },
    "answer": "A",
    "explanation": "Deferoxamin bindet dreiwertiges Eisen und fördert die Ausscheidung. Aktivkohle bindet Eisen schlecht. Dimercaprol gehört zu Arsen und Blei, Acetylcystein zu Paracetamol und Pyridoxin zu Isoniazid.",
    "id": 453
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Nach einer Überdosis des Tuberkulosemittels Isoniazid tritt ein Krampfanfall auf. Was ist besonders wirksam?",
    "options": {
      "A": "Phenytoin als Mittel der ersten Wahl zur Unterdrückung der Krampfaktivität",
      "B": "Pyridoxin (Vitamin B6) hochdosiert zusammen mit Benzodiazepinen",
      "C": "Thiamin hochdosiert als spezifisches Antidot",
      "D": "Flumazenil zur Aufhebung der Krampfneigung"
    },
    "answer": "B",
    "explanation": "Isoniazid hemmt die Bildung von GABA durch Mangel an aktivem Vitamin B6. Pyridoxin stellt die Synthese wieder her, Benzodiazepine wirken zusätzlich. Phenytoin ist bei diesem Krampf wenig wirksam.",
    "id": 454
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Zuordnung von Gift und Antidot ist richtig?",
    "options": {
      "A": "Heparin und Protamin",
      "B": "Methanol und Acetylcystein",
      "C": "Benzodiazepine und Naloxon",
      "D": "Cyanid und Atropin"
    },
    "answer": "A",
    "explanation": "Protamin bindet Heparin und neutralisiert dessen Wirkung. Acetylcystein gehört zu Paracetamol, Naloxon zu Opioiden, Atropin zu Organophosphaten.",
    "id": 455
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Zuordnung von Gift und Antidot ist falsch?",
    "options": {
      "A": "Paracetamol und Acetylcystein",
      "B": "Opioide und Flumazenil",
      "C": "Digoxin und Fab-Antikörperfragmente",
      "D": "Organophosphate und Atropin"
    },
    "answer": "B",
    "explanation": "Flumazenil antagonisiert Benzodiazepine, nicht Opioide. Gegen Opioide wird Naloxon eingesetzt. Die anderen drei Zuordnungen sind korrekt.",
    "id": 456
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient unter hochdosiertem Methotrexat bekommt eine Mukositis und eine Panzytopenie. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Folsäure in der üblichen Dosis von 5 mg einmal pro Woche als alleinige Maßnahme",
      "B": "Vitamin K intravenös zur Behandlung der Blutungsneigung",
      "C": "Folinsäure (Calciumfolinat), bei Niereninsuffizienz zusätzlich Glucarpidase",
      "D": "Acetylcystein intravenös zum Schutz von Leber und Nieren"
    },
    "answer": "C",
    "explanation": "Folinsäure umgeht die gehemmte Dihydrofolatreduktase und rettet gesunde Zellen. Glucarpidase baut Methotrexat ab. Die übliche Folsäuredosis reicht dafür nicht aus.",
    "id": 457
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Mann (80 kg, Verteilungsfaktor r = 0,7) trinkt innerhalb kurzer Zeit einen Liter Bier mit 5 Volumenprozent Alkohol. Der Alkoholgehalt beträgt etwa 40 g. Wie hoch ist die maximale Blutalkoholkonzentration nach Widmark, ohne Resorptionsverlust?",
    "options": {
      "A": "Etwa 0,07 Promille",
      "B": "Etwa 1,4 Promille",
      "C": "Etwa 0,7 Promille",
      "D": "Etwa 2,0 Promille"
    },
    "answer": "C",
    "explanation": "Promille gleich Alkoholmenge in Gramm geteilt durch Körpergewicht mal r, also 40 geteilt durch 56, etwa 0,71 Promille. Die anderen Werte entstehen durch Rechenfehler.",
    "id": 458
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein chronisch alkoholabhängiger Patient ist verwirrt, der Blutzucker liegt bei 30 mg/dl. Welche Reihenfolge ist richtig?",
    "options": {
      "A": "Zuerst Glukose geben, Thiamin kann später am nächsten Tag folgen",
      "B": "Glukose geben und Thiamin oral verordnen, da Thiamin bei Alkoholikern oral ausreichend aufgenommen wird",
      "C": "Thiamin erst geben, wenn der Blutzucker über 24 Stunden normal geblieben ist",
      "D": "Thiamin intravenös geben und Glukose gleichzeitig oder unmittelbar danach"
    },
    "answer": "D",
    "explanation": "Glukose kann bei Thiaminmangel eine Wernicke-Enzephalopathie auslösen oder verschlimmern. Deshalb wird Thiamin vor oder zusammen mit Glukose gegeben. Eine orale Gabe ist bei Mangelernährung unzuverlässig.",
    "id": 459
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine ältere Patientin unter Glibenclamid hat wiederholt schwere Hypoglykämien, die auf Glukose nur kurz ansprechen. Was ist zusätzlich sinnvoll?",
    "options": {
      "A": "Wiederholte Gabe von Glukagon als Dauertherapie, da es bei Sulfonylharnstoffen besonders gut wirkt",
      "B": "Octreotid, weil Glukose die Insulinfreisetzung erneut anregt, und eine Überwachung über viele Stunden",
      "C": "Entlassung nach Normalisierung des Blutzuckers, da die Hypoglykämie dann beendet ist",
      "D": "Hydrocortison hochdosiert zur Senkung der Insulinfreisetzung"
    },
    "answer": "B",
    "explanation": "Sulfonylharnstoffe setzen Insulin frei, Glukose fördert dies zusätzlich. Octreotid hemmt die Freisetzung. Wegen der langen Wirkdauer ist eine Überwachung nötig. Glukagon stimuliert ebenfalls Insulin und ist weniger geeignet.",
    "id": 460
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Diabetikerin ist bewusstlos, ein venöser Zugang gelingt nicht. Was ist richtig?",
    "options": {
      "A": "Zuckerlösung oral einflößen, damit die Glukose rasch aufgenommen wird, und abwarten",
      "B": "1 mg Glukagon intramuskulär oder subkutan, stabile Seitenlage und Rettungsdienst alarmieren",
      "C": "Insulin subkutan geben, um die Stoffwechsellage zu stabilisieren",
      "D": "Abwarten, bis die Patientin spontan aufwacht, und dann Glukose geben"
    },
    "answer": "B",
    "explanation": "Bei Bewusstlosigkeit besteht Aspirationsgefahr, orale Gabe ist verboten. Glukagon i.m. oder s.c. hebt den Blutzucker, bis ein Zugang für Glukose möglich ist. Insulin würde die Lage verschlechtern.",
    "id": 461
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein 75 kg schwerer Mann entwickelt nach einem Wespenstich Urtikaria, Stridor und Hypotonie (70/40 mmHg). Was ist die wichtigste Erstmaßnahme?",
    "options": {
      "A": "0,5 mg Adrenalin subkutan an den Oberarm, damit die Wirkung langsamer einsetzt",
      "B": "250 mg Prednisolon intravenös als Mittel der ersten Wahl",
      "C": "0,5 mg Adrenalin intramuskulär an die Außenseite des Oberschenkels",
      "D": "1 mg Adrenalin unverdünnt als intravenöser Bolus"
    },
    "answer": "C",
    "explanation": "Adrenalin i.m. ist die lebensrettende Erstmaßnahme bei Anaphylaxie. Steroide und Antihistaminika wirken zu spät. Unverdünntes intravenöses Adrenalin ist ohne Monitor gefährlich.",
    "id": 462
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein 20 kg schweres Kind erhält bei Anaphylaxie 0,01 mg/kg Adrenalin intramuskulär. Die Lösung enthält 1 mg/ml. Wie viel wird aufgezogen?",
    "options": {
      "A": "2 ml",
      "B": "0,02 ml",
      "C": "0,5 ml",
      "D": "0,2 ml"
    },
    "answer": "D",
    "explanation": "0,01 mg/kg mal 20 kg ergibt 0,2 mg. Bei 1 mg/ml sind das 0,2 ml. Ein Zehnerfehler ergäbe 2 ml oder 0,02 ml, die man ebenfalls schnell falsch rechnen kann.",
    "id": 463
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Aussage zur Nachbeobachtung nach einer Anaphylaxie trifft zu?",
    "options": {
      "A": "Nach Rückgang der Symptome kann der Patient sofort entlassen werden, da ein zweiter Verlauf nicht vorkommt",
      "B": "Steroide verhindern einen zweiten Verlauf, deshalb ist keine Beobachtung nötig",
      "C": "Eine Nachbeobachtung ist bei Erwachsenen nicht erforderlich, wenn Adrenalin gewirkt hat",
      "D": "Es können biphasische Verläufe auftreten, daher ist eine Überwachung über mehrere Stunden nötig, bei schwerer Reaktion länger"
    },
    "answer": "D",
    "explanation": "Nach Stunden kann die Reaktion erneut aufflammen. Deshalb wird nach Adrenalin beobachtet, bei Risikofaktoren länger. Steroide verhindern den zweiten Verlauf nicht zuverlässig.",
    "id": 464
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein anaphylaktischer Patient ist hypoton und hat Luftnot. Welche Lagerung ist richtig?",
    "options": {
      "A": "Aufrecht sitzend, auch bei ausgeprägter Hypotonie, damit die Atmung erleichtert wird und der Patient ruhig bleibt",
      "B": "Bei Kreislaufproblemen flach mit angehobenen Beinen, bei Luftnot sitzend, bei Bewusstlosigkeit in stabiler Seitenlage",
      "C": "Aufrecht stehend, damit der Kreislauf durch den Schwerkrafteffekt aktiviert wird",
      "D": "Kopftieflage bei Luftnot, damit der Schleim abfließen kann"
    },
    "answer": "B",
    "explanation": "Die Lagerung richtet sich nach dem führenden Problem. Bei Schock helfen flache Lage und erhöhte Beine, bei Atemnot ist sitzende Position besser, bei Bewusstlosigkeit Seitenlage. Plötzliches Aufstehen kann einen Kreislaufstillstand auslösen.",
    "id": 465
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Kompressionstiefe und -frequenz empfiehlt der ERC bei der Reanimation Erwachsener?",
    "options": {
      "A": "Etwa 4 bis 5 cm tief mit 80 bis 100 Kompressionen pro Minute",
      "B": "Etwa 5 bis 6 cm tief mit 100 bis 120 Kompressionen pro Minute",
      "C": "Etwa 6 bis 8 cm tief mit 120 bis 140 Kompressionen pro Minute",
      "D": "Etwa 3 bis 4 cm tief mit 100 bis 120 Kompressionen pro Minute"
    },
    "answer": "B",
    "explanation": "Die ERC-Leitlinie nennt 5 bis 6 cm Tiefe und 100 bis 120 pro Minute. Zu flache oder zu langsame Kompressionen reduzieren die Perfusion, zu tiefe erhöhen das Verletzungsrisiko.",
    "id": 466
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Bei einem Patienten liegt Kammerflimmern vor, die ersten beiden Schocks waren erfolglos. Wann werden Adrenalin und Amiodaron gegeben?",
    "options": {
      "A": "Nach dem ersten Schock, Adrenalin 1 mg und Lidocain",
      "B": "Vor dem ersten Schock Adrenalin 1 mg zusammen mit Atropin 3 mg als Bolus intravenös",
      "C": "Nach dem dritten erfolglosen Schock, Adrenalin 1 mg und Amiodaron 300 mg",
      "D": "Nach dem fünften Schock, Adrenalin 0,1 mg und Amiodaron 150 mg"
    },
    "answer": "C",
    "explanation": "Beim schockbaren Rhythmus werden Adrenalin 1 mg und Amiodaron 300 mg nach dem dritten Schock gegeben, Adrenalin dann alle 3 bis 5 Minuten. Atropin ist im Algorithmus nicht vorgesehen.",
    "id": 467
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Bei einem Reanimationspatienten zeigt der Monitor eine Asystolie. Was ist richtig?",
    "options": {
      "A": "Defibrillation mit 200 Joule, danach Adrenalin 1 mg",
      "B": "Adrenalin 1 mg sobald wie möglich intravenös oder intraossär, danach alle 3 bis 5 Minuten, ohne Defibrillation",
      "C": "Atropin 3 mg als Bolus, Adrenalin erst nach zehn Minuten",
      "D": "Amiodaron 300 mg als erste Maßnahme, danach Kompressionen und eine Defibrillation nach zwei Minuten"
    },
    "answer": "B",
    "explanation": "Asystolie ist nicht schockbar. Beim nicht schockbaren Rhythmus wird Adrenalin so früh wie möglich gegeben, dazu qualitativ gute Herzdruckmassage. Eine Defibrillation hilft nicht.",
    "id": 468
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche reversible Ursache eines Kreislaufstillstands ist mit Intoxikationen gemeint, und wie werden sie zusammengefasst?",
    "options": {
      "A": "Toxine gehören zu den vier H: Hypoxie, Hypovolämie, Hypo- oder Hyperkaliämie und Hypothermie",
      "B": "Toxine gehören zu den drei P der Reanimation: Puls, Pumpe und Pharmakologie",
      "C": "Toxine werden zu den Schockformen gerechnet und nicht zu den reversiblen Ursachen",
      "D": "Toxine gehören zu den vier T: Tamponade, Spannungspneumothorax, Thrombose und Toxine"
    },
    "answer": "D",
    "explanation": "Der ERC fasst die reversiblen Ursachen in vier H und vier T zusammen. Zu den T gehören Tamponade, Tension-Pneumothorax, Thrombose und Toxine.",
    "id": 469
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Was muss beim Anruf im Giftinformationszentrum möglichst angegeben werden?",
    "options": {
      "A": "Name und Adresse des Patienten sowie der Versicherungsstatus, damit die Abrechnung erfolgen kann",
      "B": "Die Station und der Name des zuständigen Oberarztes, alles Weitere klärt das Zentrum",
      "C": "Die Vorerkrankungen der letzten fünf Jahre, Angaben zur Substanz sind zunächst zweitrangig",
      "D": "Substanz, Menge, Zeitpunkt, Alter und Gewicht der Person sowie Symptome"
    },
    "answer": "D",
    "explanation": "Für die Risikobewertung zählen Substanz, Menge, Zeit, Alter, Gewicht und Symptome. Personaldaten und Abrechnung spielen für die Beratung keine Rolle.",
    "id": 470
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Familie isst selbst gesammelte Pilze. Nach etwa 10 Stunden beginnen heftige Durchfälle und Erbrechen. Woran muss man denken und wie handelt man?",
    "options": {
      "A": "Fliegenpilz mit Muscimol, Beobachtung zu Hause, da die Beschwerden binnen zwei Stunden abklingen",
      "B": "Knollenblätterpilz mit Amatoxin, Aufnahme sofort, Giftinformationszentrum, Aktivkohle, Silibinin und Leberüberwachung",
      "C": "Pantherpilz mit Muscarin, Atropin als Dauertherapie und Entlassung am nächsten Tag",
      "D": "Harmlose Magenverstimmung, da späte Beschwerden nach mehr als sechs Stunden gegen eine Vergiftung sprechen"
    },
    "answer": "B",
    "explanation": "Eine Latenz von mehr als 6 Stunden deutet auf Amatoxine. Die Leber wird geschädigt, deshalb ist früher Kontakt zum Zentrum und stationäre Überwachung wichtig. Frühe Beschwerden sind eher für harmlosere Pilze typisch.",
    "id": 471
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Befundkombination passt zu einem cholinergen Toxidrom?",
    "options": {
      "A": "Mydriasis, Tachykardie, trockene Haut und Harnverhalt mit Hyperthermie und Delir",
      "B": "Miosis, Bradykardie, Speichelfluss, Bronchorrhoe und Faszikulationen",
      "C": "Mydriasis, Hypertonie, Schwitzen und Agitation",
      "D": "Miosis, Atemdepression und Koma ohne vermehrte Sekretion"
    },
    "answer": "B",
    "explanation": "Das cholinerge Syndrom zeigt vermehrte Sekretion und Bradykardie, etwa nach Organophosphaten. Mydriasis mit trockener Haut ist anticholinerg, Mydriasis mit Schwitzen sympathomimetisch, Miosis ohne Sekretion opioidtypisch.",
    "id": 472
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine junge Frau liegt nach einem Discobesuch bewusstlos mit einer Atemfrequenz von 8 pro Minute und erwacht nach etwa zwei Stunden abrupt. Woran ist am ehesten zu denken?",
    "options": {
      "A": "Opioidüberdosierung, bei der Naloxon über viele Stunden fortlaufend nötig bleibt",
      "B": "Methanolvergiftung, bei der nach zwei Stunden bereits eine Sehstörung auftritt",
      "C": "GHB-Intoxikation, supportive Therapie genügt, plötzliches Erwachen ist typisch",
      "D": "Benzodiazepinvergiftung, bei der das Erwachen ohne Flumazenil nicht zu erwarten ist"
    },
    "answer": "C",
    "explanation": "GHB führt zu Koma mit Bradypnoe und oft abruptem Erwachen nach wenigen Stunden. Eine spezifische Therapie gibt es nicht, Überwachung und Atemwegssicherung reichen. Methanol wirkt viel später.",
    "id": 473
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Welche Gruppe von Giften ist gut dialysierbar?",
    "options": {
      "A": "Digoxin, Trizyklika, Benzodiazepine und Opioide",
      "B": "Organophosphate, Cyanid, Kohlenmonoxid und Nitrite",
      "C": "Calciumantagonisten, Betablocker, Neuroleptika und Antihistaminika",
      "D": "Methanol, Ethylenglykol, Lithium und Salicylate"
    },
    "answer": "D",
    "explanation": "Gut dialysierbar sind niedermolekulare Stoffe mit kleinem Verteilungsvolumen und geringer Eiweißbindung. Dazu gehören die genannten Alkohole, Lithium und Salicylate. Die übrigen Gruppen sind stark gebunden oder verteilen sich im Gewebe.",
    "id": 474
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein alkoholkranker Patient nimmt seit drei Tagen 6 g Paracetamol täglich wegen Zahnschmerzen. Seine Transaminasen sind erhöht. Was gilt?",
    "options": {
      "A": "Das Nomogramm gilt unverändert, behandelt wird bei einem Spiegel oberhalb der Behandlungslinie",
      "B": "Eine Therapie ist nicht nötig, da über mehrere Tage verteilte Dosen ungefährlich sind",
      "C": "Es wird Vitamin K gegeben, um die Gerinnungsstörung zu behandeln",
      "D": "Das Nomogramm ist bei wiederholter Einnahme nicht anwendbar, Acetylcystein wird nach Klinik und Laborwerten gegeben"
    },
    "answer": "D",
    "explanation": "Bei wiederholter supratherapeutischer Einnahme (chronische Vergiftung) hilft das Nomogramm nicht. Alkohol und Mangelernährung senken die Toleranz. Acetylcystein richtet sich nach Spiegel, Transaminasen und INR.",
    "id": 475
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Wann ist Aktivkohle bei einer Paracetamolvergiftung sinnvoll?",
    "options": {
      "A": "Innerhalb etwa einer Stunde nach hoher Einnahme bei einem wachen Patienten mit geschütztem Atemweg",
      "B": "Nach zwölf Stunden, wenn die Transaminasen ansteigen und die Leberschädigung beginnt",
      "C": "Bei einem bewusstlosen, nicht intubierten Patienten, um die weitere Aufnahme der Tabletten zu stoppen",
      "D": "Anstelle von Acetylcystein, weil sie das Antidot ersetzen kann"
    },
    "answer": "A",
    "explanation": "Aktivkohle kann Paracetamol im Darm binden, wenn sie früh gegeben wird. Sie ergänzt, ersetzt aber das Antidot nicht. Nach vielen Stunden ist der größte Teil resorbiert.",
    "id": 476
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Eine Patientin mit Opioidüberdosis hat keinen venösen Zugang. Welche Möglichkeit besteht für Naloxon?",
    "options": {
      "A": "Die intravenöse Gabe, andere Wege sind unwirksam",
      "B": "Intranasale oder intramuskuläre Gabe, auch durch Laien möglich",
      "C": "Orale Gabe als Tablette mit schneller Wirkung",
      "D": "Rektale Gabe als Zäpfchen mit sofortigem Wirkungseintritt und hoher Bioverfügbarkeit"
    },
    "answer": "B",
    "explanation": "Naloxon wirkt auch intranasal oder intramuskulär und wird so von Laien und Rettungsdiensten eingesetzt. Oral wird es wegen des hohen First-Pass-Effekts kaum wirksam.",
    "id": 477
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Bei einem Kammerflimmern wird defibrilliert. Welche Aussage zur Defibrillation nach ERC ist richtig?",
    "options": {
      "A": "Biphasische Energie von mindestens 150 Joule, Pausen der Kompression so kurz wie möglich halten",
      "B": "Monophasisch mit 50 Joule, danach zwei Minuten Rhythmuskontrolle ohne Kompression",
      "C": "Biphasisch mit 360 Joule als Standardenergie für jeden Patienten",
      "D": "Eine Defibrillation erst nach drei Minuten Herzdruckmassage und anschließender Gabe von Adrenalin"
    },
    "answer": "A",
    "explanation": "Der ERC empfiehlt für biphasische Geräte mindestens 150 Joule und kurze Unterbrechungen der Kompressionen. 360 Joule gilt für monophasische Geräte, lange Pausen verschlechtern die Prognose.",
    "id": 478
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Ein Patient hat Alkohol und mehrere Tabletten Diazepam eingenommen, die Atemfrequenz beträgt 8 pro Minute. Was ist richtig?",
    "options": {
      "A": "Flumazenil beseitigt auch die Wirkung des Alkohols und stellt die Atmung wieder her, weitere Maßnahmen entfallen",
      "B": "Naloxon ist das Mittel der Wahl, da Alkohol und Benzodiazepine über Opioidrezeptoren wirken",
      "C": "Eine Beobachtung ohne Atemunterstützung genügt, da Alkohol die Atemdepression ausgleicht",
      "D": "Atemwegsmanagement und Beatmung stehen im Vordergrund, Flumazenil hilft beim Benzodiazepin-Anteil"
    },
    "answer": "D",
    "explanation": "Bei Mischintoxikationen wird symptomatisch behandelt, die Atmung zählt zuerst. Flumazenil antagonisiert nur Benzodiazepine, Alkohol bleibt unbeeinflusst. Beide Substanzen verstärken sich gegenseitig in ihrer atemdepressiven Wirkung.",
    "id": 479
  },
  {
    "domain": "intoxikation_notfall",
    "question": "Unter einer Acetylcystein-Infusion bekommt ein Patient Hautrötung und Urtikaria, der Blutdruck bleibt stabil. Was ist angemessen?",
    "options": {
      "A": "Das Antidot beenden, weil ein Nutzen bei Hautreaktion nicht mehr besteht",
      "B": "Infusion unterbrechen, Antihistaminikum geben und nach Abklingen mit geringerer Geschwindigkeit fortsetzen",
      "C": "Die Infusionsgeschwindigkeit erhöhen, damit die Dosis schneller abgeschlossen wird und die Reaktion abklingt",
      "D": "Sofort 0,5 mg Adrenalin intramuskulär geben und die Therapie beenden"
    },
    "answer": "B",
    "explanation": "Anaphylaktoide Reaktionen auf Acetylcystein entstehen oft durch zu schnelle Gabe. Bei leichter Reaktion wird kurz pausiert und langsamer fortgesetzt, da das Antidot lebenswichtig ist. Adrenalin ist nur bei schwerer Reaktion nötig.",
    "id": 480
  },
  {
    "domain": "urologie",
    "question": "Ein 14-jähriger Junge hat seit zwei Stunden plötzlich einsetzende Schmerzen im linken Hoden mit Übelkeit. Der Hoden steht hoch, der Kremasterreflex fehlt. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Sonographie mit Farbdoppler abwarten und bei unklarem Befund antibiotisch behandeln",
      "B": "Notfallmäßige operative Freilegung mit Detorquierung und Fixierung beider Hoden",
      "C": "Schmerzmittel geben, das Skrotum hochlagern und am nächsten Tag kontrollieren",
      "D": "Urinkultur abnehmen und wie bei einer Epididymitis antibiotisch therapieren"
    },
    "answer": "B",
    "explanation": "Klinik und Befund sprechen für eine Hodentorsion, bei der die Zeit bis zur Wiederherstellung der Durchblutung entscheidend ist. Weitere Diagnostik oder eine Antibiotikatherapie würde die Operation verzögern.",
    "id": 481
  },
  {
    "domain": "urologie",
    "question": "Bei einem Jungen mit Verdacht auf Hodentorsion ist die Beschwerdedauer bekannt. Warum ist Eile geboten?",
    "options": {
      "A": "Nach 12 bis 24 Stunden bleibt die Rettungsquote unverändert, solange der Schmerz anhält und der Hoden warm ist",
      "B": "Der Hoden übersteht eine Ischämie von 48 Stunden ohne Gewebeverlust",
      "C": "Die Hodenrettung gelingt in den ersten etwa sechs Stunden meist, danach sinkt die Chance rasch",
      "D": "Das Zeitfenster ist nach einer Stunde bereits endgültig geschlossen"
    },
    "answer": "C",
    "explanation": "Die Überlebensrate des Hodens fällt mit zunehmender Ischämiezeit, nach etwa sechs Stunden wird ein Verlust deutlich wahrscheinlicher. Dennoch wird auch später noch operiert, der Verdacht verlangt sofortiges Handeln.",
    "id": 482
  },
  {
    "domain": "urologie",
    "question": "Ein 22-jähriger Mann hat seit drei Tagen Schmerzen im Hoden. Welcher Befund spricht eher für eine Epididymitis als für eine Torsion?",
    "options": {
      "A": "Hochstand des Hodens in querer Lage bei fehlendem Kremasterreflex",
      "B": "Plötzlicher Beginn in der Nacht ohne Fieber und ohne Brennen beim Wasserlassen",
      "C": "Schmerzzunahme beim Anheben des Hodens (negatives Prehn-Zeichen) mit begleitendem Hochstand und querer Lage des Hodens",
      "D": "Linderung des Schmerzes beim Anheben des Hodens (positives Prehn-Zeichen) bei erhaltenem Kremasterreflex"
    },
    "answer": "D",
    "explanation": "Bei Epididymitis lindert das Anheben des Hodens den Schmerz, und der Kremasterreflex bleibt erhalten. Bei Torsion fehlt der Kremasterreflex und das Prehn-Zeichen ist negativ.",
    "id": 483
  },
  {
    "domain": "urologie",
    "question": "Ein 24-jähriger sexuell aktiver Mann hat seit drei Tagen Schmerz und Schwellung des Nebenhodens, Ausfluss aus der Harnröhre und Fieber von 38,2 Grad. Welche Therapie ist angemessen?",
    "options": {
      "A": "Cotrimoxazol als Monotherapie über drei Tage ohne Behandlung der Partnerin",
      "B": "Orale Fosfomycin-Einmalgabe und Wiedervorstellung nach einer Woche zur Kontrolle der Beschwerden und des Urins",
      "C": "Ceftriaxon intramuskulär plus Doxycyclin, Partnerin mitbehandeln, Schonung und Hochlagern des Skrotums",
      "D": "Sofortige Freilegung des Hodens ohne Antibiotikatherapie"
    },
    "answer": "C",
    "explanation": "Bei jungen sexuell aktiven Männern sind Chlamydien und Gonokokken die häufigsten Erreger, daher wird gegen beide behandelt und der Partner mitbehandelt. Eine Operation ist ohne Torsionsverdacht nicht erforderlich.",
    "id": 484
  },
  {
    "domain": "urologie",
    "question": "Ein 72-jähriger Mann mit BPH und Restharn hat eine schmerzhafte Nebenhodenschwellung. Welcher Erreger ist am wahrscheinlichsten?",
    "options": {
      "A": "Chlamydia trachomatis wie beim jungen Mann",
      "B": "Neisseria gonorrhoeae durch Ausbreitung beim Geschlechtsverkehr mit wechselnden Partnern",
      "C": "Mumpsvirus nach Kontakt mit einem Kind",
      "D": "Escherichia coli aus dem Harntrakt bei Obstruktion unterhalb der Blase"
    },
    "answer": "D",
    "explanation": "Bei älteren Männern mit Blasenentleerungsstörung entsteht die Epididymitis meist durch Darmkeime aus infiziertem Urin. Sexuell übertragbare Erreger sind bei jungen Männern führend.",
    "id": 485
  },
  {
    "domain": "urologie",
    "question": "Ein 68-jähriger Mann hat dreimal pro Nacht Harndrang, einen abgeschwächten Strahl, einen IPSS von 18, ein Prostatavolumen von 35 ml, PSA 1,8 ng/ml und 60 ml Restharn. Welche Initialtherapie passt?",
    "options": {
      "A": "Finasterid, da bei 35 ml Volumen die Prostataverkleinerung ausreicht",
      "B": "Alpha-1-Blocker wie Tamsulosin, der innerhalb von Tagen bis wenigen Wochen wirkt",
      "C": "Sofortige Prostataresektion, weil der IPSS über 15 Punkten liegt",
      "D": "Antibiotikatherapie über sechs Wochen wie bei chronischer Prostatitis"
    },
    "answer": "B",
    "explanation": "Alpha-Blocker erschlaffen die glatte Muskulatur im Blasenhals und wirken schnell. 5-Alpha-Reduktase-Hemmer helfen erst bei größeren Prostatae, und ein Eingriff ist bei leichter Obstruktion nicht erste Wahl.",
    "id": 486
  },
  {
    "domain": "urologie",
    "question": "Ein Patient nimmt seit zwölf Monaten Finasterid ein. Sein PSA beträgt 1,6 ng/ml. Wie bewerten Sie den Wert?",
    "options": {
      "A": "Der Wert ist etwa zu verdoppeln und entspricht dann etwa 3,2 ng/ml im Vergleich zu den Normalwerten",
      "B": "Der Wert ist normal, da Finasterid die Aussagekraft des PSA nicht beeinflusst und ohne Umrechnung verwendet werden kann",
      "C": "Der Wert ist zu halbieren und entspricht etwa 0,8 ng/ml",
      "D": "Der Wert ist unter Finasterid nicht verwertbar, daher wird PSA nicht mehr bestimmt"
    },
    "answer": "A",
    "explanation": "5-Alpha-Reduktase-Hemmer senken den PSA-Wert nach sechs bis zwölf Monaten um etwa die Hälfte. Zur Beurteilung wird der gemessene Wert verdoppelt.",
    "id": 487
  },
  {
    "domain": "urologie",
    "question": "Ein 70-jähriger Patient soll an einer Katarakt operiert werden und nimmt Tamsulosin. Welcher Hinweis ist wichtig?",
    "options": {
      "A": "Tamsulosin erhöht den Augeninnendruck und muss vor der Operation verdoppelt werden",
      "B": "Finasterid ruft Linsentrübungen hervor und sollte vor der Operation gewechselt werden",
      "C": "Alpha-Blocker haben keinen Einfluss auf Katarakt-Operationen und müssen dem Augenarzt nicht gemeldet werden",
      "D": "Alpha-Blocker können das Floppy-Iris-Syndrom auslösen, der Augenarzt soll informiert werden"
    },
    "answer": "D",
    "explanation": "Tamsulosin kann während der Katarakt-Operation eine schlaffe Iris verursachen. Der Operateur kann die Technik anpassen, wenn er davon weiß.",
    "id": 488
  },
  {
    "domain": "urologie",
    "question": "Ein 74-jähriger Mann hat seit zwölf Stunden keinen Urin gelassen, starke Unterbauchschmerzen und eine tastbare Blase. Sonographisch sind 900 ml in der Blase. Welche Maßnahme steht zuerst an?",
    "options": {
      "A": "Furosemid intravenös zur Anregung der Diurese und Kontrolle nach zwei Stunden",
      "B": "Blasenspülung mit Antibiotika und Verzicht auf einen Katheter",
      "C": "Transurethrale Einlage eines Dauerkatheters, danach Urinmenge, Elektrolyte und Kreatinin beobachten",
      "D": "Sofortige Prostataresektion in Narkose mit anschließender Katheterversorgung auf der Intensivstation für mehrere Tage"
    },
    "answer": "C",
    "explanation": "Beim akuten Harnverhalt wird die Blase zuerst entlastet, meist mit einem transurethralen Katheter. Diuretika oder Operationen lösen das Problem nicht.",
    "id": 489
  },
  {
    "domain": "urologie",
    "question": "Nach Entlastung eines Harnverhalts scheidet ein Patient 400 ml Urin pro Stunde aus. Wie bewerten und handeln Sie?",
    "options": {
      "A": "Zeichen eines Nierenversagens: Flüssigkeit streng einschränken",
      "B": "Der Katheter wird entfernt, da die Blase nun leer ist und eine Spontanmiktion möglich erscheint",
      "C": "Ein Diuretikum geben, um die Ausscheidung zu unterstützen",
      "D": "Postobstruktive Diurese: Flüssigkeit und Elektrolyte bilanzieren und bei Bedarf ersetzen"
    },
    "answer": "D",
    "explanation": "Nach Entlastung kann es durch Salz- und Wasserverlust zu einer starken Diurese kommen. Bilanzierung und Ersatz verhindern Exsikkose und Elektrolytstörungen.",
    "id": 490
  },
  {
    "domain": "urologie",
    "question": "Ein 76-jähriger Mann mit bekannter BPH entwickelt nach Beginn eines neuen Medikaments einen Harnverhalt. Welches Medikament kommt als Auslöser am ehesten infrage?",
    "options": {
      "A": "Oxybutynin als Anticholinergikum gegen Dranginkontinenz",
      "B": "Tamsulosin als Alpha-1-Blocker",
      "C": "Finasterid als 5-Alpha-Reduktase-Hemmer",
      "D": "Tadalafil als Phosphodiesterase-5-Hemmer zur Behandlung der Prostatabeschwerden"
    },
    "answer": "A",
    "explanation": "Anticholinergika hemmen die Blasenmuskulatur und können bei Obstruktion einen Harnverhalt auslösen. Die übrigen Mittel werden gerade zur Verbesserung der Blasenentleerung bei BPH eingesetzt.",
    "id": 491
  },
  {
    "domain": "urologie",
    "question": "Ein 58-jähriger Mann hat einen PSA-Wert von 6,2 ng/ml. Vor drei Tagen hatte er einen fieberhaften Harnwegsinfekt. Der Tastbefund ist unauffällig. Wie gehen Sie vor?",
    "options": {
      "A": "Sofortige Prostatabiopsie, da der PSA-Wert über 4 ng/ml liegt",
      "B": "Infekt abheilen lassen, PSA nach einigen Wochen wiederholen und danach über MRT oder Biopsie entscheiden",
      "C": "PSA ist durch den Infekt wertlos, deshalb wird auf weitere Kontrollen und Abklärung verzichtet, bis Beschwerden auftreten",
      "D": "Antiandrogene beginnen, bis der PSA-Wert unter 4 ng/ml sinkt"
    },
    "answer": "B",
    "explanation": "Entzündungen der Harnwege oder Prostata können PSA vorübergehend stark erhöhen. Die Kontrolle nach Abheilen vermeidet unnötige Biopsien.",
    "id": 492
  },
  {
    "domain": "urologie",
    "question": "Welche Konstellation erklärt einen PSA-Anstieg ohne Prostatakarzinom?",
    "options": {
      "A": "Beginn einer Therapie mit Finasterid vor einem Jahr",
      "B": "Entzündung der Prostata nach einem Katheterwechsel am Vortag",
      "C": "Einnahme von Tamsulosin seit sechs Monaten",
      "D": "Radikale Prostatektomie vor zwei Jahren"
    },
    "answer": "B",
    "explanation": "Mechanische Reizung und Entzündung der Prostata setzen PSA frei. Finasterid senkt den Wert, Tamsulosin beeinflusst ihn nicht, und nach Prostatektomie sollte PSA kaum nachweisbar sein.",
    "id": 493
  },
  {
    "domain": "urologie",
    "question": "Ein 70-jähriger Mann hat einen harten, höckerigen Knoten im rechten Prostatalappen, PSA 18 ng/ml und Rückenschmerzen. Welches Vorgehen ist angemessen?",
    "options": {
      "A": "Beobachtung mit PSA-Kontrolle in einem Jahr, da der Patient über 70 ist",
      "B": "MRT der Prostata mit gezielter Biopsie, danach Ausbreitungsdiagnostik",
      "C": "Sofortige Hormontherapie ohne Gewebesicherung",
      "D": "Transurethrale Resektion zur Diagnosesicherung des Knotens"
    },
    "answer": "B",
    "explanation": "Der Tastbefund und der hohe PSA-Wert sprechen für ein Prostatakarzinom, das vor einer Therapie histologisch gesichert werden muss. Bei Rückenschmerz wird auf Knochenmetastasen untersucht.",
    "id": 494
  },
  {
    "domain": "urologie",
    "question": "In der Prostatabiopsie wird ein Gleason-Score von 4+3=7 gefunden. Wie ordnen Sie das ein?",
    "options": {
      "A": "ISUP-Grad 3, mittleres Risiko, wobei das Muster 4 überwiegt",
      "B": "ISUP-Grad 2, weil die Summe sieben beträgt",
      "C": "ISUP-Grad 1, niedriges Risiko und geeignet für Beobachtung ohne Therapie",
      "D": "ISUP-Grad 5 mit höchstem Risiko"
    },
    "answer": "A",
    "explanation": "Gleason 3+4 entspricht ISUP-Grad 2, Gleason 4+3 entspricht ISUP-Grad 3, weil das höhergradige Muster überwiegt. Die Reihenfolge der Zahlen ist also wichtig.",
    "id": 495
  },
  {
    "domain": "urologie",
    "question": "Welche Art von Knochenmetastasen ist beim Prostatakarzinom typisch?",
    "options": {
      "A": "Überwiegend osteoblastisch (sklerotisch) in Wirbelsäule und Becken",
      "B": "Überwiegend osteolytisch ohne Knochenneubildung",
      "C": "Überwiegend in Schädelkalotte und Schultergürtel als Lochdefekte",
      "D": "Überwiegend in den Hand- und Fußknochen"
    },
    "answer": "A",
    "explanation": "Das Prostatakarzinom bildet meist sklerotische Herde in der Wirbelsäule und im Becken. Lochdefekte sind eher bei Myelom typisch.",
    "id": 496
  },
  {
    "domain": "urologie",
    "question": "Bei einem Patienten mit metastasiertem Prostatakarzinom und drohender Rückenmarkkompression soll ein LHRH-Agonist beginnen. Wie vermeiden Sie das Flare-Phänomen?",
    "options": {
      "A": "Vorübergehend ein Antiandrogen vor und zu Beginn der LHRH-Agonistengabe geben",
      "B": "Zusätzlich Dexamethason als Flare-Prophylaxe ohne Antiandrogen geben",
      "C": "Gleichzeitig ein Testosteron-Pflaster auftragen",
      "D": "Die Dosis des LHRH-Agonisten in der ersten Woche verdoppeln"
    },
    "answer": "A",
    "explanation": "LHRH-Agonisten lösen anfangs einen Testosteronanstieg aus, der Symptome verschlimmern kann. Ein Antiandrogen schützt davor.",
    "id": 497
  },
  {
    "domain": "urologie",
    "question": "Ein 63-jähriger Mann hat in 2 von 12 Stanzen Gleason 3+3 (ISUP 1) bei PSA 5 ng/ml und cT1c. Welche Option ist angemessen?",
    "options": {
      "A": "Aktive Überwachung mit PSA-Kontrollen, MRT und erneuter Biopsie nach festem Schema",
      "B": "Sofortige Hormonentzugstherapie wegen des positiven Befundes",
      "C": "Radikale Prostatektomie innerhalb der nächsten Woche wegen des Karzinomnachweises und des PSA-Wertes",
      "D": "Verzicht auf Kontrollen, da Gleason 3+3 nicht bösartig ist"
    },
    "answer": "A",
    "explanation": "Bei niedrigem Risiko kann eine aktive Überwachung Übertherapie vermeiden, ein Fortschreiten wird durch PSA, MRT und Biopsien erkannt. Eine Hormontherapie ist nicht kurativ und nicht indiziert.",
    "id": 498
  },
  {
    "domain": "urologie",
    "question": "Ein 62-jähriger Raucher hat eine schmerzlose Makrohämaturie mit Koageln. Wie gehen Sie vor?",
    "options": {
      "A": "Antibiotikatherapie gegen einen Harnwegsinfekt und Kontrolle von Urinstatus, Blutbild und Kreatinin nach drei Monaten ohne weitere Bildgebung",
      "B": "Beobachtung, da schmerzlose Hämaturie typisch für eine Blasenentzündung ist",
      "C": "Zystoskopie, Sonographie oder CT-Urographie und Urinzytologie, bei Tumornachweis transurethrale Resektion",
      "D": "Nierenbiopsie zur Abklärung einer glomerulären Hämaturie"
    },
    "answer": "C",
    "explanation": "Schmerzlose Makrohämaturie bei Rauchern ist ein Warnzeichen für ein Urothelkarzinom und verlangt Abklärung von Blase und oberen Harnwegen.",
    "id": 499
  },
  {
    "domain": "urologie",
    "question": "Welche Exposition ist ein bekannter Risikofaktor für das Urothelkarzinom der Blase?",
    "options": {
      "A": "Hoher Alkoholkonsum und fettreiche Ernährung über viele Jahre",
      "B": "Langzeittherapie mit Tamsulosin",
      "C": "Rauchen und berufliche Kontakte mit aromatischen Aminen",
      "D": "Hoher Vitamin-C-Konsum"
    },
    "answer": "C",
    "explanation": "Zigarettenrauch und aromatische Amine, etwa in Farbstoffen oder Gummi, sind die wichtigsten Risikofaktoren. Alkohol, Ernährung und Alpha-Blocker spielen keine Rolle.",
    "id": 500
  },
  {
    "domain": "urologie",
    "question": "Welche Histologie ist bei einem Blasenkarzinom in Deutschland am häufigsten?",
    "options": {
      "A": "Plattenepithelkarzinom wie in Endemiegebieten der Bilharziose",
      "B": "Urothelkarzinom als häufigste Form des Blasenkrebses",
      "C": "Adenokarzinom des Urachus mit Ursprung am Blasendach",
      "D": "Kleinzelliges neuroendokrines Karzinom der Harnblase"
    },
    "answer": "B",
    "explanation": "Etwa neun von zehn Blasentumoren in Deutschland sind Urothelkarzinome. Plattenepithelkarzinome kommen vor allem bei chronischer Schistosomiasis vor.",
    "id": 501
  },
  {
    "domain": "urologie",
    "question": "Nach der transurethralen Resektion eines nicht muskelinvasiven Blasenkarzinoms mit hohem Risiko wird eine Rezidivprophylaxe geplant. Was kommt in Betracht?",
    "options": {
      "A": "Intravesikale BCG-Instillationen zur Rezidivprophylaxe nach Resektion",
      "B": "Sofortige systemische Chemotherapie mit Cisplatin ohne Resektion",
      "C": "Antibiotische Therapie über sechs Monate",
      "D": "Alpha-Blocker zur Verhinderung von Rezidiven"
    },
    "answer": "A",
    "explanation": "BCG-Instillationen aktivieren das Immunsystem in der Blase und senken das Rückfallrisiko. Antibiotika oder Alpha-Blocker haben keinen Einfluss.",
    "id": 502
  },
  {
    "domain": "urologie",
    "question": "Das Urinsediment einer 35-jährigen Patientin mit Lupus zeigt dysmorphe Erythrozyten, Erythrozytenzylinder und Proteinurie. Wie bewerten Sie?",
    "options": {
      "A": "Blasentumor, daher sofortige Zystoskopie in Narkose mit gleichzeitiger Probebiopsie der Schleimhaut",
      "B": "Harnleiterstein, daher Low-Dose-CT",
      "C": "Prostatablutung, daher PSA-Bestimmung",
      "D": "Glomeruläre Hämaturie, nephrologische Abklärung steht im Vordergrund, nicht die Zystoskopie"
    },
    "answer": "D",
    "explanation": "Dysmorphe Erythrozyten und Zylinder weisen auf eine glomeruläre Ursache hin, hier möglicherweise eine Lupusnephritis. Urologische Abklärung ist zweitrangig.",
    "id": 503
  },
  {
    "domain": "urologie",
    "question": "Ein 66-jähriger Patient unter Marcumar mit INR 2,8 hat eine Makrohämaturie. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Hämaturie ist durch die Antikoagulation erklärt, weitere Diagnostik ist nicht nötig",
      "B": "Hämaturie unter Antikoagulation muss urologisch abgeklärt werden, da sie einen Tumor nicht ausschließt",
      "C": "Ein Absetzen von Marcumar genügt, bei Besserung ist die Abklärung entbehrlich",
      "D": "Eine Abklärung ist erst bei zusätzlichen Schmerzen erforderlich"
    },
    "answer": "B",
    "explanation": "Antikoagulation demaskiert oft einen zugrunde liegenden Tumor oder Stein. Die Abklärung bleibt nötig.",
    "id": 504
  },
  {
    "domain": "urologie",
    "question": "Ein 7-jähriger Junge hat eine narbig verengte Vorhaut mit Ballonierung beim Wasserlassen und wiederholte Balanitiden. Was ist das Vorgehen?",
    "options": {
      "A": "Sofortige Zirkumzision ohne Vorbehandlung mit Salben, da die Verengung bereits narbig ausgeprägt ist und Entzündungen drohen",
      "B": "Gewaltsames Zurückziehen der Vorhaut in Narkose",
      "C": "Antibiotikaprophylaxe über ein Jahr",
      "D": "Lokale Kortikoidsalbe über mehrere Wochen, bei Misserfolg Zirkumzision oder plastische Erweiterung"
    },
    "answer": "D",
    "explanation": "Bei Phimose wird zunächst konservativ mit Kortikoidsalbe behandelt, weil das oft ausreicht. Gewaltsames Zurückziehen führt zu Narben.",
    "id": 505
  },
  {
    "domain": "urologie",
    "question": "Nach einem Katheterwechsel ist die Eichel geschwollen, die Vorhaut ist hinter der Eichel eingeklemmt und schmerzhaft. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Abwarten, bis die Schwellung von selbst zurückgeht, und die Eichel zunächst kühlen und hochlagern",
      "B": "Notfall: manuelle Reposition nach Kompression und Analgesie, bei Misserfolg dorsale Inzision",
      "C": "Antibiotika geben und nach einer Woche kontrollieren",
      "D": "Elektive Zirkumzision nach Abschwellung ohne Reposition"
    },
    "answer": "B",
    "explanation": "Eine Paraphimose kann zu Durchblutungsstörungen der Eichel führen und wird deshalb rasch reponiert. Gelingt das nicht, wird die Vorhaut dorsal eingeschnitten.",
    "id": 506
  },
  {
    "domain": "urologie",
    "question": "Ein 78-jähriger Patient hat Fieber 39,5 Grad, Schüttelfrost, Blutdruck 82/45 mmHg, Puls 120 pro Minute, Flankenschmerz links und Laktat 4,2 mmol/l. Die Sonographie zeigt eine Hydronephrose II. Grades mit Harnleiterstein. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Alpha-Blocker und NSAR, Steinabgang abwarten und Antibiose erst nach Vorliegen des Kulturergebnisses beginnen",
      "B": "Ureterorenoskopie am nächsten Morgen nach oraler Antibiotikagabe",
      "C": "Orales Antibiotikum ambulant und Wiedervorstellung in zwei Tagen",
      "D": "Blutkulturen, Breitspektrum-Antibiotikum innerhalb einer Stunde, Volumengabe und notfallmäßige Entlastung"
    },
    "answer": "D",
    "explanation": "Eine infizierte Harnstauung mit Sepsis ist ein Notfall, der Blutkulturen, rasche Antibiotikagabe, Kreislaufstabilisierung und sofortige Drainage verlangt.",
    "id": 507
  },
  {
    "domain": "urologie",
    "question": "Warum muss bei einer infizierten Harnstauung die Harnableitung entlastet werden, obwohl bereits Antibiotika laufen?",
    "options": {
      "A": "Die Entlastung senkt vor allem den Blutdruck und verhindert den Schock",
      "B": "Die Steine lösen sich durch die Entlastung auf und werden ausgespült",
      "C": "Die Niere benötigt Entlastung, damit das Antibiotikum schneller ausgeschieden und die Dosis verringert werden kann",
      "D": "Das Antibiotikum erreicht den Infektherd hinter dem Verschluss nicht ausreichend, Drainage ist Fokussanierung"
    },
    "answer": "D",
    "explanation": "Hinter einem Verschluss staut sich infizierter Urin, der durch Antibiotika im Blut kaum erreicht wird. Nur die Drainage beseitigt den Infektfokus.",
    "id": 508
  },
  {
    "domain": "urologie",
    "question": "Ein Patient mit Urosepsis hat eine Atemfrequenz von 24 pro Minute, einen systolischen Blutdruck von 88 mmHg und einen GCS von 15. Wie viele qSOFA-Punkte hat er?",
    "options": {
      "A": "Drei Punkte, da zusätzlich Fieber über 38 Grad gezählt wird",
      "B": "Zwei Punkte durch die erhöhte Atemfrequenz und den niedrigen systolischen Druck",
      "C": "Einen Punkt, da lediglich der niedrige Blutdruck zählt",
      "D": "Null Punkte, da das Bewusstsein klar ist und die übrigen Werte im Grenzbereich liegen"
    },
    "answer": "B",
    "explanation": "qSOFA zählt je einen Punkt für Atemfrequenz von mindestens 22, systolischen Blutdruck bis 100 mmHg und veränderte Bewusstseinslage. Fieber gehört nicht dazu.",
    "id": 509
  },
  {
    "domain": "urologie",
    "question": "Ein Patient hat im International Prostate Symptom Score (IPSS) 22 Punkte. Wie ist das einzuordnen?",
    "options": {
      "A": "Leichte Symptomatik mit 0 bis 7 Punkten, die abwartend behandelt wird",
      "B": "Schwere Symptomatik, die Skala reicht von 0 bis 35 Punkten",
      "C": "Mäßige Symptomatik mit 8 bis 19 Punkten, die Beobachtung genügt",
      "D": "Hinweis auf Obstruktion ist ausgeschlossen, da die Skala bei 15 Punkten endet"
    },
    "answer": "B",
    "explanation": "Der IPSS unterscheidet leichte (0 bis 7), mäßige (8 bis 19) und schwere (20 bis 35) Symptome. 22 Punkte entsprechen einer schweren Symptomatik.",
    "id": 510
  },
  {
    "domain": "urologie",
    "question": "Ein Patient klagt unter seiner BPH-Medikation über einen trockenen Samenerguss und Schwindel beim Aufstehen. Welches Medikament nimmt er am ehesten?",
    "options": {
      "A": "Finasterid als 5-Alpha-Reduktase-Hemmer zur Prostataverkleinerung",
      "B": "Oxybutynin als Anticholinergikum bei überaktiver Blase",
      "C": "Tamsulosin als Alpha-1-Blocker",
      "D": "Dutasterid als Enzymhemmer der Prostata mit PSA-Senkung"
    },
    "answer": "C",
    "explanation": "Alpha-Blocker verursachen orthostatische Hypotonie und retrograde Ejakulation. Finasterid und Dutasterid führen eher zu Libidoverlust, erektiler Dysfunktion und Gynäkomastie.",
    "id": 511
  },
  {
    "domain": "urologie",
    "question": "Die schwangere Partnerin eines Mannes mit BPH möchte Finasterid-Tabletten aus der Packung nehmen. Was raten Sie?",
    "options": {
      "A": "Zerbrochene oder zerkleinerte Tabletten nicht berühren, da Finasterid fetale Genitalien schädigen kann",
      "B": "Unbedenklich, da der Wirkstoff durch Hautkontakt nicht aufgenommen wird",
      "C": "Kontakt mit Handschuhen im letzten Trimenon erlaubt",
      "D": "Tabletten zerkleinern und mit Wasser vermischen, um die Aufnahme durch die Haut zu verhindern und sie ordnungsgemäß zu entsorgen"
    },
    "answer": "A",
    "explanation": "5-Alpha-Reduktase-Hemmer können bei männlichen Feten die Entwicklung der Geschlechtsorgane stören. Schwangere sollten Kontakt mit zerbrochenen Tabletten vermeiden.",
    "id": 512
  },
  {
    "domain": "urologie",
    "question": "Ein 67-jähriger Patient mit BPH und koronarer Herzkrankheit nimmt bei Bedarf Nitrospray. Ihm soll Tadalafil 5 mg gegen die Beschwerden verordnet werden. Wie bewerten Sie das?",
    "options": {
      "A": "Erlaubt, da die Dosis von 5 mg zu niedrig für relevante Wechselwirkungen mit Nitraten ist",
      "B": "Erlaubt, wenn der Nitrospray bei Bedarf und selten genutzt wird",
      "C": "Kontraindiziert wegen der Gefahr schwerer Hypotonie in Kombination mit Nitraten",
      "D": "Erlaubt, wenn zwischen beiden Mitteln 30 Minuten Abstand liegen"
    },
    "answer": "C",
    "explanation": "PDE-5-Hemmer verstärken die Wirkung von Nitraten und können zu schwerem Blutdruckabfall führen. Die Dosis ändert daran nichts.",
    "id": 513
  },
  {
    "domain": "urologie",
    "question": "Bei einem Patienten mit Nykturie beträgt der Restharn nach Miktion 250 ml. Wie ist das zu bewerten?",
    "options": {
      "A": "Hinweis auf eine Blasenentleerungsstörung mit Risiko für Infekte und Harnstauung, weitere Abklärung nötig",
      "B": "Normalbefund bis 300 ml, ohne Handlungsbedarf",
      "C": "Zeichen einer Nierenfunktionsstörung, die eine Nierenbiopsie und eine immunsuppressive Therapie frühzeitig verlangt",
      "D": "Zeichen einer Blasenentzündung, die antibiotisch behandelt wird"
    },
    "answer": "A",
    "explanation": "Größere Restharnmengen weisen auf eine gestörte Blasenentleerung etwa durch Prostatavergrößerung hin und begünstigen Infekte und Rückstau. Sie sind kein Normalbefund.",
    "id": 514
  },
  {
    "domain": "urologie",
    "question": "Ein 80-jähriger Mann hat ein Serumkreatinin von 3,1 mg/dl, beidseitige Hydronephrose und eine gefüllte Blase. Welche Einordnung und Maßnahme sind richtig?",
    "options": {
      "A": "Chronische Glomerulonephritis, daher Immunsuppression und Nierenbiopsie zeitnah beginnen",
      "B": "Prärenales Nierenversagen, daher zwei Liter Flüssigkeit als Bolus geben",
      "C": "Obstruktive Nephropathie durch den Blasenauslass: Katheter einlegen und Retentionswerte kontrollieren",
      "D": "Kontrastmittel-CT zur Steinsuche als erster Schritt vor der Entlastung"
    },
    "answer": "C",
    "explanation": "Beidseitige Stauung mit gefüllter Blase spricht für eine subvesikale Obstruktion, die durch Katheterisierung behoben wird. Flüssigkeitsboli und Kontrastmittel sind nicht angezeigt.",
    "id": 515
  },
  {
    "domain": "urologie",
    "question": "Ein 10-jähriger Junge hat lokalisierten Schmerz am oberen Hodenpol, ein bläulicher Punkt scheint durch die Haut, der Kremasterreflex ist erhalten und der Doppler zeigt Perfusion. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Hodentorsion, die eine notfallmäßige Freilegung mit Detorquierung und Fixierung beider Hoden verlangt",
      "B": "Epididymitis, die mit Ceftriaxon behandelt wird",
      "C": "Inkarzerierte Leistenhernie, die operativ versorgt wird",
      "D": "Torsion der Appendix testis, meist konservativ mit Analgetika und Schonung behandelt"
    },
    "answer": "D",
    "explanation": "Der blaue Punkt (Blue-dot-Zeichen), erhaltene Perfusion und Reflex sprechen für eine Torsion der Hodenhydatide, die meist von selbst abheilt.",
    "id": 516
  },
  {
    "domain": "urologie",
    "question": "Bei einem 16-jährigen mit akutem Hodenschmerz ist der Farbdoppler unauffällig, der klinische Verdacht auf Torsion bleibt aber hoch. Wie verfahren Sie?",
    "options": {
      "A": "Beobachten, weil erhaltene Perfusion eine Torsion ausschließt",
      "B": "Ein MRT veranlassen, um eine sichere Beurteilung der Durchblutung und der Gewebestruktur zu erhalten",
      "C": "Operativ freilegen, da ein unauffälliger Doppler eine Torsion nicht sicher ausschließt",
      "D": "Antibiotika geben und nach 48 Stunden kontrollieren"
    },
    "answer": "C",
    "explanation": "Bei hohem klinischem Verdacht hat die Operation Vorrang vor weiterer Bildgebung. Auch eine intermittierende oder teilweise Torsion kann unauffällige Doppler-Befunde zeigen.",
    "id": 517
  },
  {
    "domain": "urologie",
    "question": "Nach der Detorquierung eines Hodens wird die Fixierung geplant. Welche Seite wird fixiert?",
    "options": {
      "A": "Beide Hoden, weil die anatomische Anlage oft beidseitig besteht",
      "B": "Den betroffenen Hoden, da die Gegenseite anatomisch unauffällig ist",
      "C": "Keinen Hoden, weil die Fixierung nach Detorquierung nicht erforderlich ist",
      "D": "Keinen Hoden, er wird entfernt, weil das Rezidivrisiko hoch ist"
    },
    "answer": "A",
    "explanation": "Die Veranlagung, bei der der Hoden frei im Skrotum hängt, ist meist beidseitig. Deshalb wird auch die Gegenseite fixiert.",
    "id": 518
  },
  {
    "domain": "urologie",
    "question": "Sie beurteilen die Prostata bei der digital-rektalen Untersuchung. Welcher Befund ist typisch für die BPH?",
    "options": {
      "A": "Steinharte, höckerige Prostata mit verstrichener Mittelfurche",
      "B": "Vergrößerte, prall-elastische Prostata mit glatter Oberfläche und tastbarer Mittelfurche",
      "C": "Weiche, teigige Prostata mit stark schmerzhafter Palpation und Zeichen einer akuten Entzündung",
      "D": "Kleine, atrophe Prostata mit Knoten am Rand"
    },
    "answer": "B",
    "explanation": "Bei BPH ist die Prostata vergrößert, prall-elastisch und glatt. Hart und höckerig spricht für ein Karzinom, eine schmerzhafte, weiche Drüse für eine akute Entzündung.",
    "id": 519
  },
  {
    "domain": "urologie",
    "question": "Ein 55-jähriger Mann ohne Beschwerden fragt nach einem PSA-Test zur Früherkennung. Wie gehen Sie vor?",
    "options": {
      "A": "Den PSA-Test ablehnen, weil Früherkennung wirkungslos ist",
      "B": "Den PSA-Test ohne Aufklärung durchführen, da Früherkennung Standard ist und der Wert entscheidet",
      "C": "Über Nutzen und Risiken des PSA-Tests aufklären und eine informierte Entscheidung ermöglichen",
      "D": "Statt PSA eine Prostatabiopsie veranlassen, um sicherzugehen"
    },
    "answer": "C",
    "explanation": "PSA-Screening kann Leben verlängern, führt aber auch zu Überdiagnosen. Der Patient entscheidet nach Aufklärung über beide Seiten.",
    "id": 520
  },
  {
    "domain": "urologie",
    "question": "Ein Patient bemerkt Blut nur zu Beginn des Wasserlassens. Wo liegt die Blutungsquelle am ehesten?",
    "options": {
      "A": "In den Nieren und Nierenbecken mit Beteiligung beider Seiten",
      "B": "Im Harnleiter bei Steinbewegung und Kolikschmerz",
      "C": "Im Blasenhals oder in der Prostata bei terminaler Beimengung",
      "D": "In der Harnröhre, besonders der vorderen Urethra"
    },
    "answer": "D",
    "explanation": "Initiale Hämaturie spricht für eine Quelle in der Harnröhre, totale für Blase oder obere Harnwege, terminale für Blasenhals und Prostata.",
    "id": 521
  },
  {
    "domain": "urologie",
    "question": "Welche Aussage zur Urinzytologie bei Verdacht auf Blasenkarzinom ist richtig?",
    "options": {
      "A": "Sie ersetzt die Zystoskopie bei Makrohämaturie und macht weitere Bildgebung der oberen Harnwege sowie Gewebeentnahmen überflüssig",
      "B": "Sie erkennt Low-Grade-Tumoren zuverlässig und frühzeitig",
      "C": "Sie ist Standard zur Diagnostik des Nierenzellkarzinoms",
      "D": "Sie hat hohe Spezifität für High-Grade-Tumoren, geringere Sensitivität für Low-Grade und ersetzt die Zystoskopie nicht"
    },
    "answer": "D",
    "explanation": "Die Zytologie erkennt aggressive Tumoren gut, flache oder niedriggradige schlechter. Die Zystoskopie bleibt der Standard.",
    "id": 522
  },
  {
    "domain": "urologie",
    "question": "Ein 68-jähriger Mann zeigt nach einer transurethralen Prostataresektion Verwirrtheit, das Natrium beträgt 118 mmol/l. Welche Diagnose und Maßnahme sind richtig?",
    "options": {
      "A": "TUR-Syndrom durch Einschwemmung hypotoner Spülflüssigkeit: Spülung beenden, Natrium kontrolliert anheben",
      "B": "Postoperatives Delir ohne Laborursache, daher Haloperidol geben",
      "C": "Hypernatriämie durch Spülung mit Kochsalzlösung, daher Flüssigkeit zuführen und Natrium mit Diuretika weiter senken",
      "D": "Hyperkaliämie durch Spülflüssigkeit, daher Kalzium geben"
    },
    "answer": "A",
    "explanation": "Beim TUR-Syndrom gelangt hypotone Spülflüssigkeit in den Kreislauf und verursacht Hyponatriämie mit Verwirrtheit. Natrium wird langsam und kontrolliert angehoben.",
    "id": 523
  },
  {
    "domain": "urologie",
    "question": "Bei einem Patienten mit PSA 6 ng/ml beträgt das Verhältnis von freiem zu Gesamt-PSA 8 Prozent. Wie bewerten Sie das?",
    "options": {
      "A": "Niedriger Anteil spricht für eine BPH und beruhigt",
      "B": "Niedriger Anteil spricht eher für ein Karzinom, MRT und Biopsie sind zu erwägen",
      "C": "Ein Anteil über 25 Prozent ist verdächtig für ein Karzinom",
      "D": "Der Quotient spielt für die weitere Abklärung eine untergeordnete Rolle, wenn PSA unter 10 ng/ml liegt"
    },
    "answer": "B",
    "explanation": "Bei Karzinomen ist ein größerer Teil des PSA gebunden, der Anteil des freien PSA ist niedrig. Ein niedriger Quotient erhöht den Verdacht.",
    "id": 524
  },
  {
    "domain": "urologie",
    "question": "Ein 65-jähriger Mann hat ein lokal begrenztes Prostatakarzinom cT2 mit Gleason 3+4. Welche Behandlungen kommen kurativ in Betracht?",
    "options": {
      "A": "Radikale Prostatektomie oder Strahlentherapie mit Aufklärung über Funktionsfolgen",
      "B": "Hormontherapie als kurative Standardtherapie des lokalen Befundes",
      "C": "Chemotherapie mit Docetaxel als Erstlinie",
      "D": "Beobachtung bis zum Auftreten von Knochenschmerzen"
    },
    "answer": "A",
    "explanation": "Bei lokal begrenztem Karzinom sind Operation oder Bestrahlung kurative Optionen. Hormontherapie und Chemotherapie sind für fortgeschrittene Stadien vorgesehen.",
    "id": 525
  },
  {
    "domain": "urologie",
    "question": "Der Urinteststreifen eines Patienten ist auf Blut positiv, im Sediment finden sich keine Erythrozyten. Was ist eine mögliche Ursache?",
    "options": {
      "A": "Harnwegsinfekt mit Leukozyten im Urin",
      "B": "Myoglobinurie oder Hämoglobinurie bei Rhabdomyolyse oder Hämolyse",
      "C": "Nierenstein im Harnleiter mit Mikrohämaturie",
      "D": "Blasentumor mit Tumorblutung in die Harnblase und Nachweis von Erythrozyten"
    },
    "answer": "B",
    "explanation": "Der Streifen reagiert auch auf Myoglobin und Hämoglobin, im Sediment fehlen dann intakte Erythrozyten. Steine, Tumoren und Infekte zeigen Erythrozyten.",
    "id": 526
  },
  {
    "domain": "urologie",
    "question": "Im Farbdoppler wird bei einem Patienten mit akutem Hodenschmerz ein Seitenvergleich durchgeführt. Welche Befunde sind typisch?",
    "options": {
      "A": "Fehlende Perfusion spricht für Epididymitis, verstärkte für Torsion, jeweils im Seitenvergleich",
      "B": "Die Perfusion ist bei beiden Erkrankungen gleich verändert",
      "C": "Der Doppler zeigt bei Epididymitis eine abgeschwächte Durchblutung",
      "D": "Verstärkte Perfusion des Nebenhodens bei Epididymitis, fehlende Perfusion bei Hodentorsion"
    },
    "answer": "D",
    "explanation": "Eine Entzündung führt zu Hyperperfusion, bei einer Torsion fehlt die arterielle Durchblutung.",
    "id": 527
  },
  {
    "domain": "urologie",
    "question": "Ein 72-jähriger Patient hat nach Makrohämaturie eine Blasentamponade mit Koageln. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Dünner Katheter 12 Charrière ohne Spülung und Beobachtung der Urinmenge über mehrere Stunden",
      "B": "Marcumar-Dosis erhöhen und Blutdruck senken",
      "C": "Großlumiger Spülkatheter, Blasenspülung zur Koagelentfernung und Kreislaufkontrolle",
      "D": "Alpha-Blocker geben und die Trinkmenge verringern"
    },
    "answer": "C",
    "explanation": "Koagel verstopfen dünne Katheter. Ein großlumiger Spülkatheter erlaubt die Entfernung und beugt der Überdehnung der Blase vor.",
    "id": 528
  },
  {
    "domain": "urologie",
    "question": "Bei einer Harnstauung mit infiziertem Urin stehen zwei Verfahren zur Entlastung zur Verfügung. Welche Aussage trifft zu?",
    "options": {
      "A": "Harnleiterschiene (Doppel-J) oder perkutane Nephrostomie sind gleichwertige Möglichkeiten der Entlastung",
      "B": "Die Nephrostomie ist als einziges Verfahren wirksam und deshalb zu wählen",
      "C": "Die Ureterorenoskopie mit Steinentfernung ist als Erstmaßnahme vorzuziehen",
      "D": "Die extrakorporale Stoßwellenlithotripsie dient der notfallmäßigen Entlastung der infizierten Harnstauung bei Sepsis"
    },
    "answer": "A",
    "explanation": "Beide Verfahren leiten den Urin am Hindernis vorbei und sind gleichermaßen geeignet. Steinsanierung erfolgt erst nach Abklingen der Infektion.",
    "id": 529
  },
  {
    "domain": "urologie",
    "question": "Welche Altersgruppen sind von einer Hodentorsion am häufigsten betroffen?",
    "options": {
      "A": "Männer über 60 Jahre mit BPH und Restharn",
      "B": "Vorschulkinder zwischen drei und sechs Jahren",
      "C": "Neugeborene und Jugendliche in der Pubertät",
      "D": "Männer zwischen 30 und 40 Jahren mit Leistenhernie"
    },
    "answer": "C",
    "explanation": "Die Torsion hat zwei Häufigkeitsgipfel, in der Neugeborenenzeit und in der Pubertät. Bei Älteren sind andere Ursachen von Hodenschmerz häufiger.",
    "id": 530
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein 38-jähriger Mann hat plötzlich kolikartige Flankenschmerzen mit Übelkeit und Mikrohämaturie. Welches Analgetikum wählen Sie zuerst?",
    "options": {
      "A": "Butylscopolamin als alleiniges Mittel, weil die Spasmolyse zur Schmerzstillung genügt",
      "B": "Tramadol als Mittel der ersten Wahl bei kolikartigen Schmerzen",
      "C": "Ein NSAR wie Diclofenac oder Ibuprofen, bei Kontraindikation Metamizol",
      "D": "Paracetamol als alleiniges Analgetikum bei kolikartigen Schmerzen"
    },
    "answer": "C",
    "explanation": "NSAR lindern die Nierenkolik am besten, weil sie Prostaglandine hemmen und den Ureterspasmus mindern. Bei Kontraindikation sind Metamizol oder Opioide Alternativen. Butylscopolamin und Paracetamol wirken allein schwächer.",
    "id": 531
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welche bildgebende Untersuchung steht bei Verdacht auf eine Nierenkolik an erster Stelle?",
    "options": {
      "A": "Ausscheidungsurogramm mit Kontrastmittel zur Beurteilung der Funktion",
      "B": "Magnetresonanztomographie des Abdomens als Standardverfahren",
      "C": "Nierenszintigraphie zur Darstellung der Steinlage",
      "D": "Sonographie der Nieren und ableitenden Harnwege"
    },
    "answer": "D",
    "explanation": "Die Sonographie ist rasch verfügbar, strahlenfrei und zeigt Harnstau und oft den Stein. Das Ausscheidungsurogramm ist heute weitgehend verlassen, MRT und Szintigraphie sind keine Erstuntersuchung.",
    "id": 532
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei einem Patienten mit Kolik zeigt die Sonographie eine Hydronephrose, aber keinen Stein. Welche weitere Bildgebung ist leitliniengerecht?",
    "options": {
      "A": "Ein Nativ-CT in Low-dose-Technik ohne Kontrastmittel",
      "B": "Ein CT mit Kontrastmittel in der portalvenösen Phase",
      "C": "Ein Ausscheidungsurogramm als Standarddiagnostik",
      "D": "Eine retrograde Pyelographie in Narkose"
    },
    "answer": "A",
    "explanation": "Das Low-dose-Nativ-CT ist bei unklarem Befund Methode der Wahl und weist Steine mit hoher Sensitivität nach. Kontrastmittel ist nicht nötig, die retrograde Pyelographie ist invasiv.",
    "id": 533
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welcher Steintyp ist im Nativröntgen nicht sichtbar?",
    "options": {
      "A": "Calciumoxalatstein, weil er wenig Kalk enthält",
      "B": "Harnsäurestein",
      "C": "Struvitstein, weil er aus Magnesium und Ammoniumphosphat besteht",
      "D": "Calciumphosphatstein, weil er alkalischen Urin braucht"
    },
    "answer": "B",
    "explanation": "Harnsäuresteine sind röntgentransparent, in Sonographie und CT jedoch erkennbar. Calciumhaltige Steine und Struvit sind röntgendicht.",
    "id": 534
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient hat einen Harnsäurestein, der Urin-pH liegt bei 5,2. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Den Urin mit Methionin auf einen pH von 5,0 ansäuern, damit der Stein sich löst",
      "B": "Hydrochlorothiazid zur Senkung der Calciumausscheidung und der Steinbildung geben",
      "C": "Den Urin auf pH 6,2 bis 6,8 alkalisieren, etwa mit Citrat",
      "D": "Die Calciumzufuhr in der Nahrung deutlich einschränken"
    },
    "answer": "C",
    "explanation": "Harnsäure fällt bei saurem pH aus und löst sich bei pH 6,2 bis 6,8. Eine Alkalisierung mit Citrat kann Steine auflösen und ihr Wachstum bremsen. Ansäuern fördert die Steinbildung.",
    "id": 535
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine 50-jährige Frau hat rezidivierende Harnwegsinfekte, einen Korallenstein und Urin-pH 8. Im Urin wächst Proteus mirabilis. Welcher Steintyp liegt am wahrscheinlichsten vor?",
    "options": {
      "A": "Harnsäurestein, der sich durch Alkalisierung des Urins verbessern lässt",
      "B": "Struvitstein als Infektstein, der saniert wird",
      "C": "Cystinstein, der mit Tiopronin behandelt wird",
      "D": "Calciumoxalatstein, der mit Thiaziden behandelt wird"
    },
    "answer": "B",
    "explanation": "Harnstoffspaltende Keime wie Proteus alkalisieren den Urin und fördern Struvit. Der Stein muss meist operativ vollständig entfernt werden, begleitet von gezielter Antibiose.",
    "id": 536
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein 25-Jähriger hat wiederholt Steine, in der Familie gibt es ähnliche Fälle. Im Urin finden sich hexagonale Kristalle, der Nitroprussid-Test ist positiv. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Calciumrestriktion und Kaliumcitrat bei Hyperoxalurie mit Kristallurie",
      "B": "Allopurinol zur Senkung der Harnsäure bei Hyperurikosurie",
      "C": "Parathyreoidektomie bei primärem Hyperparathyreoidismus",
      "D": "Hohe Trinkmenge über drei Liter und Alkalisierung bei Cystinurie"
    },
    "answer": "D",
    "explanation": "Hexagonale Kristalle und ein positiver Nitroprussid-Test sprechen für Cystinurie. Therapieprinzipien sind Verdünnung durch hohe Trinkmenge, Alkalisierung und bei Bedarf Tiopronin.",
    "id": 537
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welche Empfehlung senkt das Rezidivrisiko von Calciumoxalatsteinen?",
    "options": {
      "A": "Eine strikte Calciumrestriktion in der Ernährung, um die Calciumausscheidung zu senken",
      "B": "Ein Urinvolumen von 2 bis 2,5 Litern täglich bei normaler Calciumzufuhr",
      "C": "Hochdosiertes Vitamin D zur Steigerung der Calciumaufnahme",
      "D": "Eine eiweißreiche Ernährung zur Verbesserung der Steinlösung"
    },
    "answer": "B",
    "explanation": "Hohe Diurese verdünnt steinbildende Stoffe. Normale Calciumzufuhr bindet Oxalat im Darm, eine Calciumrestriktion erhöht die Oxalataufnahme und damit das Risiko.",
    "id": 538
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient hat einen distalen Ureterstein von 4 mm, ist schmerzarm und fieberfrei, die Nierenfunktion ist normal. Wie gehen Sie vor?",
    "options": {
      "A": "Sofortige Ureterorenoskopie, weil Steine dieser Größe kaum spontan abgehen",
      "B": "Konservativ mit Analgesie, reichlich Trinken, optional Tamsulosin, mit Verlaufskontrolle",
      "C": "Sofortige extrakorporale Stoßwellenlithotripsie am Ureter ohne Vorbereitung",
      "D": "Einlage eines Dauerkatheters bis zum Steinabgang"
    },
    "answer": "B",
    "explanation": "Steine bis etwa 5 mm gehen in der Mehrzahl spontan ab. Analgesie, Flüssigkeit und optional ein Alpha-Blocker genügen, solange kein Infekt, Harnstau mit Funktionsverlust oder therapieresistenter Schmerz besteht.",
    "id": 539
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Wie wirken Alpha-Blocker wie Tamsulosin bei der medikamentösen expulsiven Therapie?",
    "options": {
      "A": "Sie lösen den Stein chemisch auf und verkleinern ihn im Harnleiter",
      "B": "Sie erweitern die Nierenarterien und steigern die Diurese",
      "C": "Sie entspannen die glatte Muskulatur des distalen Ureters",
      "D": "Sie hemmen die Kristallbildung im Urin durch Alkalisierung"
    },
    "answer": "C",
    "explanation": "Alpha-1-Blocker senken den Tonus der Ureterwand und können bei distalen Steinen über 5 mm den Abgang fördern. Sie lösen keine Steine auf und verändern den Urin-pH nicht.",
    "id": 540
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine 50-jährige Frau hat Kolik, Fieber 39,2 °C, Schüttelfrost und CRP 200 mg/l. Die Sonographie zeigt eine Hydronephrose Grad II bei einem Stein von 7 mm. Was tun Sie?",
    "options": {
      "A": "Orale Antibiotika geben und den Steinabgang in Ruhe zu Hause abwarten",
      "B": "Notfallmäßig mit Harnleiterschiene oder Nephrostomie entlasten, Antibiotika geben",
      "C": "Am selben Tag eine Stoßwellenlithotripsie zur Zertrümmerung durchführen",
      "D": "Analgetika verordnen und eine Wiedervorstellung in drei Tagen vereinbaren"
    },
    "answer": "B",
    "explanation": "Harnstau mit Infekt ist ein urologischer Notfall mit Urosepsisgefahr. Entscheidend ist die sofortige Entlastung, die Steinsanierung folgt nach Abklingen des Infekts.",
    "id": 541
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Nierenbeckenstein von 12 mm soll saniert werden. Welches Verfahren ist geeignet?",
    "options": {
      "A": "Eine perkutane Nephrolitholapaxie als Standardverfahren für Steine dieser Größe",
      "B": "Extrakorporale Stoßwellenlithotripsie oder flexible Ureterorenoskopie",
      "C": "Eine offene Pyelolithotomie",
      "D": "Eine alleinige Chemolyse mit Citrat, die bei Calciumsteinen wirksam ist"
    },
    "answer": "B",
    "explanation": "Bei Nierenbeckensteinen bis etwa 20 mm kommen Stoßwellenlithotripsie und flexible Ureterorenoskopie infrage. Die perkutane Nephrolitholapaxie ist eher für größere Steine reserviert.",
    "id": 542
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welche Situation ist eine Kontraindikation für die Stoßwellenlithotripsie?",
    "options": {
      "A": "Ein Alter über 60 Jahre bei guter Nierenfunktion",
      "B": "Eine bestehende Schwangerschaft",
      "C": "Eine Adipositas Grad I ohne Gerinnungsstörung",
      "D": "Ein gut eingestellter Bluthochdruck"
    },
    "answer": "B",
    "explanation": "Schwangerschaft, nicht behandelter Harnwegsinfekt, Gerinnungsstörungen, Aortenaneurysma und distale Obstruktion sind Gegenanzeigen. Alter und Bluthochdruck sind keine.",
    "id": 543
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine Schwangere in der 24. Schwangerschaftswoche hat den Verdacht auf eine Nierenkolik. Welche Bildgebung ist angezeigt?",
    "options": {
      "A": "Sonographie, bei Bedarf MRT ohne Gadolinium; Röntgen und CT möglichst meiden",
      "B": "Ein Nativ-CT als Erstuntersuchung",
      "C": "Ein Ausscheidungsurogramm mit Kontrastmittel und mehreren Röntgenaufnahmen",
      "D": "Eine Abdomenübersicht in zwei Ebenen"
    },
    "answer": "A",
    "explanation": "Strahlen sind in der Schwangerschaft zu vermeiden. Die Sonographie ist erste Wahl, bei unklarem Befund kommt ein MRT ohne Kontrastmittel infrage.",
    "id": 544
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein 70-Jähriger hat kolikartige Flankenschmerzen links und einen niedrigen Blutdruck. Welche Differenzialdiagnose müssen Sie sofort abklären?",
    "options": {
      "A": "Eine typische Nierenkolik, daher Analgesie und ambulante Entlassung",
      "B": "Eine Pyelonephritis, daher ein orales Antibiotikum",
      "C": "Ein rupturiertes Bauchaortenaneurysma, per Sonographie oder CT",
      "D": "Eine Divertikulitis, daher Ciprofloxacin"
    },
    "answer": "C",
    "explanation": "Bei älteren Patienten mit Flankenschmerz und Hypotonie ist ein Aortenaneurysma lebensbedrohlich und wird oft als Kolik verkannt. Eine rasche Bildgebung ist nötig.",
    "id": 545
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei einem Patienten mit Rezidivsteinen vermuten Sie eine Stoffwechselursache. Welche Laborparameter bestimmen Sie?",
    "options": {
      "A": "TSH und freies Thyroxin zur Abklärung einer Schilddrüsenfunktionsstörung bei Steinleiden",
      "B": "Kortisol im Serum zur Abklärung eines Cushing-Syndroms",
      "C": "Calcium und Parathormon im Serum zur Suche nach Hyperparathyreoidismus",
      "D": "Troponin zur Beurteilung der Herzfunktion"
    },
    "answer": "C",
    "explanation": "Primärer Hyperparathyreoidismus führt zu Hyperkalzämie und Calciumsteinen. Calcium und Parathormon gehören zur Basisdiagnostik bei Rezidivsteinen.",
    "id": 546
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welches Medikament senkt die Calciumausscheidung im Urin bei Hyperkalziurie?",
    "options": {
      "A": "Furosemid, das die Calciumausscheidung steigert",
      "B": "Acetazolamid, das die Citratausscheidung senkt",
      "C": "Vitamin D, das die Calciumaufnahme erhöht",
      "D": "Hydrochlorothiazid"
    },
    "answer": "D",
    "explanation": "Thiazide fördern die Calciumrückresorption in der Niere und senken die Ausscheidung. Schleifendiuretika steigern sie und sind steinfördernd.",
    "id": 547
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient mit Calciumoxalatsteinen hat eine erhöhte Harnsäureausscheidung im Urin. Was ist sinnvoll?",
    "options": {
      "A": "Allopurinol und eine purinarme Ernährung",
      "B": "Calciumrestriktion und Vitamin D",
      "C": "Furosemid zur Steigerung der Diurese",
      "D": "Ammoniumchlorid zur Ansäuerung des Urins"
    },
    "answer": "A",
    "explanation": "Hyperurikosurie fördert Calciumoxalatsteine. Allopurinol senkt die Harnsäurebildung, und eine purinarme Ernährung unterstützt dies.",
    "id": 548
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine 30-jährige Frau hat Fieber 38,6 °C, Flankenschmerz und Leukozyturie. Sie ist kreislaufstabil und kann trinken. Welche Therapie ist angemessen?",
    "options": {
      "A": "Fosfomycin 3 g als Einmalgabe, wie es bei der unkomplizierten Zystitis üblich ist",
      "B": "Nitrofurantoin über fünf Tage",
      "C": "Amoxicillin über drei Tage ohne Urinkultur",
      "D": "Urinkultur vor Beginn, dann orales Antibiotikum für 7 bis 10 Tage"
    },
    "answer": "D",
    "explanation": "Eine unkomplizierte Pyelonephritis wird mit einem oral verfügbaren Mittel mit guter Gewebegängigkeit behandelt, nach Urinkultur und je nach Resistenz. Fosfomycin Einmalgabe und Nitrofurantoin erreichen keine ausreichenden Gewebespiegel.",
    "id": 549
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine 25-jährige Frau hat Dysurie und Pollakisurie ohne Fieber. Was ist laut Leitlinie eine Erstlinientherapie der unkomplizierten Zystitis?",
    "options": {
      "A": "Ciprofloxacin über sieben Tage als Standardtherapie bei Zystitis",
      "B": "Ceftriaxon intravenös über drei Tage",
      "C": "Cotrimoxazol über vierzehn Tage",
      "D": "Fosfomycin 3 g einmalig oder Nitrofurantoin über fünf Tage"
    },
    "answer": "D",
    "explanation": "Fosfomycin, Nitrofurantoin, Nitroxolin und Pivmecillinam sind Mittel der ersten Wahl. Fluorchinolone sollen wegen Nebenwirkungen und Resistenz nicht zuerst eingesetzt werden.",
    "id": 550
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Warum ist Nitrofurantoin bei einer eGFR von 25 ml/min ungeeignet?",
    "options": {
      "A": "Es wird überwiegend hepatisch abgebaut und belastet bei Niereninsuffizienz die Leber stärker",
      "B": "Es hemmt bei Niereninsuffizienz die Aufnahme von Eisen im Darm",
      "C": "Es erreicht bei stark eingeschränkter Nierenfunktion keine wirksamen Urinspiegel",
      "D": "Es bildet bei Niereninsuffizienz Kristalle im Nierenbecken"
    },
    "answer": "C",
    "explanation": "Nitrofurantoin wird renal ausgeschieden und braucht eine ausreichende Nierenfunktion für wirksame Urinspiegel. Bei stark eingeschränkter eGFR steigt die Toxizität, besonders für Nerven und Lunge.",
    "id": 551
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "In einem Pflegeheim fällt bei einer 85-jährigen Bewohnerin ohne Beschwerden zufällig eine positive Urinkultur auf. Was tun Sie?",
    "options": {
      "A": "Keine antibiotische Behandlung, weil sie nicht behandlungsbedürftig ist",
      "B": "Ein Antibiotikum für sieben Tage zur Vorbeugung eines späteren Infekts",
      "C": "Eine Dauerprophylaxe mit Nitrofurantoin über viele Monate",
      "D": "Die Anlage eines Blasenkatheters zur Entlastung"
    },
    "answer": "A",
    "explanation": "Eine asymptomatische Bakteriurie wird außer in der Schwangerschaft und vor urologischen Eingriffen mit Schleimhautverletzung nicht behandelt. Unnötige Antibiotika fördern Resistenzen.",
    "id": 552
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei einer Schwangeren in der 12. Woche findet sich in der Routinekultur E. coli mit mehr als 100000 KBE/ml ohne Symptome. Wie verfahren Sie?",
    "options": {
      "A": "Abwarten, bis Beschwerden auftreten und eine Kultur wiederholt werden muss",
      "B": "Behandeln, etwa mit Fosfomycin oder einem Cephalosporin",
      "C": "Nitrofurantoin in den letzten Schwangerschaftswochen",
      "D": "Ciprofloxacin, weil es in der Schwangerschaft gut wirksam ist"
    },
    "answer": "B",
    "explanation": "In der Schwangerschaft ist die asymptomatische Bakteriurie behandlungsbedürftig, weil sie das Risiko für Pyelonephritis und Frühgeburt erhöht. Fluorchinolone sind in der Schwangerschaft kontraindiziert.",
    "id": 553
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein 72-Jähriger hat Fieber, Hypotonie, Flankenschmerz und ein Laktat von 4 mmol/l. Was ist erforderlich?",
    "options": {
      "A": "Blutkulturen, rasch Breitspektrumantibiotikum, Volumen und Entlastung des Harntrakts",
      "B": "Ein orales Antibiotikum und eine Wiedervorstellung nach 48 Stunden in der Praxis",
      "C": "Zunächst ein CT, die Antibiotika folgen nach dem Befund",
      "D": "Hochdosiertes Steroid anstelle von Antibiotika"
    },
    "answer": "A",
    "explanation": "Es liegt eine Urosepsis vor. Zeit ist entscheidend: Blutkulturen, rasche Antibiotika, Volumen und Fokussanierung durch Entlastung bei Obstruktion.",
    "id": 554
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei welchem Erreger bleibt der Nitrittest im Urinstreifen trotz Infekt häufig negativ?",
    "options": {
      "A": "Enterokokken, weil sie kein Nitrat zu Nitrit reduzieren",
      "B": "Escherichia coli, weil es Nitrat sehr schnell abbaut",
      "C": "Klebsiellen, weil sie Nitrat sofort umwandeln",
      "D": "Proteus mirabilis, weil er harnstoffspaltend ist"
    },
    "answer": "A",
    "explanation": "Nitrit entsteht durch Reduktion von Nitrat und braucht bakterielle Nitratreduktase sowie eine Verweildauer in der Blase von mindestens vier Stunden. Enterokokken bilden kein Nitrit.",
    "id": 555
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei einem Patienten mit Dauerkatheter besteht der Verdacht auf einen Harnwegsinfekt. Wie gewinnen Sie die Urinprobe?",
    "options": {
      "A": "Urin aus dem Auffangbeutel entnehmen, weil dort die größte Menge vorliegt",
      "B": "Urin aus dem liegenden alten Katheter entnehmen",
      "C": "Antibiotika ohne Urinprobe beginnen",
      "D": "Katheter wechseln und Urin aus dem neu gelegten Katheter entnehmen"
    },
    "answer": "D",
    "explanation": "Biofilm am alten Katheter verfälscht die Kultur. Eine Probe aus dem neu gelegten Katheter gibt den Erreger der Blase verlässlich wieder.",
    "id": 556
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein 55-jähriger Mann hat Dysurie, Fieber und eine druckschmerzhafte Prostata. Welche Therapie ist angemessen?",
    "options": {
      "A": "Fosfomycin als Einmalgabe wie bei der Zystitis",
      "B": "Nitrofurantoin über fünf Tage wie bei der Zystitis",
      "C": "Ein prostatagängiges Antibiotikum über mehrere Wochen",
      "D": "Amoxicillin über drei Tage ohne Kultur"
    },
    "answer": "C",
    "explanation": "Bei akuter bakterieller Prostatitis ist ein Mittel mit guter Prostatagängigkeit nötig, die Therapiedauer beträgt mehrere Wochen. Einmalgaben und Kurzzeittherapien reichen nicht.",
    "id": 557
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine 40-jährige Frau hat vier Zystitiden im Jahr. Welches Vorgehen ist zuerst sinnvoll?",
    "options": {
      "A": "Eine Langzeitprophylaxe mit Cotrimoxazol als erste Maßnahme bei Zystitis",
      "B": "Tägliche Blasenspülungen mit Antiseptika",
      "C": "Nichtantibiotische Maßnahmen wie Beratung und Immunprophylaxe, Antibiotika später",
      "D": "Ein Verzicht auf das Trinken, damit der Urin konzentriert bleibt"
    },
    "answer": "C",
    "explanation": "Bei rezidivierenden Infekten gilt zuerst ein stufenweises Vorgehen mit Verhaltensberatung, ausreichender Trinkmenge, Immunprophylaxe oder Methenamin. Antibiotikaprophylaxe ist später eine Option.",
    "id": 558
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Ureterstein von 8 mm verursacht eine Hydronephrose ohne Infekt, die Schmerzen sind kontrolliert. Wie planen Sie?",
    "options": {
      "A": "Ein Abwarten über mindestens sechs Monate ohne Kontrolle der Nierenfunktion",
      "B": "Eine Nephrektomie, weil der Stein groß ist und der Harnstau anhält",
      "C": "Aktive Steinentfernung planen und die Nierenfunktion kontrollieren",
      "D": "Eine alleinige Chemolyse mit Citrat, die bei Calciumsteinen wirksam ist"
    },
    "answer": "C",
    "explanation": "Bei 8 mm ist ein spontaner Abgang eher unwahrscheinlich, bei Harnstau ist die aktive Sanierung sinnvoll. Die Nierenfunktion wird überwacht, ein Infekt macht die Entlastung dringlich.",
    "id": 559
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient mit Harnleiterschiene klagt über Flankenschmerz beim Wasserlassen und Dranggefühl. Wie bewerten Sie das?",
    "options": {
      "A": "Typische Stentsymptome durch Reflux, behandelbar mit Alpha-Blockern",
      "B": "Anzeichen einer Schienenwanderung, die eine sofortige Nephrektomie nötig macht",
      "C": "Ein Zeichen für einen Blasentumor, der sofort operiert werden muss",
      "D": "Ein Hinweis auf eine Allergie gegen das Stentmaterial"
    },
    "answer": "A",
    "explanation": "Reflux von Urin in den Harnleiter beim Wasserlassen und Reizung des Trigonums verursachen häufig Flankenschmerz und Drang. Die Beschwerden sind meist harmlos und lassen sich mit Medikamenten lindern.",
    "id": 560
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei welchem Befund ist eine stationäre Aufnahme bei Nierenkolik angezeigt?",
    "options": {
      "A": "Fieber, Einzelniere, Niereninsuffizienz oder therapierefraktärer Schmerz",
      "B": "Ein Stein von weniger als 3 mm bei erstem Ereignis",
      "C": "Eine leichte Mikrohämaturie ohne weitere Beschwerden und mit gut beherrschtem Schmerz",
      "D": "Ein Alter über 40 Jahre bei guter Schmerzkontrolle"
    },
    "answer": "A",
    "explanation": "Infekt, Einzelniere, Nierenfunktionsstörung und unkontrollierbare Schmerzen gefährden die Niere und erfordern stationäre Behandlung. Kleine Steine ohne Komplikationen werden ambulant geführt.",
    "id": 561
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welche Stellen des Harnleiters gelten als physiologische Engstellen?",
    "options": {
      "A": "Die Nierenkapsel, die Kreuzung mit dem Uterus und der Blasenhals",
      "B": "Das Nierenparenchym, die Papille und die Urethra",
      "C": "Der Nierenkelch, das Bauchfell und der Schließmuskel der Blase",
      "D": "Nierenbeckenabgang, Kreuzung mit den Beckengefäßen und Einmündung in die Blase"
    },
    "answer": "D",
    "explanation": "Steine bleiben typischerweise an den drei Engstellen hängen: Nierenbecken-Harnleiter-Übergang, Überkreuzung der Beckengefäße und Harnleitermündung in die Blase.",
    "id": 562
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Im Urinsediment finden sich briefkuvertförmige Kristalle. Welcher Steintyp ist wahrscheinlich?",
    "options": {
      "A": "Calciumoxalat",
      "B": "Struvit, der sargdeckelförmig aussieht",
      "C": "Cystin, das hexagonal aussieht",
      "D": "Harnsäure, die rautenförmig aussieht"
    },
    "answer": "A",
    "explanation": "Briefkuvertförmige Kristalle sind für Calciumoxalat typisch. Struvit bildet sargdeckelförmige, Cystin sechseckige und Harnsäure rautenförmige Kristalle.",
    "id": 563
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient mit Kolik hat keine Hämaturie. Schließt das einen Harnleiterstein aus?",
    "options": {
      "A": "Ja, ohne Hämaturie ist ein Harnleiterstein praktisch ausgeschlossen",
      "B": "Ja, bei beidseitigen Beschwerden und normaler Sonographie",
      "C": "Nein, jedoch erst bei Steinen über einem Zentimeter Durchmesser",
      "D": "Nein, bei vollständiger Obstruktion kann Blut im Urin fehlen"
    },
    "answer": "D",
    "explanation": "Die Hämaturie fehlt bei einem Teil der Patienten, besonders bei komplettem Verschluss des Harnleiters. Ihr Fehlen schließt einen Stein deshalb nicht aus.",
    "id": 564
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welches Arzneimittel kann Steine bilden, die im CT schlecht sichtbar sind?",
    "options": {
      "A": "Allopurinol, das zu Calciumphosphatsteinen führt",
      "B": "Indinavir",
      "C": "Hydrochlorothiazid, das Oxalatsteine bildet",
      "D": "Cyanocobalamin, das Uratsteine bildet"
    },
    "answer": "B",
    "explanation": "Indinavir und seine Metabolite kristallisieren im Urin und bilden Steine, die in der Nativ-CT kaum zu erkennen sind. Die übrigen Substanzen sind keine typischen Steinbildner.",
    "id": 565
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Ein Patient mit Kolik hat eine eGFR von 25 ml/min. Welche Analgesie ist am besten geeignet?",
    "options": {
      "A": "Diclofenac in hoher Dosis, weil es die Spasmolyse am besten unterstützt",
      "B": "Ibuprofen 800 mg, weil kurzzeitig keine Gefahr droht",
      "C": "Colchicin als Spasmolytikum",
      "D": "Metamizol oder ein Opioid, NSAR vermeiden wegen der Nierenschädigung"
    },
    "answer": "D",
    "explanation": "NSAR können die Nierenfunktion bei vorgeschädigter Niere weiter verschlechtern. Metamizol oder Opioide sind sicherer. Colchicin ist kein Analgetikum bei Kolik.",
    "id": 566
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Welches Antibiotikum ist bei Zystitis in der Schwangerschaft geeignet?",
    "options": {
      "A": "Ciprofloxacin wegen guter Gewebegängigkeit",
      "B": "Doxycyclin wegen breiten Spektrums",
      "C": "Fosfomycin oder ein Cephalosporin wie Cefuroxim",
      "D": "Trimethoprim im ersten Trimenon"
    },
    "answer": "C",
    "explanation": "Fluorchinolone und Tetrazykline sind in der Schwangerschaft zu meiden, Trimethoprim wirkt als Folsäureantagonist. Fosfomycin und Cephalosporine gelten als sicher.",
    "id": 567
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Wie wird eine Pyelonephritis in der Schwangerschaft behandelt?",
    "options": {
      "A": "Stationär mit parenteraler Antibiotikatherapie",
      "B": "Ambulant mit oralem Ciprofloxacin über sieben Tage",
      "C": "Mit Beobachtung ohne Antibiotika",
      "D": "Mit Nitrofurantoin über fünf Tage"
    },
    "answer": "A",
    "explanation": "Die Pyelonephritis erhöht in der Schwangerschaft das Risiko für Sepsis und Frühgeburt. Daher erfolgt eine stationäre, intravenöse Therapie mit geeigneten Antibiotika.",
    "id": 568
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Eine Diabetikerin hat Sepsis, Fieber und im CT Gas im Nierenparenchym. Was ist die Diagnose und Konsequenz?",
    "options": {
      "A": "Ein Harnsäurestein, der durch Alkalisierung des Urins behandelt wird",
      "B": "Ein Normalbefund nach Katheteranlage bei Diabetes mellitus",
      "C": "Eine Nierenzyste, die kontrolliert werden muss",
      "D": "Emphysematöse Pyelonephritis, ein Notfall mit Antibiotika und Entlastung"
    },
    "answer": "D",
    "explanation": "Gasbildende Erreger im Parenchym bei Diabetes kennzeichnen die emphysematöse Pyelonephritis mit hoher Sterblichkeit. Sie erfordert sofortige Antibiose und Fokussanierung.",
    "id": 569
  },
  {
    "domain": "nephrolithiasis_harnwege",
    "question": "Bei einem Patienten mit Calciumoxalatsteinen und Hypozitraturie ist welche Therapie sinnvoll?",
    "options": {
      "A": "Ammoniumchlorid zur Ansäuerung des Urins",
      "B": "Kaliumcitrat zur Erhöhung der Citratausscheidung",
      "C": "Kaliumchlorid zur Elektrolytkorrektur",
      "D": "Calciumcarbonat in hoher Dosis zur Bindung von Oxalat"
    },
    "answer": "B",
    "explanation": "Citrat bindet Calcium im Urin und hemmt die Kristallbildung. Kaliumcitrat erhöht außerdem den Urin-pH. Ansäuernde Mittel senken die Citratausscheidung weiter.",
    "id": 570
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine 28-jährige Frau stellt sich in der 6. Woche nach der letzten Periode mit einseitigen Unterbauchschmerzen und leichter Schmierblutung vor. Kreislauf stabil, β-hCG 2400 mIU/ml, transvaginal keine Fruchthöhle im Cavum uteri, kein freies Blut im Douglas-Raum. Welches Vorgehen ist bei Verdacht auf eine Extrauteringravidität vertretbar?",
    "options": {
      "A": "Oxytocin-Infusion über zwölf Stunden, um die Ausstoßung der Schwangerschaft aus der Tube anzuregen",
      "B": "Methotrexat i.m. mit hCG-Kontrollen, sofern die Patientin stabil ist und das hCG niedrig liegt",
      "C": "Ambulante Ausschabung der Gebärmutter zur Gewinnung von Schwangerschaftsgewebe und anschließende Entlassung",
      "D": "Abwarten bis zur nächsten Regelblutung und Wiedervorstellung bei zunehmenden Beschwerden"
    },
    "answer": "B",
    "explanation": "Bei stabilem Kreislauf, kleinem Befund und niedrigem hCG ist die medikamentöse Therapie mit Methotrexat möglich, begleitet von hCG-Verlaufskontrollen. Eine Kürettage entfernt keine Tubenschwangerschaft, Oxytocin löst sie nicht aus, und Abwarten ohne Kontrolle riskiert eine Ruptur.",
    "id": 571
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine 31-Jährige in der 7. Schwangerschaftswoche bricht mit plötzlichem, starkem Unterbauchschmerz und Schulterschmerz rechts zusammen. RR 80/50 mmHg, Puls 128/min, sonographisch viel freie Flüssigkeit im Douglas-Raum und im Morison-Pouch. Was ist jetzt richtig?",
    "options": {
      "A": "Sonographische Kontrolle in zwei Tagen und bis dahin Bettruhe auf der Normalstation mit Schmerzmittel",
      "B": "Methotrexat i.m. geben und die Patientin nach 48 Stunden zur hCG-Kontrolle wieder einbestellen",
      "C": "Zwei großlumige Zugänge, Volumen, Kreuzblut, dann zügig Notfall-Laparoskopie oder Laparotomie",
      "D": "Ambulante Kürettage am nächsten Tag, da die Schwangerschaft nicht intakt sein kann"
    },
    "answer": "C",
    "explanation": "Schock und Hämoperitoneum bedeuten eine rupturierte Extrauteringravidität. Die Blutung muss operativ gestillt werden, parallel laufen Volumenersatz und Kreuzblut. Methotrexat ist bei Instabilität kontraindiziert, und Abwarten oder Kürettage ändern an der Blutungsquelle nichts.",
    "id": 572
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Vorgeschichte erhöht das Risiko für eine Extrauteringravidität am deutlichsten?",
    "options": {
      "A": "Eine frühere Eileiterentzündung, zum Beispiel durch eine Chlamydieninfektion",
      "B": "Eine Rhesus-negative Blutgruppe der Mutter bei der ersten Schwangerschaft",
      "C": "Die Einnahme einer Kombinationspille über mehrere Jahre vor der Schwangerschaft",
      "D": "Eine unkomplizierte Spontangeburt vor fünf Jahren ohne Besonderheiten"
    },
    "answer": "A",
    "explanation": "Tubenschädigungen nach Adnexitis, Voroperationen oder früherer Extrauteringravidität stören den Transport der befruchteten Eizelle. Parität, Pille und Rhesusfaktor sind keine relevanten Risikofaktoren für eine ektope Einnistung.",
    "id": 573
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer Patientin mit positivem Schwangerschaftstest und Unterbauchschmerz beträgt das β-hCG 3500 mIU/ml, und transvaginal ist der Uterus leer. Wie ist der Befund zu bewerten?",
    "options": {
      "A": "Typisch für einen abgeschlossenen Abort, bei dem das hCG im Serum weiterhin ansteigt",
      "B": "Beweisend für eine Blasenmole, die an einem leeren Cavum uteri mit hohem hCG zu erkennen ist",
      "C": "Unauffällig, weil eine Fruchthöhle sonographisch erst ab einem hCG von etwa 20 000 mIU/ml zu erkennen ist",
      "D": "Verdacht auf Extrauteringravidität, da im Uterus bereits eine Fruchthöhle sichtbar sein sollte"
    },
    "answer": "D",
    "explanation": "Ab einem hCG von etwa 1500 bis 2000 mIU/ml sollte transvaginal eine Fruchthöhle im Uterus darstellbar sein. Fehlt sie, ist eine ektope Schwangerschaft bis zum Beweis des Gegenteils anzunehmen. Ein Abort ginge mit fallendem hCG einher.",
    "id": 574
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Rhesus-negative Patientin mit gesicherter Extrauteringravidität soll behandelt werden. Welche Aussage zur Anti-D-Prophylaxe trifft zu?",
    "options": {
      "A": "Anti-D-Immunglobulin 300 µg wird innerhalb von 72 Stunden gegeben, sofern keine Sensibilisierung besteht",
      "B": "Die Gabe erfolgt erst, wenn der indirekte Coombs-Test eine Antikörperbildung gezeigt hat",
      "C": "Anti-D wird erst nach der Geburt eines Rhesus-positiven Kindes gegeben, nicht schon bei einer Frühschwangerschaft",
      "D": "Eine Gabe ist überflüssig, weil ohne vitales Kind kein fetales Blut in den Kreislauf der Mutter gelangt"
    },
    "answer": "A",
    "explanation": "Auch bei Extrauteringravidität, Abort oder Blutung im ersten Trimenon kann fetales Blut übertreten. Eine Rhesus-negative, noch nicht sensibilisierte Frau erhält Anti-D innerhalb von 72 Stunden. Bei bereits vorhandenen Antikörpern käme die Prophylaxe zu spät.",
    "id": 575
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 35. SSW hat bei zwei Messungen im Abstand von sechs Stunden 152/96 mmHg und eine Proteinurie von 0,5 g in 24 Stunden. Vor der 20. SSW war der Blutdruck normal. Welche Diagnose passt?",
    "options": {
      "A": "HELLP-Syndrom, das Hämolyse, erhöhte Leberwerte und Thrombozytopenie voraussetzt",
      "B": "Präeklampsie, also Hypertonie nach der 20. SSW mit neu aufgetretener Proteinurie",
      "C": "Gestationshypertonie, die ausdrücklich ohne Proteinurie und ohne Organbeteiligung definiert ist",
      "D": "Chronische Hypertonie, die bereits vor der 20. SSW bestanden haben müsste"
    },
    "answer": "B",
    "explanation": "Neu aufgetretener Bluthochdruck nach der 20. SSW zusammen mit einer Proteinurie erfüllt die Definition der Präeklampsie. Ohne Proteinurie spräche man von Gestationshypertonie, und für HELLP fehlen die Laborveränderungen.",
    "id": 576
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "In der 34. SSW misst man 172/116 mmHg, die Patientin hat Kopfschmerzen. Welche Medikamentenwahl ist geeignet?",
    "options": {
      "A": "Candesartan oral, da Sartane in der Schwangerschaft bevorzugt eingesetzt werden",
      "B": "Urapidil i.v. oder Nifedipin oral zur schrittweisen Blutdrucksenkung",
      "C": "Hydrochlorothiazid hochdosiert, um das erhöhte Plasmavolumen der Schwangeren auszuschwemmen",
      "D": "Enalapril i.v., weil ACE-Hemmer den Blutdruck schnell und zuverlässig senken"
    },
    "answer": "B",
    "explanation": "Urapidil, Labetalol, Nifedipin und Methyldopa sind in der Schwangerschaft etabliert. ACE-Hemmer und Sartane sind fetotoxisch. Thiazide sind ungeeignet, da bei Präeklampsie das Plasmavolumen eher vermindert ist.",
    "id": 577
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Patientin unter Ramipril stellt in der 8. SSW fest, dass sie schwanger ist. Was ist richtig?",
    "options": {
      "A": "Die Dosis halbieren und im Verlauf der Schwangerschaft wieder auf die volle Dosis steigern",
      "B": "Ramipril bis zur 12. SSW weiter einnehmen, weil die Organanlage im ersten Trimenon abgeschlossen ist",
      "C": "Auf Candesartan wechseln, da Sartane im Gegensatz zu ACE-Hemmern ungefährlich sind",
      "D": "Ramipril sofort absetzen und auf Nifedipin retard, Methyldopa oder Labetalol umstellen"
    },
    "answer": "D",
    "explanation": "ACE-Hemmer und Sartane sind fetotoxisch, vor allem für die fetale Niere, mit Oligohydramnion und Schädelanomalien. Sie werden bei Feststellung der Schwangerschaft abgesetzt und durch verträgliche Antihypertensiva ersetzt.",
    "id": 578
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Dosierung von Magnesiumsulfat ist zur Eklampsieprophylaxe bei schwerer Präeklampsie üblich?",
    "options": {
      "A": "Aufsättigung mit 4 bis 6 g über 15 bis 20 Minuten, danach 1 bis 2 g pro Stunde",
      "B": "Bolus von 20 g über zwei Minuten, anschließend 10 g pro Stunde bis zur Geburt",
      "C": "Dauerinfusion mit 10 g pro Stunde ohne vorherige Aufsättigung und ohne Spiegelkontrolle",
      "D": "Orale Gabe von 500 mg dreimal täglich bis zum Normalwert des Blutdrucks"
    },
    "answer": "A",
    "explanation": "Üblich ist eine Aufsättigung mit 4 bis 6 g Magnesiumsulfat über 15 bis 20 Minuten, gefolgt von einer Erhaltungsdosis von 1 bis 2 g pro Stunde. Deutlich höhere Dosen führen rasch zur Intoxikation, orale Gabe wirkt für diese Indikation zu langsam.",
    "id": 579
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Unter einer Magnesiuminfusion bei Präeklampsie fällt bei der Kontrolle als Erstes welches Zeichen auf, wenn der Magnesiumspiegel zu hoch wird?",
    "options": {
      "A": "Anstieg der Herzfrequenz auf über 120 pro Minute in Ruhe",
      "B": "Auftreten von Muskelfaszikulationen im Gesicht und am Rumpf",
      "C": "Abschwächung bis Verlust der Patellarsehnenreflexe",
      "D": "Weite, lichtstarre Pupillen mit Lidflattern und Unruhe"
    },
    "answer": "C",
    "explanation": "Bei steigendem Magnesiumspiegel erlöschen zuerst die Sehnenreflexe, später folgen Atemdepression und Herzrhythmusstörungen. Deshalb werden Reflexstatus, Atemfrequenz und Urinausscheidung unter der Therapie regelmäßig geprüft.",
    "id": 580
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Unter Magnesiumsulfat-Infusion hat eine Patientin eine Atemfrequenz von 8 pro Minute und fehlende Patellarsehnenreflexe. Was ist sofort zu tun?",
    "options": {
      "A": "Magnesiumdosis halbieren und die Reflexe nach einer Stunde erneut prüfen",
      "B": "Flumazenil 0,2 mg i.v. geben und die Infusion unverändert fortsetzen",
      "C": "Infusion stoppen und Calciumgluconat 10 Prozent langsam i.v. geben",
      "D": "Naloxon 0,4 mg i.v. geben, da es sich um eine Atemdepression handelt"
    },
    "answer": "C",
    "explanation": "Fehlende Reflexe und Bradypnoe zeigen eine Magnesiumintoxikation an. Die Infusion wird beendet, und Calcium antagonisiert die Wirkung. Naloxon und Flumazenil wirken an anderen Rezeptoren und helfen hier nicht.",
    "id": 581
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Die Urinausscheidung einer Patientin unter Magnesiumsulfat liegt bei etwa 15 ml pro Stunde. Was folgt daraus?",
    "options": {
      "A": "Furosemid wird zusätzlich gegeben und die Magnesiumdosis bleibt unverändert",
      "B": "Eine geringe Diurese verlangt eine Dosissteigerung, weil Magnesium dann schlechter wirkt",
      "C": "Magnesium wird in der Leber abgebaut, die Diurese spielt für die Dosierung keine Rolle",
      "D": "Magnesium wird renal ausgeschieden, daher sind Dosisreduktion und Spiegelkontrolle nötig"
    },
    "answer": "D",
    "explanation": "Magnesium wird fast ausschließlich über die Niere eliminiert. Bei einer Diurese unter etwa 30 ml pro Stunde droht die Kumulation, deshalb sind Dosis und Serumspiegel anzupassen.",
    "id": 582
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Schwangere in der 36. SSW mit bekannter Präeklampsie erleidet einen tonisch-klonischen Krampfanfall. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Notsectio bereits während des Anfalls, ohne vorherige Stabilisierung der Mutter",
      "B": "Phenytoin aufsättigen und die Schwangerschaft unter engmaschiger Kontrolle fortführen",
      "C": "Diazepam 10 mg i.v. als Mittel der ersten Wahl und weitere Überwachung bis zum errechneten Termin",
      "D": "Magnesiumsulfat i.v., Atemweg sichern, Seitenlage, nach Stabilisierung zügige Entbindung"
    },
    "answer": "D",
    "explanation": "Bei Eklampsie ist Magnesiumsulfat Mittel der Wahl, Benzodiazepine und Phenytoin sind unterlegen. Zuerst wird die Mutter stabilisiert, dann die Geburt zügig beendet. Eine Sectio während des Anfalls gefährdet Mutter und Kind.",
    "id": 583
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 33. SSW hat Oberbauchschmerzen und Übelkeit. Labor: Thrombozyten 70/nl, AST 210 U/l, LDH 900 U/l, Haptoglobin erniedrigt, RR 165/105 mmHg. Welche Diagnose und welcher Plan passen?",
    "options": {
      "A": "Schwangerschaftscholestase, Ursodesoxycholsäure und ambulante Kontrolle in einer Woche",
      "B": "HELLP-Syndrom, Stabilisierung mit Magnesium und Antihypertensiva, danach Entbindung",
      "C": "Immunthrombozytopenie, Prednisolon und Fortführung der Schwangerschaft bis zum Termin",
      "D": "Akute Cholezystitis, elektive Cholezystektomie nach der Geburt unter Antibiotikagabe"
    },
    "answer": "B",
    "explanation": "Hämolyse mit LDH-Anstieg, erhöhte Leberenzyme und niedrige Thrombozyten bei Hypertonie kennzeichnen ein HELLP-Syndrom. Es bedroht Mutter und Kind und wird nach Stabilisierung durch Entbindung beendet.",
    "id": 584
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei drohender Frühgeburt in der 31+0 SSW soll die fetale Lungenreifung gefördert werden. Welche Maßnahme ist üblich?",
    "options": {
      "A": "Betamethason 12 mg i.m., zweite Dosis nach 24 Stunden",
      "B": "Prednisolon 50 mg i.v. als einmalige Gabe vor der Verlegung",
      "C": "Hydrocortison 100 mg oral zweimal täglich über eine Woche",
      "D": "Dexamethason 4 mg oral einmalig am Tag der Aufnahme"
    },
    "answer": "A",
    "explanation": "Zur Induktion der Lungenreife werden Betamethason oder Dexamethason in einem festen Schema gegeben, üblich sind zwei Gaben Betamethason im Abstand von 24 Stunden. Prednisolon und Hydrocortison werden von der Plazenta weitgehend inaktiviert.",
    "id": 585
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Maßnahme senkt bei einer Hochrisikoschwangeren mit früherer Präeklampsie das Risiko eines erneuten Auftretens?",
    "options": {
      "A": "Hochdosierte Acetylsalicylsäure mit 1000 mg täglich ab der 28. SSW",
      "B": "Magnesium oral 500 mg zur Nacht ab der 20. SSW bis zur Geburt",
      "C": "Niedrig dosierte Acetylsalicylsäure, zum Beispiel 150 mg abends, ab etwa der 12. SSW",
      "D": "Niedermolekulares Heparin in prophylaktischer Dosis ab positivem Schwangerschaftstest"
    },
    "answer": "C",
    "explanation": "Bei erhöhtem Risiko wird niedrig dosierte ASS abends ab dem ersten Trimenon, etwa ab der 12. SSW, bis kurz vor Termin empfohlen. Heparin und orales Magnesium haben diese Wirkung nicht, hohe ASS-Dosen erhöhen die Blutungsneigung.",
    "id": 586
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 32. SSW bemerkt plötzlich eine schmerzlose, hellrote Blutung ohne Wehen. Was ist der erste Schritt?",
    "options": {
      "A": "Amniotomie, um die Geburt rasch in Gang zu bringen und die Blutung zu beenden",
      "B": "Stationäre Aufnahme, CTG, Sonographie zur Plazentalage, keine digitale Austastung",
      "C": "Digitale vaginale Untersuchung zur Beurteilung des Muttermundes und der Plazentalage",
      "D": "Ambulante Kontrolle nach einer Woche, da die Blutung gering und schmerzlos ist"
    },
    "answer": "B",
    "explanation": "Schmerzlose helle Blutung im dritten Trimenon spricht für eine Placenta praevia. Die Plazentalage wird sonographisch geklärt, eine digitale Untersuchung kann eine massive Blutung auslösen.",
    "id": 587
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer Patientin in der 37. SSW besteht eine Placenta praevia totalis. Welcher Geburtsmodus ist richtig?",
    "options": {
      "A": "Primäre Sectio caesarea, geplant gegen Ende der Schwangerschaft",
      "B": "Geburtseinleitung mit Prostaglandin und bei Misserfolg Vakuumextraktion",
      "C": "Vaginale Geburt mit anschließender Zangenentbindung bei Wehenschwäche",
      "D": "Spontangeburt mit Oxytocin-Unterstützung unter kontinuierlichem CTG"
    },
    "answer": "A",
    "explanation": "Eine Plazenta, die den inneren Muttermund bedeckt, verlegt den Geburtsweg und würde bei der Eröffnung stark bluten. Deshalb ist die Sectio indiziert, bei Blutung auch vorzeitig als Notfall.",
    "id": 588
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "In der 34. SSW treten bei einer Patientin mit Hypertonie plötzlich starke Dauerschmerzen im Unterbauch, dunkle Blutung, ein bretthart tastbarer Uterus und eine fetale Bradykardie auf. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Vasa praevia mit Gefäßriss",
      "B": "Zervixpolyp mit Kontaktblutung",
      "C": "Placenta praevia marginalis",
      "D": "Vorzeitige Plazentalösung"
    },
    "answer": "D",
    "explanation": "Dauerschmerz, ein hartes Abdomen, dunkles Blut und fetale Gefährdung bei Hypertonie sind klassisch für die Abruptio placentae. Die Placenta praevia blutet typischerweise schmerzlos und hellrot.",
    "id": 589
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Komplikation droht bei einer ausgedehnten vorzeitigen Plazentalösung für die Mutter besonders?",
    "options": {
      "A": "Anstieg des Fibrinogens mit erhöhter Thromboseneigung im Wochenbett",
      "B": "Verbrauchskoagulopathie mit Abfall von Fibrinogen und Thrombozyten",
      "C": "Polyglobulie durch chronische Hypoxie mit erhöhtem Hämatokrit",
      "D": "Hyperkalzämie durch Verkalkung der abgelösten Plazenta"
    },
    "answer": "B",
    "explanation": "Aus der geschädigten Plazenta gelangt Thromboplastin in den Kreislauf, was eine Verbrauchskoagulopathie auslösen kann. Das Blutungsrisiko steigt dadurch weiter, auch für die Atonie nach der Geburt.",
    "id": 590
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Nach Blasensprung blutet eine Schwangere plötzlich vaginal, und das CTG zeigt sofort eine Bradykardie des Kindes. Der Uterus ist weich, die Mutter kreislaufstabil. Was liegt vor und was ist zu tun?",
    "options": {
      "A": "Mekoniumaspiration, Amnioinfusion und weitere Beobachtung",
      "B": "Zervixinsuffizienz, Anlage einer Cerclage in Narkose",
      "C": "Placenta praevia totalis, Tokolyse und Abwarten bis zum Blutungsende",
      "D": "Vasa praevia mit Riss fetaler Gefäße, sofortige Notsectio"
    },
    "answer": "D",
    "explanation": "Blutung zum Zeitpunkt des Blasensprungs mit fetaler Bradykardie bei stabiler Mutter deutet auf zerrissene Nabelschnurgefäße in den Eihäuten hin. Das Kind verblutet in Minuten, daher ist die Notsectio indiziert.",
    "id": 591
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Patientin mit Zustand nach Sectio hat unter der Geburt plötzlich heftigen Schmerz, die Wehen hören auf, das CTG zeigt eine Bradykardie, und der vorangehende Teil weicht zurück. Welche Diagnose ist zu stellen?",
    "options": {
      "A": "Schulterdystokie, McRoberts-Manöver und suprapubischer Druck",
      "B": "Wehensturm, Gabe eines Tokolytikums und weitere Beobachtung",
      "C": "Physiologischer Wehenpause, Fortsetzung der Oxytocin-Infusion",
      "D": "Uterusruptur, Notlaparotomie und Entbindung"
    },
    "answer": "D",
    "explanation": "Eine Narbe nach Sectio kann unter Wehen reißen. Typisch sind plötzlicher Schmerz, Sistieren der Wehen, fetale Bradykardie und Höhertreten des vorangehenden Teils. Die operative Entbindung muss sofort erfolgen.",
    "id": 592
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Ab welchem Blutverlust nach vaginaler Geburt spricht man von einer postpartalen Hämorrhagie?",
    "options": {
      "A": "Mehr als 500 ml",
      "B": "Mehr als 1500 ml",
      "C": "Mehr als 250 ml",
      "D": "Mehr als 2000 ml"
    },
    "answer": "A",
    "explanation": "Nach vaginaler Geburt gilt ein Blutverlust über 500 ml als postpartale Hämorrhagie, nach Sectio über 1000 ml. Schwere Verläufe mit Kreislaufwirkung können auch bei geringeren Mengen vorliegen.",
    "id": 593
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Ursache aus den vier T der postpartalen Blutung ist die häufigste?",
    "options": {
      "A": "Tonus, also die Uterusatonie",
      "B": "Trauma, also eine Geburtsverletzung",
      "C": "Tissue, also zurückgebliebenes Gewebe",
      "D": "Thrombin, also eine Gerinnungsstörung"
    },
    "answer": "A",
    "explanation": "Die Uterusatonie verursacht den größten Anteil der postpartalen Blutungen. Geburtsverletzungen, Plazentareste und Gerinnungsstörungen sind seltener, müssen aber bei Persistenz der Blutung gezielt gesucht werden.",
    "id": 594
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Nach der Geburt blutet eine Frau stark, der Uterus ist weich und hoch stehend. Welche Erstmaßnahmen sind richtig?",
    "options": {
      "A": "Tamponade der Scheide mit Mull und anschließende Beobachtung auf der Station über Nacht",
      "B": "Gabe von Furosemid i.v. zur Verminderung der Durchblutung des Uterus und der Blutung",
      "C": "Fundusmassage oder bimanuelle Kompression, Blase entleeren, Oxytocin i.v.",
      "D": "Sofortige Hysterektomie ohne vorherige medikamentöse Therapie"
    },
    "answer": "C",
    "explanation": "Ein weicher Uterus zeigt eine Atonie. Mechanische Kompression, leere Blase und Oxytocin lassen die Muskulatur kontrahieren. Die Hysterektomie ist die letzte Option, eine Scheidentamponade verdeckt nur die Blutung.",
    "id": 595
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer atonischen Blutung nach Geburt hat die Patientin eine schwere Präeklampsie mit 165/105 mmHg. Welches Uterotonikum ist kontraindiziert?",
    "options": {
      "A": "Misoprostol rektal oder sublingual als ergänzende Uterotonikagabe",
      "B": "Methylergometrin wegen Gefäßverengung und Blutdruckanstieg",
      "C": "Oxytocin als langsame Infusion nach vorsichtigem Bolus bei stabilem Kreislauf",
      "D": "Carbetocin als einmalige intravenöse Gabe unter Kreislaufüberwachung"
    },
    "answer": "B",
    "explanation": "Mutterkornalkaloide wie Methylergometrin verengen die Gefäße und können eine hypertensive Krise auslösen. Bei Hypertonie und Präeklampsie sind Oxytocin, Carbetocin und Misoprostol die Alternativen.",
    "id": 596
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Zur Senkung des Blutverlusts bei postpartaler Hämorrhagie wird Tranexamsäure eingesetzt. Welche Angabe stimmt?",
    "options": {
      "A": "Vitamin K 10 mg i.v. als Ersatz, da Tranexamsäure erst nach 24 Stunden wirkt",
      "B": "1 g i.v., möglichst früh, spätestens drei Stunden nach der Geburt",
      "C": "Protamin 1000 IE i.v. zur Neutralisation der vermuteten Heparinwirkung",
      "D": "Desmopressin 0,3 µg pro kg als Kurzinfusion bei Thrombozytenmangel"
    },
    "answer": "B",
    "explanation": "Tranexamsäure hemmt die Fibrinolyse. Die Gabe von 1 g i.v. senkt die blutungsbedingte Sterblichkeit, wenn sie früh erfolgt, am besten innerhalb von drei Stunden. Die anderen Substanzen sind bei Atonie nicht indiziert.",
    "id": 597
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Die Plazenta löst sich nicht, die Frau blutet deutlich. Welches Vorgehen ist indiziert?",
    "options": {
      "A": "Kräftiger Zug an der Nabelschnur bis zur Lösung der Plazenta",
      "B": "Abwarten bis zu 24 Stunden, auch wenn die Blutung weiterhin anhält",
      "C": "Kristeller-Handgriff mit Druck auf den Fundus zur Austreibung der Plazenta",
      "D": "Manuelle Plazentalösung in Analgesie oder Narkose, danach Uterotonika"
    },
    "answer": "D",
    "explanation": "Bei Plazentaretention mit Blutung wird die Plazenta manuell gelöst. Gewaltsamer Zug an der Nabelschnur kann eine Uterusinversion verursachen, der Fundusdruck erhöht das Risiko ebenfalls.",
    "id": 598
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Atonie bleibt trotz Oxytocin, Sulproston und Misoprostol bestehen, der Kreislauf ist noch stabil. Welcher nächste Schritt ist angemessen?",
    "options": {
      "A": "Abwarten für sechs Stunden unter Beobachtung der Blutung und Messung des Hb",
      "B": "Oxytocin als 40-IE-Bolus zusätzlich zur laufenden Infusion",
      "C": "Gabe von Furosemid zur Verminderung des zirkulierenden Blutvolumens",
      "D": "Intrauterine Ballontamponade, zum Beispiel mit einem Bakri-Ballon"
    },
    "answer": "D",
    "explanation": "Bei Versagen der Uterotonika ist eine Ballontamponade eine wirksame, wenig invasive Maßnahme, bevor operative Verfahren wie Kompressionsnähte oder Hysterektomie erwogen werden. Ein hoher Oxytocin-Bolus kann schwere Hypotonie auslösen.",
    "id": 599
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer Geburt ist der Kopf geboren, zieht sich aber zurück, die Schulter bleibt hinter der Symphyse stecken. Welche Erstmaßnahme ist richtig?",
    "options": {
      "A": "Vakuumextraktion am bereits geborenen Kopf zur Verstärkung des Zugs",
      "B": "Hilfe alarmieren, McRoberts-Manöver und suprapubischer Druck",
      "C": "Fundusdruck nach Kristeller, um das Kind herauszupressen",
      "D": "Kräftiger Zug am kindlichen Kopf nach unten, bis die Schulter folgt"
    },
    "answer": "B",
    "explanation": "Bei Schulterdystokie wird Hilfe geholt, die Beine der Mutter werden stark gebeugt und abduziert (McRoberts), und suprapubischer Druck löst die Schulter. Starker Zug und Fundusdruck verschärfen die Einkeilung und erhöhen das Plexusrisiko.",
    "id": 600
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Das McRoberts-Manöver und der suprapubische Druck führen bei einer Schulterdystokie nicht zum Erfolg. Was folgt als Nächstes?",
    "options": {
      "A": "Zavanelli-Manöver als erste Maßnahme, bevor weitere Handgriffe versucht werden",
      "B": "Weiteres Abwarten auf die nächste Wehe mit zusätzlichem Fundusdruck",
      "C": "Innere Manöver wie Rubin II oder Woods und Entwicklung des hinteren Arms",
      "D": "Episiotomie als alleinige Maßnahme und weiterer Zug am kindlichen Kopf"
    },
    "answer": "C",
    "explanation": "Reichen die äußeren Maßnahmen nicht, werden innere Manöver angeschlossen: Drehung der Schultern oder Entwicklung des hinteren Arms, außerdem gegebenenfalls Episiotomie oder Vierfüßlerlage. Das Zavanelli-Manöver bleibt die letzte Rückzugsoption.",
    "id": 601
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welcher Befund erhöht das Risiko für eine Schulterdystokie am stärksten?",
    "options": {
      "A": "Fetale Wachstumsrestriktion bei kleiner Mutter",
      "B": "Mütterlicher Gestationsdiabetes mit fetaler Makrosomie",
      "C": "Frühgeburt vor der 34. SSW mit niedrigem Geburtsgewicht",
      "D": "Beckenendlage des Kindes bei unauffälligem Gewicht"
    },
    "answer": "B",
    "explanation": "Ein großes Kind, besonders bei Diabetes der Mutter, bleibt leichter mit den Schultern hängen. Kleine und frühgeborene Kinder passen meist ungehindert durch das Becken.",
    "id": 602
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche Komplikation sieht man beim Neugeborenen nach einer Schulterdystokie am häufigsten?",
    "options": {
      "A": "Fazialisparese durch Zangendruck mit begleitendem Kephalhämatom",
      "B": "Hüftdysplasie mit Luxation des Hüftgelenks",
      "C": "Obere Armplexusparese (Erb) und Klavikulafraktur",
      "D": "Kephalhämatom mit nachfolgendem Hydrozephalus"
    },
    "answer": "C",
    "explanation": "Durch Zug an Kopf und Schulter wird der Plexus brachialis gedehnt, und das Schlüsselbein kann brechen. Hypoxie ist ein weiteres Risiko. Hüftdysplasie und Duodenalatresie haben keinen Bezug zum Geburtsvorgang.",
    "id": 603
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Nach Blasensprung tastet man bei einer Frau in den Wehen eine pulsierende Schlinge in der Scheide, und das CTG zeigt eine Bradykardie. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Rückenlage mit Verstärkung der Wehen durch Oxytocin, um die Geburt zu beschleunigen",
      "B": "Die Nabelschnur in die Gebärmutter zurückschieben und die Spontangeburt abwarten",
      "C": "Amniotomie wiederholen und das CTG über eine halbe Stunde weiter beobachten",
      "D": "Vorangehenden Teil anheben, Knie-Ellenbogen-Lage, Tokolyse und Notsectio"
    },
    "answer": "D",
    "explanation": "Beim Nabelschnurvorfall wird die Schnur durch den Kopf komprimiert. Der Druck wird manuell vom Kind genommen, die Mutter kommt in Knie-Ellenbogen-Lage, Wehen werden gehemmt, und die Notsectio folgt. Reposition oder Wehenverstärkung gefährden das Kind.",
    "id": 604
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Schwangere mit Nabelschnurvorfall wird in den OP gebracht. Welche Maßnahme entlastet die Nabelschnur während des Transports?",
    "options": {
      "A": "Flache Rückenlagerung ohne Hochlagerung des Beckens",
      "B": "Entleerung der Blase per Katheter, damit der Kopf tiefer treten kann",
      "C": "Retrograde Blasenfüllung mit etwa 500 ml, um den vorangehenden Teil anzuheben",
      "D": "Druck auf den Fundus, damit der Kopf rasch ins Becken eintritt"
    },
    "answer": "C",
    "explanation": "Durch Auffüllen der Blase wird der vorangehende Teil angehoben und der Druck auf die Nabelschnur sinkt. Alternativ hilft die Hochlagerung des Beckens. Fundusdruck oder Flachlagerung verstärken die Kompression.",
    "id": 605
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Während einer Sectio caesarea entwickelt eine Frau plötzlich Atemnot, Zyanose, Hypotonie und einen Krampfanfall, danach blutet es diffus. Welche Diagnose und welche Therapie passen?",
    "options": {
      "A": "Eklampsie, Magnesiumsulfat und Fortsetzung der Operation ohne weitere Maßnahmen",
      "B": "Fruchtwasserembolie, Kreislauf- und Atemunterstützung, Gerinnungssubstitution",
      "C": "Spannungspneumothorax, Thoraxdrainage und Rückkehr in den Aufwachraum",
      "D": "Hypoglykämie, Glukose i.v. und Fortsetzung der Narkose"
    },
    "answer": "B",
    "explanation": "Akute Hypoxie, Schock und Koagulopathie während Geburt oder Sectio sind typisch für die Fruchtwasserembolie. Die Therapie ist supportiv mit Reanimation, Beatmung und Substitution von Gerinnungsfaktoren.",
    "id": 606
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer Schwangeren in der 30. SSW kommt es zum Kreislaufstillstand. Welche Besonderheit der Reanimation gilt?",
    "options": {
      "A": "Kompressionen in Rückenlage ohne Verlagerung bis zum Eintreffen des Geburtshilfeteams nach 15 Minuten",
      "B": "Manuelle Linksverlagerung des Uterus, Notfall-Sectio bei fehlendem Kreislauf nach etwa vier Minuten",
      "C": "Verzicht auf die Defibrillation, weil der Schock das Kind schädigt",
      "D": "Beginn der Reanimation erst nach Entbindung des Kindes durch einen Geburtshelfer"
    },
    "answer": "B",
    "explanation": "Ab der zweiten Schwangerschaftshälfte komprimiert der Uterus die Vena cava, daher wird er manuell nach links verlagert. Gelingt keine Rückkehr des Kreislaufs, soll nach etwa vier Minuten die Entbindung erfolgen, um die Reanimation zu erleichtern.",
    "id": 607
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Schwangere zeigt bei Kammerflimmern keine Reaktion auf Kompressionen. Was gilt für die Defibrillation?",
    "options": {
      "A": "Sie wird wie bei anderen Patienten mit üblichen Energien durchgeführt",
      "B": "Sie wird mit halber Energie durchgeführt, um das Kind zu schonen",
      "C": "Sie wird durch eine Adrenalingabe ersetzt, solange das Kind noch lebt",
      "D": "Sie wird verschoben, bis der Uterus durch eine Sectio entleert wurde"
    },
    "answer": "A",
    "explanation": "Die Defibrillation gefährdet das Kind nicht und ist die wichtigste Maßnahme beim Kammerflimmern. Die Mutter hat Vorrang, weil das Überleben des Kindes von ihrem Kreislauf abhängt.",
    "id": 608
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Wie sieht die routinemäßige Anti-D-Prophylaxe bei einer Rhesus-negativen Schwangeren aus?",
    "options": {
      "A": "Anti-D bei Geburt eines Kindes, gleich welchen Rhesusfaktors es hat",
      "B": "Anti-D wird erst nach der Geburt gegeben, in der Schwangerschaft wird keine Prophylaxe empfohlen",
      "C": "Anti-D im ersten Trimenon bei positivem Test, danach wird die Gabe in der Schwangerschaft nicht mehr wiederholt",
      "D": "Anti-D 300 µg in der 28. bis 30. SSW und binnen 72 Stunden nach Geburt eines Rhesus-positiven Kindes"
    },
    "answer": "D",
    "explanation": "Die Standardprophylaxe besteht aus einer Gabe in der 28. bis 30. SSW und einer weiteren Gabe nach der Geburt, wenn das Kind Rhesus-positiv ist. Bei einem Rhesus-negativen Kind ist die Postpartalgabe nicht nötig.",
    "id": 609
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Rhesus-negative Frau mit negativem indirektem Coombs-Test hatte in der 17. SSW eine Fruchtwasseruntersuchung. Wie ist weiter zu verfahren?",
    "options": {
      "A": "Gabe erst im dritten Trimenon gemeinsam mit der Routineprophylaxe",
      "B": "Keine Gabe, da im zweiten Trimenon kein fetaler Blutübertritt zu erwarten ist",
      "C": "Anti-D 300 µg i.m. innerhalb von 72 Stunden nach dem Eingriff",
      "D": "Gabe erst bei Nachweis von Antikörpern im Serum"
    },
    "answer": "C",
    "explanation": "Invasive Eingriffe wie Amniozentese können fetale Zellen in den mütterlichen Kreislauf bringen. Eine nicht sensibilisierte Rhesus-negative Frau erhält deshalb Anti-D binnen 72 Stunden.",
    "id": 610
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Wozu dient der Kleihauer-Betke-Test nach einer Blutung in der Spätschwangerschaft bei einer Rhesus-negativen Frau?",
    "options": {
      "A": "Zur Abschätzung der fetomaternalen Transfusion und damit der nötigen Anti-D-Dosis",
      "B": "Zur Bestimmung des Bilirubins im Fruchtwasser bei Verdacht auf Hämolyse",
      "C": "Zur Messung der Proteinausscheidung im Urin bei Präeklampsie",
      "D": "Zum Nachweis einer Fruchtwasserembolie anhand mütterlicher Gerinnungswerte"
    },
    "answer": "A",
    "explanation": "Der Test zählt fetale Erythrozyten im mütterlichen Blut. Aus der Menge ergibt sich, ob die Standarddosis Anti-D ausreicht oder zusätzliche Dosen nötig sind.",
    "id": 611
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 36. SSW hat seit 20 Stunden einen Blasensprung und jetzt 38,6 °C Fieber, Puls 120/min, fetale Tachykardie 180/min, einen druckschmerzhaften Uterus und ein erhöhtes CRP. Welche Therapie ist richtig?",
    "options": {
      "A": "Fiebersenkung mit Paracetamol und Kontrolle am nächsten Morgen",
      "B": "Tokolyse zur Verlängerung der Schwangerschaft bis zum errechneten Termin",
      "C": "Orale Antibiotika und Abwarten der Spontangeburt in einigen Tagen",
      "D": "Intravenöse Breitband-Antibiose und zügige Beendigung der Schwangerschaft"
    },
    "answer": "D",
    "explanation": "Fieber, Tachykardien und druckschmerzhafter Uterus nach langem Blasensprung entsprechen einem Amnioninfektionssyndrom. Es erfordert Antibiotika i.v. und die Entbindung, da sich die Infektion im Uterus nicht beherrschen lässt.",
    "id": 612
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "In der 30. SSW kommt es zu einem vorzeitigen Blasensprung, es gibt keine Infektzeichen. Welche Maßnahmen sind angemessen?",
    "options": {
      "A": "Geburtseinleitung mit Prostaglandin ohne Rücksicht auf das Gestationsalter",
      "B": "Stationäre Aufnahme, Lungenreife, Antibiotikagabe und Überwachung auf Infektzeichen",
      "C": "Cerclage zum Verschluss des Muttermundes und Fortsetzung der Schwangerschaft zu Hause",
      "D": "Ambulante Kontrolle nach einer Woche mit Erlaubnis zum Vollbad"
    },
    "answer": "B",
    "explanation": "Beim vorzeitigen Blasensprung vor der 34. SSW wird die Schwangerschaft unter Überwachung verlängert. Lungenreife und Antibiotika verbessern das Ergebnis des Kindes, die Mutter wird auf Infektzeichen überwacht.",
    "id": 613
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welche zeitliche Vorgabe gilt für die Notsectio bei unmittelbarer Lebensgefahr (Notfall der höchsten Dringlichkeit) als Orientierung für das Entscheidungs-Entbindungs-Intervall?",
    "options": {
      "A": "Etwa 5 Minuten",
      "B": "Etwa 60 Minuten",
      "C": "Etwa 20 Minuten",
      "D": "Etwa 45 Minuten"
    },
    "answer": "C",
    "explanation": "Für die dringlichste Kategorie der Sectio gilt ein Intervall von etwa 20 Minuten von der Entscheidung bis zur Entwicklung des Kindes als Zielgröße. Mehr Zeit gefährdet das Kind, deutlich weniger ist organisatorisch kaum erreichbar.",
    "id": 614
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welches Blutdruckziel nennt die aktuelle S2k-Leitlinie für die behandelte Hypertonie in der Schwangerschaft?",
    "options": {
      "A": "Unter 135/85 mmHg, ohne abrupten Abfall des Blutdrucks",
      "B": "Senkung um die Hälfte des Ausgangswerts innerhalb von zehn Minuten",
      "C": "Absenkung auf unter 90/60 mmHg, um die Plazentadurchblutung zu steigern",
      "D": "Sofortige Senkung auf unter 120/80 mmHg für größtmögliche Sicherheit der Mutter"
    },
    "answer": "A",
    "explanation": "Die S2k-Leitlinie von 2024 sieht einen Zielwert unter 135/85 mmHg vor, die Therapie beginnt ab 140/90 mmHg. Zu schnelles oder zu starkes Absenken vermindert die uteroplazentare Durchblutung und gefährdet das Kind.",
    "id": 615
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine 29-Jährige in der 35. SSW hat 148/94 mmHg, im Urin kein Eiweiß, Labor und Thrombozyten sind normal. Vor der Schwangerschaft war der Blutdruck normal. Welche Diagnose passt?",
    "options": {
      "A": "Chronische Hypertonie, die schon vor der 20. SSW bestanden haben müsste",
      "B": "HELLP-Syndrom mit Verdacht auf Leberbeteiligung",
      "C": "Gestationshypertonie mit engmaschigen Blutdruck- und Laborkontrollen",
      "D": "Schwere Präeklampsie mit sofortiger Indikation zur Sectio"
    },
    "answer": "C",
    "explanation": "Neu aufgetretene Hypertonie nach der 20. SSW ohne Proteinurie und ohne Organdysfunktion ist eine Gestationshypertonie. Sie kann in eine Präeklampsie übergehen, daher sind regelmäßige Kontrollen nötig.",
    "id": 616
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Nach einer vaginalen Geburt blutet eine Frau stark, obwohl der Uterus gut kontrahiert und fest ist. Was ist zu tun?",
    "options": {
      "A": "Die Dosis der Uterotonika weiter steigern, bis die Blutung steht und der Uterus hart ist",
      "B": "Nach Geburtsverletzungen suchen, etwa Zervix- oder Scheidenriss, und nähen",
      "C": "Eine reine Gerinnungsstörung annehmen und Frischplasma geben",
      "D": "Eine Plazentaretention annehmen und die Nachgeburt manuell lösen"
    },
    "answer": "B",
    "explanation": "Bei festem Uterus liegt die Blutung nicht im Tonus. Zervix- oder Scheidenrisse blutet man mit gut kontrahiertem Uterus, sie werden nach Einstellung mit Spekula genäht. Mehr Uterotonika bringen dann keinen Nutzen.",
    "id": 617
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei der Geburt der Plazenta wird kräftig an der Nabelschnur gezogen. Die Frau wird kreislaufinstabil, der Fundus ist nicht tastbar, in der Scheide liegt eine Raumforderung. Was ist zu tun?",
    "options": {
      "A": "Weiter an der Nabelschnur ziehen, um die Plazenta zu entfernen",
      "B": "Primäre Hysterektomie als Erstmaßnahme",
      "C": "Uterusinversion: rasche manuelle Reposition, Uterotonika erst nach der Reposition",
      "D": "Sofort Oxytocin als Bolus, um den Uterus zur Kontraktion zu bringen"
    },
    "answer": "C",
    "explanation": "Eine Uterusinversion ist ein Notfall mit neurogenem Schock. Der Uterus wird rasch zurückgestülpt, bevor sich ein Konstriktionsring bildet, Uterotonika wirken erst nach der Reposition und verhindern sonst die Rückbildung.",
    "id": 618
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau mit postpartaler Blutung hat Puls 120/min und RR 90/60 mmHg. Welche Aussage zum Schockindex ist richtig?",
    "options": {
      "A": "Er beträgt etwa 1,3 und ist wegen der Hypervolämie der Schwangerschaft unbedenklich",
      "B": "Er beträgt etwa 0,75 und liegt im Normbereich",
      "C": "Er beträgt etwa 0,5, die Tachykardie hat keine Bedeutung",
      "D": "Er beträgt etwa 1,3 und weist auf einen relevanten Volumenverlust hin"
    },
    "answer": "D",
    "explanation": "Der Schockindex ist Herzfrequenz geteilt durch den systolischen Druck, hier 120 zu 90, also etwa 1,3. Werte über 1 sprechen für einen kritischen Volumenmangel, auch bei Schwangeren und Wöchnerinnen.",
    "id": 619
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Warum werden Zeichen eines Blutungsschocks bei Schwangeren und Wöchnerinnen oft spät erkannt?",
    "options": {
      "A": "Das Blutvolumen ist erhöht, Blutverlust wird lange kompensiert und Hypotonie folgt spät",
      "B": "Der Blutdruck ist in der Schwangerschaft generell erniedrigt und steigt unter Blutverlust",
      "C": "Die Herzfrequenz sinkt bei Blutverlust in der Schwangerschaft sofort ab",
      "D": "Das Blut von Schwangeren gerinnt schlechter und blutet daher unauffällig"
    },
    "answer": "A",
    "explanation": "Das Blutvolumen steigt in der Schwangerschaft um bis zu 40 bis 50 Prozent. Dadurch wird ein großer Verlust zunächst durch Tachykardie und Gefäßverengung ausgeglichen, und der Blutdruck bricht erst spät ein.",
    "id": 620
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer hämorrhagischen Blutung nach der Geburt wird das Fibrinogen bestimmt. Welche Aussage zur Substitution ist richtig?",
    "options": {
      "A": "Ein Fibrinogen unter etwa 2 g/l warnt vor schwerer Blutung und rechtfertigt frühe Substitution",
      "B": "Fibrinogen wird erst bei Werten unter 0,5 g/l ersetzt, bis dahin genügen Erythrozytenkonzentrate und Volumen",
      "C": "Erythrozytenkonzentrate genügen, Plasma folgt erst nach 24 Stunden",
      "D": "Thrombozytenkonzentrate erhöhen das Fibrinogen zuverlässig"
    },
    "answer": "A",
    "explanation": "In der Schwangerschaft liegt das Fibrinogen erhöht. Fällt es unter etwa 2 g/l, ist das ein Warnzeichen für schwere Blutungen. Fibrinogenkonzentrat oder Plasma sollten deshalb früh gegeben werden.",
    "id": 621
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 9. SSW hat Blutungen, ein stark erhöhtes hCG und im Ultraschall ein traubenartiges Bild im Uterus. Welche Therapie folgt?",
    "options": {
      "A": "Abwarten auf den Spontanabgang unter Bettruhe",
      "B": "Wehenmittel zur Auslösung einer Geburt am Termin",
      "C": "Saugkürettage mit anschließenden hCG-Kontrollen und sicherer Verhütung",
      "D": "Sofortige Methotrexat-Gabe ohne vorherige Entleerung der Gebärmutter"
    },
    "answer": "C",
    "explanation": "Das Bild entspricht einer Blasenmole. Sie wird durch Saugkürettage entfernt, danach fällt das hCG bis zur Nachweisgrenze ab, was kontrolliert wird. Eine Schwangerschaft in der Nachbeobachtung würde die Kontrolle erschweren.",
    "id": 622
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einem Frühabort mit Fehlen der Herzaktion (missed abortion) in der 9. SSW und stabiler Frau ist welche Therapie möglich?",
    "options": {
      "A": "Betamethason zur Förderung der Lungenreife und Bettruhe bis zur Blutungsfreiheit",
      "B": "Cerclage zur Erhaltung der Schwangerschaft",
      "C": "Misoprostol, gegebenenfalls nach Mifepriston, oder eine Saugkürettage",
      "D": "Magnesiumsulfat zur Tokolyse"
    },
    "answer": "C",
    "explanation": "Ein Abort mit abgestorbener Frucht kann medikamentös oder operativ geräumt werden. Cerclage, Tokolyse und Lungenreife dienen der Erhaltung bei lebendem Kind in späterer Schwangerschaft.",
    "id": 623
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Nach einem unsachgemäß durchgeführten Abbruch kommt eine Frau mit Fieber 39,5 °C, übelriechendem Ausfluss und starken Unterbauchschmerzen. Der Uterus ist druckschmerzhaft. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Schmerzmittel und Bettruhe bis das Fieber abgeklungen ist",
      "B": "Breitband-Antibiotika i.v. und zügige Entfernung der Reste aus dem Uterus",
      "C": "Orale Antibiotika ambulant und Kontrolle in einer Woche",
      "D": "Oxytocin-Dauerinfusion ohne Antibiotika und Verzicht auf Ausräumung"
    },
    "answer": "B",
    "explanation": "Fieber, Ausfluss und druckschmerzhafter Uterus nach einem Eingriff zeigen einen septischen Abort. Er wird mit intravenösen Antibiotika und Entfernung des infizierten Gewebes behandelt, bei Sepsis intensivmedizinisch.",
    "id": 624
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine 25-Jährige hat plötzlich starke einseitige Unterbauchschmerzen mit Erbrechen, sonographisch eine Ovarialzyste von 6 cm, der Doppler zeigt Fluss. Welche Aussage trifft zu?",
    "options": {
      "A": "Doppler-Fluss schließt eine Torsion nicht aus, es folgt zügig die Laparoskopie mit Detorsion",
      "B": "Antibiotika und Kontrolle in einer Woche, da es sich um eine Adnexitis handelt",
      "C": "Fluss im Doppler beweist eine Torsion, deshalb wird das Ovar sofort und ohne Darstellung entfernt",
      "D": "Abwarten für 48 Stunden mit Analgetika, da eine Torsion unwahrscheinlich ist"
    },
    "answer": "A",
    "explanation": "Die Torsion bleibt eine klinische Diagnose. Ein normaler Fluss kann bei partieller Torsion vorkommen, daher wird bei Verdacht rasch laparoskopiert und möglichst das Ovar erhalten.",
    "id": 625
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine 22-Jährige hat Fieber, Unterbauchschmerzen und Portioschiebeschmerz, die Diagnose ist eine akute Salpingitis. Welche Antibiotikakombination ist leitliniengerecht?",
    "options": {
      "A": "Fluconazol oral als Einmalgabe",
      "B": "Amoxicillin oral über fünf Tage ambulant",
      "C": "Nitrofurantoin als Kurzzeittherapie",
      "D": "Ceftriaxon, Doxycyclin und Metronidazol"
    },
    "answer": "D",
    "explanation": "Die Entzündung der Adnexe wird gegen Gonokokken, Chlamydien und Anaerobier behandelt. Ceftriaxon, Doxycyclin und Metronidazol decken dieses Spektrum ab. Fluconazol und Nitrofurantoin sind hier ohne Bedeutung.",
    "id": 626
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Drei Tage nach der Entbindung erleidet eine Frau einen Krampfanfall, RR 170/110 mmHg, Kopfschmerzen. Was ist zu bedenken?",
    "options": {
      "A": "Eine postpartale Eklampsie ist möglich, die Therapie erfolgt mit Magnesiumsulfat",
      "B": "Es liegt eine hypoglykämische Krise vor, Glukosegabe genügt",
      "C": "Die Ursache ist ein Liquorverlustsyndrom, Therapie mit Koffein",
      "D": "Eine Eklampsie ist nach der Entbindung ausgeschlossen, es handelt sich um eine primäre Epilepsie"
    },
    "answer": "A",
    "explanation": "Eine Eklampsie kann bis zu mehrere Tage nach der Geburt auftreten. Bei Krampf und Hypertonie im Wochenbett wird sie wie vor der Geburt behandelt, mit Magnesium und Blutdrucksenkung.",
    "id": 627
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Schwangere in der 26. SSW hat eine Lungenembolie. Welche Therapie ist richtig?",
    "options": {
      "A": "Acetylsalicylsäure hochdosiert über mehrere Wochen",
      "B": "Niedermolekulares Heparin in therapeutischer Dosis",
      "C": "Phenprocoumon mit Ziel-INR 2 bis 3",
      "D": "Rivaroxaban in Standarddosis"
    },
    "answer": "B",
    "explanation": "Niedermolekulare Heparine passieren die Plazenta nicht und sind Mittel der Wahl. Cumarine sind teratogen und fetotoxisch, DOAK sind für die Schwangerschaft nicht zugelassen.",
    "id": 628
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "In welcher Situation ist eine Tokolyse bei drohender Frühgeburt kontraindiziert?",
    "options": {
      "A": "Bei Amnioninfektionssyndrom",
      "B": "Bei Wehen vor Abschluss der Lungenreifung zur Verlängerung um 48 Stunden",
      "C": "Bei intakter Fruchtblase in der 28. SSW mit Wehen",
      "D": "Bei Nabelschnurvorfall als Überbrückung bis zur Sectio"
    },
    "answer": "A",
    "explanation": "Bei Infektion im Uterus wäre die Verlängerung der Schwangerschaft schädlich. Tokolyse ist auch bei Abruptio, Eklampsie und fetaler Gefährdung ungeeignet, dient aber bei Frühgeburt und Nabelschnurvorfall als Überbrückung.",
    "id": 629
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Bei einer Geburt zeigt die Fetalblutanalyse einen pH von 7,15. Wie ist der Befund zu bewerten?",
    "options": {
      "A": "Pathologisch, es besteht die Indikation zur raschen Beendigung der Geburt",
      "B": "Normal, weitere Beobachtung genügt",
      "C": "Grenzwertig, Wiederholung nach sechs Stunden",
      "D": "Typisch für die Erschöpfung der Mutter ohne Gefahr für das Kind"
    },
    "answer": "A",
    "explanation": "Ein pH unter 7,20 gilt in der Fetalblutanalyse als pathologisch und zeigt eine fetale Azidose. Die Geburt wird zügig operativ oder vaginal-operativ beendet.",
    "id": 630
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Wie lange wird Magnesiumsulfat bei Eklampsie oder schwerer Präeklampsie nach der Entbindung üblicherweise weitergegeben?",
    "options": {
      "A": "Bis sich der Blutdruck auf Normwerte gesenkt hat",
      "B": "Etwa 24 Stunden nach der Entbindung oder dem letzten Anfall",
      "C": "Bis zum Abnabeln des Kindes, danach wird abgesetzt",
      "D": "Bis zu sieben Tage nach der Geburt"
    },
    "answer": "B",
    "explanation": "Das Risiko für Krampfanfälle bleibt nach der Geburt für etwa einen Tag erhöht. Eine Weitergabe über 24 Stunden ist üblich, ein sofortiges Absetzen nach dem Abnabeln wäre zu früh.",
    "id": 631
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Patientin mit schwerer Präeklampsie hat eine Lungenstauung. Welche Maßnahme zur Flüssigkeitszufuhr ist angemessen?",
    "options": {
      "A": "Reichliche Infusion zur Volumenexpansion und besseren Plazentadurchblutung",
      "B": "Hydroxyethylstärke in hoher Dosis zur Stabilisierung des Kreislaufs",
      "C": "Restriktive Flüssigkeitsbilanz wegen der Gefahr eines Lungenödems",
      "D": "Dauergabe von Furosemid ohne Bilanzierung der Ein- und Ausfuhr"
    },
    "answer": "C",
    "explanation": "Bei Präeklampsie ist die Kapillardurchlässigkeit erhöht, die Lunge ödemgefährdet. Flüssigkeit wird deshalb restriktiv bilanziert. Großzügige Volumengabe kann ein Lungenödem auslösen.",
    "id": 632
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau mit drei vorausgegangenen Kaiserschnitten hat eine Placenta praevia über der Narbe. Was ist zu beachten?",
    "options": {
      "A": "Verdacht auf Placenta accreta, Geburt im Zentrum mit Transfusionsmöglichkeit planen",
      "B": "Normaler Befund ohne zusätzliches Risiko, eine Geburt im Geburtshaus ist gut möglich",
      "C": "Eine Cerclage bis zur 36. SSW senkt das Risiko der Plazentaanomalie",
      "D": "Verdacht auf Vasa praevia, Tokolyse und Bettruhe zu Hause"
    },
    "answer": "A",
    "explanation": "Praevia über einer Uterusnarbe erhöht das Risiko einer Plazenta accreta mit massiver Blutung, oft mit Hysterektomie. Die Geburt wird mit Blutbank, erfahrenen Operateuren und Intensivbett vorbereitet.",
    "id": 633
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Welcher Befund spricht eher für eine akute Schwangerschaftsfettleber als für ein HELLP-Syndrom?",
    "options": {
      "A": "Thrombozytenabfall unter 100/nl als einziger auffälliger Laborwert",
      "B": "Blutdruck von 170/110 mmHg bei normalem Blutzucker",
      "C": "Ausgeprägte Hypoglykämie mit verlängerter Gerinnungszeit und Hyperammonämie",
      "D": "Proteinurie von mehr als 3 g pro Tag bei normalen Leberwerten"
    },
    "answer": "C",
    "explanation": "Bei der Schwangerschaftsfettleber steht die Leberfunktionsstörung im Vordergrund: Hypoglykämie, Koagulopathie, Ammoniakanstieg und Ikterus. Hypertonie und Proteinurie sind für die Präeklampsie typisch.",
    "id": 634
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Unter einer Oxytocin-Infusion kommt es zu Wehen im Abstand von weniger als zwei Minuten und zu pathologischem CTG. Was ist zu tun?",
    "options": {
      "A": "Amniotomie durchführen und die Infusion unverändert lassen",
      "B": "Oxytocin stoppen, Linkslagerung und gegebenenfalls Tokolyse",
      "C": "Zusätzlich Misoprostol geben, damit die Wehen regelmäßig werden",
      "D": "Oxytocin-Dosis verdoppeln, um die Geburt zu beschleunigen"
    },
    "answer": "B",
    "explanation": "Dies entspricht einem Wehensturm mit Überstimulation. Die Zufuhr des Wehenmittels wird beendet, und Tokolyse senkt die Aktivität. Weitere Wehenmittel verschlechtern die Versorgung des Kindes.",
    "id": 635
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Warum ist bei einer Frau mit Zustand nach Kaiserschnitt eine Geburtseinleitung mit Misoprostol problematisch?",
    "options": {
      "A": "Misoprostol verändert die Blutgruppe des Kindes",
      "B": "Misoprostol führt zur Placenta praevia in der Folgeschwangerschaft",
      "C": "Misoprostol ist bei Narbenuterus unwirksam und wird daher nicht eingesetzt",
      "D": "Das Rupturrisiko der Narbe steigt, deshalb wird Misoprostol vermieden"
    },
    "answer": "D",
    "explanation": "Prostaglandine erhöhen bei Zustand nach Sectio das Risiko einer Uterusruptur. Wenn eingeleitet wird, nutzt man mechanische Verfahren oder vorsichtig dosiertes Oxytocin unter Überwachung.",
    "id": 636
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau in der 8. SSW hat leichte Blutungen, geschlossenen Muttermund und sonographisch eine intakte Fruchthöhle mit Herzaktion. Welche Diagnose und welches Vorgehen passen?",
    "options": {
      "A": "Abortus imminens, Kontrolle und Anti-D bei Rhesus-negativer Blutgruppe",
      "B": "Abortus incompletus, sofortige Kürettage unter Narkose und Gabe von Uterotonika",
      "C": "Windei, Beendigung der Schwangerschaft",
      "D": "Missed abortion, Gabe von Misoprostol"
    },
    "answer": "A",
    "explanation": "Blutung bei geschlossenem Muttermund und vitalem Embryo entspricht einem drohenden Abort. Die Schwangerschaft kann fortbestehen, es wird kontrolliert. Nur bei Rhesus-negativer Mutter ist die Anti-D-Gabe nötig.",
    "id": 637
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Frau nach Geburt hat Puls 128/min und RR 85/50 mmHg bei sichtbarer Atonie. Welche Aussage zur Oxytocin-Gabe ist richtig?",
    "options": {
      "A": "Oxytocin wird in dieser Situation durch Magnesium ersetzt",
      "B": "Oxytocin wird intraarteriell über die Nabelschnurarterie gegeben",
      "C": "Oxytocin wird als schneller Bolus gegeben, da keine Nebenwirkungen zu erwarten sind",
      "D": "Langsame i.v. Gabe, da ein schneller Bolus Hypotonie und Tachykardie verstärken kann"
    },
    "answer": "D",
    "explanation": "Ein schneller Oxytocin-Bolus senkt über Vasodilatation den Blutdruck und kann bei Hypovolämie den Kreislauf weiter destabilisieren. Üblich ist die langsame Gabe weniger IE und die anschließende Infusion.",
    "id": 638
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "Eine Patientin ist in der 6. Woche schwanger, hat einseitige Unterbauchschmerzen, die Adnexraumforderung ist 2 cm groß, es gibt viel freie Flüssigkeit und sie ist kreislaufstabil mit niedrigem Ausgangs-hCG. Welcher Befund spricht gegen eine Methotrexat-Therapie?",
    "options": {
      "A": "Eine Rhesus-negative Blutgruppe der Patientin",
      "B": "Eine Adnexraumforderung von 2 cm ohne Herzaktion",
      "C": "Hämodynamische Instabilität oder Zeichen der Ruptur",
      "D": "Ein Ausgangs-hCG von 1800 mIU/ml"
    },
    "answer": "C",
    "explanation": "Methotrexat ist bei stabiler, nicht rupturierter Extrauteringravidität mit niedrigem hCG möglich. Instabilität, Ruptur, Herzaktion oder hohes hCG sprechen für die Operation.",
    "id": 639
  },
  {
    "domain": "gyn_geburtshilfe_notfaelle",
    "question": "In welchem Abschnitt der Tube nistet sich eine Extrauteringravidität am häufigsten ein?",
    "options": {
      "A": "Im isthmischen Abschnitt",
      "B": "Am Ovar selbst",
      "C": "Im interstitiellen Abschnitt",
      "D": "Im ampullären Abschnitt"
    },
    "answer": "D",
    "explanation": "Die Mehrzahl der Eileiterschwangerschaften sitzt in der Ampulle. Isthmus und interstitieller Abschnitt sind seltener, Ovar und Bauchhöhle selten, wobei die interstitielle Lage besonders blutungsgefährlich ist.",
    "id": 640
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Die erste Zyklustag der letzten Regelblutung einer Schwangeren war der 12.03.2026. Welcher errechnete Entbindungstermin ergibt sich nach der Naegele-Regel?",
    "options": {
      "A": "12.12.2026 durch Abzug von drei Monaten ohne Addition von sieben Tagen",
      "B": "26.12.2026 durch Addition von vierzehn Tagen",
      "C": "05.01.2027 durch Addition von neun Monaten und zehn Tagen",
      "D": "19.12.2026"
    },
    "answer": "D",
    "explanation": "Nach der Naegele-Regel werden zum ersten Tag der letzten Regel sieben Tage addiert, drei Monate abgezogen und ein Jahr addiert. Aus dem 12.03.2026 folgt der 19.12.2026.",
    "id": 641
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Patientin hatte den ersten Tag der letzten Regelblutung am 05.09.2026. Wie weit ist die Schwangerschaft am 28.12.2026, gerechnet ab dem ersten Tag der letzten Regel?",
    "options": {
      "A": "14 Wochen und 6 Tage (14+6)",
      "B": "18 Wochen und 4 Tage (18+4)",
      "C": "16 Wochen und 2 Tage (16+2)",
      "D": "12 Wochen und 3 Tage (12+3)"
    },
    "answer": "C",
    "explanation": "Vom 05.09. bis zum 28.12. liegen 114 Tage, das entspricht 16 Wochen und 2 Tagen. Schwangerschaftswochen werden nach den Mutterschaftsrichtlinien ab dem ersten Tag der letzten Regel gezählt.",
    "id": 642
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "In welchem Zeitfenster liegt nach den Mutterschaftsrichtlinien das erste Screening per Ultraschall?",
    "options": {
      "A": "Zwischen 14+0 und 16+6 Schwangerschaftswochen",
      "B": "Zwischen 19+0 und 22+6 Schwangerschaftswochen",
      "C": "Zwischen 6+0 und 8+6 Schwangerschaftswochen",
      "D": "Zwischen 9+0 und 11+6 Schwangerschaftswochen"
    },
    "answer": "D",
    "explanation": "Die drei Basis-Ultraschalluntersuchungen liegen in den Wochen 9+0 bis 11+6, 19+0 bis 22+6 und 29+0 bis 32+6. Das mittlere Screening ist das Fehlbildungsscreening.",
    "id": 643
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "In welchem Zeitraum wird die Nackentransparenzmessung im Ersttrimesterscreening durchgeführt?",
    "options": {
      "A": "Zwischen 6+0 und 8+6 Schwangerschaftswochen",
      "B": "Zwischen 16+0 und 18+6 Schwangerschaftswochen",
      "C": "Zwischen 11+0 und 13+6 Schwangerschaftswochen",
      "D": "Zwischen 20+0 und 22+6 Schwangerschaftswochen"
    },
    "answer": "C",
    "explanation": "Die Messung der Nackentransparenz ist bei einer Scheitel-Steiß-Länge von 45 bis 84 mm aussagekräftig, das entspricht etwa 11+0 bis 13+6 Wochen. Später verliert das Maß seine Aussagekraft.",
    "id": 644
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Welcher Rhythmus der Vorsorgeuntersuchungen ist in der Schwangerschaft ohne Risiken vorgesehen?",
    "options": {
      "A": "Im Zweiwochenabstand von Beginn an bis zur Geburt",
      "B": "Alle vier Wochen, ab der 32. Woche alle zwei Wochen",
      "C": "Im Sechswochenabstand, in den letzten vier Wochen wöchentlich",
      "D": "Monatlich bis zur Geburt ohne Änderung des Abstands"
    },
    "answer": "B",
    "explanation": "Nach den Mutterschaftsrichtlinien erfolgen Vorsorgen im Abstand von vier Wochen, in den letzten beiden Monaten alle zwei Wochen. Bei Risiken sind engere Kontrollen möglich.",
    "id": 645
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "In welchem Zeitraum wird der Screeningtest auf Gestationsdiabetes üblicherweise durchgeführt?",
    "options": {
      "A": "Zwischen 14+0 und 17+6 Schwangerschaftswochen",
      "B": "Zwischen 30+0 und 33+6 Schwangerschaftswochen",
      "C": "Zwischen 24+0 und 27+6 Schwangerschaftswochen",
      "D": "Zwischen 36+0 und 38+6 Schwangerschaftswochen"
    },
    "answer": "C",
    "explanation": "Das Screening auf Gestationsdiabetes wird in der 24. bis 28. Woche angeboten. In diesem Zeitraum steigt die Insulinresistenz, sodass die Diagnose gut gelingt.",
    "id": 646
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Ein 75-g-oGTT in der 26. Woche zeigt nüchtern 88 mg/dl, nach einer Stunde 185 mg/dl und nach zwei Stunden 140 mg/dl. Wie bewerten Sie das?",
    "options": {
      "A": "Normalbefund, da der Nüchternwert unter 92 mg/dl liegt",
      "B": "Gestationsdiabetes ausgeschlossen, da zwei von drei Werten normal sind",
      "C": "Gestationsdiabetes, weil der Wert nach einer Stunde den Grenzwert von 180 mg/dl erreicht",
      "D": "Gestationsdiabetes erst bei Überschreitung der Grenzwerte in mindestens zwei von drei Messzeitpunkten"
    },
    "answer": "C",
    "explanation": "Die Grenzwerte sind nüchtern 92, nach einer Stunde 180 und nach zwei Stunden 153 mg/dl. Schon ein erreichter oder überschrittener Wert genügt für die Diagnose.",
    "id": 647
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Bei einer 31-jährigen Schwangeren wurde ein Gestationsdiabetes diagnostiziert. Welche Behandlung beginnt zuerst?",
    "options": {
      "A": "Sofortiger Beginn mit Insulin glargin ohne vorherige Ernährungsumstellung und ohne Blutzuckerselbstkontrolle",
      "B": "Glibenclamid als Standardtherapie für die gesamte Schwangerschaft",
      "C": "Strenge Kohlenhydratkarenz mit weniger als 50 g pro Tag",
      "D": "Ernährungsberatung, körperliche Bewegung und Blutzuckerselbstkontrolle, bei Zielverfehlung Insulin"
    },
    "answer": "D",
    "explanation": "Die Basis bilden Ernährung, Bewegung und Blutzuckerkontrollen. Insulin wird eingesetzt, wenn die Zielwerte nach ein bis zwei Wochen nicht erreicht werden.",
    "id": 648
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Wann sollte nach einem Gestationsdiabetes ein Test zur Abklärung eines persistierenden Diabetes erfolgen?",
    "options": {
      "A": "Direkt am Entbindungstag mit einem Nüchternwert",
      "B": "Nach sechs Monaten, wenn die Frau abgestillt hat",
      "C": "Sechs bis zwölf Wochen nach der Geburt mit einem 75-g-oGTT",
      "D": "Ein Jahr nach der Geburt zusammen mit der Krebsvorsorge"
    },
    "answer": "C",
    "explanation": "Nach Gestationsdiabetes besteht ein erhöhtes Risiko für Typ-2-Diabetes. Deshalb folgt sechs bis zwölf Wochen nach der Entbindung ein oGTT, später regelmäßige Kontrollen.",
    "id": 649
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Frau mit Blutgruppe A negativ und negativem Antikörpersuchtest ist schwanger. Welche Prophylaxe ist vorgesehen?",
    "options": {
      "A": "Anti-D-Immunglobulin bei Blutungen und nicht als Routinemaßnahme",
      "B": "Anti-D-Immunglobulin in der 12. Woche und erneut in der 20. Woche",
      "C": "Eisengabe in der 28. Woche zur Vorbeugung einer Rhesusunverträglichkeit und Anämie",
      "D": "Anti-D-Immunglobulin in der 28. bis 30. Woche und nach Geburt eines Rhesus-positiven Kindes"
    },
    "answer": "D",
    "explanation": "Rhesus-negative Frauen ohne Antikörper erhalten zur Vorbeugung der Sensibilisierung eine Gabe um die 28. bis 30. Woche und nach der Geburt, wenn das Kind Rhesus-positiv ist.",
    "id": 650
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Schwangere in der 12. Woche hat keine Röteln-Immunität. Wie gehen Sie mit der Impfung um?",
    "options": {
      "A": "Lebendimpfstoffe sind in der Schwangerschaft kontraindiziert, die Impfung wird nach der Entbindung nachgeholt",
      "B": "Sofortige Impfung mit MMR, da die Gefahr einer Rötelninfektion überwiegt",
      "C": "Impfung im zweiten Trimenon, wenn die Organbildung des Kindes weitgehend abgeschlossen ist und das Risiko sinkt",
      "D": "Impfung mit Totimpfstoff, da MMR ein Totimpfstoff ist"
    },
    "answer": "A",
    "explanation": "Röteln-Impfstoffe enthalten abgeschwächte lebende Viren und werden in der Schwangerschaft nicht gegeben. Die Impfung erfolgt nach der Geburt, bis dahin ist Kontakt zu Erkrankten zu meiden.",
    "id": 651
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Wann empfiehlt die STIKO die Impfung gegen Pertussis in der Schwangerschaft?",
    "options": {
      "A": "Bei fehlender Impfung in der Kindheit",
      "B": "In jeder Schwangerschaft zu Beginn des dritten Trimenons",
      "C": "Direkt nach der Geburt zum Nestschutz des Neugeborenen",
      "D": "Im ersten Trimenon, sobald die Schwangerschaft bekannt ist"
    },
    "answer": "B",
    "explanation": "Die mütterliche Impfung in der späten Schwangerschaft bildet Antikörper, die der Fötus über die Plazenta erhält und die das Kind in den ersten Lebensmonaten schützen.",
    "id": 652
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Wie sieht das Chlamydien-Screening in der Schwangerschaft aus?",
    "options": {
      "A": "Ein Urintest per PCR wird früh in der Schwangerschaft angeboten",
      "B": "Ein Abstrich bei Beschwerden im letzten Trimenon durch die Hebamme",
      "C": "Eine Blutuntersuchung auf Antikörper in der 28. Woche",
      "D": "Ein Hautabstrich im Genitalbereich nach der 36. Woche"
    },
    "answer": "A",
    "explanation": "Die Mutterschaftsrichtlinien sehen ein Chlamydien-Screening mittels Urin-PCR in der Frühschwangerschaft vor, weil unbehandelte Infektionen Frühgeburten und Neugeboreneninfektionen verursachen können.",
    "id": 653
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Frau, die bereits ein Kind mit Neuralrohrdefekt geboren hat, plant eine neue Schwangerschaft. Welche Folsäure-Dosis wird empfohlen?",
    "options": {
      "A": "Vier Milligramm täglich ab mindestens vier Wochen vor Konzeption bis zur 12. Woche",
      "B": "0,4 Milligramm täglich erst ab der 12. Woche",
      "C": "Vier Milligramm einmalig in der Frühschwangerschaft",
      "D": "0,4 Milligramm täglich bei vegetarischer Ernährung und erhöhtem Risiko für einen Mangel in der Schwangerschaft"
    },
    "answer": "A",
    "explanation": "Normalerweise werden 0,4 mg Folsäure empfohlen. Bei früherem Kind mit Neuralrohrdefekt ist das Risiko erhöht, daher wird eine höhere Dosis, vier bis fünf Milligramm, gegeben.",
    "id": 654
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 34-jährige Patientin mit rheumatoider Arthritis nimmt Methotrexat 15 mg pro Woche. In der 6. Schwangerschaftswoche wird die Schwangerschaft bemerkt. Wie gehen Sie vor?",
    "options": {
      "A": "Methotrexat in halber Dosis bis zum Ende des ersten Trimenons weitergeben und danach auf ein anderes Basistherapeutikum wechseln",
      "B": "Methotrexat sofort absetzen, Folsäure geben, Embryotox konsultieren und auf verträgliche Therapie wechseln",
      "C": "Methotrexat weiter einnehmen, da Folsäure den Schaden verhindert",
      "D": "Den Schwangerschaftsabbruch als medizinisch geboten ansehen"
    },
    "answer": "B",
    "explanation": "Methotrexat ist embryotoxisch und teratogen und wird abgesetzt. Ein Abbruch ist nicht zwingend, nach Beratung kann auf Sulfasalazin oder Hydroxychloroquin gewechselt werden.",
    "id": 655
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 29-jährige Patientin mit Lupus erythematodes, stabil unter Hydroxychloroquin, wird schwanger. Welche Empfehlung ist richtig?",
    "options": {
      "A": "Hydroxychloroquin absetzen, da es Fehlbildungen verursacht",
      "B": "Hydroxychloroquin kann in der Schwangerschaft weitergegeben werden und senkt das Schubrisiko",
      "C": "Auf Methotrexat umstellen, da es in der Schwangerschaft besser verträglich ist und Schübe stärker unterdrückt",
      "D": "Hydroxychloroquin im ersten Trimenon pausieren und danach wieder beginnen"
    },
    "answer": "B",
    "explanation": "Hydroxychloroquin gilt als verträglich und verringert Schübe und Komplikationen bei Lupus. Absetzen erhöht das Schubrisiko für Mutter und Kind.",
    "id": 656
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Schwangere in der 10. Woche nimmt Ramipril wegen Bluthochdruck. Welche Empfehlung ist richtig?",
    "options": {
      "A": "Weitergeben, solange der Blutdruck gut eingestellt ist und die Patientin regelmäßig kontrolliert wird und es gut verträgt",
      "B": "Auf Losartan umstellen, da Sartane sicherer sind",
      "C": "Die Dosis halbieren und im dritten Trimenon beenden",
      "D": "Absetzen und auf Methyldopa, Labetalol oder Nifedipin wechseln, da ACE-Hemmer später fetotoxisch sind"
    },
    "answer": "D",
    "explanation": "ACE-Hemmer und Sartane schädigen in der Mitte und im letzten Drittel der Schwangerschaft die fetale Niere mit Oligohydramnie. Bewährte Alternativen sind Methyldopa, Labetalol und Nifedipin.",
    "id": 657
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Patientin mit früherer Beinvenenthrombose nimmt Phenprocoumon und wird schwanger. Wie gehen Sie vor?",
    "options": {
      "A": "Auf Rivaroxaban umstellen, da DOAK in der Schwangerschaft zugelassen sind",
      "B": "Phenprocoumon bis zur Entbindung unverändert weitergeben und den INR-Wert wöchentlich kontrollieren, um Blutungen zu vermeiden",
      "C": "Auf niedermolekulares Heparin umstellen, da Phenprocoumon plazentagängig ist und Embryopathien verursachen kann",
      "D": "Auf Acetylsalicylsäure umstellen, da sie Thrombosen verhindert"
    },
    "answer": "C",
    "explanation": "Vitamin-K-Antagonisten und DOAK sind in der Schwangerschaft nicht geeignet. Niedermolekulares Heparin passiert die Plazenta nicht.",
    "id": 658
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 30-jährige Patientin mit bipolarer Störung unter Lithium wird schwanger. Welche Empfehlung ist richtig?",
    "options": {
      "A": "Lithium absetzen, da es zu Fehlbildungen führt und die Schwangerschaft gefährdet, und auf Valproat wechseln",
      "B": "Lithium unverändert und ohne Spiegelkontrolle weitergeben",
      "C": "Auf Valproat umstellen, da es besser verträglich ist",
      "D": "Nutzen und Risiko abwägen, bei Fortführung Lithiumspiegel engmaschig kontrollieren und fetale Herzdiagnostik anbieten"
    },
    "answer": "D",
    "explanation": "Lithium erhöht das Risiko für Herzfehler gering, ein abruptes Absetzen gefährdet jedoch die Mutter. Valproat ist deutlich teratogener, Spiegel ändern sich in der Schwangerschaft.",
    "id": 659
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Schwangere im ersten Trimenon hat einen bakteriellen Harnwegsinfekt. Welches Antibiotikum ist geeignet?",
    "options": {
      "A": "Amoxicillin oder Cefuroxim als Betalaktam-Antibiotika",
      "B": "Ciprofloxacin wegen guter Wirksamkeit gegen Darmkeime",
      "C": "Doxycyclin als Standard bei Harnwegsinfekten",
      "D": "Cotrimoxazol, da es im ersten Trimenon als unbedenklich gilt"
    },
    "answer": "A",
    "explanation": "Penicilline und Cephalosporine gelten in der Schwangerschaft als Mittel der Wahl. Fluorchinolone und Tetrazykline sind zu meiden, Cotrimoxazol hemmt den Folatstoffwechsel.",
    "id": 660
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Schwangere in der 7. Woche erbricht zehnmal am Tag, hat 6 Prozent ihres Gewichts verloren, Ketonurie und Kalium 3,1 mmol/l. Welche Maßnahme ist angemessen?",
    "options": {
      "A": "Stationäre Aufnahme, intravenöse Flüssigkeit mit Elektrolyten, Thiamin und Antiemetika",
      "B": "Ambulante Behandlung mit Trinkversuch und Kontrolle nach zwei Wochen",
      "C": "Glukoseinfusion ohne Thiaminzugabe und ohne Elektrolytkontrolle, bis die Ketonurie verschwunden ist",
      "D": "Schwangerschaftsabbruch aus mütterlicher Indikation"
    },
    "answer": "A",
    "explanation": "Die Hyperemesis gravidarum erfordert Rehydratation, Elektrolytausgleich und Thiamin. Vor Glukose wird Thiamin gegeben, um eine Wernicke-Enzephalopathie zu verhindern.",
    "id": 661
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Warum wird bei Hyperemesis Thiamin gegeben, besonders vor einer Glukoseinfusion?",
    "options": {
      "A": "Es lindert die Übelkeit durch Wirkung auf das Brechzentrum im Hirnstamm",
      "B": "Es ersetzt den Elektrolytausgleich bei Hypokaliämie",
      "C": "Es verhindert eine Wernicke-Enzephalopathie bei länger bestehendem Erbrechen",
      "D": "Es verhindert Neuralrohrdefekte beim Kind"
    },
    "answer": "C",
    "explanation": "Bei Mangelernährung ist der Thiaminvorrat erschöpft, Glukose verbraucht Thiamin zusätzlich. Ein Mangel kann eine Wernicke-Enzephalopathie auslösen.",
    "id": 662
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Welche antiemetische Behandlung wird bei Schwangerschaftserbrechen als erste Wahl eingesetzt?",
    "options": {
      "A": "Ondansetron als erste Wahl vom ersten Tag an",
      "B": "Metoclopramid als Dauertherapie über Monate",
      "C": "Doxylamin plus Pyridoxin oder Dimenhydrinat",
      "D": "Scopolamin-Pflaster als Standard"
    },
    "answer": "C",
    "explanation": "Doxylamin mit Pyridoxin oder Dimenhydrinat sind bewährt und gelten in der Schwangerschaft als sicher. Ondansetron und Metoclopramid sind Reservemittel.",
    "id": 663
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 28-jährige Frau fragt nach der Früherkennung des Zervixkarzinoms. Welche Untersuchung ist vorgesehen?",
    "options": {
      "A": "Im Dreijahresabstand ein Ko-Test aus HPV-Test und Zytologie ab 20 Jahren",
      "B": "Im Fünfjahresabstand ein einzelner HPV-Test",
      "C": "Im Zweijahresabstand ein HPV-Test ohne Zytologie",
      "D": "Jährlicher zytologischer Abstrich (Pap-Test) im Alter von 20 bis 34 Jahren"
    },
    "answer": "D",
    "explanation": "Im organisierten Programm erhalten Frauen von 20 bis 34 Jahren jährlich eine Zytologie. Ab 35 Jahren wird alle drei Jahre ein Ko-Test aus HPV und Zytologie durchgeführt.",
    "id": 664
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 41-jährige Frau wurde zuletzt vor einem Jahr ohne Auffälligkeiten untersucht. Wie ist das Screening des Zervixkarzinoms weiter vorgesehen?",
    "options": {
      "A": "Jährlich eine alleinige Zytologie wie bei jüngeren Frauen",
      "B": "Im Fünfjahresabstand eine Kolposkopie",
      "C": "Ko-Test aus HPV-Test und Zytologie alle drei Jahre",
      "D": "Eine Mammographie im Wechsel mit der Zytologie"
    },
    "answer": "C",
    "explanation": "Ab 35 Jahren wird die Früherkennung nur noch alle drei Jahre durchgeführt, dann als Ko-Test, weil HPV-Test und Zytologie zusammen die Sicherheit erhöhen.",
    "id": 665
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Welche Empfehlung der STIKO gilt für die HPV-Impfung?",
    "options": {
      "A": "Mädchen und Jungen im Alter von 9 bis 14 Jahren erhalten zwei Impfdosen",
      "B": "Mädchen im Alter von 12 bis 17 Jahren erhalten drei Impfdosen",
      "C": "Frauen ab 25 Jahren vor dem ersten Geschlechtsverkehr",
      "D": "Beide Geschlechter mit 15 bis 25 Jahren mit einer Dosis"
    },
    "answer": "A",
    "explanation": "Die STIKO empfiehlt die Impfung für Mädchen und Jungen zwischen 9 und 14 Jahren mit zwei Dosen im Abstand von mindestens fünf Monaten. Nachholimpfungen sind bis 17 Jahre vorgesehen.",
    "id": 666
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Bei einer 32-jährigen Frau ergibt der Pap-Abstrich eine Dysplasie, der HPV-Test auf Typ 16 ist positiv. Wie gehen Sie vor?",
    "options": {
      "A": "Sofortige Hysterektomie",
      "B": "Kolposkopie mit gezielter Biopsie zur histologischen Abklärung",
      "C": "Kontrolle in fünf Jahren",
      "D": "Antibiotikatherapie und Wiederholung des Abstrichs nach zwei bis vier Wochen"
    },
    "answer": "B",
    "explanation": "Ein auffälliger Abstrich mit Hochrisiko-HPV wird kolposkopisch abgeklärt und histologisch gesichert. Eine Hysterektomie ist bei Dysplasie nicht angezeigt.",
    "id": 667
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Die Histologie einer 30-jährigen Frau zeigt eine zervikale intraepitheliale Neoplasie Grad 3 (CIN 3). Was ist die richtige Therapie?",
    "options": {
      "A": "Hysterektomie als Standardtherapie",
      "B": "Konisation oder Schlingenexzision mit histologischer Aufarbeitung",
      "C": "Strahlentherapie des Beckens",
      "D": "Kontrolle nach einem Jahr ohne Eingriff mit erneuter Zytologie"
    },
    "answer": "B",
    "explanation": "CIN 3 ist eine Vorstufe, die durch Konisation entfernt wird und zugleich eine histologische Beurteilung ermöglicht. Radikalere Eingriffe sind nicht nötig.",
    "id": 668
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 52-jährige Frau fragt nach der Früherkennung von Brustkrebs. Was wird angeboten?",
    "options": {
      "A": "Jährliche Mammographie ab 40 Jahren",
      "B": "Mammographie-Screening alle zwei Jahre für Frauen im Alter von 50 bis 75 Jahren",
      "C": "Mammographie im Fünfjahresabstand ab 60 Jahren bei familiärer Belastung",
      "D": "MRT der Brust jährlich ab 45 Jahren"
    },
    "answer": "B",
    "explanation": "Das organisierte Screening richtet sich an Frauen zwischen 50 und 75 Jahren und erfolgt im Abstand von zwei Jahren. Ein MRT gehört nicht zum Standardprogramm.",
    "id": 669
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Ab welchem Alter besteht Anspruch auf die jährliche Tastuntersuchung der Brust im Rahmen der Krebsfrüherkennung?",
    "options": {
      "A": "Ab 40 Jahren im Zweijahresabstand",
      "B": "Ab 20 Jahren im Dreijahresabstand",
      "C": "Ab 50 Jahren jährlich",
      "D": "Ab 30 Jahren jährlich"
    },
    "answer": "D",
    "explanation": "Die gesetzliche Krebsfrüherkennung für Frauen umfasst ab dem Alter von 30 Jahren eine jährliche Tastuntersuchung von Brust und Achselhöhlen.",
    "id": 670
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Die Mammographie einer 48-jährigen Frau wird mit BI-RADS 4 befundet. Was bedeutet das und was folgt?",
    "options": {
      "A": "Suspekter Befund, die Diagnose wird durch eine Stanzbiopsie gesichert",
      "B": "Unauffälliger Befund, Routinekontrolle in zwei Jahren",
      "C": "Wahrscheinlich gutartig, Kontrolle nach sechs Monaten",
      "D": "Hoch suspekter Befund, direkte Mastektomie ohne vorherige histologische Sicherung"
    },
    "answer": "A",
    "explanation": "BI-RADS 4 bedeutet einen suspekten Befund mit mittlerer Wahrscheinlichkeit für Malignität und erfordert die histologische Klärung. BI-RADS 3 wird kurzfristig kontrolliert.",
    "id": 671
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Bei einer Frau erkrankte die Mutter mit 38 Jahren an Brustkrebs und die Schwester mit 45 Jahren an Eierstockkrebs. Was empfehlen Sie?",
    "options": {
      "A": "Normales Mammographie-Screening ab 50 Jahren genügt bei dieser Familiengeschichte",
      "B": "Sofortige prophylaktische Mastektomie ohne weitere Beratung auf Wunsch der Patientin",
      "C": "Jährliche Mammographie ab dem Alter von 20 Jahren",
      "D": "Humangenetische Beratung, gegebenenfalls Testung und intensivierte Früherkennung mit MRT im Zentrum"
    },
    "answer": "D",
    "explanation": "Gehäufte Brust- und Eierstockkrebserkrankungen bei jungem Alter sprechen für BRCA-Mutationen. Beratung und Früherkennung erfolgen in spezialisierten Zentren, MRT ist bei jungen Frauen strahlenfrei.",
    "id": 672
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 62-jährige postmenopausale Patientin hat ein hormonrezeptorpositives, HER2-negatives Mammakarzinom. Welche adjuvante endokrine Therapie kommt infrage?",
    "options": {
      "A": "Aromatasehemmer wie Anastrozol oder Letrozol",
      "B": "Trastuzumab wegen der Hormonrezeptorpositivität",
      "C": "Cyclophosphamid als Monotherapie",
      "D": "Estradiol zur Hormonsubstitution"
    },
    "answer": "A",
    "explanation": "Bei postmenopausalen Frauen mit hormonrezeptorpositivem Tumor werden Aromatasehemmer eingesetzt, weil sie die Östrogenbildung im Fettgewebe hemmen. Trastuzumab richtet sich gegen HER2.",
    "id": 673
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Welche Nebenwirkungen sind für Tamoxifen charakteristisch?",
    "options": {
      "A": "Thromboembolien und Endometriumkarzinom",
      "B": "Osteoporose und Gelenkschmerzen",
      "C": "Haarausfall und Knochenmarkdepression",
      "D": "Hand-Fuß-Syndrom und Neuropathie"
    },
    "answer": "A",
    "explanation": "Tamoxifen wirkt am Endometrium östrogenartig und erhöht Thrombose- und Endometriumkarzinomrisiko. Osteoporose und Arthralgien sind typisch für Aromatasehemmer.",
    "id": 674
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 55-jährige Frau stellt sich mit Orangenhaut, Einziehung der Mamille, einem derben Knoten und tastbaren axillären Lymphknoten vor. Wie gehen Sie vor?",
    "options": {
      "A": "Mastitis non puerperalis annehmen, Antibiotika geben und nach vier Wochen den Befund erneut kontrollieren",
      "B": "Fibroadenom annehmen und beobachten",
      "C": "Fibrozystische Mastopathie annehmen und Hormontherapie beginnen",
      "D": "Mammakarzinom vermuten, Mammographie und Sonographie veranlassen und Stanzbiopsie durchführen"
    },
    "answer": "D",
    "explanation": "Orangenhaut, Einziehung, derber Knoten und Lymphknoten sind typische Karzinomzeichen. Die Abklärung erfolgt bildgebend und durch Biopsie.",
    "id": 675
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Welche Verhütungsmethode hat den niedrigsten Pearl-Index?",
    "options": {
      "A": "Hormonimplantat unter der Haut mit einem Wert von 0 bis 0,1",
      "B": "Kondom bei typischer Anwendung mit einem Wert von 2 bis 12",
      "C": "Diaphragma mit einem Wert von 1 bis 20 und stark von der Anwendung abhängig",
      "D": "Coitus interruptus mit einem Wert von 4 bis 18"
    },
    "answer": "A",
    "explanation": "Der Pearl-Index gibt Schwangerschaften pro 100 Frauenjahre an. Implantat, Hormonspirale und Kupferspirale haben sehr niedrige Werte, Barrieremethoden deutlich höhere.",
    "id": 676
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine 32-jährige Frau mit Migräne mit Aura wünscht die kombinierte Pille. Wie beraten Sie?",
    "options": {
      "A": "Zulässig bei niedrig dosiertem Östrogen",
      "B": "Kontraindiziert wegen erhöhten Schlaganfallrisikos, gestagenreine Methoden oder Kupferspirale als Alternative",
      "C": "Zulässig, wenn Triptane bei Bedarf eingenommen werden, die Aura kurz und selten auftritt und ohne weitere Risikofaktoren",
      "D": "Zulässig nach Aufklärung im ersten Zyklus"
    },
    "answer": "B",
    "explanation": "Migräne mit Aura erhöht zusammen mit Östrogen das Risiko für ischämische Schlaganfälle. Gestagenmethoden und nicht hormonelle Mittel sind sicherer.",
    "id": 677
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine depressive Patientin nimmt Johanniskraut und die Pille. Welche Beratung ist richtig?",
    "options": {
      "A": "Johanniskraut verstärkt die Wirkung der Pille und erhöht das Thromboserisiko",
      "B": "Johanniskraut induziert Leberenzyme und mindert die Sicherheit der Pille, zusätzliche oder andere Verhütung ist nötig",
      "C": "Johanniskraut beeinflusst die Pille nicht und darf ohne Hinweis eingenommen werden, auch bei Dauerbehandlung",
      "D": "Johanniskraut verlängert die Wirkdauer der Pille, die Einnahmepause kann entfallen"
    },
    "answer": "B",
    "explanation": "Johanniskraut aktiviert CYP3A4 und senkt dadurch die Hormonspiegel. Wirksamkeit und Empfängnisschutz sind eingeschränkt.",
    "id": 678
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine Frau hatte vor vier Tagen (96 Stunden) ungeschützten Geschlechtsverkehr. Welche Notfallverhütung kommt in Betracht?",
    "options": {
      "A": "Levonorgestrel, da es bis 120 Stunden wirksam ist",
      "B": "Ulipristalacetat bis 120 Stunden oder eine Kupferspirale bis fünf Tage",
      "C": "Eine Notfallverhütung ist wegen der überschrittenen 72 Stunden nicht mehr wirksam",
      "D": "Doppelte Dosis der kombinierten Pille mit Wiederholung nach 24 Stunden"
    },
    "answer": "B",
    "explanation": "Levonorgestrel wirkt bis etwa 72 Stunden, Ulipristalacetat bis 120 Stunden. Die Kupferspirale ist bis fünf Tage nach dem Verkehr wirksam und die sicherste Methode.",
    "id": 679
  },
  {
    "domain": "gyn_schwangerschaft_vorsorge",
    "question": "Eine stillende Frau, sechs Wochen nach der Geburt, möchte verhüten. Welche Empfehlung ist passend?",
    "options": {
      "A": "Kombinierte Pille mit hohem Östrogenanteil, weil sie das Stillen fördert",
      "B": "Verhütung ist unnötig, da Stillen auch bei seltenem Anlegen und wiedereinsetzender Regel Schutz bietet",
      "C": "Gestagenmonopräparat wie Desogestrel-Minipille oder Kupferspirale beziehungsweise Hormonspirale",
      "D": "Depotspritze ohne Beratung über Alternativen"
    },
    "answer": "C",
    "explanation": "Östrogene können die Milchbildung hemmen und erhöhen im Wochenbett das Thromboserisiko. Gestagenpräparate und Spiralen sind bei Stillenden geeignet.",
    "id": 680
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "In welchem Zeitfenster findet die Früherkennungsuntersuchung U2 statt?",
    "options": {
      "A": "Zwischen dem dritten und zehnten Lebenstag",
      "B": "Zwischen der vierten und fünften Lebenswoche",
      "C": "Zwischen dem dritten und vierten Lebensmonat",
      "D": "In den ersten sechs Lebensstunden direkt nach der Geburt"
    },
    "answer": "A",
    "explanation": "Die U1 erfolgt unmittelbar nach der Geburt, die U2 zwischen dem 3. und 10. Lebenstag, die U3 in der 4. bis 5. Woche. Das Zeitfenster der U2 ist wichtig für das erweiterte Neugeborenenscreening und das Hörscreening.",
    "id": 681
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Bei welcher Vorsorgeuntersuchung wird nach dem Kinderuntersuchungsheft regelhaft die Hüftsonographie durchgeführt?",
    "options": {
      "A": "Bei der U3 in der vierten bis fünften Lebenswoche",
      "B": "Bei der U5 im sechsten bis siebten Lebensmonat",
      "C": "Bei der U7 im 21. bis 24. Lebensmonat",
      "D": "Bei der U1 unmittelbar nach der Geburt"
    },
    "answer": "A",
    "explanation": "Die Sonographie der Säuglingshüfte dient der Früherkennung der Hüftdysplasie und erfolgt in der 4. bis 5. Lebenswoche (U3). Je früher eine Dysplasie behandelt wird, desto besser sind die Ergebnisse.",
    "id": 682
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welches Merkmal gehört zur Beurteilung der Entwicklung bei der U4 im dritten bis vierten Lebensmonat?",
    "options": {
      "A": "Das Kind sitzt frei und stabil ohne Unterstützung, auch bei Ablenkung",
      "B": "Der Kopf wird in Bauchlage gehoben und das soziale Lächeln ist ausgeprägt",
      "C": "Das Kind läuft mit Festhalten an Möbeln und spricht erste Wörter bewusst",
      "D": "Das Kind greift im Pinzettengriff kleinste Gegenstände auf und reicht sie weiter"
    },
    "answer": "B",
    "explanation": "Mit drei bis vier Monaten besteht Kopfkontrolle und das soziale Lächeln ist ausgeprägt. Freies Sitzen folgt mit etwa 7 bis 9 Monaten, Pinzettengriff mit 9 bis 10 Monaten, erste Schritte im ersten Lebensjahr.",
    "id": 683
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine Mutter berichtet, ihre 20 Monate alte Tochter laufe noch nicht frei. Wann gilt das freie Gehen als Grenzstein der Entwicklung, der spätestens erreicht sein sollte?",
    "options": {
      "A": "Mit etwa 9 Monaten",
      "B": "Mit etwa zwölf Monaten",
      "C": "Mit etwa 30 Monaten",
      "D": "Mit etwa 18 Monaten"
    },
    "answer": "D",
    "explanation": "Als Grenzstein gilt, dass 95 bis 99 Prozent der Kinder eine Fähigkeit erreicht haben. Freies Gehen wird bis zum 18. Lebensmonat erwartet; danach ist eine entwicklungsneurologische Abklärung angezeigt.",
    "id": 684
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein 24 Monate altes Kind spricht weniger als 50 Wörter und bildet keine Zwei-Wort-Kombinationen. Wie wird dies eingeordnet?",
    "options": {
      "A": "Als verzögerte Sprachentwicklung (late talker), die abgeklärt und gefördert werden sollte",
      "B": "Als normale Variante, die mit 24 Monaten noch keiner Abklärung bedarf",
      "C": "Als Zeichen einer Autismus-Spektrum-Störung, die damit bereits gesichert ist",
      "D": "Als Zeichen einer Schwerhörigkeit, die damit bereits bewiesen ist"
    },
    "answer": "A",
    "explanation": "Mit 24 Monaten werden etwa 50 Wörter und erste Zwei-Wort-Sätze erwartet. Bleibt dies aus, spricht man von einem late talker. Hörprüfung, Entwicklungsdiagnostik und Förderung folgen; die Diagnose Autismus ist damit nicht gestellt.",
    "id": 685
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine Mutter fragt, wann bei ihrem Sohn die Pubertät beginnt. Ab welchem Alter gilt ein Hodenvolumen von mindestens 4 ml bei Jungen als frühestens normal?",
    "options": {
      "A": "Ab dem vollendeten 6. Lebensjahr, erste Pubertätszeichen sind früh normal",
      "B": "Ab dem vollendeten 12. Lebensjahr, zuvor gilt es als regelrecht prämature",
      "C": "Ab dem 14. Lebensjahr, alles davor ist eine Variante ohne Abklärungsbedarf",
      "D": "Ab dem vollendeten 9. Lebensjahr, davor spricht man von Pubertas praecox"
    },
    "answer": "D",
    "explanation": "Bei Jungen gilt ein Hodenvolumen von mindestens 4 ml vor dem 9. Lebensjahr als Pubertas praecox, bei Mädchen eine Brustentwicklung vor dem 8. Lebensjahr. Ein früherer Beginn wird abgeklärt.",
    "id": 686
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein 14-jähriger Junge hat noch kein vergrößertes Hodenvolumen. Wie ist der Befund einzuordnen?",
    "options": {
      "A": "Als Hinweis auf eine verzögerte Pubertät (Pubertas tarda), die eine Abklärung rechtfertigt",
      "B": "Als normale Entwicklung, da Jungen erst mit 17 Jahren in die Pubertät kommen",
      "C": "Als sicherer Beleg für ein Klinefelter-Syndrom, das keine Zusatzdiagnostik mehr benötigt",
      "D": "Als Folge zu geringer Fettzufuhr, die allein durch eine Ernährungsumstellung zu beheben ist"
    },
    "answer": "A",
    "explanation": "Bei Jungen spricht man von Pubertas tarda, wenn bis zum 14. Lebensjahr keine Hodenvergrößerung auftritt; bei Mädchen, wenn bis zum 13. Lebensjahr keine Brustentwicklung erkennbar ist. Ursachen reichen von konstitutioneller Verzögerung bis zu hormonellen Störungen.",
    "id": 687
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Der Vater ist 184 cm, die Mutter 168 cm groß. Wie groß ist nach der Formel für die genetische Zielgröße die erwartete Endgröße ihres Sohnes?",
    "options": {
      "A": "Etwa 176 cm (Mittelwert der Elterngrößen)",
      "B": "Etwa 183 cm (Jungenformel mit plus 13 cm)",
      "C": "Etwa 170 cm (Mädchenformel mit minus 13 cm)",
      "D": "Etwa 189 cm (Vatergröße plus 5 cm)"
    },
    "answer": "B",
    "explanation": "Für Jungen gilt (Größe Vater + Größe Mutter + 13 cm) geteilt durch 2, hier also (184 + 168 + 13) / 2 = 182,5 cm. Bei Mädchen werden 13 cm abgezogen. Die Werte liegen innerhalb von etwa ±8,5 cm.",
    "id": 688
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Das Geburtsgewicht eines reifen Neugeborenen betrug 3.500 g. Am fünften Lebenstag wiegt es 3.100 g. Wie ist der Verlauf zu beurteilen?",
    "options": {
      "A": "Der Verlust von 4 Prozent ist physiologisch und braucht keine weitere Beobachtung durch das Team",
      "B": "Der Verlust von 20 Prozent ist als typisch einzustufen und endet nach der ersten Lebenswoche von selbst",
      "C": "Der Verlust von 11,4 Prozent beweist eine Stillproblematik und erfordert den Abbruch des Stillens",
      "D": "Der Verlust von 11,4 Prozent übersteigt den physiologischen Verlust und sollte abgeklärt werden"
    },
    "answer": "D",
    "explanation": "Ein Gewichtsverlust bis etwa 10 Prozent des Geburtsgewichts gilt als physiologisch, das Geburtsgewicht wird nach 10 bis 14 Tagen wieder erreicht. 400 g von 3.500 g entsprechen 11,4 Prozent und sollten Anlass sein, Trinkmenge und Flüssigkeitsstatus zu prüfen.",
    "id": 689
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Wann hat sich das Geburtsgewicht eines gesunden Säuglings typischerweise verdoppelt?",
    "options": {
      "A": "Mit etwa zwei Monaten",
      "B": "Mit etwa fünf Monaten",
      "C": "Mit etwa 12 Monaten",
      "D": "Mit etwa zwei Jahren"
    },
    "answer": "B",
    "explanation": "Als Faustregel verdoppelt sich das Geburtsgewicht mit etwa 5 Monaten und verdreifacht sich zum ersten Geburtstag. Die Körperlänge nimmt im ersten Jahr um etwa die Hälfte zu.",
    "id": 690
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Wie ist die Apgar-Skala aufgebaut?",
    "options": {
      "A": "Vier Parameter (Atmung, Puls, Temperatur, Gewicht) mit je 0 bis 3 Punkten, bewertet nach 30 Minuten",
      "B": "Sechs Parameter mit je 0 bis 2 Punkten, bewertet nach 2, 10 und 20 Minuten",
      "C": "Fünf Parameter (Atmung, Puls, Grundtonus, Aussehen, Reflexe) mit je 0 bis 2 Punkten, bewertet nach 1, 5 und 10 Minuten",
      "D": "Drei Parameter (Atmung, Hautfarbe, Muskeltonus) mit je 0 bis 5 Punkten, bewertet nach 1 Minute"
    },
    "answer": "C",
    "explanation": "Der Apgar-Score vergibt für fünf Merkmale 0 bis 2 Punkte, maximal also 10 Punkte. Er wird nach 1, 5 und 10 Minuten erhoben und dient der Beurteilung der Anpassung, nicht der Prognose.",
    "id": 691
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Neugeborenes zeigt nach einer Minute: Herzfrequenz 120/min, kräftiges Schreien, aktive Bewegung, rosiger Körper mit blauen Händen und Füßen, Grimassieren auf Reiz. Wie hoch ist der Apgar-Wert?",
    "options": {
      "A": "6 Punkte",
      "B": "9 Punkte",
      "C": "8 Punkte",
      "D": "10 Punkte"
    },
    "answer": "C",
    "explanation": "Atmung (kräftiges Schreien) 2, Puls (über 100/min) 2, Grundtonus (aktive Bewegung) 2, Aussehen (Stamm rosig, Akren blau) 1 und Reflexe (nur Grimassieren) 1 ergeben 8 Punkte. Husten oder Schreien auf Reiz würde zwei Punkte geben.",
    "id": 692
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Wann sollte das erweiterte Neugeborenenscreening aus Trockenblut abgenommen werden?",
    "options": {
      "A": "In der 36. bis 72. Lebensstunde",
      "B": "Direkt im Kreißsaal in den ersten 30 Minuten",
      "C": "Zwischen dem 10. und 14. Lebenstag bei der U3",
      "D": "Nach vollendeter vierter Lebenswoche"
    },
    "answer": "A",
    "explanation": "Das Screening wird aus einem Fersenblutstropfen auf Filterpapier zwischen der 36. und 72. Lebensstunde abgenommen. Es erfasst unter anderem Hypothyreose, Phenylketonurie, Mukoviszidose und schwere kombinierte Immundefekte.",
    "id": 693
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Erkrankung wird im erweiterten Neugeborenenscreening in Deutschland unter anderem erfasst?",
    "options": {
      "A": "Der Down-Syndrom-Verdacht durch Chromosomenanalyse",
      "B": "Die Zöliakie durch Antikörperbestimmung",
      "C": "Die Hepatitis-B-Serologie des Kindes zum Ausschluss einer Übertragung",
      "D": "Die Phenylketonurie als behandelbare Stoffwechselerkrankung"
    },
    "answer": "D",
    "explanation": "Das Screening erfasst behandelbare angeborene Stoffwechsel- und endokrine Erkrankungen wie PKU, Hypothyreose, AGS, Galaktosämie, ferner Mukoviszidose, SMA, Sichelzellkrankheit und SCID. Chromosomenanalyse und Zöliakietest gehören nicht dazu.",
    "id": 694
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Untersuchung dient im Rahmen der Früherkennung der Entdeckung kritischer angeborener Herzfehler beim Neugeborenen?",
    "options": {
      "A": "Das Langzeit-EKG über drei Tage nach der Geburt in der Klinik",
      "B": "Die Pulsoxymetrie nach den ersten 24 Lebensstunden",
      "C": "Die Thoraxröntgenaufnahme als Reihenuntersuchung am zweiten Lebenstag",
      "D": "Die Blutdruckmessung an beiden Armen bei der U5"
    },
    "answer": "B",
    "explanation": "Das Pulsoxymetrie-Screening ab der 24. Lebensstunde erkennt kritische Herzfehler, die zunächst symptomarm bleiben können. Ein Langzeit-EKG oder Röntgenbild gehört nicht zur Regeluntersuchung.",
    "id": 695
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Bis wann soll das Neugeborenen-Hörscreening nach den Richtlinien erfolgt sein?",
    "options": {
      "A": "Bis zum zehnten Lebenstag, da vorher Fruchtwasser im Ohr das Ergebnis verfälscht",
      "B": "Bis zum sechsten Lebensmonat bei der U5",
      "C": "Bis zum dritten Lebenstag, vor der Entlassung",
      "D": "Erst nach dem ersten Geburtstag, wenn Sprachentwicklung beurteilbar ist"
    },
    "answer": "C",
    "explanation": "Das Hörscreening mit otoakustischen Emissionen oder Hirnstammaudiometrie wird möglichst bis zum 3. Lebenstag durchgeführt. Bei Auffälligkeit folgt eine Kontrolle, damit eine Hörstörung früh behandelt wird.",
    "id": 696
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "In welcher Form wird in Deutschland die Vitamin-K-Prophylaxe beim reifen gesunden Neugeborenen empfohlen?",
    "options": {
      "A": "Mit 2 mg Phytomenadion oral bei U1, U2 und U3",
      "B": "Mit einer einmaligen Injektion von 10 mg intravenös am zweiten Lebenstag",
      "C": "Mit täglich 1 mg oral über das gesamte erste Lebensjahr",
      "D": "Mit 2 mg intramuskulär bei Kindern gestillter Mütter, die Antikoagulantien einnehmen"
    },
    "answer": "A",
    "explanation": "Zur Verhinderung der Vitamin-K-Mangelblutung erhalten Neugeborene dreimalig 2 mg Vitamin K oral (U1, U2, U3). Die parenterale Gabe ist bei bestimmten Risiken eine Alternative.",
    "id": 697
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein vier Wochen alter, voll gestillter Säugling soll eine Rachitisprophylaxe erhalten. Welche Empfehlung gilt?",
    "options": {
      "A": "Vitamin D3 in einer Dosis von 5.000 I.E. einmal pro Woche",
      "B": "Vitamin D3, 400 bis 500 I.E. täglich im ersten Lebensjahr",
      "C": "Vitamin K 1 mg täglich über das erste Lebensjahr hinweg",
      "D": "Calcium als Brausetablette, 500 mg täglich ab dem ersten Monat"
    },
    "answer": "B",
    "explanation": "Muttermilch enthält nur wenig Vitamin D. Deshalb werden im ersten Lebensjahr täglich etwa 400 bis 500 I.E. Vitamin D3 gegeben, meist gemeinsam mit einer Fluoridprophylaxe nach Empfehlung. Vitamin K dient der Blutungsprophylaxe.",
    "id": 698
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Neugeborenes ist 20 Stunden nach der Geburt gelb. Wie ist dieser Befund einzuordnen?",
    "options": {
      "A": "Ein Ikterus tritt typischerweise in den ersten Stunden auf und ist harmlos, Kontrollen erfolgen bei der U2",
      "B": "Ein Ikterus in den ersten 24 Stunden gilt als pathologisch und erfordert Abklärung auf Hämolyse",
      "C": "Der Befund ist ein physiologischer Ikterus, der keine Bilirubinbestimmung erfordert",
      "D": "Er ist ein klassischer Muttermilchikterus, der durch Abstillen schnell abklingt"
    },
    "answer": "B",
    "explanation": "Der physiologische Ikterus beginnt erst am 2. bis 3. Lebenstag. Ein Ikterus innerhalb der ersten 24 Stunden (Ikterus praecox) ist verdächtig auf eine Hämolyse, etwa Blutgruppenunverträglichkeit, und erfordert Bilirubinbestimmung und Therapie.",
    "id": 699
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein reifes Neugeborenes ist mit drei Wochen noch ikterisch, der Stuhl ist hell. Welche Untersuchung ist vorrangig?",
    "options": {
      "A": "Die Bestimmung von direktem und indirektem Bilirubin zur Abklärung einer Cholestase, etwa einer Gallengangsatresie",
      "B": "Ein Abwarten bis zur U4, da Ikterus beim Stillkind vorübergehend ist und keine Abklärung erfordert",
      "C": "Die Gabe von Vitamin K, um die Gelbfärbung zu beenden",
      "D": "Eine Röntgenaufnahme des Abdomens zur Beurteilung der Gallenblase"
    },
    "answer": "A",
    "explanation": "Ein Ikterus über 14 Tage hinaus (prolongierter Ikterus), besonders mit acholischem Stuhl, erfordert die Bestimmung des direkten Bilirubins. Eine Gallengangsatresie muss früh, möglichst vor der 8. Woche, operiert werden (Kasai-Operation).",
    "id": 700
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Wellenlänge wird bei der Phototherapie des Neugeborenenikterus zur Bilirubinumwandlung genutzt?",
    "options": {
      "A": "Rotes Licht um 650 nm",
      "B": "Ultraviolettes Licht unter 300 nm",
      "C": "Blaues Licht um 460 nm",
      "D": "Infrarotes Licht um 900 nm"
    },
    "answer": "C",
    "explanation": "Bilirubin absorbiert Licht um 450 bis 470 nm am stärksten und wird dabei in wasserlösliche Isomere umgewandelt, die ausgeschieden werden. UV-Licht würde die Haut schädigen und ist ungeeignet.",
    "id": 701
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Neugeborenes einer HBsAg-positiven Mutter wird geboren. Welche Maßnahme ist notwendig?",
    "options": {
      "A": "Aktive Hepatitis-B-Impfung und passive Immunisierung mit Hepatitis-B-Immunglobulin innerhalb von 12 Stunden nach der Geburt",
      "B": "Beobachtung bis zum zweiten Lebensmonat und erst dann Impfung",
      "C": "Hepatitis-B-Impfung erst im Alter von zwölf Monaten gemeinsam mit der MMR-Impfung, ohne Immunglobulin",
      "D": "Abstillen und Gabe von Aciclovir für zehn Tage"
    },
    "answer": "A",
    "explanation": "Zur Verhinderung der Übertragung wird das Kind noch im Kreißsaal simultan aktiv und passiv geimpft, innerhalb von 12 Stunden. Ein späterer Beginn senkt die Schutzwirkung deutlich.",
    "id": 702
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Säugling ist vier Monate alt und wurde mit 36 Schwangerschaftswochen geboren. Wie wird beim Impfen verfahren?",
    "options": {
      "A": "Er wird nach dem korrigierten Alter geimpft und erhält die Impfungen erst mit sechs Monaten",
      "B": "Er wird zunächst gegen Rotaviren geimpft, die übrigen Impfungen entfallen bis zum ersten Geburtstag",
      "C": "Er wird nach dem chronologischen Alter geimpft, ohne Korrektur um die Frühgeburtlichkeit",
      "D": "Er wird erst nach einer Gewichtszunahme von 6 kg geimpft"
    },
    "answer": "C",
    "explanation": "Auch Frühgeborene werden nach dem chronologischen Alter geimpft, Impfabstände werden nicht verlängert. Frühgeborene erhalten in der Regel ein 3+1-Schema der Sechsfachimpfung.",
    "id": 703
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Wie ist die Grundimmunisierung gegen Tetanus, Diphtherie, Pertussis, Polio, Hib und Hepatitis B bei einem reifen Säugling nach STIKO vorgesehen?",
    "options": {
      "A": "Mit der Sechsfachimpfung im Alter von 6, 12 und 24 Monaten",
      "B": "Mit der Sechsfachimpfung im Alter von 2, 4 und 11 Monaten",
      "C": "Mit einer Dosis im ersten Monat und einer weiteren Dosis mit drei Jahren",
      "D": "Mit der Sechsfachimpfung bei der Geburt und dem sechsten Lebensmonat"
    },
    "answer": "B",
    "explanation": "Reife Säuglinge erhalten ein 2+1-Schema: Impfungen im Alter von 2 und 4 Monaten sowie eine Auffrischung mit 11 Monaten. Frühgeborene erhalten eine zusätzliche Dosis im dritten Monat.",
    "id": 704
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ab welchem Alter kann die Rotavirus-Schluckimpfung nach STIKO begonnen werden?",
    "options": {
      "A": "Ab einem Alter von sechs Wochen",
      "B": "Ab einem Alter von zwölf Monaten",
      "C": "Ab dem vollendeten zweiten Lebensjahr",
      "D": "Ab dem fünften Lebenstag"
    },
    "answer": "A",
    "explanation": "Die Rotavirus-Impfung beginnt frühestens mit sechs Wochen, damit die Serie vor der typischen Erkrankungsspitze abgeschlossen ist. Die Zahl der Dosen hängt vom Impfstoff ab (zwei oder drei).",
    "id": 705
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein 12 Monate altes Kind wird für die erste Masern-Mumps-Röteln-Impfung vorgestellt. Welches Vorgehen entspricht den STIKO-Empfehlungen?",
    "options": {
      "A": "Erste Dosis mit 11 bis 14 Monaten, zweite Dosis mit 15 bis 23 Monaten",
      "B": "Die erste Dosis im Alter von 6 Monaten, eine zweite Dosis ist nicht vorgesehen",
      "C": "Die erste Dosis mit drei Jahren, die zweite zum Schuleintritt",
      "D": "Die erste Dosis bei der Geburt, die zweite im Alter von zwei Monaten"
    },
    "answer": "A",
    "explanation": "Zwei Impfungen sind erforderlich: die erste mit 11 bis 14 Monaten, die zweite mit 15 bis 23 Monaten, mit mindestens 4 Wochen Abstand. Gleiche Terminierung gilt für Varizellen.",
    "id": 706
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine 11-jährige Patientin soll gegen HPV geimpft werden. Wie viele Dosen sind erforderlich und in welchem Abstand?",
    "options": {
      "A": "Eine einzelne Dosis ohne Auffrischung",
      "B": "Drei Dosen im Abstand von jeweils zwei Wochen",
      "C": "Zwei Dosen im Abstand von mindestens fünf Monaten",
      "D": "Vier Dosen im Abstand von einem Monat"
    },
    "answer": "C",
    "explanation": "Bei Beginn zwischen 9 und 14 Jahren genügen zwei Dosen im Abstand von 5 Monaten; ab 15 Jahren braucht es drei Dosen. Seit 2018 wird die Impfung auch für Jungen empfohlen.",
    "id": 707
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Kleinkind erhielt vor zwei Wochen die Masern-Mumps-Röteln-Impfung. Nun soll zusätzlich gegen Varizellen geimpft werden. Welcher Grundsatz zu parenteralen Lebendimpfstoffen ist zu beachten?",
    "options": {
      "A": "Lebendimpfstoffe benötigen zueinander einen Abstand von sechs Monaten",
      "B": "Lebendimpfstoffe dürfen am selben Tag nicht mit Totimpfstoffen gegeben werden",
      "C": "Zwischen parenteralen Lebendimpfstoffen ist kein Abstand nötig, auch wenn sie an verschiedenen Tagen gegeben werden",
      "D": "Gleichzeitig am selben Tag oder im Abstand von mindestens vier Wochen"
    },
    "answer": "D",
    "explanation": "Parenterale Lebendimpfstoffe werden entweder gleichzeitig oder im Abstand von mindestens vier Wochen gegeben, damit die Immunantwort nicht beeinträchtigt wird. Die Varizellenimpfung folgt daher frühestens vier Wochen nach der MMR-Impfung. Totimpfstoffe können beliebig kombiniert werden.",
    "id": 708
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein 6 Monate alter Säugling hat einen leichten Schnupfen ohne Fieber und soll geimpft werden. Wie ist zu verfahren?",
    "options": {
      "A": "Die Impfung wird um mindestens vier Wochen verschoben, bis der Schnupfen abgeklungen ist",
      "B": "Die Impfung entfällt, bis die Eltern eine Blutuntersuchung vorlegen",
      "C": "Es wird eine halbe Dosis verabreicht, um Nebenwirkungen zu vermeiden",
      "D": "Die Impfung kann durchgeführt werden, ein banaler Infekt ist keine Kontraindikation"
    },
    "answer": "D",
    "explanation": "Banale Infekte, auch mit subfebrilen Temperaturen unter 38,5 °C, sind kein Hinderungsgrund. Verschoben wird bei akuten, behandlungsbedürftigen Erkrankungen mit Fieber über 38,5 °C. Eine geteilte Dosis ist unzulässig.",
    "id": 709
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "An welcher Körperstelle wird bei Säuglingen die intramuskuläre Impfung üblicherweise gegeben?",
    "options": {
      "A": "Am Gesäß im oberen äußeren Quadranten",
      "B": "Am Oberarm in den M. deltoideus bereits im ersten Lebensmonat",
      "C": "Am anterolateralen Oberschenkel (M. vastus lateralis)",
      "D": "Am Unterarm intradermal"
    },
    "answer": "C",
    "explanation": "Bei Säuglingen ist der M. vastus lateralis wegen seiner Muskelmasse der Standardort. Gesäßinjektionen werden wegen der Gefahr einer Nervenschädigung vermieden; der Oberarm ist erst bei größeren Kindern üblich.",
    "id": 710
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Aussage zum Masernschutzgesetz trifft zu?",
    "options": {
      "A": "Die Impfpflicht gilt für Erwachsene ab 18 Jahren, unabhängig von Beruf und Geburtsjahr",
      "B": "Der Nachweis ist für Kinder unter einem Jahr in Kinderkliniken erforderlich",
      "C": "Der Nachweis wird durch eine Blutuntersuchung erbracht, ein Impfausweis genügt nicht",
      "D": "Kinder in Kita und Schule sowie Beschäftigte dort müssen Masernschutz nachweisen"
    },
    "answer": "D",
    "explanation": "Das Gesetz verlangt den Nachweis in Gemeinschafts- und Gesundheitseinrichtungen für nach 1970 Geborene und betreute Kinder. Er wird durch Impfausweis, Immunitätsnachweis oder ärztliche Bescheinigung belegt.",
    "id": 711
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Maßnahme empfiehlt die STIKO gegen RSV-Erkrankungen bei Säuglingen in der ersten RSV-Saison?",
    "options": {
      "A": "Die Gabe einer Lebendimpfung im Alter von zwei Monaten",
      "B": "Die tägliche orale Gabe von Ribavirin während des gesamten Winters",
      "C": "Die einmalige Gabe des monoklonalen Antikörpers Nirsevimab",
      "D": "Die Gabe von Immunglobulin gegen Hepatitis B bei Beginn der Saison"
    },
    "answer": "C",
    "explanation": "Seit 2024 empfiehlt die STIKO die Prophylaxe mit Nirsevimab für Neugeborene und Säuglinge in ihrer ersten RSV-Saison. Es handelt sich um eine passive Immunisierung, nicht um eine Impfung im engeren Sinn.",
    "id": 712
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine Schwangere fragt, ob sie sich gegen Pertussis impfen lassen soll. Was gilt nach STIKO?",
    "options": {
      "A": "Eine Impfung wird bei Auslandsreisen empfohlen, ohne Bezug zur Schwangerschaft",
      "B": "Die Impfung ist in der Schwangerschaft kontraindiziert und erst nach dem Stillen möglich",
      "C": "Eine Impfung wird erst empfohlen, wenn das Kind geboren wurde, damit es indirekt geschützt wird",
      "D": "Tdap wird in jeder Schwangerschaft empfohlen, bevorzugt zu Beginn des dritten Trimenons"
    },
    "answer": "D",
    "explanation": "Die Pertussis-Impfung in der Schwangerschaft schützt den Säugling durch diaplazentare Antikörper in den ersten Lebensmonaten. Sie wird in jeder Schwangerschaft empfohlen, bevorzugt im dritten Trimenon.",
    "id": 713
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Säugling ist vier Monate alt. Die Mutter möchte Beikost einführen. Welcher Zeitraum wird empfohlen?",
    "options": {
      "A": "Beginn frühestens mit fünf Monaten, spätestens zu Beginn des siebten Monats",
      "B": "Beginn bereits in der sechsten Lebenswoche, um Allergien vorzubeugen und Zufüttern zu sparen",
      "C": "Beginn erst mit dem ersten Geburtstag, bis dahin ist Muttermilch erforderlich",
      "D": "Beginn ab dem dritten Monat mit Kuhmilch als Hauptmahlzeit"
    },
    "answer": "A",
    "explanation": "Beikost wird zwischen Beginn des 5. und Beginn des 7. Monats eingeführt, wenn das Kind dazu bereit ist. Kuhmilch ersetzt vor dem 12. Monat keine Mahlzeit.",
    "id": 714
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Warum sollte Honig im ersten Lebensjahr nicht gegeben werden?",
    "options": {
      "A": "Wegen des hohen Fettgehalts, der Gedeihstörung begünstigt",
      "B": "Wegen einer Kreuzreaktion mit Impfstoffen gegen Rotaviren",
      "C": "Wegen einer Unverträglichkeit von Fructose, die vor dem ersten Geburtstag meist auftritt",
      "D": "Wegen des Risikos eines Säuglingsbotulismus durch Sporen von Clostridium botulinum"
    },
    "answer": "D",
    "explanation": "Honig kann Sporen von Clostridium botulinum enthalten. Im Säuglingsdarm können sie auskeimen und Toxin bilden, was eine Muskelschwäche mit Verstopfung und Trinkschwäche auslöst.",
    "id": 715
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein reifes Neugeborenes hat am zweiten Lebenstag noch keinen Mekoniumabgang gezeigt und ist geblähter. Woran ist zu denken?",
    "options": {
      "A": "An eine normale Anpassung, bei der Mekonium bis zum zehnten Lebenstag fehlen darf",
      "B": "An eine Darmatresie oder einen Mekoniumileus bei Mukoviszidose, die abgeklärt werden müssen",
      "C": "An eine Nahrungsmittelallergie, die durch Weglassen von Milch behoben wird",
      "D": "An eine Hypothyreose, die allein durch die Blähung diagnostiziert wird"
    },
    "answer": "B",
    "explanation": "Mekonium geht in über 90 Prozent in den ersten 24 Stunden, fast immer innerhalb von 48 Stunden ab. Verspäteter Abgang mit Blähung ist verdächtig auf Atresie, Morbus Hirschsprung oder einen Mekoniumileus bei Mukoviszidose.",
    "id": 716
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Neugeborenes hat nach effektiver Beatmung über 30 Sekunden eine Herzfrequenz von 40/min. Was ist der nächste Schritt?",
    "options": {
      "A": "Eine Atropin-Gabe und Warten für weitere zwei Minuten",
      "B": "Eine Gabe von Naloxon bei der Mutter zur Gegenwirkung",
      "C": "Eine Überwachung allein und eine Wiederholung der Messung nach 5 Minuten",
      "D": "Thoraxkompressionen im Verhältnis 3 : 1 zur Beatmung"
    },
    "answer": "D",
    "explanation": "Bleibt die Herzfrequenz trotz effektiver Beatmung unter 60/min, werden Thoraxkompressionen im Verhältnis 3 : 1 begonnen. Die Atmung hat Vorrang, da Neugeborene meist ein hypoxisches Problem haben.",
    "id": 717
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Definition einer Frühgeburt trifft zu?",
    "options": {
      "A": "Geburt vor der vollendeten 40. Schwangerschaftswoche",
      "B": "Geburt vor der vollendeten 32. Schwangerschaftswoche",
      "C": "Geburt vor der vollendeten 37. Schwangerschaftswoche",
      "D": "Geburt mit einem Geburtsgewicht unter 3.000 g"
    },
    "answer": "C",
    "explanation": "Frühgeboren sind Kinder vor der vollendeten 37. Woche (37+0). Sehr frühgeboren heißt vor 32 Wochen, extrem frühgeboren vor 28 Wochen. Das Gewicht ist ein eigenes Kriterium (unter 2.500 g niedriges Geburtsgewicht).",
    "id": 718
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welches Medikament erhält die Mutter bei drohender Frühgeburt vor der 34. Woche zur Förderung der fetalen Lungenreife?",
    "options": {
      "A": "Ibuprofen als Wehenhemmer zur Verbesserung der Surfaktantbildung",
      "B": "Oxytocin zur Beschleunigung der Reifung",
      "C": "Betamethason oder Dexamethason als antenatale Kortikosteroide",
      "D": "Magnesiumsulfat zur Bildung von Surfactant"
    },
    "answer": "C",
    "explanation": "Antenatale Kortikosteroide fördern die Bildung von Surfactant und senken das Risiko eines Atemnotsyndroms bei Frühgeborenen. Magnesium dient der Neuroprotektion, nicht der Lungenreifung.",
    "id": 719
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Aussage zur vorderen Fontanelle trifft zu?",
    "options": {
      "A": "Sie ist bei der Geburt bereits geschlossen und bleibt es",
      "B": "Sie schließt sich meist zwischen dem 12. und 18. Monat",
      "C": "Sie schließt sich im dritten Lebensmonat, späterer Verschluss gilt als krankhaft",
      "D": "Sie bleibt bis zum fünften Lebensjahr offen, erst dann erfolgt der Verschluss"
    },
    "answer": "B",
    "explanation": "Die große Fontanelle ist bei der Geburt offen und schließt sich meist im Alter von 12 bis 18 Monaten, spätestens bis etwa 24 Monaten. Die hintere Fontanelle schließt sich schon in den ersten Lebensmonaten.",
    "id": 720
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Säugling zeigt bei der Untersuchung einen Moro-Reflex. Ab wann ist dieser Reflex normalerweise nicht mehr auslösbar?",
    "options": {
      "A": "Ab dem 14. Lebenstag",
      "B": "Ab dem ersten Geburtstag",
      "C": "Ab dem dritten Lebensjahr, wenn das Kind laufen kann",
      "D": "Ab einem Alter von etwa vier bis sechs Monaten"
    },
    "answer": "D",
    "explanation": "Der Moro-Reflex ist ein Primitivreflex, der in den ersten Lebensmonaten besteht und mit etwa 4 bis 6 Monaten erlischt. Sein Fortbestehen darüber hinaus kann auf eine zentrale Störung hinweisen.",
    "id": 721
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Wie viel wiegt ein Kind mit fünf Jahren nach der gängigen APLS-Faustformel (Alter + 4) mal 2 ungefähr?",
    "options": {
      "A": "Etwa 12 kg (Alter mal 2, plus 2)",
      "B": "Etwa 18 kg (Alter plus 4, mal 2)",
      "C": "Etwa 15 kg (Alter mal 3)",
      "D": "Etwa 26 kg (Alter mal 5, plus 1 kg)"
    },
    "answer": "B",
    "explanation": "Für Kinder zwischen 1 und 10 Jahren gilt (Alter in Jahren + 4) mal 2, also (5 + 4) × 2 = 18 kg. Die Faustformel dient der schnellen Dosisabschätzung im Notfall; sie ersetzt ein Wiegen nicht.",
    "id": 722
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welches Kriterium bezeichnet ein Neugeborenes als hypotroph (SGA)?",
    "options": {
      "A": "Ein Geburtsgewicht unter 4.000 g am Termin",
      "B": "Ein Geburtsgewicht unterhalb der 10. Perzentile für das Gestationsalter",
      "C": "Ein Geburtsgewicht oberhalb der 90. Perzentile für das jeweilige Gestationsalter",
      "D": "Ein Kopfumfang unter 30 cm, unabhängig vom Reifealter der Kinder"
    },
    "answer": "B",
    "explanation": "SGA (small for gestational age) bedeutet ein Gewicht unterhalb der 10. Perzentile für das Gestationsalter. Wichtig ist die Beziehung von Gewicht und Schwangerschaftswoche, nicht ein fester Gewichtswert.",
    "id": 723
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine Mutter berichtet, dass die Brust ihrer 7-jährigen Tochter beginnt zu wachsen. Wie ordnen Sie das ein?",
    "options": {
      "A": "Als normale Entwicklung, da Mädchen bereits mit fünf bis sieben Jahren in die Pubertät kommen",
      "B": "Als Zeichen einer Schilddrüsenunterfunktion, die mit Levothyroxin behandelt werden sollte",
      "C": "Als vorzeitige Brustentwicklung vor dem achten Lebensjahr, abzuklären auf Pubertas praecox",
      "D": "Als Folge der Ernährung, behebbar durch eine Gewichtsreduktion"
    },
    "answer": "C",
    "explanation": "Bei Mädchen gilt die Brustentwicklung vor dem 8. Lebensjahr als Pubertas praecox. Ursachen sind meist zentral oder idiopathisch, können aber auch Tumoren umfassen; daher ist eine Abklärung nötig.",
    "id": 724
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Maßnahme senkt das Risiko für den plötzlichen Säuglingstod (SIDS) nach den Empfehlungen am deutlichsten?",
    "options": {
      "A": "Schlafen in Bauchlage, um das Verschlucken von Spucke zu vermeiden",
      "B": "Rückenlage im Schlafsack ohne Kissen und Decke, in rauchfreier Umgebung",
      "C": "Schlafen im Elternbett unter einer dicken, warmen Decke zur Wärmeversorgung",
      "D": "Schlafen in Seitenlage mit einem Lagerungskissen zur Stabilisierung"
    },
    "answer": "B",
    "explanation": "Rückenlage, Schlafsack ohne lose Decken, kühle Raumtemperatur und rauchfreie Umgebung senken das SIDS-Risiko. Bauch- und Seitenlage sowie weiche Unterlagen erhöhen es.",
    "id": 725
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Untersuchung wird bei der U7a (34. bis 36. Lebensmonat) als besonderer Schwerpunkt beschrieben?",
    "options": {
      "A": "Die Hüftsonographie zur Früherkennung einer Dysplasie bei Säuglingen und Kleinkindern",
      "B": "Das Stoffwechselscreening aus dem Fersenblut mit Trockenblutkarte",
      "C": "Das Erkennen von Sehstörungen sowie Sprach- und Verhaltensauffälligkeiten",
      "D": "Die Grundimmunisierung gegen Rotaviren mit der Schluckimpfung"
    },
    "answer": "C",
    "explanation": "Die U7a erweitert die Vorsorge im dritten Lebensjahr um Sehstörungen, Allergieneigung und Auffälligkeiten von Sprache und Verhalten. Hüftsonographie und Stoffwechselscreening gehören in die ersten Lebenswochen.",
    "id": 726
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Welche Auffrischimpfung wird nach STIKO im Alter von 5 bis 6 Jahren empfohlen?",
    "options": {
      "A": "Hepatitis B und Pneumokokken",
      "B": "Tetanus, Diphtherie und Pertussis (Tdap)",
      "C": "Rotaviren und Meningokokken B",
      "D": "Humane Papillomviren und Influenza"
    },
    "answer": "B",
    "explanation": "Mit 5 bis 6 Jahren wird die Auffrischung gegen Tetanus, Diphtherie und Pertussis empfohlen, mit 9 bis 16 Jahren eine weitere mit Polio. Rotaviren werden nur im Säuglingsalter geimpft.",
    "id": 727
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein 13-jähriger Junge kommt mit einer verschmutzten Schnittverletzung. Die Grundimmunisierung gegen Tetanus ist vollständig, die letzte Dosis liegt vier Jahre zurück. Welche Aussage ist richtig?",
    "options": {
      "A": "Eine zusätzliche Tetanus-Dosis ist nicht erforderlich, der Schutz reicht noch aus",
      "B": "Es muss Tetanus-Immunglobulin gegeben werden, weil verschmutzte Wunden diese Therapie verlangen",
      "C": "Es muss die Grundimmunisierung wiederholt werden, weil sie nach drei Jahren erlischt",
      "D": "Es wird eine Auffrischung gegeben, sobald zehn Jahre seit der letzten Dosis vergangen sind"
    },
    "answer": "A",
    "explanation": "Bei vollständiger Grundimmunisierung ist bei verschmutzten Wunden eine Auffrischung erst nötig, wenn die letzte Dosis mehr als fünf Jahre zurückliegt; bei sauberen kleinen Wunden nach zehn Jahren. Immunglobulin braucht es erst bei unklarem oder unvollständigem Impfstatus.",
    "id": 728
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Eine Mutter lehnt die Meningokokken-B-Impfung für ihren 3 Monate alten Säugling ab, will aber mehr wissen. Welche STIKO-Empfehlung ist korrekt?",
    "options": {
      "A": "Die STIKO empfiehlt die Impfung für Säuglinge ab einem Alter von zwei Monaten",
      "B": "Die STIKO empfiehlt die Impfung erst für Jugendliche im Alter von 15 Jahren",
      "C": "Die STIKO rät bei Säuglingen von der Impfung ab, weil die Krankheit selten und mild verläuft",
      "D": "Die STIKO empfiehlt die Impfung bei Reisen in tropische Länder"
    },
    "answer": "A",
    "explanation": "Seit 2024 empfiehlt die STIKO die Meningokokken-B-Impfung für Säuglinge ab zwei Monaten, weil die Krankheit in dieser Altersgruppe schwer verläuft. Auch hier gilt: Impfaufklärung und Einwilligung der Eltern sind erforderlich.",
    "id": 729
  },
  {
    "domain": "paediatrie_entwicklung_neonatologie",
    "question": "Ein Säugling mit Verdacht auf Hüftdysplasie wird in der Sonographie als Typ Graf IIc eingestuft. Was bedeutet das für das Vorgehen?",
    "options": {
      "A": "Die Hüfte ist normal entwickelt, weitere Kontrollen sind nicht notwendig",
      "B": "Die Hüfte ist luxiert und muss operativ eingerenkt werden",
      "C": "Normalbefund beim Neugeborenen, der sich ohne Maßnahme verbessert",
      "D": "Behandlungsbedürftige Hüftreifungsstörung, meist mit Spreizbehandlung"
    },
    "answer": "D",
    "explanation": "Graf Typ I ist normal, Typ IIa physiologisch unreif, Typ IIc gefährdet bis kritisch und damit behandlungsbedürftig, meist mit einer Spreizhose oder Schiene. Operationen sind Spätfällen vorbehalten.",
    "id": 730
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein 14 Monate altes Kind krampft bei 39,8 °C generalisiert für etwa zwei Minuten und ist danach wieder wach. Welche Aussage zum Elternberatungsgespräch ist richtig?",
    "options": {
      "A": "Es handelt sich um eine beginnende Epilepsie, die eine Dauertherapie erfordert",
      "B": "Das Rezidivrisiko liegt bei etwa neun von zehn Kindern",
      "C": "Antipyretika verhindern Rezidive zuverlässig, wenn sie früh gegeben werden",
      "D": "Es handelt sich um einen einfachen Fieberkrampf"
    },
    "answer": "D",
    "explanation": "Ein einfacher Fieberkrampf ist generalisiert, dauert unter 15 Minuten und tritt einmal in 24 Stunden auf. Etwa ein Drittel der Kinder hat ein Rezidiv. Fiebersenkende Mittel beugen Krämpfen nicht verlässlich vor, eine Dauertherapie ist nicht nötig.",
    "id": 731
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein vierjähriges Kind krampft seit sechs Minuten bei Fieber. Es ist kein venöser Zugang vorhanden. Was ist die geeignete Erstmaßnahme?",
    "options": {
      "A": "Midazolam bukkal, bei einem Kind von einem bis unter fünf Jahren 5 mg",
      "B": "Phenytoin oral in Tropfenform nach Körpergewicht",
      "C": "Paracetamol rektal als Zäpfchen zur Fiebersenkung und Abwarten des Anfallsendes",
      "D": "Lorazepam intramuskulär mit 10 mg als Einmalgabe"
    },
    "answer": "A",
    "explanation": "Ein Krampf über fünf Minuten wird medikamentös unterbrochen. Bukkales Midazolam ist ohne Zugang gut anwendbar, die Dosis richtet sich nach dem Alter. Fiebersenkung beendet einen laufenden Anfall nicht.",
    "id": 732
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein sechs Wochen altes Mädchen hat 38,4 °C rektal bei gutem Allgemeinzustand. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Stationäre Aufnahme mit Blutbild, CRP und Blutkultur",
      "B": "Paracetamol und Kontrolle beim Kinderarzt in drei Tagen",
      "C": "Orale Antibiotika und ambulante Beobachtung",
      "D": "Abwarten, weil Fieber bei jungen Säuglingen harmlos ist"
    },
    "answer": "A",
    "explanation": "Unter drei Monaten ist Fieber ab 38,0 °C ein Warnzeichen, weil Klinik und Infektion schlecht korrelieren. Eine bakterielle Infektion muss gesucht und rasch behandelt werden, auch bei gutem Allgemeinzustand.",
    "id": 733
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein acht Wochen alter Säugling hat Fieber, ist trinkschwach und hat eine gespannte Fontanelle. Welcher Erreger ist in diesem Alter am häufigsten für eine Meningitis verantwortlich?",
    "options": {
      "A": "B-Streptokokken, daneben Escherichia coli und Listerien",
      "B": "Haemophilus influenzae Typ b bei geimpften Kindern",
      "C": "Meningokokken der Gruppe C im Säuglingsalter",
      "D": "Pilze der Gattung Candida bei gesunden Säuglingen"
    },
    "answer": "A",
    "explanation": "Beim jungen Säugling stehen Erreger des mütterlichen Genitaltrakts im Vordergrund: B-Streptokokken, E. coli und Listeria monocytogenes. Meningokokken und Pneumokokken überwiegen später.",
    "id": 734
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Vierjähriger hat Fieber, Nackensteifigkeit und Petechien an Rumpf und Beinen, der Kreislauf ist instabil. Wie ist vorzugehen?",
    "options": {
      "A": "Erst ein CT des Schädels, dann die Lumbalpunktion, danach das Antibiotikum",
      "B": "Orales Amoxicillin und Beobachtung zu Hause über 24 Stunden",
      "C": "Antibiotikum erst nach dem Ergebnis der Liquorkultur",
      "D": "Blutkulturen abnehmen und ohne Verzögerung Ceftriaxon intravenös geben"
    },
    "answer": "D",
    "explanation": "Eine Meningokokkensepsis ist ein Notfall, jede Verzögerung erhöht die Sterblichkeit. Die Antibiose wird nach Blutkultur sofort gegeben. Lumbalpunktion und Bildgebung dürfen die Therapie nicht aufhalten.",
    "id": 735
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Für enge Kontaktpersonen eines Kindes mit Meningokokken-Meningitis wird eine Chemoprophylaxe empfohlen. Welche Substanz wird bei Kindern üblicherweise gegeben?",
    "options": {
      "A": "Rifampicin über zwei Tage",
      "B": "Amoxicillin über sieben Tage",
      "C": "Cefuroxim über fünf Tage",
      "D": "Azithromycin über zehn Tage"
    },
    "answer": "A",
    "explanation": "Rifampicin wird über zwei Tage in zwei Gaben täglich verabreicht, Alternativen für Erwachsene sind Ciprofloxacin oder Ceftriaxon. Die Prophylaxe soll möglichst innerhalb von 24 Stunden beginnen.",
    "id": 736
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein vierjähriges Kind hat hohes Fieber, starken Speichelfluss, eine kloßige Sprache und sitzt nach vorn gebeugt. Wie verhalten Sie sich?",
    "options": {
      "A": "Den Rachen mit einem Spatel inspizieren, um die Diagnose zu sichern",
      "B": "Das Kind zum Röntgen flach lagern und die Atemwege später sichern",
      "C": "Das Kind ruhig lassen und den Atemweg sichern",
      "D": "Ein Hustensaft verordnen und eine Kontrolle am nächsten Tag vereinbaren"
    },
    "answer": "C",
    "explanation": "Das Bild entspricht einer Epiglottitis mit drohender Atemwegsverlegung. Stress, Rachenspatel oder Flachlagerung können einen Verschluss auslösen. Der Atemweg wird unter kontrollierten Bedingungen gesichert.",
    "id": 737
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welcher Erreger war früher der häufigste Auslöser der Epiglottitis, ist aber seit der Impfung selten geworden?",
    "options": {
      "A": "Parainfluenzavirus Typ 1",
      "B": "Haemophilus influenzae Typ b",
      "C": "Respiratorisches Synzytialvirus",
      "D": "Streptococcus pyogenes der Gruppe A"
    },
    "answer": "B",
    "explanation": "Haemophilus influenzae Typ b verursachte früher die meisten Epiglottitiden. Die Hib-Impfung hat die Krankheit deutlich zurückgedrängt. Parainfluenzaviren sind der klassische Erreger des Krupp.",
    "id": 738
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein zweijähriges Kind hat nachts einen bellenden Husten, Heiserkeit und einen inspiratorischen Stridor in Ruhe. Welche Behandlung ist angezeigt?",
    "options": {
      "A": "Salbutamol inhalativ als Dauerinhalation",
      "B": "Ein Antibiotikum wie Amoxicillin für sieben Tage",
      "C": "Ein Hustenstiller mit Codein am Abend",
      "D": "Adrenalin inhalativ und ein Glukokortikoid"
    },
    "answer": "D",
    "explanation": "Der virale Krupp wird mit Glukokortikoiden behandelt, bei Stridor in Ruhe zusätzlich mit inhalativem Adrenalin. Antibiotika wirken nicht, und Codein ist bei Kindern ungeeignet.",
    "id": 739
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind mit Krupp wiegt 14 kg. Es soll Dexamethason mit 0,15 mg pro kg erhalten. Welche Dosis ist richtig?",
    "options": {
      "A": "21 mg",
      "B": "0,21 mg",
      "C": "1,4 mg",
      "D": "2,1 mg"
    },
    "answer": "D",
    "explanation": "Die Rechnung lautet 14 kg mal 0,15 mg pro kg und ergibt 2,1 mg. Ein Kommafehler führt zu einer Zehnerpotenz Abweichung nach oben oder unten, daher ist die Einheit zu prüfen.",
    "id": 740
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein vier Monate alter Säugling hat seit zwei Tagen Schnupfen, Tachypnoe, Einziehungen und trinkt schlecht. Auskultatorisch finden sich feinblasige Rasselgeräusche und Giemen. Was ist die Basis der Therapie?",
    "options": {
      "A": "Salbutamol als Dauerinhalation und systemisches Prednisolon über fünf Tage zur Abschwellung",
      "B": "Amoxicillin über zehn Tage bei Bronchiolitis",
      "C": "Hustensaft mit Kodein und Sekretolytika",
      "D": "Sauerstoff bei Hypoxämie, Nasensekret absaugen und kleine häufige Mahlzeiten oder bei Bedarf Sondenernährung"
    },
    "answer": "D",
    "explanation": "Die RSV-Bronchiolitis wird supportiv behandelt: Sauerstoff, Sekretmanagement und Flüssigkeit. Bronchodilatatoren, Glukokortikoide und Antibiotika bringen in der Regel keinen Nutzen.",
    "id": 741
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Maßnahme wird derzeit von der STIKO zum Schutz von Neugeborenen und Säuglingen vor RSV-Erkrankungen empfohlen?",
    "options": {
      "A": "Mehrere Dosen eines RSV-Lebendimpfstoffs ab dem zweiten Lebensmonat im Rahmen der Grundimmunisierung",
      "B": "Eine tägliche orale antivirale Prophylaxe während der Wintermonate",
      "C": "Einmalige Gabe eines monoklonalen Antikörpers wie Nirsevimab vor oder in der ersten RSV-Saison",
      "D": "Eine Immunglobulingabe aus Spenderblut im dritten Monat"
    },
    "answer": "C",
    "explanation": "Nirsevimab bietet passiven Schutz für die erste RSV-Saison und wird für Neugeborene und Säuglinge empfohlen. Eine aktive Impfung des Säuglings gibt es nicht.",
    "id": 742
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein dreijähriges Kind hat seit sechs Tagen Fieber, beidseitige Bindehautinjektion, Erdbeerzunge, ein Exanthem und geschwollene Halslymphknoten. Welche Therapie ist richtig?",
    "options": {
      "A": "Penicillin V über zehn Tage",
      "B": "Prednisolon als Monotherapie über drei Tage mit anschließender Beobachtung",
      "C": "Intravenöses Immunglobulin 2 g pro kg als Einmalgabe plus Acetylsalicylsäure",
      "D": "Cyclophosphamid als Pulstherapie"
    },
    "answer": "C",
    "explanation": "Das Kawasaki-Syndrom wird mit Immunglobulinen und Acetylsalicylsäure behandelt, um Koronaraneurysmen zu verhindern. Ein frühzeitiger Beginn innerhalb von zehn Tagen ist wichtig.",
    "id": 743
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Voraussetzung gilt für die Diagnose eines klassischen Kawasaki-Syndroms?",
    "options": {
      "A": "Fieber von mindestens fünf Tagen und mindestens vier von fünf Hauptmerkmalen",
      "B": "Fieber von mindestens zwei Tagen und mindestens zwei von fünf Hauptmerkmalen",
      "C": "Fieber von mindestens zehn Tagen und Nachweis von Streptokokken im Rachenabstrich",
      "D": "Fieber von mindestens drei Tagen und ein positiver Anti-CCP-Test"
    },
    "answer": "A",
    "explanation": "Die klassische Form verlangt Fieber über fünf Tage plus vier von fünf Merkmalen: Bindehautinjektion, Veränderungen von Lippen und Mundhöhle, Exanthem, Extremitätenveränderungen und zervikale Lymphadenopathie.",
    "id": 744
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Untersuchung ist beim Kawasaki-Syndrom bei Diagnose und im Verlauf unverzichtbar?",
    "options": {
      "A": "Röntgen des Thorax zur Beurteilung der Lunge",
      "B": "Echokardiographie zur Beurteilung der Koronararterien",
      "C": "Sonographie der Nieren zur Suche nach Steinen",
      "D": "EEG zur Erkennung subklinischer Anfälle"
    },
    "answer": "B",
    "explanation": "Die gefürchtete Komplikation sind Koronararterienaneurysmen. Die Echokardiographie wird bei Diagnose und in festen Abständen wiederholt.",
    "id": 745
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein sieben Monate alter Säugling schreit anfallsartig, erbricht und setzt himbeergeleeartigen Stuhl ab. Im Ultraschall zeigt sich ein Kokardenzeichen. Wie wird zunächst behandelt?",
    "options": {
      "A": "Orale Rehydratation und Beobachtung über 48 Stunden bei stabilem Allgemeinzustand",
      "B": "Orales Antibiotikum gegen Darmbakterien",
      "C": "Hydrostatische oder pneumatische Reposition unter Kontrolle, bei Misserfolg operative Reposition",
      "D": "Bettruhe und Nahrungsaufbau mit Tee und Zwieback"
    },
    "answer": "C",
    "explanation": "Die Invagination ist ein Notfall. Die meisten Fälle lassen sich durch Einlauf mit Luft oder Flüssigkeit lösen. Misslingt dies oder liegt eine Perforation vor, ist die Operation nötig.",
    "id": 746
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein fünf Wochen alter Säugling erbricht schwallartig nach jeder Mahlzeit und ist hungrig. Welche Stoffwechsellage ist typisch?",
    "options": {
      "A": "Hypochlorämische, hypokaliämische metabolische Alkalose",
      "B": "Hyperchlorämische metabolische Azidose mit Hyperkaliämie",
      "C": "Respiratorische Azidose mit Hypernatriämie",
      "D": "Gemischte Azidose mit Hypoglykämie"
    },
    "answer": "A",
    "explanation": "Durch den Verlust von Magensäure und Kalium entsteht eine Alkalose mit niedrigem Chlorid und Kalium. Bei der hypertrophen Pylorusstenose wird zuerst ausgeglichen und dann die Pyloromyotomie durchgeführt.",
    "id": 747
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Bei einem Säugling mit Verdacht auf hypertrophe Pylorusstenose zeigt die Sonographie einen verdickten Pylorusmuskel. Wie ist die Behandlung?",
    "options": {
      "A": "Sofortige Operation ohne Ausgleich der Elektrolyte",
      "B": "Therapie mit Protonenpumpenhemmern",
      "C": "Umstellung auf Hydrolysatnahrung für drei Monate",
      "D": "Korrektur von Flüssigkeit und Elektrolyten"
    },
    "answer": "D",
    "explanation": "Eine Alkalose und Dehydratation erhöhen das Narkoserisiko. Daher wird zuerst stabilisiert. Danach folgt die Pyloromyotomie, die den Muskel längs spaltet und fast immer heilt.",
    "id": 748
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind mit 10 kg und einer leichten Dehydratation durch Gastroenteritis soll oral rehydriert werden. Welche Menge orale Rehydratationslösung ist für die ersten Stunden richtig?",
    "options": {
      "A": "Etwa 50 ml pro kg, also 500 ml über drei bis vier Stunden",
      "B": "Etwa 25 ml pro kg, also 250 ml über zwölf Stunden",
      "C": "Etwa 100 ml pro kg, also 1000 ml in 30 Minuten",
      "D": "Etwa 5 ml pro kg, also 50 ml über 24 Stunden"
    },
    "answer": "A",
    "explanation": "Bei leichter Dehydratation werden etwa 50 ml pro kg in drei bis vier Stunden gegeben, kleine Mengen in kurzen Abständen. Bei mäßiger Dehydratation sind es etwa 100 ml pro kg.",
    "id": 749
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kleinkind mit 15 kg ist im hypovolämischen Schock bei Gastroenteritis. Welches Volumen wird als erster Bolus gegeben?",
    "options": {
      "A": "10 ml pro kg Glukose 5 Prozent, also 150 ml langsam",
      "B": "20 ml pro kg isotone kristalloide Lösung",
      "C": "20 ml pro kg Glukose 5 Prozent, also 300 ml",
      "D": "50 ml pro kg isotone Lösung, also 750 ml"
    },
    "answer": "B",
    "explanation": "Im Schock wird ein isotoner Bolus von etwa 20 ml pro kg gegeben und der Effekt neu beurteilt. Glukose 5 Prozent ist hypoton und gefährdet das Gehirn durch freies Wasser.",
    "id": 750
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Lösung ist als Erhaltungsinfusion für akut kranke Kinder angezeigt?",
    "options": {
      "A": "Eine hypotone Lösung mit niedrigem Natriumgehalt",
      "B": "Reines Glukose-5-Prozent-Wasser ohne Elektrolyte",
      "C": "Eine isotone Vollelektrolytlösung mit Glukose",
      "D": "Eine hypertone Kochsalzlösung 3 Prozent als Dauerinfusion"
    },
    "answer": "C",
    "explanation": "Kranke Kinder haben oft erhöhtes ADH. Hypotone Lösungen führen dann zu Hyponatriämie mit Hirnödem. Isotone Lösungen sind sicherer.",
    "id": 751
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind wiegt 18 kg. Die Einzeldosis Paracetamol beträgt 15 mg pro kg. Welche Dosis ist richtig?",
    "options": {
      "A": "27 mg",
      "B": "270 mg",
      "C": "2700 mg",
      "D": "180 mg"
    },
    "answer": "B",
    "explanation": "Die Rechnung lautet 18 kg mal 15 mg pro kg gleich 270 mg. Die Tageshöchstdosis liegt bei 60 mg pro kg, hier 1080 mg. Verwechslungen des Kommas sind eine typische Fehlerquelle.",
    "id": 752
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind wiegt 12 kg und soll Ibuprofen mit 10 mg pro kg als Einzeldosis erhalten. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Einzeldosis beträgt 12 mg, die Tageshöchstdosis 120 mg",
      "B": "Die Einzeldosis beträgt 120 mg",
      "C": "Die Einzeldosis beträgt 1200 mg, die Tageshöchstdosis 3600 mg",
      "D": "Die Einzeldosis beträgt 60 mg, die Tageshöchstdosis 600 mg"
    },
    "answer": "B",
    "explanation": "Ibuprofen wird mit 10 mg pro kg als Einzeldosis und insgesamt bis 30 mg pro kg am Tag dosiert. Bei 12 kg sind das 120 mg pro Gabe und 360 mg pro Tag.",
    "id": 753
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind von fünf Jahren ist nicht gewogen. Welches Gewicht ergibt die APLS-Formel für Kinder von einem bis zehn Jahren?",
    "options": {
      "A": "18 kg nach der Formel (Alter plus 4) mal 2",
      "B": "10 kg nach der Formel Alter mal 2",
      "C": "14 kg nach der Formel (Alter plus 2) mal 2",
      "D": "25 kg nach der Formel Alter mal 5"
    },
    "answer": "A",
    "explanation": "Die APLS-Formel (Alter plus 4) mal 2 ergibt für ein fünfjähriges Kind 18 kg. In der Notfallsituation dient sie zur Schätzung von Medikamenten- und Flüssigkeitsmengen.",
    "id": 754
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein 20 kg schweres Kind hat Kammerflimmern. Welche Energie wird für die erste Defibrillation gewählt?",
    "options": {
      "A": "1 J pro kg, also 20 J",
      "B": "10 J pro kg, also 200 J",
      "C": "2 J pro kg, also 40 J",
      "D": "4 J pro kg, also 80 J"
    },
    "answer": "D",
    "explanation": "Beim Kind werden für den ersten Schock 4 J pro kg empfohlen, bis zur Erwachsenenenergie. Die Dosis wird auf das Körpergewicht bezogen, nicht auf das Alter.",
    "id": 755
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein 20 kg schweres Kind wird reanimiert. Welche Adrenalindosis wird intravenös gegeben?",
    "options": {
      "A": "10 mg pro kg, also 200 mg im Abstand von drei bis fünf Minuten",
      "B": "10 µg pro kg, also 200 µg im Abstand von drei bis fünf Minuten",
      "C": "100 µg pro kg, also 2 mg im Abstand von drei bis fünf Minuten",
      "D": "1 µg pro kg, also 20 µg im Abstand von zehn Minuten"
    },
    "answer": "B",
    "explanation": "Bei Reanimation von Kindern gilt 10 µg Adrenalin pro kg. Bei 20 kg sind das 200 µg, entsprechend 2 ml einer Verdünnung 1:10.000. Eine Verwechslung von µg und mg wäre lebensgefährlich.",
    "id": 756
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Bei einem leblosen Kind ohne Atmung beginnt der Ersthelfer mit der Reanimation. Welches Vorgehen entspricht den ERC-Leitlinien für Kinder?",
    "options": {
      "A": "30 Thoraxkompressionen ohne Beatmung, dann im Verhältnis 30 zu 2 weiter",
      "B": "Zuerst zwei Beatmungen, dann 100 Thoraxkompressionen am Stück",
      "C": "Beatmung ohne Kompressionen, solange ein Puls tastbar erscheint",
      "D": "Zuerst fünf Beatmungen, danach Herzdruckmassage und Beatmung im Verhältnis 15 zu 2"
    },
    "answer": "D",
    "explanation": "Bei Kindern ist die Hypoxie häufig die Ursache. Deshalb beginnen die Helfer mit fünf Beatmungen und führen danach 15 Kompressionen zu 2 Beatmungen aus.",
    "id": 757
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein 18 Monate altes Kind verschluckt sich an einer Nuss und kann nicht mehr husten, weinen oder atmen, ist aber noch bei Bewusstsein. Was ist zu tun?",
    "options": {
      "A": "Das Kind kopfüber schütteln und mit dem Finger im Mund nach dem Fremdkörper suchen",
      "B": "Fünf Schläge zwischen die Schulterblätter, danach fünf Oberbauchkompressionen",
      "C": "Fünf Thoraxkompressionen mit zwei Fingern, danach fünf Beatmungen",
      "D": "Abwarten, bis das Kind bewusstlos wird, und dann erst handeln"
    },
    "answer": "B",
    "explanation": "Bei ineffektivem Husten wird erst mit Rückenschlägen versucht, den Fremdkörper zu lösen, bei Kindern über einem Jahr danach mit Oberbauchkompressionen. Blindes Auswischen kann den Fremdkörper tiefer schieben.",
    "id": 758
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Säugling von vier Monaten hat einen Fremdkörper aspiriert und kann nicht mehr atmen. Welche Maßnahme ist beim Säugling anders als beim älteren Kind?",
    "options": {
      "A": "Es wird das Heimlich-Manöver mit beiden Händen am Oberbauch angewendet",
      "B": "Statt der Oberbauchkompressionen werden Thoraxkompressionen durchgeführt",
      "C": "Es wird der Fremdkörper mit der Hand blind aus dem Rachen geholt",
      "D": "Es werden Rückenschläge vermieden und lediglich Beatmungen gegeben"
    },
    "answer": "B",
    "explanation": "Beim Säugling können Oberbauchkompressionen die Leber verletzen. Es werden fünf Rückenschläge in Kopftieflage und danach fünf Thoraxkompressionen gegeben.",
    "id": 759
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein zweijähriges Kind wurde nach dem Verschlucken einer Knopfbatterie gesehen. Es ist beschwerdefrei, die Batterie steckt im Röntgenbild in der Speiseröhre. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Abwarten und den Stuhlgang kontrollieren, bis die Batterie abgeht",
      "B": "Notfallmäßige endoskopische Entfernung",
      "C": "Erbrechen mit Salzwasser auslösen",
      "D": "Eine Magnetentfernung unter Röntgenkontrolle nach drei Tagen planen"
    },
    "answer": "B",
    "explanation": "Eine Knopfzelle in der Speiseröhre erzeugt durch Strom und Laugenbildung schnell tiefe Verätzungen. Sie muss rasch entfernt werden, auch ohne Symptome.",
    "id": 760
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kleinkind hat Geschirrspülmittel getrunken und hustet leicht, es bildet sich Schaum. Was ist sinnvoll?",
    "options": {
      "A": "Erbrechen mit dem Finger auslösen, um das Mittel zu entfernen",
      "B": "Entschäumer wie Simeticon geben",
      "C": "Aktivkohle in hoher Dosis über eine Magensonde geben",
      "D": "Das Kind flach lagern und kräftig beatmen"
    },
    "answer": "B",
    "explanation": "Tenside bilden Schaum, der aspiriert werden kann. Simeticon wirkt entschäumend, Erbrechen erhöht das Aspirationsrisiko. Das Giftinformationszentrum gibt weitere Hinweise.",
    "id": 761
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein sechsjähriges Kind kommt mit Atemnot, Giemen und Sprechen in Einzelworten in die Notaufnahme. Welche Therapie steht am Anfang?",
    "options": {
      "A": "Hochdosiertes Codein als Hustenstiller",
      "B": "Intravenöse Flüssigkeit in großer Menge zur Verflüssigung des Sekrets",
      "C": "Ein Beruhigungsmittel, um die Atemfrequenz zu senken",
      "D": "Salbutamol inhalativ mit mehreren Hüben"
    },
    "answer": "D",
    "explanation": "Beim schweren Asthmaanfall sind kurz wirksame Beta-2-Mimetika, Sauerstoff und Glukokortikoide die Basis. Sedativa sind gefährlich, weil sie die Atmung dämpfen.",
    "id": 762
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein dreijähriges Kind hat 39 °C Fieber, Hüftschmerzen, lehnt das Gehen ab und hat ein CRP von 80 mg/l. Welche Diagnose ist auszuschließen und wie?",
    "options": {
      "A": "Coxitis fugax, durch Beobachtung und Ibuprofen ohne weitere Diagnostik",
      "B": "Morbus Perthes, durch Wartezeit von sechs Wochen",
      "C": "Wachstumsschmerz, durch Beruhigung der Eltern",
      "D": "Septische Koxitis, durch Sonographie und Punktion"
    },
    "answer": "D",
    "explanation": "Fieber, erhöhtes CRP und Schonhaltung der Hüfte machen eine septische Koxitis wahrscheinlich, ein Notfall wegen der Gefahr der Knorpelzerstörung. Die Coxitis fugax verläuft meist ohne Fieber und mit niedrigem CRP.",
    "id": 763
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind hat Varizellen mit 39 °C Fieber. Welches Fiebermittel ist zu vermeiden?",
    "options": {
      "A": "Paracetamol, wegen des Risikos einer Leberverfettung bei Einmalgabe",
      "B": "Ibuprofen in der Altersdosis, weil es die Wirkung von Paracetamol aufhebt",
      "C": "Metamizol, weil es bei Kindern grundsätzlich kontraindiziert ist",
      "D": "Acetylsalicylsäure, wegen des Risikos eines Reye-Syndroms"
    },
    "answer": "D",
    "explanation": "Acetylsalicylsäure kann bei Virusinfekten wie Varizellen oder Influenza ein Reye-Syndrom mit Leberversagen und Enzephalopathie auslösen. Paracetamol ist das Mittel der ersten Wahl.",
    "id": 764
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind hat Fieber, Halsschmerzen, ein feinfleckiges Exanthem und eine Himbeerzunge. Wie wird behandelt?",
    "options": {
      "A": "Aciclovir über fünf Tage zur Behandlung der Virusinfektion",
      "B": "Penicillin V über zehn Tage, um das rheumatische Fieber zu verhindern",
      "C": "Ein Antibiotikum bei Fieber über 40 °C und sonst Beobachtung",
      "D": "Penicillin V über zwei Tage als Kurzzeitgabe"
    },
    "answer": "B",
    "explanation": "Scharlach wird durch A-Streptokokken verursacht. Eine volle Antibiotikatherapie verringert Komplikationen wie rheumatisches Fieber und Glomerulonephritis.",
    "id": 765
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welches ist ein Hauptkriterium des rheumatischen Fiebers nach den modifizierten Jones-Kriterien?",
    "options": {
      "A": "Chorea minor",
      "B": "Erhöhte Blutsenkung",
      "C": "Verlängerte PQ-Zeit im EKG",
      "D": "Fieber über 38 °C"
    },
    "answer": "A",
    "explanation": "Hauptkriterien sind Karditis, Polyarthritis, Chorea minor, Erythema marginatum und subkutane Knötchen. Fieber, erhöhte Entzündungswerte und eine verlängerte PQ-Zeit sind Nebenkriterien.",
    "id": 766
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Säugling mit Hustenanfällen hat Apnoen und ein Lymphozytose-Blutbild. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Ambulante Behandlung mit Amoxicillin und Hustensaft",
      "B": "Dauerinhalation mit Salbutamol zu Hause",
      "C": "Stationäre Überwachung und ein Makrolid wie Azithromycin bei Verdacht auf Keuchhusten",
      "D": "Beobachtung ohne Therapie, da Keuchhusten selbstlimitierend ist und Antibiotika nichts nützen"
    },
    "answer": "C",
    "explanation": "Bei Säuglingen kann Pertussis mit Apnoen und Zyanose lebensbedrohlich verlaufen. Überwachung und ein Makrolid sind angezeigt, die Meldung nach Infektionsschutzgesetz folgt.",
    "id": 767
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind mit Angina erhält Amoxicillin und entwickelt ein ausgedehntes Exanthem. Woran ist zu denken?",
    "options": {
      "A": "Eine echte IgE-vermittelte Penicillinallergie mit Anaphylaxierisiko",
      "B": "Eine Masernerkrankung mit Koplik-Flecken",
      "C": "Infektiöse Mononukleose durch das Epstein-Barr-Virus",
      "D": "Ein Kawasaki-Syndrom mit Fieber über fünf Tage"
    },
    "answer": "C",
    "explanation": "Bei Pfeiffer-Drüsenfieber löst Amoxicillin oft ein Exanthem aus, das keine echte Allergie darstellt. Hinweise sind Lymphknoten, Splenomegalie und atypische Lymphozyten.",
    "id": 768
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welches Zeichen weist bei einem Kind mit Fieber und Hautausschlag auf Masern hin?",
    "options": {
      "A": "Bläschen in verschiedenen Stadien an Rumpf und Kopf",
      "B": "Himbeerzunge mit feinfleckigem Exanthem",
      "C": "Koplik-Flecken an der Wangenschleimhaut vor dem Exanthem",
      "D": "Schmetterlingsförmiges Erythem im Gesicht"
    },
    "answer": "C",
    "explanation": "Koplik-Flecken sind weißliche Flecken an der Wangenschleimhaut und gehen dem Exanthem voraus, das hinter den Ohren beginnt. Bläschen in Stadien sprechen für Windpocken.",
    "id": 769
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein acht Monate altes Kind hat wiederholt Harnwegsinfekte. Wie wird eine verwertbare Urinkultur gewonnen?",
    "options": {
      "A": "Durch Katheterurin oder Blasenpunktion",
      "B": "Durch Urin aus dem Klebebeutel, der die Kultur belegt",
      "C": "Durch den Mittelstrahlurin mit Aufforderung zum Wasserlassen",
      "D": "Durch eine Urinschnellprobe als alleinige Entscheidungsgrundlage"
    },
    "answer": "A",
    "explanation": "Beutelurin ist stark kontaminiert und für Kulturen ungeeignet. Bei Säuglingen und Kleinkindern werden Katheterurin oder Blasenpunktion gewonnen.",
    "id": 770
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kleinkind hat akute Gastroenteritis mit wässrigem Durchfall. Welche Aussage zur Behandlung ist richtig?",
    "options": {
      "A": "Loperamid beschleunigt die Genesung und wird bei Kleinkindern empfohlen",
      "B": "Orale Rehydratation und frühe Nahrungsgabe",
      "C": "Ein Antibiotikum ist bei Gastroenteritis angezeigt",
      "D": "Nahrungspause über 24 Stunden ist zur Heilung notwendig"
    },
    "answer": "B",
    "explanation": "Die Therapie besteht in oraler Rehydratation und früher Realimentation. Antibiotika sind nur bei bestimmten bakteriellen Erregern nötig. Loperamid ist bei Kindern unter zwei Jahren kontraindiziert.",
    "id": 771
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kleinkind mit Hypoglykämie von 1,8 mmol/l krampft, es wiegt 15 kg. Welche Therapie ist richtig?",
    "options": {
      "A": "Glukose 40 Prozent mit 2 ml pro kg, also 30 ml intravenös",
      "B": "Glukose 10 Prozent mit 0,2 ml pro kg, also 3 ml",
      "C": "Glukose 10 Prozent mit 2 ml pro kg, also 30 ml intravenös",
      "D": "Insulin subkutan, um die Zellaufnahme zu fördern"
    },
    "answer": "C",
    "explanation": "Kinder erhalten 10-prozentige Glukose, 2 ml pro kg entspricht 0,2 g pro kg. Zu hoch konzentrierte Lösungen reizen die Venen und führen zu Osmolaritätsschäden.",
    "id": 772
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Maßnahme senkt das Risiko des plötzlichen Säuglingstods?",
    "options": {
      "A": "Bauchlage, damit der Säugling nicht an Erbrochenem erstickt, und weiche Unterlage",
      "B": "Dicke Decke und Kissen im Kopfbereich zur Wärmung",
      "C": "Schlafen im Elternbett auf einem weichen Kissen",
      "D": "Rückenlage im eigenen Bett, Schlafsack statt Decke und rauchfreie Umgebung"
    },
    "answer": "D",
    "explanation": "Rückenlage, feste Matratze, Schlafsack, keine Kissen und rauchfreie Umgebung senken das Risiko deutlich. Bauchlage und weiche Unterlagen erhöhen es.",
    "id": 773
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Bei einem acht Monate alten Säugling findet sich eine Femurfraktur ohne passende Erklärung, dazu Hämatome unterschiedlichen Alters. Wie ist vorzugehen?",
    "options": {
      "A": "Die Eltern ohne weitere Maßnahmen entlassen, weil die Schweigepflicht eine Meldung verbietet",
      "B": "Stationäre Aufnahme und genaue Dokumentation",
      "C": "Das Kind nach Hause schicken und telefonisch nachfragen",
      "D": "Die Polizei zuerst informieren, ohne das Kind zu untersuchen"
    },
    "answer": "B",
    "explanation": "Bei Verdacht auf Kindesmisshandlung sichert die Aufnahme den Schutz des Kindes. Das Gesetz zur Kooperation und Information im Kinderschutz erlaubt unter Voraussetzungen die Mitteilung an das Jugendamt.",
    "id": 774
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Trias kennzeichnet ein Schütteltrauma beim Säugling?",
    "options": {
      "A": "Subdurales Hämatom, Netzhautblutungen und Enzephalopathie",
      "B": "Hepatomegalie, Ikterus und Gerinnungsstörung",
      "C": "Fieber, Exanthem und Lymphknotenschwellung",
      "D": "Erbrechen, Durchfall und Dehydratation"
    },
    "answer": "A",
    "explanation": "Beim Schütteltrauma reißen Brückenvenen ein, und es entstehen Netzhautblutungen und eine Hirnschädigung. Die Untersuchung umfasst Augenhintergrund, Bildgebung und Skelettstatus.",
    "id": 775
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Welche Fraktur ist beim Säugling besonders verdächtig für eine Misshandlung?",
    "options": {
      "A": "Metaphysäre Eckfraktur oder dorsale Rippenserienfrakturen",
      "B": "Einfache Unterarmfraktur nach Sturz vom Wickeltisch mit Zeugen",
      "C": "Klavikulafraktur nach schwerer Geburt",
      "D": "Fingerfraktur nach Einklemmen in der Tür"
    },
    "answer": "A",
    "explanation": "Metaphysäre Eckfrakturen und dorsale Rippenserienfrakturen entstehen durch Reißen oder Quetschen, kaum durch Stürze. Eine Klavikulafraktur kann geburtsbedingt sein.",
    "id": 776
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein zweijähriges Kind hat hohes Fieber, ist schlapp und hat blasse, marmorierte Haut mit verlängerter Rekapillarisierungszeit. Was bedeutet dieser Befund?",
    "options": {
      "A": "Normalbefund bei Fieber und kein Handlungsbedarf",
      "B": "Hinweis auf eine allergische Hautreaktion ohne Kreislaufbezug",
      "C": "Hinweis auf eine Kreislaufzentralisation im Schock",
      "D": "Zeichen einer Unterkühlung ohne Infektion"
    },
    "answer": "C",
    "explanation": "Marmorierte Haut und lange Rekapillarisierungszeit sind Zeichen der Zentralisation. Beim Kind bleibt der Blutdruck lange normal, ein Abfall ist ein Spätzeichen.",
    "id": 777
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind hat einen akuten Stridor nach Wespenstich mit Schwellung der Lippen und Urtikaria. Welches Notfallmedikament wird zuerst gegeben?",
    "options": {
      "A": "Dexamethason oral als alleinige Maßnahme",
      "B": "Salbutamol subkutan",
      "C": "Adrenalin intramuskulär, 0,01 mg pro kg",
      "D": "Cetirizin intravenös als Erstmaßnahme"
    },
    "answer": "C",
    "explanation": "Bei Anaphylaxie ist Adrenalin intramuskulär in den lateralen Oberschenkel das Mittel der ersten Wahl. Antihistaminika und Glukokortikoide wirken verzögert.",
    "id": 778
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein Kind mit Gastroenteritis hat Blut im Stuhl und Fieber. Ein hämolytisch-urämisches Syndrom wird erwogen. Welche Maßnahme ist zu vermeiden?",
    "options": {
      "A": "Orale Rehydratation und Kontrolle der Nierenwerte",
      "B": "Stationäre Überwachung mit Urinausscheidung",
      "C": "Antibiotika und Loperamid, weil sie die Toxinfreisetzung und das Risiko erhöhen können",
      "D": "Blutbild mit Thrombozyten und Kreatinin"
    },
    "answer": "C",
    "explanation": "Bei EHEC-Verdacht wird auf Antibiotika und Motilitätshemmer verzichtet. Die Basis sind Flüssigkeit, Kontrolle von Blutbild, Kreatinin und Urinmenge.",
    "id": 779
  },
  {
    "domain": "paediatrie_notfaelle_infekte",
    "question": "Ein dreijähriges Kind hat Fieber und Nackensteife. Warum muss vor der Lumbalpunktion bei Bewusstseinsstörung oder Herdzeichen an eine Bildgebung gedacht werden?",
    "options": {
      "A": "Wegen der Gefahr einer Einklemmung bei erhöhtem Hirndruck",
      "B": "Weil die Lumbalpunktion bei Kindern unter vier Jahren verboten ist",
      "C": "Weil die Bildgebung die Lumbalpunktion ersetzt und Erreger nachweist",
      "D": "Weil Liquor nach Bildgebung steriler wird"
    },
    "answer": "A",
    "explanation": "Bei Hinweisen auf Hirndruck kann die Punktion eine Einklemmung auslösen. Dann wird zuerst stabilisiert und antibiotisch behandelt, die Diagnostik folgt danach.",
    "id": 780
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Geriater möchte die Selbstständigkeit bei Alltagsaktivitäten wie Essen, Waschen, Ankleiden und Transfer erfassen. Welches Instrument passt und wie viele Punkte sind maximal erreichbar?",
    "options": {
      "A": "Die Lawton-Skala mit maximal 8 Punkten für Telefonieren und Einkaufen",
      "B": "Der Barthel-Index mit maximal 100 Punkten",
      "C": "Der Mini-Mental-Status-Test mit maximal 30 Punkten für kognitive Leistungen",
      "D": "Der Tinetti-Test mit maximal 28 Punkten für Gang und Gleichgewicht"
    },
    "answer": "B",
    "explanation": "Der Barthel-Index bewertet Basisaktivitäten (ADL) bis zu 100 Punkten. Die Lawton-Skala prüft instrumentelle Aktivitäten, der MMSE die Kognition, der Tinetti-Test Gang und Gleichgewicht.",
    "id": 781
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine Patientin kann nicht mehr selbstständig telefonieren, einkaufen oder ihre Medikamente richten. Welches Assessment erfasst genau diese Fähigkeiten?",
    "options": {
      "A": "Der Barthel-Index",
      "B": "Die Geriatrische Depressionsskala",
      "C": "Die Lawton-IADL-Skala",
      "D": "Der Uhrentest"
    },
    "answer": "C",
    "explanation": "Die IADL-Skala nach Lawton prüft komplexere Alltagsfähigkeiten wie Telefonieren, Einkaufen und Medikamentenverwaltung. Der Barthel-Index bildet Basisfunktionen ab, die übrigen Instrumente prüfen Stimmung oder Kognition.",
    "id": 782
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein 80-jähriger Patient benötigt im Timed-Up-and-Go-Test 24 Sekunden. Wie ist das Ergebnis einzuordnen?",
    "options": {
      "A": "Auffällig, es besteht ein erhöhtes Sturzrisiko und eine weitere Abklärung ist sinnvoll",
      "B": "Unauffällig, da bei älteren Menschen Zeiten bis zu 30 Sekunden als normal gelten und kein Handlungsbedarf besteht",
      "C": "Normal, weil der Test erst ab einer Dauer von 60 Sekunden pathologisch ist",
      "D": "Nicht verwertbar, da der Test die Kraft der Arme erfasst und nicht den Gang"
    },
    "answer": "A",
    "explanation": "Gesunde schaffen den Test in unter 10 Sekunden, Zeiten ab 20 Sekunden sind abklärungsbedürftig und gehen mit höherem Sturzrisiko einher. Der Test erfasst Aufstehen, Gehen, Wenden und Hinsetzen.",
    "id": 783
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine Patientin erreicht im Tinetti-Test (maximal 28 Punkte) 17 Punkte. Wie ist das einzuordnen?",
    "options": {
      "A": "Geringes Sturzrisiko, da Werte über 15 Punkten bei diesem Test als unauffällig gelten und genügen",
      "B": "Hohes Sturzrisiko, da Werte unter 19 Punkten als stark gefährdet gelten",
      "C": "Normalbefund, da der Test erst ab 10 Punkten unauffällig ist",
      "D": "Hinweis auf eine leichte Demenz mit gestörter Orientierung"
    },
    "answer": "B",
    "explanation": "Beim Tinetti-Test steht ein niedriger Wert für ein höheres Risiko. Bis 18 Punkte besteht ein hohes, bei 19 bis 23 ein mittleres Risiko, ab 24 Punkten ein geringes. Der Test beurteilt Gleichgewicht und Gang, nicht die Kognition.",
    "id": 784
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Patient erreicht im Mini-Mental-Status-Test 14 von 30 Punkten. Was ist die zutreffende Aussage?",
    "options": {
      "A": "Das Ergebnis ist unauffällig, weil Werte ab 10 Punkten als normal gelten und keine Abklärung brauchen",
      "B": "Das Ergebnis entspricht einer leichten Störung, da Werte von 14 bis 20 leicht eingestuft werden",
      "C": "Das Ergebnis beweist eine Alzheimer-Demenz, weitere Diagnostik ist nicht erforderlich",
      "D": "Das Ergebnis passt zu einer mittelschweren kognitiven Störung, weitere Abklärung folgt"
    },
    "answer": "D",
    "explanation": "Im MMSE entsprechen 10 bis 19 Punkte einer mittelschweren Beeinträchtigung. Der Test ist ein Screening und kein Beweis für eine bestimmte Ursache.",
    "id": 785
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Leistungen prüft der Uhrentest besonders?",
    "options": {
      "A": "Die Wortflüssigkeit und das Benennen von Gegenständen, besonders bei Aphasie nach Schlaganfall",
      "B": "Das Kurzzeitgedächtnis für eine Liste von drei Wörtern",
      "C": "Die Schluckfunktion und die Kontrolle der Mundmotorik",
      "D": "Visuokonstruktive und exekutive Funktionen wie Planung und räumliche Anordnung"
    },
    "answer": "D",
    "explanation": "Beim Zeichnen einer Uhr mit einer bestimmten Zeit werden Planung, Raumvorstellung und Konzeptverständnis gefordert. Der Test ergänzt den MMSE, in dem diese Leistungen wenig vertreten sind.",
    "id": 786
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 76-jährige Patientin erreicht in der Geriatric Depression Scale (15 Items) 9 Punkte. Was bedeutet das?",
    "options": {
      "A": "Hinweis auf eine Depression, ab 6 Punkten auffällig, klinische Abklärung folgt",
      "B": "Unauffälliger Befund, weil erst Werte ab 12 Punkten als verdächtig gelten",
      "C": "Beweis für eine schwere Depression, die ohne weitere Abklärung behandelt wird",
      "D": "Hinweis auf eine Demenz, weil die Skala hauptsächlich Gedächtnisleistungen prüft"
    },
    "answer": "A",
    "explanation": "Die GDS-15 ist ein Screening, ab 6 Punkten besteht Verdacht auf eine Depression. Die Diagnose stellt der Arzt klinisch. Die Skala misst Stimmung und keine Kognition.",
    "id": 787
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Patient erreicht im Mini Nutritional Assessment (Kurzform, maximal 14 Punkte) 6 Punkte. Wie lautet die Einordnung?",
    "options": {
      "A": "Risiko für eine Mangelernährung, da 8 bis 11 Punkte diesen Bereich bezeichnen",
      "B": "Normaler Ernährungszustand, da 6 Punkte im mittleren Bereich liegen",
      "C": "Übergewicht mit erhöhtem Risiko für Diabetes mellitus",
      "D": "Mangelernährung, da 0 bis 7 Punkte diesen Bereich bezeichnen"
    },
    "answer": "D",
    "explanation": "Beim MNA-SF bedeutet 12 bis 14 Punkte einen guten Ernährungszustand, 8 bis 11 ein Risiko und 0 bis 7 eine Mangelernährung. Ein niedriger Wert ist also ungünstig.",
    "id": 788
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Wie viele der fünf Frailty-Kriterien nach Fried müssen für die Diagnose Frailty erfüllt sein?",
    "options": {
      "A": "Fünf Kriterien, bei weniger liegt keine Frailty vor",
      "B": "Mindestens zwei, ein einzelnes Kriterium bedeutet Prä-Frailty",
      "C": "Drei oder mehr, ein bis zwei Kriterien bedeuten Prä-Frailty",
      "D": "Schon ein Kriterium, zwei oder mehr bedeuten schwere Frailty"
    },
    "answer": "C",
    "explanation": "Bei Fried gilt ein Patient mit drei oder mehr der fünf Merkmale als frail, mit ein bis zwei Merkmalen als prä-frail. Die Merkmale sind unbeabsichtigter Gewichtsverlust, Erschöpfung, geringe Aktivität, langsames Gehen und geringe Griffkraft.",
    "id": 789
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welches Merkmal gehört nicht zu den Frailty-Kriterien nach Fried?",
    "options": {
      "A": "Unbeabsichtigter Gewichtsverlust von mehr als 4,5 kg im Jahr",
      "B": "Geringe Handgriffkraft",
      "C": "Langsame Gehgeschwindigkeit",
      "D": "Ein Body-Mass-Index von mehr als 30 kg/m2"
    },
    "answer": "D",
    "explanation": "Die Kriterien nach Fried sind Gewichtsverlust, Erschöpfung, geringe körperliche Aktivität, Verlangsamung des Gangs und Schwäche der Griffkraft. Übergewicht gehört nicht dazu.",
    "id": 790
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Worin unterscheiden sich Delir und Demenz im typischen Verlauf?",
    "options": {
      "A": "Das Delir beginnt akut mit schwankender Aufmerksamkeit, die Demenz entwickelt sich schleichend mit eher stabiler Wachheit",
      "B": "Das Delir beginnt schleichend über Monate, die Demenz tritt akut innerhalb von Stunden auf",
      "C": "Beide beginnen akut und unterscheiden sich hauptsächlich im Alter der Betroffenen",
      "D": "Beim Delir ist die Aufmerksamkeit erhalten, bei der Demenz ist sie früh und stark gestört"
    },
    "answer": "A",
    "explanation": "Akuter Beginn, Fluktuation und Aufmerksamkeitsstörung kennzeichnen das Delir. Die Demenz ist ein chronischer Prozess, bei dem die Wachheit lange erhalten bleibt. Beide Zustände können zusammen vorliegen.",
    "id": 791
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Kriterien stehen im Mittelpunkt der Confusion Assessment Method (CAM) zur Delirdiagnostik?",
    "options": {
      "A": "Gedächtnisstörung seit mehr als sechs Monaten, Aphasie und Apraxie",
      "B": "Akuter Beginn mit Fluktuation und Aufmerksamkeitsstörung, dazu desorganisiertes Denken oder verändertes Bewusstsein",
      "C": "Wahnideen seit Wochen, Halluzinationen und Ich-Störungen ohne Bewusstseinsstörung",
      "D": "Unbeabsichtigter Gewichtsverlust, Erschöpfung und verlangsamtes Gehen"
    },
    "answer": "B",
    "explanation": "Die CAM verlangt akuten Beginn mit schwankendem Verlauf und Aufmerksamkeitsstörung sowie desorganisiertes Denken oder eine veränderte Bewusstseinslage. Die anderen Aufzählungen beschreiben Demenz, Psychose und Frailty.",
    "id": 792
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 82-jährige Patientin ist am zweiten Tag nach einer Hüftoperation nachts verwirrt, wechselt zwischen wach und schläfrig, hat einen Harnverhalt und seit vier Tagen keinen Stuhlgang. Was ist der erste Schritt?",
    "options": {
      "A": "Auslöser suchen und behandeln, etwa Schmerz, Harnverhalt, Obstipation, Infekt und Medikamente, begleitet von nichtmedikamentösen Maßnahmen",
      "B": "Sofort Lorazepam zur Beruhigung geben, da Benzodiazepine beim Delir das Mittel der Wahl sind",
      "C": "Mit einem Bauchgurt fixieren, damit Stürze und Zugentfernungen verhindert werden",
      "D": "Abwarten, da das Delir nach 24 Stunden von selbst endet und keine Ursachensuche benötigt"
    },
    "answer": "A",
    "explanation": "Das Delir ist meist multifaktoriell. Behandelt wird die Ursache, dazu gehören Schmerztherapie, Blasen- und Darmentleerung und Orientierungshilfen. Benzodiazepine und Fixierungen verschlimmern das Delir oft.",
    "id": 793
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Aussage zur medikamentösen Therapie des Delirs bei älteren Patienten ist richtig?",
    "options": {
      "A": "Benzodiazepine sind bei jeder Delirform das Mittel der ersten Wahl",
      "B": "Anticholinergika wie Biperiden werden zur Beruhigung bevorzugt eingesetzt",
      "C": "Eine Dauertherapie mit Neuroleptika beugt Delirien bei Risikopatienten vor und wird empfohlen",
      "D": "Niedrig dosiertes Haloperidol nur bei Gefährdung, Benzodiazepine außer bei Entzug meiden"
    },
    "answer": "D",
    "explanation": "Medikamente behandeln nur Symptome und sind bei Gefährdung angezeigt. Benzodiazepine und Anticholinergika können das Delir verschlechtern. Beim Alkohol- und Benzodiazepinentzug sind Benzodiazepine dagegen erforderlich.",
    "id": 794
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Warum wird das hypoaktive Delir im Klinikalltag häufig übersehen?",
    "options": {
      "A": "Es kommt bei älteren Menschen praktisch nicht vor",
      "B": "Es verursacht keine Störung der Aufmerksamkeit und bleibt daher im Screening unauffällig",
      "C": "Es betrifft Patienten ohne Vorerkrankungen und wird deshalb nicht erwartet",
      "D": "Die Patienten sind ruhig und apathisch und fallen weniger auf als unruhige Patienten"
    },
    "answer": "D",
    "explanation": "Das hypoaktive Delir geht mit Antriebsmangel, Schläfrigkeit und Rückzug einher. Es hat eine schlechtere Prognose als die hyperaktive Form, wird aber oft für Müdigkeit oder Depression gehalten.",
    "id": 795
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Maßnahme hilft nachweislich, ein Delir bei Risikopatienten im Krankenhaus zu verhindern?",
    "options": {
      "A": "Die routinemäßige Gabe von Haloperidol vor jeder Operation",
      "B": "Orientierungshilfen, Brille und Hörgerät, Schlafhygiene, frühe Mobilisation und ausreichende Flüssigkeitszufuhr",
      "C": "Die konsequente Verdunkelung des Zimmers über 24 Stunden",
      "D": "Das Anbringen von Bettgittern zur Vermeidung von Stürzen"
    },
    "answer": "B",
    "explanation": "Multikomponente Maßnahmen senken das Delirrisiko deutlich. Medikamentöse Prophylaxe hat keinen belegten Nutzen, Bettgitter und Dauerdunkel fördern die Desorientierung.",
    "id": 796
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Laboruntersuchungen gehören zur Basisabklärung einer neu aufgetretenen kognitiven Störung, um reversible Ursachen zu erfassen?",
    "options": {
      "A": "TSH, Vitamin B12, Calcium, Blutbild, Elektrolyte und Blutzucker",
      "B": "CRP, Procalcitonin und Blutkulturen zum Ausschluss eines zugrunde liegenden Infekts",
      "C": "Troponin, BNP und D-Dimere",
      "D": "Tumormarker wie CEA und CA 19-9"
    },
    "answer": "A",
    "explanation": "Hypothyreose, B12-Mangel, Hyperkalzämie, Anämie und Stoffwechselstörungen können eine Demenz imitieren. Die anderen Gruppen dienen der Diagnostik von Infekt, Herz und Tumoren.",
    "id": 797
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein 78-jähriger Patient hat eine Gangstörung mit kleinen Schritten, kognitive Verlangsamung und eine Harninkontinenz. Das CT zeigt erweiterte Ventrikel ohne ausgeprägte Hirnatrophie. Woran ist zu denken?",
    "options": {
      "A": "Alzheimer-Demenz, für die ein Cholinesterasehemmer die erste Maßnahme ist",
      "B": "Normaldruckhydrozephalus, behandelbar durch Liquorablassversuch und gegebenenfalls Shunt",
      "C": "Lewy-Body-Demenz, die mit einem Neuroleptikum behandelt wird",
      "D": "Vaskuläre Demenz, die mit einem Thrombozytenaggregationshemmer ausreichend behandelt ist"
    },
    "answer": "B",
    "explanation": "Die Trias aus Gangstörung, Demenz und Inkontinenz mit Ventrikelerweiterung spricht für einen Normaldruckhydrozephalus. Er ist eine potenziell behandelbare Demenzform.",
    "id": 798
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Patient mit Lewy-Body-Demenz leidet unter optischen Halluzinationen und schwankender Wachheit. Welche Substanzgruppe sollte wegen schwerer Überempfindlichkeit gemieden werden?",
    "options": {
      "A": "Cholinesterasehemmer wie Rivastigmin",
      "B": "Melatonin zur Regulation des Schlafs",
      "C": "Klassische Neuroleptika wie Haloperidol",
      "D": "Physiotherapeutische Gleichgewichtsübungen"
    },
    "answer": "C",
    "explanation": "Patienten mit Lewy-Body-Demenz reagieren auf Neuroleptika oft mit schwerer Verschlechterung, Parkinsonismus und Bewusstseinsstörung. Cholinesterasehemmer sind dagegen wirksam und üblich.",
    "id": 799
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Aussage zur medikamentösen Behandlung der Alzheimer-Demenz ist richtig?",
    "options": {
      "A": "Memantin ist bei leichter Demenz Mittel der Wahl, Donepezil kommt im Endstadium zum Einsatz",
      "B": "Benzodiazepine verbessern die Kognition und werden zur Dauertherapie empfohlen",
      "C": "Anticholinergika erhöhen die Acetylcholinwirkung und stützen das Gedächtnis",
      "D": "Cholinesterasehemmer wie Donepezil werden bei leichter bis mittelschwerer Demenz eingesetzt, Memantin bei mittelschwerer bis schwerer"
    },
    "answer": "D",
    "explanation": "Der Nutzen der Antidementiva ist begrenzt. Cholinesterasehemmer verstärken die cholinerge Übertragung, Memantin wirkt am NMDA-Rezeptor. Anticholinergika und Benzodiazepine verschlechtern die Kognition.",
    "id": 800
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Wie lässt sich eine depressive Pseudodemenz von einer Demenz typischerweise abgrenzen?",
    "options": {
      "A": "Depressive Patienten klagen oft selbst über Gedächtnisprobleme und antworten mit 'weiß nicht', Demenzkranke verleugnen Defizite eher",
      "B": "Depressive Patienten haben meist Wahnideen, Demenzkranke keine",
      "C": "Bei der Depression sind Orientierung und Sprache früh und schwer gestört",
      "D": "Der Beginn der Depression ist schleichend, der Beginn der Demenz akut"
    },
    "answer": "A",
    "explanation": "Bei Depression ist der Beginn oft zeitlich datierbar, die Stimmung gedrückt, die Betroffenen betonen ihre Defizite. Bei der Demenz werden Defizite eher überspielt. Ein Therapieversuch mit Antidepressiva kann die Unterscheidung klären.",
    "id": 801
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Definition der orthostatischen Hypotonie trifft zu?",
    "options": {
      "A": "Abfall des systolischen Blutdrucks um mindestens 40 mmHg innerhalb von zehn Minuten nach dem Aufstehen",
      "B": "Anstieg des diastolischen Blutdrucks um mindestens 10 mmHg innerhalb von drei Minuten nach dem Aufstehen",
      "C": "Abfall des systolischen Blutdrucks um mindestens 5 mmHg innerhalb einer Minute nach dem Aufstehen",
      "D": "Abfall des systolischen Blutdrucks um mindestens 20 mmHg oder des diastolischen um mindestens 10 mmHg innerhalb von drei Minuten nach dem Aufstehen"
    },
    "answer": "D",
    "explanation": "Nach einer Ruhephase im Liegen wird der Blutdruck im Stehen gemessen. Ein Abfall um 20/10 mmHg innerhalb von drei Minuten definiert die orthostatische Hypotonie, eine häufige Sturzursache.",
    "id": 802
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Intervention zeigt die beste Evidenz zur Sturzprävention bei älteren Menschen?",
    "options": {
      "A": "Die routinemäßige Gabe von Vitamin K an ältere Patienten, um die Knochenfestigkeit zu steigern",
      "B": "Der Einsatz von Hüftprotektoren anstelle eines Gleichgewichtstrainings, um Frakturen zu verhindern",
      "C": "Gezieltes Kraft- und Gleichgewichtstraining mit Medikationsüberprüfung und Wohnraumanpassung",
      "D": "Bettruhe für zwei Wochen nach jedem Sturzereignis"
    },
    "answer": "C",
    "explanation": "Multifaktorielle Programme mit Kraft- und Balancetraining senken die Sturzrate. Hüftprotektoren senken nur Frakturfolgen, Bettruhe verstärkt Schwäche und Sturzrisiko.",
    "id": 803
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 85-jährige Patientin erleidet eine mediale Schenkelhalsfraktur. Wann sollte die Operation nach Leitlinien möglichst erfolgen?",
    "options": {
      "A": "Nach 5 bis 7 Tagen, damit sich Begleiterkrankungen stabilisieren",
      "B": "Möglichst innerhalb von 24 Stunden nach der Aufnahme",
      "C": "Erst nach drei Monaten Behandlung der Osteoporose mit Bisphosphonaten",
      "D": "Nach 72 Stunden, wenn die Schwellung abgeklungen ist"
    },
    "answer": "B",
    "explanation": "Eine frühe Operation senkt Komplikationen und Sterblichkeit und ermöglicht frühe Mobilisation. Begleiterkrankungen werden gleichzeitig optimiert, die Operation soll dadurch nicht verschoben werden.",
    "id": 804
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein 79-jähriger Patient stürzt und war kurz bewusstlos. Welche Abklärung ist besonders wichtig?",
    "options": {
      "A": "Keine Abklärung, da Stürze im Alter als normale Folge des Älterwerdens gelten und häufig sind",
      "B": "Eine Röntgenaufnahme der Hand zum Frakturausschluss",
      "C": "EKG, Orthostasetest und gegebenenfalls Langzeit-EKG wegen möglicher kardialer Synkope",
      "D": "Eine Gabe von Lorazepam, um weitere Stürze durch Angst zu vermeiden"
    },
    "answer": "C",
    "explanation": "Ein Sturz mit Bewusstseinsverlust kann auf eine Synkope hinweisen. Rhythmusstörungen, Orthostase und Medikamente müssen abgeklärt werden. Stürze sind kein harmloses Altersphänomen.",
    "id": 805
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Aussage zu Vitamin D und Sturzprävention bei älteren Menschen trifft zu?",
    "options": {
      "A": "Bei nachgewiesenem Vitamin-D-Mangel ist die Substitution sinnvoll, bei ausreichenden Spiegeln ist kein Sturznutzen belegt",
      "B": "Hohe Vitamin-D-Dosen verhindern Stürze, auch bei normalem Spiegel",
      "C": "Vitamin D senkt das Sturzrisiko, weil es die Blutdruckregulation im Stehen verbessert",
      "D": "Vitamin D muss bei allen Pflegeheimbewohnern ohne Messung in Höchstdosen gegeben werden"
    },
    "answer": "A",
    "explanation": "Ein Mangel schwächt Muskeln und Knochen und wird ausgeglichen. Bei normalen Spiegeln zeigen Studien keinen zusätzlichen Sturznutzen, hohe Dosen können Stürze sogar vermehren.",
    "id": 806
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 88-jährige Patientin lag nach einem Sturz sechs Stunden am Boden, bis sie gefunden wurde. Welche Komplikation muss gezielt gesucht werden?",
    "options": {
      "A": "Eine Hyperthyreose mit Tachykardie und Gewichtsverlust",
      "B": "Rhabdomyolyse mit Anstieg der Kreatinkinase und akutem Nierenversagen sowie Druckschäden der Haut",
      "C": "Eine akute Pankreatitis mit Lipaseanstieg",
      "D": "Eine Lungenfibrose durch längere Liegezeit"
    },
    "answer": "B",
    "explanation": "Langes Liegen führt zu Muskelzerfall, Myoglobinfreisetzung und Nierenschädigung, außerdem zu Druckstellen, Dehydratation und Unterkühlung. CK und Kreatinin sind deshalb zu bestimmen.",
    "id": 807
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 70-jährige Patientin verliert beim Husten und Niesen Urin, ohne Harndrang. Was liegt vor und was ist die Basistherapie?",
    "options": {
      "A": "Dranginkontinenz, Basistherapie sind Anticholinergika in hoher Dosis",
      "B": "Überlaufinkontinenz, Basistherapie ist ein Dauerkatheter",
      "C": "Funktionelle Inkontinenz, Basistherapie ist die Verordnung eines Diuretikums",
      "D": "Belastungsinkontinenz, Basistherapie ist ein Beckenbodentraining"
    },
    "answer": "D",
    "explanation": "Harnverlust bei erhöhtem Bauchdruck ohne Harndrang kennzeichnet die Belastungsinkontinenz. Beckenbodentraining ist die erste Wahl. Anticholinergika sind bei Drang angezeigt, nicht bei Belastung.",
    "id": 808
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Therapie ist bei Dranginkontinenz einer älteren Patientin mit beginnender Demenz zu bevorzugen?",
    "options": {
      "A": "Hoch dosierte Antimuskarinika, da sie bei Demenz die Blasenkontrolle am besten verbessern und rasch wirken",
      "B": "Ein Dauerkatheter als erste Maßnahme, um Hautprobleme zu vermeiden",
      "C": "Blasen- und Toilettentraining zuerst, Antimuskarinika zurückhaltend wegen kognitiver Nebenwirkungen",
      "D": "Eine Reduktion der Trinkmenge auf unter 500 ml pro Tag"
    },
    "answer": "C",
    "explanation": "Antimuskarinika können Verwirrtheit und Delir verstärken und sind bei Demenz kritisch. Verhaltensmaßnahmen und geeignete Alternativen wie Mirabegron haben Vorrang. Eine Flüssigkeitsrestriktion begünstigt Infekte und Verwirrtheit.",
    "id": 809
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Wie wird bei Verdacht auf eine Überlaufinkontinenz die Blasenentleerung beurteilt?",
    "options": {
      "A": "Durch Blutdruckmessung im Stehen, da der Füllungszustand der Blase den Blutdruck deutlich verändert",
      "B": "Durch Bestimmung der Kreatininclearance, die über den Restharn Auskunft gibt",
      "C": "Sonographische Restharnbestimmung, ein Restharn über 100 ml spricht für eine Entleerungsstörung",
      "D": "Durch einen Röntgenthorax, auf dem sich die Blasenfüllung beurteilen lässt"
    },
    "answer": "C",
    "explanation": "Ein erhöhter Restharn zeigt, dass die Blase sich nicht ausreichend entleert. Ursachen sind Prostatavergrößerung, Medikamente oder Neuropathie. Der Restharn lässt sich sonographisch schnell messen.",
    "id": 810
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Ursache kann eine akut aufgetretene Harninkontinenz bei einer älteren Patientin auslösen?",
    "options": {
      "A": "Eine seit Jahren stabile Hypothyreose unter Substitution",
      "B": "Eine konsequente Beckenbodengymnastik seit mehreren Monaten",
      "C": "Ein Anstieg des Vitamin-B12-Spiegels in den Normbereich",
      "D": "Harnwegsinfekt, Delir, Obstipation oder neu verordnete Diuretika"
    },
    "answer": "D",
    "explanation": "Akut auftretende Inkontinenz hat oft reversible Auslöser wie Infekt, Delir, Stuhlverhalt, Immobilität und Medikamente. Sie wird zuerst durch Behandlung der Auslöser angegangen.",
    "id": 811
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Veränderung kennzeichnet nach EPUAP und NPUAP einen Dekubitus der Kategorie 2?",
    "options": {
      "A": "Nicht wegdrückbare Rötung bei intakter Haut ohne Hautdefekt und ohne Blasenbildung",
      "B": "Verlust aller Hautschichten mit sichtbarem Fettgewebe",
      "C": "Teilverlust der Haut mit flachem Ulkus oder Blase ohne Beläge",
      "D": "Ausgedehnte Zerstörung bis auf Muskel, Sehne oder Knochen"
    },
    "answer": "C",
    "explanation": "Kategorie 1 ist die nicht wegdrückbare Rötung, Kategorie 2 der oberflächliche Hautdefekt, Kategorie 3 der Verlust aller Hautschichten mit Fett, Kategorie 4 mit Muskel oder Knochen.",
    "id": 812
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Bei einem bettlägerigen Patienten zeigt sich über dem Kreuzbein eine scharf begrenzte Rötung, die sich mit einem Glasspatel nicht wegdrücken lässt. Die Haut ist intakt. Was liegt vor?",
    "options": {
      "A": "Ein Dekubitus der Kategorie 1, der eine sofortige Druckentlastung erfordert",
      "B": "Ein Dekubitus der Kategorie 2, der mit einem Verband ohne Druckentlastung versorgt wird",
      "C": "Eine harmlose Hautrötung, die nach Massage von selbst verschwindet",
      "D": "Ein Dekubitus der Kategorie 4 mit Knochenbeteiligung"
    },
    "answer": "A",
    "explanation": "Die nicht wegdrückbare Rötung bei intakter Haut ist definitionsgemäß Kategorie 1. Sie zeigt, dass der Druck zu lang oder zu hoch war, und verlangt Druckentlastung. Massage schädigt zusätzlich.",
    "id": 813
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Maßnahme gehört zur Dekubitusprophylaxe nach dem Expertenstandard?",
    "options": {
      "A": "Kräftiges Massieren geröteter Hautstellen mit durchblutungsfördernden Mitteln mehrmals am Tag",
      "B": "Ringkissen aus Gummi unter dem Gesäß zur Entlastung des Kreuzbeins",
      "C": "Föhnen der Haut mehrmals täglich, um die Feuchtigkeit zu verringern",
      "D": "Druckentlastung durch geplante Positionswechsel und Weichlagerung, Fersen freilagern"
    },
    "answer": "D",
    "explanation": "Druckentlastung, Mobilisation und Hautpflege sind zentral. Massage, Ringe und Föhnen schädigen das Gewebe oder erhöhen den Druck am Rand und sind veraltet.",
    "id": 814
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Was sagt die Braden-Skala aus?",
    "options": {
      "A": "Je höher die Punktzahl, desto höher das Dekubitusrisiko, Werte über 18 sind besonders gefährdet",
      "B": "Je niedriger die Punktzahl, desto höher das Dekubitusrisiko, Werte bis 18 gelten als gefährdet",
      "C": "Sie misst die Schwere eines vorhandenen Dekubitus in Kategorien von 1 bis 4",
      "D": "Sie bewertet das Sturzrisiko anhand von Gang und Gleichgewicht"
    },
    "answer": "B",
    "explanation": "Die Braden-Skala vergibt in sechs Bereichen Punkte, ein niedriger Wert bedeutet hohes Risiko. Die Schwere eines Dekubitus wird dagegen nach EPUAP in Kategorien klassifiziert.",
    "id": 815
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welcher unbeabsichtigte Gewichtsverlust gilt als ernährungsmedizinisch relevant?",
    "options": {
      "A": "Mehr als 5 Prozent in drei Monaten oder mehr als 10 Prozent in sechs Monaten",
      "B": "Ein Prozent des Körpergewichts innerhalb eines ganzen Jahres bei stabiler Ernährung",
      "C": "Mehr als 2 Prozent innerhalb von zwölf Monaten",
      "D": "Erst ab 20 Prozent innerhalb eines Monats"
    },
    "answer": "A",
    "explanation": "Nach gängigen Kriterien gilt ein Verlust von über 5 Prozent in drei oder über 10 Prozent in sechs Monaten als klinisch bedeutsam. Er erfordert Ursachensuche und Ernährungstherapie.",
    "id": 816
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welcher Richtwert gilt für den täglichen Bedarf älterer Patienten?",
    "options": {
      "A": "Etwa 10 kcal pro kg Körpergewicht und 0,3 g Protein pro kg",
      "B": "Etwa 30 kcal pro kg Körpergewicht und 1,0 bis 1,2 g Protein pro kg",
      "C": "Etwa 45 kcal pro kg Körpergewicht und 2,5 g Protein pro kg bei jedem älteren Menschen",
      "D": "Etwa 20 kcal pro kg Körpergewicht und 0,5 g Protein pro kg"
    },
    "answer": "B",
    "explanation": "Für ältere Menschen werden etwa 30 kcal und 1,0 bis 1,2 g Protein pro kg empfohlen, bei Krankheit oder Dekubitus auch mehr. Bei 60 kg sind das rund 1800 kcal und 60 bis 72 g Protein.",
    "id": 817
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine Patientin mit fortgeschrittener Demenz verweigert zunehmend die Nahrung. Welche Aussage zur PEG-Sonde ist richtig?",
    "options": {
      "A": "Die PEG verhindert Aspirationspneumonien und verlängert das Überleben deutlich",
      "B": "Ein Nutzen für Überleben oder Aspirationsschutz ist nicht belegt, daher stehen Essensbegleitung und Wunschkost im Vordergrund",
      "C": "Die PEG-Anlage ist bei jeder fortgeschrittenen Demenz verpflichtend",
      "D": "Die PEG verbessert die Lebensqualität von Demenzkranken in kontrollierten Studien messbar"
    },
    "answer": "B",
    "explanation": "Studien zeigen bei fortgeschrittener Demenz keinen Überlebensvorteil und keine geringere Aspirationsrate durch PEG. Leitlinien empfehlen sie nicht, empfohlen werden Unterstützung beim Essen und individuell angepasste Kost.",
    "id": 818
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein stark mangelernährter Patient soll wieder Nahrung erhalten. Welches Risiko besteht und was ist zu beachten?",
    "options": {
      "A": "Refeeding-Syndrom mit Hypophosphatämie, Hypokaliämie und Hypomagnesiämie, daher Thiamin geben und die Kalorien langsam steigern",
      "B": "Hyperkaliämie und Hypernatriämie, daher die Ernährung sofort in voller Menge geben",
      "C": "Eine Hypoglykämie, daher die Kost mit reiner Glukose beginnen",
      "D": "Eine Hyperphosphatämie, daher Phosphat bei allen Mangelernährten absetzen"
    },
    "answer": "A",
    "explanation": "Beim Wiederaufbau der Ernährung verschieben sich Elektrolyte in die Zellen und es drohen Rhythmusstörungen und Herzinsuffizienz. Langsame Steigerung, Elektrolytkontrolle und Thiamingabe senken das Risiko.",
    "id": 819
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Eine 79-jährige Patientin unter Hydrochlorothiazid ist verwirrt, das Serum-Natrium beträgt 118 mmol/l. Was ist richtig?",
    "options": {
      "A": "Natrium rasch innerhalb von sechs Stunden auf Normalwerte anheben, damit die Verwirrtheit beendet wird",
      "B": "Thiazid absetzen, Natrium langsam anheben, höchstens etwa 8 bis 10 mmol/l in 24 Stunden",
      "C": "Die Thiaziddosis erhöhen, da das Diuretikum Wasser ausscheidet",
      "D": "Reichlich freies Wasser trinken lassen, damit sich die Elektrolyte verdünnen"
    },
    "answer": "B",
    "explanation": "Thiazide verursachen Hyponatriämie, besonders bei älteren Frauen. Eine zu schnelle Korrektur kann die osmotische Demyelinisierung auslösen. Freies Wasser würde das Natrium weiter senken.",
    "id": 820
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein 76-jähriger Patient unter Sertralin hat Natrium 123 mmol/l, ist euvolämisch, Urinosmolalität 450 mosm/kg und Urin-Natrium 60 mmol/l. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Eine hypovolämische Hyponatriämie, Therapie durch große Mengen Flüssigkeit ohne Elektrolyte",
      "B": "Eine Pseudohyponatriämie durch Hyperlipidämie, Therapie ist nicht erforderlich",
      "C": "SIADH durch den SSRI, Therapie durch Absetzen oder Wechseln und Flüssigkeitsrestriktion",
      "D": "Ein Diabetes insipidus, Therapie mit Desmopressin"
    },
    "answer": "C",
    "explanation": "Bei euvolämischer Hyponatriämie mit konzentriertem Urin und erhöhtem Urin-Natrium spricht man vom SIADH. SSRI und viele andere Medikamente sind häufige Auslöser. Desmopressin würde das Natrium weiter senken.",
    "id": 821
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche gefürchtete Komplikation droht bei zu rascher Korrektur einer chronischen Hyponatriämie?",
    "options": {
      "A": "Osmotische Demyelinisierung mit Tetraparese und Bewusstseinsstörung",
      "B": "Ein akutes Hirnödem mit Einklemmung und Bewusstseinsverlust innerhalb weniger Stunden",
      "C": "Ein Lungenödem mit respiratorischer Insuffizienz",
      "D": "Eine Hyperkaliämie mit Kammerflimmern"
    },
    "answer": "A",
    "explanation": "Wird Natrium bei chronischer Hyponatriämie zu rasch angehoben, schrumpfen die Hirnzellen und die Myelinscheiden werden geschädigt, besonders in der Brücke. Das Hirnödem droht bei zu rascher Absenkung.",
    "id": 822
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Wer ordnet eine rechtliche Betreuung für eine Patientin an, die ihre Angelegenheiten krankheitsbedingt nicht mehr regeln kann?",
    "options": {
      "A": "Die Krankenkasse nach Einschätzung des Medizinischen Dienstes der Krankenversicherung",
      "B": "Das Betreuungsgericht beim Amtsgericht auf Anregung oder Antrag",
      "C": "Der behandelnde Hausarzt durch Ausstellen eines Attests",
      "D": "Die Ärztekammer nach Prüfung des Falls"
    },
    "answer": "B",
    "explanation": "Die Betreuung wird vom Betreuungsgericht angeordnet. Ärzte können sie anregen und liefern ein Gutachten, entscheiden aber nicht selbst. Eine Betreuung wird nur für die Bereiche eingerichtet, in denen sie erforderlich ist.",
    "id": 823
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Patient hat seiner Tochter eine wirksame Vorsorgevollmacht für Gesundheitsangelegenheiten erteilt und ist inzwischen nicht mehr einwilligungsfähig. Was gilt?",
    "options": {
      "A": "Das Gericht muss zusätzlich einen Betreuer bestellen, bevor die Tochter handeln darf",
      "B": "In der Regel wird keine gerichtliche Betreuung benötigt, weil die Bevollmächtigte entscheiden kann",
      "C": "Die Vollmacht erlischt, sobald eine Demenz diagnostiziert wird, und die Tochter darf nicht mehr entscheiden",
      "D": "Die Tochter darf über Behandlungen nicht mitbestimmen, da dies Ärzten vorbehalten ist"
    },
    "answer": "B",
    "explanation": "Eine Vorsorgevollmacht macht die Betreuung in den abgedeckten Bereichen in der Regel überflüssig. Die Vollmacht gilt über den Verlust der Einwilligungsfähigkeit hinaus, die Bevollmächtigte entscheidet im Sinne des Patienten.",
    "id": 824
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Patient mit leichter Demenz soll in eine Untersuchung einwilligen. Welche Aussage zur Einwilligungsfähigkeit ist richtig?",
    "options": {
      "A": "Mit der Diagnose Demenz entfällt die Einwilligungsfähigkeit, die Aufklärung wird an Angehörige gerichtet",
      "B": "Das Gericht stellt die Einwilligungsunfähigkeit bei jedem Patienten mit Demenz pauschal fest",
      "C": "Einwilligungsfähig ist ein Patient, wenn er im MMSE mehr als 24 Punkte erreicht",
      "D": "Sie ist situations- und entscheidungsbezogen, die Diagnose Demenz allein bedeutet noch keine Einwilligungsunfähigkeit"
    },
    "answer": "D",
    "explanation": "Die Fähigkeit wird für die konkrete Entscheidung geprüft: Verstehen, Bewerten, Abwägen und Äußern eines Willens. Ein Testwert allein reicht nicht, und leichte Demenz schließt sie nicht aus.",
    "id": 825
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Pflegeheim möchte bei einem nicht einwilligungsfähigen Bewohner dauerhaft Bettgitter anbringen. Was ist rechtlich erforderlich?",
    "options": {
      "A": "Genehmigung des Betreuungsgerichts, wenn die Maßnahme regelmäßig oder länger erfolgt",
      "B": "Eine ärztliche Anordnung genügt, da Bettgitter in der Pflege üblich sind und zur Sicherheit gehören",
      "C": "Die Zustimmung der Angehörigen genügt ohne weitere gerichtliche Entscheidung",
      "D": "Die Entscheidung der Pflegedienstleitung genügt, wenn Sturzgefahr besteht"
    },
    "answer": "A",
    "explanation": "Freiheitsentziehende Maßnahmen wie Bettgitter oder Fixierung bei Betreuten bedürfen der Genehmigung des Betreuungsgerichts, wenn sie regelmäßig oder über längere Zeit erfolgen. Bei akuter Gefahr gilt eine kurzzeitige Ausnahme.",
    "id": 826
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein Sterbender leidet unter Atemnot, die Sauerstoffsättigung ist normal. Was ist die wirksamste symptomatische Therapie?",
    "options": {
      "A": "Sauerstoff mit hohem Fluss, damit die Sättigung weiter ansteigt und die Atemnot nachlässt",
      "B": "Ein Antibiotikum, weil Atemnot am Lebensende auf eine Pneumonie hinweist",
      "C": "Niedrig dosiertes Opioid, bei Angst ein Benzodiazepin, dazu Luftzug und Lagerung",
      "D": "Ein Diuretikum in hoher Dosis, damit die Lungen trockener werden"
    },
    "answer": "C",
    "explanation": "Atemnot ist subjektiv, Sauerstoff hilft nur bei Hypoxie. Opioide senken den Atemantrieb und das Atemnotgefühl, Benzodiazepine lindern Angst. Der Luftzug von einem Ventilator wirkt unterstützend.",
    "id": 827
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein sterbender Patient hat eine laute Rasselatmung durch Sekret im Rachen. Was ist sinnvoll?",
    "options": {
      "A": "Butylscopolamin subkutan, Oberkörper hochlagern, Angehörige aufklären",
      "B": "Tiefes Absaugen im Rachen, bis das Sekret verschwunden ist, mehrmals pro Stunde",
      "C": "Eine Intubation, um die Atemwege freizuhalten",
      "D": "Eine hohe Flüssigkeitsinfusion zur Lösung des Schleims"
    },
    "answer": "A",
    "explanation": "Rasselatmung belastet eher Angehörige als den Sterbenden. Anticholinergika verringern die Sekretion, Lagerung hilft. Tiefes Absaugen ist unangenehm und Flüssigkeit verstärkt das Sekret.",
    "id": 828
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Welche Begleitmaßnahme gehört bei Beginn einer Dauertherapie mit Opioiden?",
    "options": {
      "A": "Laxanzien erst nach einer Woche Stuhlverhalt, weil sich die Verstopfung meist von selbst gibt",
      "B": "Der Verzicht auf Laxanzien, da sich nach wenigen Tagen eine Toleranz bildet",
      "C": "Eine vorbeugende Gabe von Laxanzien wie Macrogol, da sich die Obstipation nicht zurückbildet",
      "D": "Eine Ballaststoffzufuhr in sehr hoher Dosis ohne ausreichende Flüssigkeit"
    },
    "answer": "C",
    "explanation": "Gegen die opioidbedingte Obstipation entwickelt sich keine Toleranz. Deshalb werden Laxanzien von Anfang an gegeben. Ballaststoffe ohne Flüssigkeit können den Darm verstopfen.",
    "id": 829
  },
  {
    "domain": "geriatrie_syndrome",
    "question": "Ein einwilligungsunfähiger Patient hat eine schriftliche Patientenverfügung, die auf die aktuelle Behandlungssituation zutrifft. Was gilt?",
    "options": {
      "A": "Angehörige können gegen die Verfügung entscheiden, wenn sie anderer Meinung sind",
      "B": "Sie gilt, wenn sie notariell beurkundet wurde und nicht älter als ein Jahr ist",
      "C": "Sie ist verbindlich, der darin geäußerte Wille wird umgesetzt, Arzt und Vertreter prüfen, ob sie auf die Lage passt",
      "D": "Sie ist empfehlend, die Entscheidung trifft der Arzt nach eigenem Ermessen"
    },
    "answer": "C",
    "explanation": "Die Patientenverfügung bindet, wenn sie Festlegungen enthält, die auf die aktuelle Lebens- und Behandlungssituation zutreffen. Eine Beurkundung ist nicht nötig und sie ist nicht befristet.",
    "id": 830
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Was versteht man im Praxisalltag üblicherweise unter Polypharmazie?",
    "options": {
      "A": "Die Verordnung von mindestens zehn Wirkstoffen durch verschiedene Fachärzte",
      "B": "Die gleichzeitige Dauereinnahme von mindestens fünf verschiedenen Arzneimitteln",
      "C": "Die Einnahme von mehr als fünfzehn Arzneimitteln innerhalb eines Jahres",
      "D": "Die gleichzeitige Dauereinnahme von mindestens zwei verschiedenen Arzneimitteln"
    },
    "answer": "B",
    "explanation": "Als Polypharmazie gilt gewöhnlich die gleichzeitige Dauermedikation mit fünf oder mehr Arzneimitteln. Mit der Zahl steigen Wechselwirkungen und Nebenwirkungen, deshalb ist eine regelmäßige Überprüfung angezeigt.",
    "id": 831
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ab wie vielen gleichzeitig und dauerhaft verordneten Arzneimitteln haben gesetzlich Versicherte nach § 31a SGB V Anspruch auf einen Medikationsplan?",
    "options": {
      "A": "Ab fünf verordneten Arzneimitteln",
      "B": "Ab zehn verordneten Arzneimitteln",
      "C": "Ab acht verordneten Arzneimitteln",
      "D": "Ab drei verordneten Arzneimitteln"
    },
    "answer": "D",
    "explanation": "Der Anspruch auf einen bundeseinheitlichen Medikationsplan besteht bei mindestens drei gleichzeitig angewendeten, zulasten der GKV verordneten Arzneimitteln. Er soll Doppelverordnungen und Wechselwirkungen sichtbar machen.",
    "id": 832
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Wofür wurde die PRISCUS-2.0-Liste entwickelt?",
    "options": {
      "A": "Sie bewertet die Wirtschaftlichkeit von Generika gegenüber Originalpräparaten",
      "B": "Sie verzeichnet Dosierungen von Kinderarzneimitteln nach Körpergewicht und Alter",
      "C": "Sie enthält Arzneimittel, die bei Menschen ab 65 Jahren gesetzlich nicht verordnet werden dürfen",
      "D": "Sie nennt Wirkstoffe, die ab 65 Jahren potenziell ungeeignet sind, und schlägt Alternativen vor"
    },
    "answer": "D",
    "explanation": "PRISCUS 2.0 ist eine deutsche Liste potenziell inadäquater Medikation für ältere Menschen. Sie ist eine Orientierung mit Alternativen und Hinweisen, kein gesetzliches Verbot, und ersetzt nicht die individuelle Nutzen-Risiko-Abwägung.",
    "id": 833
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein Patient hat einen Medikationsplan mit einem PRISCUS-Wirkstoff, hat aber seit Jahren eine stabile Wirkung und keine Nebenwirkungen. Wie ist der Eintrag zu bewerten?",
    "options": {
      "A": "Der Eintrag ist Anlass zur Prüfung, nicht zum zwangsläufigen Absetzen; individuell abwägen",
      "B": "Die Dosis wird verdoppelt, weil ältere Menschen höhere Mengen benötigen",
      "C": "Der Wirkstoff muss am selben Tag abgesetzt werden, weil die Liste rechtlich verbindlich ist",
      "D": "Der Eintrag ist bedeutungslos, da die Liste ausdrücklich für Pflegeheimbewohner und Heimverträge gilt"
    },
    "answer": "A",
    "explanation": "Die Liste kennzeichnet ein erhöhtes Risiko, ersetzt aber nicht die ärztliche Entscheidung. Bei guter Verträglichkeit und fehlender Alternative kann die Fortführung vertretbar sein, dann mit Monitoring.",
    "id": 834
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ab welchem Lebensalter richtet sich die PRISCUS-Liste an die Patientinnen und Patienten?",
    "options": {
      "A": "Ab 80 Jahren",
      "B": "Ab 50 Jahren",
      "C": "Ab 65 Jahren",
      "D": "Ab 75 Jahren"
    },
    "answer": "C",
    "explanation": "Die PRISCUS-Liste bezieht sich auf Menschen ab 65 Jahren. Mit dem Alter ändern sich Verteilung, Abbau und Ausscheidung von Arzneimitteln, und die Empfindlichkeit für Nebenwirkungen nimmt zu.",
    "id": 835
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Wodurch unterscheidet sich die FORTA-Klassifikation von der PRISCUS-Liste?",
    "options": {
      "A": "FORTA enthält Dosierungen für Kinder nach Körperoberfläche und Alter",
      "B": "FORTA ist die amerikanische Entsprechung der Beers-Kriterien der Geriatrie-Gesellschaft",
      "C": "FORTA bewertet Arzneimittel je Indikation in vier Klassen von A bis D, auch positiv",
      "D": "FORTA listet verbotene Arzneimittel ohne Klassen und ohne Bezug zur Indikation"
    },
    "answer": "C",
    "explanation": "FORTA ordnet Substanzen nach Indikation in A (unverzichtbar), B (nützlich), C (mit Vorsicht) und D (vermeiden) ein. Dadurch werden auch Unterversorgung und sinnvolle Therapien erfasst, PRISCUS ist eine reine Negativliste.",
    "id": 836
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Was erfassen die START-Kriterien im Gegensatz zu den STOPP-Kriterien?",
    "options": {
      "A": "Arzneimittel, die wegen gefährlicher Wechselwirkungen sofort abgesetzt werden müssen",
      "B": "Sinnvolle Arzneimittel, die ein älterer Patient bei passender Indikation nicht erhält",
      "C": "Dosierungen für Patienten mit eingeschränkter Nierenfunktion und Leberschäden",
      "D": "Impfungen, die im höheren Lebensalter nicht mehr empfohlen werden"
    },
    "answer": "B",
    "explanation": "STOPP nennt potenziell ungeeignete Verordnungen, START dagegen indizierte Therapien, die fehlen, etwa Statin bei Gefäßerkrankung oder Bisphosphonat bei Osteoporose. Beide zusammen decken Über- und Unterversorgung ab.",
    "id": 837
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 82-jährige Frau stürzt zum zweiten Mal in drei Monaten und nimmt seit Jahren abends Diazepam. Was ist die beste Bewertung?",
    "options": {
      "A": "Diazepam wird im Alter schneller abgebaut und kann daher unbedenklich weiter gegeben werden",
      "B": "Die Dosis soll erhöht werden, damit die Patientin tiefer schläft und nachts nicht mehr aufsteht",
      "C": "Diazepam wird gegen Stürze verordnet, weil es die Muskulatur kräftigt",
      "D": "Diazepam kumuliert durch aktive Metaboliten und erhöht das Sturzrisiko; ausschleichen"
    },
    "answer": "D",
    "explanation": "Im Alter verlängert sich die Halbwertszeit von Diazepam und seinen Metaboliten deutlich. Tagsüber bestehen Sedierung, Verwirrtheit und Sturzgefahr. Die Therapie wird langsam reduziert.",
    "id": 838
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Wie sollte ein Benzodiazepin nach langjähriger Einnahme bei einer älteren Patientin beendet werden?",
    "options": {
      "A": "Wechsel auf eine hoch dosierte Z-Substanz am selben Abend",
      "B": "Schrittweise Dosisreduktion über Wochen bis Monate in kleinen Schritten",
      "C": "Verdopplung der Dosis für eine Woche, dann sofortiges Ende",
      "D": "Abruptes Absetzen am gleichen Tag zur Vermeidung einer Abhängigkeit"
    },
    "answer": "B",
    "explanation": "Plötzliches Absetzen kann Entzugssymptome wie Unruhe, Schlaflosigkeit und Krampfanfälle auslösen. Eine langsame, stufenweise Reduktion mit Begleitung ist verträglicher und erfolgreicher.",
    "id": 839
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 79-jährige Patientin klagt über Schlafstörungen und erhält vom Hausarzt Zolpidem zur Nacht. Welche Aussage trifft zu?",
    "options": {
      "A": "Z-Substanzen sind bei Älteren potenziell ungeeignet, weil Sturz- und Frakturrisiko steigen",
      "B": "Z-Substanzen sind bei Älteren ohne Einschränkung zugelassen und haben keine sedierende Wirkung am Folgetag",
      "C": "Z-Substanzen verbessern die Standfestigkeit, weil sie die Muskeln entspannen",
      "D": "Z-Substanzen sind für ältere Menschen sicherer als Benzodiazepine und können langfristig gegeben werden"
    },
    "answer": "A",
    "explanation": "Zolpidem und andere Z-Substanzen wirken wie Benzodiazepine am GABA-Rezeptor und erhöhen bei Älteren Sturz- und Frakturrisiko. Schlafhygiene und eine Überprüfung der Ursachen haben Vorrang.",
    "id": 840
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 78-jähriger Mann mit Demenz, Obstipation und Restharn erhält Amitriptylin. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Beibehaltung der Therapie, da die Nebenwirkungen im Alter erfahrungsgemäß nachlassen",
      "B": "Zusätzliche Gabe eines Anticholinergikums gegen die Blasenbeschwerden und den Harnverhalt",
      "C": "Steigerung der Dosis von Amitriptylin, bis die Beschwerden abklingen und die Wirkung eintritt",
      "D": "Wechsel auf ein Antidepressivum mit geringer anticholinerger Wirkung, zum Beispiel Sertralin"
    },
    "answer": "D",
    "explanation": "Amitriptylin hat starke anticholinerge Effekte: Obstipation, Harnverhalt, Verwirrtheit. Bei Demenz kann es das kognitive Defizit verschlechtern. Eine Alternative mit geringer anticholinerger Last ist besser.",
    "id": 841
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ab welchem Wert der Anticholinergic Cognitive Burden Scale gilt die Belastung als klinisch relevant?",
    "options": {
      "A": "Ab einem Score von 3",
      "B": "Ab einem Score von 1",
      "C": "Ab einem Score von 10",
      "D": "Ab einem Score von 6"
    },
    "answer": "A",
    "explanation": "Bei der ACB-Skala werden Arzneimittel mit 1 bis 3 Punkten bewertet und summiert. Ein Gesamtwert von 3 oder mehr gilt als klinisch relevant und ist mit Delir, Stürzen und Demenzrisiko verbunden.",
    "id": 842
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein Patient mit Alzheimer-Demenz nimmt Donepezil und wegen Dranginkontinenz Oxybutynin. Welches Problem besteht?",
    "options": {
      "A": "Anticholinergikum und Cholinesterasehemmer schwächen sich gegenseitig in der Wirkung ab",
      "B": "Es besteht keine Wechselwirkung, da beide Substanzen über verschiedene Organsysteme wirken",
      "C": "Beide Substanzen verstärken sich in ihrer Wirkung auf das Gedächtnis",
      "D": "Oxybutynin erhöht die Wirkung von Donepezil auf den Harnblasenmuskel"
    },
    "answer": "A",
    "explanation": "Donepezil hebt die cholinerge Aktivität an, Oxybutynin blockiert sie. Der Wirkverlust ist ein klassisches Beispiel einer pharmakodynamischen Gegenwirkung. Besser ist ein nicht ZNS-gängiges Mittel.",
    "id": 843
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine ältere Frau mit Demenz braucht wegen Dranginkontinenz ein Medikament. Welche Alternative zu Oxybutynin kommt in Frage?",
    "options": {
      "A": "Doxepin in hoher Dosis wegen seiner beruhigenden Wirkung auf die Harnblase",
      "B": "Scopolamin als Pflaster, weil es die Blasenmuskulatur ruhigstellt",
      "C": "Trospium, das kaum ins Gehirn gelangt, oder ein Beta-3-Agonist",
      "D": "Diphenhydramin zur Nacht wegen seiner schlaffördernden und blasenberuhigenden Wirkung"
    },
    "answer": "C",
    "explanation": "Trospium hat wegen seiner Ladung eine geringe Hirngängigkeit, Beta-3-Agonisten wirken nicht anticholinerg. Doxepin, Diphenhydramin und Scopolamin tragen zur anticholinergen Last bei.",
    "id": 844
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 81-Jähriger nimmt Diclofenac gegen Gelenkschmerzen, dazu Ramipril und Hydrochlorothiazid. Er hat Durchfall und trinkt wenig. Welches Risiko besteht?",
    "options": {
      "A": "Hypoglykämie durch die gemeinsame Wirkung von NSAR und ACE-Hemmer auf den Zucker",
      "B": "Anstieg der Thrombozyten durch das NSAR mit Thromboseneigung",
      "C": "Verminderte Wirkung des Diuretikums mit Gewichtsabnahme",
      "D": "Akutes Nierenversagen durch NSAR, ACE-Hemmer und Diuretikum (Triple Whammy)"
    },
    "answer": "D",
    "explanation": "NSAR verengen das Vas afferens, ACE-Hemmer weiten das Vas efferens, Diuretika senken das Volumen. Bei Flüssigkeitsverlust bricht die glomeruläre Filtration ein. Die Kombination wird als Triple Whammy bezeichnet.",
    "id": 845
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 85-Jährige mit eGFR 28 ml/min hat Arthroseschmerzen und nimmt Diclofenac. Wie ist weiter zu verfahren?",
    "options": {
      "A": "Ibuprofen 800 mg dreimal täglich zusätzlich zu Diclofenac geben und beobachten",
      "B": "Diclofenac absetzen, Paracetamol in angepasster Dosis, lokale Therapie",
      "C": "Diclofenac weiter geben und einen Protonenpumpenhemmer ergänzen",
      "D": "Auf Indometacin wechseln, weil es stärker analgetisch wirkt"
    },
    "answer": "B",
    "explanation": "NSAR sind bei eingeschränkter Nierenfunktion ungünstig, weil sie die Nierendurchblutung senken und Flüssigkeit zurückhalten. Paracetamol, topische Therapie und Physiotherapie sind sicherere Optionen. Indometacin ist selbst ein PIM.",
    "id": 846
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 76-Jähriger nimmt seit Jahren Pantoprazol 40 mg ohne klare Indikation. Was ist sinnvoll?",
    "options": {
      "A": "Dosis auf 80 mg steigern, um Nebenwirkungen vorzubeugen",
      "B": "Die Therapie unverändert lassen, da PPI keine Langzeitwirkungen haben",
      "C": "Indikation prüfen und Dosis reduzieren oder ausschleichen",
      "D": "Zusätzlich einen H2-Blocker geben, damit die Säurehemmung gesichert ist"
    },
    "answer": "C",
    "explanation": "Langzeit-PPI sind mit Hypomagnesiämie, Frakturen, Vitamin-B12-Mangel und Clostridioides-difficile-Infektionen assoziiert. Ohne klare Indikation wird die Dosis reduziert oder beendet, möglicherweise mit Rebound.",
    "id": 847
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 84-Jähriger mit Hypoglykämien nimmt Glibenclamid. Welche Bewertung trifft zu?",
    "options": {
      "A": "Glibenclamid kann bei Hypoglykämie als Notfallmedikament eingesetzt werden",
      "B": "Glibenclamid ist im Alter das Mittel der ersten Wahl, weil es kaum Hypoglykämien auslöst",
      "C": "Glibenclamid hat lange wirksame Metaboliten, wird renal eliminiert und ist ungeeignet",
      "D": "Glibenclamid wird bei Älteren hepatisch abgebaut, daher ist die Nierenfunktion unerheblich"
    },
    "answer": "C",
    "explanation": "Sulfonylharnstoffe, besonders Glibenclamid, führen im Alter häufig zu langen, schweren Hypoglykämien. Substanzen mit geringem Hypoglykämierisiko wie DPP-4-Hemmer in angepasster Dosis sind besser.",
    "id": 848
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 80-jährige Frau hat eine eGFR von 28 ml/min und nimmt Metformin 1000 mg zweimal täglich. Wie ist zu verfahren?",
    "options": {
      "A": "Die Dosis beibehalten, da die Grenze erst bei einer eGFR von 15 ml/min liegt",
      "B": "Auf Glibenclamid wechseln, da es nierenschonend wirkt",
      "C": "Die Dosis verdoppeln, weil die Wirkung bei schwacher Nierenfunktion nachlässt",
      "D": "Metformin absetzen, da es bei einer eGFR unter 30 ml/min kontraindiziert ist"
    },
    "answer": "D",
    "explanation": "Metformin wird renal ausgeschieden, bei eGFR unter 30 droht eine Akkumulation mit Laktatazidose. Es wird abgesetzt. Glibenclamid ist keine geeignete Alternative im Alter.",
    "id": 849
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welcher Zielbereich des Digoxin-Spiegels ist bei Älteren mit Herzinsuffizienz üblich?",
    "options": {
      "A": "Etwa 2,0 bis 3,0 ng/ml für maximale Wirkung auf die Herzleistung",
      "B": "Etwa 4,0 bis 5,0 ng/ml, um den Effekt auf die Frequenz zu sichern",
      "C": "Etwa 0,5 bis 0,9 ng/ml mit Dosisanpassung an die Nierenfunktion",
      "D": "Der Spiegel ist unbedeutend, solange die Herzfrequenz unter 100 liegt"
    },
    "answer": "C",
    "explanation": "Digoxin hat eine geringe therapeutische Breite und wird renal eliminiert. Bei Älteren wird ein niedriger Spiegel angestrebt, und die Dosis folgt der Nierenfunktion.",
    "id": 850
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 79-Jährige unter Hydrochlorothiazid und Citalopram wird verwirrt, Natrium 122 mmol/l. Was ist die geeignete Maßnahme?",
    "options": {
      "A": "Natrium innerhalb von 24 Stunden mit hypertoner Lösung um 15 mmol/l anheben, um Symptome zu beenden",
      "B": "Die Dosis von Hydrochlorothiazid steigern, um das Volumen auszuscheiden",
      "C": "Thiazid und SSRI überprüfen, absetzen oder umstellen und Natrium langsam anheben",
      "D": "Viel Wasser trinken lassen und keine weiteren Maßnahmen ergreifen"
    },
    "answer": "C",
    "explanation": "Thiazide und SSRI sind häufige Ursachen einer Hyponatriämie im Alter. Die Korrektur muss langsam erfolgen, da eine zu schnelle Anhebung eine osmotische Demyelinisierung auslösen kann.",
    "id": 851
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Wie läuft eine strukturierte Medikationsanalyse (Brown-Bag-Review) sinnvoll ab?",
    "options": {
      "A": "Alle Arzneimittel einschließlich Selbstmedikation erfassen, je Wirkstoff Indikation, Nutzen und Dosis prüfen",
      "B": "Sämtliche Arzneimittel gleichzeitig absetzen und danach einzeln nach Beschwerden wieder ansetzen",
      "C": "Die vom Hausarzt verordneten Medikamente prüfen, weil Selbstmedikation und rezeptfreie Mittel nicht relevant sind",
      "D": "Die Medikamente anhand der Packungsgröße sortieren und die größten Packungen beenden"
    },
    "answer": "A",
    "explanation": "Beim Brown-Bag-Review bringt der Patient alle Präparate mit, auch rezeptfreie und pflanzliche. Anschließend wird jedes Mittel auf Indikation, Nutzen, Verträglichkeit, Dosis, Wechselwirkung und Einnahmetreue geprüft.",
    "id": 852
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 75-Jähriger erhält wegen Knöchelödemen unter Amlodipin zusätzlich Furosemid. Welches Phänomen liegt vor?",
    "options": {
      "A": "Eine Pharmakokinetik-Interaktion durch Hemmung der Abbauenzyme in der Leber",
      "B": "Eine Verordnungskaskade: Eine Nebenwirkung wird mit einem weiteren Arzneimittel behandelt",
      "C": "Eine therapeutische Duplikation mit zwei Wirkstoffen derselben Wirkstoffklasse bei einem Patienten",
      "D": "Ein Placebo-Effekt der Begleitmedikation bei Beschwerden ohne Ursache"
    },
    "answer": "B",
    "explanation": "Amlodipin verursacht häufig periphere Ödeme. Wird diese Nebenwirkung als Herzinsuffizienz fehlgedeutet und mit Furosemid behandelt, entsteht eine Verordnungskaskade mit zusätzlichen Risiken.",
    "id": 853
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 77-Jähriger entwickelt Tremor und Rigor, seit er wegen Übelkeit Metoclopramid erhält. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Eine Wernicke-Enzephalopathie, die mit Thiamin behandelt wird",
      "B": "Medikamentös ausgelöstes Parkinsonoid, daher Metoclopramid absetzen",
      "C": "Ein essenzieller Tremor, der mit Betablockern behandelt wird",
      "D": "Ein idiopathisches Parkinson-Syndrom mit Beginn von L-Dopa"
    },
    "answer": "B",
    "explanation": "Metoclopramid blockiert Dopaminrezeptoren und kann Parkinson-Symptome auslösen. Der zeitliche Zusammenhang spricht für ein Parkinsonoid. Das Absetzen ist Therapie, L-Dopa würde eine Kaskade beginnen.",
    "id": 854
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welches Prinzip gilt beim Deprescribing mehrerer Medikamente?",
    "options": {
      "A": "Ein Wirkstoff nach dem anderen wird reduziert oder abgesetzt, Verlauf beobachten",
      "B": "Die Dosis wird vor dem Absetzen zunächst verdoppelt, um Entzug zu verhindern",
      "C": "Das Absetzen erfolgt ohne Information des Patienten, um Ängste zu vermeiden",
      "D": "Sämtliche Wirkstoffe werden am selben Tag abgesetzt, um Wechselwirkungen auszuschließen"
    },
    "answer": "A",
    "explanation": "Bei schrittweisem Vorgehen lässt sich erkennen, welche Änderung Wirkung oder Nebenwirkung verursacht. Patient und Angehörige werden einbezogen und die Entscheidung gemeinsam getroffen.",
    "id": 855
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 80-Jähriger nimmt Tramadol und Sertralin. Welches Risiko ist besonders zu beachten?",
    "options": {
      "A": "Erhöhter Blutzucker mit Ketoazidose",
      "B": "Verminderte Wirkung beider Medikamente durch gegenseitige Hemmung",
      "C": "Serotoninsyndrom und erniedrigte Krampfschwelle",
      "D": "Ausgeprägte Hypokaliämie mit Muskelschwäche"
    },
    "answer": "C",
    "explanation": "Tramadol hemmt die Wiederaufnahme von Serotonin und Noradrenalin und wirkt zusätzlich als Opioid. Zusammen mit einem SSRI drohen Serotoninsyndrom und Krampfanfälle, bei Älteren auch Hyponatriämie.",
    "id": 856
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 83-Jähriger erhält erstmals ein Opioid gegen Schmerzen. Welche Begleitmaßnahme ist von Beginn an sinnvoll?",
    "options": {
      "A": "Ein Benzodiazepin zur Abschwächung der Atemdepression",
      "B": "Eine Flüssigkeitsrestriktion zur Vorbeugung von Ödemen und Lungenstauung",
      "C": "Ein Anticholinergikum gegen die Übelkeit und die Schmerzen",
      "D": "Ein Laxans wie Macrogol, da eine Obstipation zu erwarten ist"
    },
    "answer": "D",
    "explanation": "Opioide bremsen die Darmmotilität, und die Toleranz gegen diese Nebenwirkung entwickelt sich kaum. Ein Laxans wird daher vorbeugend ergänzt. Anticholinergika und Benzodiazepine verschlechtern die Lage.",
    "id": 857
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Warum ist kurz wirksames, nicht retardiertes Nifedipin bei älteren Patienten zur Blutdrucksenkung ungeeignet?",
    "options": {
      "A": "Es kann einen raschen Blutdruckabfall mit Reflextachykardie auslösen",
      "B": "Es wird bei Älteren kaum resorbiert und bleibt deshalb wirkungslos im Körper",
      "C": "Es erhöht den Blutdruck durch eine ausgeprägte Vasokonstriktion der Arteriolen",
      "D": "Es wirkt bei Älteren überwiegend auf die Nieren und kaum auf die Gefäße"
    },
    "answer": "A",
    "explanation": "Die schnelle Freisetzung bewirkt starke Blutdruckschwankungen mit Hypotonie, Schwindel, Sturz und Myokardischämie. Retardierte Zubereitungen sind verträglicher.",
    "id": 858
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 82-Jähriger mit Parkinson-Krankheit ist sturzgefährdet und hat orthostatische Beschwerden. Was ist vorrangig zu prüfen?",
    "options": {
      "A": "Ob ein Diuretikum früher am Tag die Stürze verhindert",
      "B": "Ob die Dosis seines Antihypertensivums zur Nacht noch weiter erhöht werden kann",
      "C": "Ob ein zusätzliches Sedativum die Schlafqualität verbessert",
      "D": "Ob Blutdrucksenker und Alpha-Blocker die orthostatische Hypotonie verstärken"
    },
    "answer": "D",
    "explanation": "Alpha-Blocker, Diuretika, Antihypertensiva und Dopaminergika senken den Blutdruck beim Aufstehen. Die Überprüfung und Reduktion verringert das Sturzrisiko, während ein Sedativum es verstärkt.",
    "id": 859
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 86-Jähriger mit Demenz zeigt Unruhe und Aggression. Welche Aussage zu Antipsychotika wie Haloperidol trifft zu?",
    "options": {
      "A": "Sie sind bei Demenz das Mittel der ersten Wahl und werden langfristig weitergegeben",
      "B": "Sie erhöhen bei Demenz die Sterblichkeit; kleinste Dosis, kurz, Absetzversuch",
      "C": "Sie verbessern langfristig die Kognition und die Orientierung der Patienten",
      "D": "Sie sind frei von Nebenwirkungen auf Bewegung und Herz im höheren Alter"
    },
    "answer": "B",
    "explanation": "Antipsychotika erhöhen bei dementen Patienten Sterblichkeit, Schlaganfall und Sturz. Zuerst werden Ursachen, nichtmedikamentöse Maßnahmen und Schmerz gesucht. Wird dennoch ein Mittel verordnet, wird es früh überprüft.",
    "id": 860
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein Patient mit Schluckstörung erhält Metoprolol retard und zerkleinert die Tablette in der Mühle. Welche Aussage trifft zu?",
    "options": {
      "A": "Die Wirkung wird schwächer, eine Gefahr für den Patienten besteht nicht",
      "B": "Retardformen dürfen nicht zerkleinert werden, da der Wirkstoff auf einmal frei wird",
      "C": "Das Zerkleinern verlängert die Wirkdauer und vermindert die Nebenwirkungen deutlich",
      "D": "Zerkleinern ist bei allen Tabletten gleich unbedenklich, auch bei Magensaftresistenten"
    },
    "answer": "B",
    "explanation": "Bei Retardpräparaten kann das Zerstören der Matrix zu einem Dosisdumping mit Bradykardie und Hypotonie führen. Besser ist eine Umstellung auf eine zerkleinerbare Zubereitung oder Flüssigform.",
    "id": 861
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 80-jährige Frau wiegt 60 kg, hat ein Serumkreatinin von 1,2 mg/dl. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault (Frauen mit Faktor 0,85)?",
    "options": {
      "A": "Etwa 70 ml/min",
      "B": "Etwa 42 ml/min",
      "C": "Etwa 35 ml/min",
      "D": "Etwa 20 ml/min"
    },
    "answer": "C",
    "explanation": "Rechnung: (140 minus 80) mal 60 geteilt durch (72 mal 1,2) ergibt etwa 41,7, mal 0,85 ergibt etwa 35 ml/min. Ohne den Faktor 0,85 käme man fälschlich auf etwa 42.",
    "id": 862
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Warum kann ein normaler Kreatininwert bei einer 88-jährigen, sehr schlanken Frau die Nierenfunktion überschätzen?",
    "options": {
      "A": "Kreatinin wird bei alten Menschen vermehrt in der Leber abgebaut und verfälscht den Wert",
      "B": "Wegen geringer Muskelmasse wird wenig Kreatinin gebildet, die GFR kann trotz normalem Wert vermindert sein",
      "C": "Die Nieren scheiden im Alter vermehrt Kreatinin aus, der Wert liegt zu niedrig",
      "D": "Kreatinin steigt im Alter parallel zur GFR an, daher entspricht ein normaler Wert einer normalen Nierenfunktion"
    },
    "answer": "B",
    "explanation": "Kreatinin stammt aus der Muskulatur. Bei Sarkopenie bleibt der Spiegel trotz schwacher Filtration niedrig. Für die Dosierung renal eliminierter Arzneimittel sollte daher die geschätzte GFR berechnet werden.",
    "id": 863
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 81-Jährige schläft schlecht und nimmt rezeptfrei Diphenhydramin zur Nacht. Was ist zu beraten?",
    "options": {
      "A": "Diphenhydramin ist im Alter besser verträglich als bei Jüngeren und kann über lange Zeit eingenommen werden",
      "B": "Als Antihistaminikum der ersten Generation wirkt es anticholinerg: Delir, Harnverhalt, Stürze",
      "C": "Die Dosis soll auf das Doppelte gesteigert werden, weil die Wirkung nach einigen Wochen nachlässt",
      "D": "Diphenhydramin schützt vor Demenz, indem es die Gedächtnisleistung und die Wachheit verbessert"
    },
    "answer": "B",
    "explanation": "Diphenhydramin und Doxylamin sind in der PRISCUS-Liste enthalten. Anticholinerge Effekte, Sedierung am Folgetag und Gewöhnung überwiegen den Nutzen. Verhaltensmaßnahmen sind die erste Wahl.",
    "id": 864
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welche Arzneimittelgruppen erhöhen bei Älteren besonders das Sturzrisiko (FRIDs)?",
    "options": {
      "A": "Metformin bei normaler Nierenfunktion",
      "B": "Paracetamol in üblicher Dosis",
      "C": "Calcium und Vitamin D in Standarddosis",
      "D": "Benzodiazepine, Antipsychotika und Antidepressiva"
    },
    "answer": "D",
    "explanation": "Zentral wirksame Substanzen wie Sedativa, Antipsychotika und Antidepressiva sowie Blutdrucksenker zählen zu den Fall-Risk-Increasing Drugs. Calcium, Vitamin D und Paracetamol erhöhen das Risiko nicht.",
    "id": 865
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 80-Jähriger unter Apixaban nimmt wegen Rückenschmerzen selbstständig Ibuprofen. Wie ist die Situation zu bewerten?",
    "options": {
      "A": "Das Blutungsrisiko steigt, Ibuprofen sollte abgesetzt und die Schmerztherapie geändert werden",
      "B": "Ibuprofen vermindert die Wirkung von Apixaban, daher wird die Dosis erhöht",
      "C": "Es besteht keine Wechselwirkung, da Apixaban und Ibuprofen unterschiedliche Abbauwege im Körper nutzen",
      "D": "Die Kombination ist zur Schmerztherapie empfohlen, weil beide die Gefäße weiten"
    },
    "answer": "A",
    "explanation": "NSAR schädigen die Magenschleimhaut und hemmen die Thrombozytenfunktion. Zusammen mit einem Antikoagulans steigt das Risiko für Blutungen, besonders gastrointestinal. Paracetamol ist die sicherere Wahl.",
    "id": 866
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 78-Jähriger nimmt Ramipril, Spironolacton und bekommt wegen eines Harnwegsinfekts Cotrimoxazol. Welche Gefahr ist zu bedenken?",
    "options": {
      "A": "Hypokaliämie mit Muskelkrämpfen durch zusätzlichen Kaliumverlust über die Niere",
      "B": "Hypoglykämie durch Hemmung der Gluconeogenese in der Leber",
      "C": "Hyperkalzämie mit Verwirrtheit durch gesteigerte Resorption",
      "D": "Hyperkaliämie, daher Kaliumkontrolle oder Wahl eines anderen Antibiotikums"
    },
    "answer": "D",
    "explanation": "ACE-Hemmer, Spironolacton und Trimethoprim hemmen alle die renale Kaliumausscheidung. Zusammen können sie gefährliche Hyperkaliämien verursachen. Alternativen oder Kontrollen sind nötig.",
    "id": 867
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welche Angaben gehören mindestens zu einem verständlichen Medikationsplan?",
    "options": {
      "A": "Name der Apotheke, Datum des letzten Besuchs und Telefonnummer der Praxis",
      "B": "Gewicht des Patienten, Blutgruppe, Impfstatus und Name der Krankenkasse",
      "C": "Name des Herstellers, Einkaufspreis der Packung und Packungsgröße im Handel",
      "D": "Wirkstoff, Stärke, Form, Dosierung mit Einheit und Grund der Anwendung"
    },
    "answer": "D",
    "explanation": "Der bundeseinheitliche Medikationsplan nennt Wirkstoff, Handelsname, Stärke, Form, Dosierung, Einheit, Hinweise und Anwendungsgrund. So kann jeder Behandelnde ihn schnell lesen.",
    "id": 868
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 88-Jähriger mit fortgeschrittener Demenz und begrenzter Lebenserwartung nimmt ein Statin zur Primärprävention. Was ist angemessen?",
    "options": {
      "A": "Ein zweites Statin ergänzen, damit der Cholesterinwert weiter sinkt und der Effekt steigt",
      "B": "Das Statin unbedingt fortführen, weil die Primärprävention bis zum Lebensende erfolgen soll",
      "C": "Absetzen erwägen, da der Nutzen spät eintritt und die Prognose kurz ist",
      "D": "Die Statin-Dosis verdoppeln, um den Effekt schneller zu erreichen und das Risiko zu senken"
    },
    "answer": "C",
    "explanation": "Bei begrenzter Lebenserwartung überwiegt oft die Belastung durch Tablette und Nebenwirkung den zeitverzögerten Nutzen. Deprescribing orientiert sich an Prognose, Wunsch und Funktion.",
    "id": 869
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 82-Jähriger stürzt mehrfach, im Stehen fällt der Blutdruck um 35 mmHg systolisch ab. Er nimmt vier Antihypertensiva. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Die antihypertensive Medikation überprüfen und stufenweise reduzieren",
      "B": "Eine zusätzliche Blutdrucksenkung zur Nacht beginnen",
      "C": "Ein Sedativum ergänzen, damit der Patient nicht aufsteht",
      "D": "Die Dosis des Diuretikums verdoppeln, um den Blutdruck zu stabilisieren"
    },
    "answer": "A",
    "explanation": "Eine ausgeprägte orthostatische Hypotonie mit Stürzen bei Mehrfachtherapie spricht für Überbehandlung. Die Reduktion der Antihypertensiva senkt das Sturzrisiko und führt häufig zu stabileren Werten im Stehen.",
    "id": 870
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein Patient wird aus dem Krankenhaus entlassen, und der Hausarzt erhält eine neue Medikationsliste. Welche Maßnahme ist zur Vermeidung von Fehlern zentral?",
    "options": {
      "A": "Die Liste in der Akte ablegen und beim nächsten Quartal prüfen",
      "B": "Die neue Liste übernehmen und die bisherigen Medikamente ergänzend weitergeben",
      "C": "Ein Medikationsabgleich zwischen alter und neuer Liste mit Klärung jeder Änderung",
      "D": "Die Entscheidung dem Patienten überlassen"
    },
    "answer": "C",
    "explanation": "Beim Übergang zwischen Einrichtungen entstehen häufig Auslassungen, Doppelverordnungen und unbeabsichtigte Änderungen. Der Abgleich der Listen und die Begründung jeder Anpassung beugen dem vor.",
    "id": 871
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 79-Jährige mit eGFR 35 ml/min soll Allopurinol gegen Gicht erhalten. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Dosis wird an die Nierenfunktion angepasst und langsam gesteigert",
      "B": "Es gibt keine Anpassung, da Allopurinol hepatisch eliminiert wird",
      "C": "Allopurinol darf bei einer eGFR unter 60 ml/min nicht verordnet werden",
      "D": "Die Startdosis wird verdoppelt, weil die Wirkung bei schwacher Niere nachlässt"
    },
    "answer": "A",
    "explanation": "Der aktive Metabolit Oxipurinol wird renal ausgeschieden und kumuliert bei eingeschränkter Nierenfunktion. Niedrig beginnen und langsam steigern verringert das Risiko schwerer Hautreaktionen.",
    "id": 872
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 84-Jähriger mit eGFR 30 ml/min nimmt Gabapentin 600 mg dreimal täglich und ist schläfrig mit Myoklonien. Was ist die wahrscheinliche Ursache?",
    "options": {
      "A": "Akkumulation wegen renaler Elimination, daher Dosisreduktion",
      "B": "Ein Mangel an Vitamin D, der die Symptome auslöst",
      "C": "Eine zu niedrige Dosis, die auf die Hälfte der Höchstdosis angehoben wird",
      "D": "Ein Hypoglykämie-Syndrom durch Gabapentin"
    },
    "answer": "A",
    "explanation": "Gabapentin wird unverändert über die Nieren ausgeschieden. Bei verminderter Funktion steigen die Spiegel, und Sedierung, Schwindel und Myoklonien treten auf. Die Dosis wird entsprechend der eGFR reduziert.",
    "id": 873
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Eine 77-Jährige nimmt seit Jahren Prednisolon 10 mg täglich. Welche Begleitmaßnahme ist sinnvoll?",
    "options": {
      "A": "Eine zusätzliche Gabe von Prednisolon zur Nacht gegen Schlafstörungen",
      "B": "Calcium, Vitamin D und gegebenenfalls ein Bisphosphonat zur Prävention einer Osteoporose",
      "C": "Ein NSAR zur Vorbeugung von Gelenkbeschwerden",
      "D": "Ein Schleifendiuretikum zur Gewichtskontrolle"
    },
    "answer": "B",
    "explanation": "Glukokortikoide in dieser Dosis über Monate führen zu Knochenabbau und Frakturen. Calcium, Vitamin D und bei höherem Risiko Bisphosphonate sind die Prävention. NSAR würden das Magenrisiko erhöhen.",
    "id": 874
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Wie verändert sich die Pharmakokinetik lipophiler Arzneimittel im Alter?",
    "options": {
      "A": "Verteilungsvolumen steigt durch mehr Fettgewebe, Halbwertszeit verlängert sich",
      "B": "Die Plasmaeiweißbindung steigt und beschleunigt die Elimination",
      "C": "Das Verteilungsvolumen sinkt, die Halbwertszeit wird kürzer",
      "D": "Die Resorption im Darm steigt deutlich an, deshalb verkürzt sich die Wirkdauer"
    },
    "answer": "A",
    "explanation": "Mit dem Alter nehmen Körperwasser und Muskelmasse ab, der Fettanteil steigt. Lipophile Stoffe verteilen sich weiter und werden langsamer eliminiert, wie bei Diazepam. Dadurch kumulieren sie.",
    "id": 875
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welcher Therapieansatz gilt für den HbA1c bei einer gebrechlichen, 85-jährigen Patientin mit Diabetes?",
    "options": {
      "A": "Der Wert ist unerheblich, die Therapie wird beendet",
      "B": "Ein möglichst niedriger Wert unter 6 Prozent mit Sulfonylharnstoff",
      "C": "Der gleiche Zielwert wie bei einem 40-Jährigen",
      "D": "Ein individuell gelockerter Zielbereich mit Vermeidung von Hypoglykämien"
    },
    "answer": "D",
    "explanation": "Bei gebrechlichen Älteren überwiegen Hypoglykämien als Risiko. Nationale Leitlinien empfehlen individuelle, höhere Zielwerte. Eine strenge Einstellung verbessert die Prognose kaum und erhöht Stürze.",
    "id": 876
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 74-Jähriger vergisst häufig Tabletten und nimmt dreimal täglich sieben Präparate. Was verbessert die Einnahmetreue?",
    "options": {
      "A": "Erhöhung der Zahl der Einnahmezeitpunkte auf sechs täglich",
      "B": "Vereinfachung des Schemas, zum Beispiel einmal tägliche Präparate und eine Dosettenbox",
      "C": "Verzicht auf schriftliche Hinweise, damit der Patient sich konzentriert",
      "D": "Wechsel aller Präparate auf Bedarfsmedikation"
    },
    "answer": "B",
    "explanation": "Weniger Einnahmezeitpunkte, feste Gewohnheiten und eine Wochenbox erhöhen die Adhärenz. Mehr Zeitpunkte und fehlende Hilfen führen zu Auslassungen.",
    "id": 877
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 81-Jähriger nimmt Furosemid und trinkt wegen Erbrechen kaum. Welche Folge ist zu befürchten?",
    "options": {
      "A": "Hypervolämie mit Lungenödem und Gewichtszunahme",
      "B": "Dehydratation mit Hypovolämie, Hypokaliämie und akutem Nierenversagen",
      "C": "Hyperglykämie mit Ketoazidose durch Insulinmangel",
      "D": "Hyperkaliämie mit Herzrhythmusstörung durch Kaliumretention"
    },
    "answer": "B",
    "explanation": "Schleifendiuretika fördern die Ausscheidung von Wasser, Natrium und Kalium. Bei Flüssigkeitsverlust durch Erbrechen oder Durchfall und geringer Zufuhr droht ein Volumenmangel (sick day rule: Diuretikum pausieren).",
    "id": 878
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Welche Aussage zur Kombination von Sedativa und Opioiden beim älteren Patienten ist richtig?",
    "options": {
      "A": "Sie verstärken sich in Sedierung und Atemdepression und erhöhen Sturzrisiko",
      "B": "Sie heben sich in ihrer Wirkung gegenseitig auf",
      "C": "Sie sind eine bewährte Kombination zur Schlafförderung im Alter",
      "D": "Sie sind unbedenklich, wenn die Dosis des Sedativums halbiert wird und der Patient wach bleibt"
    },
    "answer": "A",
    "explanation": "Opioide und Benzodiazepine dämpfen beide das Zentralnervensystem. Zusammen erhöhen sie das Risiko für Atemdepression, Stürze und Delir. Die Kombination wird nur bei klarer Notwendigkeit und niedrig dosiert verwendet.",
    "id": 879
  },
  {
    "domain": "polypharmazie_priscus",
    "question": "Ein 80-Jähriger hat einen Medikationsplan mit zwei Präparaten, die beide Ramipril enthalten (ein Originalpräparat und ein Generikum). Welches Problem liegt vor?",
    "options": {
      "A": "Eine sinnvolle Wirkverstärkung, die den Blutdruck stabil hält",
      "B": "Eine Wechselwirkung zwischen zwei verschiedenen Wirkstoffen",
      "C": "Eine Doppelverordnung desselben Wirkstoffs mit Überdosierungsgefahr",
      "D": "Eine Verordnungskaskade durch eine Nebenwirkung"
    },
    "answer": "C",
    "explanation": "Verschiedene Handelsnamen können denselben Wirkstoff enthalten. Die Doppelgabe führt zu Hypotonie, Hyperkaliämie und Nierenschäden. Der Medikationsplan sollte den Wirkstoff nennen, damit dies auffällt.",
    "id": 880
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein 68-jähriger Patient nimmt seit Jahren Simvastatin 40 mg. Wegen einer Pneumonie soll Clarithromycin gegeben werden. Welches Vorgehen ist am sinnvollsten?",
    "options": {
      "A": "Clarithromycin halbieren und Simvastatin morgens statt abends einnehmen lassen",
      "B": "Simvastatin auf 80 mg erhöhen, damit der Spiegel trotz Clarithromycin wirksam bleibt",
      "C": "Simvastatin für die Dauer der Therapie pausieren oder ein Antibiotikum ohne CYP3A4-Hemmung wählen",
      "D": "Beide Medikamente unverändert geben, weil sich beide über die Nieren ausscheiden"
    },
    "answer": "C",
    "explanation": "Clarithromycin hemmt CYP3A4 stark und lässt den Simvastatinspiegel deutlich steigen, was das Risiko einer Rhabdomyolyse erhöht. Sinnvoll ist die Statinpause oder ein anderes Antibiotikum. Eine Dosiserhöhung würde das Risiko weiter steigern, und die Einnahmezeit ändert an der Hemmung nichts.",
    "id": 881
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Phenprocoumon (Marcumar) erhält wegen einer Tuberkulose Rifampicin. Was ist am ehesten zu erwarten?",
    "options": {
      "A": "Der INR bleibt gleich, da Rifampicin die Gerinnung nicht beeinflusst",
      "B": "Der INR steigt durch Hemmung der Leberenzyme an, daher wird die Dosis gesenkt",
      "C": "Der INR fällt durch Enzyminduktion ab, deshalb sind engmaschige Kontrollen und eine Dosisanpassung nötig",
      "D": "Die Wirkung von Phenprocoumon wird durch Verdrängung aus der Albuminbindung vervielfacht"
    },
    "answer": "C",
    "explanation": "Rifampicin ist ein starker Induktor von CYP-Enzymen und beschleunigt den Abbau von Phenprocoumon. Der INR sinkt, es droht ein Wirkverlust mit Thromboserisiko. Die Dosis muss unter engen INR-Kontrollen angehoben werden, nach Absetzen von Rifampicin später wieder gesenkt.",
    "id": 882
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welchen INR-Zielbereich strebt man bei einem Patienten mit nicht valvulärem Vorhofflimmern unter Phenprocoumon üblicherweise an?",
    "options": {
      "A": "INR 2,0 bis 3,0",
      "B": "INR 4,0 bis 5,0",
      "C": "INR 3,0 bis 4,5",
      "D": "INR 1,2 bis 1,5"
    },
    "answer": "A",
    "explanation": "Bei Vorhofflimmern und venöser Thromboembolie liegt der Zielbereich bei 2,0 bis 3,0. Ein INR unter 2 schützt nicht ausreichend, deutlich höhere Werte erhöhen das Blutungsrisiko ohne zusätzlichen Nutzen.",
    "id": 883
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Vorhofflimmern unter Dabigatran erleidet eine lebensbedrohliche Blutung. Welches spezifische Antidot steht zur Verfügung?",
    "options": {
      "A": "Vitamin K intravenös in hoher Dosis",
      "B": "Protamin als Gegenspieler des Thrombinhemmers",
      "C": "Flumazenil als kompetitiver Antagonist am Benzodiazepinrezeptor des Gehirns",
      "D": "Idarucizumab als spezifischer Antikörper gegen Dabigatran"
    },
    "answer": "D",
    "explanation": "Idarucizumab bindet Dabigatran mit hoher Affinität und hebt die Wirkung innerhalb von Minuten auf. Protamin wirkt gegen Heparin, Vitamin K gegen Cumarine, Flumazenil gegen Benzodiazepine.",
    "id": 884
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Bei welchem Gerinnungshemmer ist der renal ausgeschiedene Anteil am höchsten, sodass eine eingeschränkte Nierenfunktion besonders schwer wiegt?",
    "options": {
      "A": "Dabigatran mit einer renalen Elimination von etwa 80 Prozent",
      "B": "Phenprocoumon mit einer renalen Elimination von etwa 80 Prozent",
      "C": "Rivaroxaban mit einer renalen Elimination von etwa 80 Prozent",
      "D": "Apixaban mit einer renalen Elimination von etwa 80 Prozent"
    },
    "answer": "A",
    "explanation": "Dabigatran wird zu etwa 80 Prozent unverändert renal ausgeschieden und ist bei einer Kreatinin-Clearance unter 30 ml/min kontraindiziert. Apixaban wird nur zu etwa einem Viertel renal eliminiert, Rivaroxaban zu einem Drittel unverändert. Phenprocoumon wird hepatisch abgebaut.",
    "id": 885
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine 82-jährige Patientin mit Vorhofflimmern wiegt 58 kg, das Serumkreatinin beträgt 1,2 mg/dl. Welche Apixaban-Dosierung ist laut Zulassung korrekt?",
    "options": {
      "A": "5 mg zweimal täglich, weil das Kreatinin unter 1,5 mg/dl liegt",
      "B": "2,5 mg zweimal täglich, weil Alter über 80 und Gewicht bis 60 kg zutreffen",
      "C": "5 mg einmal täglich, weil das Gewicht unter 60 kg liegt",
      "D": "10 mg zweimal täglich, weil es sich um die Aufsättigung bei venöser Thrombose handelt"
    },
    "answer": "B",
    "explanation": "Für die Dosisreduktion auf 2,5 mg zweimal täglich müssen zwei von drei Kriterien erfüllt sein: Alter ab 80 Jahren, Körpergewicht bis 60 kg, Serumkreatinin ab 1,5 mg/dl. Hier treffen zwei zu. Die Aufsättigung betrifft die Therapie venöser Thrombosen.",
    "id": 886
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Wie sollte Rivaroxaban 20 mg bei Vorhofflimmern eingenommen werden?",
    "options": {
      "A": "Beliebig verteilt, da die Nahrung die Bioverfügbarkeit nicht verändert",
      "B": "Zweimal täglich auf nüchternen Magen, um die Aufnahme zu steigern",
      "C": "Einmal täglich zu einer Mahlzeit, damit die Aufnahme ausreichend ist",
      "D": "Einmal wöchentlich am selben Wochentag mit viel Flüssigkeit"
    },
    "answer": "C",
    "explanation": "Rivaroxaban 15 mg und 20 mg haben eine nahrungsabhängige Bioverfügbarkeit und sollen mit einer Mahlzeit eingenommen werden. Die Gabe erfolgt einmal täglich, bei der venösen Thrombose in der Anfangsphase zweimal täglich.",
    "id": 887
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Digoxin. Amiodaron wird neu angesetzt. Was ist zu beachten?",
    "options": {
      "A": "Der Digoxinspiegel sinkt, daher wird die Dosis verdoppelt",
      "B": "Beide Substanzen konkurrieren um dieselbe Niere, daher bleibt die Wirkung am Herzen gleich",
      "C": "Der Digoxinspiegel steigt, die Dosis wird gesenkt und der Spiegel kontrolliert",
      "D": "Amiodaron schwächt die Wirkung von Digoxin am Herzen deutlich ab"
    },
    "answer": "C",
    "explanation": "Amiodaron hemmt unter anderem das P-Glykoprotein und senkt die Digoxinclearance, sodass der Spiegel steigt. Es droht eine Digitalisintoxikation, daher Dosisreduktion und Spiegelkontrolle.",
    "id": 888
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welcher Elektrolytwert erhöht die Empfindlichkeit des Herzens gegenüber Digoxin besonders?",
    "options": {
      "A": "Eine Hypernatriämie, weil sie die Aufnahme von Digoxin bremst",
      "B": "Eine Hyperchlorämie, weil sie Digoxin stärker aus der Eiweißbindung im Plasma verdrängt",
      "C": "Eine Hypokaliämie, bei der Digoxin stärker am Rezeptor der Na-K-ATPase wirkt",
      "D": "Eine Hyperphosphatämie, weil sie die Na-K-ATPase blockiert"
    },
    "answer": "C",
    "explanation": "Kalium und Digoxin konkurrieren um die Bindungsstelle der Na-K-ATPase. Bei niedrigem Kalium bindet mehr Digoxin, die Toxizität nimmt zu. Schleifendiuretika sind deshalb eine häufige Ursache für Digitalisintoxikationen.",
    "id": 889
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein älterer Patient unter Digoxin klagt über Übelkeit, Gelbsehen und Bradykardie, das EKG zeigt einen AV-Block II. Grades. Welche Maßnahme steht im Vordergrund?",
    "options": {
      "A": "Kalium restriktiv halten und zusätzlich Calcium als Kurzinfusion geben",
      "B": "Digoxin auf die doppelte Dosis steigern, da die Symptome einen Wirkverlust anzeigen",
      "C": "Atropin als Dauertherapie ansetzen und Digoxin unverändert weitergeben",
      "D": "Digoxin absetzen, Spiegel und Kalium bestimmen und bei schwerer Intoxikation Digitalis-Antitoxin geben"
    },
    "answer": "D",
    "explanation": "Die Beschwerden sprechen für eine Digitalisintoxikation. Digoxin wird pausiert, Spiegel und Elektrolyte kontrolliert, bei bedrohlichen Rhythmusstörungen werden Fab-Fragmente eingesetzt. Kalium wird bei niedrigen Werten ausgeglichen, Calcium gilt bei Digitalisintoxikation als riskant.",
    "id": 890
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin mit rheumatoider Arthritis nimmt Methotrexat. Welche Dosierung ist üblich?",
    "options": {
      "A": "Einmal wöchentlich, mit Folsäure am Folgetag zur Verminderung der Nebenwirkungen",
      "B": "Dreimal täglich, mit Folsäure jeweils eine Stunde vor der Gabe",
      "C": "Einmal täglich, mit Folsäure gemeinsam am selben Tag",
      "D": "Einmal monatlich, wobei Folsäure bei dieser Therapie wegen Wirkverlusts verboten ist"
    },
    "answer": "A",
    "explanation": "Methotrexat wird bei Rheuma einmal pro Woche gegeben. Tägliche Einnahme aus Versehen ist ein klassischer, lebensbedrohlicher Fehler mit Knochenmarkdepression. Folsäure wird etwa 24 Stunden nach Methotrexat gegeben und senkt Schleimhaut- und Leberprobleme.",
    "id": 891
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Unter Methotrexat erhält ein Patient wegen einer Harnwegsinfektion Cotrimoxazol. Warum ist diese Kombination gefährlich?",
    "options": {
      "A": "Cotrimoxazol steigert die Ausscheidung von Methotrexat, sodass die Wirkung ausbleibt",
      "B": "Die Kombination führt zu einer gefährlichen Hyperkaliämie durch Aldosteronantagonismus",
      "C": "Cotrimoxazol hemmt die Leber und führt zu einer starken Blutdrucksteigerung",
      "D": "Beide Wirkstoffe hemmen die Folsäuresynthese, es droht eine schwere Panzytopenie"
    },
    "answer": "D",
    "explanation": "Trimethoprim hemmt wie Methotrexat die Dihydrofolatreduktase. Zusätzlich verringert es die renale Ausscheidung von Methotrexat. Die Folge kann eine schwere Knochenmarktoxizität sein, die Kombination ist zu vermeiden.",
    "id": 892
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine 74-jährige Patientin, 58 kg, Kreatinin 1,3 mg/dl. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault (Frauen mit Faktor 0,85)?",
    "options": {
      "A": "Etwa 35 ml/min",
      "B": "Etwa 23 ml/min",
      "C": "Etwa 52 ml/min",
      "D": "Etwa 74 ml/min"
    },
    "answer": "A",
    "explanation": "Berechnung: (140 minus 74) mal 58, geteilt durch (72 mal 1,3), ergibt 3828 geteilt durch 93,6, also etwa 40,9. Mit dem Faktor 0,85 für Frauen ergeben sich rund 35 ml/min. Ohne den Faktor würde man die Nierenfunktion überschätzen.",
    "id": 893
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein 70-jähriger Mann, 70 kg, Serumkreatinin 1,4 mg/dl. Welche Kreatinin-Clearance ergibt sich nach Cockcroft-Gault?",
    "options": {
      "A": "Etwa 98 ml/min",
      "B": "Etwa 70 ml/min",
      "C": "Etwa 49 ml/min",
      "D": "Etwa 35 ml/min"
    },
    "answer": "C",
    "explanation": "Berechnung: (140 minus 70) mal 70 geteilt durch (72 mal 1,4) ergibt 4900 geteilt durch 100,8, also rund 48,6 ml/min. Für Männer entfällt der Korrekturfaktor.",
    "id": 894
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin mit Diabetes mellitus Typ 2 hat eine eGFR von 25 ml/min/1,73 m². Wie ist Metformin zu bewerten?",
    "options": {
      "A": "Metformin kann in voller Dosis weitergegeben werden, da es nicht renal ausgeschieden wird",
      "B": "Metformin ist kontraindiziert, weil das Laktatazidose-Risiko ansteigt",
      "C": "Metformin ist erst ab einer eGFR unter 5 ml/min ein Problem",
      "D": "Metformin wird auf die Hälfte reduziert und zusätzlich mit Kalium kombiniert"
    },
    "answer": "B",
    "explanation": "Metformin wird renal eliminiert. Unter einer eGFR von 30 ml/min ist es kontraindiziert, zwischen 30 und 45 wird die Dosis reduziert und kein Neubeginn empfohlen. Eine Akkumulation begünstigt die Laktatazidose.",
    "id": 895
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Ramipril und Spironolacton erhält zusätzlich Trimethoprim. Das Kalium beträgt 6,8 mmol/l, im EKG zeigen sich hohe, spitze T-Wellen. Welche Maßnahme kommt zuerst?",
    "options": {
      "A": "Calciumgluconat intravenös zur Membranstabilisierung des Herzens",
      "B": "Furosemid-Gabe in Tablettenform und Kontrolle am nächsten Tag",
      "C": "Kaliumreiche Infusion, um die Herzzellen vor dem Kaliumverlust zu schützen",
      "D": "Digoxin intravenös zur Senkung der Frequenz"
    },
    "answer": "A",
    "explanation": "Bei Hyperkaliämie mit EKG-Veränderungen wird zuerst Calcium gegeben, um die Erregbarkeit des Myokards zu stabilisieren. Danach folgen Insulin mit Glukose und Salbutamol zur Verlagerung nach intrazellulär sowie Maßnahmen zur Ausscheidung. Die auslösenden Medikamente werden pausiert.",
    "id": 896
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein 76-jähriger Patient nimmt Ramipril, Hydrochlorothiazid und wegen Rückenschmerzen regelmäßig Ibuprofen. Worauf ist die Kombination besonders gefährdet?",
    "options": {
      "A": "Auf ein Serotoninsyndrom durch Hemmung der Wiederaufnahme",
      "B": "Auf ein akutes Nierenversagen, bekannt als Triple Whammy",
      "C": "Auf eine Leberzirrhose durch kumulative Lebertoxizität",
      "D": "Auf eine Hypoglykämie durch verstärkte Insulinwirkung"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer senken den Druck im Vas efferens, Diuretika das Volumen, NSAR verengen das Vas afferens. Zusammen kann der glomeruläre Filtrationsdruck zusammenbrechen. Die Kombination wird als Triple Whammy bezeichnet.",
    "id": 897
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Nach dem Absetzen eines ACE-Hemmers soll auf Sacubitril/Valsartan umgestellt werden. Welcher Abstand ist einzuhalten?",
    "options": {
      "A": "Kein Abstand, weil beide Substanzen sich ergänzen",
      "B": "Mindestens 14 Tage, weil dann der ACE-Hemmer abgebaut ist",
      "C": "Mindestens 6 Stunden, weil dann der ACE-Hemmer abgebaut ist",
      "D": "Mindestens 36 Stunden, wegen des Risikos eines Angioödems"
    },
    "answer": "D",
    "explanation": "Die gleichzeitige Gabe von ACE-Hemmer und Neprilysinhemmer erhöht das Angioödemrisiko. Daher muss die letzte ACE-Hemmer-Dosis mindestens 36 Stunden zurückliegen.",
    "id": 898
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein 72-jähriger Patient nimmt Citalopram 40 mg wegen einer Depression. Was ist aus Sicht der Arzneimittelsicherheit zu beachten?",
    "options": {
      "A": "Citalopram verlängert dosisabhängig die QT-Zeit",
      "B": "Citalopram verkürzt die QT-Zeit und darf deshalb mit Antiarrhythmika kombiniert werden",
      "C": "Citalopram verlängert die QT-Zeit bei Kindern, ältere Patienten sind nicht betroffen",
      "D": "Citalopram hat keinen Einfluss auf das EKG, deshalb ist die Dosis frei wählbar"
    },
    "answer": "A",
    "explanation": "Citalopram und Escitalopram verlängern dosisabhängig das QT-Intervall. Bei Patienten über 65 Jahren beträgt die empfohlene Höchstdosis 20 mg täglich. Zusätzliche QT-verlängernde Medikamente oder Elektrolytstörungen erhöhen das Risiko.",
    "id": 899
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Konstellation erhöht das Risiko für Torsade-de-pointes-Tachykardien am stärksten?",
    "options": {
      "A": "Hohe Magnesiumspiegel, Hypercalcämie und Gabe von Metformin",
      "B": "Männliches Geschlecht, Hyperkaliämie und Gabe von Paracetamol",
      "C": "Normale Elektrolyte, Tachykardie und Gabe von Pantoprazol",
      "D": "Weibliches Geschlecht, Hypokaliämie, Hypomagnesiämie und Gabe von Haloperidol mit Moxifloxacin"
    },
    "answer": "D",
    "explanation": "Hypokaliämie, Hypomagnesiämie, Bradykardie, weibliches Geschlecht und mehrere QT-verlängernde Substanzen wie Haloperidol, Moxifloxacin, Ondansetron oder Makrolide erhöhen das Risiko. Elektrolyte sollten vor einer Therapie ausgeglichen sein.",
    "id": 900
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Im Monitor zeigt sich eine polymorphe Kammertachykardie vom Typ Torsade de pointes bei einem hämodynamisch stabilen Patienten mit QTc 560 ms. Welche Akuttherapie ist angezeigt?",
    "options": {
      "A": "Sotalol intravenös zur Frequenzkontrolle bei dem tachykarden Rhythmus mit langem QT",
      "B": "Amiodaron als Kurzinfusion zur Verlängerung der Repolarisation",
      "C": "Kalium-Restriktion und Gabe von Procainamid",
      "D": "Magnesiumsulfat 2 g intravenös und Absetzen QT-verlängernder Substanzen"
    },
    "answer": "D",
    "explanation": "Bei Torsade de pointes wird Magnesium intravenös gegeben, auslösende Medikamente werden abgesetzt, Kalium wird ausgeglichen. Antiarrhythmika, die die QT-Zeit verlängern, wie Amiodaron oder Sotalol, verschlimmern die Situation.",
    "id": 901
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Sertralin erhält wegen eines Infekts Linezolid. Wenige Stunden später treten Unruhe, Tremor, Schwitzen und Fieber auf. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Eine Digitalisintoxikation durch Interaktion von Linezolid mit Sertralin",
      "B": "Ein Serotoninsyndrom durch die schwache MAO-Hemmung von Linezolid",
      "C": "Eine Linezolid-Allergie vom Soforttyp mit Urtikaria",
      "D": "Eine Hypoglykämie wegen verminderter Insulinclearance"
    },
    "answer": "B",
    "explanation": "Linezolid hemmt reversibel die Monoaminoxidase und kann zusammen mit serotonergen Substanzen ein Serotoninsyndrom auslösen. Typisch sind Tremor, Hyperreflexie, Klonus, Schwitzen und Fieber.",
    "id": 902
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Kombination ist wegen des Risikos eines Serotoninsyndroms besonders kritisch?",
    "options": {
      "A": "Citalopram mit Ibuprofen",
      "B": "Mirtazapin mit Paracetamol",
      "C": "Venlafaxin mit Pantoprazol",
      "D": "Fluoxetin mit Tramadol"
    },
    "answer": "D",
    "explanation": "Tramadol wirkt zusätzlich serotonerg und noradrenerg. Zusammen mit Fluoxetin kann ein Serotoninsyndrom auftreten. Fluoxetin hemmt außerdem CYP2D6, sodass die Aktivierung von Tramadol gestört ist und die Schmerzwirkung nachlässt.",
    "id": 903
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Warum wirkt Clopidogrel bei einem Patienten unter Omeprazol möglicherweise schlechter?",
    "options": {
      "A": "Omeprazol beschleunigt die renale Ausscheidung des aktiven Metaboliten von Clopidogrel",
      "B": "Omeprazol hemmt CYP2C19, das für die Aktivierung der Vorstufe Clopidogrel nötig ist",
      "C": "Omeprazol verdrängt Clopidogrel deutlich aus der Eiweißbindung",
      "D": "Omeprazol bindet Clopidogrel im Darm und verhindert die Aufnahme"
    },
    "answer": "B",
    "explanation": "Clopidogrel ist ein Prodrug und wird über CYP2C19 aktiviert. Omeprazol und Esomeprazol hemmen dieses Enzym und können die thrombozytenhemmende Wirkung abschwächen. Pantoprazol hat dieses Problem kaum.",
    "id": 904
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Epilepsie nimmt Carbamazepin und soll wegen Vorhofflimmern antikoaguliert werden. Was trifft zu?",
    "options": {
      "A": "Carbamazepin hebt die Wirkung von Phenprocoumon auf",
      "B": "Carbamazepin induziert CYP3A4 und P-Glykoprotein",
      "C": "Carbamazepin hemmt die Leber und verstärkt die Wirkung aller DOAK",
      "D": "Carbamazepin verändert die Wirkung von DOAK nicht, da es renal eliminiert wird"
    },
    "answer": "B",
    "explanation": "Starke Induktoren wie Carbamazepin, Phenytoin, Rifampicin und Johanniskraut senken die Spiegel von Rivaroxaban, Apixaban, Edoxaban und Dabigatran. Eine Kombination wird nicht empfohlen oder erfordert eine Alternative.",
    "id": 905
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin nimmt Johanniskraut-Präparate. Welche Auswirkung ist bei oralen Kontrazeptiva und Ciclosporin zu erwarten?",
    "options": {
      "A": "Die Spiegel sinken durch Enzyminduktion, es drohen Empfängnis und Transplantatabstoßung",
      "B": "Die Spiegel steigen, weil Johanniskraut die Ausscheidung über die Nieren deutlich blockiert",
      "C": "Die Spiegel bleiben gleich, da Johanniskraut als pflanzlich harmlos gilt",
      "D": "Die Spiegel steigen durch Enzymhemmung, es drohen Übelkeit und Leberschäden"
    },
    "answer": "A",
    "explanation": "Johanniskraut induziert CYP3A4 und P-Glykoprotein. Dadurch werden zahlreiche Medikamente schneller abgebaut, darunter Kontrazeptiva, Ciclosporin, Phenprocoumon und DOAK. Gleichzeitig kann es zu einem Serotoninsyndrom mit SSRI kommen.",
    "id": 906
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Gicht und einem Zustand nach Nierentransplantation nimmt Azathioprin. Allopurinol wird neu angesetzt. Welche Anpassung ist notwendig?",
    "options": {
      "A": "Beide Medikamente werden unverändert gegeben, da sie sich nicht beeinflussen",
      "B": "Allopurinol wird bei Azathioprin als Infusion über 24 Stunden verabreicht",
      "C": "Die Azathioprindosis wird verdoppelt, da Allopurinol den Abbau beschleunigt",
      "D": "Die Azathioprindosis wird auf etwa ein Viertel bis ein Drittel reduziert"
    },
    "answer": "D",
    "explanation": "Allopurinol hemmt die Xanthinoxidase, die Azathioprin und 6-Mercaptopurin abbaut. Die Toxizität mit Knochenmarkdepression steigt stark an, daher wird die Dosis auf etwa 25 bis 33 Prozent reduziert.",
    "id": 907
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Lithium erhält wegen Bluthochdruck Hydrochlorothiazid. Was ist zu erwarten?",
    "options": {
      "A": "Der Lithiumspiegel bleibt gleich, da Thiazide ohne Wirkung auf Lithium sind",
      "B": "Es entsteht eine Hypoglykämie, die mit Glukose zu behandeln ist",
      "C": "Der Lithiumspiegel sinkt, weil mehr Wasser ausgeschieden wird",
      "D": "Der Lithiumspiegel steigt, weil die renale Elimination sinkt"
    },
    "answer": "D",
    "explanation": "Thiazide, ACE-Hemmer, Sartane und NSAR vermindern die renale Lithiumausscheidung. Der Spiegel steigt, Tremor, Ataxie, Erbrechen und Verwirrtheit können folgen. Spiegelkontrollen sind nötig.",
    "id": 908
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit COPD nimmt Theophyllin. Wegen einer Pneumonie erhält er Ciprofloxacin. Welche Komplikation droht?",
    "options": {
      "A": "Eine Abschwächung der Bronchodilatation durch beschleunigten Abbau des Theophyllins in der Leber",
      "B": "Eine Hyperkaliämie durch Hemmung der Aldosteronwirkung",
      "C": "Eine Theophyllinintoxikation mit Tachykardie und Krampfanfällen durch CYP1A2-Hemmung",
      "D": "Eine Methämoglobinämie durch oxidative Schädigung"
    },
    "answer": "C",
    "explanation": "Ciprofloxacin hemmt CYP1A2 und verlangsamt den Abbau von Theophyllin. Der Spiegel steigt, was Übelkeit, Tachykardie und Krampfanfälle verursachen kann. Theophyllin hat eine enge therapeutische Breite.",
    "id": 909
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Wie wird Ciprofloxacin bei einem Patienten gegeben, der außerdem ein calciumhaltiges Antazidum nimmt?",
    "options": {
      "A": "Ciprofloxacin direkt nach dem Antazidum, damit der pH-Wert steigt",
      "B": "Ciprofloxacin gemeinsam mit dem Antazidum, damit der Magen geschützt wird",
      "C": "Ciprofloxacin etwa zwei Stunden vor dem Antazidum",
      "D": "Das Antazidum entfällt, weil Calcium Ciprofloxacin im Magen zerstört"
    },
    "answer": "C",
    "explanation": "Zwei- und dreiwertige Kationen wie Calcium, Magnesium, Aluminium und Eisen binden Fluorchinolone im Darm und vermindern die Resorption. Ein zeitlicher Abstand von mehreren Stunden löst das Problem.",
    "id": 910
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Warum ist die Kombination aus Sildenafil und Nitroglycerin kontraindiziert?",
    "options": {
      "A": "Beide Medikamente hemmen die Thrombozytenaggregation und verursachen Blutungen",
      "B": "Die Kombination führt zu einer Hyperkaliämie durch Hemmung der Niere",
      "C": "Beide führen zu einer additiven Vasodilatation mit schwerer Hypotonie",
      "D": "Sildenafil beschleunigt den Abbau von Nitroglycerin und hebt die Wirkung auf"
    },
    "answer": "C",
    "explanation": "PDE-5-Hemmer verstärken über cGMP die Wirkung von Nitraten. Es droht ein massiver Blutdruckabfall mit Synkope oder Myokardinfarkt. Nach Sildenafil sollten Nitrate mindestens 24 Stunden vermieden werden.",
    "id": 911
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Herzinsuffizienz nimmt Metoprolol und erhält zusätzlich Verapamil gegen Tachyarrhythmie. Was ist zu befürchten?",
    "options": {
      "A": "Eine schwere Hyponatriämie durch Wasserretention",
      "B": "Eine starke Tachykardie durch gegenseitige Verdrängung am Beta-Rezeptor der Herzmuskelzelle",
      "C": "Eine Hyperglykämie durch Hemmung der Insulinfreisetzung",
      "D": "Ausgeprägte Bradykardie und AV-Blockierung durch additive negativ dromotrope Wirkung"
    },
    "answer": "D",
    "explanation": "Beta-Blocker und Nicht-Dihydropyridin-Calciumantagonisten wie Verapamil und Diltiazem hemmen beide den AV-Knoten und die Kontraktilität. Die Kombination kann zu Bradykardie, AV-Block und Herzinsuffizienz führen.",
    "id": 912
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Phenprocoumon erhält Fluconazol gegen Mykose. Was ist zu erwarten?",
    "options": {
      "A": "Der INR sinkt durch Enzyminduktion, es besteht Thrombosegefahr",
      "B": "Der INR steigt durch Hemmung von CYP2C9",
      "C": "Der INR bleibt gleich, da Azole nicht mit Cumarinen reagieren",
      "D": "Der INR schwankt unvorhersehbar, aber vor allem bei Kindern"
    },
    "answer": "B",
    "explanation": "Phenprocoumon wird teilweise über CYP2C9 abgebaut. Fluconazol, Amiodaron, Metronidazol und Cotrimoxazol hemmen dieses Enzym und erhöhen den INR. Kontrollen und Dosisreduktion sind notwendig.",
    "id": 913
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Der INR eines Patienten unter Phenprocoumon beträgt 7,5 ohne Blutungszeichen. Welches Vorgehen ist angemessen?",
    "options": {
      "A": "Sofort PPSB und Frischplasma geben, auch ohne Blutung",
      "B": "Heparin intravenös ansetzen, um die Gerinnung zu normalisieren",
      "C": "Phenprocoumon unverändert weitergeben und den INR erst in einem Monat wieder kontrollieren",
      "D": "Phenprocoumon pausieren, orales Vitamin K erwägen und den INR engmaschig kontrollieren"
    },
    "answer": "D",
    "explanation": "Bei stark erhöhtem INR ohne Blutung genügen Pausieren und gegebenenfalls niedrig dosiertes Vitamin K. PPSB mit Vitamin K ist für schwere Blutungen reserviert. Weitere Antikoagulation würde das Risiko erhöhen.",
    "id": 914
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Aussage zu Phenprocoumon trifft zu?",
    "options": {
      "A": "Die Halbwertszeit beträgt etwa 12 Stunden, der Effekt endet am Folgetag",
      "B": "Es wird überwiegend renal ausgeschieden und bei Niereninsuffizienz gemieden",
      "C": "Die Wirkung setzt sofort ein, daher ist keine Überbrückung nötig",
      "D": "Die Halbwertszeit liegt bei etwa 6 Tagen"
    },
    "answer": "D",
    "explanation": "Phenprocoumon hat eine Halbwertszeit von etwa 150 Stunden. Die Wirkung setzt verzögert ein, bei Beginn kann eine Überbrückung mit Heparin erforderlich sein, und sie klingt nach Absetzen über Tage ab.",
    "id": 915
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine 64-jährige Patientin nimmt Simvastatin 40 mg und Amlodipin 10 mg. Was ist aus Sicht der Sicherheit zu beachten?",
    "options": {
      "A": "Die Kombination ist harmlos, da Amlodipin keinen Einfluss auf Simvastatin hat",
      "B": "Die Amlodipindosis muss halbiert werden, damit Simvastatin besser wirkt",
      "C": "Simvastatin sollte auf 80 mg erhöht werden, um die Wirkung zu sichern",
      "D": "Die Simvastatindosis sollte in Kombination mit Amlodipin 20 mg pro Tag nicht überschreiten"
    },
    "answer": "D",
    "explanation": "Amlodipin erhöht die Simvastatinexposition. Für die Kombination gilt eine Höchstdosis von 20 mg Simvastatin pro Tag. Alternativen wie Pravastatin oder Rosuvastatin, die weniger über CYP3A4 laufen, kommen in Frage.",
    "id": 916
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welches Statin wird kaum über CYP3A4 metabolisiert und eignet sich daher besonders bei einer Therapie mit Clarithromycin oder Diltiazem?",
    "options": {
      "A": "Lovastatin",
      "B": "Simvastatin",
      "C": "Pravastatin",
      "D": "Atorvastatin"
    },
    "answer": "C",
    "explanation": "Pravastatin und Rosuvastatin werden kaum über CYP3A4 verstoffwechselt, daher ist das Interaktionsrisiko geringer. Simvastatin, Lovastatin und Atorvastatin sind CYP3A4-Substrate.",
    "id": 917
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Heparin-Perfusor enthält 25.000 IE Heparin in 50 ml Lösung. Ordiniert sind 1.000 IE pro Stunde. Mit welcher Laufrate wird der Perfusor eingestellt?",
    "options": {
      "A": "5 ml pro Stunde",
      "B": "2 ml pro Stunde",
      "C": "0,5 ml pro Stunde",
      "D": "20 ml pro Stunde"
    },
    "answer": "B",
    "explanation": "Die Konzentration beträgt 25.000 IE geteilt durch 50 ml, also 500 IE/ml. Für 1.000 IE pro Stunde werden daher 2 ml pro Stunde benötigt. Eine falsche Einheit führt hier schnell zu einer zehnfachen Abweichung.",
    "id": 918
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Noradrenalin-Perfusor enthält 5 mg in 50 ml. Ein 80 kg schwerer Patient soll 0,1 µg/kg/min erhalten. Welche Laufrate ist korrekt?",
    "options": {
      "A": "48 ml pro Stunde",
      "B": "0,48 ml pro Stunde",
      "C": "4,8 ml pro Stunde",
      "D": "8 ml pro Stunde"
    },
    "answer": "C",
    "explanation": "5 mg in 50 ml entsprechen 100 µg/ml. Dosis: 0,1 mal 80 gleich 8 µg/min, also 480 µg/h. Geteilt durch 100 µg/ml ergibt sich 4,8 ml/h.",
    "id": 919
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Menge Wirkstoff enthalten 5 ml einer 2-prozentigen Lidocainlösung?",
    "options": {
      "A": "100 mg",
      "B": "20 mg",
      "C": "1000 mg",
      "D": "10 mg"
    },
    "answer": "A",
    "explanation": "Eine 2-prozentige Lösung enthält 20 mg pro ml. Bei 5 ml ergeben sich 100 mg. Die Prozentangabe bezieht sich auf Gramm pro 100 ml.",
    "id": 920
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient soll 125 µg Digoxin erhalten. Die Tablette enthält 0,25 mg. Wie viele Tabletten sind zu geben?",
    "options": {
      "A": "Eine ganze Tablette",
      "B": "Ein Viertel einer Tablette",
      "C": "Eine halbe Tablette",
      "D": "Zwei Tabletten"
    },
    "answer": "C",
    "explanation": "125 µg entsprechen 0,125 mg und damit der Hälfte von 0,25 mg. Beim Umrechnen von Mikrogramm in Milligramm wird durch 1000 geteilt.",
    "id": 921
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Adrenalin 1:10.000 ist eine Lösung mit welcher Konzentration?",
    "options": {
      "A": "0,1 mg pro ml",
      "B": "1 mg pro ml",
      "C": "0,01 mg pro ml",
      "D": "10 mg pro ml"
    },
    "answer": "A",
    "explanation": "Verhältnis 1:10.000 bedeutet 1 g in 10.000 ml, also 0,1 mg/ml. Die Lösung 1:1.000 enthält 1 mg/ml. Verwechslungen führen zu zehnfacher Über- oder Unterdosierung.",
    "id": 922
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Infusion von 1000 ml soll über 8 Stunden laufen. Das Infusionsbesteck liefert 20 Tropfen pro ml. Wie viele Tropfen pro Minute sind einzustellen?",
    "options": {
      "A": "Etwa 42 Tropfen pro Minute",
      "B": "Etwa 125 Tropfen pro Minute",
      "C": "Etwa 21 Tropfen pro Minute",
      "D": "Etwa 83 Tropfen pro Minute"
    },
    "answer": "A",
    "explanation": "1000 ml in 8 Stunden entsprechen 125 ml/h. Multipliziert mit 20 ergibt sich 2500 Tropfen pro Stunde, geteilt durch 60 etwa 41,7 Tropfen pro Minute.",
    "id": 923
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Erwachsener wiegt 45 kg und soll Paracetamol intravenös erhalten. Welche Einzeldosis entspricht der üblichen Dosierung von 15 mg/kg?",
    "options": {
      "A": "1350 mg",
      "B": "1000 mg",
      "C": "675 mg",
      "D": "450 mg"
    },
    "answer": "C",
    "explanation": "Bei Erwachsenen unter 50 kg gilt eine Einzeldosis von 15 mg/kg, hier also 15 mal 45 gleich 675 mg. Die feste Dosis von 1 g ist ab 50 kg vorgesehen. Die Tageshöchstdosis liegt bei 60 mg/kg.",
    "id": 924
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Tageshöchstdosis von Paracetamol gilt bei einem Erwachsenen mit einem Gewicht von über 50 kg ohne Risikofaktoren?",
    "options": {
      "A": "8 g, verteilt auf zwei Einzeldosen im Abstand von 12 Stunden",
      "B": "4 g, verteilt auf mehrere Einzeldosen im Abstand von mindestens 6 Stunden",
      "C": "2 g, verteilt auf eine Einzeldosis am Abend",
      "D": "6 g, verteilt auf mehrere Einzeldosen im Abstand von 4 Stunden bei normaler Leberfunktion"
    },
    "answer": "B",
    "explanation": "Die maximale Tagesdosis beträgt 4 g, bei Risikofaktoren wie Leberschädigung, Alkoholabusus oder Mangelernährung wird sie reduziert. Höhere Dosen führen zu Leberschäden.",
    "id": 925
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Wie viel Metamizol ist als Einzeldosis und als Tageshöchstmenge bei Erwachsenen üblich?",
    "options": {
      "A": "Bis 100 mg pro Einzeldosis und bis 400 mg pro Tag",
      "B": "Bis 2 g pro Einzeldosis und bis 10 g pro Tag",
      "C": "Bis 1 g pro Einzeldosis und bis 4 g pro Tag",
      "D": "Bis 5 g pro Einzeldosis und bis 20 g pro Tag"
    },
    "answer": "C",
    "explanation": "Metamizol wird bis 1 g als Einzeldosis und bis 4 g pro Tag eingesetzt. Bei Fieber, Halsschmerzen oder Mundschleimhautläsionen sollte wegen der seltenen Agranulozytose an Absetzen und Blutbild gedacht werden.",
    "id": 926
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Aussage zur Äquivalenzdosis von Glukokortikoiden ist richtig?",
    "options": {
      "A": "5 mg Prednisolon entsprechen ungefähr 100 mg Hydrocortison und ungefähr 10 mg Dexamethason",
      "B": "5 mg Prednisolon entsprechen etwa 20 mg Hydrocortison und etwa 0,75 mg Dexamethason",
      "C": "5 mg Prednisolon entsprechen etwa 1 mg Hydrocortison und etwa 20 mg Dexamethason",
      "D": "5 mg Prednisolon entsprechen etwa 5 mg Hydrocortison und etwa 5 mg Dexamethason"
    },
    "answer": "B",
    "explanation": "Dexamethason ist etwa 25 bis 30 mal stärker glukokortikoid wirksam als Hydrocortison, Prednisolon etwa viermal. Daher entsprechen 5 mg Prednisolon etwa 20 mg Hydrocortison.",
    "id": 927
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein 79-jähriger Patient, 62 kg, Kreatinin-Clearance 22 ml/min, erhält Enoxaparin zur Therapie einer tiefen Beinvenenthrombose. Was ist zu beachten?",
    "options": {
      "A": "Bei Clearance unter 30 ml/min wird auf 1 mg/kg einmal täglich reduziert und die Anti-Xa-Aktivität kontrolliert",
      "B": "Die Dosis wird auf 2 mg/kg zweimal täglich verdoppelt, da die Elimination steigt",
      "C": "Enoxaparin wird durch Aspirin ersetzt, weil niedermolekulare Heparine bei Niereninsuffizienz tabu sind",
      "D": "Die Dosis bleibt bei 1 mg/kg zweimal täglich, weil Enoxaparin hepatisch abgebaut wird"
    },
    "answer": "A",
    "explanation": "Niedermolekulare Heparine werden renal eliminiert und kumulieren bei einer Clearance unter 30 ml/min. Die therapeutische Dosis wird einmal täglich gegeben, alternativ wird unfraktioniertes Heparin gewählt.",
    "id": 928
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Fünf Tage nach Beginn einer Heparintherapie fällt die Thrombozytenzahl von 280 auf 90 Giga/l ab, zusätzlich zeigt sich eine neue Thrombose. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Heparin absetzen, HIT-Diagnostik veranlassen und auf Argatroban oder Danaparoid umstellen",
      "B": "Thrombozytenkonzentrate geben und Heparin unverändert fortführen",
      "C": "Auf Phenprocoumon umstellen und gleichzeitig Heparin als Brücke belassen",
      "D": "Heparindosis erhöhen, weil die Thrombose Folge der Unterdosierung ist"
    },
    "answer": "A",
    "explanation": "Ein Thrombozytenabfall um mehr als 50 Prozent zwischen Tag 5 und 14 mit Thrombose spricht für eine Heparin-induzierte Thrombozytopenie Typ II. Jede Heparingabe wird gestoppt und ein nicht heparinbasiertes Antikoagulans eingesetzt. Thrombozytengaben und Cumarin sind zunächst nicht angezeigt.",
    "id": 929
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Diabetes nimmt Insulin und den Beta-Blocker Propranolol. Welche Besonderheit ist zu bedenken?",
    "options": {
      "A": "Warnzeichen einer Hypoglykämie wie Tachykardie und Zittern können abgeschwächt sein",
      "B": "Die Hypoglykämie wird verstärkt wahrgenommen, weil der Puls ansteigt",
      "C": "Die Insulinwirkung entfällt, da Beta-Blocker das Insulin binden",
      "D": "Der Blutzucker steigt, weil Propranolol die Wirkung des Insulins teilweise neutralisiert"
    },
    "answer": "A",
    "explanation": "Nichtselektive Beta-Blocker können adrenerge Warnzeichen der Hypoglykämie unterdrücken. Das Schwitzen bleibt oft erhalten. Beta-1-selektive Substanzen sind weniger problematisch. Patienten sollten darüber aufgeklärt werden.",
    "id": 930
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient nimmt Atorvastatin und soll wegen einer Hypertriglyzeridämie zusätzlich Gemfibrozil erhalten. Welches Risiko steht im Vordergrund?",
    "options": {
      "A": "Eine Hypoglykämie durch Hemmung der Gluconeogenese",
      "B": "Myopathie bis Rhabdomyolyse",
      "C": "Eine Hyperkaliämie durch Aldosteronantagonismus",
      "D": "Eine Verlängerung der QT-Zeit mit Torsade-Risiko"
    },
    "answer": "B",
    "explanation": "Gemfibrozil erhöht die Spiegel mehrerer Statine und steigert das Risiko für Myopathie. Bei Fibraten gilt Fenofibrat als weniger problematisch in der Kombination.",
    "id": 931
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Levothyroxin nimmt morgens zusammen mit dem Medikament ein Calcium- und Eisenpräparat. Welcher Rat ist richtig?",
    "options": {
      "A": "Levothyroxin nüchtern einnehmen und mindestens 4 Stunden Abstand zu Calcium und Eisen halten",
      "B": "Die Präparate gemeinsam zum Frühstück, damit die Compliance steigt",
      "C": "Levothyroxin mit Milch einnehmen, um die Aufnahme zu steigern",
      "D": "Calcium und Eisen eine halbe Stunde vor Levothyroxin geben"
    },
    "answer": "A",
    "explanation": "Calcium, Eisen, Aluminiumsalze und Protonenpumpenhemmer vermindern die Resorption von Levothyroxin. Es soll nüchtern etwa 30 bis 60 Minuten vor dem Frühstück eingenommen werden, andere Präparate mit mehreren Stunden Abstand.",
    "id": 932
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Aussage zur Kombination von Ibuprofen und niedrig dosierter Acetylsalicylsäure zur Herzprophylaxe trifft zu?",
    "options": {
      "A": "Ibuprofen wandelt ASS in einen inaktiven Metaboliten in der Niere um",
      "B": "Ibuprofen verstärkt die Wirkung von ASS und senkt dadurch das Blutungsrisiko",
      "C": "Ibuprofen kann die thrombozytenhemmende Wirkung von ASS abschwächen, wenn es regelmäßig gegeben wird",
      "D": "Ibuprofen hat keinen Einfluss, da beide die Thrombozyten identisch hemmen"
    },
    "answer": "C",
    "explanation": "Ibuprofen besetzt die Cyclooxygenase-Bindungsstelle und kann den irreversiblen Effekt von ASS verhindern. Daher sollte bei Bedarf ein anderes Analgetikum, etwa Paracetamol, gewählt oder ein zeitlicher Abstand eingehalten werden.",
    "id": 933
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient, 83 Jahre, 59 kg, Kreatinin 1,0 mg/dl, nimmt Dabigatran und soll zusätzlich Verapamil erhalten. Welche Anpassung ist laut Zulassung angezeigt?",
    "options": {
      "A": "Dabigatran absetzen und Phenprocoumon ohne INR-Kontrolle beginnen",
      "B": "Dabigatran auf 150 mg einmal täglich umstellen und Verapamil gleichzeitig geben",
      "C": "Dabigatran auf 300 mg zweimal täglich erhöhen, weil die Nierenfunktion normal ist",
      "D": "Dabigatran auf 110 mg zweimal täglich reduzieren"
    },
    "answer": "D",
    "explanation": "Bei Patienten ab 80 Jahren oder bei gleichzeitiger Gabe von Verapamil wird die Dosis auf 110 mg zweimal täglich reduziert. Verapamil hemmt das P-Glykoprotein und erhöht die Dabigatranspiegel.",
    "id": 934
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Vorhofflimmern, 64 kg, Kreatinin-Clearance 40 ml/min, soll Edoxaban erhalten. Welche Dosis ist zugelassen?",
    "options": {
      "A": "60 mg einmal täglich, da die Clearance über 30 ml/min und das Gewicht über 60 kg liegt",
      "B": "30 mg einmal täglich, da die Clearance zwischen 15 und 50 ml/min liegt",
      "C": "90 mg einmal täglich, da dies die Aufsättigung ist",
      "D": "15 mg zweimal täglich, da das Gewicht über 60 kg liegt"
    },
    "answer": "B",
    "explanation": "Edoxaban wird bei einer Clearance von 15 bis 50 ml/min, bei einem Körpergewicht bis 60 kg oder bei bestimmten P-Glykoprotein-Hemmern auf 30 mg einmal täglich reduziert. Sonst gelten 60 mg.",
    "id": 935
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin unter Codein-haltigem Hustensaft nimmt zusätzlich Paroxetin. Wie ist die Kombination zu bewerten?",
    "options": {
      "A": "Paroxetin induziert CYP2D6, daher entsteht übermäßig viel Morphin mit Atemdepression",
      "B": "Paroxetin hemmt CYP2D6, daher wird Codein kaum zu Morphin aktiviert und die Wirkung bleibt schwach",
      "C": "Paroxetin und Codein konkurrieren um die renale Ausscheidung ohne weitere Folgen",
      "D": "Paroxetin hebt die Wirkung von Codein an den Opioidrezeptoren deutlich auf"
    },
    "answer": "B",
    "explanation": "Codein ist ein Prodrug und wird über CYP2D6 zu Morphin aktiviert. Starke CYP2D6-Hemmer wie Paroxetin und Fluoxetin verringern die Analgesie. Bei ultraschnellen Metabolisierern besteht umgekehrt das Risiko einer Überdosierung.",
    "id": 936
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welches Medikament erhöht bei Patienten unter Colchicin besonders das Risiko einer Colchicintoxizität?",
    "options": {
      "A": "Pantoprazol als Protonenpumpenhemmer",
      "B": "Clarithromycin als Hemmer von CYP3A4 und P-Glykoprotein",
      "C": "Levothyroxin als Schilddrüsenhormon",
      "D": "Metformin als Biguanid"
    },
    "answer": "B",
    "explanation": "Colchicin hat eine geringe therapeutische Breite und wird über CYP3A4 und P-Glykoprotein eliminiert. Makrolide, Ciclosporin und Azole erhöhen den Spiegel, es drohen Durchfall, Knochenmarkdepression und Multiorganversagen.",
    "id": 937
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Tacrolimus nach Nierentransplantation trinkt täglich Grapefruitsaft. Was ist die Folge?",
    "options": {
      "A": "Der Spiegel schwankt bei gleichzeitiger Einnahme von Alkohol",
      "B": "Der Tacrolimusspiegel sinkt, es droht eine Abstoßungsreaktion durch Wirkverlust",
      "C": "Der Tacrolimusspiegel bleibt gleich, da Fruchtsäfte nicht wirken",
      "D": "Der Tacrolimusspiegel steigt durch Hemmung der intestinalen CYP3A4"
    },
    "answer": "D",
    "explanation": "Grapefruitsaft hemmt CYP3A4 im Darm und erhöht die Bioverfügbarkeit zahlreicher Substrate wie Tacrolimus, Ciclosporin und Simvastatin. Bei Immunsuppressiva sollte der Konsum vermieden werden.",
    "id": 938
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Amiodaron erhält zusätzlich Simvastatin 80 mg. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Die Simvastatindosis auf 160 mg steigern, um den LDL-Wert zu senken",
      "B": "Beide Substanzen zusammen vor dem Schlafen einnehmen",
      "C": "Die Simvastatindosis auf höchstens 20 mg begrenzen oder ein anderes Statin wählen",
      "D": "Die Amiodarondosis verdoppeln, damit die Wirkung des Statins wieder deutlich ansteigt und stabil bleibt"
    },
    "answer": "C",
    "explanation": "Amiodaron hemmt CYP3A4 und erhöht die Simvastatinspiegel. Für die Kombination wird eine Höchstdosis von 20 mg Simvastatin pro Tag empfohlen, Alternativen sind Pravastatin oder Rosuvastatin.",
    "id": 939
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Niereninsuffizienz (eGFR 28) soll wegen einer Gichtattacke Ibuprofen erhalten. Welche Aussage ist richtig?",
    "options": {
      "A": "NSAR heben die Wirkung von Colchicin langfristig auf, daher ist Ibuprofen die erste Wahl",
      "B": "NSAR sind bei dieser Nierenfunktion ungünstig",
      "C": "NSAR sind bei dieser Nierenfunktion bevorzugt, weil sie nierenschonend wirken",
      "D": "NSAR werden dann in doppelter Dosis gegeben, da die Elimination verlangsamt ist"
    },
    "answer": "B",
    "explanation": "NSAR hemmen die Prostaglandinsynthese und verengen das Vas afferens. Bei eingeschränkter Nierenfunktion kann das akute Nierenschäden auslösen. Alternativen sind niedrig dosiertes Colchicin oder Glukokortikoide.",
    "id": 940
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient, 71 Jahre, nimmt Methadon wegen einer Opioidabhängigkeit und erhält zusätzlich Ondansetron. Worauf ist zu achten?",
    "options": {
      "A": "Beide hemmen CYP2D6 und führen zu einem Wirkverlust von Methadon",
      "B": "Beide erhöhen die Ausscheidung von Kalium, es droht eine ausgeprägte Hypokaliämie ohne EKG-Veränderung",
      "C": "Beide verlängern die QT-Zeit, ein EKG und Elektrolytkontrolle sind erforderlich",
      "D": "Beide verkürzen die QT-Zeit, es sind daher keine Kontrollen nötig"
    },
    "answer": "C",
    "explanation": "Methadon und Ondansetron sind QT-verlängernde Substanzen. Bei Kombination steigt das Risiko für Torsade de pointes, besonders bei Hypokaliämie. Ein EKG vor und nach Beginn ist empfehlenswert.",
    "id": 941
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Spironolacton 50 mg und Enalapril hat ein Kalium von 5,9 mmol/l bei einer eGFR von 35. Was ist die naheliegendste Konsequenz?",
    "options": {
      "A": "Spironolacton pausieren oder reduzieren, kaliumreiche Kost einschränken und kontrollieren",
      "B": "Spironolacton steigern, da Aldosteronantagonisten das Kalium senken",
      "C": "Enalapril verdoppeln, weil ACE-Hemmer Kalium ausscheiden",
      "D": "Kaliumbrausetabletten zusätzlich geben, um die Herzfunktion zu stützen"
    },
    "answer": "A",
    "explanation": "ACE-Hemmer und Aldosteronantagonisten führen zur Kaliumretention, besonders bei eingeschränkter Nierenfunktion. Bei Kalium über 5,5 mmol/l wird der Aldosteronantagonist reduziert oder pausiert und eine Kontrolle veranlasst.",
    "id": 942
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient unter Vancomycin-Therapie wird engmaschig überwacht. Welche Größe wird gemessen und welches Risiko soll damit begrenzt werden?",
    "options": {
      "A": "Der Urin-pH, um Kristallbildung in der Blase zu vermeiden",
      "B": "Der Talspiegel vor der nächsten Gabe",
      "C": "Der Blutdruck allein, um Hypotonie als Hauptproblem zu erkennen",
      "D": "Der Spitzenspiegel eine Minute nach Infusionsende, um die Leberfunktion zu erfassen"
    },
    "answer": "B",
    "explanation": "Vancomycin ist nephrotoxisch, und die Wirkung korreliert mit der Exposition. Talspiegel oder Flächen unter der Kurve werden zur Dosisanpassung genutzt. Die Nierenfunktion wird zusätzlich kontrolliert.",
    "id": 943
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Aussage zu Gentamicin in der Therapie ist korrekt?",
    "options": {
      "A": "Es ist oto- und nephrotoxisch, die Dosis richtet sich nach Gewicht und Nierenfunktion, Spiegel werden kontrolliert",
      "B": "Es ist neurotoxisch, die Dosis richtet sich nach dem Blutzucker mit täglicher Anpassung",
      "C": "Es ist kardiotoxisch, die Dosis richtet sich nach dem Blutdruck ohne Laborkontrolle",
      "D": "Es ist hepatotoxisch, die Dosis richtet sich nach dem Alter ohne Spiegelkontrolle"
    },
    "answer": "A",
    "explanation": "Aminoglykoside schädigen Innenohr und Nieren. Bei einmal täglicher Gabe richtet sich die Dosis nach dem Körpergewicht und die Anpassung nach Kreatinin-Clearance und Talspiegel.",
    "id": 944
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Welche Kombination führt am ehesten zu einem klinisch relevanten Anstieg des Methotrexat-Spiegels bei Patienten mit rheumatoider Arthritis?",
    "options": {
      "A": "Methotrexat mit Folsäure, weil Folsäure die Ausscheidung hemmt",
      "B": "Methotrexat mit Probenecid",
      "C": "Methotrexat mit Pantoprazol, weil dies die Leber induziert",
      "D": "Methotrexat mit Calcium, weil Calcium die Bindung verstärkt"
    },
    "answer": "B",
    "explanation": "Probenecid, Penicilline und NSAR können die renale tubuläre Sekretion von Methotrexat vermindern. Bei niedrig dosiertem Methotrexat ist das Risiko geringer als bei Hochdosistherapie, doch Interaktionen bleiben relevant.",
    "id": 945
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin unter Mirtazapin und Tramadol entwickelt Fieber, Muskelsteifigkeit, Klonus und Durchfall. Welche Verdachtsdiagnose und Maßnahme sind angemessen?",
    "options": {
      "A": "Malignes neuroleptisches Syndrom, daher Haloperidol steigern",
      "B": "Hypoglykämie, daher Glukose und Insulin intravenös",
      "C": "Anaphylaxie, daher Adrenalin intramuskulär und Kortison langfristig",
      "D": "Serotoninsyndrom, die serotonergen Substanzen absetzen und supportiv mit Benzodiazepinen behandeln"
    },
    "answer": "D",
    "explanation": "Klonus, Hyperreflexie, Fieber und Durchfall nach serotonergen Substanzen sprechen für ein Serotoninsyndrom. Die Auslöser werden abgesetzt, supportive Therapie, Kühlung und Benzodiazepine sind zentral. Cyproheptadin kann erwogen werden.",
    "id": 946
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine 66-jährige Patientin nimmt Ramipril 10 mg, Spironolacton 25 mg und Kaliumchlorid-Tabletten. Bei der Kontrolle liegt das Kalium bei 6,2 mmol/l. Welche Medikationsänderung ist am dringlichsten?",
    "options": {
      "A": "Ramipril verdoppeln, damit mehr Kalium ausgeschieden wird",
      "B": "Kaliumchlorid auf die doppelte Menge steigern und Kalium am Folgetag messen",
      "C": "Spironolacton steigern und das Kaliumpräparat unverändert beibehalten",
      "D": "Kaliumchlorid absetzen und Spironolacton pausieren"
    },
    "answer": "D",
    "explanation": "Mehrere kaliumerhöhende Substanzen wirken zusammen. Vordringlich werden die unnötige Kaliumzufuhr beendet und der Aldosteronantagonist pausiert. ACE-Hemmer verstärken die Kaliumretention, eine Dosiserhöhung würde das Problem vergrößern.",
    "id": 947
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Eine Patientin nimmt Simvastatin und trinkt täglich mehrere Gläser Grapefruitsaft. Welche Folge ist zu befürchten?",
    "options": {
      "A": "Höhere Simvastatinspiegel durch Hemmung von CYP3A4 im Darm mit erhöhtem Myopathierisiko",
      "B": "Niedrigere Simvastatinspiegel durch Enzyminduktion mit Wirkverlust",
      "C": "Eine Gerinnungsstörung durch Hemmung der Vitamin-K-Epoxidreduktase",
      "D": "Eine Hyperkaliämie durch Hemmung der Aldosteronsynthese"
    },
    "answer": "A",
    "explanation": "Furanocumarine im Grapefruitsaft hemmen CYP3A4 in der Darmwand und steigern die Bioverfügbarkeit von Simvastatin deutlich. Der Effekt hält mehrere Tage an.",
    "id": 948
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient mit Epilepsie nimmt Phenytoin und hat einen Spiegel im oberen Bereich. Warum kann bereits eine kleine Dosiserhöhung zu Intoxikationszeichen führen?",
    "options": {
      "A": "Der Abbau sättigt sich, daher steigt der Spiegel überproportional zur Dosis an",
      "B": "Phenytoin wird bei höheren Dosen rascher ausgeschieden und der Spiegel sinkt deutlich",
      "C": "Phenytoin wird überwiegend über die Lunge eliminiert",
      "D": "Phenytoin wird in der Leber nicht abgebaut und häuft sich linear an"
    },
    "answer": "A",
    "explanation": "Phenytoin folgt im therapeutischen Bereich einer Kinetik mit Sättigung der Enzyme. Kleine Dosiserhöhungen können den Spiegel stark erhöhen, mit Nystagmus, Ataxie und Verwirrtheit.",
    "id": 949
  },
  {
    "domain": "arzneimittelinteraktionen_dosierung",
    "question": "Ein Patient wiegt 90 kg und soll ein Antibiotikum mit 5 mg/kg Körpergewicht pro Gabe erhalten. Die Lösung enthält 50 mg/ml. Welches Volumen wird pro Gabe gezogen?",
    "options": {
      "A": "4,5 ml",
      "B": "9 ml",
      "C": "0,9 ml",
      "D": "18 ml"
    },
    "answer": "B",
    "explanation": "Die Dosis beträgt 5 mg/kg mal 90 kg, also 450 mg. Bei einer Konzentration von 50 mg/ml entspricht das 450 geteilt durch 50 gleich 9 ml.",
    "id": 950
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine 58-jährige Patientin mit gut eingestelltem Bluthochdruck und Typ-2-Diabetes (HbA1c 6,8 Prozent) soll eine Cholezystektomie erhalten. Welche ASA-Klasse trifft am ehesten zu?",
    "options": {
      "A": "ASA II, leichte Systemerkrankung ohne Funktionseinschränkung",
      "B": "ASA IV, Erkrankung mit ständiger Lebensbedrohung",
      "C": "ASA III, schwere Systemerkrankung mit deutlicher Funktionseinschränkung",
      "D": "ASA I, gesunder Patient ohne organische Erkrankung"
    },
    "answer": "A",
    "explanation": "Gut kontrollierte Erkrankungen wie Hypertonie und Diabetes ohne Endorganschäden entsprechen ASA II. ASA III setzt eine schwere, funktionell einschränkende Erkrankung voraus, etwa eine schlecht eingestellte Herzinsuffizienz.",
    "id": 951
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient mit dekompensierter Herzinsuffizienz in Ruhe und Dyspnoe benötigt eine Notfall-Laparotomie bei Darmperforation. Wie wird er nach ASA klassifiziert?",
    "options": {
      "A": "ASA III ohne Zusatz, weil Dyspnoe kein Kriterium ist",
      "B": "ASA IV mit Zusatz E für Notfall",
      "C": "ASA V ohne Zusatz, da eine Perforation meist tödlich verläuft",
      "D": "ASA II mit Zusatz E für Notfall"
    },
    "answer": "B",
    "explanation": "Eine Erkrankung mit ständiger Lebensbedrohung entspricht ASA IV. Der Zusatz E wird bei Notfalleingriffen vergeben, bei denen eine Verzögerung die Gefährdung deutlich erhöht. ASA V steht für Patienten, die ohne Operation nicht überleben würden.",
    "id": 952
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Beschreibung entspricht ASA VI?",
    "options": {
      "A": "Patient mit schwerer Systemerkrankung ohne Lebensgefahr",
      "B": "Hirntoter Patient, dessen Organe zur Spende entnommen werden",
      "C": "Gesunder Patient vor einem elektiven Eingriff",
      "D": "Moribunder Patient, der ohne Operation vermutlich nicht überlebt"
    },
    "answer": "B",
    "explanation": "ASA VI wird für hirntote Organspender vergeben. ASA V steht für moribunde Patienten, bei denen das Überleben ohne Operation unwahrscheinlich ist.",
    "id": 953
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine gesunde Erwachsene soll elektiv eine Hernie operiert bekommen. Wie lange muss sie vor der Narkose nach den üblichen Empfehlungen feste Nahrung meiden?",
    "options": {
      "A": "2 Stunden",
      "B": "4 Stunden",
      "C": "12 Stunden",
      "D": "6 Stunden"
    },
    "answer": "D",
    "explanation": "Für feste Nahrung gilt bei Erwachsenen eine Nüchternzeit von 6 Stunden, bei fettreichen Mahlzeiten länger. Klare Flüssigkeiten sind bis 2 Stunden vor der Einleitung erlaubt.",
    "id": 954
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bis wann dürfen Erwachsene vor einem elektiven Eingriff klare Flüssigkeiten wie Tee oder Wasser trinken?",
    "options": {
      "A": "Bis 12 Stunden vor Narkosebeginn",
      "B": "Bis 30 Minuten vor Narkosebeginn",
      "C": "Bis 2 Stunden vor Narkosebeginn",
      "D": "Bis 6 Stunden vor Narkosebeginn"
    },
    "answer": "C",
    "explanation": "Klare Flüssigkeiten fördern die Entleerung und senken Durst und Unterzuckerung. Die Empfehlung lautet 2 Stunden. Milch und Brei zählen zu festen Mahlzeiten.",
    "id": 955
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bis wann darf ein voll gestilltes Neugeborenes vor einer Narkose Muttermilch erhalten?",
    "options": {
      "A": "Bis 2 Stunden vorher",
      "B": "Bis 30 Minuten vorher",
      "C": "Bis 8 Stunden vorher",
      "D": "Bis 4 Stunden vorher"
    },
    "answer": "D",
    "explanation": "Muttermilch wird schneller entleert als Formelnahrung. Üblich sind 4 Stunden bei Muttermilch und 6 Stunden bei Säuglingsnahrung, klare Flüssigkeiten bis 1 bis 2 Stunden.",
    "id": 956
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Unmittelbar nach der Intubation zeigt die Kapnographie keine Kurve. Der Thorax hebt sich nicht sichtbar, die Sättigung fällt. Was ist die wahrscheinlichste Ursache und das richtige Vorgehen?",
    "options": {
      "A": "Ösophageale Fehllage des Tubus, den Tubus entfernen und erneut intubieren oder Atemweg sichern",
      "B": "Defekte Sauerstoffflasche, die Flasche wird gewechselt",
      "C": "Zu niedrige Narkosetiefe, das Hypnotikum wird erhöht",
      "D": "Normale Reaktion bei Muskelrelaxation, die Beatmung wird fortgesetzt"
    },
    "answer": "A",
    "explanation": "Fehlende Kapnographie-Kurve nach der Intubation ist der sicherste Hinweis auf eine ösophageale Fehllage oder einen Kreislaufstillstand. Die Lage wird sofort kontrolliert, bei Zweifel wird der Tubus gezogen und der Atemweg neu gesichert.",
    "id": 957
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welcher endexspiratorische CO2-Wert gilt bei normaler Beatmung als Zielbereich?",
    "options": {
      "A": "55 bis 65 mmHg",
      "B": "80 bis 100 mmHg",
      "C": "35 bis 45 mmHg",
      "D": "10 bis 20 mmHg"
    },
    "answer": "C",
    "explanation": "Ein etCO2 von 35 bis 45 mmHg entspricht einer normalen Ventilation. Niedrigere Werte sprechen für Hyperventilation oder Perfusionsstörungen, höhere für Hypoventilation oder erhöhte CO2-Produktion.",
    "id": 958
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Während einer Narkose steigen etCO2, Herzfrequenz und Körpertemperatur rasch an, der Masseter ist verspannt. Welche Verdachtsdiagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Hypoglykämie durch Insulin",
      "B": "Maligne Hyperthermie",
      "C": "Pneumothorax durch Barotrauma",
      "D": "Anaphylaxie auf Latex"
    },
    "answer": "B",
    "explanation": "Ansteigendes etCO2, Tachykardie, Masseterspasmus und Temperaturanstieg sind klassische Zeichen einer malignen Hyperthermie. Sie wird durch volatile Anästhetika oder Succinylcholin ausgelöst.",
    "id": 959
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Sofortmaßnahmen sind bei maligner Hyperthermie angezeigt?",
    "options": {
      "A": "Succinylcholin nachgeben, um den Muskeltonus zu senken",
      "B": "Trigger stoppen, mit hohem Sauerstoff-Flow hyperventilieren und Dantrolen 2,5 mg/kg intravenös geben",
      "C": "Adrenalin bolusweise geben und die Temperatur abwarten",
      "D": "Volatile Anästhetika erhöhen, damit der Patient tiefer schläft"
    },
    "answer": "B",
    "explanation": "Alle auslösenden Substanzen werden abgesetzt, das Narkosegerät gewechselt oder gespült, es wird mit 100 Prozent Sauerstoff hyperventiliert und Dantrolen gegeben. Zusätzlich werden Kühlung und Kontrolle von Kalium und Säure-Basen-Haushalt durchgeführt.",
    "id": 960
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient entwickelt wenige Minuten nach einer Plexus-brachialis-Blockade mit Bupivacain Taubheitsgefühl um den Mund, Metallgeschmack und Muskelzittern, später einen Krampfanfall. Welche Komplikation liegt am ehesten vor?",
    "options": {
      "A": "Anaphylaxie auf Opioide",
      "B": "Postpunktionelles Kopfschmerzsyndrom",
      "C": "Lokalanästhetika-Intoxikation (LAST)",
      "D": "Maligne Hyperthermie"
    },
    "answer": "C",
    "explanation": "Periorale Taubheit, Metallgeschmack, Zittern und Krampfanfall sind Frühzeichen einer systemischen Lokalanästhetika-Toxizität, meist nach versehentlicher intravasaler Injektion. Ihr folgen kardiale Symptome wie Arrhythmie und Kreislaufstillstand.",
    "id": 961
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche spezifische Therapie wird bei kardiotoxischer LAST zusätzlich zur Reanimation empfohlen?",
    "options": {
      "A": "Naloxon intravenös in Schritten von 0,4 mg bis zur Besserung der Atmung",
      "B": "Lipidemulsion 20 Prozent als Bolus von etwa 1,5 ml/kg",
      "C": "Dantrolen als Bolus von 2,5 mg/kg",
      "D": "Flumazenil intravenös in 0,2 mg Schritten"
    },
    "answer": "B",
    "explanation": "Bei LAST bindet eine Lipidemulsion das lipophile Lokalanästhetikum. Empfohlen sind ein Bolus von 1,5 ml/kg gefolgt von einer Infusion. Zudem wird die Zufuhr des Lokalanästhetikums gestoppt und Krampf behandelt.",
    "id": 962
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welches Lokalanästhetikum gilt als am stärksten kardiotoxisch?",
    "options": {
      "A": "Mepivacain",
      "B": "Lidocain",
      "C": "Bupivacain",
      "D": "Prilocain"
    },
    "answer": "C",
    "explanation": "Bupivacain bindet stark und lange an kardiale Natriumkanäle. Bei Intoxikation sind therapieresistente Rhythmusstörungen möglich. Ropivacain und Levobupivacain sind etwas weniger kardiotoxisch.",
    "id": 963
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Maximaldosis von Lidocain ohne Adrenalinzusatz gilt für die Infiltrationsanästhesie bei Erwachsenen?",
    "options": {
      "A": "Etwa 10 mg/kg Körpergewicht",
      "B": "Etwa 0,5 mg/kg Körpergewicht",
      "C": "Etwa 20 mg/kg Körpergewicht",
      "D": "Etwa 4,5 mg/kg Körpergewicht"
    },
    "answer": "D",
    "explanation": "Ohne Adrenalin gelten etwa 4,5 mg/kg als Obergrenze, mit Adrenalinzusatz etwa 7 mg/kg, da die Resorption verlangsamt wird. Bei einem 70 kg schweren Patienten entspricht das etwa 315 mg.",
    "id": 964
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Wie viel Lidocain 1 Prozent darf bei einem 70 kg schweren Patienten ohne Adrenalin maximal infiltriert werden (4,5 mg/kg)?",
    "options": {
      "A": "Etwa 70 ml",
      "B": "Etwa 315 ml",
      "C": "Etwa 31 ml",
      "D": "Etwa 3 ml"
    },
    "answer": "C",
    "explanation": "70 kg mal 4,5 mg/kg ergeben 315 mg. Eine 1-prozentige Lösung enthält 10 mg/ml, also entsprechen 315 mg etwa 31 ml.",
    "id": 965
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine Patientin entwickelt am zweiten Tag nach einer Spinalanästhesie starke Kopfschmerzen, die im Liegen nachlassen und im Sitzen zunehmen. Welche Therapie ist zunächst angezeigt?",
    "options": {
      "A": "Bettruhe, Flüssigkeit, Koffein und Analgetika",
      "B": "Neue Spinalanästhesie mit Bupivacain zur Wiederherstellung des Liquordrucks",
      "C": "Antibiotika intravenös, weil eine Meningitis wahrscheinlich vorliegt",
      "D": "Sofortige Gabe von Opioiden in hoher Dosis und strenge Flüssigkeitsrestriktion"
    },
    "answer": "A",
    "explanation": "Lageabhängige Kopfschmerzen nach Duraperforation sprechen für ein postpunktionelles Kopfschmerzsyndrom. Konservative Maßnahmen helfen oft. Bei anhaltenden Beschwerden wird ein epiduraler Blutpatch angelegt.",
    "id": 966
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient nimmt Clopidogrel und soll elektiv eine Spinalanästhesie erhalten. Welcher Abstand wird üblicherweise gefordert?",
    "options": {
      "A": "Clopidogrel 12 Stunden vor der Punktion absetzen",
      "B": "Clopidogrel am Morgen der Punktion absetzen",
      "C": "Eine Pause ist nicht erforderlich, da Clopidogrel keine Blutungen verursacht",
      "D": "Clopidogrel etwa 5 bis 7 Tage vor der Punktion absetzen"
    },
    "answer": "D",
    "explanation": "Clopidogrel hemmt die Thrombozyten irreversibel. Für neuraxiale Verfahren wird ein Abstand von mehreren Tagen eingehalten, um ein spinales Hämatom zu verhindern. Die Entscheidung berücksichtigt das kardiale Risiko, etwa bei frischem Stent.",
    "id": 967
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Wie viel Zeit sollte zwischen einer prophylaktischen Dosis niedermolekularen Heparins und einer rückenmarksnahen Punktion mindestens liegen?",
    "options": {
      "A": "Etwa 2 Stunden",
      "B": "Etwa 48 Stunden",
      "C": "Etwa 30 Minuten",
      "D": "Etwa 12 Stunden"
    },
    "answer": "D",
    "explanation": "Nach prophylaktischer Gabe eines niedermolekularen Heparins wird ein Abstand von etwa 12 Stunden eingehalten, nach therapeutischer Dosis etwa 24 Stunden. Ziel ist die Vermeidung eines epiduralen Hämatoms.",
    "id": 968
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welches Medikament der WHO-Stufe II gehört zu den schwach wirksamen Opioiden?",
    "options": {
      "A": "Ibuprofen",
      "B": "Tramadol",
      "C": "Morphin",
      "D": "Fentanyl"
    },
    "answer": "B",
    "explanation": "Stufe I umfasst Nicht-Opioide wie Paracetamol, Metamizol und NSAR, Stufe II schwache Opioide wie Tramadol und Tilidin mit Naloxon, Stufe III starke Opioide wie Morphin, Oxycodon, Hydromorphon und Fentanyl.",
    "id": 969
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Tumorpatient erhält Morphin retard 120 mg oral pro Tag. Er soll auf Morphin subkutan umgestellt werden (Verhältnis oral zu parenteral etwa 3 zu 1). Welche Tagesdosis ergibt sich?",
    "options": {
      "A": "Etwa 120 mg pro Tag",
      "B": "Etwa 360 mg pro Tag",
      "C": "Etwa 4 mg pro Tag",
      "D": "Etwa 40 mg pro Tag"
    },
    "answer": "D",
    "explanation": "Die parenterale Dosis von Morphin ist etwa ein Drittel der oralen Dosis, da die orale Bioverfügbarkeit geringer ist. 120 geteilt durch 3 ergibt 40 mg pro Tag.",
    "id": 970
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Wie verhält sich orales Oxycodon in der Wirkstärke zu oralem Morphin üblicherweise?",
    "options": {
      "A": "Oxycodon ist etwa zehnmal weniger potent als orales Morphin",
      "B": "Oxycodon hat dieselbe Potenz wie orales Fentanyl",
      "C": "Oxycodon ist etwa doppelt so potent wie orales Morphin",
      "D": "Oxycodon ist etwa dreißigmal potenter als orales Morphin"
    },
    "answer": "C",
    "explanation": "Als Faustregel entsprechen 10 mg orales Oxycodon etwa 20 mg orales Morphin. Die Umrechnung dient als Näherung, bei Wechsel wird meist etwas niedriger dosiert und titriert.",
    "id": 971
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient erhält 60 mg Morphin oral pro Tag und soll auf Oxycodon oral umgestellt werden (Verhältnis 2 zu 1). Welche Tagesdosis ist als Ausgangspunkt sinnvoll?",
    "options": {
      "A": "Etwa 30 mg Oxycodon pro Tag",
      "B": "Etwa 120 mg Oxycodon pro Tag",
      "C": "Etwa 6 mg Oxycodon pro Tag",
      "D": "Etwa 60 mg Oxycodon pro Tag"
    },
    "answer": "A",
    "explanation": "Oxycodon ist etwa doppelt so potent wie Morphin oral. Aus 60 mg Morphin werden etwa 30 mg Oxycodon. Wegen unvollständiger Kreuztoleranz wird häufig etwas vorsichtiger begonnen.",
    "id": 972
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Maßnahme gehört bei Beginn einer Therapie mit starken Opioiden routinemäßig dazu?",
    "options": {
      "A": "Eine begleitende Gabe von Laxantien zur Vorbeugung von Obstipation",
      "B": "Eine Gabe von Acetylcystein zum Leberschutz",
      "C": "Eine begleitende Gabe von Antibiotika zur Vorbeugung von Wundinfektionen",
      "D": "Eine Gabe von Calciumgluconat zur Membranstabilisierung"
    },
    "answer": "A",
    "explanation": "Gegen die opioidbedingte Obstipation entwickelt sich keine Toleranz. Daher sollten Laxantien von Beginn an gegeben werden. Antiemetika können für die ersten Tage zusätzlich erwogen werden.",
    "id": 973
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient unter Retard-Opioid hat Durchbruchschmerzen. Welche Dosis ist üblich für ein schnell wirksames Opioid?",
    "options": {
      "A": "Etwa ein Sechstel der Tagesdosis als Einzelgabe",
      "B": "Die gesamte Tagesdosis als Einzelgabe",
      "C": "Etwa das Doppelte der Tagesdosis als Einzelgabe",
      "D": "Etwa ein Hundertstel der Tagesdosis als Einzelgabe"
    },
    "answer": "A",
    "explanation": "Als Faustregel gilt für Durchbruchschmerzen ungefähr ein Sechstel der Tagesdosis als schnell wirksame Einzeldosis. Bei häufigem Bedarf wird die Basisdosis angepasst.",
    "id": 974
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein transdermales Fentanylpflaster 25 µg/h entspricht etwa welcher oralen Morphintagesdosis?",
    "options": {
      "A": "Etwa 2 mg Morphin pro Tag",
      "B": "Etwa 5 mg Morphin pro Tag",
      "C": "Etwa 60 mg Morphin pro Tag",
      "D": "Etwa 600 mg Morphin pro Tag"
    },
    "answer": "C",
    "explanation": "Als Näherung entspricht ein 25-µg/h-Pflaster etwa 60 mg oralem Morphin pro Tag. Die Wirkung setzt verzögert ein, daher ist die Anfangsphase mit schnell wirksamem Opioid zu überbrücken.",
    "id": 975
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Patientin hat nach dem Apfel-Score das höchste Risiko für postoperative Übelkeit und Erbrechen?",
    "options": {
      "A": "Ein älterer Mann, rauchend, ohne Übelkeit in der Vorgeschichte",
      "B": "Ein rauchender Mann ohne Vorgeschichte, der Paracetamol erhält",
      "C": "Ein Kind unter 3 Jahren, das eine Lokalanästhesie erhält",
      "D": "Eine nichtrauchende Frau mit Reisekrankheit in der Vorgeschichte, die postoperativ Opioide erhält"
    },
    "answer": "D",
    "explanation": "Die vier Faktoren des Apfel-Scores sind weibliches Geschlecht, Nichtraucherstatus, PONV oder Reisekrankheit in der Vorgeschichte und postoperative Opioide. Mit vier Faktoren liegt das Risiko bei etwa 80 Prozent.",
    "id": 976
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Medikamente werden zur PONV-Prophylaxe bei hohem Risiko kombiniert?",
    "options": {
      "A": "Dexamethason, Ondansetron und gegebenenfalls Propofol-basierte Narkose",
      "B": "Digoxin, Amiodaron und Lithium",
      "C": "Heparin, Phenprocoumon und Aspirin",
      "D": "Morphin, Lorazepam und Haloperidol"
    },
    "answer": "A",
    "explanation": "Mehrere Antiemetika mit unterschiedlichem Wirkmechanismus werden kombiniert, etwa Dexamethason, 5-HT3-Antagonisten und Droperidol. Eine total intravenöse Anästhesie mit Propofol senkt das Risiko zusätzlich.",
    "id": 977
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welcher Befund spricht bei der Atemwegseinschätzung am ehesten für eine schwierige Intubation?",
    "options": {
      "A": "Mallampati II, thyreomentaler Abstand 7 cm und freie Reklination",
      "B": "Mallampati IV, thyreomentaler Abstand unter 6 cm und eingeschränkte Mundöffnung",
      "C": "Mallampati I, thyreomentaler Abstand 8 cm und freie Mundöffnung",
      "D": "Mallampati I, Mundöffnung 5 cm und normale Halswirbelsäule"
    },
    "answer": "B",
    "explanation": "Mallampati III bis IV, ein thyreomentaler Abstand unter 6 cm, eine Mundöffnung unter 3 cm, Bartträger, Adipositas und eingeschränkte Reklination sind Hinweise auf einen schwierigen Atemweg.",
    "id": 978
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Nach gescheiterter Intubation und fehlender Maskenbeatmung sinkt die Sättigung auf 60 Prozent (cannot intubate, cannot oxygenate). Welche Maßnahme ist die letzte Rettungsoption?",
    "options": {
      "A": "Erneute Maskenbeatmung mit höherem Druck über 30 Minuten",
      "B": "Narkose vertiefen und weiterhin intubieren",
      "C": "Magensonde legen und abwarten",
      "D": "Notfall-Koniotomie mit Skalpell"
    },
    "answer": "D",
    "explanation": "Bei der Situation can't intubate, can't oxygenate wird zügig der Zugang durch Koniotomie hergestellt. Zuvor werden supraglottische Atemwegshilfen versucht. Zeitverlust führt zu Hirnschaden.",
    "id": 979
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bei einem Patienten mit vollem Magen wird eine Rapid Sequence Induction durchgeführt. Welche Maßnahme gehört dazu?",
    "options": {
      "A": "Präoxygenierung, Einleitung und Relaxans in schneller Folge ohne Zwischenbeatmung, dann Intubation",
      "B": "Gabe eines Muskelrelaxans erst nach mehreren Minuten Maskenbeatmung",
      "C": "Maskenbeatmung mit hohem Druck nach der Einleitung, um den Magen zu füllen",
      "D": "Intubation im Wachzustand ohne Medikamentengabe"
    },
    "answer": "A",
    "explanation": "Bei der Ileus- oder Notfalleinleitung wird der Patient präoxygeniert, dann werden Hypnotikum und schnell wirksames Relaxans nacheinander gegeben. Man beatmet zunächst nicht, um Aspiration zu vermeiden. Rocuronium 1,2 mg/kg oder Succinylcholin sind üblich.",
    "id": 980
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bei welchem Patienten ist Succinylcholin kontraindiziert?",
    "options": {
      "A": "Bei einem Patienten mit großflächigen Verbrennungen 5 Tage nach dem Unfall wegen Hyperkaliämie-Gefahr",
      "B": "Bei einem Patienten mit einer Pneumonie in der ersten Behandlungswoche",
      "C": "Bei einem gesunden Patienten vor einem kurzen Eingriff",
      "D": "Bei einem Patienten mit leichter Hypertonie ohne weitere Erkrankung"
    },
    "answer": "A",
    "explanation": "Nach Verbrennungen, Querschnittslähmung oder bei Muskeldystrophien kommt es zu einer Hochregulation extrajunktionaler Rezeptoren. Succinylcholin kann dann eine lebensbedrohliche Hyperkaliämie auslösen. Auch bei maligner Hyperthermie in der Vorgeschichte ist es verboten.",
    "id": 981
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Aussage zu Etomidat bei der Narkoseeinleitung trifft zu?",
    "options": {
      "A": "Es ist hämodynamisch stabil, kann aber vorübergehend die Cortisolsynthese hemmen",
      "B": "Es senkt den Blutdruck stärker als Propofol und wirkt zusätzlich deutlich analgetisch",
      "C": "Es wirkt als Opioidantagonist und verlängert die Schmerzfreiheit",
      "D": "Es ist ein starkes Analgetikum mit bronchodilatierender Wirkung"
    },
    "answer": "A",
    "explanation": "Etomidat beeinträchtigt den Kreislauf kaum, hemmt aber die 11-Beta-Hydroxylase der Nebenniere. Bei septischen Patienten wird es daher vorsichtig verwendet.",
    "id": 982
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Eigenschaft von Ketamin ist klinisch relevant?",
    "options": {
      "A": "Es wirkt stark atemdepressiv und senkt den Blutdruck deutlich",
      "B": "Es wirkt als reiner Sedativum ohne Einfluss auf Schmerzen",
      "C": "Es wirkt analgetisch und sympathomimetisch und führt kaum zu Atemdepression",
      "D": "Es wirkt als Muskelrelaxans und blockiert die neuromuskuläre Endplatte am Skelettmuskel"
    },
    "answer": "C",
    "explanation": "Ketamin ist ein NMDA-Antagonist. Es erhält Atemantrieb und Kreislauf und ist bei Asthma und Schock nützlich. Nebenwirkungen sind Halluzinationen und Blutdruckanstieg.",
    "id": 983
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Wie wird die neuromuskuläre Blockade durch Rocuronium rasch aufgehoben?",
    "options": {
      "A": "Mit Sugammadex, das Rocuronium einkapselt",
      "B": "Mit Neostigmin allein ohne Anticholinergikum bei tiefer Blockade",
      "C": "Mit Dantrolen intravenös",
      "D": "Mit Naloxon intravenös"
    },
    "answer": "A",
    "explanation": "Sugammadex bindet Rocuronium und Vecuronium und hebt die Blockade auch nach hoher Dosis auf. Neostigmin ist bei tiefer Blockade unwirksam und erfordert zusätzlich Atropin oder Glycopyrronium.",
    "id": 984
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine Patientin mit Typ-2-Diabetes nimmt Empagliflozin. Eine elektive Operation ist geplant. Welche Empfehlung gilt?",
    "options": {
      "A": "Das Medikament unverändert weiternehmen und Insulin pausieren",
      "B": "Das Medikament mindestens 3 Tage vorher pausieren wegen des Risikos einer euglykämischen Ketoazidose",
      "C": "Das Medikament erst einen Monat nach der Operation beenden",
      "D": "Das Medikament am Operationsmorgen verdoppeln"
    },
    "answer": "B",
    "explanation": "SGLT2-Hemmer können perioperativ eine Ketoazidose bei normalem Blutzucker auslösen. Deshalb werden sie vor größeren Eingriffen einige Tage vorher abgesetzt.",
    "id": 985
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient nimmt täglich einen Betablocker wegen koronarer Herzkrankheit. Was ist präoperativ zu beachten?",
    "options": {
      "A": "Der Betablocker wird 3 Tage vorher abgesetzt, damit die Narkose sicherer wird",
      "B": "Der Betablocker wird gegen Digoxin ausgetauscht",
      "C": "Der Betablocker wird am Operationstag verdoppelt",
      "D": "Der Betablocker wird weitergegeben"
    },
    "answer": "D",
    "explanation": "Ein Betablocker-Entzug erhöht das Risiko für Rebound-Tachykardie und Ischämie. Er wird bei chronischer Einnahme perioperativ fortgeführt. Ein Neubeginn unmittelbar vor der Operation ist dagegen nicht ratsam.",
    "id": 986
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Aufgabe hat die perioperative Antibiotikaprophylaxe mit Cefazolin?",
    "options": {
      "A": "Gabe über 7 Tage nach der Operation zur Prävention",
      "B": "Gabe 30 bis 60 Minuten vor dem Hautschnitt",
      "C": "Gabe erst nach dem Wundverschluss, um Resistenzen zu vermeiden",
      "D": "Gabe am Vortag in doppelter Dosis, damit der Spiegel ansteigt"
    },
    "answer": "B",
    "explanation": "Eine Einzeldosis 30 bis 60 Minuten vor dem Schnitt senkt das Risiko postoperativer Wundinfektionen. Eine verlängerte Prophylaxe bringt keinen zusätzlichen Nutzen.",
    "id": 987
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bei einer Kaiserschnittentbindung in Spinalanästhesie fällt der Blutdruck der Mutter deutlich ab. Welche Maßnahme steht zuerst?",
    "options": {
      "A": "Spinalanästhesie wiederholen mit doppelter Dosis",
      "B": "Linksseitenlage oder Uterusverlagerung und ein Vasopressor wie Phenylephrin oder Noradrenalin",
      "C": "Flachlagerung ohne Verlagerung des Uterus und Gabe von Atropin hochdosiert",
      "D": "Antihypertensiva geben, um die Plazentadurchblutung zu steigern"
    },
    "answer": "B",
    "explanation": "Durch Kompression der Vena cava und Sympathikusblock fällt der Blutdruck. Linksverlagerung, Volumen und ein Vasopressor sind Standard, die fetale Durchblutung hängt vom mütterlichen Druck ab.",
    "id": 988
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine hohe Spinalanästhesie führt zu Hypotonie, Bradykardie und Schwierigkeiten beim Sprechen. Welche Komplikation droht?",
    "options": {
      "A": "Anaphylaxie auf das Lokalanästhetikum mit schwerem Bronchospasmus",
      "B": "Malignes neuroleptisches Syndrom mit Rigor",
      "C": "Hohe oder totale Spinalanästhesie mit drohender Atemlähmung",
      "D": "Hypoglykämischer Schock mit Krampf"
    },
    "answer": "C",
    "explanation": "Eine zu hohe Ausbreitung des Lokalanästhetikums blockiert Sympathikus und Atemmuskulatur. Therapie sind Atemwegssicherung, Beatmung, Volumen und Vasopressoren, bei Bradykardie Atropin.",
    "id": 989
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Aussage zur Pulsoxymetrie ist richtig?",
    "options": {
      "A": "Bei Kohlenmonoxidvergiftung zeigt das Gerät deutlich zu niedrige Werte an",
      "B": "Bei Kohlenmonoxidvergiftung zeigt das Gerät fälschlich normale Sättigungswerte an",
      "C": "Bei Kohlenmonoxidvergiftung ist das Gerät zuverlässiger als eine arterielle Blutgasanalyse",
      "D": "Bei Kohlenmonoxidvergiftung wird die Hämoglobinmenge direkt gemessen"
    },
    "answer": "B",
    "explanation": "Carboxyhämoglobin wird von der einfachen Pulsoxymetrie wie Oxyhämoglobin gelesen, die Sättigung erscheint normal. Die Diagnose erfordert die Co-Oxymetrie mit Blutgasanalyse.",
    "id": 990
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Nach Gabe von Prilocain tritt bei einem Patienten Zyanose mit normalen arteriellen Sauerstoffpartialdruck und schokoladenbrauner Blutfarbe auf. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Hydroxocobalamin intravenös als Antidot gegen Zyanid",
      "B": "Methylenblau intravenös zur Behandlung der Methämoglobinämie",
      "C": "Atropin intravenös gegen Cholinesterasehemmer",
      "D": "Acetylcystein intravenös als Antidot gegen die Paracetamolvergiftung der Leber"
    },
    "answer": "B",
    "explanation": "Prilocain und andere Oxidationsmittel können Methämoglobin bilden. Methylenblau reduziert Methämoglobin wieder zu Hämoglobin. Bei G6PD-Mangel ist es kontraindiziert.",
    "id": 991
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bei einem Kind kommt es nach Extubation zu inspiratorischem Stridor, Sättigungsabfall und erfolgloser Beatmung durch Maske bei starkem Laryngospasmus. Welche Maßnahme ist zuerst angezeigt?",
    "options": {
      "A": "Gabe eines Opioids zur Dämpfung des Hustenreizes",
      "B": "Sofortige Entfernung der Maske und Abwarten ohne Eingriff",
      "C": "Überdruck-Beatmung mit 100 Prozent Sauerstoff (CPAP), Esmarch-Handgriff und bei Persistenz Propofol oder Succinylcholin",
      "D": "Gabe von Antibiotika und Kortison als Dauerinfusion"
    },
    "answer": "C",
    "explanation": "Beim Laryngospasmus wird zunächst die Reizquelle entfernt und mit Überdruck und Esmarch-Handgriff beatmet. Hilft das nicht, wird die Narkose vertieft oder niedrig dosiert Succinylcholin gegeben.",
    "id": 992
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Eine Patientin mit Opioidüberdosierung nach Operation zeigt Atemfrequenz 6/min und Stecknadelpupillen. Welche Gabe ist indiziert und worauf ist zu achten?",
    "options": {
      "A": "Naloxon in kleinen Einzeldosen titriert",
      "B": "Physostigmin als Bolus mit sofortiger Extubation",
      "C": "Atropin als Dauerinfusion, weil es die Pupillen weitet",
      "D": "Flumazenil in hoher Einzeldosis, weil es gegen Opioide wirkt"
    },
    "answer": "A",
    "explanation": "Naloxon antagonisiert Opioide, wirkt aber kürzer als viele Opioide wie Morphin oder Methadon. Eine Resedierung ist möglich. Zu rasche Gabe kann Schmerzen, Lungenödem und Entzug auslösen.",
    "id": 993
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient nimmt Phenprocoumon und soll notfallmäßig operiert werden. Der INR beträgt 3,5. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Protamin intravenös zur Antagonisierung",
      "B": "Heparin als Perfusor zur Unterstützung der Gerinnung",
      "C": "Aspirin hochdosiert vor der Operation",
      "D": "PPSB und Vitamin K intravenös zur raschen Normalisierung der Gerinnung"
    },
    "answer": "D",
    "explanation": "Bei dringlicher Operation unter Cumarin werden Gerinnungsfaktoren als PPSB und Vitamin K gegeben. Protamin wirkt nur gegen Heparin.",
    "id": 994
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Bei einem Patienten mit Aspirationsrisiko wird Metoclopramid vor der Narkose erwogen. Welche Wirkung ist hier erwünscht?",
    "options": {
      "A": "Verlängerung der Muskelrelaxation",
      "B": "Verstärkung der Atemdepression",
      "C": "Förderung der Magenentleerung durch prokinetische Wirkung",
      "D": "Hemmung der Magensäurebildung durch Blockade der Protonenpumpe"
    },
    "answer": "C",
    "explanation": "Metoclopramid wirkt als Dopaminantagonist prokinetisch und antiemetisch. Bei Ileus oder Obstruktion ist es kontraindiziert.",
    "id": 995
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient wird postoperativ mit Schmerzen von 8 auf der numerischen Rangskala vorgestellt und erhält bereits Paracetamol. Welche Maßnahme ist am sinnvollsten?",
    "options": {
      "A": "Das Opioid vermeiden und Schmerzen abwarten",
      "B": "Paracetamol auf 8 g steigern",
      "C": "Ein starkes Opioid nach Titration geben und zusätzlich ein Nichtopioid fortführen",
      "D": "Placebo geben, um die Reaktion zu testen"
    },
    "answer": "C",
    "explanation": "Starke akute Schmerzen werden multimodal mit einem Nichtopioid und einem titrierten starken Opioid behandelt. Überdosierung von Paracetamol führt zu Leberschäden, ein Placebo ist ethisch nicht vertretbar.",
    "id": 996
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Aussage zur Epiduralanalgesie unter der Geburt ist richtig?",
    "options": {
      "A": "Sie führt zu einer sofortigen Lähmung der Atemmuskulatur bei der Frau",
      "B": "Sie ist bei Gerinnungsstörung erste Wahl, weil sie ungefährlich ist",
      "C": "Sie kann den Kreislauf nicht beeinflussen, da das Rückenmark betroffen ist",
      "D": "Hypotonie und Fieber sind mögliche Nebenwirkungen"
    },
    "answer": "D",
    "explanation": "Die Sympathikusblockade kann Hypotonie auslösen, außerdem kommen mütterliches Fieber und Harnverhalt vor. Gerinnungsstörungen sind relative bis absolute Kontraindikationen wegen des epiduralen Hämatoms.",
    "id": 997
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein Patient im Aufwachraum ist nach Narkose agitiert, desorientiert und hat Tachykardie. Welche Ursachen sollten zuerst bedacht werden?",
    "options": {
      "A": "Schmerz, Hypoxie, Hypoglykämie und Harnverhalt",
      "B": "Ein Alkoholentzug nach 2 Stunden Abstinenz",
      "C": "Eine Psychose ohne organische Ursache",
      "D": "Eine rein genetisch bedingte Reaktion auf Sauerstoff"
    },
    "answer": "A",
    "explanation": "Postoperative Agitation und Delir haben häufig behandelbare Ursachen. Zuerst werden Hypoxie, Schmerz, Hypoglykämie, Elektrolytstörung, Harnverhalt und Medikamente geprüft, bevor sediert wird.",
    "id": 998
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Ein 40-jähriger Patient mit Asthma bronchiale erhält vor der Narkose eine Prämedikation. Welches Medikament sollte bei einem akuten Bronchospasmus während der Narkose zuerst eingesetzt werden?",
    "options": {
      "A": "Morphin hochdosiert zur Beruhigung der Atemwege",
      "B": "Inhalatives Salbutamol und Vertiefung der Narkose, bei schwerem Verlauf Adrenalin",
      "C": "Propranolol intravenös zur Frequenzsenkung",
      "D": "Acetylcystein intravenös zur Schleimlösung"
    },
    "answer": "B",
    "explanation": "Bei Bronchospasmus werden Auslöser beseitigt, die Narkose vertieft und Beta-2-Mimetika eingesetzt. Bei lebensbedrohlicher Verengung folgt Adrenalin. Betablocker verschlimmern die Obstruktion.",
    "id": 999
  },
  {
    "domain": "anaesthesie_analgesie",
    "question": "Welche Zeichen weisen bei einem Patienten mit Schmerztherapie auf eine beginnende Opioidüberdosierung hin?",
    "options": {
      "A": "Unruhe, Mydriasis und beschleunigte Atmung mit Tachykardie",
      "B": "Fieber, Muskelsteifigkeit und Klonus",
      "C": "Hautausschlag, Quaddeln und Stridor",
      "D": "Sedierung, verlangsamte Atmung und enge Pupillen"
    },
    "answer": "D",
    "explanation": "Opioide dämpfen das Atemzentrum. Ein frühes Zeichen ist zunehmende Sedierung, später folgen Bradypnoe und Miosis. Die Sedierung geht meist der Atemdepression voraus und dient als Warnsignal.",
    "id": 1000
  }
];
