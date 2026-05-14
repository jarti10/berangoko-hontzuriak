/* ---------- DATA ---------- */

const PLAYERS = [
  { name: "Arti",    file: "arti.png"    },
  { name: "Beraza",  file: "beraza.png"  },
  { name: "Blas",    file: "blas.png"    },
  { name: "Eneko",   file: "eneko.png"   },
  { name: "Guille",  file: "guille.png"  },
  { name: "Hugo",    file: "hugo.png"    },
  { name: "Ima",     file: "ima.png"     },
  { name: "Jaime",   file: "jaime.png"   },
  { name: "Julen",   file: "julen.png"   },
  { name: "Julius",  file: "julius.png"  },
  { name: "Losada",  file: "losada.png"  },
  { name: "Magu",    file: "magu.png"    },
  { name: "Manjon",  file: "manjon.png"  },
  { name: "Oliver",  file: "oliver.png"  },
  { name: "Peru",    file: "peru.png"    },
];
const COACH = { name: "Itu", role: "Entrenador", file: "itu.png" };

const PHOTOS = Array.from({ length: 17 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `public/photos/${n}.jpg`, alt: `Berangoko Hontzuriak — Recuerdo ${n}` };
});

const SHORT = "Berango";

const LEAGUE_MATCHES = [
  { j: "J1",  date: "28.09.25", local: "Berangoko Hontzuriak",                  away: "Barrena Berri SBK",                  ls: 68,  as: 73,  win: false },
  { j: "J2",  date: "05.10.25", local: "Independiente 1975",                    away: "Berangoko Hontzuriak",               ls: 35,  as: 82,  win: true  },
  { j: "J3",  date: "12.10.25", local: "Berangoko Hontzuriak",                  away: "Urbegi Balmaseda",                   ls: 90,  as: 81,  win: true  },
  { j: "J4",  date: "19.10.25", local: "Mungia SK",                             away: "Berangoko Hontzuriak",               ls: 53,  as: 47,  win: false },
  { j: "J5",  date: "26.10.25", local: "Berangoko Hontzuriak",                  away: "Escolapios",                         ls: 62,  as: 66,  win: false },
  { j: "J6",  date: "02.11.25", local: "Kibuc Basauri BSK",                     away: "Berangoko Hontzuriak",               ls: 84,  as: 74,  win: false },
  { j: "J7",  date: "09.11.25", local: "Berangoko Hontzuriak",                  away: "OSK Gorosti Portugalete",            ls: 88,  as: 81,  win: true  },
  { j: "J8",  date: "16.11.25", local: "Bekoaberri Erandio SBT",                away: "Berangoko Hontzuriak",               ls: 54,  as: 57,  win: true  },
  { j: "J9",  date: "23.11.25", local: "Reh. Bilconver XXI Ugeraga",            away: "Berangoko Hontzuriak",               ls: 66,  as: 118, win: true  },
  { j: "J10", date: "30.11.25", local: "Berangoko Hontzuriak",                  away: "Matienako Zezenak",                  ls: 93,  as: 49,  win: true  },
  { j: "J11", date: "14.12.25", local: "Zornotza ST",                           away: "Berangoko Hontzuriak",               ls: 72,  as: 85,  win: true  },
  { j: "J12", date: "11.01.26", local: "Berangoko Hontzuriak",                  away: "La Parra Deusto C.B. Águilas Salde", ls: 85,  as: 74,  win: true  },
  { j: "J13", date: "18.01.26", local: "Getxo SBT",                             away: "Berangoko Hontzuriak",               ls: 50,  as: 77,  win: true  },
  { j: "J14", date: "25.01.26", local: "Barrena Berri SBK",                     away: "Berangoko Hontzuriak",               ls: 59,  as: 100, win: true  },
  { j: "J15", date: "01.02.26", local: "Berangoko Hontzuriak",                  away: "Independiente 1975",                 ls: 111, as: 49,  win: true  },
  { j: "J16", date: "08.02.26", local: "Urbegi Balmaseda",                      away: "Berangoko Hontzuriak",               ls: 92,  as: 74,  win: false },
  { j: "J17", date: "15.02.26", local: "Berangoko Hontzuriak",                  away: "Mungia SK",                          ls: 120, as: 63,  win: true  },
  { j: "J18", date: "22.02.26", local: "Escolapios",                            away: "Berangoko Hontzuriak",               ls: 80,  as: 93,  win: true  },
  { j: "J19", date: "01.03.26", local: "Berangoko Hontzuriak",                  away: "Kibuc Basauri BSK",                  ls: 76,  as: 58,  win: true  },
  { j: "J20", date: "08.03.26", local: "OSK Gorosti Portugalete",               away: "Berangoko Hontzuriak",               ls: 69,  as: 88,  win: true  },
  { j: "J21", date: "15.03.26", local: "Berangoko Hontzuriak",                  away: "Bekoaberri Erandio SBT",             ls: 64,  as: 50,  win: true  },
  { j: "J22", date: "22.03.26", local: "Berangoko Hontzuriak",                  away: "Reh. Bilconver XXI Ugeraga",         ls: 82,  as: 44,  win: true  },
  { j: "J23", date: "29.03.26", local: "Matienako Zezenak",                     away: "Berangoko Hontzuriak",               ls: 49,  as: 64,  win: true  },
  { j: "J24", date: "19.04.26", local: "Berangoko Hontzuriak",                  away: "Zornotza ST",                        ls: 82,  as: 74,  win: true  },
  { j: "J25", date: "26.04.26", local: "La Parra Deusto C.B. Águilas Salde",    away: "Berangoko Hontzuriak",               ls: 49,  as: 64,  win: true  },
  { j: "J26", date: "01.05.26", local: "Berangoko Hontzuriak",                  away: "Getxo SBT",                          ls: 78,  as: 83,  win: false },
];

const FINAL_FOUR = [
  { phase: "Semifinal", date: "09.05.26", local: "Kibuc Basauri BSK",   away: "Berangoko Hontzuriak", ls: 81, as: 90, win: true,  trophy: false },
  { phase: "Final",     date: "10.05.26", local: "Getxo SBT",           away: "Berangoko Hontzuriak", ls: 71, as: 87, win: true,  trophy: true  },
];

window.PLAYERS = PLAYERS;
window.COACH = COACH;
window.PHOTOS = PHOTOS;
window.LEAGUE_MATCHES = LEAGUE_MATCHES;
window.FINAL_FOUR = FINAL_FOUR;
window.SHORT = SHORT;
