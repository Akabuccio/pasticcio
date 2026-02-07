
import { Scene } from './types';

export const TIMELINE: Scene[] = [
  {
    id: 'hero',
    title: 'Pietro Rizzo',
    subtitle: 'Il Custode dello Scrigno',
    trigger: 0,
    imagePrompt: 'A dramatic high-contrast portrait of Pietro Rizzo, a charismatic Italian man in a modern black chef apron, holding an antique ornate copper "pasticcio" mold like a sacred relic. Dimly lit Renaissance-style room, warm amber lighting reflecting on copper. Cinematic quality.',
    narrative: 'Non è solo cucina. È un patto col tempo. Mi chiamo Pietro e custodisco il segreto dello Scrigno Ferrarese.',
    parallaxItems: []
  },
  {
    id: 'prologue-rome',
    title: 'Le Origini',
    subtitle: 'La Fortezza di Apicio (I Sec. d.C.)',
    trigger: 0.15,
    imagePrompt: 'Ancient Roman kitchen, stone hearths, smoke. Apicius, a wealthy Roman noble in white toga, sealing a pastry crust filled with thrushes and sow udder. Pietro Rizzo stands in the background shadows, watching intensely. Warm flickering torchlight. Cinematic wide shot.',
    narrative: 'Tutto ebbe inizio qui, tra i fumi del De Re Coquinaria. La crosta non era cibo: era una barriera, un caveau edibile per carni preziose.',
    dialogue: {
      speaker: 'Pietro',
      text: 'Apicio... non stai cucinando una cena. Stai costruendo una fortezza per il gusto.'
    },
    parallaxItems: [
      { type: 'coin', speed: 0.8, position: { x: 10, y: 20 } },
      { type: 'pasta', speed: 0.5, position: { x: 80, y: 40 } }
    ]
  },
  {
    id: 'scene-renaissance',
    title: 'Il Rinascimento',
    subtitle: 'Il Pastiz del Duca (1528)',
    trigger: 0.35,
    imagePrompt: 'A lavish Estense banquet in Ferrara. Long tables with gold plates. Cristoforo di Messisbugo, a master chef in Renaissance clothing, dusting a giant golden pastry with sugar and cinnamon. Elegant nobles. Golden light, opulence, dark wood background.',
    narrative: 'A Ferrara, Messisbugo compie l\'alchimia. Introduce la frolla dolce. Il contrasto "Apollineo" tra il salato del ragù e il dolce della crosta trasforma il cibo in arte di corte.',
    parallaxItems: [
      { type: 'spice', speed: 1.2, position: { x: 20, y: 15 } },
      { type: 'truffle', speed: 0.9, position: { x: 70, y: 60 } }
    ]
  },
  {
    id: 'scene-ghetto',
    title: 'Il Segreto del Rame',
    subtitle: 'Ombre ed Esoterismo (XVIII Secolo)',
    trigger: 0.55,
    imagePrompt: 'Interior of a dark 18th-century kitchen in the Ferrara Ghetto. Moonlight through a narrow window. A table with copper molds showing esoteric star and moon symbols. Pietro Rizzo using a small mirror to read a hidden message inside a mold. Noir atmosphere, mystical shadows.',
    narrative: 'Nel Ghetto, il Pasticcio si vela di mistero. Gli stampi in rame non sono solo strumenti, ma messaggi esoterici. Stelle e lune leggibili solo tramite specchi, portando varianti occulte ai funghi.',
    parallaxItems: [
      { type: 'truffle', speed: 0.7, position: { x: 15, y: 80 } },
      { type: 'spice', speed: 1.5, position: { x: 85, y: 10 } }
    ]
  },
  {
    id: 'scene-artusi',
    title: 'La Canonizzazione',
    subtitle: 'Pellegrino Artusi (1891)',
    trigger: 0.75,
    imagePrompt: 'A cozy Victorian parlor. Pellegrino Artusi, an elderly gentleman with white sideburns, writing in a large ledger book. A steaming Pasticcio Ferrarese sits on the desk next to a quill. Warm library lighting, parchment, ink wells.',
    narrative: 'Artusi lo firma per sempre. Ricetta n. 349. "Complicatissimo e eccellente". Il Pasticcio esce dalle corti ed entra nel mito nazionale.',
    parallaxItems: [
      { type: 'pasta', speed: 0.4, position: { x: 30, y: 50 } },
      { type: 'coin', speed: 0.6, position: { x: 90, y: 70 } }
    ]
  },
  {
    id: 'conversion',
    title: 'Il Futuro',
    subtitle: 'DE.C.O. 2024',
    trigger: 0.9,
    imagePrompt: 'A modern, ultra-sleek black kitchen counter. A perfect Pasticcio Ferrarese cut in half, revealing rich macaroni and ragu inside. Elegant packaging nearby with a "DE.C.O. Ferrara" seal. Soft focus background of the Estense Castle. Professional food photography.',
    narrative: 'Oggi la storia è nelle tue mani. Lo scrigno è pronto ad aprirsi di nuovo.',
    parallaxItems: []
  }
];
