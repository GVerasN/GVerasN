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
fonte:'Sem material do professor para a N1 até agora: o capítulo é <span class="cg">CG</span>, com a base clássica de embriologia (Moore e Langman) e o roteiro da questão 15 da N1, que valeu 1,0 ponto sozinha. Quando chegar o material da N1, confiro e ajusto.',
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
