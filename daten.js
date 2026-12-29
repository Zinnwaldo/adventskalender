// Alle Angaben zu den 23 Abenden. Wer hier etwas ändert, ruft danach `node werkzeug/baue.mjs` auf.
export const JAHR = 2026, LETZTER = 23;
// Ein Abend beginnt um 19 Uhr. Nur wo es anders ist, steht die Stunde als `uhr` dabei.
// Gibt es vom Abend ein Video, steht seine YouTube-Adresse als `video` dabei: video: "https://youtube.com/shorts/…"
// Das Türchen zeigt den Verweis erst, wenn der Abend vorbei ist.
export const TAGE = [
  { n: 1,  ort: "Marianas Musikfenster", adresse: "Lindenstraße 9", lat: 53.632644, lon: 11.418544, video: "https://youtube.com/shorts/Xb93vwj7byM" },
  { n: 2,  ort: "Goethe-Gymnasium", adresse: "Johannes-R.-Becher-Straße 10, vor der Aula", lat: 53.637029, lon: 11.393113, video: "https://youtube.com/shorts/DHsudbkNiyg" },
  { n: 3,  ort: "Ärztehaus", adresse: "Rahlstedter Straße 29", lat: 53.647925, lon: 11.36507, video: "https://youtube.com/shorts/HA8hxRpqhhg" },
  { n: 4,  ort: "Karl-Liebknecht-Platz", adresse: "Karl-Liebknecht-Platz 6", lat: 53.622907, lon: 11.404584, video: "https://youtube.com/shorts/07hjV5W4ih4" },
  { n: 5,  ort: "Mueßer Holz", adresse: "Keplerplatz", lat: 53.591134, lon: 11.467235, video: "https://youtube.com/shorts/JEEHbIK_HGw" },
  { n: 6,  ort: "St. Anna", adresse: "Klosterstraße 26", lat: 53.627205, lon: 11.413004, video: "https://youtube.com/shorts/gvAMJuT-IuY" },
  { n: 7,  ort: "Stephanus-Hof", adresse: "Körnerstraße 7", lat: 53.631752, lon: 11.4158, video: "https://youtube.com/shorts/7U-4q4_7YYk" },
  { n: 8,  ort: "Kreativkaufhaus", adresse: "Klöresgang 5", lat: 53.629212, lon: 11.409166, video: "https://youtube.com/shorts/HA9-AOjCApI" },
  { n: 9,  ort: "Demmlerplatz", adresse: "Demmlerplatz 1", lat: 53.631281, lon: 11.399823, video: "https://youtube.com/shorts/N8WurqEd8X8" },
  { n: 10, ort: "PAUL Holzwerkstatt", adresse: "Hof der Werderstraße 19a", lat: 53.636233, lon: 11.421565, video: "https://youtube.com/shorts/D3Tac8soT8A" },
  { n: 11, ort: "Nachbarschaftstreff Weststadt", adresse: "Lessingstraße 26a", lat: 53.634552, lon: 11.392194, video: "https://youtube.com/shorts/fkaQmjLSi1k" },
  { n: 12, ort: "Hof Familie Scharf", adresse: "Hof in der Bornhövedstraße 58", lat: 53.634369, lon: 11.427547, video: "https://youtube.com/shorts/xHSoLQXgf00" },
  { n: 13, ort: "Schwerin singt", adresse: "Alter Garten 1", lat: 53.6266, lon: 11.416541, uhr: 17 },
  { n: 14, ort: "Alte Post", adresse: "vor der Alten Post am Berliner Platz 4", lat: 53.598463, lon: 11.448603, video: "https://youtube.com/shorts/6x0rCr3j108" },
  { n: 15, ort: "Paulskirche", adresse: "Am Packhof 8", lat: 53.632027, lon: 11.40845, video: "https://youtube.com/shorts/nf0nuhyK8LA" },
  { n: 16, ort: "Skatepark Lankow", adresse: "Ratzeburger Straße 44", lat: 53.651721, lon: 11.360642, video: "https://youtube.com/shorts/8T2UlGk-4U4" },
  { n: 17, ort: "Flotte Weihnachten", adresse: "Werderstraße 140", lat: 53.626226, lon: 11.419558, video: "https://youtube.com/shorts/6M01qsIZmuU" },
  { n: 18, ort: "Taschengarten Münzstraße", adresse: "Münzstraße / Fischerstraße", lat: 53.630729, lon: 11.418075, video: "https://youtube.com/shorts/A6sUIe0Rx1E" },
  { n: 19, ort: "Freilichtmuseum", adresse: "Alte Crivitzer Landstraße 13", lat: 53.600172, lon: 11.478685, video: "https://youtube.com/shorts/Df1m4i1kJe0" },
  { n: 20, ort: "Hotel Speicher", adresse: "Uferpromenade", lat: 53.641334, lon: 11.419895, video: "https://youtube.com/shorts/jK_VdQAax4A" },
  { n: 21, ort: "Domportal", adresse: "Am Dom", lat: 53.629723, lon: 11.414431, video: "https://youtube.com/shorts/_3UZ2KnoB1w" },
  { n: 22, ort: "Café Löwenherz", adresse: "Obotritenring 245", lat: 53.624598, lon: 11.400154, video: "https://youtube.com/shorts/IKCU9rRZAxw" },
  { n: 23, ort: "Ziegenmarkt", adresse: "Ziegenmarkt 11", lat: 53.632128, lon: 11.41994, video: "https://youtube.com/shorts/DMUNCgU2_Z4" }
];
// Wer spielt, steht hier verschleiert, damit weder Suchmaschinen noch ein flüchtiger Blick es vorab verraten.
// Nicht von Hand ändern: `node werkzeug/act.mjs 4 "Name"` trägt einen Act ein.
/* ACTS-ANFANG */
export const ACTS = {
  1: "ORQXGwIGBB1UNAkeTjsRDwZYMhsAABELGFguExMNCQIR",
  2: "NjQiNTA=",
  3: "MBBFOQ+r0wAfttMCEw==",
  4: "PBALFhEBDk4uAgQA",
  5: "PxQXHUMgDAIQEAITEQw=",
  6: "IxwJHgpIIRwRAhY=",
  7: "PhQfCAIcBBY=",
  8: "PhQfCAgHCAy3yRYX",
  9: "NhkEAQwaBgYRBhEXEUgnDxoPDh0U",
  10: "JxYKHAYAAA8Q",
  11: "IxBFJhQH",
  12: "MBAEAEM6CgwdGw==",
  13: "JxYNBQYaDABUBgwcBBw=",
  14: "JxoLGwBINgsVEhAeDxs=",
  15: "JxwLFQYGRQMdAUUwBgYPDxkcCw==",
  16: "MgcAGwYaRS0cGhdSMAsNGREHDBw=",
  17: "JhoEFhcaDB5UMRAd",
  18: "PxQBFgIcHw==",
  19: "PBwLBgYaDQESVSMdDwM=",
  20: "MRQXBQoPFg==",
  21: "MBoIGQIGEQEGEAw=",
  22: "OAALE0M7ChsY",
  23: "JhoIF0MpEU4wFBIc"
};
/* ACTS-ENDE */
export const KARTE = { bild: "bilder/karte-innenstadt.jpg", breite: 1500, hoehe: 1350, nord: 53.64463782485651, sued: 53.615320925750595, west: 11.3818359375, ost: 11.436767578125 };
