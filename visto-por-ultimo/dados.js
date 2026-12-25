/* ============ HISTÓRIA ============ */
const LIM_ALIADO=55, LIM_BLOQ=8;
const CONTATOS={
 bia:{n:'Bia 🌻',full:'Beatriz Alves',av:'bia',tel:'(84) 99814-2207'},
 caio:{n:'Caio (não atender)',full:'Caio Rivera',av:'caio',tel:'(84) 99630-1313'},
 teo:{n:'Téo Lab Jornal',full:'Teodoro Anjos',av:'teo',tel:'(84) 98127-4460'},
 desc:{n:'Desconhecido',full:'Júlia Andrade',av:'desc',tel:'(84) 99402-7718'},
 vertice:{n:'vertice.talentos',full:'Vértice Talentos',av:'vertice',dm:1},
 nada:{n:'nada_pra_ver',full:'nada_pra_ver',av:'nada',dm:1}
};
const CHATS=['bia','caio','teo','desc'];
/* tipos: d=dia  t=deles  m=Lara  v=você  ta/ma=áudio  ts=figurinha  tx/mx=apagada  s=sistema */
const HIST={
bia:[['d','quinta, 6 de junho'],['t','10:12','amigaaaa bora almoçar no RU'],['m','10:20','hj não dá, tô resolvendo umas coisas'],['t','10:20','que coisas 👀'],['m','10:24','coisa de banco. chatice'],['t','10:25','credo kkkkk boa sorte'],
 ['d','sábado, 8 de junho'],['m','11:02','cê já teve a sensação de ter alguém te olhando?'],['t','11:03','tipo o crush??'],['m','11:03','tipo um carro'],['ta','11:05','Amiga, cê tá vendo série demais. Vem dormir aqui em casa, a gente faz brigadeiro e eu te protejo do carro assassino. Sério, vem.','0:14'],['ts','11:05','🐸','to de olho'],
 ['d','terça, 11 de junho'],['t','21:20','vc vai sair hj?'],['m','21:26','não, vou dormir cedo'],['t','21:26','jura'],['t','21:27','tá frio né, fica em casa mesmo'],['tx','22:33'],['tx','22:34'],['t','22:47','me liga quando vir isso'],
 ['d','quarta, 12 de junho'],['t','08:15','Lara?'],['t','11:40','a prof perguntou de vc'],['d','quinta, 13 de junho'],['t','07:58','sua mãe me ligou. LARA.']],
caio:[['d','domingo, 2 de junho'],['m','19:10','para de ligar, caio'],['t','19:11','é importante'],['m','19:11','sempre é'],
 ['d','terça, 11 de junho'],['t','18:32','to na frente do seu predio'],['m','18:33','vai embora'],['t','18:33','aquele carro ta aqui de novo'],['m','18:34','como você sabe do carro?'],['tx','18:35'],['t','18:36','so entra e tranca a porta'],['m','18:36','você tá me seguindo?'],['t','18:37','n é isso'],['m','18:40','some da minha vida. sério.'],['ta','18:44','Tá. Beleza. Eu sumo. Mas se acontecer alguma coisa contigo, eu vou… (o áudio corta)','0:09']],
teo:[['d','segunda, 3 de junho'],['t','14:02','Oi, Lara! Consegui recuperar aquele arquivo que você pediu.'],['m','14:05','vc é um gênio'],['t','14:06','Longe disso rs. Só não conta pro professor que eu usei o lab.'],
 ['d','domingo, 9 de junho'],['m','20:31','téo, dá pra esconder um arquivo no celular? tipo MUITO escondido'],['t','20:33','Dá, sim. Posso perguntar por quê?'],['m','20:33','melhor não'],['t','20:34','Tá bem. Me traz o aparelho amanhã no lab.'],
 ['d','terça, 11 de junho'],['mx','22:52'],['t','22:53','Lara? Você apagou?'],['t','22:58','Estou ficando preocupado. Me responde quando puder, por favor.'],
 ['d','quarta, 12 de junho'],['t','10:47','Você não veio. A sua cadeira ficou vazia e eu passei a aula inteira olhando pra ela. Desculpa, isso soou estranho.']],
desc:[['d','sexta, 7 de junho'],['t','23:48','para de procurar.'],['t','23:48','você tá escrevendo em lugar que não devia.'],['m','23:50','quem é?'],['t','23:51','alguém que procurou antes de você.'],
 ['d','segunda, 10 de junho'],['t','12:20','terça. do jeito que combinamos.'],['t','12:20','ninguém pode saber. NINGUÉM.'],['m','12:31','ok'],['tx','12:32'],
 ['d','terça, 11 de junho'],['s','23:12','Chamada de voz perdida'],['t','23:31','você não veio.'],['d','quarta, 12 de junho'],['t','00:14','eu avisei.']],
vertice:[['d','15 de abril'],['t','16:40','Oi, Lara! 😊 Vimos que você é estudante. Temos uma vaga de atendimento remoto com a sua cara!'],['m','16:52','oi! uma amiga me falou de vocês mesmo'],['t','16:52','Que ótimo! Indicação passa na frente. É só mandar foto do documento, uma selfie e a assinatura digital. ✨'],['m','17:10','mandei'],['d','4 de junho'],['m','09:15','por que tem um empréstimo no meu nome?'],['t','09:16','Não entendemos a sua mensagem. 😊']],
nada:[['d','20 de maio'],['m','23:15','quem é você? curte tudo e nunca fala nada'],['tx','23:19'],['t','23:20','ninguem'],['d','8 de junho'],['t','03:10','cuidado com o carro prata'],['m','03:11','QUEM É VOCÊ'],['tx','03:12']]
};

/* ============ PISTAS ============ */
const PISTAS={
 bilhete:{n:'O bilhete de “J.”',i:'✉️',d:'“Plataforma 7, 23h. Vem sem celular.” Estava na foto do café, de segunda.',c:1,dica:'Na Galeria, amplie a foto do café. Tem um papel embaixo do pires.'},
 passagem:{n:'Passagem de ônibus',i:'🎫',d:'Terça, 23h30, Serra Clara → Porto do Sal. Plataforma 7. Só ida.',c:1,dica:'Veja os e-mails da Lara. Alguém comprou uma passagem.'},
 chamada:{n:'Chamada perdida, 23:12',i:'📵',d:'O Desconhecido deixou recado: “O ônibus sai já, já. Cadê você?”',c:1,dica:'Em Ligações, ouça o recado da chamada perdida de terça.'},
 carro:{n:'Carro prata',i:'🚗',d:'Placa RVT-4E21. Parado de madrugada na frente do prédio dela.',c:1,dica:'Na Galeria, amplie a foto tirada da janela. Olhe a placa.'},
 diario:{n:'“Três noites seguidas”',i:'📓',d:'Nas Notas, Lara escreveu que um carro a vigiava e que ninguém acreditava.',c:1,dica:'Nas Notas, leia o que a Lara escreveu de madrugada.'},
 vaga:{n:'Vaga na Vértice',i:'💼',d:'Trabalho remoto fácil. Pediram documento, selfie e assinatura digital.',c:1,dica:'Nos e-mails, há uma proposta de emprego boa demais.'},
 conta:{n:'@nada_pra_ver',i:'👁️',d:'Conta sem rosto que curtiu todas as fotos da Lara. Todas.',c:1},
 mudas:{n:'Ligações mudas',i:'☎️',d:'Desde quarta, o 3221-0417 liga para o celular da Lara. Só chiado e batidas.',c:1,dica:'Em Ligações, veja o telefone fixo que insiste desde quarta.'},
 placa:{n:'Dono do carro',i:'🪪',d:'A placa RVT-4E21 está no nome de Vértice Talentos Ltda.',c:2,dica:'Chegou hoje um e-mail com o resultado de uma consulta de placa.'},
 emprestimo:{n:'Empréstimo de R$ 8.400',i:'💸',d:'Feito em nome da Lara, com a selfie dela. Ela nunca pediu.',c:2,dica:'Chegou hoje um e-mail de cobrança. Leia até o fim.'},
 ameaca:{n:'O e-mail anônimo',i:'🕳️',d:'Sabia do ônibus e que o celular estava com 12% de bateria, às 22:31.',c:2,dica:'O e-mail mais feio está na pasta de spam.'},
 bateria:{n:'Bateria+',i:'🔋',d:'Falso economizador. Envia localização e nível de bateria para outra pessoa.',c:2,dica:'O celular descarrega rápido demais. Em Ajustes, abra Bateria.'},
 julia:{n:'Júlia Andrade',i:'🎓',d:'Repórter do jornal da faculdade. Investigava a Vértice e sumiu do curso em abril.',c:2},
 nota:{n:'Nota AURORA',i:'🔐',d:'Onze alunos enganados, todos indicados por alguém de dentro. E um arquivo escondido.',c:2,dica:'A senha da nota trancada é um ano. A foto antiga do avô mostra qual.'},
 reflexo:{n:'O reflexo no espelho',i:'🪞',d:'Alguém de pulseira de girassol instalou o Bateria+ no celular da Lara.',c:3,dica:'Na Galeria há fotos restauradas. Amplie a do espelho e procure atrás da Lara.'},
 planilha:{n:'Indicador GIRASSOL-07',i:'🧾',d:'Planilha da Vértice: um único indicador para todos os alunos.',c:3,dica:'Amplie a captura de tela restaurada. Leia a coluna “indicador”.'},
 linha12:{n:'A linha 12',i:'🏠',d:'O próximo da lista mora na Rua das Acácias, 48. É você.',c:3},
 arquivo:{n:'LEIA_ME.aurora',i:'🗝️',d:'O plano B da Lara: se desse errado, iria para onde o avô a ensinou a rebobinar filme.',c:3,dica:'A nota trancada ensina uma sequência em Ajustes: avião liga, desliga, liga. Depois, três toques no nome do aparelho.'},
 ingresso:{n:'Ingresso do Cine Aurora',i:'🎞️',d:'Rua do Porto, 210. Fone 3221-0417.',c:3,dica:'Amplie a foto restaurada do ingresso. Leia o rodapé.'},
 batidas:{n:'Uma batida para sim',i:'✊',d:'Lara está viva, sozinha e presa na cabine de projeção do Cine Aurora.',c:3},
 contacaio:{n:'O adesivo “13”',i:'🛹',d:'O skate da conta anônima é o do Caio. Era ele quem curtia tudo.',c:2,x:1},
 primeiro:{n:'A mensagem apagada',i:'🫥',d:'De Lara para Téo: “não confia em quem perguntar do celular primeiro”.',c:2,x:1},
 voz:{n:'A voz da recrutadora',i:'🎙️',d:'Júlia gravou a ligação: voz de menina, doce, que termina com “confia, flor”.',c:3,x:1},
 doze:{n:'“12% de bateria”',i:'💬',d:'Bia disse com quanto de bateria Lara saiu de casa. Só quem lia o Bateria+ saberia.',c:3,x:1}
};
const N_PISTAS=Object.keys(PISTAS).length;
const DEDUCOES=[
 {id:'q1',c:1,q:'O que Lara ia fazer na terça à noite?',p:[['bilhete','passagem']],r:'Encontrar “J.” na plataforma 7 e sair da cidade. Lara não fugiu por impulso. Ela tinha um plano.'},
 {id:'q2',c:1,q:'Ela chegou a embarcar?',p:[['passagem','chamada'],['bilhete','chamada']],r:'Não. Às 23:12 ainda esperavam por ela na rodoviária. Lara sumiu no caminho.'},
 {id:'q3',c:1,q:'O carro era coisa da cabeça dela?',p:[['diario','carro']],r:'Não era paranoia. O carro existe, tem placa e passou noites na frente do prédio.'},
 {id:'q4',c:2,q:'Quem mandava o carro?',p:[['carro','placa'],['placa','vaga']],r:'A Vértice. A mesma empresa simpática que ofereceu o emprego.'},
 {id:'q5',c:2,q:'O que a Vértice faz com quem contrata?',p:[['vaga','emprestimo']],r:'Não existe vaga. Com documento, selfie e assinatura, eles pegam empréstimos no nome dos estudantes.'},
 {id:'q6',c:2,q:'Como a ameaça sabia tanto?',p:[['ameaca','bateria']],r:'O próprio celular contava. Alguém pegou o aparelho da Lara, com a senha, e instalou o espião.'},
 {id:'q7',c:3,q:'Quem instalou o espião?',p:[['bateria','reflexo']],r:'Alguém que estava na festa, sabia a senha e usa uma pulseira de girassol.'},
 {id:'q8',c:3,q:'Quem entregava os alunos?',p:[['planilha','reflexo'],['planilha','voz']],r:'GIRASSOL-07. A mesma pessoa que instalou o espião recebia para indicar os amigos.'},
 {id:'q9',c:3,q:'De onde vêm as ligações mudas?',p:[['mudas','ingresso']],r:'Do Cine Aurora, fechado desde 1994. O telefone de lá ainda funciona. Alguém está lá dentro. Ligue de volta.'}
];

/* ============ CENAS DE CONVERSA ============
 q(S)=condição, dl=espera em s, m=mensagens, c=escolhas {t,cf,fx,r,go,se} */
const tem=(...a)=>a.every(x=>S.pistas[x]), fl=x=>!!S.fl[x], pf=(k)=>S.conf[k];
const CENAS={
/* ---- DIA 1 ---- */
bia1:{k:'bia',q:()=>S.cap==1&&fl('desbloq'),dl:5,m:['LARA???','meu deus vc ta online','LARA RESPONDE',{x:1},'…não é vc né','quem ta com o celular dela??'],c:[
 {t:'Calma. Achei o aparelho na rua hoje. Quero ajudar.',cf:10,r:['aaaaa obrigada obrigada','achei que era alguém fazendo piada','fizeram piada já, acredita?'],go:'bia2'},
 {t:'Quem é você primeiro?',cf:-4,r:['quem sou EU??','eu sou a pessoa que não dorme há três dias','mas ok. justo.'],go:'bia2'},
 {t:'Sou da família.',cf:-10,r:['que família','eu conheço a família dela TODA','tá. finge que eu acredito'],go:'bia2'}]},
bia2:{k:'bia',m:['sou a Bia. melhor amiga dela desde a sexta série',{a:'Olha, eu não sei quem você é, mas esse celular é a única coisa que sobrou dela, entendeu? Eu fico vendo se ela aparece online igual uma idiota.',d:'0:12'},'vc achou onde??'],c:[
 {t:'Num banco, na Rua das Acácias.',cf:8,fx:()=>{S.fl.contouRua=1},r:['acácias??','ela nem anda por ali','que estranho','me conta TUDO que vc achar tá? não leva pra polícia ainda, eles só atrapalham']},
 {t:'Prefiro não dizer ainda.',cf:-4,r:['ok…','só não some tb, por favor','e me conta o que vc achar tá? tudo']}]},
bia3:{k:'bia',q:()=>S.cap==1&&S.feitas.bia2&&(tem('passagem')||tem('bilhete')),dl:14,m:['e aí','achou alguma coisa? QUALQUER coisa'],c:[
 {t:'Ela tinha uma passagem pra Porto do Sal. Terça, 23h30.',cf:12,rk:1,fx:()=>{S.fl.contouOnibus=1},r:['porto do sal???','ela não me falou NADA','ela ia sozinha? tinha alguém junto?',{s:'😭',c:'n aguento'},'obrigada por me contar. de vdd']},
 {t:'Ainda tô olhando. Te aviso.',cf:-2,r:['tá','desculpa, eu tô um saco né','é que ficar parada é pior']},
 {t:'Por que você perguntou se ela ia sair na terça?',cf:-8,fx:()=>{S.fl.desconfiou=1},r:['oi??','pq eu pergunto isso todo dia','a gente se fala TODO dia','nossa','que pergunta horrível']}]},
caio1:{k:'caio',q:()=>S.cap==1&&(S.feitas.bia1||S.visto.caio||S.play>80),dl:22,m:['quem é','a lara ta online','e a lara n ta em lugar nenhum','entao quem é'],c:[
 {t:'Alguém que quer achar ela. Me ajuda?',cf:10,r:['…','ta','ngm me pediu ajuda ate agr'],go:'caio2'},
 {t:'Achei o celular dela. Você é o ex?',cf:0,r:['ex','é','esse sou eu'],go:'caio2'},
 {t:'Alguém que leu a briga de vocês na terça.',cf:-8,r:['entao vc ja decidiu','igual todo mundo'],go:'caio2'}]},
caio2:{k:'caio',m:['a policia ja me chamou 2x','acham q fui eu'],c:[
 {t:'E foi?',cf:-6,r:['n','mas eu deixei ela sozinha aquela noite','entao sei la o q isso faz de mim']},
 {t:'Eu não acho nada ainda. Me conta da terça.',cf:12,r:['fui avisar do carro','ela achou q eu tava seguindo ela','fui embora 18h45. foi a ultima vez q vi ela','tava com a jaqueta verde. e brava']},
 {t:'O carro prata. Você viu também, né?',se:()=>tem('carro'),cf:16,r:['VC VIU','mano','eu achei q tava ficando maluco','para la toda noite. farol apagado motor ligado','anotei os dias: 5, 8, 11']}]},
teo1:{k:'teo',q:()=>S.cap==1&&nPistas()>=2,dl:10,m:['Oi. Desculpa escrever assim.','A Lara aparece online desde as 19h. Ela nunca fica online nesse horário.','Quem está usando o aparelho?'],c:[
 {t:'Achei na rua. Você é amigo dela?',cf:8,r:['Sou monitor do laboratório do jornal.','Amigo… eu gostaria de dizer que sim.'],go:'teo2'},
 {t:'Você sabe a que horas ela fica online?',cf:-8,r:['Soou péssimo, eu sei.','A gente fecha o jornal junto. Eu reparo em horário. Reparo em tudo, na verdade.'],go:'teo2'},
 {t:'Fica tranquilo. Tô tentando ajudar.',cf:6,r:['Todo mundo está. É o que me deixa intranquilo.'],go:'teo2'}]},
teo2:{k:'teo',m:['Ela me pediu uma coisa antes de sumir.','Não sei se devo falar disso com um estranho.'],c:[
 {t:'Não precisa contar agora. Só me diz se ela tava com medo.',cf:14,r:['Estava.','Ela trancou a porta do lab com a gente dentro. A Lara, que nunca tranca nada.','Vou dizer só isto: se achar uma nota trancada, a senha não é aniversário. É um ano. Ela disse “o ano em que o filme parou”.']},
 {t:'Faz três dias. Conta logo.',cf:-6,r:['Pressa foi o que ela teve.','Tem coisa nesse celular que não aparece. E a senha da nota é um ano. É tudo que eu vou dizer hoje.']}]},
desc1:{k:'desc',q:()=>S.cap==1&&(tem('bilhete')||tem('chamada')),dl:16,m:['desliga esse celular.','agora.'],c:[
 {t:'Cadê a Lara?',cf:8,r:['eu ia te perguntar a mesma coisa.'],go:'desc1b'},
 {t:'Quem é você?',cf:0,r:['errado. a pergunta é quem é VOCÊ.'],go:'desc1b'},
 {t:'Já passei seu número pra polícia.',cf:-8,r:['passou nada.','se tivesse passado eu já estaria morta de medo. mais.'],go:'desc1b'}]},
desc1b:{k:'desc',m:['não diz pra ninguém que falou comigo.','principalmente pra quem perguntar com carinho.'],c:[
 {t:'Não vou contar.',cf:10,r:['ela também disse isso.',{x:1}]},
 {t:'Isso é uma ameaça?',cf:-2,r:['é um conselho.','eu queria ter recebido.']}]},
/* ---- DIA 2 ---- */
desc2:{k:'desc',q:()=>S.cap==2,dl:7,ini:()=>{S.fl.julia=1;CONTATOS.desc.n='Júlia (Desconhecido)';CONTATOS.desc.av='julia'},m:['você não trocou o chip.','não apagou nada. não tentou vender.','então você não é um deles.','meu nome é Júlia.','eu tava na plataforma 7 na terça. fiquei até o ônibus sair.'],c:[
 {t:'Desculpa ter desconfiado de você.',cf:10,r:['tudo bem. eu desconfiaria de mim.'],go:'desc3'},
 {t:'Por que você escreveu “eu avisei”?',cf:5,r:['porque eu avisei pra ela sair de casa sem o celular.','e ela me mandou mensagem do celular.'],go:'desc3'},
 {t:'E como eu sei que não é mentira?',cf:0,r:['não sabe.','procura meu nome no navegador dela.'],go:'desc3'}]},
desc3:{k:'desc',m:['eu fiz a mesma vaga que ela. tenho 14 mil de dívida que nunca vi.','a gente ia entregar tudo pra uma promotora em Porto do Sal.'],c:[
 {t:'Você tá segura agora?',cf:14,r:['…','ninguém pergunta isso.','tô. durmo de sapato, mas tô.']},
 {t:'Você tem provas?',cf:4,r:['tenho as minhas. as do resto do pessoal estavam com ela.']},
 {t:'Quem te indicou pra vaga?',cf:8,r:['uma menina, por telefone. voz doce.','nunca disse o nome. só mandou eu pôr um código no formulário.','devia ter desconfiado de uma vaga com código.']}]},
bia_c2:{k:'bia',q:()=>S.cap==2&&S.feitas.desc2&&nPistas(2)>=1,dl:12,m:['bom diaa 😭 sonhei com ela','ela tava rindo e eu não conseguia chegar perto','vc descobriu quem é esse número desconhecido que falava com ela?'],c:[
 {t:'É uma menina chamada Júlia. Elas iam se encontrar.',cf:12,rk:2,fx:()=>{S.fl.entregouJulia=1},r:['júlia…','júlia do jornal?','nossa','obrigada por confiar em mim viu',{s:'🌻',c:'vc é luz'}]},
 {t:'Que número desconhecido? Eu não falei de nenhum.',cf:-6,fx:()=>{S.fl.deslize=1},r:['ué','ela comentou comigo uma vez','acho','sei lá, tô sem dormir, confundo tudo']},
 {t:'Não descobri nada sobre isso.',cf:2,r:['tá','se descobrir me fala antes de falar com a pessoa tá? pode ser perigoso']}]},
caio_c2:{k:'caio',q:()=>S.cap==2&&(S.conf.caio>=42||tem('contacaio')),dl:24,m:['tem uma coisa q eu n falei','aquela conta q curte tudo dela','é minha'],ini:()=>{S.fl.caioConfessou=1},c:[
 {t:'Por que você continuou olhando?',cf:10,r:['ela me bloqueou e eu n soube parar','dps vi o carro numa foto dela. no fundo','ai virou outra coisa. eu olhava o fundo das fotos, n ela','n to falando q é bonito']},
 {t:'Isso é perseguição, Caio.',cf:-4,r:['eu sei','quando ela aparecer eu apago e peço desculpa','uma vez so. e sumo de vdd']},
 {t:'Valeu por contar.',cf:8,r:['cansei de parecer culpado','agr pelo menos sou culpado da coisa certa']}]},
caio_c2b:{k:'caio',q:()=>S.cap==2&&S.conf.caio<42&&!S.fl.caioConfessou&&nPistas(2)>=2,dl:20,m:['vc ainda acha q fui eu né'],c:[
 {t:'Acho que você viu mais do que disse.',cf:8,r:['vi','o carro. sempre o msm','o motorista fica no celular o tempo todo. tipo esperando alguem mandar ele ir']},
 {t:'Não sei em quem confiar.',cf:10,r:['bem vindo','é assim q ela tava na terça']}]},
teo_c2:{k:'teo',q:()=>S.cap==2&&nPistas(2)>=1,dl:34,m:['Posso perguntar uma coisa técnica?','O celular dela descarrega rápido demais?'],c:[
 {t:'Descarrega. Por quê?',cf:8,r:['Ela reclamou disso no lab. Eu não tive tempo de olhar direito.','Vai em Ajustes, Bateria. Procura um aplicativo que você não reconheça.'],go:'teo_c2b'},
 {t:'Por que você quer saber?',cf:-3,r:['Porque bateria não some sozinha. Alguma coisa a usa.','Ajustes, Bateria. Olha você mesmo.'],go:'teo_c2b'}]},
teo_c2b:{k:'teo',m:['Eu menti para a polícia.','Disse que não falei com a Lara na terça. Falei.'],c:[
 {t:'Por que você mentiu?',cf:8,r:['Porque na quinta chegou um envelope no lab com uma foto da porta da minha casa.','Eu moro com a minha avó.']},
 {t:'Você precisa contar a verdade a eles.',cf:4,r:['Preciso.','Se você achar o resto, eu conto o meu pedaço. Prometo.']},
 {t:'O que ela te disse?',cf:0,r:['Ainda não consigo. Desculpa.']}]},
teo_seg:{k:'teo',q:()=>S.cap>=2&&S.feitas.teo_c2b&&S.conf.teo>=LIM_ALIADO,dl:18,m:['Sobre a mensagem que ela apagou na terça, às 22:52.','Eu li antes de sumir. Acho que você merece saber.','“se eu não aparecer amanhã, não confia em quem perguntar do celular primeiro”','Do celular. Não dela.'],fim:()=>darPista('primeiro')},
vert_c2:{k:'vertice',q:()=>S.cap==2&&S.visto.vertice,dl:3,m:['Oi, Lara! Notamos que você voltou a ficar online. 😊'],c:[
 {t:'Cadê ela?',rk:1,r:['Não entendemos a sua mensagem. 😊','Cuide bem desse aparelho.']},
 {t:'Ainda tem vaga?',fx:()=>{S.fl.vagaSua=1},r:['Sempre!','Mas você já tem cadastro com a gente. 😊','Segunda-feira, 9h. Não se atrase.']},
 {t:'(Não responder)',mudo:1,r:[]}]},
bia_rem:{k:'bia',q:()=>S.fl.app==='removido',dl:9,m:['ué','o celular da lara sumiu aqui pra mim','vc desligou??'],c:[
 {t:'Sumiu de onde? A gente tá conversando.',cf:-10,fx:()=>{S.fl.deslize=1},r:['…do insta','a bolinha verde','sei lá, bugou']},
 {t:'A bateria tava acabando.',cf:4,r:['aaa tá','carrega ele por favor']}]},
/* ---- REAÇÕES À REDE SOCIAL ---- */
like_bia:{k:'bia',q:()=>S.likes.bia,dl:5,m:['vc curtiu nossa foto 😭','eu nunca tirei essa pulseira, sabia? nem pra tomar banho'],cfAuto:4},
like_caio:{k:'caio',q:()=>S.likes.caio,dl:6,m:['vc curtiu a foto do farol','por um segundo achei q era ela'],cfAuto:4},
post_ajuda:{k:'caio',q:()=>S.posts.ajuda,dl:8,m:['vi o post','vai vir maluco de todo lado falar q viu ela','mas valeu por tentar'],cfAuto:5},
post_ajuda2:{k:'bia',q:()=>S.posts.ajuda,dl:15,m:['vc POSTOU no perfil dela??','podia ter me perguntado antes'],cfAuto:-4},
post_carro:{k:'desc',q:()=>S.posts.carro,dl:7,m:['você postou a foto do carro.','isso é muito corajoso ou muito burro.','agora eles sabem que você sabe.'],cfAuto:-2},
post_carro2:{k:'caio',q:()=>S.posts.carro,dl:14,m:['BOA','agr ngm pode dizer q esse carro n existe'],cfAuto:8},
post_fingiu:{k:'bia',q:()=>S.posts.fingiu,dl:5,m:['que post é esse','vc tá fingindo ser ela???','a mãe dela LIGOU PRA MIM CHORANDO'],cfAuto:-12},
post_fingiu2:{k:'teo',q:()=>S.posts.fingiu,dl:12,m:['Apaga aquilo, por favor.','A Lara escreve “tô”, não “estou”. Quem a conhece percebe. Quem a persegue também.'],cfAuto:-10},
com_sei:{k:'desc',q:()=>S.coment.sei,dl:6,m:['“eu sei o que vocês fizeram”','ótimo. agora eles também sabem que você sabe.'],cfAuto:-3},
/* ---- DIA 3 ---- */
desc_c3a:{k:'desc',q:()=>S.cap==3&&S.fl.entregouJulia,dl:6,m:['eles vieram na casa da minha tia ontem.','só três pessoas sabiam o meu nome. eu, a Lara e você.','eu tô bem. mas não vou mais dizer onde.','o contato da promotora é Helena Prado. usa. é a única coisa que ainda serve.'],cfAuto:-20,fim:()=>{S.fl.promo=1}},
desc_c3b:{k:'desc',q:()=>S.cap==3&&!S.fl.entregouJulia,dl:6,m:['falei com a promotora. Helena Prado. ela acredita na gente.','mas precisa de prova: quem indicava os alunos e onde a Lara está.','quando tiver tudo, fecha o caso e manda direto pra ela.'],cfAuto:6,fim:()=>{S.fl.promo=1}},
desc_perto:{k:'desc',q:()=>S.cap==3&&S.fl.app!=='removido'&&S.fl.app!=='falso',dl:25,m:['tem um carro prata na Rua das Acácias.','sai da janela.']},
caio_falso:{k:'caio',q:()=>S.cap==3&&S.fl.app==='falso',dl:20,m:['mano','o carro prata ta parado na rodoviaria desde cedo','o cara ta la sentado olhando pro nada','foi vc?? kkkk genio'],cfAuto:8},
desc_seg:{k:'desc',q:()=>S.cap==3&&S.conf.desc>=LIM_ALIADO&&!S.fl.entregouJulia,dl:16,m:['eu gravei a ligação da recrutadora. nunca mostrei pra ninguém.',{a:'(voz de menina, animada) “Oi, linda! É da Vértice! Ó, eu também tava com medo no começo, tá? Mas é super de boa. Minha melhor amiga já vai entrar também. Confia, flor.”',d:'0:11'},'“minha melhor amiga já vai entrar também.”','isso foi três dias antes da Lara mandar os documentos.'],fim:()=>darPista('voz')},
teo_c3:{k:'teo',q:()=>S.cap==3,dl:14,m:['Bom dia. O backup da nuvem terminou, eu deixei programado.','Tem três fotos que a Lara apagou na terça à noite. Olha com calma. E amplia.','O arquivo dela também abre hoje. A nota trancada explica como chegar nele.'],cfAuto:2},
bia_c3a:{k:'bia',q:()=>S.cap==3&&S.conf.bia>=50,dl:30,m:['hoje faz cinco dias','fico pensando nela sozinha','saiu de casa com 12% de bateria, tadinha, nem se quisesse ela conseguia me ligar'],fim0:()=>{if(tem('ameaca'))darPista('doze')},c:[
 {t:'Como você sabe quanto tinha de bateria?',cf:-14,rk:1,r:['oi?','…ela sempre sai sem bateria','é modo de falar','por que vc tá me tratando assim']},
 {t:'E você, como tá?',cf:8,fx:()=>{S.fl.cuidou=1},r:['mal','tem coisa que eu queria ter feito diferente','muita','deixa pra lá']},
 {t:'Tô perto de descobrir onde ela tá.',cf:5,rk:2,r:['ONDE','me fala antes de falar com qualquer um','PROMETE']}]},
bia_c3b:{k:'bia',q:()=>S.cap==3&&S.conf.bia<50,dl:30,m:['hoje faz cinco dias','vc me trata como se eu fosse inimiga','eu só queria saber se ela tá bem'],c:[
 {t:'Eu também quero. Como você tá?',cf:8,fx:()=>{S.fl.cuidou=1},r:['mal','tem coisa que eu queria ter feito diferente']},
 {t:'Quando eu souber, você vai saber.',cf:0,r:['tá','…tá.']}]},
bia_onde:{k:'bia',q:()=>S.cap==3&&S.ded.q9,dl:20,m:['vc descobriu alguma coisa né','eu sinto','ONDE ELA TÁ'],c:[
 {t:'No Cine Aurora.',cf:10,rk:4,fx:()=>{S.fl.contouCine=1},r:['o cinema do vô dela','claro','claro que é lá','obrigada','de verdade. me desculpa por tudo']},
 {t:'Em Porto do Sal. Ela pegou outro ônibus.',cf:4,rk:-1,fx:()=>{S.fl.mentiuBia=1},r:['porto do sal','tá','tá bom','eu vou avisar… a mãe dela']},
 {t:'Por que você precisa tanto saber?',cf:-10,r:['porque se eu não souber ELES vão','esquece','esquece que eu falei isso']}]},
caio_c3:{k:'caio',q:()=>S.cap==3&&S.ded.q9&&S.conf.caio>=LIM_ALIADO,dl:10,m:['to de moto na rua desde cedo','n precisa me contar nada','so me fala pra onde quando for a hora'],fim:()=>{S.fl.caioPronto=1}}
};

/* ============ E-MAILS ============ */
const EMAILS=[
 {id:'placa',c:2,de:'ConsultaPlaca',end:'nao-responda@consultaplaca.exemplo',h:'sáb 08:02',as:'Sua consulta ficou pronta: RVT-4E21',p:'placa',b:`<p>Olá, Lara. O resultado da consulta solicitada em 08/06 está disponível.</p><table><tr><td>Placa</td><td>RVT-4E21</td></tr><tr><td>Modelo</td><td>Sedã prata, 2021</td></tr><tr><td>Registro</td><td><b>Vértice Talentos Ltda.</b></td></tr><tr><td>Cidade</td><td>Serra Clara</td></tr></table><p>Obrigado por usar o ConsultaPlaca.</p>`},
 {id:'cobranca',c:2,de:'Banco Meridiano',end:'cobranca@meridiano.exemplo',h:'sáb 07:30',as:'1ª parcela em atraso',p:'emprestimo',b:`<p>Prezada Lara Menezes,</p><p>Consta em aberto a 1ª parcela (R$ 611,40) do contrato de crédito pessoal nº 77120, no valor de <b>R$ 8.400,00</b>.</p><p>Contratação digital em 17/04, validada por <b>selfie, foto do documento e assinatura eletrônica</b>. Correspondente: Vértice Talentos.</p><p>O valor foi depositado em conta de terceiros, conforme autorização.</p><p>Se já pagou, desconsidere.</p>`},
 {id:'passagem',de:'ViaSerra Ônibus',end:'passagens@viaserra.exemplo',h:'10 de jun',as:'Sua passagem: Serra Clara → Porto do Sal',p:'passagem',b:`<p>Boa viagem, Lara!</p><div class="tkt"><div><small>saída</small><b>23:30</b>Serra Clara</div><div class="seta">→</div><div><small>chegada</small><b>04:10</b>Porto do Sal</div><p>Terça, 11 de junho · <b>Plataforma 7</b> · Poltrona 12<br>Tarifa: somente ida</p><span class="stat">Status: NÃO EMBARCOU</span></div><p>Apresente um documento com foto no embarque.</p>`},
 {id:'faltas',de:'Secretaria Acadêmica',end:'secretaria@unisc.exemplo',h:'qui 13 de jun',as:'Aviso de faltas: Jornalismo Investigativo I',b:`<p>Prezada aluna,</p><p>Registramos ausência nas aulas de 12 e 13/06. Lembramos que o limite é de 25% da carga horária.</p><p>O laboratório do jornal também informa que <b>o seu armário foi encontrado aberto</b> na quarta de manhã. Por favor, confira os seus pertences.</p><p>Secretaria Acadêmica</p>`},
 {id:'biblio',de:'Biblioteca Central',end:'biblioteca@unisc.exemplo',h:'5 de jun',as:'Reserva disponível para retirada',b:`<p>Oi, Lara! O livro que você reservou chegou:</p><p><b>“Técnicas de projeção cinematográfica em 35 mm”</b></p><p>Achamos que você foi a primeira pessoa a pedir este desde 1998. :)</p>`},
 {id:'vaga',de:'Vértice Talentos',end:'renan.vidal@verticetalentos.exemplo',h:'16 de abr',as:'Parabéns! Você foi APROVADA 🎉',p:'vaga',b:`<p>Oi, Lara! Aqui é o <b>Renan Vidal</b>, da Vértice Talentos.</p><p>Você passou para a nossa vaga de <b>Atendimento Remoto</b>: R$ 2.900, meio período, sem experiência.</p><p>Para ativar o seu cadastro, falta só:</p><ul><li>foto do documento, frente e verso</li><li>selfie segurando o documento</li><li>assinatura digital do termo</li></ul><p>Como você veio por <b>indicação</b>, não precisa de entrevista. 😉</p>`},
 {id:'jornal',de:'Jornal Laboratório',end:'jornal@unisc.exemplo',h:'4 de jun',as:'Re: pauta das vagas falsas',b:`<p>Lara,</p><p>A pauta é boa e é séria. Júlia Andrade tentou essa mesma matéria em abril e trancou o curso no meio. Não consegui mais falar com ela.</p><p>Quero que você faça, mas quero que faça <b>acompanhada</b>. Escolha alguém em quem confie.</p><p>Prof. Sandra</p><hr><p class="q">Em resposta: “Já escolhi, prof! A Bia vai me ajudar.”</p>`},
 {id:'ameaca',spam:1,de:'(sem nome)',end:'x@mail-temporario.exemplo',h:'ter 11 de jun, 22:31',as:'fica em casa',p:'ameaca',b:`<p>Lara.</p><p>Porto do Sal é feio nessa época.</p><p>E esse celular está com <b>12% de bateria</b>. Não dura até lá.</p><p>Quem para de cavar volta a dormir. A sua amiga do jornal parou.</p><p>Fica em casa.</p>`},
 {id:'spam1',spam:1,de:'Mega Ofertas',end:'promo@mega.exemplo',h:'9 de jun',as:'LARA, sua TV de 85" está esperando!!!',b:`<p>Só HOJE (e todos os outros dias)! Clique em lugar nenhum e ganhe coisa nenhuma.</p>`}
];

/* ============ NOTAS ============ */
const NOTAS=[
 {id:'madru',t:'03:15 e eu acordada',h:'sáb, 8 de jun',p:'diario',b:`terceira noite seguida que o carro prata para na frente do prédio.\nmotor ligado. farol apagado. ninguém desce.\n\ntirei uma foto da janela. dessa vez eu tenho uma foto.\n\ncontei pra bia e ela riu. contei pra minha mãe e ela falou pra eu dormir mais.\nnão contei pro caio porque o caio já sabia. COMO o caio já sabia??\n\neu não tô inventando.`},
 {id:'aurora',t:'AURORA',h:'ter, 11 de jun',lock:'1994',p:'nota',b:`se eu tiver esquecido a senha: parabéns, lara.\n\no que eu já tenho:\n· 11 alunos da UniSC. mesma vaga, mesmo golpe.\n· ninguém achou a vaga sozinho. TODOS foram indicados.\n· então é alguém de dentro. alguém que senta com a gente no RU.\n· promotora em Porto do Sal: Helena Prado. é de confiança.\n\na prova grande eu escondi no próprio celular. téo montou. só abre domingo, dia 16. se eu resolver tudo antes, apago.\n\npra abrir, em Ajustes:\n1. modo avião liga, desliga, liga\n2. três toques no nome do aparelho\n\nsoa ridículo. foi por isso que eu gostei.`},
 {id:'pauta',t:'pauta: quem contrata a Vértice?',h:'ter, 4 de jun',b:`título provisório: “Seu primeiro emprego é uma dívida”\n\nperguntas:\n- por que só estudante?\n- por que pedem selfie com documento?\n- quem ganha com a indicação?\n\nfalar com: júlia andrade (???), marcos t., tainá\n\nprof. sandra disse pra não fazer sozinha. chamei a bia. ela ficou branca, tadinha. acho que caiu nessa também e tem vergonha.`},
 {id:'vo',t:'coisas que o vô dizia',h:'dom, 2 de jun',b:`· “filme bom a gente rebobina com calma”\n· “quem fica no escuro enxerga primeiro”\n· “o cinema nunca fechou, só parou no meio”\n\npreciso ir lá antes da demolição. ainda tenho a chave dele.`},
 {id:'merc',t:'mercado',h:'qui, 30 de mai',b:`ração da nina\ncafé\ncafé (sério)\nbrigadeiro pra bia\npilha pra lanterna`}
];

/* ============ NAVEGADOR ============ */
const PAGINAS={
 perdoar:{u:'papodevida.exemplo/perdoar',t:'Dá pra perdoar quem te entregou?',b:`<p>“Quando a traição vem de perto, a primeira coisa que a gente perde não é a pessoa. É a versão da história em que ela gostava de nós.”</p><p class="q">Lara ficou 6 minutos nesta página.</p>`},
 bateria:{u:'dicas.exemplo/celular-monitorado',t:'Meu celular está sendo monitorado? 4 sinais',b:`<ol><li>A bateria acaba rápido demais.</li><li>Há um app que você não lembra de ter instalado. Costuma se disfarçar de <b>economizador</b> ou lanterna.</li><li>Alguém sabe coisas que você só escreveu.</li><li>Quem instalou precisou ter o aparelho <b>na mão e desbloqueado</b>.</li></ol><p>Em Ajustes &gt; Bateria, veja o que mais consome.</p>`},
 cine:{u:'serraclaranoticias.exemplo/cine-aurora',t:'Cine Aurora será demolido nesta segunda-feira, dia 17',b:`<p>Fechado desde 1994, o antigo Cine Aurora, na Rua do Porto, vai ao chão na manhã de <b>segunda, às 7h</b>.</p><p>O prédio passou trinta anos intacto. A família do projecionista Antônio Menezes nunca deixou de pagar a luz e a linha telefônica. “Ele dizia que alguém ainda podia ligar”, conta a filha.</p><p>As portas já estão lacradas pela construtora.</p>`},
 julia:{u:'jornalunisc.exemplo/equipe',t:'Equipe do Jornal Laboratório: 2024.1',p:'julia',b:`<p><b>Júlia Andrade</b>, repórter. <i>Matrícula trancada em abril.</i></p><p>Última pauta registrada: “Vagas de emprego para estudantes: quem está por trás?” (não publicada).</p><p class="q">Comentário de um leitor: “J., se você ler isto, dá notícia.”</p>`},
 golpe:{u:'reclamajunto.exemplo/vertice',t:'Vértice Talentos é golpe? (47 relatos)',b:`<p><b>marcos_t:</b> me aprovaram sem entrevista. Um mês depois, dívida de 9.800.</p><p><b>anônima:</b> quem me indicou foi uma colega de sala. Ela chorou quando eu contei. Depois descobri que não fui a única.</p><p><b>pai_da_duda:</b> eles procuram quem precisa muito do primeiro emprego. <b>Cuidado com quem “começa na segunda”.</b></p>`},
 emprest:{u:'direitofacil.exemplo/emprestimo',t:'Fizeram um empréstimo no meu nome. E agora?',b:`<p>Registre um boletim, conteste no banco por escrito e guarde <b>toda prova de quem intermediou</b>. Quando há muitas vítimas, procure o Ministério Público.</p>`},
 onibus:{u:'viaserra.exemplo/horarios',t:'Horários: Serra Clara → Porto do Sal',b:`<table><tr><td>07:00</td><td>diário</td></tr><tr><td>15:20</td><td>diário</td></tr><tr><td><b>23:30</b></td><td>ter, qui e dom · plataforma 7</td></tr></table>`},
 placaw:{u:'consultaplaca.exemplo',t:'Consulta de placa',b:`<p>Sua consulta de <b>RVT-4E21</b> foi recebida. O resultado chega por e-mail em até 7 dias.</p>`}
};
const HISTORICO=[['Terça, 11 de junho',[['22:38','dá pra perdoar quem te entregou','perdoar'],['22:20','como saber se meu celular está sendo monitorado','bateria'],['21:49','cine aurora serra clara demolição','cine']]],['Segunda, 10 de junho',[['11:40','ônibus porto do sal terça à noite','onibus']]],['Sábado, 8 de junho',[['03:22','consultar placa RVT4E21','placaw']]],['Terça, 4 de junho',[['20:12','júlia andrade jornalismo unisc','julia'],['09:31','empréstimo no meu nome que eu não fiz','emprest'],['09:12','vértice talentos é golpe','golpe']]]];

/* ============ REDE SOCIAL ============ */
const PERFIS={
 lara:{u:'laramenezes__',n:'Lara Menezes',av:'lara',bio:'jornalismo · mãe da nina · neta do projecionista\ntem noite que a cidade olha de volta',s:'412',g:'386'},
 bia:{u:'biaalves.sol',n:'Bia Alves',av:'bia',bio:'🌻 sempre virada pro lado da luz\numa vaga, um sonho: me chama na DM',s:'1.204',g:'980',p:['bia']},
 caio:{u:'caio.rvr',n:'caio',av:'caio',bio:'13',s:'288',g:'61',p:['skate2','caio']},
 teo:{u:'teo.anjos',n:'Teodoro Anjos',av:'teo',bio:'Monitor do lab. Reparo em coisas.',s:'97',g:'140',p:['campus']},
 nada:{u:'nada_pra_ver',n:'',av:'nada',bio:'',s:'0',g:'1',p:['skate']},
 vertice:{u:'vertice.talentos',n:'Vértice Talentos',av:'vertice',bio:'Seu primeiro emprego está a um clique! 🚀\nIndique amigos e ganhe',s:'18,3 mil',g:'5.102',p:[]}
};
const POSTS=[
 {id:'noite',h:'11 de junho',cap:'tem noite que a cidade olha de volta.',n:97,cm:[['biaalves.sol','poeta demais 🌻'],['teo.anjos','Bonita. O letreiro ainda acende?'],['laramenezes__','@teo.anjos só pra quem sabe ligar']],op:[{id:'volta',t:'Volta logo, Lara.',r:['biaalves.sol','😭😭😭']},{id:'quem',t:'Alguém viu a Lara na terça à noite?',r:['caio.rvr','eu vi. antes das 19h. dps ngm']},{id:'sei',t:'Eu sei o que vocês fizeram.',r:['vertice.talentos','😊'],rk:1}]},
 {id:'avo',h:'2 de junho',cap:'vô antônio, projecionista do cine aurora por 31 anos. dizia que o filme nunca acabou, só parou. saudade de rebobinar com você.',n:143,cm:[['biaalves.sol','ele me dava bala de café 🥹'],['caio.rvr','lenda']]},
 {id:'bia',h:'26 de maio',cap:'sol e lua. dez anos te aturando, @biaalves.sol',n:201,cm:[['biaalves.sol','nunca tiro essa pulseira. NUNCA'],['teo.anjos','Pulseiras simétricas. Gostei.']]},
 {id:'nina',h:'30 de maio',cap:'editora-chefe revisando minha pauta',n:176,cm:[['biaalves.sol','demite ela'],['caio.rvr','saudade da nina']]},
 {id:'campus',h:'3 de junho',cap:'redação do jornal, 2h de sono, 1 téo',n:88,cm:[['teo.anjos','Eu não autorizei esta imagem rs']]},
 {id:'caio',h:'12 de abril',cap:'o farol',n:134,cm:[['caio.rvr','❤️'],['biaalves.sol','casal da depressão']]}
];
const STORIES={
 lara:[{img:'noite',h:'terça, 20:06',t:'se eu sumir do zap é que fui ver um filme antigo'},{img:'nina',h:'terça, 19:12',t:'alguém fica com a nina uns dias? pergunto por perguntar'}],
 bia:[{img:'bia',h:'há 3 h',t:'faz falta todo segundo 🌻 #VoltaLara'}],
 vertice:[{cor:'#1448d8',h:'há 5 h',t:'INDIQUE UM AMIGO e abata até 100% das suas pendências! 💸'}]
};
const PUBLICAR=[
 {id:'ajuda',img:'nina',t:'Achei este celular e quero ajudar. Se você viu a Lara depois de terça, me chama.',cm:[['caio.rvr','to vendo tb'],['teo.anjos','Obrigado por isto.']]},
 {id:'carro',img:'carro',t:'Alguém conhece este carro?',rk:1,cm:[['marcos_t','esse carro parou na minha rua em maio'],['vertice.talentos','😊']]},
 {id:'fingiu',img:'noite',t:'Oi, gente. Estou bem, só precisei de um tempo. Volto logo.',rk:1,cm:[['biaalves.sol','quem é vc'],['mae.da.lara','filha?????']]}
];

/* ============ LIGAÇÕES ============ */
const CHAMADAS=[
 {id:'f3',n:'3221-0417',k:'fixo',h:'hoje, 18:02',per:1,d:'Telefone fixo'},{id:'f2',n:'3221-0417',k:'fixo',h:'qui 13, 21:15',per:1,d:'Telefone fixo'},{id:'mae',n:'Mãe',h:'qui 13, 07:40',per:1,d:'31 chamadas'},{id:'f1',n:'3221-0417',k:'fixo',h:'qua 12, 02:26',per:1,d:'Telefone fixo'},
 {id:'j',n:'Desconhecido',k:'desc',h:'ter 11, 23:12',per:1,d:'Deixou um recado',vm:1},{id:'b2',n:'Bia 🌻',k:'bia',h:'ter 11, 22:46',per:1,d:'Celular'},{id:'b1',n:'Bia 🌻',k:'bia',h:'ter 11, 22:35',per:1,d:'Celular'},{id:'c1',n:'Caio (não atender)',k:'caio',h:'ter 11, 18:30',per:1,d:'4 chamadas'},{id:'t1',n:'Téo Lab Jornal',k:'teo',h:'seg 10, 13:05',d:'2 min'}
];
/* nó de ligação: {l:[falas], c:[{t,cf,rk,fx,n:nó}]}  prefixo V: = você */
const LIGAR={
 bia:()=>S.cap==1?{id:'b1',l:['(chama duas vezes)','Alô? É a Lara?','…não, né. É você, do celular.','Desculpa. Eu ainda atendo achando que é ela.'],c:[
   {t:'Vocês se falaram na terça?',cf:0,n:{l:['Por mensagem. Ela falou que ia dormir cedo.','Eu liguei depois, umas dez e meia. Ela não atendeu.','Ela sempre me atende.']}},
   {t:'Ela tava com medo de alguém?',cf:4,n:{l:['Do Caio. Todo mundo sabe disso.','Você viu as mensagens dele, né? Olha lá. Terça, no fim da tarde.','Eu não quero acusar ninguém. Mas olha.']}}]}
  :S.cap==2?{id:'b2',l:['Oi. Achou alguma coisa?',tem('emprestimo')?'V: Tinha um empréstimo no nome dela. Pela Vértice.':'V: Tem coisa de banco nos e-mails dela.','(silêncio longo)','Banco. Nossa. Coitada.'],c:[
   {t:'Você conhece a Vértice?',cf:-4,n:{l:['Todo mundo na faculdade conhece. Eles vivem no pátio.','Eu… quase entrei. Uma vez.','Deixa eu ir, tá? Tão me chamando.']}},
   {t:'Você também tem uma dívida, Bia?',cf:6,fx:()=>{S.fl.cuidou=1},n:{l:['…','(a respiração muda)','Por que você tá me perguntando isso?','Ninguém me perguntou isso. Nem ela.','(desliga)']}}]}
  :(S.ded.q7||tem('reflexo'))?{id:'b3',l:['Alô? Oi?','V: Eu vi a foto do espelho, Bia. Eu vi a pulseira.','(nada. só a respiração dela.)'],c:[
   {t:'Você entregou a sua melhor amiga.',cf:-20,rk:2,fx:()=>{S.fl.confrontou='duro'},n:{l:['Você não sabe de NADA.','Você não sabe o que é ligarem pra sua avó às três da manhã.','Eles já sabem que você sabe. Desculpa. Eu preciso contar tudo pra eles. Eu sempre preciso.','(desliga)']}},
   {t:'O que eles fizeram com você?',cf:10,fx:()=>{S.fl.confrontou='humano'},n:{l:['…dezesseis mil.','Começou com dezesseis mil. Cada pessoa que eu trazia, eles abatiam um pouco.','Eu trouxe a Lara pra acabar logo. Aí ela resolveu investigar. A LARA. Claro que resolveu.','Eu só instalei o negócio. Achei que era só pra saber onde ela tava.','Quando ela sumiu eu juro que… eu não sei onde ela tá. Eu juro.'],c:[
      {t:'Então ajuda a acabar com isso. Conta pra promotora.',cf:6,fx:()=>{S.fl.biaDepoe=1},n:{l:['(ela chora baixinho)','Se você achar ela… se ela tiver bem…','Eu conto. Eu conto tudo. Eu guardei os áudios do Renan.','Acha ela primeiro. Por favor.','(desliga)']}},
      {t:'Não fala com o Renan hoje. É só o que eu peço.',cf:2,rk:-1,n:{l:['Tá.','Hoje eu desligo o celular. Hoje eu consigo.','(desliga)']}}]}}]}
  :{id:'b3x',l:['(chama)','(chama)','Oi. Não posso falar agora.','Tem gente aqui comigo.','(desliga)']},
 caio:()=>S.conf.caio<=LIM_BLOQ?{id:'cx',l:['(chama até cair)']}:S.cap==1?{id:'c1',l:['fala','V: Preciso te perguntar da terça.',tem('diario')?'V: Ela escreveu que você já sabia do carro. Como?':'V: Você foi até o prédio dela.','…eu passo lá. às vezes. tá, muitas vezes.'],c:[
   {t:'Isso não ajuda o seu lado, cara.',cf:-4,n:{l:['eu sei como parece.','mas enquanto ficam olhando pra mim ninguém olha pro carro.']}},
   {t:'O que o carro fazia?',cf:8,n:{l:['nada. isso que é ruim.','ficava. o cara olhando o celular, como se alguém fosse dizer “agora”.']}}]}
  :S.cap==2?{id:'c2',l:['oi. fala.','V: Quem mais sabia que a Lara tava com medo?','só a bia. a lara contava tudo pra bia.','a bia que falou pra polícia que eu era obcecado.'],c:[
   {t:'E ela tava errada?',cf:-2,n:{l:['não.','mas falou rápido demais. antes de perguntarem.']}},
   {t:'Você acha que a Bia tá escondendo algo?',cf:8,n:{l:['acho que ela tá com medo.','eu conheço a bia. quando ela tá com medo, ela fica fofa.']}}]}
  :{id:'c3',l:['eu tô na rua. pode falar.',S.ded.q9?'V: Acho que sei onde ela tá.':'V: Tô quase lá.'],c:[
   {t:'Fica perto do celular.',cf:6,n:{l:['não larguei ele desde terça.']}},
   {t:'Se der certo, você promete dar espaço pra ela?',cf:8,n:{l:['…','prometo. eu quero que ela esteja viva pra me ignorar.']}}]},
 teo:()=>S.conf.teo<=LIM_BLOQ?{id:'tx',l:['(caixa postal)']}:S.cap==1?{id:'t1',l:['Alô. Eu prefiro mensagem, mas tudo bem.','V: O armário da Lara apareceu aberto na quarta. Foi você?'],c:[
   {t:'Pode falar a verdade.',cf:6,n:{l:['Não fui eu. Mas fui eu que avisei a secretaria.','Quem abriu sabia o segredo do cadeado. A Lara só tinha dito para uma pessoa, e não era eu.']}},
   {t:'Você repara muito nela.',cf:-6,n:{l:['Reparo. É um defeito.','Boa noite.','(desliga)']}}]}
  :S.cap==2?{id:'t2',l:['Oi. Pode falar, estou sozinho no lab.',tem('bateria')?'V: Achei o app. Bateria+. Instalado em 28 de maio.':'V: Tem algo errado com esse celular.','28 de maio foi a festa de aniversário da Bia. Eu fotografei.'],c:[
   {t:'Você ainda tem as fotos?',cf:8,n:{l:['A Lara apagou algumas na terça. Mas havia uma cópia na nuvem dela.','Está restaurando. Deve terminar amanhã.']}},
   {t:'Quem pegou no celular dela?',cf:2,n:{l:['Todo mundo, um pouco. A senha é o aniversário da gata.','Eu prefiro mostrar a acusar. Espere a cópia.']}}]}
  :{id:'t3',l:['Você viu as fotos?',tem('reflexo')?'V: Vi. A do espelho.':'V: Ainda não.',tem('reflexo')?'Então você sabe. Eu olhei para aquela foto por três dias torcendo para estar errado.':'Amplia. A do espelho. Atrás dela.'],c:[
   {t:'Obrigado por ter guardado isso.',cf:8,n:{l:['Ela teria feito o mesmo por qualquer um.','Quando acabar, eu conto à polícia o meu pedaço. Prometi.']}},
   {t:'Por que você não falou antes?',cf:-3,n:{l:['Porque eu sou covarde devagar. Ela é corajosa depressa.']}}]},
 desc:()=>!S.fl.julia?{id:'d1',l:['(chama uma vez)','(alguém atende e não fala)','V: Alô? Eu tô com o celular da Lara.','(uma respiração curta. feminina.)','(desliga)']}
  :S.fl.entregouJulia&&S.cap==3?{id:'dx',l:['O número chamado está desligado ou fora da área de cobertura.']}
  :{id:'d'+S.cap,l:['Fala baixo. Eu tô num ônibus.','V: Como foi a terça, do seu lado?','Eu cheguei dez e meia. O carro prata já tava lá. Na rodoviária.','Alguém contou pra eles. E eu nunca disse o horário pra ninguém além da Lara.'],c:[
   {t:'Ela pode ter visto o carro e desistido.',cf:6,n:{l:['É o que eu repito pra mim.','Então ela tá em algum lugar que só ela conhece.']}},
   {t:'Pra quem a Lara contaria?',cf:4,n:{l:['Pra pessoa em quem ela mais confia. É sempre assim, né.']}}]},
 fixo:()=>S.ded.q9&&S.cap==3?(S.feitasL.batidas?{id:'fx2',l:['(chiado)','(toc.)','V: Tô indo. Aguenta mais um pouco.','(toc.)']}:{id:'batidas',l:['(chama)','(alguém tira do gancho)','(chiado. nenhuma voz.)','(toc. toc. toc.)','V: Eu acho que você consegue me ouvir e eu não consigo te ouvir.','V: Uma batida pra sim. Duas pra não.','V: Lara? É você?','…','(toc.)'],c:[
   {t:'Você tá machucada?',n:{l:['(toc. toc.)','…','V: Você consegue sair daí?','(toc. toc.)','V: A porta travou?','(toc.)'],c:cBat()}},
   {t:'Tem alguém aí com você?',n:{l:['(toc. toc.)','V: Sozinha desde terça?','(toc.)','V: Presa?','(toc.)'],c:cBat()}}]})
  :{id:'fx1',l:['(chama)','(alguém tira do gancho)','(chiado)','V: Alô?','(toc. toc. toc.)','V: Quem tá falando?','(toc. toc. toc.)','(a linha cai)'],fim:()=>darPista('mudas')},
 policia:()=>({id:'pol',l:['190, qual a emergência?',S.ded.q9?'V: É sobre a Lara Menezes. Acho que ela tá no Cine Aurora.':'V: Eu achei o celular da Lara Menezes.','O senhor ou a senhora é da família?','V: Não.',S.ded.q9?'Já recebemos vários trotes desse endereço. Ligações mudas, batidas. Se tiver prova, leve à delegacia na segunda.':'Leve o aparelho à delegacia na segunda, a partir das nove.','(desliga)']}),
 mae:()=>({id:'mae',l:['(chama)','Você ligou para a dona Célia, mãe da Lara. Se for você, filha, a porta tá aberta. A Nina tá comendo.','(bip)']})
};
const cBat=()=>[{t:'Você sabe quem te entregou?',fx:()=>{S.fl.sabe=1},n:{l:['(uma pausa comprida)','(toc.)','V: Era alguém que você ama?','(nada)','(nada)','(toc.)','V: Eu tô chegando, Lara. Não desliga.','(o chiado aumenta. a linha cai.)'],fim:()=>darPista('batidas')}},
 {t:'Aguenta. Eu vou mandar ajuda.',n:{l:['(toc.)','(toc. toc. toc. toc.)','V: Calma. Eu ouvi. Eu ouvi você.','(o chiado aumenta. a linha cai.)'],fim:()=>darPista('batidas')}}];

/* ============ CAPÍTULOS E FINAIS ============ */
const ABERTURA=['Sexta-feira, 14 de junho.','Você volta a pé pela Rua das Acácias. Segunda-feira começa no emprego novo. Pela primeira vez em meses, a semana foi boa.','Embaixo do banco em frente ao seu prédio, o número 48, alguma coisa acende. Um celular, desligado há dias, acaba de ligar sozinho.','Você conhece a garota da foto de bloqueio.\nO rosto dela está em todos os postes do bairro.'];
const TROCA={
 2:{t:'Dia 2',s:'Sábado, 15 de junho',x:()=>['Lara não fugiu. Ela tinha hora, plataforma e alguém esperando.','Você deixou o celular carregando ao lado da cama. Às quatro da manhã, ele tocou uma vez e parou.',S.fl.contouOnibus?'Você contou à Bia sobre o ônibus. Pareceu a coisa certa.':'Você quase contou a alguém o que descobriu. Quase.']},
 3:{t:'Dia 3',s:'Domingo, 16 de junho',x:()=>['A vaga era uma armadilha, o carro era da empresa e o celular era o espião.','Ou seja: alguém próximo pegou esse aparelho, digitou a senha e ligou a escuta.',S.fl.app==='removido'?'Você removeu o Bateria+. Do outro lado, alguém percebeu.':S.fl.app==='falso'?'Em algum lugar, alguém acredita que este celular está na rodoviária.':'O Bateria+ continua ligado. Neste momento, ele diz a alguém exatamente onde você mora.','Amanhã, às sete da manhã, começa outra coisa. Você ainda não sabe o quê.']}
};
const QUEM=[['caio','Caio, o ex'],['teo','Téo, do laboratório'],['desc','Júlia'],['bia','Bia, a melhor amiga'],['nsei','Não tenho certeza']];
const ONDE=[['porto','Porto do Sal'],['rodo','Na rodoviária'],['cine','Cine Aurora'],['pred','No próprio prédio']];
const PARA=[['promo','Promotora Helena Prado',()=>S.fl.promo||tem('nota')],['bia','Bia',()=>1],['caio','Caio',()=>1],['publico','Publicar no perfil da Lara',()=>1]];
function calcFinal(){const f=S.dec,r=S.risco;
 if(f.onde!=='cine')return['tragico','lugar'];
 if(f.para==='bia')return['tragico','bia'];
 const rk=r+(f.para==='publico'?2:0);
 if(rk>=5)return['tragico','risco'];
 const provas=S.ded.q7&&S.ded.q8&&tem('arquivo');
 if(f.para==='promo'&&f.quem==='bia'&&provas&&!S.fl.contouCine){
  if(tem('batidas','linha12')&&['caio','teo','desc'].every(k=>S.conf[k]>=LIM_ALIADO))return['secreto',''];
  return['completa','']}
 return['parcial',f.quem!=='bia'?'culpado':f.para!=='promo'?'canal':'provas']}
const FINAIS={
 completa:{n:'Sessão da meia-noite',tp:'Verdade completa',cor:'#f2b35e',tx:()=>['A promotora atende no primeiro toque. Você fala por onze minutos. Ela só interrompe uma vez, para pedir o endereço.','Domingo, 23:40. Duas viaturas e um chaveiro na Rua do Porto.','A porta da cabine de projeção tinha emperrado na madrugada de quarta. O telefone na parede ouvia, mas não falava. Lara ligou para o próprio celular vinte e seis vezes.','Ela sai andando. Pede água. Depois pede para apagarem a lanterna, porque quem fica no escuro enxerga primeiro.','Renan Vidal é detido às seis da manhã, com onze contratos na mochila.',S.fl.biaDepoe?'Bia chega sozinha à delegacia, com os áudios do Renan e a pulseira na mão. Não pede desculpa. Pede para depor.':'Bia abre a porta antes de tocarem a campainha. Já estava vestida. A pulseira, em cima da mesa.','Às sete, a demolição do Cine Aurora é suspensa por ordem judicial.',{chat:['tô com o celular da minha mãe','é a lara','a de verdade kkkk','não sei quem você é','mas você rebobinou com calma']}]},
 parcial:{n:'Quase toda a história',tp:'Verdade parcial',cor:'#8fb7c9',tx:(m)=>[S.dec.para==='promo'?'A promotora ouve, anota e manda uma viatura ao Cine Aurora.':S.dec.para==='caio'?'Caio não responde. Só dá para ouvir a moto ligando.':'O post passa de mil compartilhamentos em vinte minutos. Vizinhos arrombam a porta do Cine Aurora antes da polícia.','Lara está na cabine de projeção, com sede, com frio, viva.',m==='culpado'?(S.dec.quem==='nsei'?'No relatório, o campo “quem a vigiava” fica em branco.':'No relatório, o nome que você deu é '+QUEM.find(q=>q[0]===S.dec.quem)[1].split(',')[0]+'. Vai levar meses para alguém perceber o erro.'):m==='provas'?'Você disse que foi a Bia. Mas dizer não é provar. Ela chora, nega e volta para casa.':'Sem a promotoria, as provas se espalham. A Vértice troca de nome na mesma semana.','Lara ainda não consegue falar direito. Quando tenta dizer um nome, alguém segura a mão dela e diz: “descansa”.','No pulso dessa pessoa, uma pulseira de girassol.',{chat:['oiii é a bia','ela voltou graças a DEUS','obrigada por tudo viu','pode deixar que agora eu cuido dela 🌻'],k:'bia'}]},
 tragico:{n:'Visto por último',tp:'Final trágico',cor:'#c65b5f',tx:(m)=>[m==='lugar'?'Você manda todo mundo para o lugar errado. Eles procuram a noite inteira, com lanternas e boa vontade.':m==='bia'?'“obrigada”, a Bia responde. Depois: “me desculpa por tudo”. E então o online dela some.':'Você manda o endereço certo. Só que, por três dias, cada coisa contada à pessoa errada foi encurtando o caminho de alguém.',m==='lugar'?'Às sete da manhã de segunda, as máquinas chegam ao Cine Aurora. Às 7h10, um operário jura ter ouvido batidas. Param tudo. Procuram.':'Quando a ajuda chega à Rua do Porto, há marcas de pneu na calçada molhada. Um sedã. Motor ainda há pouco ligado.','A cabine de projeção está vazia. O telefone, fora do gancho. Na parede, riscos a lápis: um para cada ligação. Vinte e seis.','O número 3221-0417 não toca mais.','Você guarda o celular numa gaveta. Às vezes ele acende sozinho.',{chat:['Lara Menezes','visto por último terça-feira às 22:58'],k:'lara'}]},
 secreto:{n:'A linha doze',tp:'Final secreto',cor:'#b9e0c0',tx:()=>['Desta vez ninguém chega sozinho. Caio arromba a porta da rua. Téo, com as mãos tremendo, religa a energia do prédio. Júlia sobe a escada na frente de todos, de sapato amarrado.','Lara sai da cabine. Atrás dela, por acidente ou não, o projetor acende: poeira, luz, trinta anos de filme parado voltando a rodar.','Três dias depois, você recebe uma visita. Jaqueta verde, franja torta, uma gata numa caixa de transporte.','“Eu não perdi o celular na sua rua”, ela diz. “Eu deixei no seu banco.”','“Eu tinha a planilha. Onze nomes que eu não consegui avisar a tempo. E um décimo segundo que só começava na segunda.”','“Eu podia mandar uma mensagem. Mas quem acredita em mensagem de estranho? Então deixei a história inteira e torci pra você ser curioso.”','Você pensa na selfie com o documento, já enviada. No contrato que ia assinar na segunda, às nove.','Lara não estava pedindo socorro.\nEstava salvando você.',{chat:['e aí, linha 12','a prof. sandra quer uma matéria assinada por cinco pessoas','bora?']}]}
};
const FALTOU={
 lugar:'As ligações mudas tinham um endereço. Ele estava num ingresso antigo.',bia:'Nem todo carinho é cuidado. Alguém sabia a bateria do celular, e não devia.',risco:'Três dias, muitas confidências. Repare a quem você contou o quê, e no que fez com o Bateria+.',
 culpado:'Uma pulseira, um espelho e uma planilha apontam para a mesma pessoa.',canal:'Havia alguém pronto para ouvir você, com poder para agir. Lara confiava nela.',provas:'Para provar, são precisos o reflexo, a planilha e o arquivo escondido da Lara, tudo ligado no quadro. E ninguém avisado antes da hora.'};
