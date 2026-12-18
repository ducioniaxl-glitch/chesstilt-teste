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
Armadilhas|Mate do Louco|P|f3 e5 g4 Qh4#|Nunca abra a diagonal do seu rei.
Italiana|Fried Liver (Fígado Frito)|B|e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4|Sacrifica o cavalo para caçar o rei no centro.
Gambito Dinamarquês|Principal|B|e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2|Dois peões por desenvolvimento e ataque.
Smith-Morra|Aceito|B|e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 e6 O-O|Peão por tempo contra a Siciliana.
Siciliana|Najdorf: Peão Envenenado|P|e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3|A linha mais afiada do xadrez moderno.
Siciliana|Dragão Acelerado|P|e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 O-O|Contra o Bloqueio Maróczy, troque peças e pressione d4.
Gambito Stafford|Principal|P|e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Be2 h5|Armadilha famosa nas partidas rápidas.
Gambito Budapeste|Principal|P|d4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 e3 Ngxe5|Recupere o peão com atividade.
Benko|Aceito|P|d4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6|Peão por pressão nas colunas a e b.
Trompowsky|Principal|B|d4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 d5 Qb6 Qc2|Fuja da teoria e jogue por ideias.
Veresov|Principal|B|d4 d5 Nc3 Nf6 Bg5 Nbd7 f3 c6 Qd2 e6 O-O-O Qa5|Roque grande e ataque no rei.
Jobava London|Principal|B|d4 Nf6 Nc3 d5 Bf4 e6 e3 Bd6 Bxd6 cxd6|Londres agressivo com Cc3.
Bird|Principal|B|f4 d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2 c5|Controle de e5 com estrutura holandesa invertida.
Defesa Moderna|Principal|P|e4 g6 d4 Bg7 Nc3 d6 Nf3 Nf6 Be2 O-O O-O|Deixe o centro crescer e ataque-o.
Nimzowitsch|Principal|P|e4 Nc6 d4 d5 e5 Bf5 Nf3 e6 Be2 Nge7|Ideias parecidas com a Francesa, de peças mais ativas.
Ruy Lopez|Chigorin|B|e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7|A linha clássica das partidas de campeonato mundial.
Escocesa|Gambito Escocês|B|e4 e5 Nf3 Nc6 d4 exd4 Bc4 Bc5 c3 Nf6 e5 d5 Bb5 Ne4 cxd4 Bb6|Centro aberto e peças ativas.
Escandinava|Moderna Qa5|P|e4 d5 exd5 Qxd5 Nc3 Qa5 d4 c6 Nf3 Bf5 Bc4 e6 Bd2|Dama ativa e estrutura sólida.
Gambito da Rainha|Recusado Ortodoxo|P|d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6|Estrutura clássica, base de décadas de teoria.
Gambito da Rainha|Tarrasch|P|d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O|Peão isolado em troca de atividade.
Eslava|Meran|P|d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 a6|Complicações com peões na ala da dama.
Grünfeld|Variante Russa|P|d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Bg4|Contra-ataque ao centro de brancas.
Índia do Rei|Quatro Peões|P|d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5|Ataque central, risco de contra-golpe.
Catalã|Fechada|B|d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6|Bispo g2 pressiona o centro e a coluna c.
Defesa Francesa|Clássica Steinitz|P|e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5|Briga pelo centro após e5.
Alekhine|Quatro Peões|P|e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5|Centro enorme contra peças ativas.
Pirc|Clássica|P|e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6|Sistema flexível e resistente.
Partidas famosas|Imortal (Anderssen x Kieseritzky)|B|e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#|Sacrifica as duas torres e a dama para dar mate com peças menores.
Partidas famosas|Ópera (Morphy x Duque)|B|e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#|Desenvolvimento rápido e sacrifícios que abrem o rei.
Partidas famosas|Sempre-Viva (Anderssen x Dufresne)|B|e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#|Gambito Evans que termina num mate de bispos.`.split("\n").map(x=>x.split("|"));
