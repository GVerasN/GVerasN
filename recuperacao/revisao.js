/* Revisão N3 do Prof. Adriano Rios (Apostila de Estudo MAC II — Prova Integrada).
   Cada seção tem: id, título, capítulos onde aparece (chaps) e o conteúdo adaptado para o ciclo básico.
   As "stars" são expressões procuradas no texto dos capítulos: o trecho que bate ganha ★. */
window.REV = (function(){
var S = [];
function sec(o){S.push(o)}

sec({id:'cor1', sis:'Cardiovascular', t:'Irrigação coronariana: quem irriga o quê', chaps:['cor','fisiocv'], html:`
<div class="tw"><table>
<tr><th>Artéria</th><th>Território</th><th>Infarto aparece no ECG em</th></tr>
<tr><td>Coronária direita (CD)</td><td>Átrio e ventrículo direitos; <b>nó SA (≈60%)</b>; <b>nó AV (≈80–90%</b>, na dominância direita); <b>parede inferior do VE</b> e terço posterior do septo (pela interventricular posterior)</td><td><b>DII, DIII, aVF</b> (inferior). Bradicardia e bloqueio AV são comuns</td></tr>
<tr><td>Interventricular anterior (IVA, "descendente anterior") — ramo da <b>coronária esquerda</b></td><td><b>Parede anterior do VE, ápice, 2/3 anteriores do septo</b> (ramos septais, por onde passam os ramos do feixe de His)</td><td><b>V1–V4</b> (anterior/anterosseptal)</td></tr>
<tr><td>Circunflexa — ramo da coronária esquerda</td><td><b>Parede lateral do VE</b>; átrio esquerdo; na dominância esquerda dá a interventricular posterior</td><td><b>DI, aVL, V5–V6</b> (lateral)</td></tr>
</table></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Infarto</b> = morte de um pedaço do músculo do coração porque a artéria que o alimenta entupiu. O <b>ECG</b> (eletrocardiograma) registra a eletricidade do coração por várias "janelas" chamadas <b>derivações</b>: DII, DIII e aVF olham a parede de <b>baixo</b> (inferior); V1–V4 olham a parede da <b>frente</b>; DI, aVL, V5–V6 olham a parede do <b>lado</b>. "Supradesnivelamento de ST" é o sinal de infarto acontecendo naquela parede. <b>Bloqueio AV</b> = o estímulo não passa direito dos átrios para os ventrículos (coração lento). <b>Bloqueio de ramo</b> = um dos ramos do feixe de His parou de conduzir.</div>
<ul>
 <li><b>Dominância</b> = quem dá a <b>interventricular posterior</b>. Em ≈70–80% é a coronária direita (dominância direita).</li>
 <li>O <b>ramo do nó AV</b> nasce perto da <b>crux cordis</b> (o "cruzamento" na face de trás do coração), da artéria dominante → por isso <b>infarto inferior + bloqueio AV</b> andam juntos.</li>
</ul>`,
stars:['coronária direita','interventricular (anterior|posterior)','circunflexa','dominância','crux']});

sec({id:'cor2', sis:'Cardiovascular', t:'Sistema de condução', chaps:['cor','fisiocv'], html:`
<ul>
 <li><b>Nó sinoatrial (SA)</b>: parede do <b>átrio direito</b>, junto à desembocadura da <b>veia cava superior</b> (sulco terminal). É o <b>marca-passo</b> porque tem a <b>maior frequência de despolarização espontânea</b>.</li>
 <li><b>Nó atrioventricular (AV)</b>: no septo interatrial, no <b>trígono de Koch</b>. <b>Atrasa</b> o impulso para os ventrículos encherem.</li>
 <li><b>Feixe de His → ramos direito e esquerdo → fibras de Purkinje</b>: células musculares cardíacas modificadas, <b>maiores, mais claras (glicogênio), poucas miofibrilas</b>; conduzem rápido, mas <b>não comandam o ritmo</b>.</li>
</ul>
<div class="box trap"><span class="tag">Pegadinhas que o Adriano listou</span><ul>
 <li>Nó SA <b>não</b> fica no septo interventricular.</li>
 <li>Fibras de Purkinje <b>não</b> são o marca-passo dominante.</li>
 <li>Nenhuma artéria irriga "<b>exclusivamente</b>" o feixe de His: ele recebe do ramo do nó AV e de ramos septais da IVA.</li>
</ul></div>`,
stars:['nó sinoatrial','nó SA','marca-passo','nó atrioventricular','nó AV','Koch','feixe de His','Purkinje']});

sec({id:'cor3', sis:'Cardiovascular', t:'Embriologia cardíaca: as malformações que caem', chaps:['cor','fetal','vasos'], html:`
<div class="box clin"><span class="tag">Em português simples</span>O coração começa como um tubo, e a <b>saída</b> dele (o "cone" e o "tronco arterioso") é dividida em aorta e tronco pulmonar por um septo que cresce <b>em espiral</b>. Se esse septo erra, o sangue sai pelo vaso errado. <b>Cianose</b> = pele arroxeada porque sangue pobre em oxigênio está indo para o corpo. <b>Shunt</b> = desvio de sangue de um lado para o outro por um buraco. <b>CIV/CIA</b> = buraco entre os ventrículos / entre os átrios. <b>Acianótica</b> = não deixa roxo (o sangue desviado é o já oxigenado, da esquerda para a direita).</div>
<div class="tw"><table>
<tr><th>Malformação</th><th>Erro embriológico</th><th>Como reconhecer</th></tr>
<tr><td>Tetralogia de Fallot</td><td><b>Desvio anterossuperior do septo conotruncal</b> (infundibular) → divisão desigual do cone</td><td>4 achados: <b>estenose pulmonar infundibular + CIV + aorta cavalgante + hipertrofia do VD</b>; crises de cianose; a criança <b>agacha</b> (aperta as artérias das pernas, sobe a resistência do corpo e mais sangue vai ao pulmão)</td></tr>
<tr><td>Transposição das grandes artérias</td><td><b>Septo aorticopulmonar cresce reto, sem espiralar</b></td><td>Aorta sai do VD e tronco pulmonar do VE; cianose grave nas primeiras horas; vida depende de forame oval, CIV ou canal arterial abertos</td></tr>
<tr><td>Persistência do tronco arterioso</td><td>Septo conotruncal <b>não se forma</b></td><td>Um único vaso sai do coração, sempre com CIV</td></tr>
<tr><td>CIA tipo ostium secundum</td><td>Septo primum muito reabsorvido ou septo secundum curto</td><td>Shunt esquerda → direita; acianótica</td></tr>
<tr><td>CIA tipo ostium primum</td><td>Septo primum <b>não se une aos coxins endocárdicos</b></td><td>Defeito do septo atrioventricular; comum na síndrome de Down</td></tr>
<tr><td>Persistência do canal arterial</td><td>Ducto arterioso (<b>6ª artéria do arco faríngeo esquerdo</b>) não fecha</td><td>Sopro contínuo "em maquinaria"; prematuros</td></tr>
</table></div>
<div class="box fix"><span class="tag">Para memorizar</span><ul>
 <li>Septo conotruncal e septo aorticopulmonar recebem células da <b>crista neural</b> → defeitos conotruncais vêm junto com alterações de face e de timo (<b>DiGeorge</b>).</li>
 <li>Arcos aórticos: <b>4º → arco da aorta</b> (à esquerda) e parte da subclávia direita; <b>6º → artérias pulmonares e ducto arterioso</b>.</li>
 <li><b>Septo reto = transposição · septo desviado = Fallot · septo ausente = tronco arterioso.</b></li>
 <li>Prostaglandina E1 (no caso da transposição) é um remédio que <b>mantém o canal arterial aberto</b>, para o sangue continuar se misturando.</li>
</ul></div>`,
stars:['Fallot','transposição','persistência do tronco','conotruncal','aorticopulmonar','ostium','septum primum','septo primum','septum secundum','septo secundum','4º arco','6º arco','ducto arterioso','canal arterial']});

sec({id:'cor4', sis:'Cardiovascular', t:'Pericárdio e tamponamento cardíaco', chaps:['cor'], html:`
<ul>
 <li><b>Pericárdio fibroso</b>: externo, conjuntivo denso, <b>pouco distensível</b>, preso ao <b>centro tendíneo do diafragma</b> e aos grandes vasos.</li>
 <li><b>Pericárdio seroso</b>: <b>lâmina parietal</b> (forra o fibroso) e <b>lâmina visceral = epicárdio</b> (colada no miocárdio). Ambas são <b>mesotélio</b>.</li>
 <li><b>Cavidade pericárdica</b>: entre parietal e visceral; é onde o sangue se acumula (hemopericárdio).</li>
 <li>Embriologia: <b>parietal ← mesoderma somático</b>; <b>visceral (epicárdio) ← mesoderma esplâncnico (pró-epicárdio)</b>.</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Tamponamento</b> = líquido ou sangue enche o saco do pericárdio e <b>aperta o coração por fora</b>, que não consegue encher. <b>Turgência jugular</b> = veias do pescoço estufadas. <b>Bulhas abafadas</b> = sons do coração baixinhos no estetoscópio. <b>Pericardiocentese</b> = tirar o líquido com uma agulha.</div>
<pre class="dg">pericárdio fibroso RÍGIDO → pouco volume agudo já sobe muito a pressão
→ câmaras DIREITAS (parede fina) colapsam na diástole
→ ↓ enchimento → ↓ volume diastólico final → ↓ estiramento
→ FRANK-STARLING: ↓ força → ↓ volume sistólico → ↓ DÉBITO CARDÍACO</pre>
<ul>
 <li><b>Tríade de Beck</b>: <b>hipotensão</b> (débito baixo) + <b>turgência jugular</b> (sangue represado nas veias) + <b>bulhas abafadas</b> (líquido entre o coração e a parede).</li>
 <li><b>Pulso paradoxal</b>: na inspiração o VD enche mais, o <b>septo empurra para a esquerda</b> e o VE enche menos → a pressão cai na inspiração.</li>
 <li><b>Pericardiocentese subxifoide</b>: ângulo entre o processo xifoide e a margem costal esquerda, agulha a <b>30–45° em direção ao ombro esquerdo</b>. Camadas: pele → tela subcutânea → bainha do reto/parede → junto ao diafragma → pericárdio fibroso → lâmina parietal → cavidade. <b>Evita pleura, pulmão e artérias torácicas internas.</b></li>
</ul>`,
stars:['pericárdio fibroso','lâmina parietal','lâmina visceral','epicárdio','cavidade pericárdica','tamponamento','Beck','Frank']});

sec({id:'cor5', sis:'Cardiovascular', t:'Barorreflexo (e choque hemorrágico)', chaps:['fisiocv'], html:`
<div class="box clin"><span class="tag">Em português simples</span><b>Choque hemorrágico</b> = perdeu tanto sangue que a pressão cai e os órgãos recebem pouco sangue. O corpo reage em <b>segundos</b> com o barorreflexo (nervos) e em <b>minutos a horas</b> com o SRAA (hormônios do rim).</div>
<div class="tw"><table>
<tr><th>Etapa</th><th>O que acontece</th></tr>
<tr><td>Receptores</td><td>Mecanorreceptores de estiramento no <b>seio carotídeo</b> e no <b>arco da aorta</b></td></tr>
<tr><td>Aferências</td><td>Seio carotídeo → nervo do seio carotídeo → <b>glossofaríngeo (IX)</b>; arco aórtico → <b>vago (X)</b>; ambos para o <b>núcleo do trato solitário</b> (bulbo)</td></tr>
<tr><td>Queda da PA</td><td>Menos estiramento → <b>menos disparos</b> → menor atividade vagal e <b>maior atividade simpática</b></td></tr>
<tr><td>Coração</td><td><b>β₁</b>: ↑ frequência e ↑ contratilidade</td></tr>
<tr><td>Vasos</td><td><b>α₁</b>: vasoconstrição das arteríolas (↑ resistência; palidez, extremidades frias) e das veias (↑ retorno venoso)</td></tr>
<tr><td>Rim</td><td><b>β₁ nas células justaglomerulares</b> → libera <b>renina</b></td></tr>
</table></div>
<div class="box trap"><span class="tag">Não confunda</span><ul>
 <li><b>Barorreceptores</b> (pressão) = <b>seio</b> carotídeo. <b>Quimiorreceptores</b> (O₂, CO₂, pH) = <b>corpo (glomo)</b> carotídeo.</li>
 <li>Na hipotensão os barorreceptores <b>diminuem</b> (não aumentam) a frequência de disparo.</li>
 <li>Aldosterona é lenta e age no rim: não causa taquicardia imediata.</li>
</ul></div>`,
stars:['barorre','seio carot','arco aórtico','trato solitário','glossofaríngeo','quimiorrecep','corpo carot','β1','β₁','α1','α₁']});

sec({id:'resp1', sis:'Respiratório', t:'Desenvolvimento pulmonar e surfactante', chaps:['resp'], html:`
<div class="tw"><table>
<tr><th>Fase</th><th>Período</th><th>Marco</th></tr>
<tr><td>Embrionária</td><td>4ª–7ª semana</td><td>Divertículo respiratório (<b>endoderma do intestino anterior</b>); septo traqueoesofágico</td></tr>
<tr><td>Pseudoglandular</td><td>5ª–17ª semana</td><td>Ramificação até bronquíolos terminais; <b>sem troca gasosa</b></td></tr>
<tr><td>Canalicular</td><td>16ª–25ª semana</td><td>Bronquíolos respiratórios, vascularização; <b>surgem pneumócitos tipo II</b> e o surfactante <b>começa</b></td></tr>
<tr><td>Sacular</td><td>24ª semana – nascimento</td><td>Sáculos terminais, barreira fina; <b>sobrevivência possível com suporte</b></td></tr>
<tr><td>Alveolar</td><td>Fim da gestação – ≈8 anos</td><td>Alvéolos maduros; <b>a maioria se forma após o nascimento</b></td></tr>
</table></div>
<ul>
 <li>Surfactante: feito pelos <b>pneumócitos tipo II</b>, guardado nos <b>corpos lamelares</b>; quantidade suficiente só com <b>32–34 semanas</b>.</li>
 <li>Reduz a <b>tensão superficial</b>. <b>Lei de Laplace: P = 2T/r</b> — sem surfactante, os alvéolos pequenos (r pequeno → P grande) <b>colapsam</b> no fim da expiração (<b>atelectasia</b>).</li>
 <li>Consequência: complacência baixa, mais trabalho para respirar (gemência, tiragem, batimento de asas do nariz).</li>
 <li><b>Corticoide antenatal</b> (remédio dado à gestante antes de um parto prematuro) acelera a maturação dos pneumócitos II e a produção de surfactante.</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Complacência</b> = facilidade de o pulmão encher (pulmão "duro" = complacência baixa). <b>Tiragem</b> = a pele entre as costelas afunda a cada respiração, sinal de esforço. <b>Gemência</b> = gemido na expiração, o bebê tentando manter o alvéolo aberto.</div>`,
stars:['surfactant','pneumócito','canalicular','sacular','sacos terminais','pseudoglandular','fase alveolar','Alveolar','divertículo respiratório','traqueoesofágic','Laplace']});

sec({id:'resp2', sis:'Respiratório', t:'Árvore brônquica, asma e controle autonômico', chaps:['resp'], html:`
<div class="tw"><table>
<tr><th>Característica</th><th>Brônquio</th><th>Bronquíolo</th></tr>
<tr><td>Epitélio</td><td>Pseudoestratificado cilíndrico ciliado com caliciformes</td><td>Cilíndrico simples ciliado → cúbico simples; <b>células clube (Clara)</b></td></tr>
<tr><td>Cartilagem</td><td>Placas de cartilagem hialina</td><td><b>Ausente</b></td></tr>
<tr><td>Glândulas</td><td>Seromucosas na submucosa</td><td><b>Ausentes</b></td></tr>
<tr><td>Músculo liso</td><td>Feixes espiralados</td><td>Proporcionalmente <b>mais desenvolvido</b></td></tr>
<tr><td>Broncoconstrição</td><td>Calibre mantido pela cartilagem</td><td>Grande redução do calibre: <b>resistência ∝ 1/r⁴ (Poiseuille)</b></td></tr>
</table></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Asma</b> = as vias aéreas pequenas ficam inflamadas e o músculo liso delas aperta (broncoespasmo), com muco e inchaço. O ar entra, mas tem dificuldade de <b>sair</b>. <b>Sibilos</b> = chiado. <b>VEF₁</b> = quanto ar a pessoa consegue soprar no 1º segundo (cai na asma). <b>Salbutamol</b> = "bombinha" que <b>abre</b> o brônquio estimulando β₂. <b>Ipratrópio/tiotrópio</b> = remédios que <b>bloqueiam</b> o receptor muscarínico da acetilcolina.</div>
<p><b>Por que a asma é expiratória</b></p>
<ul>
 <li>Inspiração: pressão intrapleural mais negativa <b>puxa</b> as vias aéreas, que alargam.</li>
 <li>Expiração forçada: pressão intrapleural sobe (pode ficar positiva) e <b>comprime as vias sem cartilagem</b> (<b>compressão dinâmica</b>).</li>
 <li>Somando broncoconstrição + edema + muco: fechamento precoce, <b>aprisionamento de ar</b>, expiração prolongada, sibilos, ↓ VEF₁.</li>
</ul>
<div class="tw"><table>
<tr><th>Divisão</th><th>Neurotransmissor / receptor</th><th>Efeito</th></tr>
<tr><td>Parassimpático (vago)</td><td><b>Acetilcolina → muscarínico M3</b> (Gq, ↑ Ca²⁺)</td><td><b>Broncoconstrição</b> e ↑ muco</td></tr>
<tr><td>Simpático</td><td>Pouca inervação direta; <b>adrenalina circulante → β₂</b> (Gs → ↑ AMPc → PKA)</td><td><b>Broncodilatação</b></td></tr>
<tr><td>Remédios</td><td>Salbutamol = agonista β₂; ipratrópio/tiotrópio = antagonista muscarínico</td><td>Ambos broncodilatam</td></tr>
</table></div>
<div class="box trap"><span class="tag">Pegadinhas</span><ul>
 <li>Receptor do músculo liso brônquico é <b>β₂</b>, não β₁ (β₁ = coração e células justaglomerulares).</li>
 <li>Receptor <b>nicotínico</b> é da placa motora e dos gânglios, <b>não</b> do músculo liso.</li>
 <li>Melhora do VEF₁ após broncodilatador = <b>obstrução reversível</b>, típica da asma.</li>
</ul></div>`,
stars:['bronquíolo','clube','Clara','cartilagem','seromucosa','Poiseuille','M3','β2','β₂','acetilcolina','intrapleural','asma','compressão dinâmica']});

sec({id:'pesc1', sis:'Pescoço e mediastino', t:'Bolsas faríngeas e timo', chaps:['cp','tecidos','endo'], html:`
<div class="tw"><table>
<tr><th>Bolsa (endoderma)</th><th>Derivados</th></tr>
<tr><td>1ª</td><td>Cavidade timpânica, tuba auditiva</td></tr>
<tr><td>2ª</td><td>Tonsila palatina (epitélio)</td></tr>
<tr><td>3ª</td><td><b>Timo (porção ventral)</b> e <b>paratireoides inferiores (porção dorsal)</b></td></tr>
<tr><td>4ª</td><td><b>Paratireoides superiores</b> e <b>corpo ultimobranquial</b> (→ células C da tireoide)</td></tr>
</table></div>
<ul>
 <li>Paratireoides da 3ª bolsa descem <b>junto com o timo</b> → ficam <b>inferiores</b>; as da 4ª descem menos → <b>superiores</b>.</li>
 <li>A <b>tireoide não vem de bolsa</b>: nasce de um divertículo do assoalho da faringe (<b>forame cego</b>) e desce pelo <b>ducto tireoglosso</b>.</li>
</ul>
<p><b>Timo</b></p>
<ul>
 <li>Local: <b>mediastino anterossuperior</b>, atrás do esterno, na frente dos grandes vasos.</li>
 <li>Origem: epitélio = <b>endoderma da 3ª bolsa</b>; linfócitos vêm da <b>medula óssea</b>.</li>
 <li>Histologia: órgão <b>linfoepitelial</b>; estroma de <b>células epiteliais reticulares</b> (não de fibras reticulares); córtex escuro, medula clara com <b>corpúsculos de Hassall</b>; <b>sem linfáticos aferentes e sem nódulos linfáticos</b> normais.</li>
 <li>Função: órgão linfoide <b>primário</b> — maturação e seleção dos <b>linfócitos T</b> (os B amadurecem na medula óssea).</li>
 <li>Clínica: <b>miastenia gravis</b> associa-se a timoma ou hiperplasia do timo (centros germinativos no timo = achado <b>patológico</b>).</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Miastenia gravis</b> = doença em que o corpo faz anticorpos contra o receptor de acetilcolina do músculo → fraqueza que piora com o uso. <b>Timoma</b> = tumor do timo.</div>`,
stars:['3ª bolsa','4ª bolsa','bolsas? faríngea','Hassall','epiteliais reticulares','linfoepitelial','ultimobranquial','forame cego','tireoglosso','anterossuperior','linfáticos aferentes','tuba auditiva']});

sec({id:'pesc2', sis:'Pescoço e mediastino', t:'Tireoide, paratireoides e nervos laríngeos', chaps:['cp','endo'], html:`
<div class="tw"><table>
<tr><th>Estrutura</th><th>Ponto-chave</th></tr>
<tr><td>Folículos tireoidianos</td><td>Epitélio simples cúbico; coloide com tireoglobulina; T3/T4</td></tr>
<tr><td>Células C (parafoliculares)</td><td><b>Calcitonina</b> — efeito hipocalcemiante discreto em humanos; <b>sua falta NÃO causa hipocalcemia</b></td></tr>
<tr><td>Paratireoides — células principais</td><td><b>PTH</b>: ↑ cálcio (reabsorção óssea, reabsorção renal de Ca²⁺, ativação da vitamina D). Retirada sem querer → <b>hipocalcemia</b>, formigamento, sinais de <b>Chvostek e Trousseau</b></td></tr>
<tr><td>Nervo laríngeo <b>recorrente</b> (ramo do vago)</td><td>Sobe no <b>sulco traqueoesofágico</b>; inerva <b>todos os músculos intrínsecos da laringe exceto o cricotireóideo</b>. Lesão → <b>rouquidão/voz soprosa</b>. Direito contorna a <b>subclávia direita</b>; esquerdo contorna o <b>arco da aorta</b></td></tr>
<tr><td>Nervo laríngeo <b>superior</b></td><td><b>Ramo interno</b>: <b>sensitivo</b> da mucosa acima das pregas vocais. <b>Ramo externo</b>: <b>motor do cricotireóideo</b> (tensiona as pregas). Acompanha a <b>artéria tireóidea superior</b> → risco ao ligar o polo superior; lesão = <b>perda dos tons agudos</b>, voz fraca</td></tr>
</table></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Tireoidectomia</b> = cirurgia que tira a tireoide. <b>Chvostek</b> = bater na bochecha e o canto da boca tremer; <b>Trousseau</b> = apertar o braço com o manguito e a mão "fechar" sozinha. Os dois mostram <b>cálcio baixo</b> (nervo e músculo ficam excitáveis demais).</div>
<div class="box trap"><span class="tag">Fixar</span>Hipocalcemia depois da tireoidectomia = falta de <b>PTH</b> (paratireoides retiradas/lesadas), <b>não</b> de calcitonina. Recorrente = rouquidão. Laríngeo superior externo = perde os agudos.</div>`,
stars:['calcitonina','células C','parafolicular','PTH','hipocalcemia','laríngeo','recorrente','cricotire','tireóidea superior','Chvostek','Trousseau','folículo']});

sec({id:'pesc3', sis:'Pescoço e mediastino', t:'Síndrome de DiGeorge (deleção 22q11.2)', chaps:['cp','endo','tecidos','cor'], html:`
<p>Falha no desenvolvimento da <b>3ª e 4ª bolsas faríngeas</b> (com participação da <b>crista neural</b>):</p>
<ul>
 <li><b>Timo</b> pequeno/ausente → poucos <b>linfócitos T</b> → infecções.</li>
 <li><b>Paratireoides</b> pequenas/ausentes → <b>hipocalcemia neonatal</b>, convulsões.</li>
 <li><b>Defeitos cardíacos conotruncais</b> (tronco arterioso, Fallot) e alterações da face (orelhas baixas, queixo pequeno).</li>
</ul>
<p class="muted">Lembrete: "deleção 22q11.2" = falta um pedacinho do cromossomo 22. Não precisa saber genética; precisa ligar <b>3ª/4ª bolsas + crista neural</b> → timo + paratireoides + coração.</p>`,
stars:['DiGeorge','22q11']});

sec({id:'endo1', sis:'Endócrino', t:'Hipófise e eixo hipotálamo-hipófise', chaps:['endo'], html:`
<div class="tw"><table>
<tr><th>Parte</th><th>Origem</th><th>Histologia</th><th>Hormônios</th></tr>
<tr><td>Adeno-hipófise (pars distalis, tuberalis, intermedia)</td><td><b>Bolsa de Rathke</b> — ectoderma do teto do estomodeu (ectoderma oral)</td><td><b>Acidófilas</b> (somatotrofos: GH; <b>lactotrofos: prolactina</b>); <b>basófilas</b> (TSH, FSH, LH, ACTH); cromófobas</td><td><b>Produz e secreta</b></td></tr>
<tr><td>Neuro-hipófise (pars nervosa, infundíbulo)</td><td><b>Neuroectoderma do diencéfalo</b> (infundíbulo)</td><td>Axônios amielínicos, <b>pituícitos (glia)</b>, <b>corpos de Herring</b> (estoque)</td><td><b>Apenas armazena e libera</b> ADH e ocitocina, feitos no hipotálamo</td></tr>
</table></div>
<p><b>Adenomas, quiasma óptico e necrose da hipófise</b></p>
<ul>
 <li><b>Prolactinoma</b>: tumor dos <b>lactotrofos (acidófilos)</b> da pars distalis. Prolactina alta <b>inibe o GnRH</b> → <b>amenorreia</b> (sem menstruação) + <b>galactorreia</b> (sai leite sem estar amamentando).</li>
 <li><b>Quiasma óptico</b>: ali cruzam as fibras das <b>hemirretinas nasais</b>, que enxergam os <b>campos temporais</b> (os lados). Apertado por baixo (tumor da hipófise) → <b>hemianopsia bitemporal</b> (perde a visão dos dois lados, "visão de túnel").</li>
 <li>Lesão de um <b>nervo óptico</b> → cegueira de um olho. Lesão de um <b>trato óptico</b> → hemianopsia homônima <b>contralateral</b> (perde a mesma metade do campo nos dois olhos, do lado oposto).</li>
 <li><b>Síndrome de Sheehan</b>: a adeno-hipófise <b>cresce na gestação</b> (hiperplasia dos lactotrofos) e é irrigada pelo <b>sistema porta</b> (baixa pressão). Hemorragia grave no parto → choque → <b>necrose da adeno-hipófise</b>: não amamenta (sem prolactina), não menstrua (sem FSH/LH), hipotireoidismo (sem TSH), insuficiência adrenal (sem ACTH). A <b>neuro-hipófise</b>, irrigada direto pela <b>artéria hipofisária inferior</b>, é <b>poupada</b> → <b>sem diabetes insípido</b>.</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Adenoma</b> = tumor benigno de glândula. <b>Sela túrcica vazia</b> = a "cadeira" de osso onde a hipófise fica aparece sem a glândula (porque ela morreu e encolheu).</div>`,
stars:['Rathke','infundíbulo','acidófil','basófil','lactotrof','prolactin','pituícito','Herring','quiasma','hemianopsia','sistema porta','hipofisária']});

sec({id:'endo2', sis:'Endócrino', t:'ADH e o ducto coletor (diabetes insípido)', chaps:['endo','urin'], html:`
<pre class="dg">núcleos SUPRAÓPTICO e PARAVENTRICULAR (hipotálamo) fazem ADH
→ trato hipotálamo-hipofisário → corpos de Herring → liberado na NEURO-hipófise
→ rim: receptor V2 (membrana BASOLATERAL) das CÉLULAS PRINCIPAIS do ducto coletor
→ AMPc → AQUAPORINA-2 inserida na membrana APICAL → reabsorve água</pre>
<div class="box clin"><span class="tag">Em português simples</span><b>Diabetes insípido</b> = urina enorme e muito diluída (não tem nada a ver com açúcar). <b>Central</b>: falta ADH (pancada na cabeça, cirurgia) → melhora com <b>desmopressina</b> (ADH sintético). <b>Nefrogênico</b>: o ADH existe, mas o rim não responde (o <b>lítio</b>, remédio de transtorno bipolar, causa isso; ou mutação do V2/AQP2) → <b>não</b> melhora com desmopressina. <b>Poliúria</b> = urinar muito.</div>
<div class="box trap"><span class="tag">Pegadinhas</span><ul>
 <li><b>Aquaporina-1</b> é fixa (túbulo proximal, ramo descendente fino); a regulada pelo ADH é a <b>aquaporina-2</b>.</li>
 <li>O <b>ramo ascendente espesso</b> da alça de Henle é <b>impermeável à água</b>.</li>
 <li>Células <b>intercaladas</b> = ácido-base; <b>principais</b> = ADH e aldosterona.</li>
 <li>Aldosterona vem da <b>zona glomerulosa da suprarrenal</b> — nunca da hipófise.</li>
 <li>Pituícitos são <b>glia</b> e não produzem hormônio.</li>
</ul></div>`,
stars:['ADH','aquaporina','V2','células principais','intercalada','supraóptico','paraventricular','ascendente espesso','diabetes insípido']});

sec({id:'dig1', sis:'Digestório', t:'Sistema porta e anastomoses portossistêmicas', chaps:['fig','dig','vasos'], html:`
<p>A <b>veia porta</b> forma-se <b>atrás do colo do pâncreas</b> pela união da <b>mesentérica superior + esplênica</b> (a mesentérica inferior geralmente drena na esplênica). Na <b>hipertensão portal</b> (cirrose), o sangue procura atalhos para o sistema das cavas:</p>
<div class="tw"><table>
<tr><th>Local</th><th>Lado portal</th><th>Lado sistêmico (cava)</th><th>Manifestação</th></tr>
<tr><td>Esôfago inferior</td><td>Veia <b>gástrica esquerda</b></td><td>Veias esofágicas → <b>ázigo</b> → cava superior</td><td>Varizes esofágicas → <b>vomitar sangue</b> (hematêmese)</td></tr>
<tr><td>Reto / canal anal</td><td>Veia <b>retal superior</b> (← mesentérica inferior)</td><td>Veias <b>retais média e inferior</b> (← ilíaca interna / pudenda interna) → cava inferior</td><td>Varizes anorretais → <b>sangramento pelo ânus</b></td></tr>
<tr><td>Parede abdominal</td><td>Veias <b>paraumbilicais</b> (ligamento redondo)</td><td>Veias <b>epigástricas</b> superficiais e inferiores</td><td><b>Cabeça de medusa</b> (veias estufadas em volta do umbigo)</td></tr>
<tr><td>Retroperitônio</td><td>Veias cólicas</td><td>Veias retroperitoneais (de Retzius)</td><td>Circulação colateral retroperitoneal</td></tr>
</table></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Cirrose</b> = fígado endurecido e cheio de cicatriz (álcool, hepatite). O sangue da porta não consegue passar por ele e a pressão sobe (<b>hipertensão portal</b>); as veias de "atalho" incham e viram <b>varizes</b>, que podem sangrar. <b>Ascite</b> = barriga cheia de líquido. <b>Esplenomegalia</b> = baço grande.</div>
<div class="box trap"><span class="tag">Pegadinha</span>A veia <b>esplênica</b> é do sistema <b>porta</b>, nunca da cava. O lugar do sangramento diz a anastomose: <b>vômito de sangue = esôfago</b>; <b>sangue pelo ânus = reto</b>; <b>cabeça de medusa = umbigo</b>.</div>`,
stars:['veia porta','porta hepátic','esplênica','veias? mesentéric','veia (retal|gástrica|esplênica)','gástrica esquerda','ázigo','retal','paraumbilica','medusa','varize','anastomose']});

sec({id:'dig2', sis:'Digestório', t:'Lóbulo, ácino e células do fígado', chaps:['fig'], html:`
<ul>
 <li><b>Espaço porta (tríade)</b>: ramo da veia porta + ramo da artéria hepática + ducto biliar interlobular (epitélio <b>cúbico</b>).</li>
 <li>Sangue: espaço porta → <b>sinusoides</b> (sangue misturado) → <b>veia central</b>. Bile: canalículos → periferia (<b>sentido oposto</b>).</li>
 <li>Sinusoides: endotélio <b>fenestrado</b>, lâmina basal descontínua/ausente; <b>espaço de Disse</b> entre endotélio e hepatócitos.</li>
 <li><b>Células de Kupffer</b>: macrófagos <b>dentro dos sinusoides</b> (não no espaço porta).</li>
 <li><b>Células estreladas (de Ito)</b>: no <b>espaço de Disse</b>; guardam <b>vitamina A</b>; ativadas viram <b>miofibroblastos</b> e fazem <b>colágeno</b> → fibrose/cirrose.</li>
</ul>
<div class="tw"><table>
<tr><th>Zona do ácino (Rappaport)</th><th>Oxigenação</th><th>Vulnerabilidade</th></tr>
<tr><td>Zona 1 (periportal)</td><td>Mais O₂ e nutrientes</td><td>Primeira exposta a toxinas que chegam pelo sangue</td></tr>
<tr><td>Zona 2 (intermediária)</td><td>Intermediária</td><td>—</td></tr>
<tr><td>Zona 3 (centrolobular)</td><td><b>Menos O₂</b>; rica em <b>citocromo P450</b></td><td><b>Isquemia</b> (choque, insuficiência cardíaca) e intoxicação por <b>paracetamol</b></td></tr>
</table></div>
<p class="muted">Citocromo P450 = conjunto de enzimas do fígado que transformam remédios; o paracetamol em dose alta vira uma substância tóxica justamente ali, na zona 3.</p>`,
stars:['espaço porta','tríade','sinusoide','Disse','Ito','estrelada','Kupffer','zona 1','zona 3','ácino','centrolobular','veia central']});

sec({id:'dig3', sis:'Digestório', t:'Vias biliares, vesícula, CCK e bilirrubina', chaps:['fig','dig'], html:`
<pre class="dg">hepatócitos → CANALÍCULOS biliares → CANAIS DE HERING → ductos INTERLOBULARES (espaço porta)
→ ductos hepáticos D e E → HEPÁTICO COMUM + CÍSTICO = COLÉDOCO
→ passa atrás da 1ª porção do duodeno e da cabeça do pâncreas
→ une-se ao ducto pancreático na AMPOLA HEPATOPANCREÁTICA (de Vater), com o ESFÍNCTER DE ODDI
→ PAPILA MAIOR na 2ª porção (descendente) do duodeno</pre>
<ul>
 <li><b>Vesícula</b>: mucosa pregueada, epitélio <b>simples cilíndrico com microvilosidades, sem caliciformes</b>; lâmina própria; muscular lisa; <b>sem muscular da mucosa e sem submucosa</b>; serosa/adventícia. Absorve Na⁺ e Cl⁻ (<b>Na⁺/K⁺-ATPase basolateral</b>) e a água segue → <b>concentra a bile 5–10 vezes</b>.</li>
 <li><b>CCK</b>: gordura e aminoácidos no duodeno → <b>células I</b> → CCK <b>contrai a vesícula e relaxa o esfíncter de Oddi</b> → dor depois de comer quando há pedra.</li>
 <li><b>Secretina</b> (células S): bicarbonato do pâncreas e da bile — <b>não</b> é a principal que contrai a vesícula.</li>
</ul>
<div class="box fix"><span class="tag">Bilirrubina na icterícia obstrutiva</span>
<ul>
 <li>Heme → biliverdina → <b>bilirrubina não conjugada (indireta)</b>: <b>lipossolúvel</b>, presa à albumina, <b>não sai na urina</b>.</li>
 <li>Hepatócito conjuga com ácido glicurônico (UDP-glicuronosiltransferase) → <b>bilirrubina conjugada (direta)</b>: <b>hidrossolúvel</b>.</li>
 <li>Pedra no colédoco → a conjugada <b>volta para o sangue</b> → icterícia + <b>colúria</b> (o rim filtra; urina cor de coca-cola).</li>
 <li>Nada chega ao intestino → sem urobilinogênio e sem <b>estercobilina</b> → <b>acolia</b> (fezes claras, "massa de vidraceiro"). Sais biliares no sangue → <b>coceira</b>; sem eles no intestino → má absorção de gordura.</li>
</ul></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Icterícia</b> = pele e olhos amarelos. <b>Colelitíase</b> = pedra na vesícula. <b>Colúria</b> = urina escura. <b>Acolia</b> = fezes sem cor.</div>`,
stars:['canalículo','Hering','colédoco','cístico','hepático comum','ampola','Oddi','papila','vesícula','CCK','colecistocinina','secretina','bilirrubina','conjugad','colúria','acolia','estercobilina','urobilin']});

sec({id:'dig4', sis:'Digestório', t:'Embriologia do intestino e do umbigo', chaps:['dig','fetal','urin'], html:`
<div class="tw"><table>
<tr><th>Alteração</th><th>Origem</th><th>Pista clínica</th></tr>
<tr><td>Divertículo de Meckel</td><td>Persistência do <b>ducto onfaloentérico (vitelino)</b>, ligado ao intestino médio</td><td><b>Borda antimesentérica do íleo, ≈60 cm da valva ileocecal</b>; mucosa gástrica fora do lugar → úlcera e <b>sangramento indolor</b>; cintilografia com pertecnetato positiva (exame que "acende" mucosa de estômago)</td></tr>
<tr><td>Fístula do úraco</td><td>Persistência da <b>alantoide/úraco</b> (bexiga ↔ umbigo)</td><td><b>Sai urina pelo umbigo</b>; o normal é virar o <b>ligamento umbilical mediano</b></td></tr>
<tr><td>Atresia/estenose duodenal</td><td>Falha de <b>recanalização</b></td><td>Vômitos biliosos (verdes), "dupla bolha" no raio-X</td></tr>
<tr><td>Onfalocele</td><td>Alças da <b>herniação fisiológica</b> não retornam</td><td>Defeito no umbigo <b>coberto por âmnio</b></td></tr>
</table></div>
<div class="box fix"><span class="tag">Restos do umbigo (Q9 da apostila)</span><b>Urina no umbigo = úraco</b> (→ ligamento umbilical <b>mediano</b>). <b>Fezes no umbigo = ducto vitelino</b>. Veia umbilical → <b>ligamento redondo do fígado</b>. Artérias umbilicais → ligamentos umbilicais <b>mediais</b>. Ducto venoso → <b>ligamento venoso</b>.</div>`,
stars:['Meckel','vitelino','onfalo','úraco','alantoide','atresia','recanaliza','herniação','onfalocele','ligamento umbilical','ligamento redondo','ligamento venoso']});

sec({id:'uri1', sis:'Urinário', t:'Desenvolvimento renal e rim em ferradura', chaps:['urin'], html:`
<ul>
 <li>Três gerações: <b>pronefro</b> (rudimentar) → <b>mesonefro</b> (transitório) → <b>metanefro</b> (rim definitivo).</li>
 <li><b>Broto ureteral</b> → ureter, pelve, cálices e túbulos coletores.</li>
 <li><b>Blastema (mesênquima) metanéfrico</b> → néfrons (do glomérulo ao túbulo contorcido distal).</li>
 <li>Os rins <b>nascem na pelve</b> e sobem até a região lombar.</li>
</ul>
<div class="box fix"><span class="tag">Rim em ferradura</span>Fusão dos <b>polos inferiores</b> dos metanefros ainda na pelve. A subida é <b>barrada pela artéria mesentérica inferior</b> → rim baixo, em <b>L3–L4</b>, com o <b>istmo na frente da aorta</b>.</div>`,
stars:['pronefro','mesonefro','metanefro','broto ureteral','blastema','metanéfrico','ferradura','ascens','sobem']});

sec({id:'uri2', sis:'Urinário', t:'Aparelho justaglomerular e SRAA', chaps:['urin','fisiocv'], html:`
<div class="tw"><table>
<tr><th>Componente</th><th>Onde está</th><th>Função</th></tr>
<tr><td>Células justaglomerulares (granulares)</td><td><b>Túnica média da arteríola aferente</b> (músculo liso modificado)</td><td><b>Grânulos de renina</b>; barorreceptores do rim; estímulo <b>β₁</b> libera renina</td></tr>
<tr><td>Mácula densa</td><td>Fim do ramo ascendente espesso / início do túbulo distal, no polo vascular</td><td><b>Detecta NaCl</b> no fluido e sinaliza às células JG (<b>não secreta renina</b>)</td></tr>
<tr><td>Mesangiais extraglomerulares (<b>Lacis</b>)</td><td>Entre as arteríolas e a mácula densa</td><td>Transmitem sinais (junções comunicantes)</td></tr>
</table></div>
<pre class="dg">HIPOVOLEMIA: ↓ perfusão do rim + ↓ NaCl na mácula densa + simpático β₁ → RENINA
angiotensinogênio (fígado) → angiotensina I → ECA (endotélio do pulmão) → ANGIOTENSINA II
Ang II: vasoconstrição (no rim, sobretudo da EFERENTE → mantém a filtração),
        ↑ reabsorção de Na⁺ no túbulo proximal, sede, ADH e ALDOSTERONA (zona glomerulosa)
ALDOSTERONA → células principais (distal final e coletor) → ↑ ENaC e Na⁺/K⁺-ATPase
            → segura Na⁺ e SECRETA K⁺
Resultado: oligúria e urina pobre em sódio (rim "economizando" volume)</pre>
<div class="box clin"><span class="tag">Em português simples</span><b>Hipovolemia</b> = pouco sangue circulando. <b>Oligúria</b> = urinar pouco. <b>ECA</b> = enzima que transforma angiotensina I em II; o <b>IECA</b> (ex.: captopril, enalapril) é o remédio que a bloqueia. Num rim com a artéria estreitada (estenose da artéria renal), quem segura a filtração é a angiotensina II apertando a eferente; com IECA essa ajuda some, a filtração cai e a <b>creatinina sobe</b> (sinal de que o rim filtra menos). <b>Hipopotassemia</b> = potássio baixo (aldosterona alta joga K⁺ fora).</div>`,
stars:['justaglomerular','mácula densa','renina','Lacis','mesangiais extra','angiotensin','ECA','aldosterona','ENaC','eferente']});

sec({id:'gen1', sis:'Reprodutor', t:'Tuba uterina, fecundação e implantação', chaps:['gen'], html:`
<div class="tw"><table>
<tr><th>Segmento da tuba</th><th>Característica</th></tr>
<tr><td>Infundíbulo</td><td><b>Fímbrias</b> que captam o ovócito</td></tr>
<tr><td>Ampola</td><td>Mais longa e larga; <b>local habitual da fecundação e da gravidez ectópica</b></td></tr>
<tr><td>Istmo</td><td>Estreito, parede muscular espessa</td></tr>
<tr><td>Porção intramural (uterina)</td><td>Atravessa a parede do útero</td></tr>
</table></div>
<ul>
 <li>Mucosa: epitélio <b>simples cilíndrico</b> com células <b>ciliadas e secretoras</b> (intercalares); pregas abundantes na ampola.</li>
 <li>Transporte: <b>batimento ciliar + peristalse</b> → zigoto/mórula chega ao útero em <b>3–4 dias</b>.</li>
 <li><b>Salpingite</b> (inflamação da tuba, na doença inflamatória pélvica) lesa cílios e pregas → o embrião atrasa → <b>implanta na tuba</b>.</li>
 <li>Implantação normal: <b>6º–7º dia</b>, no endométrio do <b>corpo do útero</b> (em geral na parede posterior).</li>
 <li><b>hCG</b>: feita pelo <b>sinciciotrofoblasto</b>; mantém o <b>corpo lúteo</b> fazendo <b>progesterona</b> até a placenta assumir (≈8–12 semanas) → o endométrio não descama, não há menstruação, e o teste de gravidez (β-hCG) já dá positivo.</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Gravidez ectópica</b> = o embrião se implanta fora do útero, quase sempre na tuba (que não aguenta e pode romper). <b>Sinciciotrofoblasto</b> = a camada mais externa do embrião que "invade" o endométrio (o citotrofoblasto fica por dentro; o embrioblasto forma o bebê).</div>`,
stars:['ampola \\(fecunda','fecunda','infundíbulo/fímbrias','fímbria','tuba','implanta','hCG','sinciciotrofoblasto','corpo lúteo','ectópica']});

sec({id:'gen2', sis:'Reprodutor', t:'Ductos genitais, anomalias uterinas e diferenciação sexual', chaps:['gen'], html:`
<div class="tw"><table>
<tr><th>Estrutura</th><th>No homem</th><th>Na mulher</th></tr>
<tr><td>Ducto mesonéfrico (Wolff)</td><td>Desenvolve-se com <b>testosterona (células de Leydig)</b>: epidídimo, ducto deferente, vesícula seminal</td><td>Regride</td></tr>
<tr><td>Ducto paramesonéfrico (Müller)</td><td>Regride pelo <b>hormônio antimülleriano (células de Sertoli)</b></td><td>Porções craniais não fundidas → <b>tubas</b>; caudais fundidas → <b>útero e parte superior da vagina</b></td></tr>
</table></div>
<div class="tw"><table>
<tr><th>Anomalia</th><th>Mecanismo</th></tr>
<tr><td>Útero <b>didelfo</b></td><td>Falha <b>completa</b> da fusão (dois úteros, dois colos; às vezes septo na vagina)</td></tr>
<tr><td>Útero <b>bicorno</b></td><td>Fusão <b>incompleta da porção superior</b> (dois cornos, colo único)</td></tr>
<tr><td>Útero <b>septado</b></td><td>Fusão normal, mas o <b>septo não é reabsorvido</b></td></tr>
<tr><td>Útero <b>unicorno</b></td><td>Um dos ductos não se desenvolve</td></tr>
</table></div>
<div class="box fix"><span class="tag">Insensibilidade completa aos androgênios (Q17 da apostila)</span>Pessoa <b>46,XY</b> com <b>testículos</b> (o SRY do Y faz testículo, com ou sem receptor de androgênio). <b>Sertoli</b> fazem <b>AMH</b> → Müller regride → <b>sem útero e tubas</b>. <b>Leydig</b> fazem testosterona, mas o <b>receptor não funciona</b> → Wolff não se desenvolve e a genitália externa fica <b>feminina</b>. As mamas aparecem porque parte da testosterona vira estrogênio. Resumo: <b>Sertoli → AMH → some Müller. Leydig → testosterona → desenvolve Wolff.</b></div>
<div class="box trap"><span class="tag">Pegadinhas</span>Na mulher, Wolff regride por <b>falta de testosterona</b> e Müller persiste por <b>falta de AMH</b> — não é "o estrogênio que faz". Útero vem de <b>paramesonéfrico</b>, nunca de mesonéfrico. AMH é de <b>Sertoli</b>; testosterona é de <b>Leydig</b>.</div>`,
stars:['paramesonéfric','mesonéfric','Müller','Wolff','antimülleriano','AMH','Sertoli','Leydig','didelfo','bicorno','septado','unicorno','SRY']});

sec({id:'gen3', sis:'Reprodutor', t:'Parede uterina e artéria uterina', chaps:['gen'], html:`
<ul>
 <li><b>Endométrio</b>: epitélio simples cilíndrico + lâmina própria com glândulas e <b>artérias espiraladas</b> — <b>camada funcional</b> (sai na menstruação) e <b>camada basal</b> (irrigada por <b>artérias retas</b>, regenera a funcional).</li>
 <li><b>Miométrio</b>: músculo liso, a <b>camada mais espessa</b>. <b>Perimétrio</b>: serosa ou adventícia.</li>
 <li><b>Artéria uterina</b>: ramo da <b>divisão anterior da ilíaca interna</b>; passa na <b>base do ligamento largo</b> e <b>cruza acima e à frente do ureter</b>, ≈1,5–2 cm ao lado do colo ("<b>a água passa debaixo da ponte</b>"). Risco de ligar ou cortar o ureter na <b>histerectomia</b> (cirurgia que tira o útero).</li>
</ul>`,
stars:['endométrio','camada funcional','camada basal','espiralad','artérias retas','miométrio','perimétrio','artéria uterina','ligamento largo','debaixo da ponte']});

sec({id:'gen4', sis:'Reprodutor', t:'Descida do testículo, criptorquidia e hérnia inguinal', chaps:['gen'], html:`
<ul>
 <li>O testículo se forma na <b>crista gonadal</b>, na parede abdominal posterior (região lombar).</li>
 <li>Desce guiado pelo <b>gubernáculo</b>; o <b>processo vaginal</b> (dobra de peritônio) abre o caminho do <b>canal inguinal</b>.</li>
 <li><b>Criptorquidia</b> (testículo que não desceu para o escroto): temperatura <b>2–3 °C maior</b> prejudica as <b>células germinativas</b> (espermatogênese); as <b>células de Leydig resistem</b> e a testosterona costuma ser normal. Risco de infertilidade e de câncer.</li>
 <li><b>Processo vaginal aberto</b> → <b>hérnia inguinal indireta congênita</b> (entra pelo <b>anel inguinal profundo</b>, <b>lateral aos vasos epigástricos inferiores</b>) ou hidrocele comunicante (líquido no escroto).</li>
</ul>
<div class="box clin"><span class="tag">Em português simples</span><b>Hérnia</b> = um pedaço do intestino (ou gordura) escapa por um buraco da parede. <b>Indireta</b> = entra pelo caminho que o testículo fez (anel profundo, lateral aos vasos epigástricos), típica do bebê. <b>Direta</b> = empurra a parede fraca no trígono de Hesselbach, <b>medial</b> aos vasos epigástricos, típica do adulto. <b>Femoral</b> = passa <b>abaixo</b> do ligamento inguinal, medial à veia femoral.</div>`,
stars:['gubernáculo','processo vaginal','criptorquid','hérnia','descida do testículo']});

sec({id:'pele1', sis:'Tegumentar e muscular', t:'Pele e queimaduras', chaps:['tecidos'], html:`
<div class="tw"><table>
<tr><th>Estrutura</th><th>Origem embrionária</th></tr>
<tr><td>Epiderme, folículos, glândulas sudoríparas e sebáceas</td><td><b>Ectoderma superficial</b> (os anexos crescem para dentro da derme)</td></tr>
<tr><td>Melanócitos</td><td><b>Crista neural</b> (não viram queratinócitos; transferem melanina)</td></tr>
<tr><td>Derme</td><td><b>Mesoderma</b> (dermátomo e mesoderma lateral); na face, crista neural</td></tr>
</table></div>
<ul>
 <li>Estratos: <b>basal</b> (mitoses, células-tronco) → espinhoso → granuloso → lúcido (pele grossa) → córneo (células mortas, sem núcleo).</li>
 <li><b>1º grau</b>: só epiderme.</li>
 <li><b>2º grau superficial</b>: epiderme + derme superficial; <b>bolhas, muito dolorosa</b>; <b>anexos preservados</b> → reepiteliza sozinha em 2–3 semanas (as células dos folículos e glândulas que sobraram refazem a epiderme).</li>
 <li><b>2º grau profundo / 3º grau</b>: destrói derme e anexos (e as terminações nervosas) → <b>pouco ou nada dolorosa no centro</b>, branca/acartonada → <b>precisa de enxerto</b>.</li>
</ul>
<div class="box fix"><span class="tag">Ideia-chave</span>Anexos preservados = reepitelização (2º grau superficial). Anexos destruídos = enxerto (3º grau). Nervo destruído = não dói.</div>`,
stars:['melanócito','queimadura','Derme:','derme do dorso','Ectoderma superficial','reepitel','CÓRNEO','estrato basal']});

sec({id:'pele2', sis:'Tegumentar e muscular', t:'Músculo esquelético, distrofina e regeneração', chaps:['tecidos'], html:`
<ul>
 <li>Origem: <b>mioblastos do miótomo</b> (dermomiótomo) dos somitos — o <b>esclerótomo</b> forma vértebras e costelas.</li>
 <li>Fibra: <b>sincício multinucleado</b> (fusão de mioblastos) — <b>não faz mitose</b>.</li>
 <li><b>Distrofina</b>: face interna do sarcolema; liga a <b>actina</b> ao complexo distrofina-glicoproteínas e à <b>laminina da lâmina basal</b>. Ausente na <b>distrofia de Duchenne</b> → o sarcolema rasga na contração.</li>
 <li><b>Células satélites</b>: entre <b>sarcolema e lâmina basal</b>; regeneram a fibra (proliferam → mioblastos → fusão). Na Duchenne <b>se esgotam</b> → músculo trocado por conjuntivo e gordura (<b>pseudo-hipertrofia das panturrilhas</b>).</li>
</ul>
<div class="tw"><table>
<tr><th>Tipo de músculo</th><th>Regeneração</th></tr>
<tr><td>Esquelético</td><td><b>Boa</b>, pelas células satélites</td></tr>
<tr><td>Cardíaco</td><td><b>Praticamente nula</b>: área necrosada vira <b>cicatriz fibrosa</b></td></tr>
<tr><td>Liso</td><td><b>Alta</b>: as próprias células fazem mitose</td></tr>
</table></div>
<div class="box clin"><span class="tag">Em português simples</span><b>Distrofia muscular de Duchenne</b> = doença genética de meninos em que falta a distrofina; o músculo vai se destruindo com o uso. <b>Pseudo-hipertrofia</b> = a panturrilha parece grande, mas é gordura e cicatriz no lugar do músculo.</div>`,
stars:['miótomo','mioblasto','miotubo','esclerótomo','distrofina','satélite','sarcolema','regenera','cicatriz','multinuclead']});

/* --------- 5 temas de discursiva (palavras obrigatórias) --------- */
var DISC = [
 ['Asma','Epitélio pseudoestratificado ciliado; cartilagem e glândulas só no brônquio; células clube; Poiseuille (r⁴); pressão intrapleural; compressão dinâmica; aprisionamento de ar; ACh–M3; adrenalina–β₂–Gs–AMPc; obstrução reversível','rvd1'],
 ['Colelitíase / icterícia','Canalículos → Hering → interlobulares → hepático comum + cístico → colédoco → ampola de Vater → esfíncter de Oddi → papila maior, 2ª porção do duodeno; epitélio cilíndrico com microvilosidades; sem submucosa; Na⁺/K⁺-ATPase; células I–CCK; bilirrubina conjugada hidrossolúvel; colúria; estercobilina; acolia','rvd2'],
 ['Útero bicorno','Ductos paramesonéfricos; AMH ausente; porção cranial → tubas; caudal → útero; fusão incompleta; camada funcional × basal; artérias espiraladas × retas; ilíaca interna; ligamento largo; cruza sobre o ureter','rvd3'],
 ['Tamponamento','Pericárdio fibroso inextensível; lâmina parietal e visceral; cavidade pericárdica; mesoderma somático × esplâncnico; ↓ enchimento diastólico; Frank-Starling; tríade de Beck; pulso paradoxal; via subxifoide','rvd4'],
 ['Choque hemorrágico','Seio carotídeo–IX; arco aórtico–X; núcleo do trato solitário; β₁ e α₁; células JG–renina; mácula densa–NaCl; Lacis; angiotensina II; ECA; aldosterona; ENaC; oligúria; Na⁺ urinário baixo','rvd5']
];

var CHECK = [
 'Infarto inferior (DII, DIII, aVF) = coronária direita na dominância direita; bloqueio AV pelo ramo do nó AV.',
 'Infarto anterior (V1–V4) = artéria interventricular anterior.',
 'Nó SA: átrio direito, junto à veia cava superior; é o marca-passo.',
 'Fallot = desvio anterossuperior do septo conotruncal.',
 'Transposição = septo aorticopulmonar sem espiralar.',
 'Ducto arterioso = 6ª artéria do arco; arco da aorta = 4ª.',
 'Surfactante = pneumócito tipo II, corpos lamelares, suficiente com 32–34 semanas.',
 'Lei de Laplace: P = 2T/r.',
 'Bronquíolo: sem cartilagem e sem glândulas; células clube.',
 'Broncoconstrição: ACh–M3. Broncodilatação: adrenalina/salbutamol–β₂–AMPc.',
 'Timo: 3ª bolsa, mediastino anterossuperior, células epiteliais reticulares, corpúsculos de Hassall, linfócitos T.',
 'Paratireoides inferiores = 3ª bolsa; superiores = 4ª bolsa.',
 'Hipocalcemia pós-tireoidectomia = falta de PTH (não de calcitonina).',
 'Laríngeo recorrente: rouquidão. Ramo externo do laríngeo superior: cricotireóideo, perda dos agudos.',
 'Adeno-hipófise = bolsa de Rathke; neuro-hipófise = diencéfalo.',
 'Prolactina = lactotrofos acidófilos; quiasma = hemianopsia bitemporal.',
 'ADH: hipotálamo → neuro-hipófise; V2 basolateral; AQP2 apical; células principais.',
 'Sheehan: necrose da adeno-hipófise; neuro-hipófise poupada.',
 'Varizes esofágicas: gástrica esquerda ↔ esofágicas/ázigo.',
 'Cabeça de medusa: paraumbilicais ↔ epigástricas.',
 'Zona 3 do ácino = menos O₂ = lesão na hipoperfusão.',
 'Células de Ito: espaço de Disse, vitamina A, fibrose.',
 'Meckel: ducto vitelino, borda antimesentérica do íleo, mucosa gástrica ectópica.',
 'Úraco: alantoide, bexiga ↔ umbigo.',
 'Rim em ferradura: polos inferiores; preso pela mesentérica inferior.',
 'Renina = células JG da arteríola aferente; mácula densa = sensor de NaCl.',
 'Fecundação na ampola; implantação no 6º–7º dia; hCG do sinciciotrofoblasto.',
 'Útero bicorno = fusão incompleta; septado = septo não reabsorvido.',
 'Criptorquidia lesa a espermatogênese, não as células de Leydig.',
 'Distrofina liga actina à lâmina basal; células satélites regeneram; miótomo origina o músculo.'
];

var MAPA = [
 ['Cardiovascular','Irrigação coronariana e sistema de condução; tetralogia de Fallot; pericárdio e tamponamento; barorreflexo','Anatomia, Embriologia, Fisiologia'],
 ['Respiratório','Surfactante e desenvolvimento pulmonar; árvore brônquica; mecânica na asma; controle autonômico','Embriologia, Histologia, Fisiologia'],
 ['Cabeça, pescoço e mediastino','Timo; tireoide; paratireoides; nervo laríngeo recorrente; bolsas faríngeas','Anatomia, Embriologia, Histologia'],
 ['Endócrino','Hipófise (prolactinoma, quiasma óptico); ADH e neuro-hipófise','Anatomia, Embriologia, Histologia, Fisiologia'],
 ['Digestório','Sistema porta e anastomoses; divertículo de Meckel; ácino hepático; vias biliares, CCK e bilirrubina','Anatomia, Embriologia, Histologia, Fisiologia'],
 ['Urinário','Rim em ferradura; ducto coletor e aquaporina-2; aparelho justaglomerular e SRAA','Embriologia, Histologia, Fisiologia'],
 ['Reprodutor','Tuba uterina e gravidez ectópica; útero bicorno; endométrio; artéria uterina × ureter; criptorquidia','Anatomia, Embriologia, Histologia'],
 ['Tegumentar e muscular','Camadas da pele e queimaduras; distrofina e células satélites','Histologia, Embriologia']
];

return {S:S, DISC:DISC, CHECK:CHECK, MAPA:MAPA};
})();
