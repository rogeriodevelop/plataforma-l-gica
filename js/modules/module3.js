export const module3 = {
    id: 3,
    title: "Módulo 3: Tomada de Decisão",
    description: "Estruturas condicionais (Se, Senão, Escolha) e operadores",
    icon: "fa-code-branch",
    color: "from-green-500 to-emerald-500",
    lessons: [
        {
            id: 301,
            title: "Aula 11: Estrutura Se/Então",
            duration: "60 min",
            objectives: ["Entender condições", "Desvios de fluxo", "Blocos de comando"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Tomada de Decisão: O Caminho se Bifurca</h2>
                    
                    <div class="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                        <h3 class="text-xl font-bold mb-3 text-green-400">O Computador Ganha "Inteligência"</h3>
                        <p class="text-lg leading-relaxed">
                            Até agora, nossos programas seguiam uma linha reta: liam instruções uma abaixo da outra. 
                            Com a estrutura <strong class="text-green-400">Se (If)</strong>, o computador passa a "pensar" e decide se deve ou não executar um bloco de código baseado em uma condição real (Verdadeiro ou Falso).
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-6 rounded-xl relative overflow-hidden group">
                            <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition">
                                <i class="fas fa-route text-9xl text-green-500"></i>
                            </div>
                            <h3 class="text-xl font-bold mb-4 text-green-400">O Fluxo Normal vs Desvio</h3>
                            <div class="flex flex-col items-center">
                                <div class="w-32 py-2 border-2 border-white/20 flex flex-col items-center justify-center rounded-lg mb-2 bg-black/30">
                                    <div class="text-xs text-gray-400 mb-1">Passo 1</div>
                                    <span class="font-bold">Início</span>
                                </div>
                                                                <div class="w-16 h-16 border-4 border-yellow-500 rotate-45 flex items-center justify-center mb-4 bg-yellow-500/10 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                                    <div class="-rotate-45 text-2xl font-bold text-yellow-500">?</div>
                                </div>
                                <div class="flex w-full justify-between px-8 -mt-6">
                                    <div class="flex flex-col items-center">
                                        <div class="text-xs font-bold text-green-400 bg-green-500/20 px-2 py-1 rounded inline-block">VERDADEIRO</div>
                                                                                <div class="w-24 py-2 border border-green-500 flex flex-col items-center justify-center rounded mb-2 bg-green-500/10">
                                            <span class="text-xs">Executa 1</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center">
                                        <div class="text-xs font-bold text-red-400 bg-red-500/20 px-2 py-1 rounded inline-block">FALSO</div>
                                                                                <div class="text-xs text-gray-500 italic mt-2">(Ignora o bloco)</div>
                                    </div>
                                </div>
                                                                <div class="w-32 py-2 border-2 border-white/20 flex flex-col items-center justify-center rounded-lg bg-black/30">
                                    <div class="text-xs text-gray-400 mb-1">Passo Seguinte</div>
                                    <span class="font-bold">Continua...</span>
                                </div>
                            </div>
                        </div>

                        <div class="glass p-6 rounded-xl flex flex-col relative overflow-hidden">
                            <h3 class="text-xl font-bold mb-4 text-green-400">Sintaxe na Prática</h3>
                            <p class="mb-4 text-sm text-gray-300">A estrutura básica requer a palavra reservada <code>se</code>, seguida de uma condição entre chaves ou parênteses, e a palavra <code>entao</code>.</p>
                            
                            <div class="code-editor p-5 bg-black/50 text-sm flex-1 flex flex-col justify-center rounded-xl border border-white/10 shadow-inner">
                                <div class="mb-2"><span class="syntax-keyword">if</span> ( <span class="text-orange-400 font-bold italic">/* condição lógica aqui */</span> )</div>
                                <div class="pl-4 border-l-2 border-green-500/50 my-2 py-1 bg-green-500/5">
                                    <span class="syntax-comment">// Este bloco SÓ RODA se a condição</span><br>
                                    <span class="syntax-comment">// lá em cima for VERDADEIRA.</span><br>
                                    <span class="syntax-keyword">print</span>(<span class="syntax-string">"Tudo certo, chefia!"</span>)
                                </div>
                                                                
                                <div class="mt-4 pt-4 border-t border-white/10">
                                    <span class="syntax-comment">// O código contínua rodando aqui,</span><br>
                                    <span class="syntax-comment">// independente do resultado do "se".</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="lab-box mt-6 relative overflow-hidden border-2 border-green-500/30">
                        <div class="absolute top-0 right-0 p-2 bg-green-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Simulador Ativo</div>
                        <h3 class="text-2xl font-bold mb-3 flex items-center"><i class="fas fa-tachometer-alt mr-3 text-green-500"></i>O Radar Inteligente</h3>
                        <p class="mb-6 text-gray-300">Acelere o carro e veja o código em tempo real. O limite da via é <strong>80 km/h</strong>. Se você ultrapassar, o bloco do <code>se</code> será executado!</p>
                        
                        <div class="grid md:grid-cols-2 gap-8 items-center">
                            
                            <!-- Painel do Carro -->
                            <div class="flex flex-col items-center bg-black/60 p-6 rounded-2xl border-4 border-gray-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] relative">
                                
                                <!-- Luz da Multa (Alerta Visão) -->
                                <div id="radar-alert-light" class="absolute top-4 w-32 h-8 rounded-full bg-black border border-red-500/30 transition-all duration-300 flex items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,1)]">
                                    <span class="text-xs font-bold uppercase tracking-widest text-red-900/50" id="radar-alert-text">MULTA</span>
                                </div>

                                <div class="w-48 h-48 rounded-full border-[10px] border-gray-700 mt-8 mb-4 relative flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl">
                                    <!-- Marcações do radar (estéticos) -->
                                                                        <div class="absolute bottom-4 text-xs font-bold text-gray-500 tracking-widest uppercase">km/h</div>
                                    
                                    <div id="radar-speed-display" class="text-6xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all">40</div>
                                </div>
                                
                                <div class="w-full relative px-6 mt-4">
                                    <div class="flex justify-between text-xs font-bold text-gray-500 mb-2 px-2">
                                        <span>0</span>
                                        <span class="text-orange-500">80</span>
                                        <span class="text-red-500">140</span>
                                    </div>
                                    <input type="range" id="car-throttle" min="0" max="140" value="40" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none" oninput="updateRadar(this.value)">
                                    <div class="text-center mt-4">
                                        <span class="px-4 py-1 bg-gray-800 rounded-full text-xs text-gray-400 font-bold uppercase tracking-wider border border-gray-700 shadow-inner">Acelerador</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Visualização do Código -->
                            <div class="bg-[#1e1e2e] rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                                <div class="bg-black/40 px-4 py-2 flex items-center gap-2 border-b border-white/5">
                                                                                                                                                <span class="ml-2 text-xs font-mono text-gray-500">radar_sao_paulo.alg</span>
                                </div>
                                <div class="p-6 font-mono text-sm leading-relaxed">
                                    <div class="text-gray-400 mb-4">// Velocímetro captou a velocidade atual</div>
                                    <div><span class="syntax-keyword">velocidade</span>: <span class="syntax-keyword">int</span> = <span id="code-var-speed" class="font-bold text-blue-400 transition-colors">40</span></div>
                                    <br>
                                    <div id="code-if-line" class="transition-colors p-1 -mx-1 rounded"><span class="syntax-keyword">if</span> ( <span class="syntax-string">velocidade</span> > <span class="text-orange-400">80</span> )</div>
                                    
                                    <div id="code-fine-block" class="pl-6 border-l-2 border-white/10 my-2 py-2 opacity-30 transition-all duration-300">
                                        <div class="text-gray-500 mb-1">// Multa por excesso de velocidade!</div>
                                        <div><span class="syntax-keyword">print</span>(<span class="syntax-string">"ALERTA: Você foi multado!"</span>)</div>
                                        <div><span class="syntax-keyword">enviarMulta</span>()</div>
                                    </div>
                                    
                                                                    </div>
                            </div>

                        </div>
                        
                        <div class="mt-8 pt-6 border-t border-white/10 flex justify-between items-center bg-black/20 p-4 rounded-xl">
                            <div>
                                <h4 class="font-bold text-yellow-400"><i class="fas fa-check-circle mr-2"></i>Sua Missão</h4>
                                <p class="text-sm text-gray-300">Acelere o carro até tomar uma multa para liberar a próxima aula.</p>
                            </div>
                            <button id="btn-complete-radar" onclick="completeRadarMission()" class="btn-primary px-6 py-3 rounded-lg opacity-50 cursor-not-allowed transition transform" disabled>
                                Acelere mais!
                            </button>
                        </div>
                    </div>
                </div>
                <style>
                    /* Estilos para o input range do acelerador */
                    input[type=range]::-webkit-slider-thumb {
                        appearance: none;
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        background: #10b981; /* green-500 */
                        cursor: pointer;
                        box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
                        border: 2px solid white;
                        transition: all 0.2s;
                    }
                    input[type=range]:active::-webkit-slider-thumb {
                        transform: scale(1.2);
                        background: #ef4444; /* red-500 at max speed? handled in JS but visually click is nice */
                    }
                </style>
                <script>
                    let maxSpeedReached = 0;

                    function updateRadar(speedVal) {
                        const speed = parseInt(speedVal);
                        const display = document.getElementById('radar-speed-display');
                        const codeVar = document.getElementById('code-var-speed');
                        const ifLine = document.getElementById('code-if-line');
                        const fineBlock = document.getElementById('code-fine-block');
                        const alertLight = document.getElementById('radar-alert-light');
                        const alertText = document.getElementById('radar-alert-text');
                        const thumb = document.querySelector('#car-throttle');
                        const btnComplete = document.getElementById('btn-complete-radar');

                        if (!display) return;

                        // Track max speed for mission
                        if (speed > maxSpeedReached) {
                            maxSpeedReached = speed;
                        }

                        // Update visuals
                        display.textContent = speed;
                        codeVar.textContent = speed;

                        // Check condition (velocidade > 80)
                        if (speed > 80) {
                            // UI Updates for Multa
                            display.classList.add('text-red-500');
                            display.classList.remove('text-white');
                            
                            codeVar.classList.replace('text-blue-400', 'text-red-500');
                            
                            ifLine.classList.add('bg-red-500/20');
                            
                            fineBlock.classList.replace('opacity-30', 'opacity-100');
                            fineBlock.classList.replace('border-white/10', 'border-red-500');
                            fineBlock.classList.add('bg-red-500/10');

                            alertLight.classList.replace('bg-black', 'bg-red-600');
                            alertLight.classList.replace('border-red-500/30', 'border-red-400');
                            alertLight.classList.add('shadow-[0_0_30px_rgba(220,38,38,0.8)]');
                            alertText.classList.replace('text-red-900/50', 'text-white');

                            thumb.style.setProperty('--tw-bg-opacity', '1'); // Hack reset if needed

                            // Unlock mission
                            btnComplete.disabled = false;
                            btnComplete.classList.remove('opacity-50', 'cursor-not-allowed');
                            btnComplete.classList.add('hover:scale-105', 'hover:shadow-lg', 'hover:shadow-primary/50');
                            btnComplete.textContent = "Missão Cumprida! Concluir";
                            btnComplete.classList.replace('bg-primary/20', 'bg-gradient-to-r'); // Example tweak if needed
                            
                        } else {
                            // UI Updates for Normal
                            display.classList.remove('text-red-500');
                            display.classList.add('text-white');
                            
                            codeVar.classList.replace('text-red-500', 'text-blue-400');
                            
                            ifLine.classList.remove('bg-red-500/20');
                            
                            fineBlock.classList.replace('opacity-100', 'opacity-30');
                            fineBlock.classList.replace('border-red-500', 'border-white/10');
                            fineBlock.classList.remove('bg-red-500/10');

                            alertLight.classList.replace('bg-red-600', 'bg-black');
                            alertLight.classList.replace('border-red-400', 'border-red-500/30');
                            alertLight.classList.remove('shadow-[0_0_30px_rgba(220,38,38,0.8)]');
                            alertText.classList.replace('text-white', 'text-red-900/50');
                        }
                    }

                    function completeRadarMission() {
                        if (maxSpeedReached > 80) {
                            showNotification('Incrível! Você viu como o bloco muda quando a condição é verdadeira!', 'success');
                            markAsComplete();
                        }
                    }
                    
                    // Trigger initial state
                    setTimeout(() => updateRadar(40), 100);
                </script>
            `
        },
        {
            id: 302,
            title: "Aula 12: Estrutura Senão",
            duration: "60 min",
            objectives: ["Caminhos alternativos", "Decisões binárias", "Par ou Ímpar"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Condicional Composta: O Plano B</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-emerald-500">
                        <h3 class="text-xl font-bold mb-3 text-emerald-400">Quando a Condição Falha</h3>
                        <p class="mb-4 text-gray-300">
                            Na aula anterior, aprendemos que o <code>se</code> executa um bloco quando a condição é <b>verdadeira</b>. 
                            Mas e se ela for <b>falsa</b>? Em vez de ignorar e seguir em frente, podemos criar um caminho alternativo usando o <strong class="text-emerald-400 font-mono">else (else)</strong>.
                        </p>
                        <div class="code-editor p-5 bg-black/40 border border-white/5 mt-4 text-sm">
                            <div><span class="syntax-keyword">if</span> (media >= 6)</div>
                            <div class="pl-4 py-1 border-l-2 border-green-500/50 bg-green-500/5 my-1">
                                <span class="syntax-keyword">print</span>(<span class="syntax-string">"Aprovado! Parabéns!"</span>) <span class="syntax-comment">// Roda se VERDADEIRO</span>
                            </div>
                            <div><span class="syntax-keyword text-emerald-400">else</span></div>
                            <div class="pl-4 py-1 border-l-2 border-red-500/50 bg-red-500/5 my-1">
                                <span class="syntax-keyword">print</span>(<span class="syntax-string">"Reprovado! Estude mais!"</span>) <span class="syntax-comment">// Roda se FALSO</span>
                            </div>
                                                    </div>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6 mt-6">
                        <div class="glass p-6 rounded-xl relative overflow-hidden group">
                            <div class="absolute right-0 bottom-0 opacity-10 group-hover:scale-110 transition">
                                <i class="fas fa-random text-8xl text-emerald-500"></i>
                            </div>
                            <h3 class="text-lg font-bold mb-4 text-emerald-400"><i class="fas fa-cogs mr-2"></i>Como o Computador Lê</h3>
                            <ul class="space-y-3 text-sm text-gray-300">
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-check text-green-500 mt-1"></i>
                                    <span>Se a condição for verdadeira, o computador entra no bloco do <code>se</code> e <b>ignora</b> completamente o bloco do <code>else</code>.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-times text-red-500 mt-1"></i>
                                    <span>Se a condição for falsa, ele <b>ignora</b> o bloco do <code>se</code> e entra direto no bloco do <code>else</code>.</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <i class="fas fa-exclamation-triangle text-yellow-500 mt-1"></i>
                                    <span><strong>Impossível:</strong> Os dois blocos nunca são executados ao mesmo tempo. É um ou outro.</span>
                                </li>
                            </ul>
                        </div>
                        
                        <div class="glass p-6 rounded-xl flex flex-col justify-center items-center text-center">
                             <div class="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)] mb-4">
                                <i class="fas fa-yin-yang text-5xl text-white"></i>
                             </div>
                             <h4 class="font-bold text-lg mb-2">Decisões Binárias</h4>
                             <p class="text-sm text-gray-400">O <code>se/else</code> é perfeito para situações de "ou é X, ou é Y". Ex: Dia/Noite, Ligado/Desligado, Par/Ímpar, Aprovado/Reprovado.</p>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-emerald-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Laboratório de Testes</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-vial text-emerald-400 mr-2"></i>A Máquina de Par ou Ímpar</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Testaremos a lógica inserindo números. Lembre-se: O <strong>Módulo (%)</strong> de um número por 2 responde se ele é par. Se o resto da divisão por 2 for ZERO, é par; <code>else</code>, é ímpar.
                        </p>
                        
                        <div class="flex flex-col md:flex-row gap-6">
                            
                            <!-- Input Panel -->
                            <div class="flex-1 bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center justify-center">
                                <label class="text-xs text-gray-400 uppercase tracking-widest font-bold mb-2 block">Variável "numero"</label>
                                <div class="flex items-center justify-center gap-4">
                                    <button onclick="changeNumber(-1)" class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition flex items-center justify-center border border-white/10"><i class="fas fa-minus text-gray-400"></i></button>
                                    <input type="number" id="lab-numero" value="10" readonly class="w-24 h-16 bg-transparent text-center text-4xl font-black text-blue-400 border-b-2 border-blue-400/30 focus:outline-none">
                                    <button onclick="changeNumber(1)" class="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 transition flex items-center justify-center border border-white/10"><i class="fas fa-plus text-gray-400"></i></button>
                                </div>
                                <button onclick="runLogic()" class="mt-6 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.4)] transition transform hover:scale-105 active:scale-95">
                                    Testar Lógica <i class="fas fa-play ml-2 text-xs"></i>
                                </button>
                            </div>
                            
                            <!-- Code Execution Flow -->
                            <div class="flex-1 p-5 rounded-xl bg-[#1e1e2e] border border-gray-700 font-mono text-sm relative">
                                <div class="mb-3 text-gray-500 font-bold text-xs">// Código em execução</div>
                                
                                <div id="line-if" class="p-2 transition-colors rounded mb-1">
                                    <span class="syntax-keyword">if</span> ( <span class="text-blue-400 font-bold" id="code-val">10</span> % 2 == 0 )
                                    <span id="label-true" class="ml-2 text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400 hidden">VERDADEIRO</span>
                                    <span id="label-false" class="ml-2 text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-400 hidden">FALSO</span>
                                </div>
                                
                                <div id="block-if" class="pl-6 border-l-2 border-green-500/50 my-1 py-1 opacity-50 transition-all">
                                    <span class="syntax-keyword">print</span>(<span class="syntax-string">"O número é PAR!"</span>)
                                </div>
                                
                                <div id="line-else" class="p-2 transition-colors rounded mt-2 mb-1">
                                    <span class="syntax-keyword text-emerald-400">else</span>
                                </div>
                                
                                <div id="block-else" class="pl-6 border-l-2 border-orange-500/50 my-1 py-1 opacity-50 transition-all">
                                    <span class="syntax-keyword">print</span>(<span class="syntax-string">"O número é ÍMPAR!"</span>)
                                </div>
                                
                                                            </div>
                            
                            <!-- Console Output -->
                            <div class="w-full md:w-64 bg-black rounded-xl border-t-8 border-gray-800 p-4 font-mono text-xs flex flex-col">
                                <div class="text-gray-500 mb-2 border-b border-gray-800 pb-2">Terminal / Console</div>
                                <div id="console-output" class="flex-1 flex flex-col justify-end text-green-500 space-y-1 overflow-hidden h-24">
                                    <!-- Output will appear here -->
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <script>
                    let currentNum = 10;
                    let testedEven = false;
                    let testedOdd = false;

                    function changeNumber(delta) {
                        currentNum += delta;
                        document.getElementById('lab-numero').value = currentNum;
                        document.getElementById('code-val').textContent = currentNum;
                        
                        // Reset UI
                        document.getElementById('line-if').classList.remove('bg-white/10');
                        document.getElementById('label-true').classList.add('hidden');
                        document.getElementById('label-false').classList.add('hidden');
                        document.getElementById('block-if').classList.replace('opacity-100', 'opacity-50');
                        document.getElementById('block-if').classList.remove('bg-green-500/10');
                        document.getElementById('line-else').classList.remove('bg-white/10');
                        document.getElementById('block-else').classList.replace('opacity-100', 'opacity-50');
                        document.getElementById('block-else').classList.remove('bg-orange-500/10');
                    }

                    function runLogic() {
                        const isEven = currentNum % 2 === 0;
                        const outConsole = document.getElementById('console-output');
                        
                        // Highlight If Line
                        document.getElementById('line-if').classList.add('bg-white/10');
                        
                        if (isEven) {
                            document.getElementById('label-true').classList.remove('hidden');
                            
                            setTimeout(() => {
                                document.getElementById('block-if').classList.replace('opacity-50', 'opacity-100');
                                document.getElementById('block-if').classList.add('bg-green-500/10');
                                printConsole('> O número é PAR!');
                                checkMissionComplete();
                            }, 500);
                        } else {
                            document.getElementById('label-false').classList.remove('hidden');
                            
                            setTimeout(() => {
                                document.getElementById('line-else').classList.add('bg-white/10');
                                document.getElementById('block-else').classList.replace('opacity-50', 'opacity-100');
                                document.getElementById('block-else').classList.add('bg-orange-500/10');
                                printConsole('> O número é ÍMPAR!');
                                checkMissionComplete();
                            }, 600);
                        }
                    }

                    function printConsole(text) {
                        const outConsole = document.getElementById('console-output');
                        const el = document.createElement('div');
                        el.textContent = text;
                        el.className = 'animate-pulse';
                        outConsole.appendChild(el);
                        
                        // Keep only last 4 lines
                        if(outConsole.children.length > 4) {
                            outConsole.removeChild(outConsole.firstChild);
                        }
                        
                        setTimeout(() => el.classList.remove('animate-pulse'), 500);
                    }

                    function checkMissionComplete() {
                        if (currentNum % 2 === 0) testedEven = true;
                        if (currentNum % 2 !== 0) testedOdd = true;

                        if (testedEven && testedOdd) {
                            setTimeout(() => {
                                showNotification('Excelente! Você testou os dois caminhos do código.', 'success');
                                markAsComplete();
                            }, 1000);
                        }
                    }
                </script>
            `
        },
        {
            id: 303,
            title: "Aula 13: Múltipla Escolha",
            duration: "60 min",
            objectives: ["Estrutura Caso/Escolha", "Menus de Opções", "Simplificação de Ifs"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Múltipla Escolha: O Menu do Jogo</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-purple-500">
                        <p class="mb-4 text-gray-300">
                            Quando temos <strong>muitas opções fixas</strong> (como responder 'A', 'B', 'C' ou 'D', ou escolher opções de um menu), 
                            escrever vários comandos <code>se/else</code> para cada uma deixa o código gigante e confuso.<br><br>
                            A solução elegante é a estrutura <strong class="text-purple-400 font-mono">escolha...caso (Switch/Case)</strong>.
                        </p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6 mt-6">
                        <div class="glass p-6 rounded-xl">
                            <h3 class="text-lg font-bold mb-4 text-purple-400"><i class="fas fa-code mr-2"></i>Sintaxe Básica</h3>
                            <div class="code-editor p-4 text-sm bg-black/50 border border-white/5">
                                <span class="syntax-keyword">input</span>(opcao)<br>
                                <span class="syntax-keyword mt-2 block">match</span> opcao:<br>
                                <div class="pl-4 border-l-2 border-white/10 my-1 py-1">
                                    <span class="syntax-keyword text-purple-400">case</span> 1:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">print</span>(<span class="syntax-string">"Novo Jogo"</span>)<br>
                                    <span class="syntax-keyword text-purple-400 mt-1 block">case</span> 2:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">print</span>(<span class="syntax-string">"Carregar"</span>)<br>
                                    <span class="syntax-keyword text-purple-400 mt-1 block">case</span> 3:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">print</span>(<span class="syntax-string">"Sair"</span>)<br>
                                    <span class="syntax-keyword text-red-400 mt-1 block">case</span> _:<br>
                                    &nbsp;&nbsp;<span class="syntax-keyword text-gray-400"># Se não for 1, 2 nem 3</span><br>
                                    &nbsp;&nbsp;<span class="syntax-keyword">print</span>(<span class="syntax-string">"Opção Inválida!"</span>)<br>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-col gap-4">
                            <div class="glass p-6 rounded-xl bg-purple-900/10 border border-purple-500/30 flex-1 flex flex-col justify-center">
                                <h4 class="font-bold text-lg mb-2 text-purple-300"><i class="fas fa-lightbulb text-yellow-500 mr-2"></i>Como Funciona?</h4>
                                <ul class="space-y-3 text-sm text-gray-300">
                                    <li><i class="fas fa-arrow-right text-purple-500 mr-2"></i>O programa olha o valor da variável testada (ex: <code>opcao</code>).</li>
                                    <li><i class="fas fa-arrow-right text-purple-500 mr-2"></i>Ele salta diretamente para o <code>caso</code> que for igual a esse valor.</li>
                                    <li><i class="fas fa-arrow-right text-red-500 mr-2"></i>Se nenhum caso bater, ele cai no <code>caso contrario</code> (conhecido como <em>default</em>).</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border-2 border-purple-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-purple-500 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">RPG Interativo</div>
                        <h3 class="text-xl font-bold mb-2 mt-4"><i class="fas fa-dragon text-purple-400 mr-2"></i>Menu do Aventureiro</h3>
                        <p class="text-gray-300 text-sm mb-6">Você encontrou um baú trancado. Escolha uma ação. Veja como o código reage à sua escolha e salta direto para o bloco correto.</p>

                        <div class="grid md:grid-cols-2 gap-8 items-start">
                            
                            <!-- Visualização do Código Executando -->
                            <div class="bg-[#1e1e2e] rounded-xl border border-gray-700 shadow-xl overflow-hidden font-mono text-sm">
                                <div class="bg-black/50 px-4 py-2 border-b border-white/5 flex gap-2">
                                                                                                                                                <span class="ml-2 text-xs text-gray-500">bau_magico.alg</span>
                                </div>
                                <div class="p-5">
                                    <div class="mb-2"><span class="syntax-keyword">acao</span> = 0 <span class="text-gray-500"># Sua escolha</span></div>
                                    
                                    <div id="rpg-switch" class="mt-4 transition-colors p-1 -mx-1 rounded"><span class="syntax-keyword">match</span> acao:</div>
                                    
                                    <!-- Caso 1 -->
                                    <div id="rpg-case-1" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">case</span> 1: <span class="syntax-comment"># Atacar o baú</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-1"><span class="syntax-keyword">print</span>(<span class="syntax-string">"CLANG! Sua espada de ferro quebrou ao bater no baú encantado. -10 Dano."</span>)</div>
                                    </div>

                                    <!-- Caso 2 -->
                                    <div id="rpg-case-2" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">case</span> 2: <span class="syntax-comment"># Tentar arrombar</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-2"><span class="syntax-keyword">print</span>(<span class="syntax-string">"ROAARRR! Era um Monstro Mímica! Ele morde seus dedos. Corre!"</span>)</div>
                                    </div>

                                    <!-- Caso 3 -->
                                    <div id="rpg-case-3" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-purple-400">case</span> 3: <span class="syntax-comment"># Usar chave dourada</span></div>
                                        <div class="pl-4 opacity-50" id="rpg-block-3"><span class="syntax-keyword">print</span>(<span class="syntax-string">"CLICK! O baú se abre revelando o Cajado do Dev Pleno! +1000 XP"</span>)</div>
                                    </div>

                                    <!-- Caso Contrário -->
                                    <div id="rpg-case-d" class="pl-4 border-l-2 border-white/10 my-1 py-1 transition-all">
                                        <div><span class="syntax-keyword text-red-400">case</span> _:</div>
                                        <div class="pl-4 opacity-50" id="rpg-block-d"><span class="syntax-keyword">print</span>(<span class="syntax-string">"Opção 99... você assobia e vai embora. O baú fica lá para sempre."</span>)</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Interface do Jogo -->
                            <div class="flex flex-col items-center justify-center p-6 bg-black/60 rounded-xl border-4 border-gray-800 relative">
                                <div class="w-full text-center p-4 bg-gray-900 border-2 border-gray-700 rounded mb-6 min-h-[100px] flex items-center justify-center relative overflow-hidden">
                                    <!-- Visual feedback -->
                                    <div id="rpg-scene-icon" class="absolute opacity-10 blur-[2px] transition-all duration-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <i class="fas fa-box text-8xl"></i>
                                    </div>
                                    <p id="rpg-system-msg" class="text-gray-300 font-mono text-sm z-10">O que você fará?</p>
                                </div>

                                <div class="w-full space-y-3">
                                    <button onclick="playRpg(1)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group">
                                        <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 1:</span>
                                        <span class="text-gray-300 group-hover:text-white">Atacar o baú</span>
                                    </button>
                                    <button onclick="playRpg(2)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group">
                                        <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 2:</span>
                                        <span class="text-gray-300 group-hover:text-white">Tentar arrombar</span>
                                    </button>
                                    <button onclick="playRpg(3)" class="w-full text-left px-4 py-3 bg-[#4a044e]/40 hover:bg-[#4a044e]/80 border border-purple-500/50 rounded transition group flex justify-between items-center">
                                        <div>
                                            <span class="text-purple-400 font-bold mr-2 group-hover:text-white">Opção 3:</span>
                                            <span class="text-gray-300 group-hover:text-white">Usar a Chave Mágica</span>
                                        </div>
                                        <i class="fas fa-key text-yellow-500 opacity-0 group-hover:opacity-100 transition"></i>
                                    </button>
                                    <button onclick="playRpg(99)" class="w-full text-left px-4 py-3 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded transition group">
                                        <span class="text-gray-500 font-bold mr-2 group-hover:text-white">Opção 99:</span>
                                        <span class="text-gray-400 group-hover:text-white">Digitar qualquer lixo</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    let rpgCompletedFlags = new Set();

                    function playRpg(choice) {
                        // Reset animations/UI
                        ['1', '2', '3', 'd'].forEach(c => {
                            document.getElementById('rpg-case-'+c).classList.replace('border-purple-500', 'border-white/10');
                            document.getElementById('rpg-case-'+c).classList.remove('bg-purple-900/30');
                            document.getElementById('rpg-block-'+c).classList.replace('opacity-100', 'opacity-50');
                        });
                        
                        document.getElementById('rpg-switch').classList.remove('bg-purple-500/20');
                        
                        // Small delay to simulate execution flow
                        setTimeout(() => {
                            document.getElementById('rpg-switch').classList.add('bg-purple-500/20');
                        }, 100);

                        setTimeout(() => {
                            document.getElementById('rpg-switch').classList.remove('bg-purple-500/20');
                            
                            let targetId = choice;
                            let msg = "";
                            let icon = "";
                            let color = "";
                            
                            switch(choice) {
                                case 1:
                                    targetId = '1';
                                    msg = "> CLANG! Sua espada de ferro quebrou ao bater no baú encantado. -10 Dano.";
                                    icon = "fa-khanda";
                                    color = "text-red-500";
                                    rpgCompletedFlags.add(1);
                                    break;
                                case 2:
                                    targetId = '2';
                                    msg = "> ROAARRR! Era um Monstro Mímica! Ele morde seus dedos. Corre!";
                                    icon = "fa-teeth";
                                    color = "text-orange-500";
                                    rpgCompletedFlags.add(2);
                                    break;
                                case 3:
                                    targetId = '3';
                                    msg = "> CLICK! O baú se abre revelando o Cajado do Dev Pleno! +1000 XP";
                                    icon = "fa-gem";
                                    color = "text-green-500";
                                    rpgCompletedFlags.add(3);
                                    break;
                                default:
                                    targetId = 'd';
                                    msg = "> Opção 99... você assobia e vai embora. O baú fica lá para sempre.";
                                    icon = "fa-walking";
                                    color = "text-gray-400";
                                    rpgCompletedFlags.add('d');
                                    break;
                            }

                            // Highlight code
                            const caseBlock = document.getElementById('rpg-case-'+targetId);
                            const innerBlock = document.getElementById('rpg-block-'+targetId);
                            
                            caseBlock.classList.replace('border-white/10', 'border-purple-500');
                            caseBlock.classList.add('bg-purple-900/30');
                            innerBlock.classList.replace('opacity-50', 'opacity-100');
                            
                            // Update game UI
                            const sysMsg = document.getElementById('rpg-system-msg');
                            const iconEl = document.getElementById('rpg-scene-icon');
                            
                            sysMsg.textContent = msg;
                            sysMsg.className = "font-mono font-bold text-center z-10 " + color;
                            
                            iconEl.innerHTML = '<i class="fas ' + icon + ' text-8xl"></i>';
                            iconEl.className = "absolute transition-all duration-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 " + color + " opacity-20 blur-sm scale-110";
                            
                            setTimeout(() => {
                                iconEl.classList.remove('blur-sm', 'scale-110');
                            }, 50);

                            // Check complete
                            if (rpgCompletedFlags.size >= 3) {
                                setTimeout(() => {
                                    showNotification('Incrível! O Switch é perfeito para menus de jogos e sistemas.', 'success');
                                    markAsComplete();
                                }, 1500);
                            }

                        }, 400); // end delay
                    }
                </script>
            `
        },
        {
            id: 304,
            title: "Aula 14: Operadores Relacionais",
            duration: "60 min",
            objectives: ["Comparação de valores", "Maior, menor, igual", "Diferente"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Relacionais: A Balança do Código</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-blue-500">
                        <p class="mb-4 text-gray-300">
                            Os operadores relacionais são usados para <strong>comparar dois valores</strong>. 
                            O resultado dessa comparação nunca é um número, mas sempre uma resposta <strong class="text-blue-400">LÓGICA</strong>: <span class="text-green-400 font-bold">Verdadeiro</span> ou <span class="text-red-400 font-bold">Falso</span>.
                            Eles formam o "coração" das condições do <code>se</code> e do <code>enquanto</code>.
                        </p>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">></div>
                            <div class="font-bold mb-1">Maior que</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 > 5 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400"><</div>
                            <div class="font-bold mb-1">Menor que</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">5 < 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">==</div>
                            <div class="font-bold mb-1 text-sm">Igual a (Comparação)</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded px-2">5 == 5 <span class="text-green-400 font-bold">(V)</span> <br> <span class="text-red-400">(Não use = puro!)</span></div>
                        </div>
                         <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">>=</div>
                            <div class="font-bold mb-1">Maior ou Igual</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 >= 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400"><=</div>
                            <div class="font-bold mb-1">Menor ou Igual</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">8 <= 10 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                        <div class="glass p-4 text-center border border-white/5 hover:border-blue-500/50 transition">
                            <div class="text-3xl font-black mb-2 text-blue-400">!=</div>
                            <div class="font-bold mb-1 text-sm">Diferente de (ou <>)</div>
                            <div class="text-xs text-gray-400 bg-black/30 p-1 rounded">10 != 5 <span class="text-green-400 font-bold">(V)</span></div>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-blue-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-blue-600 text-white font-bold text-xs uppercase tracking-wider rounded-bl-lg">Simulador de Expressões</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-balance-scale text-blue-400 mr-2"></i>Balança Relacional</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Ajuste os valores dos "pesos" A e B e escolha um operador. A balança avaliará a expressão em tempo real. Teste pelo menos 4 operadores diferentes!
                        </p>

                        <div class="bg-black/40 p-6 rounded-xl border border-white/5">
                            
                            <!-- Scale Display -->
                            <div class="flex justify-center items-end h-40 mb-8 relative">
                                <!-- Base -->
                                                                                                <!-- Beam -->
                                                                
                                <!-- Panels -->
                                <div id="scale-left" class="absolute bottom-12 left-1/2 -translate-x-[128px] transition-transform duration-500 flex flex-col items-center">
                                                                        <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 border-2 border-white/10 relative">
                                        <span class="absolute top-1 left-1 text-[10px] text-white/50 font-bold">A</span>
                                        <span id="display-val-a" class="text-3xl font-black text-white">5</span>
                                    </div>
                                </div>
                                
                                <div id="scale-right" class="absolute bottom-12 left-1/2 translate-x-[128px] transition-transform duration-500 flex flex-col items-center">
                                                                        <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20 border-2 border-white/10 relative">
                                        <span class="absolute top-1 right-1 text-[10px] text-white/50 font-bold">B</span>
                                        <span id="display-val-b" class="text-3xl font-black text-white">5</span>
                                    </div>
                                </div>

                                <!-- Result Badge -->
                                <div id="scale-result" class="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-0 transition-opacity bg-gray-800 text-white border border-gray-600">
                                    Avaliando...
                                </div>
                            </div>

                            <!-- Controls -->
                            <div class="flex flex-col md:flex-row gap-4 items-center justify-center mt-8 bg-[#1e1e2e] py-4 px-6 rounded-xl border border-gray-700">
                                <div class="flex items-center gap-3 w-full md:w-auto">
                                    <span class="text-gray-400 font-bold">A:</span>
                                    <input type="range" id="val-a" min="0" max="20" value="5" class="w-full md:w-24 accent-blue-500" oninput="updateScale()">
                                </div>
                                
                                <select id="operator" class="bg-black border border-blue-500 text-blue-400 font-bold text-xl px-4 py-2 rounded-lg cursor-pointer hover:bg-white/5 focus:outline-none w-full md:w-auto text-center" onchange="updateScale()">
                                    <option value="==">==</option>
                                    <option value="!=">!=</option>
                                    <option value=">">></option>
                                    <option value="<"><</option>
                                    <option value=">=">>=</option>
                                    <option value="<="><=</option>
                                </select>
                                
                                <div class="flex items-center gap-3 w-full md:w-auto">
                                    <span class="text-gray-400 font-bold">B:</span>
                                    <input type="range" id="val-b" min="0" max="20" value="5" class="w-full md:w-24 accent-purple-500" oninput="updateScale()">
                                </div>
                            </div>

                            <!-- Expression Builder -->
                            <div class="mt-6 font-mono text-center">
                                <div class="text-gray-500 text-xs mb-2">Expressão Lógica (Como o computador lê):</div>
                                <div class="inline-flex items-center gap-3 px-6 py-3 bg-black/60 rounded-lg border border-white/10 text-lg flex-wrap justify-center">
                                    <span id="exp-a" class="text-blue-400 font-bold">5</span>
                                    <span id="exp-op" class="text-yellow-400">==</span>
                                    <span id="exp-b" class="text-purple-400 font-bold">5</span>
                                    <span class="text-gray-500 mx-2">=></span>
                                    <span id="exp-res" class="text-gray-500 font-bold">...</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <script>
                    let evaluatedOps = new Set();
                    let scaleInit = false;

                    function updateScale() {
                        const a = parseInt(document.getElementById('val-a').value);
                        const b = parseInt(document.getElementById('val-b').value);
                        const op = document.getElementById('operator').value;
                        
                        document.getElementById('display-val-a').textContent = a;
                        document.getElementById('display-val-b').textContent = b;
                        document.getElementById('exp-a').textContent = a;
                        document.getElementById('exp-b').textContent = b;
                        document.getElementById('exp-op').textContent = op;

                        let result = false;
                        
                        switch(op) {
                            case '==': result = (a == b); break;
                            case '!=': result = (a != b); break;
                            case '>':  result = (a > b); break;
                            case '<':  result = (a < b); break;
                            case '>=': result = (a >= b); break;
                            case '<=': result = (a <= b); break;
                        }

                        // Physical Animation (fake physics for visual feedback)
                        const beam = document.getElementById('scale-beam');
                        const pLeft = document.getElementById('scale-left');
                        const pRight = document.getElementById('scale-right');
                        
                        let rot = 0;
                        let dropLeft = 0;
                        let dropRight = 0;

                        if (a > b) {
                            rot = -15; dropLeft = 15; dropRight = -15;
                        } else if (b > a) {
                            rot = 15; dropLeft = -15; dropRight = 15;
                        }

                        beam.style.transform = "translateX(-50%) rotate(" + rot + "deg)";
                        pLeft.style.transform = "translate(min(-128px, -128px), " + dropLeft + "px) rotate(" + (-rot) + "deg)";
                        pRight.style.transform = "translate(max(128px, 128px), " + dropRight + "px) rotate(" + (-rot) + "deg)";

                        // Result Display
                        const resBadge = document.getElementById('scale-result');
                        const expRes = document.getElementById('exp-res');
                        
                        if (result) {
                            resBadge.textContent = "VERDADEIRO";
                            resBadge.className = "absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-100 transition-opacity bg-green-900 border border-green-500 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]";
                            expRes.textContent = "VERDADEIRO";
                            expRes.className = "text-green-400 font-bold";
                            
                            if (scaleInit) {
                                evaluatedOps.add(op);
                                checkBalancaComplete();
                            }
                            
                        } else {
                            resBadge.textContent = "FALSO";
                            resBadge.className = "absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold opacity-100 transition-opacity bg-red-900 border border-red-500 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]";
                            expRes.textContent = "FALSO";
                            expRes.className = "text-red-400 font-bold";
                            
                            if (scaleInit) {
                                evaluatedOps.add(op + '_falso'); // To encourage testing Falso too
                            }
                        }
                        
                        scaleInit = true; // Prevents autocomplete on load
                    }

                    function checkBalancaComplete() {
                        // Requires finding evaluating different operators
                        let uniqueBaseOps = new Set(Array.from(evaluatedOps).map(x => x.replace('_falso', '')));
                        
                        if (uniqueBaseOps.size >= 4) {
                            setTimeout(() => {
                                showNotification('Perfeito! Você dominou as comparações relacionais.', 'success');
                                markAsComplete();
                            }, 1000);
                        }
                    }
                    
                    // Trigger UI setup without triggering completion
                    setTimeout(() => {
                       scaleInit = false; 
                       updateScale();
                       scaleInit = true;
                    }, 100);
                </script>
            `
        },
        {
            id: 305,
            title: "Aula 15: Operadores Lógicos",
            duration: "60 min",
            objectives: ["E, OU, NÃO", "Tabela Verdade", "Condições Complexas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Operadores Lógicos: Portas Lógicas</h2>
                    
                    <div class="glass p-6 rounded-xl border-t-4 border-yellow-500">
                        <p class="mb-4 text-gray-300">
                            Enquanto os operadores relacionais combinam Variáveis (ex: A > B), os <strong>Operadores Lógicos</strong> existem para combinar <strong>Condições inteiras</strong>.<br>
                            Eles formam expressões complexas e funcionam exatamente como circuitos elétricos.
                        </p>
                    </div>
                    
                    <div class="space-y-4 mt-6">
                        <!-- AND -->
                        <div class="glass p-4 border-l-4 border-blue-500 hover:bg-blue-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-link absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-blue-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-blue-400 text-lg mb-2">E (AND) - O Exigente</h3>
                            <p class="text-sm text-gray-300 mb-2"><strong>Todas</strong> as condições têm que ser verdadeiras para o resultado final ser Verdadeiro. É como um circuito em série: se um fio cortar, a energia para.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-blue-300 border border-blue-500/20">se (temIngresso <span class="text-blue-500 font-bold">E</span> maiorDe18)</code>
                        </div>
                        
                        <!-- OR -->
                        <div class="glass p-4 border-l-4 border-purple-500 hover:bg-purple-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-code-branch absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-purple-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-purple-400 text-lg mb-2">OU (OR) - O Flexível</h3>
                            <p class="text-sm text-gray-300 mb-2">Basta que <strong>pelo menos UMA</strong> condição seja verdadeira para o resultado final ser Verdadeiro. Só será Falso se TODAS falharem. É como oferecer opções de pagamento.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-purple-300 border border-purple-500/20">se (temDinheiro <span class="text-purple-500 font-bold">OU</span> temCartao)</code>
                        </div>
                        
                        <!-- NOT -->
                        <div class="glass p-4 border-l-4 border-red-500 hover:bg-red-900/10 transition relative overflow-hidden group">
                            <i class="fas fa-exchange-alt absolute right-4 top-1/2 -translate-y-1/2 text-5xl opacity-5 text-red-500 group-hover:scale-110 group-hover:opacity-10 transition"></i>
                            <h3 class="font-bold text-red-400 text-lg mb-2">NÃO (NOT) - O do Contra</h3>
                            <p class="text-sm text-gray-300 mb-2">Ele simplesmente <strong>inverte</strong> a lógica. O que era Verdadeiro vira Falso, e o que era Falso vira Verdadeiro.</p>
                            <code class="block bg-black/50 p-3 rounded text-sm text-red-300 border border-red-500/20">se (<span class="text-red-500 font-bold">NAO</span> chovendo)</code>
                        </div>
                    </div>

                    <div class="lab-box mt-8 border border-yellow-500/30 relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-2 bg-yellow-600 text-black font-bold text-xs uppercase tracking-wider rounded-bl-lg">Circuito Lógico</div>
                        <h3 class="text-xl font-bold mb-3 mt-4"><i class="fas fa-microchip text-yellow-400 mr-2"></i>Painel Mestre: Lançamento de Foguete</h3>
                        <p class="text-gray-300 text-sm mb-6">
                            Sua missão: Acender a Lâmpada Mestre (Lançar Fogete). 
                            Alterne os Operadores Lógicos (E / OU) clicando no bloco central e ligue/desligue as Chaves. 
                            Experimente as combinações!
                        </p>

                        <div class="bg-[#111] p-6 rounded-xl border-2 border-gray-800 shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]">
                            
                            <!-- The Circuit Board -->
                            <div class="flex flex-col md:flex-row items-center justify-between gap-8 h-full min-h-[250px] relative">
                                
                                <!-- LEFT: The Switches (Inputs) -->
                                <div class="flex flex-col gap-8 z-10 w-full md:w-auto">
                                    
                                    <!-- Switch A -->
                                    <div class="flex items-center gap-4 bg-gray-900 p-3 rounded-lg border border-gray-700 w-full md:w-48 shadow-lg">
                                                                                <div class="flex-1 font-mono text-xs text-gray-400">Combustível<br>Chave A</div>
                                        <label class="relative inline-flex items-center cursor-pointer scale-110">
                                            <input type="checkbox" id="switch-a" class="sr-only peer" onchange="updateLogicPanel()">
                                                                                    </label>
                                    </div>
                                    
                                    <!-- Switch B -->
                                    <div class="flex items-center gap-4 bg-gray-900 p-3 rounded-lg border border-gray-700 w-full md:w-48 shadow-lg">
                                                                                <div class="flex-1 font-mono text-xs text-gray-400">Tempo Bom<br>Chave B</div>
                                        <label class="relative inline-flex items-center cursor-pointer scale-110">
                                            <input type="checkbox" id="switch-b" class="sr-only peer" onchange="updateLogicPanel()">
                                                                                    </label>
                                    </div>
                                </div>

                                <!-- Wires (SVG Lines between nodes) -->
                                <svg class="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style="z-index: 0;">
                                    <!-- Line A to Center -->
                                    <path id="wire-a" d="M 200 65 L 280 65 L 320 120" stroke="#333" stroke-width="4" fill="none" class="transition-colors duration-300"/>
                                    <!-- Line B to Center -->
                                    <path id="wire-b" d="M 200 185 L 280 185 L 320 130" stroke="#333" stroke-width="4" fill="none" class="transition-colors duration-300"/>
                                    <!-- Line Center to Output -->
                                    <path id="wire-out" d="M 450 125 L 550 125" stroke="#333" stroke-width="6" fill="none" class="transition-colors duration-300"/>
                                </svg>

                                <!-- MIDDLE: The Logic Gate (Operator) -->
                                <div class="z-10 group relative cursor-pointer" onclick="toggleGate()">
                                                                        <div id="logic-gate" class="relative bg-gray-900 border-2 border-blue-500 text-blue-400 p-6 rounded-lg shadow-2xl flex flex-col items-center justify-center w-36 h-36 transition-colors mx-auto">
                                        <div class="text-xs text-center text-gray-500 mb-2 uppercase tracking-widest font-bold">Porta Lógica</div>
                                        <div id="gate-label" class="text-4xl font-black mb-1">E</div>
                                        <div id="gate-desc" class="text-[10px] text-center text-blue-300/50 leading-tight">PRECISA DOS 2</div>
                                        
                                        <!-- Interactive hint -->
                                        <div class="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-[10px] text-gray-400 border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition shadow-lg pointer-events-none">Clique para mudar</div>
                                    </div>
                                </div>

                                <!-- RIGHT: The Output (Lamp/Rocket) -->
                                <div class="z-10 bg-gray-900 border-2 border-gray-700 p-6 rounded-xl flex flex-col items-center justify-center w-full md:w-40 h-48 shadow-2xl relative" id="output-box">
                                                                        <i id="lamp-icon" class="fas fa-rocket text-6xl text-gray-600 mb-4 transition-all duration-500 drop-shadow-none z-10 transform"></i>
                                    <div id="output-label" class="font-bold text-gray-500 font-mono text-center z-10 transition-colors text-sm">STATUS: ABORTADO</div>
                                </div>
                                
                            </div>

                            <!-- Evaluation Console -->
                            <div class="mt-8 bg-black/80 p-4 rounded-lg border border-white/5 font-mono text-sm overflow-x-auto whitespace-nowrap">
                                <span class="text-blue-400">CÓDIGO:</span> 
                                <span class="text-gray-300">se ( Combustivel </span>
                                <span id="code-gate" class="text-blue-500 font-bold mx-1">E</span>
                                <span class="text-gray-300">Tempo_Bom ) entao { Lançar! }</span>
                                <br>
                                <span class="text-yellow-400">TESTE:&nbsp;&nbsp;</span> 
                                <span class="text-gray-300">se ( </span>
                                <span id="val-a" class="text-red-400 font-bold">FALSO</span>
                                <span id="val-gate" class="text-blue-500 font-bold mx-2">E</span>
                                <span id="val-b" class="text-red-400 font-bold">FALSO</span>
                                <span class="text-gray-300"> ) => </span>
                                <span id="val-res" class="text-red-500 font-bold ml-2">FALSO</span>
                            </div>

                        </div>
                    </div>
                </div>

                <script>
                    let currentGate = 'E'; // E, OU
                    let logicalOpsTested = { 'E': false, 'OU': false };
                    let panelInit = false;

                    function toggleGate() {
                        const gateBox = document.getElementById('logic-gate');
                        const gateLabel = document.getElementById('gate-label');
                        const gateDesc = document.getElementById('gate-desc');
                        const codeGate = document.getElementById('code-gate');
                        const valGate = document.getElementById('val-gate');

                        if (currentGate === 'E') {
                            currentGate = 'OU';
                            // Update Gate UI to OU (Purple)
                            gateBox.classList.replace('border-blue-500', 'border-purple-500');
                            gateBox.classList.replace('text-blue-400', 'text-purple-400');
                            gateLabel.textContent = 'OU';
                            gateDesc.textContent = 'BASTA 1';
                            gateDesc.classList.replace('text-blue-300/50', 'text-purple-300/50');
                            
                            // Update Code Display
                            codeGate.textContent = 'OU';
                            codeGate.classList.replace('text-blue-500', 'text-purple-500');
                            valGate.textContent = 'OU';
                            valGate.classList.replace('text-blue-500', 'text-purple-500');
                            
                            // Parent Glow
                            gateBox.parentElement.querySelector('div.absolute').classList.replace('from-blue-600', 'from-purple-600');
                        } else {
                            currentGate = 'E';
                            // Update Gate UI to E (Blue)
                            gateBox.classList.replace('border-purple-500', 'border-blue-500');
                            gateBox.classList.replace('text-purple-400', 'text-blue-400');
                            gateLabel.textContent = 'E';
                            gateDesc.textContent = 'PRECISA DOS 2';
                            gateDesc.classList.replace('text-purple-300/50', 'text-blue-300/50');
                            
                            // Update Code Display
                            codeGate.textContent = 'E';
                            codeGate.classList.replace('text-purple-500', 'text-blue-500');
                            valGate.textContent = 'E';
                            valGate.classList.replace('text-purple-500', 'text-blue-500');
                            
                            // Parent Glow
                            gateBox.parentElement.querySelector('div.absolute').classList.replace('from-purple-600', 'from-blue-600');
                        }
                        
                        updateLogicPanel();
                    }

                    function updateLogicPanel() {
                        const a = document.getElementById('switch-a').checked;
                        const b = document.getElementById('switch-b').checked;
                        
                        // Update LEDs
                        document.getElementById('led-a').className = "w-3 h-3 rounded-full " + (a ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-red-500");
                        document.getElementById('led-b').className = "w-3 h-3 rounded-full " + (b ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-red-500");
                        
                        // Try to update wires if they exist (mobile might hide them)
                        const wireA = document.getElementById('wire-a');
                        const wireB = document.getElementById('wire-b');
                        if(wireA) wireA.setAttribute('stroke', a ? "#22c55e" : "#333");
                        if(wireB) wireB.setAttribute('stroke', b ? "#22c55e" : "#333");

                        // Update Console Values
                        const elValA = document.getElementById('val-a');
                        elValA.textContent = a ? "VERD." : "FALSO";
                        elValA.className = "font-bold " + (a ? "text-green-400" : "text-red-400");
                        
                        const elValB = document.getElementById('val-b');
                        elValB.textContent = b ? "VERD." : "FALSO";
                        elValB.className = "font-bold " + (b ? "text-green-400" : "text-red-400");

                        // Evaluate Logic
                        let result = false;
                        if (currentGate === 'E') {
                            result = a && b;
                            if(result && panelInit) logicalOpsTested['E'] = true;
                        } else if (currentGate === 'OU') {
                            result = a || b;
                            if(result && panelInit) logicalOpsTested['OU'] = true;
                        }

                        // Update Output Wire
                        const wireOut = document.getElementById('wire-out');
                        if(wireOut) wireOut.setAttribute('stroke', result ? "#22c55e" : "#333");

                        // Update Output Box
                        const outBox = document.getElementById('output-box');
                        const outGlow = document.getElementById('output-glow');
                        const lamp = document.getElementById('lamp-icon');
                        const outLabel = document.getElementById('output-label');
                        const valRes = document.getElementById('val-res');

                        if (result) {
                            outBox.classList.replace('border-gray-700', 'border-green-500');
                            outGlow.classList.replace('opacity-0', 'opacity-100');
                            lamp.className = "fas fa-rocket text-6xl text-white mb-4 transition-all duration-500 z-10 transform -translate-y-4 shadow-xl";
                            
                            lamp.style.filter = "drop-shadow(0 20px 20px rgba(34,197,94,0.8))";
                            
                            outLabel.textContent = "LANÇAR!";
                            outLabel.className = "font-black text-green-400 text-xl z-10 transition-colors animate-pulse";
                            
                            valRes.textContent = "VERDADEIRO";
                            valRes.className = "text-green-500 font-bold ml-2 bg-green-900/30 px-2 py-1 rounded";
                            
                            if (panelInit) {
                                checkLogicComplete();
                            }
                        } else {
                            outBox.classList.replace('border-green-500', 'border-gray-700');
                            outGlow.classList.replace('opacity-100', 'opacity-0');
                            lamp.className = "fas fa-rocket text-6xl text-gray-600 mb-4 transition-all duration-500 drop-shadow-none z-10 transform translate-y-0";
                            lamp.style.filter = "none";
                            
                            outLabel.textContent = "ABORTADO";
                            outLabel.className = "font-bold text-gray-500 font-mono text-center z-10 transition-colors text-sm";
                            
                            valRes.textContent = "FALSO";
                            valRes.className = "text-red-500 font-bold ml-2 bg-red-900/30 px-2 py-1 rounded";
                        }
                    }

                    function checkLogicComplete() {
                        if (logicalOpsTested['E'] && logicalOpsTested['OU']) {
                            setTimeout(() => {
                                showNotification('Fantástico! Você provou que entende Operadores Lógicos.', 'success');
                                markAsComplete();
                            }, 1500);
                        }
                    }
                    
                    // Init logic board
                    setTimeout(() => {
                        panelInit = false;
                        updateLogicPanel();
                        panelInit = true;
                    }, 100);
                </script>
            `
        }
    ]
};
