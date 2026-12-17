// grupo|variação|cor|lances|plano
const MAIS=`Italiana|Giuoco Piano com d4|B|e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5|Centro forte; após d5, ative as peças.
Ruy Lopez|Das Trocas|B|e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4|Troque peças: seus peões são melhores no final.
Ruy Lopez|Marshall|P|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6|Um peão por ataque duradouro no rei.
Escocesa|Clássica|B|e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7|Abra o centro cedo e ganhe espaço.
Vienense|Gambito|B|e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4|Um Gambito do Rei melhorado.
Quatro Cavalos|Espanhola|B|e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6|Simetria sólida; busque Bg5.
Philidor|Hanham|P|e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O|Compacta: depois c6 e b5.
Siciliana|Sveshnikov|P|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5|Aceite o buraco em d5 em troca de atividade.
Siciliana|Scheveningen|P|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 e6 Be2 Be7 O-O O-O|Centro pequeno e flexível.
Siciliana|Alapin|B|e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6|Construa o centro e evite a teoria pesada.
Siciliana|Fechada|B|e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6|Ataque lento com f4.
Defesa Francesa|Winawer|P|e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7|Dobre os peões e ataque c3.
Defesa Francesa|Tarrasch|B|e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2|Sustente d4 sem permitir a cravada.
Defesa Pirc|Austríaca|P|e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O|Deixe o centro crescer e golpeie com c5.
Alekhine|Moderna|P|e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6|Provoque os peões e depois ataque-os.
Eslava|Principal|P|d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6|Segure d5 sem prender o bispo.
Gambito da Rainha|Contragambito Albin|P|d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3|O peão d4 atrapalha as brancas.
Nimzo-Índia|Rubinstein|P|d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5|Controle e4 e pressione o centro.
Índia da Dama|Fianqueto|P|d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O|Domine e4 pela diagonal.
Grünfeld|Trocas|P|d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7|Ataque o centro branco de longe.
Benoni|Moderna|P|d4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6|Maioria na ala da dama.
Holandesa|Leningrado|P|d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O|Lute por e4 e ataque o rei.
Catalã|Aberta|B|d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 Be7 O-O O-O Qc2|Pressão do bispo g2.
Réti|Principal|B|Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3|Controle o centro de longe.
Ataque Índio do Rei|Principal|B|Nf3 d5 g3 Nf6 Bg2 e6 O-O Be7 d3 O-O Nbd2 c5 e4|O mesmo esquema contra quase tudo.
Larsen|Principal|B|b3 e5 Bb2 Nc6 e3 d5 Bb5 Bd6|Pressione e5 com o bispo b2.
Armadilhas|Mate de Legal|B|e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#|A dama é isca: três peças dão mate.
Armadilhas|Mate Pastor|B|e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#|Conheça para nunca cair: defenda f7.
Armadilhas|Blackburne Shilling|P|e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#|Se pegarem e5, ataque g2.
Armadilhas|Arca de Noé|P|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4|Os peões prendem o bispo.
Armadilhas|Elefante|P|d4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8|O cavalo cravado não estava cravado.
Armadilhas|Englund|P|d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#|Castiga o desenvolvimento automático.
Armadilhas|Mate do Louco|P|f3 e5 g4 Qh4#|Nunca abra a diagonal do seu rei.`.split("\n").map(x=>x.split("|"));
