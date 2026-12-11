/* Leitura longa · MAC II · Recuperação.
   Cada capítulo: pré-teste (fase 0), texto para ler pra frente (fase 1), e no fim o que a prova cobra, as discursivas-modelo e as notas racionais sugeridas.
   fonte: AP = Apostila "Roteiro da Prova Teórica" (Prof. Adriano Rios) · HR = slides de Histologia Renal · CG = conhecimento geral (sem material do professor). */
window.LCAPS = [
 {id:"urin", n:"11", bloco:"N2", t:"Sistema urinário", quando:"Qua 09/12 à noite", pronto:1},
 {id:"fetal", n:"02", bloco:"N1", t:"Circulação fetal e a transição ao nascer", quando:"Qua 09/12 à noite", pronto:1},
 {id:"cor", n:"01", bloco:"N1", t:"Coração, pericárdio e mediastino (+ embriologia do coração)", quando:"Qui 10/12 manhã"},
 {id:"dig", n:"09", bloco:"N2", t:"Tubo digestório: esôfago ao reto (anatomia, histologia, embriologia)", quando:"Qui 10/12 manhã"},
 {id:"fisiocv", n:"04", bloco:"N1", t:"Fisiologia cardiovascular: automatismo, ECG, controle autonômico e pressão arterial", quando:"Qui 10/12 tarde"},
 {id:"cp", n:"08", bloco:"N2", t:"Cabeça e pescoço: nervos IX, X e XII", quando:"Qui 10/12 noite"},
 {id:"fig", n:"10", bloco:"N2", t:"Fígado, vias biliares e pâncreas", quando:"Sex 11/12 manhã"},
 {id:"resp", n:"05", bloco:"N1", t:"Sistema respiratório: anatomia, histologia, embriologia, mecânica e hematose", quando:"Sex 11/12 manhã"},
 {id:"vasos", n:"03", bloco:"N1", t:"Vasos e aorta: histologia das artérias e arcos aórticos", quando:"Sex 11/12 tarde"},
 {id:"tecidos", n:"07", bloco:"N1", t:"Linfático, músculo e pele: timo × linfonodo, células satélites, melanócitos", quando:"Sex 11/12 tarde"},
 {id:"gen", n:"12", bloco:"N2", t:"Genital masculino e feminino (+ pelve e embriologia das gônadas)", quando:"Sáb 12/12 noite"},
 {id:"endo", n:"14", bloco:"N2", t:"Endócrino: hipófise, tireoide, paratireoide, suprarrenal", quando:"Sáb 12/12 noite"}
];

window.LTXT = {};

/* =====================================================================  URINÁRIO */
window.LTXT.urin = {
fonte:'Base: <span class="src">AP</span> capítulo 3 e <span class="src">HR</span> slides de histologia renal. Trechos marcados <span class="cg">CG</span> completei com conhecimento geral.',
pre:[
 'Quais são as duas camadas da cápsula de Bowman e que célula forma cada uma?',
 'Por que dá para retirar só um pedaço do rim (nefrectomia parcial) sem matar o resto?',
 'Quem libera a renina e quem "avisa" que é hora de liberar?'
],
html:`
<h3>1. A ideia geral, antes dos detalhes</h3>
<p>O sistema urinário é uma linha de produção. O <b>rim</b> filtra o sangue e ajusta o filtrado até virar urina. O <b>ureter</b> leva a urina até a <b>bexiga</b>, que guarda. A <b>uretra</b> põe para fora. A prova cobra três coisas dessa linha: a <b>anatomia</b> (onde fica, o que encosta em quê, por onde passam os vasos), a <b>histologia</b> (que célula forma cada parte do filtro e dos túbulos) e a <b>embriologia</b> (de onde cada parte veio). A fisiologia aparece amarrada à histologia, como no aparelho justaglomerular.</p>

<h3>2. O rim: posição, envoltórios e hilo</h3>
<p>Os rins são <b>retroperitoneais</b>: ficam atrás do peritônio, colados na parede posterior do abdome, entre <b>T12 e L3</b>. O direito fica um pouco <b>mais baixo</b>, porque o fígado ocupa espaço em cima dele.</p>
<p>Cada rim é embrulhado em quatro camadas. De dentro para fora:</p>
<ol>
 <li><b>Cápsula fibrosa</b>, colada no órgão.</li>
 <li><b>Gordura perirrenal</b>.</li>
 <li><b>Fáscia renal</b> (lâmina de tecido conjuntivo que envolve rim e suprarrenal).</li>
 <li><b>Gordura pararrenal</b>, por fora da fáscia.</li>
</ol>
<p>No <b>hilo</b> (a "porta" do rim, voltada para dentro), as estruturas aparecem de <b>anterior para posterior</b> como <b>V-A-P</b>: <b>veia renal, artéria renal, pelve renal</b>.</p>
<p>Em corte, o rim mostra o <b>córtex</b> (por fora, granuloso, onde ficam os corpúsculos) e a <b>medula</b>, organizada em <b>pirâmides</b> cuja ponta, a <b>papila</b>, goteja urina nos <b>cálices menores</b>. Entre as pirâmides, o córtex "desce" formando as <b>colunas renais</b>. Cálices menores se juntam em <b>maiores</b>, que formam a <b>pelve renal</b>, que continua como ureter.</p>
<div class="box clin"><span class="tag">Relações do rim <span class="cg">CG</span></span>
<p><b>Atrás</b> dos dois rins: diafragma, músculo psoas maior e quadrado lombar. <b>Na frente do direito</b>: fígado, parte descendente do duodeno e flexura direita do colo. <b>Na frente do esquerdo</b>: estômago, baço, cauda do pâncreas, jejuno e flexura esquerda do colo. <b>Em cima</b> de cada um: a glândula suprarrenal.</p></div>

<h3>3. A vascularização: por que o rim tem "segmentos"</h3>
<p>Siga a artéria como uma árvore, do tronco às folhas:</p>
<pre class="dg">aorta → a. renal → aa. segmentares → aa. interlobares (nas colunas renais)
      → aa. arqueadas (na base das pirâmides) → aa. interlobulares (sobem no córtex)
      → arteríola aferente → GLOMÉRULO → arteríola eferente → capilares peritubulares</pre>
<p>O ponto que a prova adora: as <b>artérias segmentares são terminais</b>. Cada uma irriga o seu território (segmento) e <b>não se comunica</b> com as vizinhas. Duas consequências diretas:</p>
<ul>
 <li>Se uma segmentar entope, morre <b>só aquele segmento</b> (infarto segmentar), e a lesão tem forma de cunha.</li>
 <li>Como os territórios são independentes, o cirurgião consegue tirar <b>só um segmento</b> (nefrectomia parcial) sem deixar o resto sem sangue.</li>
</ul>
<div class="box trap"><span class="tag">Como a N2 cobrou (Q3)</span>
<p>Resposta certa: "As artérias segmentares apresentam distribuição terminal, com pouca ou nenhuma comunicação funcional entre seus territórios." As erradas trocavam isso por palavras de exagero: interlobares com "anastomoses <b>abundantes</b>" e "irrigação cruzada entre <b>todos</b> os segmentos"; arqueadas formando "rede <b>única</b>"; interlobulares com "comunicação direta... entre <b>todos</b>". Se a alternativa diz que há comunicação ampla, ela contradiz justamente o motivo de existir segmento.</p></div>
<p><b>Veias.</b> A <b>veia renal esquerda é longa</b>: cruza na frente da aorta, <b>logo abaixo da artéria mesentérica superior (AMS)</b>, para chegar à veia cava inferior, que fica à direita. No caminho, recebe a <b>veia gonadal esquerda</b> (testicular ou ovárica) e a <b>suprarrenal esquerda</b>. Do lado direito, essas veias drenam direto na cava <span class="cg">CG</span>.</p>

<h3>4. O ureter: trajeto e os três estreitamentos</h3>
<p>O ureter é um tubo muscular que sai da pelve renal, <b>desce sobre o músculo psoas</b> (atrás do peritônio), entra na pelve menor <b>cruzando os vasos ilíacos</b> e termina atravessando obliquamente a parede da bexiga. Em três pontos ele é naturalmente mais estreito, e é exatamente aí que um cálculo (pedra) costuma parar:</p>
<ol>
 <li><b>Junção ureteropélvica</b>: onde a pelve renal vira ureter.</li>
 <li><b>Cruzamento sobre os vasos ilíacos</b>, na entrada da pelve menor (abertura superior da pelve).</li>
 <li><b>Junção ureterovesical</b>: onde entra na parede da bexiga, em geral o ponto mais estreito <span class="cg">CG</span>.</li>
</ol>
<div class="box trap"><span class="tag">Como a N2 cobrou (Q7)</span>
<p>"Cálculo de 6 mm no ureter direito, <b>na altura da entrada da pelve menor</b>" é o <b>cruzamento sobre os vasos ilíacos</b>. A pista está toda no enunciado: "entrada da pelve". A alternativa com a artéria mesentérica inferior é distratora: ela não marca um estreitamento.</p></div>
<p><b>Relações do ureter na pelve</b>, que caem em discursiva:</p>
<ul>
 <li><b>Na mulher</b>, o ureter passa <b>por baixo da artéria uterina</b>, ao lado do colo do útero. A frase de memória: "a água (ureter) passa debaixo da ponte (artéria)". Por isso, numa histerectomia, ao ligar a artéria uterina, o cirurgião pode lesar o ureter.</li>
 <li><b>No homem</b>, o ureter passa <b>por baixo do ducto deferente</b>: o deferente cruza o ureter por cima, perto da parede posterolateral da bexiga, e o ureter então entra na bexiga.</li>
</ul>

<h3>5. Bexiga e uretra</h3>
<p>A bexiga tem <b>ápice</b> (voltado para a frente e para cima), <b>corpo</b>, <b>fundo</b> (a parede posterior) e <b>colo</b> (embaixo, onde sai a uretra). A parede é músculo liso, o <b>detrusor</b> <span class="cg">CG</span>. Na parede posterior, por dentro, fica o <b>trígono vesical</b>: um triângulo liso cujos vértices são os <b>dois óstios ureterais</b> e o <b>óstio uretral interno</b>. Ele é liso, ao contrário do resto da mucosa pregueada, e isso tem explicação embriológica (seção 9).</p>
<div class="box clin"><span class="tag">Relações da bexiga <span class="cg">CG</span></span>
<p><b>No homem</b>: atrás ficam os ductos deferentes, as glândulas seminais e o reto; embaixo, a <b>próstata</b> abraça o início da uretra. <b>Na mulher</b>: atrás ficam o útero e a vagina. Na frente, nos dois sexos, a sínfise púbica.</p></div>
<p><b>Uretra masculina</b> <span class="cg">CG</span>: <b>prostática</b> (atravessa a próstata), <b>membranosa</b> (curta, atravessa o assoalho do períneo, onde está o esfíncter externo) e <b>esponjosa</b> (dentro do corpo esponjoso do pênis). A <b>feminina</b> é curta, cerca de 4 cm, e se abre no vestíbulo da vagina.</p>

<h3>6. Histologia: o néfron como um tubo com estações</h3>
<p>A unidade do rim é o <b>néfron</b>: corpúsculo renal → túbulo contorcido proximal → alça de Henle → túbulo contorcido distal. O néfron desemboca no <b>ducto coletor</b>. O conjunto néfron + coletor se chama <b>túbulo urinífero</b> <span class="cg">CG</span>.</p>

<h4>6.1 Corpúsculo renal: o filtro</h4>
<p>O corpúsculo renal tem duas partes: o <b>glomérulo</b> (um novelo de capilares) e a <b>cápsula de Bowman</b>, que envolve o novelo como uma luva de dois folhetos:</p>
<ul>
 <li><b>Folheto parietal</b> (a parede de fora): <b>epitélio pavimentoso simples</b>, células achatadas.</li>
 <li><b>Folheto visceral</b> (colado nos capilares): formado por <b>podócitos</b>, células com prolongamentos (pedicelos) que abraçam os capilares como dedos entrelaçados.</li>
</ul>
<p>Entre os dois folhetos fica o <b>espaço de Bowman</b>, que recebe o filtrado. O lado por onde entram e saem as arteríolas é o <b>polo vascular</b>; o lado oposto, onde o espaço de Bowman continua no túbulo proximal, é o <b>polo urinário</b> <span class="cg">CG</span>. Entre os capilares há as <b>células mesangiais</b>, que dão sustentação e fazem limpeza <span class="cg">CG</span>.</p>

<h4>6.2 A barreira de filtração: três camadas</h4>
<p>Para sair do sangue e chegar ao espaço de Bowman, a água e os solutos atravessam três camadas, nesta ordem:</p>
<ol>
 <li><b>Endotélio fenestrado</b> do capilar glomerular: segura as células do sangue.</li>
 <li><b>Membrana basal glomerular</b>, espessa e rica em <b>cargas negativas</b>: repele a albumina, que também é negativa.</li>
 <li><b>Fendas de filtração</b> entre os pedicelos dos podócitos, fechadas por um <b>diafragma</b> que contém <b>nefrina</b>: a última peneira, por tamanho.</li>
</ol>
<p>Proteína grande e negativa não passa por <b>tamanho</b> e por <b>carga</b>. Quando a membrana basal ou os podócitos são lesados, a proteína escapa para a urina: isso é <b>proteinúria</b>.</p>
<div class="box clin"><span class="tag">Tradução do caso da Q20 (N2), sem jargão</span>
<p>"Edema periorbitário e nos membros, urina espumosa, proteinúria": o filtro está furado e deixa a proteína (sobretudo albumina) sair. Com menos proteína no sangue, a água "foge" dos vasos para os tecidos, e aparece o inchaço, primeiro em volta dos olhos. A espuma na urina é a proteína. Esse quadro se chama <b>síndrome nefrótica</b>; para a prova, basta entender que é uma <b>lesão de podócitos e membrana basal</b>.</p></div>

<h4>6.3 Os túbulos: como reconhecer cada um no microscópio</h4>
<div class="tw"><table>
 <tr><th>Segmento</th><th>Epitélio</th><th>Como reconhecer</th><th>Função principal</th></tr>
 <tr><td>Túbulo contorcido proximal</td><td>Cúbico alto</td><td>Citoplasma <b>acidófilo</b> (rosa forte), <b>borda em escova</b> (microvilosidades), luz estreita e irregular</td><td>Reabsorve a maior parte do filtrado <span class="cg">CG</span></td></tr>
 <tr><td>Alça de Henle, segmento delgado</td><td>Pavimentoso simples <span class="cg">CG</span></td><td>Parece capilar, mas sem hemácias na luz</td><td>Concentração da urina <span class="cg">CG</span></td></tr>
 <tr><td>Túbulo contorcido distal</td><td>Cúbico baixo</td><td>Células mais <b>baixas e pálidas</b>, <b>sem borda em escova</b>, luz mais ampla</td><td>Ajuste fino de sódio; contém a <b>mácula densa</b></td></tr>
 <tr><td>Ducto coletor</td><td>Cúbico a cilíndrico</td><td>Limites entre as células bem visíveis, citoplasma claro</td><td><b>Células principais</b>: põem aquaporina-2 na membrana sob ação do ADH. <b>Células intercaladas</b>: equilíbrio ácido-base <span class="cg">CG</span></td></tr>
</table></div>
<p><b>Vias urinárias</b> (cálices, pelve, ureter, bexiga) são revestidas por <b>urotélio</b> (epitélio de transição). Na superfície ficam as células em <b>guarda-chuva</b>, grandes e às vezes binucleadas, que se achatam quando a bexiga enche. O urotélio é ao mesmo tempo distensível e impermeável à urina <span class="cg">CG</span>.</p>

<h3>7. Aparelho justaglomerular: o sensor de pressão e de sódio</h3>
<p>No polo vascular, o túbulo distal do próprio néfron encosta na arteríola aferente. Ali se forma o <b>aparelho justaglomerular</b>, com <b>três componentes</b>:</p>
<ol>
 <li><b>Mácula densa</b>: grupo de células do <b>túbulo distal</b>, altas e com núcleos apertados, que <b>percebem a concentração de NaCl</b> no fluido tubular.</li>
 <li><b>Células justaglomerulares</b>: <b>células musculares lisas modificadas</b> da parede da <b>arteríola aferente</b>, que <b>produzem e liberam renina</b>.</li>
 <li><b>Células mesangiais extraglomerulares</b> (células do lacis), entre as duas.</li>
</ol>
<p><b>O mecanismo, passo a passo</b> (essa sequência é ouro para discursiva):</p>
<pre class="dg">pouco NaCl chega à mácula densa (ou cai a pressão na aferente)
→ mácula densa SINALIZA às células justaglomerulares
→ células JG liberam RENINA no sangue
→ renina: angiotensinogênio (do fígado) → angiotensina I
→ ECA (sobretudo no pulmão): angiotensina I → ANGIOTENSINA II
→ angiotensina II: contrai arteríolas (↑ pressão) + estimula ALDOSTERONA (suprarrenal)
→ aldosterona: ↑ reabsorção de sódio (e água) no túbulo distal e no coletor</pre>
<p>E o <b>ADH</b>? Ele <b>não vem do rim</b>. É produzido no <b>hipotálamo</b> e liberado pela <b>neuro-hipófise</b>. Atua nas <b>células principais do ducto coletor</b>, que inserem aquaporina-2 e passam a reabsorver água.</p>
<div class="box trap"><span class="tag">Como a N2 cobrou (Q15): quatro pegadinhas numa questão só</span>
<ul>
 <li>a) "Mácula densa libera renina <b>diretamente</b>": falso. Quem libera é a célula justaglomerular; a mácula densa só sinaliza.</li>
 <li>b) "Angiotensina II atua <b>diretamente</b> no túbulo coletor aumentando a permeabilidade à água": falso. Permeabilidade à água no coletor é trabalho do ADH (aquaporina-2).</li>
 <li><b>c) "Mácula densa sinaliza às células musculares lisas modificadas da arteríola aferente, estimulando a liberação de renina": correta.</b></li>
 <li>d) "Aparelho justaglomerular estimula a liberação de ADH pelas células epiteliais do túbulo coletor": falso duas vezes. ADH vem do hipotálamo/neuro-hipófise, e túbulo não libera ADH.</li>
</ul>
<p>Padrão: a banca troca <b>quem faz</b> (célula errada) ou <b>onde age</b> (segmento errado), e usa "diretamente" para esconder o atalho falso.</p></div>

<h3>8. Embriologia: três rins em sequência</h3>
<p>Todo o sistema urinário vem do <b>mesoderma intermediário</b>. Ele forma três rins, um depois do outro, de cima para baixo:</p>
<ol>
 <li><b>Pronefro</b>: rudimentar, não funciona e desaparece.</li>
 <li><b>Mesonefro</b>: funciona pouco tempo e deixa um tubo importante, o <b>ducto mesonéfrico</b> (ducto de Wolff).</li>
 <li><b>Metanefro</b>: o <b>rim definitivo</b>.</li>
</ol>
<p>O metanefro nasce do encontro de duas estruturas, que se induzem mutuamente:</p>
<div class="tw"><table>
 <tr><th>Estrutura</th><th>De onde vem</th><th>O que forma</th></tr>
 <tr><td>Broto ureteral</td><td>Brota do <b>ducto mesonéfrico</b></td><td><b>Ureter, pelve, cálices maiores e menores, ductos coletores</b> (o sistema "de saída")</td></tr>
 <tr><td>Blastema metanéfrico</td><td>Mesoderma intermediário em volta do broto</td><td><b>Néfron</b>: cápsula de Bowman, túbulo proximal, alça de Henle, túbulo distal</td></tr>
</table></div>
<p>Truque de memória: tudo que <b>coleta</b> (coletor, cálice, pelve, ureter) vem do <b>broto</b>; tudo que <b>filtra e ajusta</b> (néfron) vem do <b>blastema</b>. O encaixe entre os dois é a junção túbulo distal–ducto coletor.</p>
<p>O rim começa <b>na pelve</b> e <b>sobe</b> até a região lombar. Enquanto sobe, recebe artérias sucessivamente mais altas e as de baixo regridem. Se alguma não regride, sobra uma <b>artéria renal acessória</b> <span class="cg">CG</span>.</p>
<p>A <b>bexiga</b> vem do <b>seio urogenital</b>, a parte da frente da cloaca dividida pelo septo urorretal <span class="cg">CG</span>. O <b>trígono</b> se forma pela <b>incorporação das pontas dos ductos mesonéfricos</b> na parede da bexiga, por isso tem origem e aspecto diferentes (liso). O <b>úraco</b>, canal entre a bexiga e o umbigo, vira o <b>ligamento umbilical mediano</b> <span class="cg">CG</span>.</p>

<h3>9. O que a prova cobra deste capítulo</h3>
<ul>
 <li><b>Objetivas</b>: artérias segmentares terminais (N2 Q3), estreitamentos do ureter (N2 Q7), aparelho justaglomerular (N2 Q15). Nas três, a armadilha era uma palavra de exagero ou uma troca de quem faz o quê.</li>
 <li><b>Discursivas</b>: corpúsculo renal e barreira (N2 Q20, 0,60) e trajeto pélvico do ureter com ducto deferente e bexiga (N2 Q17c).</li>
</ul>

<h3>10. Discursivas-modelo, no padrão tudo-ou-nada</h3>
<div class="box fix"><span class="tag">N2 Q20 · corpúsculo renal (0,60)</span>
<p><b>a) Identifique as duas camadas da cápsula de Bowman e descreva o tipo de epitélio ou célula de cada uma. (0,30)</b></p>
<ol>
 <li><b>Folheto (camada) parietal</b>: externo, formado por <b>epitélio pavimentoso simples</b>.</li>
 <li><b>Folheto (camada) visceral</b>: interno, colado aos capilares glomerulares, formado por <b>podócitos</b>, células com prolongamentos (pedicelos) que envolvem os capilares.</li>
</ol>
<p class="muted">Elementos obrigatórios: os 2 nomes (parietal e visceral) e as 2 descrições (pavimentoso simples e podócitos). Faltou um, o item não pontua.</p>
<p><b>b) Identifique os três componentes histológicos da barreira de filtração glomerular. (0,30)</b></p>
<ol>
 <li><b>Endotélio fenestrado</b> dos capilares glomerulares.</li>
 <li><b>Membrana basal glomerular</b> (rica em cargas negativas).</li>
 <li><b>Fendas de filtração</b> entre os pedicelos dos podócitos, com o <b>diafragma da fenda</b> (nefrina).</li>
</ol>
<p class="muted">Escreva na ordem do sangue para o espaço de Bowman. O detalhe entre parênteses reforça, mas o que pontua é o nome dos três.</p></div>

<div class="box fix"><span class="tag">N2 Q17c · trajeto pélvico do ureter (parte de 0,60)</span>
<p><b>c) Trajeto dos ureteres na porção pélvica, destacando a relação com o ducto deferente e a bexiga.</b></p>
<ol>
 <li>O ureter entra na pelve menor <b>cruzando os vasos ilíacos</b> (na bifurcação da ilíaca comum ou no início da ilíaca externa).</li>
 <li>Desce pela <b>parede lateral da pelve</b>, à frente da artéria ilíaca interna <span class="cg">CG</span>.</li>
 <li>No homem, perto da bexiga, passa <b>por baixo (posterior/inferior) do ducto deferente</b>, que o cruza por cima.</li>
 <li>Termina entrando <b>obliquamente na parede posterolateral da bexiga</b> (junção ureterovesical), abrindo-se nos <b>óstios ureterais</b>, que são os vértices de cima do <b>trígono</b>.</li>
</ol></div>

<div class="box fix"><span class="tag">Treino extra · aparelho justaglomerular (formato provável)</span>
<p><b>a) Cite os três componentes do aparelho justaglomerular e a localização de cada um.</b> → mácula densa (túbulo distal), células justaglomerulares (músculo liso modificado da arteríola aferente), mesangiais extraglomerulares (entre as arteríolas, no polo vascular).</p>
<p><b>b) Explique como a queda de NaCl no túbulo distal eleva a pressão arterial.</b> → mácula densa percebe → sinaliza às células JG → renina → angiotensina I → (ECA) angiotensina II → vasoconstrição + aldosterona → reabsorção de sódio e água → ↑ volume e ↑ pressão.</p></div>

<h3>11. Glossário do caso (termos de clínica, em português simples)</h3>
<ul>
 <li><b>Hematúria</b>: sangue na urina. <b>Proteinúria</b>: proteína na urina.</li>
 <li><b>Cólica renal</b>: dor forte que começa na região lombar e irradia para a virilha (região inguinal), causada pelo ureter tentando empurrar um cálculo.</li>
 <li><b>Nefrectomia parcial</b>: cirurgia que retira só parte do rim.</li>
 <li><b>Angiotomografia</b>: tomografia com contraste que mostra os vasos.</li>
 <li><b>Histerectomia</b>: retirada do útero.</li>
</ul>

<h3>12. Notas racionais sugeridas (o que vale ver na manhã da prova)</h3>
<ul>
 <li>Segmentares = <b>terminais</b> → infarto segmentar e nefrectomia parcial.</li>
 <li>Ureter: JUP · vasos ilíacos (entrada da pelve) · JUV. Mulher: sob a <b>a. uterina</b>. Homem: sob o <b>ducto deferente</b>.</li>
 <li>Bowman: parietal = pavimentoso simples · visceral = podócitos.</li>
 <li>Barreira: endotélio fenestrado + MBG (carga −) + fendas com nefrina.</li>
 <li>Renina = célula JG (músculo liso modificado da aferente). Mácula densa só <b>sinaliza</b>. ADH = hipotálamo/neuro-hipófise → coletor.</li>
 <li>Broto ureteral → coletor, cálices, pelve, ureter. Blastema → néfron. Trígono ← ductos mesonéfricos.</li>
</ul>
`};

/* =====================================================================  CIRCULAÇÃO FETAL */
window.LTXT.fetal = {
fonte:'Base: roteiro de aula prática "Septação cardíaca" do professor (conferido: septum primum, forame primum, forame secundum por apoptose, septum secundum, forame oval, fechamento por AE &gt; AD, fossa oval), mais a base clássica de embriologia (Moore e Langman) <span class="cg">CG</span> para ducto venoso e ducto arterioso, e a questão 15 da N1, que valeu 1,0 ponto sozinha.',
pre:[
 'Qual vaso leva o sangue mais oxigenado da placenta para o feto: artéria ou veia umbilical?',
 'Por que o sangue passa do átrio direito para o esquerdo no feto, e não o contrário?',
 'O que acontece com o ducto arterioso depois que o bebê respira, e por quê?'
],
html:`
<h3>1. A lógica: o pulmão do feto ainda não trabalha</h3>
<p>Antes de nascer, quem faz as trocas gasosas é a <b>placenta</b>, não o pulmão. O pulmão fetal está cheio de líquido e com os vasos contraídos, então a <b>resistência vascular pulmonar é alta</b>. Mandar todo o sangue para ele seria desperdício. Por isso a circulação fetal tem <b>três atalhos</b> (desvios, ou shunts), e cada um resolve um problema:</p>
<div class="tw"><table>
 <tr><th>Atalho</th><th>Liga</th><th>Desvia o sangue de</th><th>Depois de nascer vira</th></tr>
 <tr><td>Ducto venoso</td><td>Veia umbilical → veia cava inferior</td><td>Dos sinusoides do fígado</td><td><b>Ligamento venoso</b></td></tr>
 <tr><td>Forame oval</td><td>Átrio direito → átrio esquerdo</td><td>Do ventrículo direito e do pulmão</td><td><b>Fossa oval</b></td></tr>
 <tr><td>Ducto arterioso</td><td>Tronco pulmonar → aorta</td><td>Do pulmão</td><td><b>Ligamento arterial</b></td></tr>
</table></div>

<h3>2. O caminho do sangue, passo a passo</h3>
<pre class="dg">PLACENTA (sangue oxigenado)
→ VEIA UMBILICAL (uma só; é a que leva O₂)
→ no fígado: parte vai aos sinusoides, a maior parte pega o DUCTO VENOSO
→ VEIA CAVA INFERIOR → ÁTRIO DIREITO
→ a borda do septo (crista dividens) dirige esse jato para o FORAME OVAL
→ ÁTRIO ESQUERDO → VENTRÍCULO ESQUERDO → AORTA ASCENDENTE
→ coronárias e cabeça (cérebro) recebem o sangue mais oxigenado

Sangue pobre em O₂ da cabeça (veia cava superior)
→ ÁTRIO DIREITO → VENTRÍCULO DIREITO → TRONCO PULMONAR
→ como o pulmão resiste, a maior parte desvia pelo DUCTO ARTERIOSO
→ AORTA DESCENDENTE (depois da saída dos vasos da cabeça)
→ ARTÉRIAS UMBILICAIS (duas, ramos das ilíacas internas) → PLACENTA</pre>
<p>Guarde a inversão: no feto, a <b>veia</b> umbilical leva sangue <b>oxigenado</b> e as <b>artérias</b> umbilicais levam sangue <b>pobre em O₂</b>. Artéria e veia são definidas pela direção em relação ao coração (artéria sai, veia chega), não pelo oxigênio.</p>

<h3>3. Ducto venoso</h3>
<p><b>Função:</b> faz parte do sangue da veia umbilical <b>pular os sinusoides hepáticos</b> e chegar mais rápido, e mais oxigenado, à veia cava inferior e ao coração.</p>
<p><b>Origem embrionária:</b> no começo há <b>duas veias umbilicais</b>. A <b>direita regride</b> e a <b>esquerda</b> fica com todo o sangue da placenta. Quando o fígado cresce em volta desses vasos, a veia umbilical esquerda passa a desaguar nos sinusoides hepáticos. Forma-se então, <b>dentro do fígado</b>, um canal direto que liga a <b>veia umbilical esquerda</b> à <b>veia cava inferior</b> (na parte que vem da veia vitelina direita): esse canal é o <b>ducto venoso</b>. Resumindo: ele vem da <b>remodelação dos vasos venosos do fígado</b> (sistema umbilical e vitelino), não dos arcos faríngeos.</p>
<p><b>Destino:</b> fecha nos primeiros dias depois do nascimento e vira o <b>ligamento venoso</b>, na face visceral do fígado. A veia umbilical vira o <b>ligamento redondo do fígado</b>, que corre na borda livre do ligamento falciforme.</p>
<div class="box trap"><span class="tag">Erro que já custou nota na N1</span>
<p>Responder que o ducto venoso "tem origem no 4º arco faríngeo" ou que vira "ligamento arterial". Os <b>arcos</b> dão origem às <b>artérias</b> (arcos aórticos): o ducto <b>arterioso</b> vem do 6º arco. O ducto <b>venoso</b> é <b>venoso</b> e intra-hepático. Associe: venoso → veias → fígado → ligamento venoso.</p></div>

<h3>4. Forame oval e a septação dos átrios</h3>
<p>O átrio primitivo é dividido por <b>dois septos</b> que crescem em momentos diferentes, e a sobreposição deles cria uma "porta de mão única".</p>
<ol>
 <li>O <b>septum primum</b> (septo primeiro), fino, cresce do teto do átrio em direção aos <b>coxins endocárdicos</b>. O espaço que sobra embaixo dele é o <b>óstio primum</b>.</li>
 <li>Antes de o óstio primum fechar, surgem perfurações na parte de cima do septum primum, que se juntam e formam o <b>óstio secundum</b>. Assim, o sangue nunca deixa de passar da direita para a esquerda.</li>
 <li>O septum primum se funde aos coxins e o <b>óstio primum fecha</b>.</li>
 <li>À <b>direita</b> do primum cresce o <b>septum secundum</b>, mais grosso e muscular, que <b>nunca se completa</b>. A abertura que ele deixa é o <b>forame oval</b>.</li>
 <li>A parte de baixo do septum primum fica como uma aba, a <b>válvula do forame oval</b>, que se abre só da direita para a esquerda.</li>
</ol>
<p><b>Função na vida fetal:</b> como a pressão no <b>átrio direito é maior</b> que no esquerdo (chega muito sangue pela cava inferior, e pouco volta do pulmão ao átrio esquerdo), o sangue empurra a válvula e passa do <b>AD para o AE</b>. Esse sangue, o mais oxigenado vindo do ducto venoso, segue para o ventrículo esquerdo e para a cabeça.</p>
<p><b>Fechamento funcional após o nascimento</b>, em cadeia:</p>
<pre class="dg">bebê respira → pulmão expande → resistência pulmonar CAI
→ muito mais sangue passa pelo pulmão → muito mais sangue VOLTA ao átrio ESQUERDO
→ pressão no AE SOBE
   + clampeamento do cordão → acaba o fluxo da veia umbilical → menos sangue
     chega ao AD pela cava inferior → pressão no AD CAI
→ AE > AD: o septum primum é empurrado contra o septum secundum
→ forame oval FECHA FUNCIONALMENTE (logo após o nascimento)
→ meses depois os septos se fundem: fechamento ANATÔMICO → FOSSA OVAL</pre>
<p>A borda da fossa oval (o limbo) é o resto do septum secundum. Se a fusão não acontece, fica um <b>forame oval patente</b>, comum e geralmente sem sintomas <span class="cg">CG</span>.</p>

<h3>5. Ducto arterioso</h3>
<p><b>Origem embrionária:</b> vem da <b>parte distal do 6º arco aórtico esquerdo</b>. A parte proximal desse mesmo arco forma a artéria pulmonar. Os arcos aórticos são artérias que passam dentro dos arcos faríngeos.</p>
<p><b>Função fetal:</b> ligar o <b>tronco pulmonar à aorta</b>. Como o pulmão fetal resiste muito (resistência alta), a maior parte do sangue que o ventrículo direito ejeta escapa pelo ducto para a aorta descendente, sem passar pelo pulmão.</p>
<p><b>Por que a expansão pulmonar muda o fluxo e ajuda o fechamento:</b></p>
<ol>
 <li>A expansão pulmonar <b>derruba a resistência vascular pulmonar</b>, então a pressão no tronco pulmonar cai.</li>
 <li>Ao mesmo tempo, sem a placenta (que tinha resistência baixa), a <b>resistência sistêmica sobe</b> e a pressão na aorta aumenta.</li>
 <li>O gradiente inverte: o sangue deixa de ir da pulmonar para a aorta. O pulmão passa a receber todo o débito do VD.</li>
 <li>Com a respiração, o <b>oxigênio no sangue sobe</b>, e o O₂ alto faz o <b>músculo liso da parede do ducto contrair</b>. Também caem as <b>prostaglandinas</b>, que mantinham o ducto aberto e vinham em boa parte da placenta.</li>
 <li>Resultado: <b>fechamento funcional</b> em horas a poucos dias; depois, fibrose e <b>fechamento anatômico</b>, que vira o <b>ligamento arterial</b>.</li>
</ol>
<div class="box emb"><span class="tag">Ponte com a N2 (cabeça e pescoço)</span>
<p>O <b>nervo laríngeo recorrente esquerdo</b> (ramo do vago) contorna o arco da aorta <b>logo atrás do ligamento arterial</b>. Do lado direito, ele contorna a artéria subclávia direita. Isso acontece porque o 6º arco esquerdo persiste como ducto arterioso e "puxa" o nervo para baixo <span class="cg">CG</span>.</p></div>

<h3>6. Artérias e veia umbilicais depois do nascimento</h3>
<div class="tw"><table>
 <tr><th>Estrutura fetal</th><th>Remanescente no adulto</th></tr>
 <tr><td>Veia umbilical (esquerda)</td><td>Ligamento redondo do fígado</td></tr>
 <tr><td>Ducto venoso</td><td>Ligamento venoso</td></tr>
 <tr><td>Forame oval</td><td>Fossa oval</td></tr>
 <tr><td>Ducto arterioso</td><td>Ligamento arterial</td></tr>
 <tr><td>Artérias umbilicais</td><td>Parte distal: <b>ligamentos umbilicais mediais</b>. Parte proximal continua aberta como <b>artérias vesicais superiores</b></td></tr>
 <tr><td>Alantoide / úraco</td><td>Ligamento umbilical mediano (ponte com o urinário)</td></tr>
</table></div>

<h3>7. A transição em uma frase por sistema</h3>
<ul>
 <li><b>Cordão clampeado</b>: sai a placenta → resistência sistêmica sobe; fluxo da veia umbilical acaba → ducto venoso esvazia e fecha.</li>
 <li><b>Primeira respiração</b>: pulmão expande → resistência pulmonar cai → fluxo pulmonar dispara → AE enche.</li>
 <li><b>Átrios</b>: AE > AD → forame oval fecha.</li>
 <li><b>Grandes vasos</b>: pressão pulmonar < aórtica + O₂ alto + menos prostaglandina → ducto arterioso fecha.</li>
</ul>

<h3>8. Discursiva-modelo · N1 Q15 completa (1,0)</h3>
<div class="box fix"><span class="tag">A) Vaso que leva o sangue mais oxigenado da placenta ao feto (0,20)</span>
<p><b>Veia umbilical</b> (a esquerda, a única que persiste).</p></div>
<div class="box fix"><span class="tag">B) (i) Origem embrionária do ducto venoso; (ii) destino após o nascimento (0,20)</span>
<ol>
 <li>(i) Forma-se <b>dentro do fígado</b>, a partir da <b>remodelação dos vasos venosos hepáticos</b> (sistema das veias umbilicais e vitelinas), como um canal direto entre a <b>veia umbilical esquerda e a veia cava inferior</b>.</li>
 <li>(ii) Fecha após o nascimento e vira o <b>ligamento venoso</b>.</li>
</ol></div>
<div class="box fix"><span class="tag">C) Forame oval: (i) formação com os septos; (ii) função fetal; (iii) fechamento funcional (0,30)</span>
<ol>
 <li>(i) O <b>septum primum</b> cresce do teto até os coxins endocárdicos; antes do óstio primum fechar, perfurações no primum formam o <b>óstio secundum</b>. À direita cresce o <b>septum secundum</b>, incompleto, cuja abertura é o <b>forame oval</b>; a parte inferior do primum funciona como <b>válvula</b>.</li>
 <li>(ii) Permite a passagem do sangue mais oxigenado (vindo da cava inferior) do <b>átrio direito para o esquerdo</b>, desviando do pulmão não funcionante, porque a <b>pressão no AD é maior que no AE</b>.</li>
 <li>(iii) Após o nascimento, a <b>queda da resistência pulmonar</b> aumenta o retorno venoso pulmonar e a <b>pressão no AE sobe</b>; o fim do fluxo umbilical <b>reduz a pressão no AD</b>. Com AE > AD, o <b>septum primum é pressionado contra o secundum</b>, fechando o forame funcionalmente.</li>
</ol></div>
<div class="box fix"><span class="tag">D) (i) Comunicação tronco pulmonar–aorta; (ii) origem e função do ducto arterioso; (iii) por que a expansão pulmonar favorece o fechamento (0,30)</span>
<ol>
 <li>(i) <b>Ducto arterioso</b>.</li>
 <li>(ii) Origem: <b>porção distal do 6º arco aórtico esquerdo</b>. Função: desviar o sangue do tronco pulmonar para a <b>aorta descendente</b>, evitando o pulmão de alta resistência.</li>
 <li>(iii) A expansão pulmonar <b>reduz a resistência vascular pulmonar</b>, a pressão pulmonar fica <b>menor que a aórtica</b> e o fluxo pelo ducto cai e se inverte; o <b>aumento do O₂</b> e a <b>queda das prostaglandinas</b> contraem o músculo liso do ducto → fechamento funcional e depois anatômico (<b>ligamento arterial</b>).</li>
</ol></div>
<p class="muted">Repare no formato: cada (i), (ii), (iii) é uma linha numerada, com o termo-chave em destaque. É isso que garante que o corretor ache tudo.</p>

<h3>9. Pegadinhas prováveis</h3>
<ul>
 <li>"As artérias umbilicais levam sangue oxigenado ao feto." Falso: quem leva é a veia.</li>
 <li>"O forame oval fecha por <b>contração muscular</b>." Falso: fecha por <b>diferença de pressão</b> (AE > AD).</li>
 <li>"O fechamento anatômico do forame oval é <b>imediato</b>." Falso: imediato é o funcional; o anatômico leva meses.</li>
 <li>"O ducto arterioso deriva do 4º arco." Falso: 4º arco esquerdo = parte do arco da aorta. Ducto = <b>6º</b> esquerdo.</li>
 <li>"No feto, a resistência pulmonar é baixa." Falso: é alta, e por isso os desvios existem.</li>
</ul>

<h3>10. Notas racionais sugeridas</h3>
<ul>
 <li>Veia umbilical = O₂ · artérias umbilicais = sem O₂.</li>
 <li>3 atalhos: ducto venoso (fígado) · forame oval (AD→AE) · ducto arterioso (pulmonar→aorta).</li>
 <li>Remanescentes: lig. redondo · lig. venoso · fossa oval · lig. arterial · lig. umbilicais mediais.</li>
 <li>Forame oval: primum + secundum; fecha porque AE > AD.</li>
 <li>Ducto arterioso: 6º arco esquerdo; fecha por ↓ resistência pulmonar + ↑ O₂ + ↓ prostaglandinas.</li>
</ul>
`};

window.LTXT.cor = {
fonte:'Base: <span class="src">RE</span> roteiro "Embriologia do coração: formação do coração primitivo" (Moore, cap. 14), <span class="src">RS</span> roteiro "Septação cardíaca", <span class="src">RH</span> roteiro "Histologia do coração e vasos" (Junqueira e Ross) e as questões 2 e 3 da N1. A anatomia do coração em si (câmaras, coronárias, condução) não teve roteiro: está marcada <span class="cg">CG</span> e segue o que costuma cair em prova de ciclo básico.',
pre:[
 'Uma massa atrás do esterno, na parte alta do tórax, comprimindo esôfago e traqueia: em que divisão do mediastino ela está?',
 'O líquido de um derrame pericárdico fica entre quais duas camadas?',
 'Qual região do tubo cardíaco primitivo forma a maior parte do ventrículo esquerdo? E qual forma a parte lisa do átrio direito?'
],
html:`
<h3>1. Mediastino: o compartimento do meio <span class="cg">CG</span></h3>
<p>O tórax tem três "salas": duas <b>cavidades pleurais</b> (uma para cada pulmão) e, entre elas, o <b>mediastino</b>. O mediastino vai do esterno (na frente) até a coluna (atrás), e da abertura superior do tórax até o diafragma. <b>Os pulmões não estão no mediastino</b>: essa foi exatamente a alternativa D da questão 2 da N1.</p>
<p>Um plano imaginário que passa pelo <b>ângulo do esterno</b> (junção do manúbrio com o corpo, onde se articula a 2ª costela) e pelo <b>disco entre T4 e T5</b> divide o mediastino em <b>superior</b> e <b>inferior</b>. O inferior é dividido pelo pericárdio em anterior, médio e posterior.</p>
<div class="tw"><table>
 <tr><th>Divisão</th><th>Onde</th><th>O que tem (o que cai)</th></tr>
 <tr><td><b>Superior</b></td><td>Acima do plano T4–T5</td><td>Timo (ou o que sobrou dele), veias braquiocefálicas e cava superior, <b>arco da aorta</b> e seus 3 ramos, <b>traqueia</b>, <b>esôfago</b>, ducto torácico, nervos <b>vagos</b> e <b>frênicos</b>, nervo laríngeo recorrente esquerdo</td></tr>
 <tr><td><b>Anterior</b></td><td>Entre o esterno e o pericárdio</td><td>Gordura, linfonodos, restos do timo (na criança, o timo desce até aqui)</td></tr>
 <tr><td><b>Médio</b></td><td>O próprio saco pericárdico</td><td><b>Coração e pericárdio</b>, raízes dos grandes vasos, nervos frênicos (passam ao lado do pericárdio), bifurcação da traqueia e brônquios principais</td></tr>
 <tr><td><b>Posterior</b></td><td>Atrás do pericárdio, na frente de T5–T12</td><td><b>Esôfago</b>, <b>aorta descendente</b> torácica, <b>sistema ázigo</b>, <b>ducto torácico</b>, nervos vagos, troncos simpáticos (na borda)</td></tr>
</table></div>
<div class="box trap"><span class="tag">Como a N1 cobrou (Q2)</span>
<p>"Região superior do tórax, posterior ao esterno e anterior à coluna", com esôfago estreitado e traqueia deslocada = <b>mediastino superior</b>. As erradas trocaram conteúdos de divisão (coração no "posterior"), usaram absoluto ("necessariamente no médio", "em toda a sua extensão") e colocaram os pulmões dentro do mediastino. Rouquidão no mesmo caso: o <b>nervo laríngeo recorrente esquerdo</b> contorna o arco da aorta, no mediastino superior, e inerva quase todos os músculos da laringe.</p></div>

<h3>2. Pericárdio: o saco do coração</h3>
<p>Pense numa bexiga de festa meio vazia e um punho empurrando-a: o punho é o coração, a parte da bexiga encostada no punho é a lâmina visceral, a parte de fora é a lâmina parietal, e o "espaço" de ar entre elas é a cavidade pericárdica. Tudo isso fica dentro de um saco grosso de pano, o pericárdio fibroso.</p>
<div class="tw"><table>
 <tr><th>Camada</th><th>O que é</th><th>Detalhe de prova</th></tr>
 <tr><td><b>Pericárdio fibroso</b></td><td>Saco externo de conjuntivo denso</td><td>Fundido ao <b>centro tendíneo do diafragma</b> embaixo e à adventícia dos grandes vasos em cima. Não estica: por isso líquido demais aperta o coração.</td></tr>
 <tr><td><b>Seroso, lâmina parietal</b></td><td>Mesotélio que forra o fibroso por dentro</td><td>Colada no fibroso</td></tr>
 <tr><td><b>Seroso, lâmina visceral = epicárdio</b></td><td>Mesotélio colado na superfície do coração</td><td>É a camada mais externa da parede do coração</td></tr>
 <tr><td><b>Cavidade pericárdica</b></td><td>Espaço virtual entre parietal e visceral</td><td>Só uma película de líquido seroso, que deixa o coração deslizar. <b>É aqui que acumula o derrame</b> (N1 Q3).</td></tr>
</table></div>
<p>Dois "becos" da cavidade pericárdica <span class="cg">CG</span>: o <b>seio transverso</b> (passagem atrás da aorta ascendente e do tronco pulmonar e na frente da veia cava superior: o cirurgião passa o dedo por ali para pinçar as duas grandes artérias) e o <b>seio oblíquo</b> (bolsa atrás do átrio esquerdo, entre as veias pulmonares).</p>
<p>Inervação: o pericárdio fibroso e a lâmina parietal são sensitivos pelo <b>nervo frênico</b> (C3–C5). Por isso a dor do pericárdio pode ser sentida no ombro <span class="cg">CG</span>. A lâmina visceral não dói.</p>
<div class="box trap"><span class="tag">Pegadinhas da Q3 da N1</span>
<p>"Derrame no miocárdio" (o líquido não fica dentro do músculo); "envolve endocárdio e miocárdio" (são camadas da parede, não o espaço); "comprometimento significativo da contração" quando o próprio caso diz <b>sem tamponamento</b>. Quando a alternativa contradiz o enunciado, ela cai.</p></div>

<h3>3. O coração por fora e por dentro <span class="cg">CG</span></h3>
<p><b>Posição</b>: no mediastino médio, com dois terços à esquerda da linha mediana. A <b>base</b> (formada principalmente pelo átrio esquerdo) fica atrás, voltada para a coluna; o <b>ápice</b> (do ventrículo esquerdo) aponta para baixo, para a frente e para a esquerda, no 5º espaço intercostal, perto da linha hemiclavicular.</p>
<div class="tw"><table>
 <tr><th>Face ou margem</th><th>Quem forma</th></tr>
 <tr><td>Face esternocostal (anterior)</td><td>Principalmente <b>ventrículo direito</b></td></tr>
 <tr><td>Face diafragmática (inferior)</td><td>Ventrículos esquerdo e direito</td></tr>
 <tr><td>Face pulmonar esquerda</td><td>Ventrículo esquerdo</td></tr>
 <tr><td>Margem direita</td><td>Átrio direito</td></tr>
 <tr><td>Margem esquerda</td><td>Ventrículo esquerdo (e aurícula esquerda)</td></tr>
 <tr><td>Base (posterior)</td><td>Átrio esquerdo</td></tr>
</table></div>
<h4>As quatro câmaras</h4>
<ul>
 <li><b>Átrio direito</b>: recebe as veias cavas superior e inferior e o <b>seio coronário</b> (sangue do próprio coração). Tem uma parte <b>lisa</b> (seio das veias cavas, que vem do seio venoso embrionário) e uma parte <b>trabeculada</b> (aurícula, com músculos pectíneos, que vem do átrio primitivo). A fronteira por dentro é a <b>crista terminal</b>. No septo está a <b>fossa oval</b>, lembrança do forame oval.</li>
 <li><b>Ventrículo direito</b>: parede fina, <b>trabéculas cárneas</b>, músculos papilares presos às cúspides da <b>valva tricúspide</b> (3 cúspides) pelas cordas tendíneas, e a <b>trabécula septomarginal</b> (banda moderadora), que leva o ramo direito do feixe de His até o músculo papilar anterior. A saída é lisa: <b>cone arterial</b> (infundíbulo) → valva pulmonar → tronco pulmonar.</li>
 <li><b>Átrio esquerdo</b>: recebe as <b>4 veias pulmonares</b>; quase todo liso (a parte lisa vem da incorporação da veia pulmonar primitiva), só a aurícula é trabeculada.</li>
 <li><b>Ventrículo esquerdo</b>: parede cerca de <b>3 vezes mais grossa</b> que a do direito (bombeia contra a pressão da aorta), <b>valva mitral</b> (bicúspide, 2 cúspides), valva aórtica. Logo acima da valva aórtica ficam os <b>seios aórticos</b>, de onde saem as coronárias.</li>
</ul>
<p><b>Esqueleto fibroso</b>: quatro anéis de conjuntivo denso em volta das valvas. Dão apoio às valvas e <b>isolam eletricamente</b> os átrios dos ventrículos: o único caminho elétrico entre eles é o feixe de His. É por isso que o impulso tem de passar pelo nó atrioventricular.</p>

<h4>Coronárias e veias do coração</h4>
<div class="tw"><table>
 <tr><th>Artéria</th><th>Sai de</th><th>Ramos principais</th><th>Irriga</th></tr>
 <tr><td><b>Coronária direita</b></td><td>Seio aórtico direito</td><td>Ramo do <b>nó sinoatrial</b> (na maioria), marginal direito, <b>interventricular posterior</b> (na maioria das pessoas), ramo do nó AV</td><td>AD, quase todo o VD, parte posterior do septo, nós SA e AV</td></tr>
 <tr><td><b>Coronária esquerda</b></td><td>Seio aórtico esquerdo</td><td><b>Interventricular anterior</b> (descendente anterior) e <b>circunflexa</b> (marginal esquerdo)</td><td>AE, quase todo o VE, dois terços anteriores do septo (com o feixe de His e os ramos)</td></tr>
</table></div>
<p>As veias acompanham as artérias (veia cardíaca magna com a interventricular anterior; veia cardíaca média com a posterior) e desembocam no <b>seio coronário</b>, no sulco coronário posterior, que se abre no átrio direito.</p>

<h4>Sistema de condução (liga com a fisiologia de quinta à tarde)</h4>
<pre class="dg">NÓ SINOATRIAL (parede do AD, junto da cava superior, na crista terminal)
  marcapasso: dispara sozinho (automatismo) → onda P (átrios)
→ NÓ ATRIOVENTRICULAR (septo interatrial, perto do seio coronário)
  segura o impulso ~0,1 s (segmento PR): o átrio termina de encher o ventrículo
→ FEIXE ATRIOVENTRICULAR (de His): fura o esqueleto fibroso
→ RAMOS DIREITO e ESQUERDO (no septo; o direito pela banda moderadora)
→ FIBRAS DE PURKINJE (camada subendocárdica) → QRS (ventrículos)</pre>
<p>Inervação <span class="cg">CG</span>: plexo cardíaco. <b>Simpático</b> (segmentos T1–T4, via troncos simpáticos) acelera e aumenta a força; <b>parassimpático</b> (nervos <b>vagos</b>) freia, sobretudo no nó SA e no nó AV. O coração não precisa de nervo para bater: o nervo só ajusta (N1 Q1).</p>

<h3>4. Embriologia I: o coração primitivo <span class="src">RE</span></h3>
<h4>De onde vêm as células</h4>
<p>Todo o sistema cardiovascular é <b>mesodérmico</b>. O coração vem do <b>mesoderma esplâncnico</b> (a folha do mesoderma lateral que fica do lado do endoderma), numa região chamada <b>área cardiogênica</b>, com formato de ferradura, na ponta cranial do disco embrionário. O roteiro pede para diferenciar dois "campos":</p>
<div class="tw"><table>
 <tr><th>Campo</th><th>O que faz</th></tr>
 <tr><td><b>Campo cardíaco primário</b></td><td>Forma o primeiro tubo: principalmente <b>ventrículo esquerdo</b> e parte dos átrios</td></tr>
 <tr><td><b>Campo cardíaco secundário</b></td><td>Células que chegam depois e são <b>acrescentadas nas duas pontas</b> do tubo, que assim cresce (expansão): formam o <b>trato de saída</b> (cone e tronco arterioso), boa parte do <b>ventrículo direito</b> e parte dos átrios</td></tr>
</table></div>
<h4>A virada: de cima da cabeça para dentro do tórax</h4>
<p>No embrião ainda plano (3ª semana), a ordem de cranial para caudal é: <b>área cardiogênica → membrana bucofaríngea → placa neural</b>. O <b>septo transverso</b> (futuro diafragma) fica ainda mais cranial, e o <b>celoma intraembrionário</b> em ferradura passa por cima da área cardiogênica (vai virar a cavidade pericárdica).</p>
<p>Quando o embrião se <b>dobra no sentido cefalocaudal</b> (a cabeça cresce e se curva para baixo), essa região gira cerca de 180°. Resultado: o coração passa a ficar <b>ventral</b>, <b>caudal à membrana bucofaríngea</b> (futura boca) e <b>cranial ao septo transverso</b>, dentro da cavidade pericárdica, ou seja, na posição do tórax. O <b>dobramento lateral</b> faz o trabalho do lado: aproxima as duas metades.</p>
<pre class="dg">ANTES do dobramento (cranial → caudal):
  área cardiogênica | membrana bucofaríngea | placa neural
DEPOIS do dobramento cefalocaudal (cranial → caudal):
  membrana bucofaríngea (boca) | CORAÇÃO na cavidade pericárdica | septo transverso (diafragma)</pre>
<h4>Dos dois tubos para um</h4>
<ol>
 <li>Células precursoras do mesoderma esplâncnico se organizam em <b>cordões angioblásticos</b>, que se canalizam e viram <b>dois tubos endocárdicos</b>, um de cada lado.</li>
 <li>O <b>dobramento lateral</b> traz os dois tubos para a linha mediana.</li>
 <li>Eles se <b>fundem</b> num único <b>tubo cardíaco primitivo</b> (por volta do dia 22). O revestimento de dentro do tubo vira o endocárdio; o mesoderma em volta vira o miocárdio, separado por uma camada gelatinosa (geleia cardíaca); o epicárdio vem de células que migram de perto do septo transverso (órgão proepicárdico) <span class="cg">CG</span>.</li>
 <li>O coração começa a bater por volta do <b>dia 22–23</b>: é o primeiro órgão a funcionar <span class="cg">CG</span>.</li>
</ol>
<h4>As regiões do tubo e o que cada uma vira (tabela do roteiro: decore)</h4>
<div class="tw"><table>
 <tr><th>Região (cranial → caudal)</th><th>Principal destino</th></tr>
 <tr><td><b>Tronco arterioso</b></td><td>Aorta ascendente e tronco pulmonar (parte proximal)</td></tr>
 <tr><td><b>Bulbo cardíaco</b> (cone)</td><td>Grande parte do <b>ventrículo direito</b> e as vias de saída dos dois ventrículos</td></tr>
 <tr><td><b>Ventrículo primitivo</b></td><td>Principalmente <b>ventrículo esquerdo</b></td></tr>
 <tr><td><b>Átrio primitivo</b></td><td><b>Porções trabeculadas</b> dos átrios (as aurículas)</td></tr>
 <tr><td><b>Seio venoso</b></td><td><b>Parte lisa</b> dos átrios, especialmente do <b>átrio direito</b> (seio das veias cavas); o corno esquerdo vira o <b>seio coronário</b> <span class="cg">CG</span></td></tr>
</table></div>
<p>O sangue entra por baixo (seio venoso) e sai por cima (tronco arterioso). Como o tubo cresce mais rápido que a cavidade pericárdica, ele se <b>dobra em forma de S para a direita</b> (alça bulboventricular, 4ª semana): o átrio sobe e vai para trás, o ventrículo desce e vai para a frente. É por isso que, no adulto, os átrios ficam atrás e em cima e os ventrículos na frente e embaixo <span class="cg">CG</span>.</p>
<div class="box emb"><span class="tag">Para lâmina (aula prática)</span>
<p>Embrião de galinha de 3 dias: ventrículo primitivo, átrio primitivo e <b>coxim endocárdico</b>. De 4–5 dias: pericárdio parietal, cavidade pericárdica, ventrículo primitivo, <b>canal atrioventricular</b>, átrio primitivo, músculos papilares. No protótipo de embrião: as <b>saliências cardíacas</b> (átrio e ventrículo).</p></div>

<h3>5. Embriologia II: a septação <span class="src">RS</span></h3>
<p>Por que septar? O tubo é uma câmara só. A septação cria quatro câmaras e liga cada uma ao vaso certo: <b>AD → VD → tronco pulmonar</b> e <b>AE → VE → aorta</b>. O "centro de organização" de tudo são os <b>coxins endocárdicos</b>: espessamentos da parede no canal atrioventricular.</p>
<div class="tw"><table>
 <tr><th>Os coxins endocárdicos ajudam a formar</th></tr>
 <tr><td>o septo atrioventricular · parte do septo interatrial · a <b>parte membranosa do septo interventricular</b> · as <b>valvas atrioventriculares</b> (tricúspide e mitral)</td></tr>
</table></div>
<h4>Septo entre os átrios (resumo; o detalhe está no capítulo de circulação fetal)</h4>
<ol>
 <li><b>Septum primum</b> desce do teto do átrio em direção aos coxins. O buraco que fica embaixo dele é o <b>forame primum</b>.</li>
 <li>Antes de o forame primum fechar, morrem células (<b>apoptose</b>) na parte de cima do septum primum e as perfurações se juntam: <b>forame secundum</b>.</li>
 <li>À <b>direita</b> do primum cresce o <b>septum secundum</b>, que não fecha por completo: sobra o <b>forame oval</b>. O primum funciona como uma portinhola que só abre da direita para a esquerda.</li>
 <li>Ao nascer, a pressão no AE fica maior que no AD e empurra o primum contra o secundum: fechamento funcional; depois fusão = <b>fossa oval</b>.</li>
</ol>
<h4>Septo entre os ventrículos</h4>
<ul>
 <li><b>Parte muscular</b>: cresce do assoalho do ventrículo primitivo para cima. Em cima fica um buraco: o <b>forame interventricular</b>.</li>
 <li><b>Parte membranosa</b>: fecha esse buraco, formada pelos <b>coxins endocárdicos</b> e por tecido do trato de saída. É a parte fina e alta do septo, e é onde mais acontece <b>comunicação interventricular (CIV)</b> = buraco que sobrou entre os ventrículos.</li>
</ul>
<h4>Trato de saída: aorta × tronco pulmonar</h4>
<p>Dentro do tronco arterioso e do cone crescem as <b>cristas conotruncais</b>, com grande participação de células da <b>crista neural</b>. Elas se fundem em espiral e formam o <b>septo aorticopulmonar</b>, que separa aorta e tronco pulmonar. Por ser em espiral, os dois vasos saem do coração enrolados um no outro. Falhas aqui geram as cardiopatias do trato de saída que o roteiro cita (só o nome: persistência do tronco arterioso, transposição das grandes artérias, tetralogia de Fallot).</p>
<div class="tw"><table>
 <tr><th>Estrutura embrionária</th><th>Estrutura adulta (tabela da atividade prática)</th></tr>
 <tr><td>Septum primum</td><td>Assoalho (válvula) da fossa oval</td></tr>
 <tr><td>Septum secundum</td><td>Borda da fossa oval (limbo)</td></tr>
 <tr><td>Forame oval</td><td>Fossa oval</td></tr>
 <tr><td>Septo interventricular muscular</td><td>Maior parte do septo interventricular</td></tr>
 <tr><td>Septo interventricular membranoso</td><td>Parte alta e fina do septo, logo abaixo da valva aórtica</td></tr>
 <tr><td>Coxins endocárdicos</td><td>Septo AV, valvas tricúspide e mitral, parte membranosa</td></tr>
 <tr><td>Septo aorticopulmonar</td><td>Parede que separa aorta e tronco pulmonar</td></tr>
</table></div>

<h3>6. Histologia do coração <span class="src">RH</span></h3>
<div class="tw"><table>
 <tr><th>Camada</th><th>Composição</th><th>Detalhe</th></tr>
 <tr><td><b>Endocárdio</b></td><td>Endotélio (pavimentoso simples) + conjuntivo subendotelial + <b>camada subendocárdica</b></td><td>As <b>fibras de Purkinje</b> ficam na camada subendocárdica. É contínuo com o endotélio dos vasos. As valvas são dobras do endocárdio com um miolo de conjuntivo denso, sem vasos.</td></tr>
 <tr><td><b>Miocárdio</b></td><td>Músculo estriado cardíaco</td><td>A camada mais grossa (bem mais no VE)</td></tr>
 <tr><td><b>Epicárdio</b></td><td>Mesotélio + conjuntivo + <b>tecido adiposo</b></td><td>É a lâmina visceral do pericárdio seroso. Ali correm os <b>vasos coronários</b> e os nervos.</td></tr>
</table></div>
<h4>O cardiomiócito</h4>
<ul>
 <li>Estriado, <b>ramificado</b>, com <b>1 ou 2 núcleos centrais</b>, muitas mitocôndrias (trabalha sem parar, depende de oxigênio).</li>
 <li>Ligados uns aos outros pelos <b>discos intercalares</b>.</li>
 <li>Os do átrio guardam grânulos com o <b>peptídeo natriurético atrial</b> (ANP), liberado quando o átrio estica <span class="cg">CG</span>.</li>
 <li>Quase não se divide no adulto: lesão vira cicatriz de conjuntivo <span class="cg">CG</span>.</li>
</ul>
<div class="tw"><table>
 <tr><th>Disco intercalar: componente</th><th>Função</th></tr>
 <tr><td><b>Fáscia de adesão</b> (zônula aderente)</td><td>Ancora os filamentos de actina do sarcômero na membrana: <b>acoplamento mecânico</b> (a força passa de uma célula para a outra)</td></tr>
 <tr><td><b>Desmossomos</b> (mácula aderente)</td><td>Prendem uma célula na outra para não se soltarem com a contração: <b>acoplamento mecânico</b></td></tr>
 <tr><td><b>Junções comunicantes</b> (gap)</td><td>Canais que deixam passar íons de uma célula para a vizinha: <b>acoplamento elétrico</b>. O miocárdio funciona como uma rede só (sincício funcional) e contrai junto.</td></tr>
</table></div>
<div class="tw"><table>
 <tr><th></th><th>Esquelético</th><th>Cardíaco</th></tr>
 <tr><td>Núcleo</td><td>Muitos, <b>periféricos</b></td><td>1–2, <b>centrais</b></td></tr>
 <tr><td>Forma</td><td>Fibra longa, cilíndrica, sem ramos</td><td>Célula curta, <b>ramificada</b></td></tr>
 <tr><td>Junção entre células</td><td>Não tem (cada fibra é independente)</td><td><b>Discos intercalares</b></td></tr>
 <tr><td>Controle</td><td>Voluntário (nervo motor somático)</td><td>Involuntário, <b>automático</b> (nó SA), modulado pelo autônomo</td></tr>
 <tr><td>Regeneração</td><td>Boa (células satélites)</td><td>Praticamente nenhuma</td></tr>
</table></div>
<p><b>Células do sistema de condução</b>: músculo cardíaco modificado. As de <b>Purkinje</b> são <b>maiores e mais claras</b> que os cardiomiócitos comuns (muito glicogênio, poucas miofibrilas, empurradas para a periferia) e ficam na <b>camada subendocárdica</b>. Conduzem rápido, porque têm muitas junções comunicantes. As dos nós são pequenas e com poucas miofibrilas.</p>

<h3>7. Discursivas-modelo (tudo-ou-nada)</h3>
<div class="box fix"><span class="tag">Modelo 1 · "Descreva as camadas do pericárdio e indique onde se acumula um derrame."</span>
<ol>
 <li><b>Pericárdio fibroso</b>: saco externo de conjuntivo denso, fundido ao centro tendíneo do diafragma e à adventícia dos grandes vasos; não distende.</li>
 <li><b>Pericárdio seroso, lâmina parietal</b>: mesotélio que reveste o fibroso por dentro.</li>
 <li><b>Pericárdio seroso, lâmina visceral (epicárdio)</b>: mesotélio aderido à superfície do coração.</li>
 <li><b>Cavidade pericárdica</b>: espaço virtual entre a lâmina parietal e a visceral, com uma película de líquido seroso. O derrame se acumula nela.</li>
</ol></div>
<div class="box fix"><span class="tag">Modelo 2 · "Cite as regiões do tubo cardíaco primitivo e o destino de cada uma."</span>
<ol>
 <li>Tronco arterioso → aorta ascendente e tronco pulmonar.</li>
 <li>Bulbo cardíaco → maior parte do ventrículo direito e vias de saída.</li>
 <li>Ventrículo primitivo → principalmente ventrículo esquerdo.</li>
 <li>Átrio primitivo → partes trabeculadas dos átrios (aurículas).</li>
 <li>Seio venoso → parte lisa dos átrios, sobretudo do direito (e seio coronário).</li>
</ol></div>
<div class="box fix"><span class="tag">Modelo 3 · "Explique a importância dos discos intercalares para a contração cardíaca."</span>
<ol>
 <li><b>Fáscia de adesão</b>: ancora os filamentos de actina na membrana e transmite a força entre células (acoplamento mecânico).</li>
 <li><b>Desmossomos</b>: impedem que as células se separem durante a contração (acoplamento mecânico).</li>
 <li><b>Junções comunicantes</b>: passagem de íons entre células vizinhas → o potencial de ação se espalha de célula em célula (acoplamento elétrico).</li>
 <li><b>Consequência</b>: o miocárdio funciona como sincício funcional e contrai de forma sincronizada.</li>
</ol></div>
<div class="box fix"><span class="tag">Modelo 4 · "Explique o papel dos coxins endocárdicos na septação."</span>
<ol>
 <li>São espessamentos da parede no canal atrioventricular, o "centro de organização" da septação.</li>
 <li>Fundem-se e dividem o canal AV em direito e esquerdo (septo atrioventricular).</li>
 <li>Recebem o septum primum (fecham o forame primum) e completam o septo interatrial.</li>
 <li>Formam a parte membranosa do septo interventricular (fecham o forame interventricular).</li>
 <li>Formam as valvas atrioventriculares (tricúspide e mitral).</li>
</ol></div>

<h3>8. Glossário rápido</h3>
<ul>
 <li><b>Derrame pericárdico</b>: líquido acumulado na cavidade pericárdica.</li>
 <li><b>Tamponamento</b>: o derrame aperta o coração e ele não consegue encher.</li>
 <li><b>CIA / CIV</b>: comunicação interatrial / interventricular = buraco que sobrou no septo.</li>
 <li><b>Disfagia</b>: dificuldade para engolir. <b>Rouquidão</b>: aqui, sinal de nervo laríngeo recorrente.</li>
</ul>

<div class="box clin"><span class="tag">Notas racionais sugeridas (copie só as que você errou no pré-teste)</span>
<ul>
 <li>Ângulo do esterno = T4–T5 = limite superior × inferior. Coração = mediastino MÉDIO.</li>
 <li>Derrame: entre parietal e visceral do pericárdio SEROSO. Visceral = epicárdio.</li>
 <li>Bulbo → VD. Ventrículo primitivo → VE. Átrio primitivo → trabeculado. Seio venoso → liso.</li>
 <li>Campo secundário: acrescenta nas pontas (trato de saída, VD).</li>
 <li>Coxins: septo AV, membranosa do IV, valvas AV. Septo aorticopulmonar: crista neural, espiral.</li>
 <li>Disco intercalar: aderente + desmossomo (mecânico), gap (elétrico).</li>
 <li>Purkinje: grandes, claras, subendocárdicas.</li>
</ul></div>
`};

/* =====================================================================  DIGESTÓRIO */
window.LTXT.dig = {
fonte:'Base: <span class="src">RL</span> roteiro "Histologia da língua, glândulas salivares e organização do tubo digestório", <span class="src">RE</span> roteiro "Histologia do esôfago, transição esôfago–estômago e estômago", <span class="src">RI</span> roteiro "Histologia do intestino delgado e grosso", <span class="src">EM</span> roteiro de embriologia "Desenvolvimento do sistema digestório" e a apostila teórica (cap. 2). Caiu na N2: Q8 (ceco), Q9 (estômago e omentos), Q10 (cólon) e a discursiva Q19 (células parietais e principais). Fígado, vias biliares e pâncreas estão no capítulo 10.',
pre:[
 'Quais são as três camadas da muscular externa do estômago, de dentro para fora?',
 'Qual estrutura da submucosa permite reconhecer o duodeno numa lâmina? E o íleo?',
 'Quais partes do cólon ficam secundariamente retroperitoneais e quais continuam intraperitoneais?'
],
html:`
<h3>1. A planta baixa: as 4 camadas da parede <span class="src">RL</span></h3>
<p>Do esôfago ao reto, a parede tem o mesmo plano básico. Aprenda uma vez e só troque os detalhes de cada órgão.</p>
<pre class="dg">LUZ (por onde passa o alimento)
 │
 ├─ 1. MUCOSA ............ epitélio + lâmina própria + muscular da mucosa
 ├─ 2. SUBMUCOSA ......... conjuntivo, vasos grandes, PLEXO DE MEISSNER (secreção)
 ├─ 3. MUSCULAR EXTERNA .. circular interna │ PLEXO DE AUERBACH │ longitudinal externa (motilidade)
 └─ 4. SEROSA ou ADVENTÍCIA
        serosa = conjuntivo + mesotélio (peritônio visceral) → órgão intraperitoneal
        adventícia = só conjuntivo, gruda no vizinho → esôfago torácico, partes retroperitoneais</pre>
<div class="box trap"><span class="tag">Pegadinhas da parede</span>
<ul>
 <li><b>Meissner</b> fica na <b>submucosa</b> e cuida de <b>secreção</b> e fluxo sanguíneo. <b>Auerbach</b> (mioentérico) fica <b>entre as duas camadas da muscular externa</b> e cuida da <b>motilidade</b>. Truque: <b>A</b>uerbach = <b>A</b>ndar (mover).</li>
 <li>"Muscular da mucosa" (fininha, dentro da mucosa) ≠ "muscular externa" (a grossa). A prova troca uma pela outra.</li>
 <li>Adventícia NÃO tem mesotélio. Serosa tem.</li>
 <li>Doença de Hirschsprung (para entender, não decorar): falta de neurônios dos plexos num trecho do intestino; o trecho não relaxa e o de cima dilata. É um problema da <b>crista neural</b>, que forma os neurônios entéricos.</li>
</ul></div>
<p><b>Peristaltismo</b> empurra o conteúdo para frente; <b>segmentação</b> mistura e aumenta o contato com a mucosa.</p>

<h3>2. Boca: língua e glândulas salivares <span class="src">RL</span></h3>
<p>A língua é músculo <b>estriado esquelético</b> (feixes em várias direções) coberto por epitélio <b>estratificado pavimentoso</b>.</p>
<div class="tw"><table>
 <tr><th>Papila</th><th>Forma</th><th>Botão gustativo?</th></tr>
 <tr><td><b>Filiforme</b></td><td>Cone fino, queratinizada; a mais numerosa</td><td><b>Não</b> (só mecânica)</td></tr>
 <tr><td><b>Fungiforme</b></td><td>Cogumelo</td><td>Sim, em cima</td></tr>
 <tr><td><b>Circunvalada</b></td><td>Grande, atrás, rodeada por um sulco; glândulas serosas de <b>von Ebner</b> lavam o sulco</td><td>Sim, nas paredes laterais</td></tr>
 <tr><td><b>Foliácea</b></td><td>Pregas nas bordas laterais de trás</td><td>Sim</td></tr>
</table></div>
<div class="tw"><table>
 <tr><th>Glândula</th><th>Tipo de secreção</th></tr>
 <tr><td><b>Parótida</b></td><td><b>Serosa pura</b> (pode ter adipócitos no meio)</td></tr>
 <tr><td><b>Submandibular</b></td><td>Mista, <b>mais serosa</b></td></tr>
 <tr><td><b>Sublingual</b></td><td>Mista, <b>mais mucosa</b></td></tr>
</table></div>
<p>Como diferenciar na lâmina: célula <b>serosa</b> = piramidal, núcleo redondo, base roxa (basófila), luz pequena, secreta proteína. Célula <b>mucosa</b> = citoplasma claro "vazio", núcleo achatado no fundo, luz maior, secreta muco. Ductos: intercalar → estriado → excretor.</p>

<h3>3. Esôfago <span class="src">RE</span></h3>
<div class="tw"><table>
 <tr><th>Camada</th><th>No esôfago</th></tr>
 <tr><td>Epitélio</td><td><b>Estratificado pavimentoso NÃO queratinizado</b> (aguenta atrito)</td></tr>
 <tr><td>Muscular da mucosa</td><td>Músculo liso, fica mais grossa embaixo</td></tr>
 <tr><td>Submucosa</td><td><b>Glândulas esofágicas</b> (muco, lubrifica)</td></tr>
 <tr><td>Muscular externa</td><td>Terço <b>superior = esquelético</b>; terço <b>médio = misto</b>; terço <b>inferior = liso</b></td></tr>
 <tr><td>Camada externa</td><td><b>Adventícia</b> quase todo; só o pedacinho <b>abdominal</b> tem <b>serosa</b></td></tr>
</table></div>
<div class="box fix"><span class="tag">Junção esofagogástrica (JEG)</span>
<p>Troca <b>abrupta</b>: estratificado pavimentoso (esôfago) → <b>simples cilíndrico mucossecretor</b> (estômago), e começam as fossetas. Se o ácido sobe sempre (refluxo), o esôfago de baixo pode trocar seu epitélio por um cilíndrico do tipo intestinal: isso é <b>metaplasia</b> (esôfago de Barrett). Metaplasia = um tecido adulto vira outro tecido adulto para se defender.</p></div>

<h3>4. Estômago: anatomia <span class="src">apostila</span></h3>
<p>Fica no quadrante superior esquerdo. Partes: <b>cárdia</b> (entrada) → <b>fundo</b> (cúpula acima da cárdia) → <b>corpo</b> → <b>parte pilórica</b> (antro + canal) → piloro. <b>Curvatura menor</b> para a direita (côncava, curta); <b>curvatura maior</b> para a esquerda (convexa, longa).</p>
<ul>
 <li>Irrigação toda do <b>tronco celíaco</b>: gástricas direita e esquerda na curvatura menor; gastro-omentais direita e esquerda na maior; gástricas curtas no fundo.</li>
 <li>Atrás dele (separado pela <b>bolsa omental</b>): o "leito do estômago" = pâncreas, baço, rim e suprarrenal esquerdos, cólon transverso, diafragma.</li>
</ul>

<h3>5. Estômago: histologia (discursiva Q19 da N2) <span class="src">RE</span></h3>
<pre class="dg">LUZ
 ▲ epitélio simples cilíndrico MUCOSSECRETOR (muco + bicarbonato = barreira). Sem caliciformes!
 │
 ├─ FOSSETA gástrica (o "funil" do epitélio)
 │    └─ COLO da glândula ... células mucosas do colo, células-tronco
 │         └─ meio ......... CÉLULAS PARIETAIS: grandes, rosa forte (eosinófilas), núcleo central
 │              └─ base .... CÉLULAS PRINCIPAIS: base roxa (basófila), ficam no FUNDO da glândula
 │                           + enteroendócrinas espalhadas</pre>
<div class="tw"><table>
 <tr><th>Célula</th><th>Aparência</th><th>Secreta</th><th>Por que tem essa cor</th></tr>
 <tr><td><b>Parietal (oxíntica)</b></td><td>Grande, redonda, <b>eosinofílica</b>, núcleo central</td><td><b>HCl + fator intrínseco</b></td><td>Cheia de <b>mitocôndrias</b> (bomba H⁺/K⁺ gasta ATP)</td></tr>
 <tr><td><b>Principal (zimogênica)</b></td><td><b>Basófila</b> na base, na parte funda da glândula</td><td><b>Pepsinogênio</b> + lipase gástrica</td><td>Cheia de <b>retículo endoplasmático rugoso</b> (fábrica de proteína)</td></tr>
 <tr><td>Mucosa do colo</td><td>Clara, no colo</td><td>Muco</td><td></td></tr>
 <tr><td>Enteroendócrina</td><td>Pequena, na base</td><td>Hormônios (ex.: <b>célula G do antro → gastrina</b>)</td><td></td></tr>
</table></div>
<p><b>Regiões</b>: cárdia e piloro = glândulas <b>mucosas</b> (o piloro tem fossetas fundas); <b>fundo e corpo</b> = glândulas gástricas "de verdade", com parietais e principais.</p>
<p><b>Muscular externa com 3 camadas</b>: <b>oblíqua interna → circular média → longitudinal externa</b>. A camada a mais serve para amassar e misturar (formar o quimo). O resto do tubo só tem 2.</p>
<div class="box fix"><span class="tag">Função do HCl (escreva os 4 pontos)</span>
<ol>
 <li>Deixa o pH em 1–2.</li>
 <li>Converte <b>pepsinogênio (inativo) → pepsina (ativa)</b>; a pepsina ativa mais pepsinogênio (<b>autocatálise</b>).</li>
 <li>É o pH ótimo da pepsina e <b>desnatura</b> as proteínas (abre a proteína para a enzima cortar).</li>
 <li><b>Mata micróbios</b> do alimento.</li>
</ol>
<p>A parietal é estimulada por <b>acetilcolina (vago)</b>, <b>gastrina</b> e <b>histamina</b>. Fator intrínseco: sem ele não se absorve <b>vitamina B12</b> no íleo.</p></div>

<h3>6. Estômago: embriologia (Q9 da N2) <span class="src">EM</span></h3>
<ol>
 <li>4ª semana: uma <b>dilatação fusiforme do intestino ANTERIOR</b>.</li>
 <li>A parede de trás cresce mais rápido → vira a <b>curvatura maior</b>; a da frente → <b>curvatura menor</b>.</li>
 <li><b>Rotação de 90° (horária) no eixo longitudinal</b>: o lado esquerdo vira frente, o direito vira trás. Por isso o <b>vago esquerdo fica anterior</b> e o direito posterior no estômago.</li>
 <li>Rotação no eixo anteroposterior: o piloro sobe para a direita, a cárdia desce para a esquerda.</li>
 <li>Consequência nos "lençóis" (mesentérios): o <b>mesogástrio dorsal</b> é puxado para a esquerda, cresce e vira o <b>omento maior</b> (e ligamentos gastroesplênico e esplenorrenal). O <b>mesogástrio ventral</b> vira o <b>omento menor</b> (e ligamento falciforme). O espaço atrás do estômago é a <b>bolsa omental</b>.</li>
</ol>
<div class="box trap"><span class="tag">Como a Q9 tentou te pegar</span>
<ul>
 <li>"Intestino médio": não, estômago é intestino <b>anterior</b>.</li>
 <li>"Epitélio com características absortivas": não, é <b>mucossecretor</b>. Absortivo é o do delgado.</li>
 <li>"Comunicação direta com o fígado": inventado.</li>
</ul></div>

<h3>7. Intestino delgado <span class="src">RI</span></h3>
<p><b>Anatomia</b>: piloro → <b>duodeno</b> (um "C" em volta da cabeça do pâncreas, 4 partes; na 2ª, descendente, fica a <b>papila maior</b>, onde chegam bile e suco pancreático) → <b>jejuno</b> → <b>íleo</b> → valva ileocecal. Jejuno e íleo ficam presos à parede de trás pelo <b>mesentério</b> (intraperitoneais).</p>
<p>A superfície de absorção é multiplicada 3 vezes: <b>pregas circulares</b> (a parede dobra) → <b>vilosidades</b> (dedos da mucosa) → <b>microvilosidades</b> (borda em escova do enterócito).</p>
<div class="tw"><table>
 <tr><th></th><th>Duodeno</th><th>Jejuno</th><th>Íleo</th><th>Intestino grosso</th></tr>
 <tr><td>Vilosidades</td><td>Largas (folha)</td><td><b>Longas, muitas</b></td><td>Mais curtas</td><td><b>Não tem</b></td></tr>
 <tr><td>Caliciformes</td><td>Poucas</td><td>Médias</td><td>Mais</td><td><b>Muitíssimas</b></td></tr>
 <tr><td>Marca registrada</td><td><b>Glândulas de Brunner na submucosa</b> (muco alcalino)</td><td>Pregas circulares altas, nada de Brunner nem Peyer</td><td><b>Placas de Peyer</b> (linfoide, da lâmina própria até a submucosa)</td><td>Criptas <b>retas, longas, paralelas</b></td></tr>
 <tr><td>Função</td><td>Neutralizar o quimo, digerir</td><td>Absorver nutrientes</td><td>Absorver <b>B12 e sais biliares</b>; defesa</td><td>Absorver água, formar fezes</td></tr>
</table></div>
<div class="tw"><table>
 <tr><th>Célula</th><th>Onde</th><th>Faz</th></tr>
 <tr><td>Enterócito</td><td>Delgado</td><td>Absorve (tem microvilosidades)</td></tr>
 <tr><td>Caliciforme</td><td>Delgado e grosso</td><td>Muco</td></tr>
 <tr><td><b>Paneth</b></td><td><b>Fundo das criptas</b> do delgado</td><td>Defesa antimicrobiana (grânulos vermelhos)</td></tr>
 <tr><td>Enteroendócrina</td><td>Todo o epitélio</td><td>Hormônios (ex.: <b>secretina</b> e <b>CCK</b> no duodeno)</td></tr>
 <tr><td>Célula-tronco</td><td>Criptas</td><td>Renova o epitélio</td></tr>
 <tr><td><b>Célula M</b></td><td>Sobre as placas de Peyer (íleo)</td><td>Pega antígeno da luz e entrega às células de defesa</td></tr>
 <tr><td>Colonócito</td><td>Grosso</td><td>Absorve água e sais</td></tr>
</table></div>
<div class="box clin"><span class="tag">Doenças do roteiro (só o mecanismo)</span>
<p><b>Doença celíaca</b>: o glúten inflama a mucosa do delgado e as <b>vilosidades achatam</b> (atrofia) → menos superfície → má absorção. <b>Crohn</b>: inflamação que pega <b>a parede toda</b> (transmural). <b>Retocolite</b>: inflamação só da <b>mucosa</b> do grosso.</p></div>

<h3>8. Intestino grosso: anatomia (Q8 e Q10 da N2) <span class="src">apostila</span></h3>
<pre class="dg">íleo ──(valva ileocecal)──► CECO (fossa ilíaca D) ── apêndice sai daqui
                              │
                     cólon ASCENDENTE (retroperitoneal secundário)
                              │
                     flexura DIREITA (hepática)
                              │
                     cólon TRANSVERSO (intraperitoneal, com mesocólon)
                              │
                     flexura ESQUERDA (esplênica)
                              │
                     cólon DESCENDENTE (retroperitoneal secundário)
                              │
                     SIGMOIDE (intraperitoneal, com mesocólon) → reto → canal anal</pre>
<ul>
 <li>Reconhece-se o grosso por: <b>tênias</b> (a longitudinal externa juntada em 3 faixas), <b>haustros</b> (as bolsinhas) e <b>apêndices omentais</b> (pinguinhos de gordura).</li>
 <li>As 3 tênias se encontram na <b>base do apêndice</b>: é assim que o cirurgião acha o apêndice.</li>
 <li>Irrigação: <b>AMS</b> até 2/3 do transverso; <b>AMI</b> do último 1/3 do transverso até o reto superior.</li>
</ul>
<div class="box trap"><span class="tag">Retroperitoneal primário × secundário</span>
<p><b>Primário</b>: nasceu atrás do peritônio e nunca teve mesentério (rim, ureter, suprarrenal, aorta). <b>Secundário</b>: nasceu com mesentério, mas o mesentério <b>grudou na parede de trás</b> (duodeno quase todo, pâncreas, cólon ascendente e descendente). Na Q10, a certa era "parte vira secundariamente retroperitoneal e outra parte continua intraperitoneal".</p></div>

<h3>9. Embriologia do tubo inteiro <span class="src">EM</span></h3>
<p>4ª semana: o dobramento do embrião (cabeça-cauda e lados) puxa parte do saco vitelino para dentro e forma o <b>intestino primitivo</b>. <b>Endoderma</b> → epitélio e glândulas. <b>Mesoderma esplâncnico</b> → conjuntivo, músculo liso, serosa.</p>
<div class="tw"><table>
 <tr><th>Segmento</th><th>Artéria</th><th>Dá origem a</th></tr>
 <tr><td><b>Anterior</b></td><td><b>Tronco celíaco</b></td><td>Esôfago, estômago, duodeno até a papila, fígado, vias biliares, pâncreas</td></tr>
 <tr><td><b>Médio</b></td><td><b>Mesentérica superior</b></td><td>Duodeno depois da papila, jejuno, íleo, <b>ceco, apêndice, ascendente, 2/3 do transverso</b></td></tr>
 <tr><td><b>Posterior</b></td><td><b>Mesentérica inferior</b></td><td>1/3 final do transverso, descendente, sigmoide, reto, parte de cima do canal anal</td></tr>
</table></div>
<p><b>Intestino médio, passo a passo</b>:</p>
<ol>
 <li>Cresce muito e forma uma alça em "U" presa à <b>artéria mesentérica superior</b> (o eixo de giro). No topo da alça fica o ducto vitelino.</li>
 <li><b>6ª semana</b>: não cabe no abdome (o fígado é enorme) e entra no cordão umbilical: <b>herniação fisiológica</b>. Lá gira <b>90° anti-horário</b>.</li>
 <li><b>10ª–11ª semana</b>: volta para o abdome e gira mais <b>180°</b>. Total: <b>270° anti-horário</b> em volta da AMS.</li>
 <li>O ceco desce para a fossa ilíaca direita; os mesentérios do ascendente e do descendente grudam na parede de trás.</li>
</ol>
<p><b>Intestino posterior</b>: termina na <b>cloaca</b>, que o <b>septo urorretal</b> divide em <b>seio urogenital</b> (na frente → bexiga, uretra) e <b>canal anorretal</b> (atrás). O canal anal tem origem dupla: parte de cima = <b>endoderma</b>; parte de baixo = <b>ectoderma</b> (proctodeu). A linha pectínea é a fronteira.</p>
<div class="tw"><table>
 <tr><th>Anomalia</th><th>O que falhou</th></tr>
 <tr><td>Atresia esofágica / fístula traqueoesofágica</td><td>Separação traqueia × esôfago (septo traqueoesofágico)</td></tr>
 <tr><td>Atresia duodenal (sinal da "dupla bolha")</td><td>O duodeno fica maciço na 5ª–6ª semana e depois <b>recanaliza</b>; aqui não recanalizou</td></tr>
 <tr><td>Pâncreas anular</td><td>Broto ventral abraçou o duodeno</td></tr>
 <tr><td>Divertículo de Meckel</td><td>Sobra do <b>ducto vitelino</b> na borda do íleo</td></tr>
 <tr><td>Onfalocele</td><td>Alças <b>não voltaram</b> do cordão (ficam cobertas por membrana)</td></tr>
 <tr><td>Má rotação</td><td>Rotação ou fixação do intestino médio incompleta</td></tr>
 <tr><td>Ânus imperfurado</td><td>Divisão da cloaca/região anorretal</td></tr>
</table></div>
<div class="box clin"><span class="tag">Por que o vômito é bilioso (verde) na atresia duodenal?</span><p>Porque o bloqueio fica <b>depois da papila</b>: a bile já entrou no duodeno e volta junto. Bloqueio antes da papila (ex.: piloro) dá vômito sem bile.</p></div>

<h3>10. Modelos de discursiva</h3>
<div class="box fix"><span class="tag">Modelo 1. Diferencie duodeno, íleo e cólon numa lâmina</span>
<ol>
 <li><b>Duodeno</b>: vilosidades largas + <b>glândulas de Brunner na submucosa</b> (secretam muco alcalino que protege do quimo ácido).</li>
 <li><b>Íleo</b>: vilosidades mais curtas, mais caliciformes + <b>placas de Peyer</b> (tecido linfoide da lâmina própria à submucosa, com células M).</li>
 <li><b>Cólon</b>: <b>sem vilosidades</b>, criptas <b>retas e longas</b> cheias de <b>caliciformes</b>; muscular longitudinal em <b>tênias</b>.</li>
</ol></div>
<div class="box fix"><span class="tag">Modelo 2. Explique a rotação do intestino médio e uma consequência</span>
<ol>
 <li>A alça do intestino médio gira em torno da <b>artéria mesentérica superior</b>.</li>
 <li>6ª semana: <b>herniação fisiológica</b> no cordão umbilical, gira <b>90° anti-horário</b>.</li>
 <li>10ª semana: volta ao abdome e gira mais <b>180°</b> (total <b>270°</b>).</li>
 <li>O ceco desce para a fossa ilíaca direita; ascendente e descendente fixam-se à parede posterior (<b>retroperitoneais secundários</b>).</li>
 <li>Consequência de falha: <b>onfalocele</b> (não voltou) ou <b>má rotação</b> (pode torcer o intestino em volta da AMS).</li>
</ol></div>
<div class="box fix"><span class="tag">Modelo 3. Esôfago: camadas e muscular externa</span>
<p>Mucosa com <b>epitélio estratificado pavimentoso não queratinizado</b>, lâmina própria e muscular da mucosa; submucosa com <b>glândulas esofágicas</b> mucosas; muscular externa <b>esquelética no terço superior, mista no médio, lisa no inferior</b>; <b>adventícia</b>, exceto a porção abdominal, que tem <b>serosa</b>.</p></div>

<h3>11. Glossário rápido</h3>
<ul>
 <li><b>Quimo</b>: o alimento já misturado com o suco do estômago, ácido.</li>
 <li><b>Lesão vegetante</b>: massa que cresce para dentro da luz.</li>
 <li><b>Metaplasia</b>: um tipo de epitélio adulto substituído por outro.</li>
 <li><b>Intraperitoneal</b>: pendurado por um mesentério, envolvido por peritônio. <b>Retroperitoneal</b>: atrás do peritônio, colado na parede.</li>
</ul>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Meissner = submucosa = secreção. Auerbach = entre as musculares = movimento.</li>
 <li>Esôfago: esquelético → misto → liso; adventícia (serosa só no abdome).</li>
 <li>Parietal: rosa, mitocôndria, HCl + fator intrínseco. Principal: roxa, RER, pepsinogênio, no fundo da glândula.</li>
 <li>Estômago: 3 camadas musculares (oblíqua, circular, longitudinal). Epitélio mucossecretor sem caliciformes.</li>
 <li>Mesogástrio dorsal → omento maior. Ventral → omento menor.</li>
 <li>Brunner = duodeno (submucosa). Peyer = íleo. Sem vilosidade = grosso.</li>
 <li>Ascendente e descendente = retro secundários; transverso e sigmoide = intra.</li>
 <li>Médio: 270° anti-horário em volta da AMS; hérnia na 6ª, volta na 10ª.</li>
</ul></div>
`};

/* =====================================================================  FÍGADO E PÂNCREAS */
window.LTXT.fig = {
fonte:'Base: <span class="src">RE</span> roteiro "Histologia do esôfago, JEG e estômago + Anatomia clínica do fígado e vias biliares", <span class="src">EM</span> roteiro de embriologia do sistema digestório e a apostila (cap. 2.3 e 2.4). Caiu na N2: Q2 (trígono de Calot), Q4 (cabeça do pâncreas e colédoco), Q11 (embriologia do fígado) e a discursiva Q18 (pâncreas exócrino, bicarbonato, secretina).',
pre:[
 'Quais três estruturas delimitam o trígono hepatocístico (de Calot), e o que passa dentro dele?',
 'O parênquima do fígado vem de qual folheto e de qual segmento do intestino primitivo? E o conjuntivo?',
 'Que célula do pâncreas faz o bicarbonato, e qual hormônio a estimula?'
],
html:`
<h3>1. Fígado: onde fica e com quem encosta <span class="src">RE</span></h3>
<p>Ocupa o <b>hipocôndrio direito e o epigástrio</b> (chega um pouco ao hipocôndrio esquerdo), logo <b>abaixo do diafragma</b>, protegido pelas costelas de baixo.</p>
<ul>
 <li><b>Face diafragmática</b> (de cima): diafragma.</li>
 <li><b>Face visceral</b> (de baixo): estômago, duodeno, rim e suprarrenal direitos, flexura direita do cólon, vesícula biliar, veia cava inferior.</li>
 <li>Lobos anatômicos: <b>direito, esquerdo, quadrado e caudado</b>. Funcionalmente, 8 <b>segmentos de Couinaud</b>, cada um com seu ramo próprio de veia porta, artéria e ducto: dá para tirar um segmento só (mesma lógica dos segmentos do rim na Q3).</li>
</ul>

<h3>2. O que entra e o que sai <span class="src">RE</span></h3>
<p>Na <b>porta do fígado</b> (porta hepatis, na face visceral) passam: <b>veia porta</b>, <b>artéria hepática própria</b>, <b>ductos hepáticos</b>, linfáticos e nervos. Elas correm juntas no <b>ligamento hepatoduodenal</b> (borda livre do omento menor):</p>
<pre class="dg">        (frente)
  colédoco          artéria hepática própria
  à DIREITA         à ESQUERDA
            veia porta
            ATRÁS (posterior)</pre>
<div class="box fix"><span class="tag">Dupla irrigação e drenagem (cai em V/F)</span>
<ul>
 <li><b>Veia porta</b>: ~75% do sangue, vindo do intestino, baço e pâncreas (rico em nutrientes, pobre em O₂).</li>
 <li><b>Artéria hepática própria</b>: ~25%, sangue arterial oxigenado (vem do tronco celíaco → hepática comum).</li>
 <li>Saída: sinusoides → <b>veia central</b> → <b>veias hepáticas</b> → <b>veia cava inferior</b>.</li>
 <li>Pegadinha: veia <b>porta</b> LEVA sangue AO fígado; veias <b>hepáticas</b> TIRAM sangue do fígado.</li>
</ul></div>

<h3>3. Vias biliares e o trígono de Calot (Q2 da N2) <span class="src">RE</span></h3>
<pre class="dg">ducto hepático D ─┐
                  ├─► ducto HEPÁTICO COMUM ─┐
ducto hepático E ─┘                         ├─► ducto COLÉDOCO ─► atrás do duodeno ─► cabeça do pâncreas
VESÍCULA ─(colo)─► ducto CÍSTICO ───────────┘                       │
                                                                     ▼
                                     + ducto pancreático principal = AMPOLA hepatopancreática
                                     ─► PAPILA DUODENAL MAIOR (2ª parte do duodeno), esfíncter de Oddi</pre>
<ul>
 <li><b>Vesícula biliar</b>: fica numa fossa da face visceral; tem <b>fundo, corpo e colo</b>; o colo continua com o ducto cístico. Armazena e <b>concentra</b> a bile.</li>
 <li><b>Trígono hepatocístico (Calot)</b> = <b>ducto cístico + ducto hepático comum + face inferior do fígado</b>. Dentro dele: a <b>artéria cística</b> (geralmente ramo da hepática direita). O cirurgião precisa achá-la para não cortar a coisa errada.</li>
</ul>
<div class="box clin"><span class="tag">Cálculo e obstrução (só o raciocínio)</span>
<p>Pedra que sai da vesícula pode entalar no <b>colédoco</b> → bile não desce → <b>icterícia</b> (pele amarela), <b>colúria</b> (urina escura, porque a bilirrubina sai pelo rim) e <b>acolia</b> (fezes claras, porque falta o pigmento da bile). Se a pedra entala perto da <b>ampola</b>, onde colédoco e ducto pancreático se juntam, pode inflamar o pâncreas (pancreatite biliar).</p></div>

<h3>4. Fígado: histologia <span class="src">apostila</span></h3>
<pre class="dg">         espaço porta (vértice)
        [veia porta + artéria + ducto biliar]  ← "tríade"
              ╲         ╱
   ────────────  LÓBULO  ────────────   hexágono
              ╱  cordões de hepatócitos  ╲
             ╱   entre eles: SINUSOIDES   ╲
                     ●  veia CENTRAL (no meio)

 SANGUE: periferia (espaço porta) ──► centro (veia central)
 BILE:   centro (canalículos)     ──► periferia (ducto do espaço porta)   ← sentido CONTRÁRIO</pre>
<ul>
 <li>Cápsula: <b>de Glisson</b>.</li>
 <li>Sinusoides: endotélio <b>descontínuo</b>; dentro deles, <b>células de Kupffer</b> (macrófagos).</li>
 <li><b>Espaço de Disse</b>: entre o endotélio e o hepatócito; ali ficam as <b>células estreladas (de Ito)</b>, que guardam <b>vitamina A</b> e, na lesão crônica, fazem colágeno (fibrose/cirrose).</li>
 <li>Ducto biliar do espaço porta: epitélio <b>cúbico simples</b>.</li>
 <li><b>Ácino</b>: zona 1 (perto do espaço porta) = mais oxigênio; zona 3 (perto da veia central) = menos oxigênio, sofre primeiro.</li>
 <li>Vesícula: epitélio <b>simples cilíndrico absortivo</b> (tira água para concentrar a bile); <b>sem muscular da mucosa e sem submucosa</b>.</li>
</ul>

<h3>5. Fígado: embriologia (Q11 da N2) <span class="src">EM</span></h3>
<ol>
 <li>4ª semana: o <b>endoderma</b> da parte final do <b>intestino ANTERIOR</b> forma o <b>divertículo hepático</b>.</li>
 <li>Ele cresce para dentro do <b>septo transverso</b>, uma massa de <b>mesoderma</b> entre o coração e o saco vitelino.</li>
 <li>As células endodérmicas formam <b>cordões</b> → <b>hepatócitos</b> e epitélio dos ductos biliares intra-hepáticos.</li>
 <li>O <b>mesênquima do septo transverso</b> → cápsula, <b>tecido conjuntivo</b>, células de defesa e do sangue; e manda sinais que fazem o fígado se diferenciar.</li>
 <li><b>Sinusoides</b> vêm das <b>veias vitelinas e umbilicais</b> que atravessam a região (mesoderma, não endoderma).</li>
 <li>A parte de baixo do divertículo (pars cystica) → <b>vesícula e ducto cístico</b>.</li>
 <li>O fígado fetal <b>faz sangue</b> (hematopoese), principal órgão disso no 2º trimestre. O septo transverso ainda forma o <b>tendão central do diafragma</b>.</li>
</ol>
<div class="box trap"><span class="tag">Erros plantados na Q11</span>
<ul>
 <li>"Intestino médio": falso, é <b>anterior</b>.</li>
 <li>"Sinusoides vêm dos cordões endodérmicos / revestidos por hepatócitos": falso, são vasos, revestidos por <b>endotélio</b> (mesoderma).</li>
 <li>"Cordões delimitam espaços conjuntivos": falso, delimitam <b>sinusoides</b>.</li>
</ul></div>

<h3>6. Pâncreas: anatomia (Q4 da N2) <span class="src">apostila</span></h3>
<p><b>Retroperitoneal secundário</b>, atravessado na altura de L1–L2.</p>
<div class="tw"><table>
 <tr><th>Parte</th><th>Onde e com quem</th></tr>
 <tr><td><b>Cabeça</b></td><td>Dentro do "C" do duodeno; o <b>colédoco passa atrás dela/por dentro dela</b>. Dela sai o <b>processo uncinado</b>, que passa atrás dos vasos mesentéricos superiores.</td></tr>
 <tr><td><b>Colo</b></td><td>Na frente do encontro das veias mesentérica superior + esplênica, que forma a <b>veia porta</b>.</td></tr>
 <tr><td><b>Corpo</b></td><td>Cruza a aorta e a coluna, atrás do estômago (leito do estômago).</td></tr>
 <tr><td><b>Cauda</b></td><td>Chega ao <b>hilo do baço</b>, dentro do ligamento esplenorrenal.</td></tr>
</table></div>
<p>Artéria esplênica corre na margem de cima. Ducto pancreático <b>principal</b> → ampola → papila maior. Ducto <b>acessório</b> → papila menor.</p>
<div class="box clin"><span class="tag">Por que tumor da CABEÇA dá icterícia</span><p>Porque a cabeça abraça o colédoco: apertou a cabeça, apertou o colédoco. Tumor de corpo ou cauda fica longe da via biliar.</p></div>

<h3>7. Pâncreas: embriologia <span class="src">EM</span></h3>
<ul>
 <li>Dois brotos do <b>endoderma do duodeno</b> (intestino anterior): <b>dorsal</b> (no mesentério dorsal) e <b>ventral</b> (junto do ducto biliar).</li>
 <li>Quando o duodeno gira, o broto <b>ventral vai para trás</b> e <b>funde</b> com o dorsal.</li>
 <li><b>Ventral</b> → parte de baixo da cabeça + <b>processo uncinado</b>. <b>Dorsal</b> → o resto (cabeça de cima, corpo, cauda).</li>
 <li>Ducto principal = ducto ventral + parte final do dorsal.</li>
 <li>Falhas: <b>pâncreas anular</b> (anel em volta do duodeno, pode obstruir); <b>pâncreas divisum</b> (ductos não se juntam).</li>
</ul>

<h3>8. Pâncreas: histologia e função (discursiva Q18 da N2) <span class="src">apostila</span></h3>
<div class="tw"><table>
 <tr><th>Parte</th><th>Célula</th><th>Faz</th><th>Estímulo</th></tr>
 <tr><td rowspan="2"><b>Exócrino</b> (glândula acinosa serosa, ~98%)</td><td><b>Acinosa</b>: piramidal, base <b>basófila</b> (RER), ápice com <b>grânulos de zimogênio</b></td><td><b>Enzimas</b>, quase todas inativas: tripsinogênio, quimotripsinogênio, amilase, lipase</td><td><b>CCK</b> (célula I do duodeno, por gordura e aminoácido); também contrai a vesícula</td></tr>
 <tr><td><b>Centroacinosa</b> (dentro do ácino, início do ducto) e células dos <b>ductos intercalares</b></td><td><b>Líquido rico em bicarbonato</b></td><td><b>SECRETINA</b> (célula S do duodeno, quando chega ácido)</td></tr>
 <tr><td><b>Endócrino</b> (ilhotas de Langerhans, claras, espalhadas)</td><td>α, β, δ, PP</td><td>Glucagon, insulina, somatostatina, polipeptídeo pancreático</td><td>Glicose e outros</td></tr>
</table></div>
<div class="box fix"><span class="tag">Função do bicarbonato (4 pontos)</span>
<ol>
 <li><b>Neutraliza o quimo ácido</b> que chega do estômago.</li>
 <li>Leva o pH do duodeno para perto do neutro, que é o <b>pH em que as enzimas pancreáticas funcionam</b>.</li>
 <li><b>Protege a mucosa</b> do duodeno do ácido (junto com o muco das glândulas de Brunner).</li>
 <li>Hormônio: <b>secretina</b>.</li>
</ol>
<p>Pegadinha: insulina, glucagon e somatostatina são do pâncreas <b>endócrino</b>; não respondem "qual hormônio estimula o bicarbonato".</p></div>
<div class="box clin"><span class="tag">Insuficiência pancreática exócrina</span><p>Faltam enzimas (sobretudo lipase) → a gordura não é digerida e sai nas fezes: <b>esteatorreia</b> (fezes volumosas, gordurosas, que boiam).</p></div>

<h3>9. Modelos de discursiva</h3>
<div class="box fix"><span class="tag">Modelo 1. Trajeto da bile da célula ao duodeno</span>
<p>Hepatócito → <b>canalículo biliar</b> → ductos do espaço porta → <b>ductos hepáticos direito e esquerdo</b> → <b>ducto hepático comum</b> → (+ <b>ducto cístico</b>, que liga a vesícula) → <b>colédoco</b> → passa atrás do duodeno e pela <b>cabeça do pâncreas</b> → junta-se ao ducto pancreático na <b>ampola hepatopancreática</b> → <b>papila duodenal maior</b>, na <b>2ª porção do duodeno</b>, controlada pelo <b>esfíncter de Oddi</b>.</p></div>
<div class="box fix"><span class="tag">Modelo 2. Origem embrionária do fígado</span>
<p>Divertículo hepático do <b>endoderma do intestino anterior</b> (4ª semana) cresce no <b>septo transverso</b>. Endoderma → <b>hepatócitos e epitélio biliar</b>. Mesênquima do septo transverso → <b>cápsula, conjuntivo, hematopoese</b>. Veias vitelinas/umbilicais → <b>sinusoides</b>. Pars cystica → <b>vesícula e ducto cístico</b>.</p></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Calot: cístico + hepático comum + fígado; dentro, artéria cística.</li>
 <li>Ligamento hepatoduodenal: colédoco D, artéria E, porta atrás.</li>
 <li>Porta leva AO fígado; hepáticas tiram para a cava.</li>
 <li>Sangue vai para o centro do lóbulo; bile vai para a periferia.</li>
 <li>Ito = vitamina A e fibrose. Kupffer = macrófago no sinusoide.</li>
 <li>Fígado: endoderma do ANTERIOR + septo transverso (mesoderma).</li>
 <li>Cabeça do pâncreas abraça o colédoco → icterícia.</li>
 <li>Acinosa → enzimas (CCK). Centroacinosa → bicarbonato (secretina).</li>
</ul></div>
`};

/* =====================================================================  FISIOLOGIA CV */
window.LTXT.fisiocv = {
fonte:'Base: <b>Guyton &amp; Hall, Tratado de Fisiologia Médica, 14ª ed.</b> (bibliografia complementar do plano de ensino; caps. 9 a 11: músculo cardíaco, excitação rítmica e ECG; cap. 18: controle nervoso da circulação e barorreflexo) + as questões 1, 6 e 7 e a discursiva 13 da N1. Não houve roteiro de aula deste tema na pasta, e o PDF "Introdução ao sistema cardiovascular" passa de 10 MB, o limite que consigo baixar do Drive; o capítulo segue o que a N1 cobrou.',
pre:[
 'Por que um coração retirado do corpo continua batendo por um tempo?',
 'No ECG, o que significa a onda P antes de cada QRS? E o intervalo PR?',
 'No exercício, o que acontece com a PA sistólica e com a diastólica, e por quê?'
],
html:`
<h3>1. Por que o coração bate sozinho: automatismo (N1 Q1) <span class="cg">CG</span></h3>
<p>Algumas células do coração não precisam de ordem do cérebro: elas <b>disparam sozinhas</b>, de forma ritmada. Isso é <b>automatismo</b>. O nervo só <b>acelera ou freia</b> esse ritmo; não o cria. Por isso um coração transplantado (sem nervos) bate, e um coração pode continuar batendo por um tempo depois da morte encefálica ou fora do corpo, enquanto houver oxigênio.</p>
<p>Quem manda é o <b>nó sinoatrial (SA)</b>, na parede do átrio direito, perto da entrada da veia cava superior: é a célula que dispara mais rápido (60–100/min), então impõe o ritmo a todas as outras ("marca-passo").</p>
<pre class="dg">POTENCIAL DA CÉLULA MARCA-PASSO (nó SA)

 mV
  0 │        ╱╲          ╱╲
    │       ╱  ╲        ╱  ╲
-40 │------╱----╲------╱----╲---- limiar
    │    ╱       ╲   ╱       ╲
-60 │__╱          ╲_╱         ╲_
      fase 4      0   3
  fase 4: sobe DEVAGAR sozinha (corrente "funny" If de Na⁺ + Ca²⁺ tipo T)  ← o segredo do automatismo
  fase 0: entra Ca²⁺ (canal tipo L) → dispara (subida lenta, não é Na⁺!)
  fase 3: sai K⁺ → volta para baixo, e recomeça</pre>
<div class="box trap"><span class="tag">Pegadinhas</span>
<ul>
 <li>Na célula <b>marca-passo</b>, a subida (fase 0) é por <b>Ca²⁺</b>. No <b>miócito contrátil</b> (músculo do ventrículo), a subida é por <b>Na⁺</b> rápido.</li>
 <li>O <b>platô</b> (fase 2, o "patamar" que segura o potencial lá em cima) é do miócito contrátil, por entrada de Ca²⁺. Ele torna o potencial longo e impede o coração de fazer contração sustentada (tetania): o coração precisa relaxar para encher.</li>
 <li>"O coração depende do sistema nervoso para gerar os batimentos": FALSO. Depende para <b>ajustar</b> a frequência.</li>
</ul></div>

<h3>2. O caminho do impulso</h3>
<pre class="dg">nó SINOATRIAL (marca-passo, 60–100/min)
   │  espalha pelos átrios → átrios contraem
   ▼
nó ATRIOVENTRICULAR (AV) ← ATRASO de ~0,1 s (dá tempo dos átrios esvaziarem nos ventrículos)
   │  único caminho elétrico entre átrio e ventrículo (o resto é esqueleto fibroso, isolante)
   ▼
feixe de HIS → ramos direito e esquerdo (no septo)
   ▼
fibras de PURKINJE (as mais rápidas) → ventrículos contraem de baixo para cima (ápice → base)</pre>
<p>Se o nó SA falha, o próximo assume, mais devagar: nó AV ~40–60/min; Purkinje ~20–40/min.</p>

<h3>3. O ECG (N1 Q7) <span class="cg">CG</span></h3>
<p>O ECG registra, na pele, a soma da atividade elétrica do coração. Cada pedaço do traçado é um evento.</p>
<div class="tw"><table>
 <tr><th>Trecho</th><th>O que é</th><th>Normal</th></tr>
 <tr><td><b>Onda P</b></td><td><b>Despolarização dos átrios</b></td><td>Uma antes de cada QRS = ritmo vindo do nó SA ("ritmo sinusal")</td></tr>
 <tr><td><b>Intervalo PR</b></td><td>Do início da P ao início do QRS: tempo do impulso dos átrios até os ventrículos, <b>sobretudo o atraso no nó AV</b></td><td>0,12–0,20 s</td></tr>
 <tr><td><b>Complexo QRS</b></td><td><b>Despolarização dos ventrículos</b> (a repolarização dos átrios fica escondida aqui)</td><td>&lt; 0,12 s (estreito)</td></tr>
 <tr><td><b>Segmento ST</b></td><td>Ventrículos todos despolarizados (platô)</td><td>Na linha de base</td></tr>
 <tr><td><b>Onda T</b></td><td><b>Repolarização dos ventrículos</b></td><td></td></tr>
 <tr><td>Intervalo QT</td><td>Toda a sístole elétrica do ventrículo</td><td>Varia com a FC</td></tr>
</table></div>
<div class="box trap"><span class="tag">Como a Q7 pega</span>
<ul>
 <li>"Onda P = despolarização ventricular" ou "T = despolarização": falso. P = átrio; QRS = ventrículo despolariza; T = ventrículo repolariza.</li>
 <li>"PR longo = ventrículo lento": não, PR longo = <b>atraso maior na condução átrio → ventrículo (nó AV)</b>.</li>
 <li>"A onda da repolarização atrial aparece separada": não aparece, fica dentro do QRS.</li>
 <li>ECG mostra atividade <b>elétrica</b>, não força de contração.</li>
</ul></div>

<h3>4. Freio e acelerador: sistema nervoso autônomo (N1 Q6) <span class="cg">CG</span></h3>
<div class="tw"><table>
 <tr><th></th><th>Simpático (acelerador)</th><th>Parassimpático (freio)</th></tr>
 <tr><td>Nervo / transmissor</td><td>Nervos cardíacos simpáticos → <b>noradrenalina</b> (+ adrenalina da suprarrenal)</td><td><b>Vago</b> → <b>acetilcolina</b></td></tr>
 <tr><td>Receptor</td><td><b>β1</b></td><td><b>Muscarínico M2</b></td></tr>
 <tr><td>Onde age</td><td>Nós SA e AV <b>e todo o músculo ventricular</b></td><td>Sobretudo <b>nós SA e AV</b> (e átrios); pouco no ventrículo</td></tr>
 <tr><td>Frequência (cronotropismo)</td><td>↑</td><td>↓</td></tr>
 <tr><td>Força (inotropismo)</td><td>↑</td><td>quase nada no ventrículo</td></tr>
 <tr><td>Condução no nó AV (dromotropismo)</td><td>↑ (PR encurta)</td><td>↓ (PR alonga)</td></tr>
 <tr><td>Vasos</td><td>Contrai arteríolas (α1) → ↑ resistência → ↑ PA</td><td>Quase não inerva vasos</td></tr>
</table></div>
<p>Em repouso <b>predomina o vago</b>: o nó SA sozinho daria ~100/min, mas o freio vagal deixa em ~70. Por isso atleta tem FC de repouso baixa (mais tônus vagal).</p>
<div class="box clin"><span class="tag">Cafeína + álcool (contexto da Q6, sem farmacologia)</span><p><b>Cafeína</b>: estimulante, aumenta a ação simpática → FC e PA sobem, palpitação. <b>Álcool</b>: dilata vasos (pele vermelha, PA pode cair) e mexe na condução e no ritmo do coração. Juntos: o coração acelera e pode ficar irregular. A prova só quer: "cafeína = simpático ↑ FC e PA; álcool = altera condução/ritmo e dilata vasos".</p></div>

<h3>5. Pressão arterial em 3 fórmulas</h3>
<pre class="dg">PA  = DC × RVP          (débito cardíaco × resistência das arteríolas)
DC  = FC × VS           (frequência × volume que sai a cada batimento)
VS  depende de: pré-carga (quanto encheu → Frank-Starling), contratilidade, pós-carga

PA média ≈ PAD + (PAS − PAD)/3</pre>
<ul>
 <li><b>Frank-Starling</b>: quanto mais o ventrículo enche (estica), mais forte ele contrai. O coração bombeia o que recebe.</li>
 <li><b>PAS (sistólica, a "de cima")</b> depende mais do <b>volume ejetado</b> e da rigidez da aorta.</li>
 <li><b>PAD (diastólica, a "de baixo")</b> depende mais da <b>resistência das arteríolas</b>.</li>
 <li><b>Barorreflexo</b> (controle rápido, segundos): sensores no <b>seio carotídeo</b> (via <b>IX</b>) e no <b>arco da aorta</b> (via <b>X</b>) → tronco encefálico. PA subiu → mais vago, menos simpático → FC e resistência caem. PA caiu (ex.: levantar rápido) → o contrário.</li>
 <li>Controle lento (horas/dias): rim, renina-angiotensina-aldosterona, ADH (capítulo do urinário e AES P06).</li>
</ul>

<h3>6. Exercício e o teste de caminhada de 6 min (discursiva 13 da N1) <span class="cg">CG</span></h3>
<ol>
 <li><b>No começo</b>: o vago "solta o freio" (retirada vagal) → a FC sobe rápido.</li>
 <li><b>Continuando</b>: o <b>simpático</b> aumenta → FC e contratilidade sobem mais → <b>DC sobe</b> (até 4–5×).</li>
 <li>No músculo que trabalha, os vasos <b>dilatam</b> (metabólitos locais: CO₂, H⁺, K⁺, adenosina, falta de O₂) → a <b>resistência total cai</b>; nas vísceras e na pele parada, o simpático contrai.</li>
 <li>Resultado: <b>PAS sobe</b> (mais volume ejetado) e <b>PAD fica igual ou cai um pouco</b> (resistência total menor).</li>
 <li><b>Recuperação</b>: o vago volta (reativação vagal) → a FC cai rápido no 1º minuto. Recuperação rápida = bom condicionamento.</li>
</ol>
<div class="box fix"><span class="tag">Esqueleto de resposta (o colega tirou 1,0 com isso)</span>
<p>FC subiu por <b>retirada do parassimpático + ativação simpática (β1, noradrenalina)</b>, aumentando o <b>débito cardíaco</b>. PAS subiu pelo maior <b>volume sistólico/DC</b>. PAD estável porque a <b>vasodilatação no músculo ativo</b> reduziu a resistência periférica, compensando a vasoconstrição em outros leitos. Na recuperação, a FC volta por <b>reativação vagal</b>. Sempre cite: <b>nervo/transmissor/receptor + qual variável (FC, VS, DC, RVP) + resultado na PA</b>.</p></div>

<h3>7. Ciclo cardíaco em uma linha</h3>
<p>Sístole = ventrículo contrai: fecham as AV (<b>1ª bulha, "tum"</b>), abre aórtica/pulmonar, sangue sai. Diástole = relaxa: fecham aórtica/pulmonar (<b>2ª bulha, "tá"</b>), abrem as AV, ventrículo enche (o átrio contrai só no final, completando ~20–30%).</p>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Automatismo = fase 4 que sobe sozinha (If). Nervo só ajusta.</li>
 <li>SA → átrios → AV (atraso) → His → ramos → Purkinje.</li>
 <li>P = átrio despolariza; PR = atraso AV; QRS = ventrículo despolariza; T = ventrículo repolariza.</li>
 <li>Simpático: noradrenalina, β1, ↑ FC, força e condução. Vago: ACh, M2, ↓ FC e condução AV.</li>
 <li>PA = DC × RVP; DC = FC × VS.</li>
 <li>Exercício: PAS ↑, PAD = ou ↓ (vasodilatação muscular).</li>
 <li>Barorreceptor: seio carotídeo (IX), arco aórtico (X).</li>
</ul></div>
`};

/* =====================================================================  CABEÇA E PESCOÇO */
window.LTXT.cp = {
fonte:'Base: apostila do Prof. Adriano, cap. 1 ("Cabeça e pescoço: nervos da faringe, do palato e da língua"), <b>Moore, Anatomia Orientada para a Clínica, 9ª ed.</b> (bibliografia básica do plano de ensino; cap. de pescoço e nervos cranianos) para os ramos laríngeos e o forame jugular, <b>Moore, Embriologia Clínica</b> (aparelho faríngeo) para os arcos, a Q1 da N2 e as questões do banco sobre tireoidectomia.',
pre:[
 'Lesão do vago esquerdo: para que lado a úvula desvia? E na lesão do hipoglosso esquerdo, para que lado a língua desvia?',
 'No reflexo do vômito, qual nervo leva a informação (aferente) e qual faz o movimento (eferente)?',
 'Qual é o único músculo do palato mole que NÃO é inervado pelo vago?'
],
html:`
<h3>1. Os três vizinhos: IX, X e XII</h3>
<p>Glossofaríngeo (IX), vago (X) e hipoglosso (XII) descem lado a lado no <b>espaço parafaríngeo</b>, junto à <b>bainha carótica</b>. IX, X e XI saem do crânio pelo <b>forame jugular</b>; o XII sai pelo <b>canal do hipoglosso</b>. Por isso cirurgias de carótida, tumores da base do crânio e cirurgias da faringe lesam vários deles juntos.</p>
<div class="tw"><table>
 <tr><th>Nervo</th><th>Motor</th><th>Sensitivo</th><th>Outros</th></tr>
 <tr><td><b>IX glossofaríngeo</b></td><td>Só o <b>estilofaríngeo</b></td><td>Sensibilidade da <b>orofaringe</b>; sensibilidade geral e <b>gustação do 1/3 posterior da língua</b>; <b>seio e corpo carotídeos</b> (pressão e O₂)</td><td>Parassimpático para a <b>parótida</b>. <b>Aferente</b> do reflexo do vômito</td></tr>
 <tr><td><b>X vago</b></td><td><b>Músculos do palato mole</b> (exceto tensor), <b>constritores da faringe</b>, <b>laringe</b> (via laríngeos)</td><td>Laringe, parte da faringe, vísceras do tórax e abdome; arco da aorta</td><td>Parassimpático para coração, pulmões, tubo digestório até o colo transverso. <b>Eferente</b> do reflexo do vômito</td></tr>
 <tr><td><b>XII hipoglosso</b></td><td><b>Todos os músculos da língua</b>, intrínsecos e extrínsecos, <b>exceto o palatoglosso</b> (vago)</td><td>Nenhum</td><td></td></tr>
</table></div>

<h3>2. A regra dos desvios (caiu na N2 Q1)</h3>
<pre class="dg">VAGO lesado (ex.: esquerdo)              HIPOGLOSSO lesado (ex.: esquerdo)
 paciente diz "Ááá"                        paciente põe a língua para fora
 lado E do palato NÃO sobe                 genioglosso E não empurra
 lado D, sadio, puxa a úvula               genioglosso D, sadio, empurra a língua
 → ÚVULA vai para a DIREITA (SADIO)        → LÍNGUA vai para a ESQUERDA (LESADO)

 Úvula: foge da lesão.  Língua: aponta para a lesão.</pre>
<p>Por que a língua vai para o lado lesado? Cada <b>genioglosso</b> puxa a língua para a frente <b>e para o lado oposto</b>. Se só o direito funciona, ele empurra a ponta para a esquerda. Lesão do hipoglosso tipo neurônio motor inferior também dá <b>atrofia e fasciculações</b> (tremidinhas) daquele lado da língua.</p>
<div class="box trap"><span class="tag">Distratores da Q1 da N2</span>
<ul>
 <li>"Hipoglosso" desviando a úvula: o XII não toca no palato.</li>
 <li>"Glossofaríngeo" desviando a úvula: o IX é sensitivo da faringe; motor só do estilofaríngeo.</li>
 <li>Lado trocado: sempre faça o desenho acima antes de marcar.</li>
</ul></div>

<h3>3. Palato mole</h3>
<p>Prega muscular que <b>sobe e fecha a nasofaringe</b> quando você engole. Músculos: levantador do véu palatino, palatoglosso, palatofaríngeo, músculo da úvula → todos pelo <b>vago (plexo faríngeo)</b>. A exceção: <b>tensor do véu palatino → nervo mandibular (V3)</b>.</p>
<p>Se o palato não fecha: líquido sobe para o nariz (<b>regurgitação nasal</b>) e a voz fica fanhosa. Se os constritores falham: <b>disfagia</b> (dificuldade para engolir).</p>

<h3>4. Laringe: os ramos do vago <span class="cg">CG</span></h3>
<div class="tw"><table>
 <tr><th>Ramo</th><th>Trajeto</th><th>Faz</th><th>Lesão</th></tr>
 <tr><td><b>Laríngeo superior, ramo externo</b></td><td>Junto da <b>artéria tireóidea superior</b></td><td>Motor do <b>cricotireóideo</b> (estica a prega vocal)</td><td>Perde os <b>agudos</b>, voz cansa; pregas se movem</td></tr>
 <tr><td><b>Laríngeo superior, ramo interno</b></td><td>Fura a membrana tireo-hióidea</td><td>Sensibilidade da laringe <b>acima das pregas</b></td><td>Engasga sem tossir (aspiração)</td></tr>
 <tr><td><b>Laríngeo recorrente</b></td><td>Direito contorna a <b>subclávia D</b>; esquerdo contorna o <b>arco da aorta</b> (junto ao ligamento arterial). Sobem no <b>sulco traqueoesofágico</b>, perto da <b>artéria tireóidea inferior</b></td><td>Motor de <b>todos os outros músculos da laringe</b>; sensibilidade abaixo das pregas</td><td><b>Rouquidão</b>; nos dois lados, falta de ar</td></tr>
</table></div>
<p>Por que o recorrente <b>esquerdo</b> é o que mais sofre (massa no tórax, aneurisma, câncer de pulmão na janela aortopulmonar)? Porque desce até o tórax para contornar a aorta.</p>

<h3>5. Embriologia: cada músculo leva o nervo do seu arco</h3>
<div class="tw"><table>
 <tr><th>Arco faríngeo</th><th>Nervo</th><th>Músculos (deste capítulo)</th></tr>
 <tr><td>1º</td><td>V3 (mandibular)</td><td>Mastigação, <b>tensor do véu palatino</b></td></tr>
 <tr><td>3º</td><td><b>IX</b></td><td><b>Estilofaríngeo</b></td></tr>
 <tr><td>4º</td><td><b>X</b> (laríngeo superior)</td><td>Constritores da faringe, músculos do palato, <b>cricotireóideo</b></td></tr>
 <tr><td>6º</td><td><b>X</b> (laríngeo recorrente)</td><td>Músculos intrínsecos da laringe</td></tr>
 <tr><td>Somitos occipitais (não é arco)</td><td><b>XII</b></td><td>Músculos da língua</td></tr>
</table></div>
<p>Isso explica a exceção do tensor (V3, 1º arco) e por que a língua tem um nervo só dela. O recorrente faz a volta porque fica "preso" embaixo das artérias do 6º arco (esquerda vira ducto/ligamento arterial) e do 4º (direita vira subclávia) quando o coração desce.</p>

<h3>6. Modelo de discursiva</h3>
<div class="box fix"><span class="tag">Paciente pós-endarterectomia: úvula para a D, língua para a E, sem reflexo do vômito à E. Quais nervos e por quê?</span>
<ol>
 <li><b>Vago esquerdo</b>: palato E não sobe, úvula puxada para o lado <b>sadio</b> (D) pelos músculos íntegros.</li>
 <li><b>Hipoglosso esquerdo</b>: o genioglosso D, sadio, empurra a língua para o lado <b>lesado</b> (E).</li>
 <li><b>Glossofaríngeo esquerdo</b>: perde o ramo <b>aferente</b> do reflexo do vômito (o eferente é o vago).</li>
 <li>Os três passam juntos no <b>espaço parafaríngeo</b>, ao lado da <b>bainha carótica</b>, local da cirurgia.</li>
</ol></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Úvula foge da lesão (vago). Língua aponta para a lesão (hipoglosso).</li>
 <li>Palato: vago, exceto tensor (V3). Língua: hipoglosso, exceto palatoglosso (vago).</li>
 <li>Vômito: aferente IX, eferente X.</li>
 <li>IX: estilofaríngeo, 1/3 posterior da língua, seio carotídeo, parótida.</li>
 <li>Laríngeo superior externo = agudos (cricotireóideo). Recorrente = rouquidão.</li>
 <li>IX, X, XI = forame jugular. XII = canal do hipoglosso.</li>
</ul></div>
`};

/* =====================================================================  RESPIRATÓRIO */
window.LTXT.resp = {
fonte:'Base: <span class="src">RH</span> roteiro "Histologia do sistema respiratório" (Ross e Junqueira), <span class="src">RE</span> roteiro "Embriologia do sistema respiratório" (Moore, Embriologia Básica), <b>Moore, Anatomia Orientada para a Clínica</b> para traqueia, pleura e pulmões, e <b>Guyton &amp; Hall</b> (caps. 38 e 40) para mecânica e hematose, que é como a N1 cobrou. A aula "Mecânica pulmonar" do Drive tem 22 MB e não abre por aqui. Caiu na N1: Q4 (hematose), Q5 (parede posterior da traqueia), Q10 (endoderma × mesoderma) e a discursiva 14 (pneumotórax).',
pre:[
 'Por que a parede posterior da traqueia é a parte que uma massa entre traqueia e esôfago consegue amassar?',
 'Qual é o critério para diferenciar, na lâmina, um brônquio de um bronquíolo?',
 'Na inspiração, o que acontece com a pressão intrapleural e com a intra-alveolar? E no pneumotórax?'
],
html:`
<h3>1. O mapa: condução × respiração <span class="src">RH</span></h3>
<pre class="dg">PORÇÃO CONDUTORA (só leva, limpa, aquece e umedece o ar; NÃO troca gás)
  nariz → faringe → laringe → TRAQUEIA → brônquios principais → lobares → segmentares
        → bronquíolos → BRONQUÍOLO TERMINAL (último só condutor)
PORÇÃO RESPIRATÓRIA (aqui há troca)
  BRONQUÍOLO RESPIRATÓRIO (primeiros alvéolos na parede) → DUCTO ALVEOLAR → SACO ALVEOLAR → ALVÉOLOS</pre>
<div class="box trap"><span class="tag">Pegadinha da N1 Q4</span><p>A hematose acontece nos <b>alvéolos</b>, não nos brônquios. "Brônquios são o principal local da hematose" = errado.</p></div>

<h3>2. Traqueia: anatomia (N1 Q5)</h3>
<ul>
 <li>Começa abaixo da <b>cartilagem cricoide</b> (C6) e desce até o <b>ângulo do esterno (T4–T5)</b>, onde se divide na <b>carina</b> em brônquios principais direito e esquerdo. Está no mediastino superior.</li>
 <li>Anéis de <b>cartilagem hialina em "C"</b>, abertos para <b>trás</b>. O vão de trás é fechado pelo <b>músculo traqueal</b> (liso) + tecido fibroso: é a <b>parede membranosa</b>.</li>
 <li>Logo <b>atrás</b> da parede membranosa está o <b>esôfago</b>. Por isso o bolo alimentar passa sem esbarrar em cartilagem, e uma massa entre os dois amassa justamente a traqueia por trás.</li>
 <li>Brônquio principal <b>direito</b>: mais <b>curto, largo e vertical</b>. Objeto aspirado costuma ir para a direita.</li>
 <li>Pulmão direito: <b>3 lobos</b> (superior, médio, inferior; fissuras oblíqua e horizontal). Esquerdo: <b>2 lobos</b> (superior, inferior; só fissura oblíqua), com a <b>incisura cardíaca</b> e a <b>língula</b>.</li>
</ul>

<h3>3. Traqueia: histologia (camada por camada) <span class="src">RH</span></h3>
<div class="tw"><table>
 <tr><th>Camada</th><th>O que tem</th></tr>
 <tr><td><b>Mucosa</b></td><td><b>Epitélio pseudoestratificado cilíndrico ciliado com células caliciformes</b> ("epitélio respiratório") + lâmina própria</td></tr>
 <tr><td><b>Submucosa</b></td><td><b>Glândulas seromucosas</b></td></tr>
 <tr><td>Cartilagem</td><td><b>Hialina</b> em C: condrócitos em lacunas, grupos isógenos, pericôndrio. Impede o colabamento</td></tr>
 <tr><td>Atrás</td><td><b>Músculo traqueal</b> (liso), unindo as pontas do C</td></tr>
 <tr><td><b>Adventícia</b></td><td>Conjuntivo que prende aos vizinhos</td></tr>
</table></div>
<p><b>Por que "pseudo"estratificado?</b> Os núcleos ficam em alturas diferentes e parece ter várias camadas, mas <b>todas as células tocam a membrana basal</b>; só nem todas chegam à superfície. Células: ciliadas, caliciformes, basais (tronco), em escova, neuroendócrinas.</p>
<div class="box fix"><span class="tag">Escada mucociliar</span><p>Caliciformes + glândulas fazem <b>muco</b> → poeira e micróbios grudam → os <b>cílios</b> batem e empurram tudo <b>para cima, até a faringe</b> → você engole ou cospe. Cigarro paralisa os cílios.</p></div>

<h3>4. Brônquio × bronquíolo (o critério que cai) <span class="src">RH</span></h3>
<div class="tw"><table>
 <tr><th></th><th>Brônquio (intrapulmonar)</th><th>Bronquíolo</th></tr>
 <tr><td>Cartilagem</td><td><b>Placas</b> soltas (não é mais anel em C)</td><td><b>NÃO tem</b></td></tr>
 <tr><td>Glândulas</td><td>Tem</td><td><b>NÃO tem</b></td></tr>
 <tr><td>Epitélio</td><td>Respiratório, vai ficando mais baixo</td><td>Simples cilíndrico → <b>cúbico</b>; caliciformes somem, aparecem as <b>células club</b> (protegem e secretam)</td></tr>
 <tr><td>Músculo liso</td><td>Tem</td><td><b>Proporcionalmente mais evidente</b> (é ele que fecha na asma)</td></tr>
</table></div>
<p>Descendo a árvore: o epitélio baixa, somem caliciformes, glândulas e cartilagem; o músculo liso e as fibras elásticas ganham peso.</p>
<p><b>Bronquíolo terminal × respiratório</b>: o terminal tem parede <b>contínua</b> (último só condutor); o respiratório tem a parede <b>interrompida por alvéolos</b>.</p>

<h3>5. Alvéolo e barreira hematoaérea <span class="src">RH</span></h3>
<div class="tw"><table>
 <tr><th>Célula</th><th>Forma</th><th>Faz</th></tr>
 <tr><td><b>Pneumócito tipo I</b></td><td>Pavimentosa, finíssima; cobre <b>~95% da área</b></td><td>Forma a barreira, por onde o gás passa</td></tr>
 <tr><td><b>Pneumócito tipo II</b></td><td>Cúbica, "espumosa"</td><td><b>Surfactante</b> (diminui a tensão superficial e impede o alvéolo de fechar) e <b>repõe</b> os tipo I</td></tr>
 <tr><td>Macrófago alveolar</td><td>Solto no alvéolo ou no septo; com pigmento se fumante</td><td>Come partículas e micróbios</td></tr>
</table></div>
<pre class="dg">AR do alvéolo → pneumócito I → lâminas basais (fundidas) → endotélio do capilar → SANGUE
   O₂  ─────────────────────────────────────────────────────────────────────►
   ◄───────────────────────────────────────────────────────────────────── CO₂
 difusão simples, a favor da diferença de pressão; quanto mais FINA e maior a área, melhor</pre>
<p><b>Septo interalveolar</b>: pneumócitos I e II, capilares, fibras elásticas (fazem o pulmão voltar na expiração), fibras reticulares.</p>
<div class="box clin"><span class="tag">N1 Q4: pneumonia</span><p>Alvéolo cheio de secreção: não ventila e a distância de difusão aumenta → O₂ não entra no sangue (<b>PaO₂ ↓, hipoxemia</b>) e CO₂ não sai (<b>PaCO₂ ↑</b>). Sempre lembre a direção: O₂ alvéolo → sangue; CO₂ sangue → alvéolo.</p></div>

<h3>6. Pleura e mecânica (discursiva 14 da N1) <span class="cg">CG</span></h3>
<ul>
 <li><b>Pleura visceral</b> cola no pulmão; <b>parietal</b> forra a parede do tórax, o diafragma e o mediastino. Entre elas, a <b>cavidade pleural</b>, só com uma película de líquido.</li>
 <li>O pulmão quer <b>murchar</b> (fibras elásticas + tensão superficial); a caixa torácica quer <b>abrir</b>. Esse cabo de guerra deixa a <b>pressão intrapleural negativa</b> (~ −5 cmH₂O).</li>
</ul>
<div class="tw"><table>
 <tr><th>Momento</th><th>Caixa torácica</th><th>P intrapleural</th><th>P alveolar</th><th>Ar</th></tr>
 <tr><td>Repouso (fim da expiração)</td><td>—</td><td>−5</td><td>0 (= atmosfera)</td><td>parado</td></tr>
 <tr><td><b>Inspiração</b></td><td><b>Diafragma desce</b>, intercostais externos sobem as costelas → volume ↑</td><td><b>mais negativa</b> (−7,5)</td><td><b>negativa</b> (−1)</td><td><b>entra</b></td></tr>
 <tr><td>Expiração (passiva)</td><td>Músculos relaxam, pulmão volta pela elasticidade</td><td>volta a −5</td><td><b>positiva</b> (+1)</td><td>sai</td></tr>
 <tr><td><b>Pneumotórax</b></td><td>Expande, mas o pulmão não acompanha</td><td><b>= 0 (atmosférica)</b></td><td>não cai</td><td>sem gradiente, não entra</td></tr>
</table></div>
<p>Regra: <b>volume ↑ → pressão ↓</b> (lei de Boyle). O ar sempre vai da pressão maior para a menor.</p>

<h3>7. Embriologia (N1 Q10) <span class="src">RE</span></h3>
<ol>
 <li><b>4ª semana</b>: na parede <b>ventral do intestino anterior</b> surge o <b>divertículo respiratório</b> (sulco laringotraqueal).</li>
 <li>Ele cresce para dentro do <b>mesoderma esplâncnico</b> e forma o <b>broto pulmonar</b>.</li>
 <li><b>Pregas/septo traqueoesofágico</b> separam o tubo da frente (<b>traqueia</b>) do de trás (<b>esôfago</b>). Falha → <b>fístula traqueoesofágica</b> (bebê engasga e tosse ao mamar).</li>
 <li>O broto se divide em <b>2 brotos brônquicos</b> (~28 dias) → brônquios principais. Depois: <b>3 secundários à direita, 2 à esquerda</b> (~35 dias) = os futuros lobos. Depois segmentares (~42 dias), e assim por diante.</li>
 <li>Os pulmões crescem para dentro dos canais pericardioperitoneais (futuras <b>cavidades pleurais</b>). O mesoderma <b>esplâncnico</b> que cobre o pulmão vira a <b>pleura visceral</b>; o <b>somático</b> da parede vira a <b>parietal</b>.</li>
</ol>
<div class="box fix"><span class="tag">Regra de ouro (N1 Q10)</span><p><b>Endoderma</b> → epitélio de todas as vias aéreas, glândulas e <b>pneumócitos I e II</b>. <b>Mesoderma esplâncnico</b> → cartilagem, músculo liso, conjuntivo, <b>vasos</b>, pleura visceral. Exceção bonita: a laringe tem cartilagens dos arcos faríngeos (4º e 6º).</p></div>
<div class="tw"><table>
 <tr><th>Fase</th><th>Quando</th><th>O que acontece</th></tr>
 <tr><td>Embrionária</td><td>4ª–7ª sem</td><td>Broto, brônquios principais, lobares, segmentares</td></tr>
 <tr><td><b>Pseudoglandular</b></td><td>5ª–17ª sem</td><td>Árvore condutora até o bronquíolo terminal; parece uma glândula; <b>não respira</b></td></tr>
 <tr><td><b>Canalicular</b></td><td>16ª–25ª sem</td><td>Bronquíolos respiratórios, vasos chegam perto; <b>surgem os pneumócitos tipo II</b> e o surfactante <b>começa</b> a ser produzido</td></tr>
 <tr><td><b>Sacular (sacos terminais)</b></td><td>24ª sem – nascimento</td><td>Sáculos terminais de parede fina, capilares encostados → <b>sobrevida possível com suporte</b>; surfactante em <b>quantidade suficiente só com 32–34 semanas</b> (dado da revisão do Adriano)</td></tr>
 <tr><td><b>Alveolar</b></td><td>Fim da gestação até ~8 anos</td><td>Alvéolos maduros, a maioria se forma <b>depois</b> do nascimento</td></tr>
</table></div>
<div class="box clin"><span class="tag">Prematuro e surfactante</span><p>Bebê muito prematuro tem pouco surfactante → alvéolos colabam a cada expiração → <b>desconforto respiratório do recém-nascido</b> (doença da membrana hialina). Por isso a idade gestacional importa.</p></div>

<h3>8. Modelos de discursiva</h3>
<div class="box fix"><span class="tag">Modelo 1. Pneumotórax (estrutura que pontuou 1,0 na N1)</span>
<p><b>A)</b> Intrapleural negativa em repouso (pulmão quer retrair, tórax quer expandir) → inspiração: diafragma desce e intercostais elevam costelas → ↑ volume torácico → intrapleural <b>mais negativa</b> → pulmão expande → ↑ volume alveolar → <b>pressão alveolar abaixo da atmosférica</b> → ar entra até igualar.<br><b>B)</b> Ar no espaço pleural → intrapleural <b>= atmosférica</b> → perde o que segurava o pulmão → <b>retração elástica colapsa</b> o pulmão → na inspiração o tórax expande mas o pulmão não → pressão alveolar não cai → <b>sem gradiente, sem fluxo</b> → ↓ ventilação e ↓ hematose.</p></div>
<div class="box fix"><span class="tag">Modelo 2. Da traqueia ao alvéolo: o que muda na parede</span>
<p>Traqueia: epitélio pseudoestratificado ciliado com caliciformes, glândulas seromucosas, <b>anéis de cartilagem hialina em C</b> e músculo traqueal. Brônquios: <b>placas</b> de cartilagem, glândulas, músculo liso. Bronquíolos: <b>sem cartilagem e sem glândulas</b>, epitélio simples cilíndrico/cúbico com <b>células club</b>, músculo liso evidente. Alvéolos: <b>pneumócitos I</b> (barreira) e <b>II</b> (surfactante), capilares no septo. A parede vai ficando mais fina porque a função passa de <b>conduzir</b> para <b>trocar gás por difusão</b>.</p></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Anéis em C abertos para trás; parede posterior membranosa (músculo traqueal) encosta no esôfago.</li>
 <li>Brônquio: placa de cartilagem + glândula. Bronquíolo: nenhuma das duas; células club.</li>
 <li>Terminal: parede contínua. Respiratório: alvéolos na parede.</li>
 <li>Pneumócito I = barreira; II = surfactante e reposição.</li>
 <li>Inspiração: intrapleural mais negativa, alveolar negativa. Pneumotórax: intrapleural = 0.</li>
 <li>Epitélio = endoderma; cartilagem, músculo, vasos = mesoderma esplâncnico.</li>
 <li>Direita: 3 brotos secundários (3 lobos). Esquerda: 2.</li>
 <li>Fases: embrionária, pseudoglandular, canalicular, sacos terminais, alveolar.</li>
</ul></div>
`};

/* =====================================================================  VASOS */
window.LTXT.vasos = {
fonte:'Base: <span class="src">RH</span> roteiro "Histologia do coração e vasos sanguíneos" (Junqueira), slide "Vascularizações principais corporais" da Profa. Bruna, <b>Moore, Embriologia Clínica</b> para os arcos aórticos e <b>Moore, Anatomia</b> para os ramos. Caiu na N1: Q8 (arco da aorta: origem embrionária + artéria elástica). As coronárias estão no capítulo 01 (Coração) e o ducto arterioso no capítulo 02 (Circulação fetal).',
pre:[
 'Quais são as três túnicas da parede de um vaso, de dentro para fora?',
 'A aorta é artéria elástica ou muscular? E a artéria femoral?',
 'O arco da aorta vem de quais três estruturas embrionárias, da parte proximal para a distal?'
],
html:`
<h3>1. A parede de todo vaso: 3 túnicas <span class="src">RH</span></h3>
<pre class="dg">LUZ
 ├─ TÚNICA ÍNTIMA ....... endotélio (simples pavimentoso) + lâmina basal + camada SUBENDOTELIAL (conjuntivo)
 │    └ lâmina elástica INTERNA (fronteira; marcante nas artérias musculares)
 ├─ TÚNICA MÉDIA ........ músculo liso + fibras/lâminas elásticas (circular)
 │    └ lâmina elástica EXTERNA
 └─ TÚNICA ADVENTÍCIA ... conjuntivo (colágeno), nervos, VASA VASORUM (vasos do próprio vaso, nos grandes)</pre>
<div class="box trap"><span class="tag">Pegadinha da N1 Q8</span><p>"A íntima é <b>só</b> endotélio" ou "só endotélio e lâmina basal": falso. A íntima tem endotélio + lâmina basal + <b>camada subendotelial</b> de conjuntivo.</p></div>

<h3>2. Cada vaso conforme a função <span class="src">RH</span></h3>
<div class="tw"><table>
 <tr><th>Vaso</th><th>Exemplos</th><th>Marca na lâmina</th><th>Função</th></tr>
 <tr><td><b>Artéria elástica</b> (grande calibre)</td><td><b>Aorta</b>, tronco pulmonar, carótida comum, subclávia, ilíacas comuns</td><td><b>Média enorme cheia de lâminas elásticas</b> onduladas; vasa vasorum</td><td><b>Amortecer</b> a pressão da sístole e manter o fluxo na diástole (efeito "Windkessel")</td></tr>
 <tr><td><b>Artéria muscular</b> (médio calibre)</td><td>Femoral, radial, coronárias, renais, mesentéricas</td><td>Média com <b>muito músculo liso</b>; <b>lâmina elástica interna</b> bem nítida</td><td><b>Distribuir</b> sangue aos órgãos</td></tr>
 <tr><td><b>Arteríola</b></td><td>Antes dos capilares</td><td>1 a 3 camadas de músculo liso; quase sem elástica</td><td><b>Resistência</b>: controla quanto sangue entra no capilar e a PA (a "torneira")</td></tr>
 <tr><td><b>Capilar</b></td><td>—</td><td><b>Só endotélio + lâmina basal</b> (+ pericitos); cabe 1 hemácia</td><td><b>Trocas</b></td></tr>
 <tr><td>Vênula pós-capilar</td><td>—</td><td>Endotélio + lâmina basal</td><td>Por onde os <b>leucócitos saem</b> na inflamação</td></tr>
 <tr><td><b>Veia</b></td><td>Femoral, safena, cavas</td><td>Luz <b>ampla e irregular</b>, parede fina, <b>adventícia é a maior camada</b>, <b>válvulas</b></td><td><b>Retorno venoso</b>; guarda ~60–70% do sangue</td></tr>
</table></div>
<div class="tw"><table>
 <tr><th>Capilar</th><th>Como é</th><th>Onde</th></tr>
 <tr><td><b>Contínuo</b></td><td>Endotélio inteiro, junções firmes; o menos permeável</td><td>Músculo, pele, pulmão, <b>SNC</b> (barreira hematoencefálica)</td></tr>
 <tr><td><b>Fenestrado</b></td><td>Endotélio com poros</td><td><b>Glomérulo renal</b>, glândulas endócrinas, intestino</td></tr>
 <tr><td><b>Sinusoide (descontínuo)</b></td><td>Largo, com buracos grandes e lâmina basal falha</td><td><b>Fígado</b>, baço, medula óssea</td></tr>
</table></div>
<div class="box fix"><span class="tag">Artéria × veia do mesmo calibre na lâmina</span><p>Artéria: luz <b>redonda</b>, parede <b>grossa</b>, média maior, lâmina elástica interna ondulada. Veia: luz <b>achatada/irregular</b>, parede <b>fina</b>, adventícia maior, às vezes com válvula.</p></div>

<h3>3. Embriologia: os arcos aórticos (N1 Q8) <span class="cg">CG</span></h3>
<p>No embrião, o coração bombeia para o <b>saco aórtico</b>, que manda um par de artérias por cada arco faríngeo (as <b>artérias dos arcos</b>) até as duas <b>aortas dorsais</b>. Os pares não existem todos ao mesmo tempo; alguns somem e outros viram vasos do adulto.</p>
<div class="tw"><table>
 <tr><th>Artéria do arco</th><th>Vira no adulto</th></tr>
 <tr><td>1º</td><td>Some quase toda (parte da maxilar)</td></tr>
 <tr><td>2º</td><td>Some quase toda (estapédia/hioidea)</td></tr>
 <tr><td><b>3º</b></td><td><b>Carótidas comuns</b> e início das <b>carótidas internas</b></td></tr>
 <tr><td><b>4º esquerdo</b></td><td><b>Parte média do arco da aorta</b></td></tr>
 <tr><td><b>4º direito</b></td><td>Parte proximal da <b>subclávia direita</b></td></tr>
 <tr><td>5º</td><td>Não se forma ou some</td></tr>
 <tr><td><b>6º</b></td><td><b>Artérias pulmonares</b> (parte proximal); o <b>6º esquerdo distal = ducto arterioso</b></td></tr>
</table></div>
<pre class="dg">ARCO DA AORTA = 3 peças
 proximal ........ SACO AÓRTICO
 meio ............ 4ª ARTÉRIA DO ARCO ESQUERDA
 distal .......... AORTA DORSAL ESQUERDA
 histologia ...... ARTÉRIA ELÁSTICA de grande calibre</pre>
<div class="box trap"><span class="tag">Os 3 erros plantados na Q8</span>
<ul>
 <li>"Deriva <b>integralmente</b> do 4º arco": absoluto e falso, são 3 peças.</li>
 <li>"4º arco forma a porção <b>distal</b>": não, forma a do <b>meio</b>; a distal é a aorta dorsal esquerda.</li>
 <li>"Aorta é artéria <b>muscular</b> de médio calibre": não, <b>elástica</b> de grande calibre.</li>
</ul></div>
<p>Por que o <b>laríngeo recorrente esquerdo</b> contorna o arco da aorta e o direito contorna a subclávia? Os nervos passam por baixo do 6º arco; à esquerda o 6º persiste (ducto/ligamento arterial) e o nervo fica preso junto à aorta; à direita o 6º distal some e o nervo sobe até o 4º (subclávia). Mesma ideia do capítulo de cabeça e pescoço.</p>

<h3>4. Os grandes vasos (slide da Profa. Bruna)</h3>
<pre class="dg">AORTA ASCENDENTE ─ artérias CORONÁRIAS (D e E)
ARCO DA AORTA ──── 1. TRONCO BRAQUIOCEFÁLICO → subclávia D + carótida comum D
                   2. CARÓTIDA COMUM E
                   3. SUBCLÁVIA E
AORTA TORÁCICA ─── intercostais posteriores, brônquicas, esofágicas
   (atravessa o diafragma em T12)
AORTA ABDOMINAL ── TRONCO CELÍACO (T12) → gástrica E, esplênica, hepática comum  [estômago, fígado, baço]
                   MESENTÉRICA SUPERIOR (L1) → delgado, ceco, ascendente, 2/3 do transverso
                   RENAIS (L1–L2)   |  GONADAIS (L2) → testicular/ovárica
                   MESENTÉRICA INFERIOR (L3) → 1/3 do transverso até reto superior
                   bifurca em L4 → ILÍACAS COMUNS → internas (pelve) + externas (→ femoral)</pre>
<ul>
 <li><b>Polígono de Willis</b> (base do cérebro): <b>carótidas internas</b> (frente) + <b>vertebrais</b>, que se juntam na <b>basilar</b> (trás). Ligações: <b>comunicante anterior</b> (une as cerebrais anteriores) e <b>comunicantes posteriores</b> (carótida interna ↔ cerebral posterior). Cerebral <b>anterior</b> → lobo frontal; <b>média</b> (ramo direto da carótida interna) → temporal e parietal, fala e motricidade; <b>posterior</b> (da basilar) → occipital, visão.</li>
 <li><b>Veias</b>: as <b>cavas</b> drenam tudo para o átrio direito. Membros: veias <b>profundas</b> (acompanham as artérias) e <b>superficiais</b> (safena magna e parva, usadas na ponte de safena).</li>
 <li><b>Sistema porta hepático</b>: <b>mesentérica superior + esplênica</b> (que recebe a mesentérica inferior) formam a <b>veia porta</b>, atrás do colo do pâncreas → leva o sangue do intestino, baço e pâncreas <b>ao fígado</b> antes da cava. Fígado → <b>veias hepáticas</b> → cava inferior.</li>
</ul>
<div class="box clin"><span class="tag">Por que a parede importa (só o raciocínio)</span><p><b>Aneurisma</b> = dilatação da parede (a dilatação do arco na Q8): a média elástica enfraquece. <b>Aterosclerose</b> = placa de gordura que nasce na <b>íntima</b>. <b>Varizes</b> = veia superficial dilatada porque as válvulas não fecham.</p></div>

<h3>5. Modelo de discursiva</h3>
<div class="box fix"><span class="tag">Compare a parede da aorta, de uma artéria muscular e de uma veia, relacionando com a função</span>
<ol>
 <li><b>Aorta</b> (artéria elástica): íntima com endotélio e camada subendotelial; <b>média espessa com muitas lâminas elásticas</b>; adventícia com vasa vasorum. Estica na sístole e devolve na diástole → <b>amortece</b> a pressão e mantém o fluxo contínuo.</li>
 <li><b>Artéria muscular</b>: <b>lâmina elástica interna</b> nítida, <b>média rica em músculo liso</b> → muda o calibre e <b>distribui</b> sangue aos órgãos.</li>
 <li><b>Veia</b>: luz ampla e irregular, <b>parede fina</b>, pouca média, <b>adventícia predominante</b>, <b>válvulas</b> → baixa pressão, guarda volume e garante o <b>retorno venoso</b> sem refluxo.</li>
</ol></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Íntima (endotélio + subendotelial) · média (músculo + elástica) · adventícia (conjuntivo, vasa vasorum).</li>
 <li>Aorta = elástica (amortece). Femoral = muscular (distribui). Arteríola = resistência. Capilar = troca. Veia = retorno.</li>
 <li>Capilar: contínuo (SNC, músculo), fenestrado (glomérulo, endócrinas), sinusoide (fígado, baço, medula).</li>
 <li>Arco da aorta: saco aórtico + 4º esquerdo + aorta dorsal esquerda.</li>
 <li>3º arco = carótidas. 4º D = subclávia D. 6º = pulmonares e ducto arterioso.</li>
 <li>Arco: braquiocefálico, carótida comum E, subclávia E.</li>
 <li>Celíaco (T12), mesentérica sup. (L1), renais, mesentérica inf. (L3), bifurcação (L4).</li>
</ul></div>
`};

window.LTXT.tecidos = {
fonte:'Roteiros MAC II do Drive (Histologia do timo; Embriologia do timo; Embriologia do sistema muscular; Histologia e Embriologia do sistema tegumentar) + Junqueira 14ª, Gartner 5ª (histologia) e Moore & Persaud 11ª (embriologia), da bibliografia do plano de ensino. Alinhado às questões 9, 11 e 12 da N1 2026.',
pre:[
 'Cite duas estruturas que existem no linfonodo e NÃO existem no timo, e uma que só existe no timo.',
 'Uma fibra muscular esquelética tem muitos núcleos. Por quê? E quem regenera essa fibra no adulto?',
 'Qual a origem embrionária do queratinócito, do melanócito e da derme do dorso?'
],
html:`
<p>Este capítulo junta três assuntos que caíram juntos na N1 (Q9, Q11, Q12): <b>timo × linfonodo</b>, <b>músculo (miogênese e células satélites)</b> e <b>pele (camadas, melanócitos)</b>. O professor gosta de cobrar <b>origem embrionária + histologia</b> na mesma alternativa, e a pegadinha costuma estar em <b>trocar a camada germinativa</b> ou <b>trocar a estrutura de órgão</b>.</p>

<h3>1. Timo: órgão linfoide primário</h3>
<p>Órgão linfoide <b>primário</b> é onde o linfócito <b>nasce/amadurece</b> (medula óssea → B; timo → T). <b>Secundário</b> é onde o linfócito já maduro encontra o antígeno (linfonodo, baço, tonsilas, MALT). O timo fica no <b>mediastino superior/anterior</b>, atrás do esterno, grande na criança e substituído por gordura no adulto (involução).</p>
<pre class="dg">
        CÁPSULA (conjuntivo)
   ┌──────────┬──────────┐
   │ CÓRTEX   │ CÓRTEX   │  ← escuro: muitos timócitos
   │ ┌──────┐ │ ┌──────┐ │
   │ │MEDULA│─┼─│MEDULA│ │  ← clara, contínua entre lóbulos
   │ │ (H)  │ │ │  (H) │ │     H = corpúsculo de Hassall
   │ └──────┘ │ └──────┘ │
   └────TRABÉCULA────────┘  (septo incompleto, leva vasos)
</pre>
<ul>
 <li><b>Cápsula + trabéculas</b>: tecido conjuntivo; as trabéculas dividem o órgão em <b>lóbulos</b> de forma <b>incompleta</b> (a medula de lóbulos vizinhos se comunica).</li>
 <li><b>Córtex</b>: periférico, <b>escuro (basófilo)</b>, cheio de timócitos (linfócitos T imaturos), núcleos pequenos e densos. Fase inicial da maturação (seleção positiva).</li>
 <li><b>Medula</b>: central, <b>mais clara</b>, menos timócitos, estroma epitelial mais visível. Fases finais (seleção negativa, tolerância ao próprio).</li>
 <li><b>Corpúsculos de Hassall</b>: na <b>medula</b>, redondos, <b>eosinofílicos</b>, células epiteliais reticulares achatadas em camadas concêntricas ("casca de cebola"). <b>Só existem no timo.</b></li>
 <li><b>Estroma</b>: <b>células epiteliais reticulares</b> (por isso o timo é chamado <b>linfoepitelial</b>). NÃO é uma rede de fibras reticulares de fibroblasto, como no linfonodo.</li>
 <li>Não recebe <b>vasos linfáticos aferentes</b> (não filtra linfa). No córtex existe a <b>barreira hematotímica</b> (protege o timócito de antígenos do sangue).</li>
</ul>

<div class="box fix"><span class="tag">Tabela que resolve a Q9 da N1</span>
<div class="tw"><table>
<tr><th></th><th>Timo</th><th>Linfonodo</th></tr>
<tr><td>Tipo</td><td>Primário (matura T)</td><td>Secundário (filtra linfa, resposta imune)</td></tr>
<tr><td>Lóbulos</td><td>Sim</td><td>Não</td></tr>
<tr><td>Folículos linfoides</td><td><b>Ausentes</b></td><td>No córtex (B), com centro germinativo</td></tr>
<tr><td>Paracórtex</td><td>Não</td><td>Sim (zona T)</td></tr>
<tr><td>Hassall</td><td><b>Sim, na medula</b></td><td>Não</td></tr>
<tr><td>Estroma</td><td>Células epiteliais reticulares</td><td>Fibras reticulares (colágeno III) + fibroblastos reticulares</td></tr>
<tr><td>Linfáticos aferentes</td><td>Não</td><td>Sim (entram pela cápsula, convexa)</td></tr>
<tr><td>Medula</td><td>Clara, com Hassall</td><td>Cordões e seios medulares</td></tr>
</table></div></div>

<h3>2. Embriologia do timo (3ª bolsa faríngea)</h3>
<pre class="dg">
3ª BOLSA FARÍNGEA (endoderma)
   ├─ porção DORSAL  → paratireoide INFERIOR
   └─ porção VENTRAL → primórdio do TIMO
            ↓ separa-se da faringe
            ↓ migra para BAIXO (pescoço → tórax)
            ↓ primórdios D e E se aproximam na linha média
         TIMO no mediastino
(4ª bolsa: dorsal → paratireoide SUPERIOR; ventral → corpo ultimobranquial → células C/parafoliculares)
</pre>
<ul>
 <li>Epitélio do timo (células epiteliais reticulares, Hassall) = <b>endoderma</b> da 3ª bolsa.</li>
 <li>Cápsula/trabéculas = mesênquima (com contribuição da <b>crista neural</b>).</li>
 <li>Os linfócitos <b>não</b> nascem no timo: vêm da <b>medula óssea</b> (antes, fígado fetal) pelo sangue e "povoam" o órgão.</li>
 <li>Por que a paratireoide da 3ª bolsa vira a <b>inferior</b>? Porque ela é arrastada para baixo junto com o timo e passa a ficar abaixo da que veio da 4ª bolsa. Se a migração falha: paratireoide ou timo <b>ectópicos</b> (fora do lugar) no pescoço.</li>
</ul>
<div class="box clin"><span class="tag">Correlação simples</span>Se a 3ª e a 4ª bolsas não se desenvolvem (síndrome de DiGeorge), a criança nasce <b>sem timo</b> (poucos linfócitos T, infecções) e <b>sem paratireoides</b> (cálcio baixo no sangue). Basta lembrar: "bolsas 3 e 4 → timo + paratireoides".</div>

<h3>3. Músculo: os três tipos (revisão rápida)</h3>
<div class="tw"><table>
<tr><th></th><th>Esquelético</th><th>Cardíaco</th><th>Liso</th></tr>
<tr><td>Célula</td><td>Fibra longa, cilíndrica, <b>multinucleada</b></td><td>Ramificada, 1–2 núcleos</td><td>Fusiforme, 1 núcleo</td></tr>
<tr><td>Núcleo</td><td><b>Periférico</b> (sob a membrana)</td><td><b>Central</b></td><td>Central</td></tr>
<tr><td>Estrias</td><td>Sim</td><td>Sim</td><td><b>Não</b></td></tr>
<tr><td>Junção</td><td>—</td><td><b>Discos intercalares</b> (desmossomos + junções comunicantes)</td><td>Junções comunicantes</td></tr>
<tr><td>Origem</td><td>Mesoderma <b>paraxial</b> (somitos → miótomo)</td><td>Mesoderma <b>esplâncnico</b> (área cardiogênica)</td><td>Mesoderma esplâncnico (maioria)</td></tr>
<tr><td>Regeneração</td><td><b>Boa</b> (células satélites)</td><td><b>Quase nenhuma</b> → cicatriz fibrosa</td><td>Boa (o próprio miócito se divide; pericitos)</td></tr>
</table></div>
<p>Envoltórios do esquelético: <b>epimísio</b> (envolve o músculo), <b>perimísio</b> (envolve o fascículo), <b>endomísio</b> (envolve cada fibra). Todos são tecido conjuntivo, feito por fibroblastos — não fazem fibra muscular nova.</p>

<h3>4. Embriologia do músculo</h3>
<pre class="dg">
MESODERMA PARAXIAL → SOMITOS (pares, segmentares)
   ├─ ESCLERÓTOMO → vértebras, costelas
   └─ DERMOMIÓTOMO
        ├─ DERMÁTOMO → derme do DORSO
        └─ MIÓTOMO   → músculo esquelético
              ├─ EPAXIAL (dorsal)  → músculos profundos do dorso → RAMO DORSAL do n. espinal
              └─ HIPAXIAL (ventral)→ parede do corpo, membros, parte do pescoço → RAMO VENTRAL
</pre>
<p><b>Miogênese esquelética</b> (sequência que cai):</p>
<p>precursor miogênico → <b>mioblasto</b> (prolifera) → <b>fusão</b> de vários mioblastos → <b>miotubo</b> (multinucleado, núcleos centrais) → <b>fibra muscular</b> (miofibrilas, sarcômeros, núcleos vão para a periferia).</p>
<ul>
 <li>Fibras <b>primárias</b> fazem o molde; <b>secundárias</b> aumentam o volume.</li>
 <li><b>Células satélites</b>: mioblastos de reserva que ficam <b>entre a membrana da fibra (sarcolema) e a lâmina basal</b>. Quietas no adulto; na lesão ou no treino, <b>proliferam → mioblastos → fundem-se</b> (com fibras lesadas ou entre si) → novas fibras. É a miogênese embrionária "repetida".</li>
 <li><b>Membros</b>: precursores <b>migram</b> do somito para o broto do membro, formam massa dorsal (extensores) e ventral (flexores). O nervo cresce até a massa e preserva a relação segmentar — por isso o membro tem inervação por segmentos (C5–T1, L2–S3).</li>
 <li>O <b>tecido conjuntivo</b> local (da placa lateral) define forma, tendões e inserções.</li>
 <li><b>Cardíaco</b>: mesoderma esplâncnico; as células <b>não se fundem</b> (por isso 1–2 núcleos) e se unem por discos intercalares. O coração bate já na ~4ª semana.</li>
 <li><b>Liso</b>: em geral mesoderma esplâncnico em volta das vísceras. <b>Exceções</b> (adoram cobrar): músculos <b>esfíncter e dilatador da pupila</b> e <b>células mioepiteliais</b> (glândulas sudoríparas e mamárias) = <b>ectoderma</b>; músculo liso de grandes vasos da cabeça/pescoço = <b>crista neural</b>.</li>
 <li>Músculos da face e mastigação vêm dos <b>arcos faríngeos</b> (mesoderma dos arcos), não do miótomo dos somitos do tronco.</li>
</ul>

<div class="box trap"><span class="tag">Pegadinhas — músculo</span>
<ul>
 <li>"Fibroblastos do endomísio se diferenciam em fibras musculares" → <b>errado</b>: fibroblasto faz colágeno.</li>
 <li>"O músculo cardíaco regenera por células satélites" → <b>errado</b>: o miocárdio adulto praticamente não tem; vira cicatriz.</li>
 <li>"A fibra esquelética é multinucleada porque o núcleo se divide sem a célula se dividir" → <b>errado</b>: é por <b>fusão</b> de mioblastos.</li>
 <li>"Todo músculo liso vem do mesoderma" → palavra absoluta; <b>errado</b> (pupila e mioepitelial = ectoderma).</li>
 <li>Epaxial ↔ ramo <b>dorsal</b>; hipaxial ↔ ramo <b>ventral</b>. Trocar isso é pegadinha clássica.</li>
</ul></div>

<h3>5. Pele: histologia</h3>
<p>Pele = <b>epiderme</b> (epitélio estratificado pavimentoso <b>queratinizado</b>, <b>sem vasos</b>, nutrido por difusão da derme) + <b>derme</b> (conjuntivo). A <b>hipoderme</b> (tecido adiposo) fica embaixo e, a rigor, <b>não é camada da pele</b>.</p>
<pre class="dg">
SUPERFÍCIE
  CÓRNEO     células mortas, anucleadas (corneócitos) — barreira
  LÚCIDO     faixa clara — só na pele ESPESSA (palma/planta)
  GRANULOSO  grânulos de querato-hialina, células achatando
  ESPINHOSO  várias camadas, "espinhos" = DESMOSSOMOS; Langerhans
  BASAL      1 camada sobre a membrana basal; MITOSES; melanócitos, Merkel
─────────── membrana basal ───────────
DERME PAPILAR   conjuntivo FROUXO, papilas, capilares, corpúsculos de Meissner
DERME RETICULAR conjuntivo DENSO NÃO MODELADO; folículos, glândulas, eretor do pelo
HIPODERME       tecido adiposo unilocular em lóbulos
</pre>
<p>Mnemônico de baixo para cima: <b>"Bom Espetinho Gera Lucro Certo"</b> — Basal, Espinhoso, Granuloso, Lúcido, Córneo.</p>

<p><b>As 4 células da epiderme</b></p>
<div class="tw"><table>
<tr><th>Célula</th><th>Onde</th><th>Função</th><th>Origem</th></tr>
<tr><td><b>Queratinócito</b></td><td>Todas as camadas (maioria)</td><td>Queratina, barreira; renova em ~4 semanas</td><td>Ectoderma superficial</td></tr>
<tr><td><b>Melanócito</b></td><td><b>Estrato basal</b> (e folículo piloso)</td><td>Melanina → passa aos queratinócitos pelos prolongamentos; protege o núcleo do UV</td><td><b>Crista neural</b></td></tr>
<tr><td><b>Langerhans</b></td><td><b>Espinhoso</b></td><td>Apresenta antígeno (defesa)</td><td>Medula óssea (monócito)</td></tr>
<tr><td><b>Merkel</b></td><td>Basal</td><td>Tato fino (mecanorreceptor)</td><td>Crista neural (discutível) / epiderme</td></tr>
</table></div>
<div class="box fix"><span class="tag">Cor da pele e sol (Q12 da N1)</span>O <b>número de melanócitos</b> é parecido entre pessoas de cores diferentes. O que muda é a <b>atividade</b>: quantidade e tipo de melanina e o quanto ela é transferida aos queratinócitos. O UV estimula o melanócito a produzir mais melanina (bronzeado, manchas como o melasma da questão). Melanina se acumula como "guarda-chuva" sobre o núcleo do queratinócito.</div>

<p><b>Pele fina × espessa</b></p>
<div class="tw"><table>
<tr><th></th><th>Fina (quase todo o corpo)</th><th>Espessa (palma, planta)</th></tr>
<tr><td>Córneo</td><td>Fino</td><td><b>Muito espesso</b></td></tr>
<tr><td>Lúcido</td><td>Não visível</td><td><b>Presente</b></td></tr>
<tr><td>Pelos e sebáceas</td><td>Sim</td><td><b>Não</b></td></tr>
<tr><td>Sudoríparas</td><td>Sim</td><td>Muitas</td></tr>
</table></div>
<p>Atenção: "espessa/fina" fala da <b>epiderme</b>, não da derme. A pele das costas tem derme grossa e mesmo assim é <b>fina</b>.</p>

<p><b>Anexos</b></p>
<ul>
 <li><b>Folículo piloso</b>: invaginação da epiderme na derme; no fundo, <b>bulbo</b> com a <b>papila dérmica</b> (conjuntivo com vasos). Associado a glândula sebácea + <b>músculo eretor do pelo</b> (<b>músculo LISO</b>, simpático → arrepio).</li>
 <li><b>Glândula sebácea</b>: células claras/vacuoladas, secreção <b>holócrina</b> (a célula inteira vira secreção), abre no folículo.</li>
 <li><b>Sudorípara écrina</b>: corpo todo, tubular enovelada, abre direto na pele, secreção <b>merócrina</b>, termorregulação. Ducto = epitélio cúbico <b>estratificado</b> (2 camadas), mais escuro.</li>
 <li><b>Sudorípara apócrina</b>: axila, aréola, região anogenital; abre no <b>folículo</b>; ativa na puberdade; luz ampla. (Hoje se sabe que é merócrina, mas a prova pode usar "apócrina" como nome.)</li>
 <li>Células <b>mioepiteliais</b> em volta das porções secretoras ajudam a expulsar a secreção.</li>
</ul>

<h3>6. Embriologia da pele</h3>
<pre class="dg">
ECTODERMA SUPERFICIAL → epiderme + anexos (pelo, unha, sebácea, sudorípara, epitélio da mama)
CRISTA NEURAL        → MELANÓCITOS (migram até a camada basal e o folículo)
MESODERMA            → DERME
   dorso       → dermátomo dos SOMITOS (mesoderma paraxial)
   parede/membros → mesoderma da PLACA LATERAL (somático)
   face/pescoço   → CRISTA NEURAL
</pre>
<ul>
 <li>Início: uma camada de ectoderma → forma a <b>periderme</b> (camada superficial temporária) + camada basal proliferativa → estratifica → epiderme definitiva.</li>
 <li><b>Vérnix caseoso</b> = células da periderme descamadas + sebo; protege a pele do feto no líquido amniótico.</li>
 <li><b>Pelo</b>: espessamento basal (placódio) → broto piloso cresce para a derme → bulbo envolve a <b>papila dérmica (mesênquima)</b>. Depende de interação <b>epitélio–mesênquima</b>.</li>
 <li><b>Sebácea</b> brota do folículo; <b>apócrina</b> também (por isso abre no folículo); <b>écrina</b> brota direto da epiderme.</li>
 <li><b>Mama</b>: <b>linhas/cristas mamárias</b> da axila à virilha; persistem só no tórax. Restos → <b>politelia</b> (mamilo extra) ao longo dessa linha.</li>
 <li>Correlações: <b>albinismo</b> (melanócitos presentes, mas <b>não produzem</b> melanina) × <b>piebaldismo</b> (melanócitos <b>não chegaram</b>: falha de migração da crista neural → manchas brancas). <b>Displasia ectodérmica</b>: dentes, pelos, unhas e sudoríparas juntos (todos ectoderma).</li>
</ul>

<div class="box trap"><span class="tag">Pegadinhas — pele</span>
<ul>
 <li>"Melanócito tem origem mesodérmica" ou "ectodérmica superficial, como o queratinócito" → <b>errado</b>: <b>crista neural</b>.</li>
 <li>"Melanócito localiza-se no estrato espinhoso" → <b>errado</b>: <b>basal</b>. (Quem fica no espinhoso é Langerhans.)</li>
 <li>"Peles escuras têm mais melanócitos" → <b>errado</b>: têm melanócitos mais ativos.</li>
 <li>"A epiderme é vascularizada" → <b>errado</b>.</li>
 <li>"Estrato lúcido em toda a pele" → <b>errado</b>: só espessa.</li>
 <li>"Músculo eretor do pelo é esquelético" → <b>errado</b>: liso.</li>
 <li>"Derme inteira vem do ectoderma" → <b>errado</b>: mesoderma (e crista neural na face).</li>
 <li>"Sebácea é merócrina" → <b>errado</b>: holócrina.</li>
</ul></div>

<div class="box emb"><span class="tag">Resumo-mestre de origens (cola de véspera)</span>
<ul>
 <li>Endoderma: epitélio do timo (3ª bolsa), paratireoides.</li>
 <li>Ectoderma superficial: epiderme, pelo, unha, glândulas da pele, mioepitelial, músculos da pupila (neuroectoderma).</li>
 <li>Crista neural: melanócito, derme e músculo liso vascular da face/pescoço, conjuntivo do timo.</li>
 <li>Mesoderma paraxial (somito): esclerótomo (osso), dermátomo (derme do dorso), miótomo (músculo esquelético).</li>
 <li>Mesoderma esplâncnico: miocárdio, músculo liso visceral.</li>
 <li>Medula óssea: linfócitos que povoam o timo, Langerhans.</li>
</ul></div>

<h3>Modelos de discursiva</h3>
<div class="box fix"><span class="tag">D1 — Como diferenciar timo de linfonodo em HE? (3 critérios)</span>
<ol>
 <li><b>Corpúsculos de Hassall</b> na medula: estruturas eosinofílicas, concêntricas, de células epiteliais reticulares. Só no timo.</li>
 <li><b>Folículos linfoides</b> (com centro germinativo) no córtex e <b>paracórtex</b>: presentes no linfonodo, <b>ausentes</b> no timo.</li>
 <li><b>Estroma</b>: timo = células epiteliais reticulares (órgão linfoepitelial, origem endodérmica da 3ª bolsa); linfonodo = fibras reticulares (colágeno III) de fibroblastos reticulares. Extra: timo é lobulado e não tem linfático aferente nem seios; linfonodo tem seios subcapsular e medulares.</li>
</ol></div>
<div class="box fix"><span class="tag">D2 — Um atleta rompe fibras do quadríceps. Como ocorre a regeneração e por que o mesmo não ocorre após um infarto?</span>
<p>No esquelético, as <b>células satélites</b> (entre sarcolema e lâmina basal, remanescentes dos mioblastos embrionários) são ativadas, <b>proliferam</b>, viram <b>mioblastos</b> e se <b>fundem</b> formando miotubos e novas fibras multinucleadas — repetindo a miogênese do miótomo. O miocárdio <b>não tem</b> população equivalente e os cardiomiócitos adultos quase não se dividem; o tecido morto é substituído por <b>cicatriz de colágeno</b> (fibroblastos), que não contrai.</p></div>
<div class="box fix"><span class="tag">D3 — Origem e localização do melanócito e sua relação com o UV</span>
<p>Vem da <b>crista neural</b>; os melanoblastos migram no embrião até a epiderme e se instalam no <b>estrato basal</b> (e na matriz do pelo). Produzem <b>melanina</b> em melanossomos e a transferem pelos prolongamentos aos <b>queratinócitos</b>, onde forma um "capuz" sobre o núcleo, protegendo o DNA do UV. O UV aumenta a síntese e a transferência (bronzeado, manchas). A cor da pele depende da atividade, não do número de melanócitos.</p></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Hassall = timo. Folículo + paracórtex + aferente = linfonodo.</li>
 <li>Timo: córtex escuro (imaturos) / medula clara (Hassall). Estroma epitelial.</li>
 <li>3ª bolsa: dorsal → paratireoide inferior; ventral → timo.</li>
 <li>Somito → esclerótomo / dermátomo / miótomo. Epaxial = ramo dorsal; hipaxial = ramo ventral.</li>
 <li>Mioblasto → fusão → miotubo → fibra. Adulto: célula satélite.</li>
 <li>Cardíaco: esplâncnico, não funde, discos intercalares, não regenera.</li>
 <li>Liso de exceção: pupila + mioepitelial (ectoderma).</li>
 <li>B-E-G-L-C. Lúcido só na espessa. Desmossomo = espinhoso.</li>
 <li>Melanócito: crista neural, basal. Langerhans: espinhoso. Merkel: basal, tato.</li>
 <li>Sebácea holócrina; écrina merócrina; eretor do pelo = liso.</li>
 <li>Derme: dorso = somito; membros = placa lateral; face = crista neural.</li>
</ul></div>
`};

window.LTXT.gen = {
fonte:'Slides da Profa. Bruna (Aparelho reprodutor I e II — feminino; Sistema reprodutor masculino), Caso Clínico do aparelho reprodutor feminino e Roteiro de Embriologia urogenital (Drive) + Moore Anatomia Orientada para a Clínica 9ª, Moore & Persaud Embriologia 11ª/Embriologia Básica 10ª (cap. 13) e Junqueira 14ª. Alinhado às questões 5, 6, 14, 16 e 17 da N2 2026.',
pre:[
 'De onde sai a artéria testicular e para onde drena a veia testicular esquerda?',
 'Cite as 4 divisões do útero e o que fica na frente, atrás, dos lados e embaixo dele.',
 'Quem separa os cordões testiculares do epitélio superficial da gônada? E o que o ducto de Müller forma na mulher?'
],
html:`
<p>Este capítulo caiu pesado na N2: <b>Q5</b> (artéria testicular), <b>Q6</b> (Bartholin), <b>Q14</b> (embriologia do testículo), <b>D16</b> (útero) e <b>D17</b> (próstata e ureter). A Bruna cobra <b>anatomia com relações</b> (frente, trás, lados, cima, baixo); o Adriano cobra <b>origem embrionária</b> e <b>histologia</b>. Nas discursivas, escreva o <b>nome do órgão</b> ("reto", não "fim do tubo digestório").</p>

<h3>1. Pelve: o "chão" de tudo</h3>
<ul>
 <li><b>Osso do quadril</b> = ílio + ísquio + púbis. Pelve = 2 ossos do quadril + sacro + cóccix.</li>
 <li><b>Pelve maior</b> (falsa, acima da linha terminal, parte do abdome) × <b>pelve menor</b> (verdadeira, abaixo; onde ficam bexiga, reto e órgãos genitais internos).</li>
 <li><b>Pelve feminina × masculina</b>: a feminina é mais larga e rasa, abertura superior arredondada (ginecoide), <b>ângulo subpúbico maior (~90° ou mais)</b>; a masculina é mais estreita e funda, abertura em coração, ângulo subpúbico agudo (~60°). Pegadinha: "ângulo subpúbico menor na mulher" → errado.</li>
 <li><b>Diafragma da pelve</b> = <b>levantador do ânus</b> + isquiococcígeo: é o assoalho que segura os órgãos (enfraqueceu → prolapso).</li>
 <li><b>Períneo</b>: região em losango abaixo do diafragma da pelve; trígono <b>urogenital</b> (frente) + trígono <b>anal</b> (trás). O <b>corpo do períneo</b> é o ponto central onde vários músculos se prendem.</li>
</ul>

<h3>2. Genital masculino: anatomia</h3>
<pre class="dg">
TESTÍCULO (túnica albugínea, septos, lóbulos)
 túbulos seminíferos → túbulos retos → REDE do testículo (mediastino)
   → dúctulos eferentes → EPIDÍDIMO (cabeça, corpo, cauda)
   → DUCTO DEFERENTE (funículo espermático → canal inguinal → pelve,
       cruza POR CIMA do ureter → ampola)
   + VESÍCULA (glândula) SEMINAL → DUCTO EJACULATÓRIO
   → atravessa a PRÓSTATA → abre no colículo seminal (uretra prostática)
URETRA masculina: intramural → PROSTÁTICA → MEMBRANÁCEA (intermédia, mais estreita)
                 → ESPONJOSA (no bulbo e corpo esponjoso; glândulas bulbouretrais abrem aqui)
</pre>
<div class="box fix"><span class="tag">Vasos do testículo (Q5 da N2)</span>
<ul>
 <li><b>Artéria testicular</b>: sai <b>direto da aorta abdominal</b>, logo abaixo das renais (~L2). Motivo: o testículo se forma lá em cima, perto do rim, e desce levando seus vasos.</li>
 <li>Acessórias: <b>artéria do ducto deferente</b> (vesical/ilíaca interna) e <b>cremastérica</b> (epigástrica inferior ← ilíaca externa).</li>
 <li>Veias: <b>plexo pampiniforme</b> (resfria o sangue arterial) → veia testicular: <b>direita → veia cava inferior</b>; <b>esquerda → veia renal esquerda</b> (ângulo reto, por isso a varicocele é mais à esquerda).</li>
 <li>Linfa do <b>testículo → linfonodos lombares</b> (para-aórticos); pele do <b>escroto → inguinais</b>.</li>
 <li>Torção do funículo: testículo alto, dor súbita, <b>sem reflexo cremastérico</b>, Doppler sem fluxo.</li>
</ul></div>
<ul>
 <li><b>Pênis</b>: <b>2 corpos cavernosos</b> (dorsais, ereção) + <b>1 corpo esponjoso</b> (ventral, envolve a uretra, termina na <b>glande</b>). Raiz = ramos (com isquiocavernoso) + bulbo (com bulboesponjoso).</li>
 <li><b>Ereção</b> = <b>parassimpático</b> (nervos pélvicos/esplâncnicos pélvicos) → <b>óxido nítrico</b> → GMPc → vasodilatação; os corpos cheios comprimem as veias e prendem o sangue.</li>
 <li><b>Emissão</b> = <b>simpático</b> (esplâncnicos lombares): contraem deferente, vesículas e próstata, o sêmen chega à uretra prostática.</li>
 <li><b>Ejaculação</b> = reflexo espinal (simpático + somático pelo pudendo): bulboesponjoso e isquiocavernoso contraem; o <b>esfíncter interno da uretra fecha</b> para o sêmen não ir à bexiga.</li>
 <li>Mnemônico (em inglês): <b>"Point and Shoot"</b> — Parassimpático aponta (ereção), Simpático atira (emissão/ejaculação).</li>
</ul>

<div class="box fix"><span class="tag">Próstata (D17 da N2)</span>
<ul>
 <li><b>Onde</b>: pelve menor, <b>abaixo do colo da bexiga</b>, <b>atrás da sínfise púbica</b>, <b>na frente do reto</b>, envolvendo a <b>uretra prostática</b>.</li>
 <li><b>Superior (base)</b>: colo da bexiga (vesículas seminais atrás e acima). <b>Inferior (ápice)</b>: esfíncter externo da uretra/diafragma urogenital. <b>Anterior</b>: sínfise púbica (espaço retropúbico, plexo venoso). <b>Posterior</b>: <b>ampola do reto</b> (fáscia retoprostática) → palpável no toque retal. <b>Lateral</b>: <b>levantadores do ânus</b>.</li>
 <li>Zonas: <b>periférica</b> (a maioria dos cânceres, sentida no toque) × <b>transição</b> (hiperplasia benigna, aperta a uretra → dificuldade para urinar).</li>
 <li><b>Ureter na pelve</b>: entra <b>cruzando os vasos ilíacos</b> (bifurcação da ilíaca comum) → desce pela parede lateral da pelve → perto da bexiga passa <b>por baixo do ducto deferente</b> ("a água passa debaixo da ponte") → entra <b>oblíquo</b> na parede da bexiga (trígono). Obliquidade = válvula contra refluxo.</li>
</ul></div>

<h3>3. Genital masculino: histologia e hormônios</h3>
<ul>
 <li><b>Túbulo seminífero</b>: epitélio <b>germinativo (seminífero)</b> — espermatogônias na base, espermatócitos, espermátides perto da luz — sustentado pelas <b>células de Sertoli</b> (altas, da base à luz).</li>
 <li><b>Sertoli</b>: <b>junções de oclusão</b> entre elas = <b>barreira hematotesticular</b> (esconde as células germinativas do sistema imune); fazem <b>ABP</b> (proteína ligadora de andrógeno), <b>inibina</b> (freia FSH) e, no embrião, <b>hormônio antimülleriano</b>. Respondem ao <b>FSH</b>.</li>
 <li><b>Leydig</b>: no <b>interstício</b> (fora do túbulo), eosinofílicas, fazem <b>testosterona</b> sob <b>LH</b>.</li>
 <li>Eixo: GnRH → FSH + LH. <b>Testosterona freia GnRH/LH</b>; <b>inibina freia FSH</b>.</li>
 <li>Epidídimo: pseudoestratificado com <b>estereocílios</b>. Deferente: luz estreita e <b>muscular muito espessa</b> (3 camadas). Próstata: glândulas tubuloalveolares, estroma <b>fibromuscular</b>, <b>concreções prostáticas</b> (corpos amiláceos) na luz. Vesícula seminal: mucosa muito pregueada, secreção rica em <b>frutose</b>.</li>
</ul>

<h3>4. Genital feminino: anatomia (slides da Bruna + caso clínico)</h3>
<p><b>Vulva (pudendo)</b> = genitália externa: monte do púbis, <b>lábios maiores</b> (pele com pelos), <b>lábios menores</b>, <b>rima do pudendo</b> (fenda entre os lábios maiores), comissuras anterior e posterior, <b>clitóris</b>, <b>vestíbulo</b> (espaço entre os lábios menores, onde abrem a uretra e a vagina), bulbos do vestíbulo e glândulas.</p>
<ul>
 <li><b>Clitóris</b>: raiz (ramos = corpos cavernosos presos ao ramo isquiopúbico) + corpo + <b>glande</b>. <b>Prepúcio</b> (capuz formado pelos lábios menores acima) × <b>frênulo do clitóris</b> (abaixo) × <b>frênulo dos lábios do pudendo</b> (união posterior dos lábios menores, "fúrcula").</li>
 <li><b>Bulbos do vestíbulo</b>: tecido erétil dos lados do óstio vaginal (homólogo ao bulbo do pênis).</li>
 <li><b>Glândulas vestibulares maiores (Bartholin)</b>: <b>posterolaterais ao óstio vaginal</b>, profundas aos bulbos; secretam <b>muco</b> na excitação. Ducto obstruído → cisto; infectado → abscesso (bartholinite: dor ao andar e sentar — Q6 e caso da paciente de 65 anos).</li>
 <li><b>Vestibulares menores</b>: pequenas, espalhadas no vestíbulo. <b>Parauretrais (Skene)</b>: ao lado do <b>óstio da uretra</b> (homólogas da próstata).</li>
 <li>Nervos da vulva: <b>pudendo</b> (S2–S4, maior parte), ilioinguinal e ramo genital do genitofemoral (parte anterior). Artérias: <b>pudenda interna</b> (ilíaca interna) e pudendas externas (femoral). Linfa → <b>inguinais superficiais</b>.</li>
</ul>
<p><b>Vagina</b>: tubo fibromuscular de ~7–9 cm, do colo do útero ao vestíbulo. <b>Fórnices</b> = recessos em volta do colo; o <b>posterior é o mais profundo</b> (o sêmen se acumula ali; e encosta na escavação retouterina). Relações: <b>anterior</b> = bexiga e uretra (por isso a <b>fístula vesicovaginal</b> é a mais comum — parede fina entre elas, lesão por parto, cirurgia ou radioterapia); <b>posterior</b> = reto e escavação retouterina; <b>lateral</b> = levantador do ânus e ureteres.</p>
<pre class="dg">
        TUBA (infundíbulo/fímbrias → AMPOLA → ISTMO → parte uterina)
            \\
   FUNDO ──── acima da entrada das tubas  (cornos = cantos)
   CORPO ──── maior parte
   ISTMO ──── estreitamento (óstio anatômico interno em cima,
              óstio histológico interno embaixo)
   COLO  ──── porção supravaginal + porção vaginal (óstio externo)
                └── VAGINA
Parede: PERIMÉTRIO (seroso) · MIOMÉTRIO (músculo liso) · ENDOMÉTRIO (mucosa)
</pre>
<ul>
 <li><b>Posição normal</b>: <b>anteversão</b> (eixo do colo forma ângulo para a frente com o eixo da vagina) + <b>anteflexão</b> (corpo dobrado para a frente sobre o colo). Retroversão/retroflexão = para trás.</li>
 <li><b>Relações (D16)</b>: anterior = <b>bexiga</b> (escavação vesicouterina); posterior = <b>reto</b> (escavação retouterina = <b>fundo de saco de Douglas</b>, ponto mais baixo do peritônio na mulher); lateral = <b>ligamentos largos</b> com tubas, ovários, <b>artéria uterina passando por cima do ureter</b>; inferior = <b>vagina</b>.</li>
 <li><b>Ligamento largo</b> = dobra dupla de peritônio, dividida em <b>mesométrio</b> (útero), <b>mesossalpinge</b> (tuba), <b>mesovário</b> (ovário). O conjuntivo entre as lâminas = <b>paramétrio</b>.</li>
 <li><b>Sustentação</b> (seguram de verdade): <b>diafragma da pelve</b>, <b>ligamentos transversos do colo (cardinais, Mackenrodt)</b> e uterossacros. <b>Fixação/posição</b>: <b>ligamento redondo</b> (resto do gubernáculo, vai pelo canal inguinal até o lábio maior; mantém a anteversão) e ligamento largo (não sustenta muito).</li>
 <li><b>Ovário</b>: ligamento <b>suspensor do ovário</b> (leva os vasos ováricos) × ligamento <b>útero-ovárico (próprio)</b> (resto do gubernáculo, sem os vasos principais). Artéria ovárica = <b>aorta</b> (igual à testicular).</li>
 <li><b>Artéria uterina</b> (ilíaca interna) cruza <b>por cima</b> do ureter perto do colo: na histerectomia, ligar a uterina sem pegar o ureter.</li>
</ul>
<div class="box clin"><span class="tag">Malformações uterinas (slide da Bruna)</span>Útero <b>didelfo</b> (duplo: os dois ductos de Müller não se fundiram), <b>bicorno</b> (fusão incompleta em cima), <b>septado</b> (fundiram, mas o septo do meio não foi reabsorvido), <b>unicorno</b> (um ducto não se desenvolveu). Todas são falhas dos <b>ductos paramesonéfricos</b>.</div>

<h3>5. Ciclo e hormônios femininos (slides da Bruna)</h3>
<ul>
 <li>Hipotálamo: <b>GnRH</b> → adeno-hipófise: <b>FSH e LH</b> → ovário: <b>estrogênio e progesterona</b>.</li>
 <li><b>Fase folicular</b> (ovário) = <b>fase proliferativa</b> (endométrio): FSH faz o folículo crescer; o folículo produz <b>estradiol</b>, que reconstrói a camada funcional do endométrio.</li>
 <li><b>Pico de LH</b> (~dia 14) → <b>ovulação</b>.</li>
 <li><b>Fase lútea</b> (ovário) = <b>fase secretória</b> (endométrio): o <b>corpo lúteo</b> faz <b>progesterona</b> → glândulas tortuosas com secreção, prepara para implantação; aumenta a temperatura basal; muco cervical espesso.</li>
 <li>Sem gravidez: corpo lúteo regride (vira <b>corpo albicante</b>), progesterona cai → artérias espiraladas contraem → <b>menstruação</b> (descama a camada funcional).</li>
 <li>Estrogênio: caracteres sexuais secundários, osso (freia reabsorção), proliferação do endométrio. Progesterona: secreção do endométrio, mantém a gestação (relaxa o útero), mama.</li>
</ul>

<h3>6. Genital feminino: histologia</h3>
<ul>
 <li><b>Ovário</b>: epitélio superficial (cúbico simples, "germinativo" — nome enganoso: não faz óvulos), <b>túnica albugínea</b>, <b>córtex</b> (folículos) e <b>medula</b> (vasos). Folículos: <b>primordial</b> (oócito + 1 camada de células achatadas) → <b>primário</b> (células cúbicas, zona pelúcida) → <b>secundário/antral</b> (antro com líquido) → <b>maduro (de Graaf)</b>. Depois da ovulação: <b>corpo lúteo</b> → <b>corpo albicante</b>. Teca interna faz andrógeno; a granulosa (sob FSH) converte em estrogênio (aromatase).</li>
 <li><b>Tuba</b>: epitélio cilíndrico simples com células <b>ciliadas</b> e secretoras; mucosa muito pregueada (sobretudo na <b>ampola</b>, onde ocorre a fecundação).</li>
 <li><b>Endométrio</b>: epitélio cilíndrico simples + glândulas tubulares + estroma; camada <b>funcional</b> (descama) e <b>basal</b> (regenera); <b>artérias espiraladas</b> (funcional) e retas (basal). Miométrio: músculo liso que cresce muito na gestação.</li>
 <li><b>Colo</b>: <b>endocérvice</b> = cilíndrico simples mucossecretor; <b>ectocérvice</b> = estratificado pavimentoso não queratinizado; a <b>junção escamocolunar/zona de transformação</b> é onde nasce o câncer de colo (por isso o preventivo coleta ali).</li>
 <li><b>Vagina</b>: estratificado pavimentoso <b>não queratinizado</b>, rico em <b>glicogênio</b> (lactobacilos → pH ácido); <b>sem glândulas</b> (lubrificação vem do colo e das Bartholin).</li>
</ul>

<h3>7. Embriologia das gônadas e ductos (roteiro urogenital)</h3>
<pre class="dg">
MESODERMA INTERMEDIÁRIO → CRISTA UROGENITAL
   ├─ cordão nefrogênico → pronefro (cervical, some) → mesonefro (transitório)
   │                        → metanefro (sacral, rim definitivo)
   └─ crista GONADAL + células germinativas primordiais (vêm do saco vitelino)
          → GÔNADA INDIFERENCIADA (+ ductos de Wolff e de Müller nos dois sexos)

  COM SRY (cromossomo Y)                 SEM SRY
  TESTÍCULO                               OVÁRIO
   Sertoli → AMH → Müller regride          sem AMH → Müller persiste
   Leydig → testosterona → Wolff persiste  sem testosterona → Wolff regride
   testosterona →(5α-redutase)→ DHT
          → genitália externa masculina
</pre>
<div class="box fix"><span class="tag">Testículo em formação (Q14 da N2)</span>Os <b>cordões gonadais</b> entram na <b>medula</b> e viram <b>cordões testiculares</b> → <b>túbulos seminíferos</b>; em direção ao hilo formam <b>túbulos retos</b> e <b>rede testicular</b>, que se liga aos <b>túbulos mesonéfricos</b> (→ dúctulos eferentes). Entre os cordões e o epitélio superficial forma-se a <b>túnica albugínea</b> (conjuntivo denso), que <b>SEPARA</b> os dois. Pegadinhas da questão: "a cápsula preserva a continuidade" (errado), "túbulos ligam direto ao ducto mesonéfrico" (errado: ligam à rede, que liga aos túbulos mesonéfricos), "a cápsula origina túbulos retos e rede" (errado).</div>
<div class="tw"><table>
<tr><th>Primórdio</th><th>Homem</th><th>Mulher</th></tr>
<tr><td>Ducto mesonéfrico (Wolff)</td><td>Epidídimo, <b>ducto deferente</b>, <b>vesícula seminal</b>, ducto ejaculatório</td><td>Regride (restos: epoóforo, cisto de Gartner)</td></tr>
<tr><td>Túbulos mesonéfricos</td><td>Dúctulos eferentes</td><td>Restos (epoóforo, paroóforo)</td></tr>
<tr><td>Ducto paramesonéfrico (Müller)</td><td>Regride (AMH); resto: apêndice do testículo, utrículo prostático</td><td><b>Tubas</b> (parte cranial não fundida), <b>útero e colo</b> (parte caudal fundida), <b>parte superior da vagina</b></td></tr>
<tr><td>Seio urogenital</td><td>Bexiga, uretra, <b>próstata</b>, bulbouretrais</td><td>Bexiga, uretra, <b>parte inferior da vagina</b>, vestíbulo, <b>Bartholin</b>, Skene</td></tr>
<tr><td>Tubérculo genital</td><td>Pênis (glande, corpos)</td><td>Clitóris</td></tr>
<tr><td>Pregas uretrais</td><td>Uretra peniana (fecham ventralmente)</td><td>Lábios menores</td></tr>
<tr><td>Saliências labioescrotais</td><td>Escroto</td><td>Lábios maiores</td></tr>
<tr><td>Gubernáculo</td><td>Ligamento escrotal (puxa o testículo)</td><td>Ligamento útero-ovárico + redondo</td></tr>
</table></div>
<ul>
 <li><b>Descida do testículo</b>: guiada pelo <b>gubernáculo</b>, com o <b>processo vaginal</b> (peritônio) à frente; passa pelo canal inguinal e chega ao escroto no fim da gestação. Processo vaginal aberto → <b>hérnia inguinal indireta</b> ou hidrocele. Testículo que não desceu = <b>criptorquidia</b>.</li>
 <li><b>Hipospádia</b>: pregas uretrais não fecham → óstio da uretra na face ventral do pênis.</li>
 <li><b>Síndrome MRKH</b> (caso do roteiro): <b>sem útero e parte superior da vagina</b>, mas com <b>ovários normais</b> (menstruação ausente, mamas e pelos normais) — porque o ovário vem da crista gonadal e o útero vem do ducto de Müller, origens diferentes. Costuma vir com <b>rim ausente de um lado</b>, porque ductos e rins nascem juntos do mesoderma intermediário.</li>
</ul>

<div class="box trap"><span class="tag">Pegadinhas</span>
<ul>
 <li>"Artéria testicular é ramo da ilíaca interna / pudenda interna" → <b>errado</b>: aorta.</li>
 <li>"Veia testicular esquerda drena na cava inferior" → <b>errado</b>: renal esquerda.</li>
 <li>"Ureter passa por cima do ducto deferente / da artéria uterina" → <b>errado</b>: passa <b>por baixo</b> dos dois.</li>
 <li>"Glândula de Bartholin fica ao lado do óstio da uretra" → <b>errado</b>: essa é Skene. Bartholin = posterolateral ao óstio <b>vaginal</b>.</li>
 <li>"Útero vem do ducto mesonéfrico" → <b>errado</b>: paramesonéfrico (Müller).</li>
 <li>"A genitália externa masculina depende da testosterona" → incompleto: depende da <b>DHT</b>. Os ductos internos (Wolff) dependem da testosterona.</li>
 <li>"O AMH é produzido pelas células de Leydig" → <b>errado</b>: Sertoli.</li>
 <li>"Ereção é simpática" → <b>errado</b>: parassimpática.</li>
 <li>"O ligamento largo é o principal sustentador do útero" → <b>errado</b>: cardinais, uterossacros e assoalho pélvico.</li>
 <li>"Epitélio da vagina é queratinizado e tem glândulas" → <b>errado</b> nas duas partes.</li>
</ul></div>

<h3>Modelos de discursiva</h3>
<div class="box fix"><span class="tag">D16 (N2) — Massa no fundo do útero</span>
<p><b>a)</b> Fundo do útero (acima da entrada das tubas). <b>b)</b> Fundo; corpo (maior parte, com os cornos); istmo (estreitamento entre corpo e colo); colo (porção supravaginal e vaginal, com óstio externo). <b>c)</b> Anterior: bexiga (escavação vesicouterina). Posterior: reto (escavação retouterina/Douglas). Lateral: ligamentos largos com tubas, ovários e vasos uterinos (a artéria uterina cruza por cima do ureter). Inferior: vagina.</p></div>
<div class="box fix"><span class="tag">D17 (N2) — Próstata e ureter</span>
<p><b>a)</b> Pelve menor, abaixo do colo vesical, atrás da sínfise, na frente do reto, envolvendo a uretra prostática. <b>b)</b> Superior: colo da bexiga. Inferior: esfíncter externo/diafragma urogenital. Anterior: sínfise púbica (espaço retropúbico). Posterior: ampola do reto. Lateral: levantadores do ânus. <b>c)</b> Cruza os vasos ilíacos na entrada da pelve, desce pela parede lateral, passa <b>por baixo</b> do ducto deferente e entra obliquamente na bexiga, no trígono.</p></div>
<div class="box fix"><span class="tag">D-extra — Por que a paciente com MRKH tem ovários funcionando sem útero?</span>
<p>Ovário vem da crista gonadal (mesoderma intermediário + células germinativas primordiais); útero, tubas e parte superior da vagina vêm dos ductos paramesonéfricos. A falha atinge só os ductos de Müller, então a produção de estrogênio está normal (mamas e pelos normais), mas não há endométrio para menstruar. A associação com agenesia renal vem da origem comum dos ductos e do sistema urinário no mesoderma intermediário.</p></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Artéria testicular/ovárica = aorta. Veia gonadal E → renal E; D → cava.</li>
 <li>Ureter passa embaixo do deferente e da uterina.</li>
 <li>Próstata: base-bexiga, ápice-esfíncter, frente-sínfise, trás-reto, lados-levantador.</li>
 <li>Útero: fundo, corpo, istmo, colo. Frente bexiga, trás reto (Douglas), lados ligamento largo, baixo vagina.</li>
 <li>Bartholin: posterolateral ao óstio vaginal, muco. Skene: ao lado da uretra.</li>
 <li>Sertoli: barreira, ABP, inibina, AMH (FSH). Leydig: testosterona (LH).</li>
 <li>SRY → testículo. AMH mata Müller; testosterona mantém Wolff; DHT faz genitália externa.</li>
 <li>Wolff → epidídimo, deferente, vesícula. Müller → tuba, útero, colo, vagina superior.</li>
 <li>Albugínea separa cordões do epitélio superficial. Cordões → seminíferos, retos, rede.</li>
 <li>Ereção parassimpática (NO); emissão/ejaculação simpática.</li>
 <li>Folicular = proliferativa (estrogênio). Lútea = secretória (progesterona). Pico de LH = ovulação.</li>
</ul></div>
`};

window.LTXT.endo = {
fonte:'Roteiros MAC II do Drive (Embriologia 7 — pineal e hipófise; Histologia e Embriologia de tireoide, paratireoide e suprarrenal) + Gartner Tratado de Histologia 5ª, Moore & Persaud Embriologia Básica 10ª e Junqueira 14ª. Alinhado às questões 12 e 13 da N2 2026.',
pre:[
 'De onde vem a adeno-hipófise e de onde vem a neuro-hipófise? Onde ficam os corpos dos neurônios que fazem o ADH?',
 'Como fica o epitélio do folículo tireoidiano sob TSH alto? E em repouso?',
 'Cite as 3 zonas do córtex suprarrenal com seu arranjo e hormônio. Qual a origem do córtex e da medula?'
],
html:`
<p>Caíram na N2: <b>Q12</b> (origem dupla da hipófise, em afirmativas I–IV) e <b>Q13</b> (TSH e epitélio folicular, em asserção-razão). O padrão das aulas do Adriano é sempre o mesmo trio: <b>origem embrionária → arquitetura na HE → hormônio</b>. Se você souber a tabela de integração do fim, resolve quase tudo.</p>

<div class="box fix"><span class="tag">Como reconhecer uma glândula endócrina na HE</span>Sem ductos; células em <b>folículos</b> (tireoide), <b>cordões</b> (paratireoide, córtex suprarrenal, adeno-hipófise) ou <b>ninhos</b> (medula suprarrenal); muitos <b>capilares fenestrados/sinusoides</b>. Comece no <b>4×</b> (o padrão identifica o órgão) e só depois vá ao 40× (as células).</div>

<h3>1. Hipófise</h3>
<p>Fica na <b>sela túrcica</b> do esfenoide, abaixo do hipotálamo, ligada a ele pelo <b>infundíbulo</b> (haste). Logo acima fica o <b>quiasma óptico</b> (tumor cresce para cima → perde a visão lateral dos dois lados, hemianopsia bitemporal).</p>
<pre class="dg">
          DIENCÉFALO (assoalho)
               │  INFUNDÍBULO cresce PARA BAIXO (neuroectoderma)
               ▼
   ┌──────────────────────────┐
   │ pars tuberalis (em volta da haste)
   │ ┌───────────┐ ┌────────┐ │
   │ │PARS       │ │PARS    │ │
   │ │DISTALIS   │█│NERVOSA │ │  █ = pars INTERMEDIA (cistos com coloide)
   │ │(anterior) │ │(post.) │ │
   │ └───────────┘ └────────┘ │
   └──────────────────────────┘
               ▲
   BOLSA DE RATHKE sobe do TETO DA BOCA (ectoderma oral/estomodeu)
   e perde a ligação com a boca
</pre>
<div class="tw"><table>
<tr><th></th><th>Adeno-hipófise</th><th>Neuro-hipófise</th></tr>
<tr><td>Origem</td><td><b>Bolsa de Rathke</b> = ectoderma oral (teto do estomodeu), <b>sobe</b></td><td><b>Infundíbulo</b> = neuroectoderma do <b>assoalho do diencéfalo</b>, <b>desce</b></td></tr>
<tr><td>Partes</td><td>Pars <b>distalis</b> (parede anterior da bolsa), <b>intermedia</b> (parede posterior), <b>tuberalis</b></td><td>Pars <b>nervosa</b> + infundíbulo</td></tr>
<tr><td>HE</td><td>Muito celular, cordões + sinusoides</td><td>Clara, fibrilar (parece tecido nervoso)</td></tr>
<tr><td>Células</td><td><b>Acidófilas</b> (GH, prolactina) · <b>Basófilas</b> (TSH, FSH, LH, ACTH) · <b>Cromófobas</b></td><td><b>Axônios amielínicos</b> + <b>pituícitos</b> (glia) + <b>corpos de Herring</b> (dilatações eosinofílicas com hormônio)</td></tr>
<tr><td>Produz?</td><td>Sim, sintetiza</td><td><b>Não sintetiza</b>: só guarda e libera <b>ADH e ocitocina</b> feitos nos núcleos <b>supraóptico e paraventricular</b> do hipotálamo</td></tr>
<tr><td>Controle</td><td><b>Sistema porta hipotálamo-hipofisário</b> (hormônios liberadores pelo sangue)</td><td><b>Trato hipotálamo-hipofisário</b> (axônios)</td></tr>
</table></div>
<p class="muted">Mnemônico das basófilas: <b>"B-FLAT"</b> — Basófilas = FSH, LH, ACTH, TSH. Acidófilas = GH e prolactina.</p>
<div class="box trap"><span class="tag">Por que a Q12 tinha I e III certas</span>
<ul>
 <li>II falsa: o infundíbulo é projeção <b>descendente</b> (para baixo), não "ascendente". Quem sobe é a bolsa de Rathke.</li>
 <li>IV falsa: na neuro-hipófise <b>não há corpos celulares de neurônios</b> — só axônios; os corpos estão no hipotálamo.</li>
 <li>Outras: "neuro-hipófise sintetiza ADH" (errado); "pars intermedia vem do diencéfalo" (errado, vem da bolsa de Rathke); "é possível dizer qual célula faz GH só pela HE" (errado, precisa de imuno-histoquímica).</li>
</ul></div>
<ul>
 <li>Restos da bolsa de Rathke → <b>craniofaringioma</b> (massa acima da sela que aperta o quiasma).</li>
 <li>Caso do roteiro: adeno-hipófise pequena (hipoplasia) com neuro normal → falta GH (baixa estatura), LH/FSH (puberdade atrasada) e TSH (T4 baixo). A neuro fica normal porque tem <b>outra origem</b>.</li>
 <li><b>Pineal</b>: neuroectoderma do <b>teto</b> do diencéfalo (epitálamo); <b>pinealócitos</b> fazem <b>melatonina</b> à noite; células intersticiais (glia); <b>areia cerebral</b> (calcificações, aumentam com a idade). Origem diferente da adeno-hipófise.</li>
</ul>

<h3>2. Tireoide</h3>
<p><b>Anatomia</b>: lobos D e E ao lado da laringe e traqueia, <b>istmo na frente do 2º–4º anéis traqueais</b>; às vezes <b>lobo piramidal</b> subindo do istmo (resto do ducto tireoglosso). Paratireoides na face <b>posterior</b> dos lobos.</p>
<pre class="dg">
FORAME CEGO da língua (endoderma do assoalho da faringe, ~24º dia — 1ª endócrina)
   │ divertículo tireoidiano desce na frente da faringe
   │ preso pelo DUCTO TIREOGLOSSO (depois some; resto = lobo piramidal)
   ▼
 2 lobos + istmo, na frente da traqueia (~7ª semana)
 + CORPO ULTIMOBRANQUIAL (4ª bolsa, células da CRISTA NEURAL) → células C
 folículos e coloide ~10ª–11ª semana
</pre>
<ul>
 <li><b>Cisto do ducto tireoglosso</b>: caroço na <b>linha média</b> do pescoço que <b>sobe ao engolir e ao pôr a língua para fora</b>. <b>Tireoide lingual</b>: não desceu (causa de hipotireoidismo congênito).</li>
 <li><b>Histologia</b>: cápsula + septos; <b>folículos</b> (unidade funcional) de células foliculares em epitélio simples, cheios de <b>coloide</b> eosinofílico (tireoglobulina); <b>células C (parafoliculares)</b> maiores e claras, na base do epitélio ou entre folículos (<b>calcitonina</b>, baixa o cálcio); capilares fenestrados entre os folículos.</li>
 <li>É a <b>única endócrina que guarda o produto fora da célula</b> (no coloide).</li>
</ul>
<div class="box fix"><span class="tag">Forma acompanha a função (Q13 da N2)</span>
<div class="tw"><table>
<tr><th></th><th>Repouso</th><th>Estimulada (TSH alto, Graves)</th></tr>
<tr><td>Epitélio</td><td>Pavimentoso a cúbico (baixo)</td><td>Cúbico a <b>colunar</b> (alto)</td></tr>
<tr><td>Coloide</td><td>Abundante, folículo grande</td><td>Escasso, pálido, com <b>vacúolos de reabsorção</b> na periferia</td></tr>
</table></div>
O <b>TSH</b> vem das células <b>basófilas</b> (tireotrofos) e se liga ao receptor na <b>membrana basolateral</b> (lado do sangue) → AMPc → mais captação de iodo, síntese de tireoglobulina e reabsorção do coloide → libera T3/T4. Logo, na asserção-razão: <b>I e II verdadeiras e a II justifica a I</b>.<br>
<b>Hipotireoidismo primário</b> (caso da Q13): a tireoide falha → T3/T4 baixos → tira o freio → <b>TSH alto</b>. Cansaço, frio, ganho de peso. <b>Graves</b>: anticorpo (TRAb) estimula o receptor de TSH → T3/T4 altos, <b>TSH suprimido</b>, folículos com epitélio colunar.</div>

<h3>3. Paratireoides</h3>
<pre class="dg">
3ª BOLSA: dorsal → paratireoide INFERIOR · ventral → TIMO (arrasta a paratireoide para baixo)
4ª BOLSA: dorsal → paratireoide SUPERIOR · ventral → corpo ultimobranquial (células C)
→ a que nasce MAIS ALTO (3ª) termina MAIS BAIXO
</pre>
<ul>
 <li><b>Histologia</b>: cápsula fina; cordões densos <b>sem folículos e sem coloide</b>; <b>células principais</b> (pequenas, muitas, fazem <b>PTH</b>); <b>células oxífilas</b> (grandes, muito rosadas por mitocôndrias, aparecem depois dos 5–7 anos); <b>adipócitos</b> que aumentam com a idade.</li>
 <li><b>PTH sobe o cálcio</b>: tira cálcio do osso, segura cálcio no rim, joga <b>fosfato</b> fora na urina, ativa vitamina D. A calcitonina faz o contrário. Nenhum dos dois depende da hipófise.</li>
 <li>Tireoidectomia que lesa/retira paratireoides → <b>cálcio baixo</b>: formigamento em volta da boca e nas mãos (caso do roteiro de Graves).</li>
 <li><b>DiGeorge</b> (22q11): 3ª e 4ª bolsas falham → sem paratireoide (cálcio baixo, fósforo alto, PTH baixo) + sem timo (linfócitos T baixos) + defeito cardíaco. Tireoide folicular normal (vem do assoalho da faringe, não das bolsas). Cortisol normal (suprarrenal tem outra origem).</li>
</ul>

<h3>4. Suprarrenal</h3>
<p><b>Anatomia</b>: retroperitoneal, sobre o polo superior do rim; <b>direita piramidal</b>, <b>esquerda semilunar</b>. Veia suprarrenal <b>direita → cava inferior</b>; <b>esquerda → renal esquerda</b> (mesmo padrão da gonadal).</p>
<pre class="dg">
CÁPSULA (conjuntivo denso)
 ZONA GLOMERULOSA  fina, GRUPOS ARQUEADOS, núcleos escuros → ALDOSTERONA (sal)
 ZONA FASCICULADA  MAIS ESPESSA, CORDÕES RETOS, ESPONGIÓCITOS claros → CORTISOL (açúcar)
 ZONA RETICULADA   CORDÕES EM REDE, rosadas, lipofuscina → ANDRÓGENOS/DHEA (sexo)
 MEDULA            ninhos de CROMAFINS (lilás, granulares) + veias calibrosas
                   → ADRENALINA e NORADRENALINA
"Sal, Açúcar, Sexo" — e o sangue corre da cápsula para a medula
</pre>
<ul>
 <li><b>Espongiócitos</b> parecem "vazios" porque as gotas de lipídio (colesterol, matéria-prima dos esteroides) <b>são dissolvidas no processamento</b>. Diferem de adipócito: muitos vacúolos pequenos e núcleo central × um vacúolo e núcleo na borda.</li>
 <li><b>Origem dupla</b>: <b>córtex = mesoderma</b> (epitélio celômico/mesotélio da parede posterior, perto da gônada) → esteroides. <b>Medula = crista neural</b> → catecolaminas. Células <b>cromafins</b> = <b>neurônios simpáticos pós-ganglionares modificados, sem axônio</b>, estimulados por fibras <b>pré-ganglionares</b>; liberam direto no sangue.</li>
 <li>Feto: <b>córtex fetal</b> enorme (glândula 10–20× maior proporcionalmente), regride após o nascimento. Glomerulosa e fasciculada já existem ao nascer; <b>reticulada só por volta dos 3 anos</b>.</li>
 <li>Controle: <b>ACTH</b> (basófila) → fasciculada e reticulada; <b>renina-angiotensina e potássio</b> → glomerulosa (não depende principalmente do ACTH); <b>simpático</b> → medula. O cortisol que desce do córtex ajuda a medula a transformar noradrenalina em <b>adrenalina</b>.</li>
 <li><b>Hiperplasia adrenal congênita</b> (falta de 21-hidroxilase): sem cortisol → ACTH sobe → córtex cresce e faz andrógeno demais → genitália de feto feminino masculinizada.</li>
 <li>Tumor da medula (feocromocitoma): excesso de adrenalina → taquicardia, suor, pressão alta (metanefrinas altas).</li>
</ul>

<div class="box trap"><span class="tag">Armadilhas de lâmina (roteiro)</span>
<ul>
 <li>Tireoide × paratireoide no mesmo corte: paratireoide = <b>sem folículos</b>, cápsula própria, adipócitos.</li>
 <li>Coloide rachado/retraído = artefato; vacúolo de reabsorção fica na <b>periferia</b>.</li>
 <li>Reticulada × medula: reticulada é <b>rosada</b> com lipofuscina; medula é <b>lilás</b>, granular, com veias grandes.</li>
 <li>Paratireoide × timo/linfonodo: paratireoide não tem Hassall nem folículo linfoide.</li>
 <li>"Células C vêm do endoderma do assoalho da faringe" → <b>errado</b>: crista neural, via corpo ultimobranquial (4ª bolsa).</li>
 <li>"Córtex e medula têm a mesma origem" → <b>errado</b>.</li>
 <li>"A zona glomerulosa é a mais espessa" → <b>errado</b>: fasciculada.</li>
</ul></div>

<div class="box emb"><span class="tag">Tabela de integração (cola de véspera)</span>
<div class="tw"><table>
<tr><th>Estrutura</th><th>Origem</th><th>HE</th><th>Hormônio</th></tr>
<tr><td>Adeno-hipófise</td><td>Ectoderma oral (Rathke)</td><td>Cordões: acidófilas, basófilas, cromófobas</td><td>GH, PRL / TSH, FSH, LH, ACTH</td></tr>
<tr><td>Neuro-hipófise</td><td>Neuroectoderma (diencéfalo)</td><td>Axônios, pituícitos, Herring</td><td>Libera ADH e ocitocina</td></tr>
<tr><td>Pineal</td><td>Neuroectoderma (teto do diencéfalo)</td><td>Pinealócitos, areia cerebral</td><td>Melatonina</td></tr>
<tr><td>Tireoide folicular</td><td>Endoderma (forame cego)</td><td>Folículos + coloide</td><td>T3, T4</td></tr>
<tr><td>Células C</td><td>Crista neural (corpo ultimobranquial)</td><td>Claras, entre folículos</td><td>Calcitonina</td></tr>
<tr><td>Paratireoide inf./sup.</td><td>Endoderma 3ª / 4ª bolsa</td><td>Cordões, principais + oxífilas, gordura</td><td>PTH</td></tr>
<tr><td>Córtex suprarrenal</td><td>Mesoderma (epitélio celômico)</td><td>Glomerulosa / fasciculada / reticulada</td><td>Aldosterona / cortisol / andrógenos</td></tr>
<tr><td>Medula suprarrenal</td><td>Crista neural</td><td>Cromafins, veias grandes</td><td>Adrenalina, noradrenalina</td></tr>
</table></div></div>

<h3>Modelos de discursiva</h3>
<div class="box fix"><span class="tag">D1 — Explique por que adeno e neuro-hipófise são histologicamente diferentes</span>
<p>Têm origens diferentes. A adeno-hipófise vem da <b>bolsa de Rathke</b> (ectoderma do teto da boca primitiva), que sobe e perde a ligação com a boca; por isso é um <b>epitélio glandular</b> em cordões com sinusoides, com acidófilas (GH, prolactina), basófilas (TSH, FSH, LH, ACTH) e cromófobas, e <b>sintetiza</b> hormônios sob controle do sistema porta. A neuro-hipófise vem do <b>infundíbulo</b>, projeção descendente do assoalho do diencéfalo; por isso é <b>tecido nervoso</b>: axônios amielínicos de neurônios dos núcleos supraóptico e paraventricular, pituícitos e corpos de Herring. Ela <b>não sintetiza</b>: armazena e libera ADH e ocitocina.</p></div>
<div class="box fix"><span class="tag">D2 — Paciente com Graves operada tem formigamento e cálcio baixo. Explique pela histologia e embriologia.</span>
<p>Na Graves, o anticorpo estimula o receptor de TSH: folículos pequenos, epitélio <b>colunar</b>, coloide escasso com vacúolos de reabsorção. Na peça havia um nódulo <b>sem folículos</b>, em cordões com adipócitos e células oxífilas = <b>paratireoide</b> retirada junto. As paratireoides (3ª e 4ª bolsas) ficam na face posterior da tireoide, por isso são lesadas na cirurgia. Sem <b>PTH</b>, cai a liberação de cálcio do osso e a reabsorção renal → hipocalcemia → formigamento.</p></div>
<div class="box fix"><span class="tag">D3 — Descreva as camadas da suprarrenal da cápsula para o centro</span>
<p>Cápsula de conjuntivo denso → <b>glomerulosa</b> (grupos arqueados, aldosterona) → <b>fasciculada</b> (a mais espessa, cordões retos de espongiócitos vacuolizados, cortisol) → <b>reticulada</b> (cordões em rede, células rosadas com lipofuscina, andrógenos) → <b>medula</b> (células cromafins em ninhos e veias calibrosas, adrenalina/noradrenalina). Córtex vem do mesoderma (esteroides); medula vem da crista neural (catecolaminas).</p></div>

<div class="box clin"><span class="tag">Notas racionais sugeridas</span>
<ul>
 <li>Rathke sobe (ectoderma oral) → adeno. Infundíbulo desce (diencéfalo) → neuro.</li>
 <li>Neuro: axônio + pituícito + Herring; corpo do neurônio no hipotálamo.</li>
 <li>Acidófilas: GH, PRL. Basófilas: B-FLAT.</li>
 <li>Tireoide: forame cego, ducto tireoglosso, lobo piramidal. Células C: crista neural.</li>
 <li>TSH alto → epitélio colunar, pouco coloide. Repouso → baixo, muito coloide.</li>
 <li>Receptor de TSH: membrana basolateral.</li>
 <li>3ª bolsa: paratireoide inferior + timo. 4ª: superior + células C.</li>
 <li>PTH sobe cálcio, joga fosfato fora. Calcitonina baixa cálcio.</li>
 <li>Suprarrenal: G-F-R = sal, açúcar, sexo. Fasciculada a mais grossa.</li>
 <li>Córtex mesoderma; medula crista neural (cromafins = pós-ganglionar modificado).</li>
</ul></div>
`};
