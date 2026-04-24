export const module9 = {
    id: 9,
    title: "Módulo 9: Recursividade",
    description: "Funções que chamam a si mesmas",
    icon: "fa-infinity",
    color: "from-violet-500 to-purple-500",
    lessons: [
        {
            id: 901,
            title: "Aula 41: O que é Recursão?",
            duration: "60 min",
            objectives: ["Conceito", "Caso Base", "Passo Recursivo"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Recursividade</h2>
                    <p class="text-gray-300">
                        Uma função que chama a si mesma para resolver um problema menor de forma repetitiva até atingir uma condição de parada (Caso Base).
                    </p>
                    
                    <div class="lab-box mt-4 border-violet-500/30">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg text-violet-400"><i class="fas fa-layer-group mr-2"></i>Laboratório: Bonecas Matryoshka</h3>
                            <button onclick="resetDolls()" class="text-violet-400 hover:text-violet-300 text-sm bg-violet-500/10 px-3 py-1 rounded transition"><i class="fas fa-redo mr-1"></i>Reset</button>
                        </div>
                        <p class="mb-4 text-sm text-gray-300">
                            Clique na boneca para abri-la. Ela só vai parar de revelar uma boneca menor quando chegar no "Caso Base" (Tamanho 0).
                        </p>
                        
                        <div class="grid md:grid-cols-2 gap-6 items-center">
                            <div class="flex flex-col items-center justify-center min-h-[220px] relative bg-black/20 rounded-xl border border-white/5" id="matryoshka-container">
                                <div id="doll-5" class="relative group cursor-pointer transition-transform hover:scale-105" onclick="openDoll(5)">
                                    <i class="fas fa-female text-[120px] text-violet-600 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"></i>
                                    <div class="absolute inset-0 flex items-center justify-center">
                                        <span class="bg-black/90 px-2 py-0.5 rounded font-bold text-xs text-violet-300 border border-violet-500/50 shadow-lg group-hover:bg-violet-600 group-hover:text-white transition">abrir(5)</span>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-black/50 p-4 rounded-xl border border-white/10 h-full flex flex-col justify-start">
                                <h4 class="font-bold text-xs text-gray-500 uppercase tracking-widest mb-3 border-b border-white/10 pb-2">Terminal de Execução</h4>
                                <div class="font-mono text-xs text-gray-300 flex flex-col gap-2 overflow-y-auto max-h-[160px]" id="doll-log">
                                    <span class="text-gray-500">> Aguardando primeira chamada...</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    function openDoll(size) {
                        const container = document.getElementById('matryoshka-container');
                        const log = document.getElementById('doll-log');
                        const currentDoll = document.getElementById('doll-' + size);
                        
                        if (!currentDoll) return;

                        if (size === 5) log.innerHTML = "<span class='text-blue-400'>> chamada inicial abrir(5)</span>";

                        // Animate current doll opening/fading
                        currentDoll.className = "relative group scale-125 opacity-0 transition-all duration-300";
                        
                        setTimeout(() => {
                            currentDoll.remove(); // remove old doll
                            
                            const nextSize = size - 1;
                            let html = '';
                            
                            if (nextSize > 0) {
                                // Recursive step
                                const iconSizes = {4: '100px', 3: '80px', 2: '60px', 1: '40px'};
                                const colors = {4: 'text-purple-500', 3: 'text-fuchsia-500', 2: 'text-pink-500', 1: 'text-rose-500'};
                                const shadowColors = {4: '168,85,247', 3: '217,70,239', 2: '236,72,153', 1: '244,63,94'};
                                
                                html = \`
                                    <div id="doll-\${nextSize}" class="relative group cursor-pointer transition-transform hover:scale-110 animate-fade-in-up" onclick="openDoll(\${nextSize})">
                                        <i class="fas fa-female text-[\${iconSizes[nextSize]}] \${colors[nextSize]} drop-shadow-[0_0_10px_rgba(\${shadowColors[nextSize]},0.5)]"></i>
                                        <div class="absolute inset-0 flex items-center justify-center">
                                            <span class="bg-black/80 px-2 py-0.5 rounded font-bold text-[10px] text-white border border-white/20 shadow-lg group-hover:bg-white/20 transition">abrir(\${nextSize})</span>
                                        </div>
                                    </div>
                                \`;
                                log.innerHTML += \`<span class="text-gray-300">  ↳ <span class="text-purple-400">abrir(\${nextSize})</span> ...criando subproblema</span>\`;
                            } else {
                                // Base Case
                                html = \`
                                    <div class="flex flex-col items-center animate-bounce-short">
                                        <i class="fas fa-gem text-5xl text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]"></i>
                                        <span class="mt-4 font-bold text-yellow-400 bg-black/80 px-3 py-1 text-sm rounded border border-yellow-500/50">CASO BASE ATINGIDO</span>
                                        <span class="text-xs text-gray-400 mt-2">Fim da recursão!</span>
                                    </div>
                                \`;
                                log.innerHTML += \`<span class="text-yellow-400 font-bold mt-2">> IF (tamanho == 0) -> PARAR!</span>\`;
                            }
                            
                            container.innerHTML = html;
                            // Scroll log to bottom
                            log.scrollTop = log.scrollHeight;
                            
                        }, 300);
                    }

                    function resetDolls() {
                        const container = document.getElementById('matryoshka-container');
                        const log = document.getElementById('doll-log');
                        
                        container.innerHTML = \`
                            <div id="doll-5" class="relative group cursor-pointer transition-transform hover:scale-105 animate-fade-in" onclick="openDoll(5)">
                                <i class="fas fa-female text-[120px] text-violet-600 drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]"></i>
                                <div class="absolute inset-0 flex items-center justify-center">
                                    <span class="bg-black/90 px-2 py-0.5 rounded font-bold text-xs text-violet-300 border border-violet-500/50 shadow-lg group-hover:bg-violet-600 group-hover:text-white transition">abrir(5)</span>
                                </div>
                            </div>
                        \`;
                        log.innerHTML = \`<span class="text-gray-500">> Aguardando primeira chamada...</span>\`;
                    }
                </script>
            `
        },
        {
            id: 902,
            title: "Aula 42: Fatorial",
            duration: "60 min",
            objectives: ["Matemática Recursiva", "5! = 5 * 4!", "Rastreio"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Exemplo Clássico: Fatorial</h2>
                    <p class="text-gray-300">
                        O cálculo de fatorial <strong>5!</strong> (5 * 4 * 3 * 2 * 1) é perfeito para entender a <strong>Pilha de Execução (Call Stack)</strong> da memória.
                    </p>
                    
                    <div class="lab-box border-blue-500/30">
                        <div class="flex items-center justify-between mb-4">
                            <h3 class="font-bold text-lg text-blue-400"><i class="fas fa-layer-group mr-2"></i>Laboratório: Call Stack Explorer</h3>
                            <div class="flex gap-2">
                                <button onclick="stepFac()" class="btn-primary py-1 px-4 text-sm rounded shadow-lg shadow-blue-500/30"><i class="fas fa-step-forward mr-2"></i>Próximo Passo</button>
                                <button onclick="resetFac()" class="bg-white/10 hover:bg-white/20 py-1 px-3 text-sm rounded transition"><i class="fas fa-redo"></i></button>
                            </div>
                        </div>
                        
                        <div class="grid md:grid-cols-2 gap-6 relative">
                            <!-- Code Execution -->
                            <div class="code-editor p-4 text-sm relative">
                                <span class="syntax-keyword">def</span> fatorial(n) <span class="text-yellow-400 text-xs ml-2 font-bold" id="fac-n-val"></span><br>
                                &nbsp;&nbsp;<span id="fac-line-1" class="transition-colors px-1 rounded"><span class="syntax-keyword">if</span> (n == 1)</span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span id="fac-line-2" class="transition-colors px-1 rounded"><span class="syntax-keyword">return</span> 1</span> <span class="syntax-comment">// Caso Base</span><br>
                                &nbsp;&nbsp;<span id="fac-line-3" class="transition-colors px-1 rounded"><span class="syntax-keyword">else:</span></span><br>
                                &nbsp;&nbsp;&nbsp;&nbsp;<span id="fac-line-4" class="transition-colors px-1 rounded"><span class="syntax-keyword">return</span> n * fatorial(n - 1)</span><br>
                                &nbsp;&nbsp;<br>
                                
                                
                                <div class="mt-4 p-3 bg-black/50 border border-white/10 rounded min-h-[80px]">
                                    <div class="text-xs text-gray-500 mb-1">Status da Execução:</div>
                                    <div id="fac-msg" class="font-bold text-blue-400 text-[13px] leading-tight">Aguardando início de fatorial(5)...</div>
                                </div>
                            </div>
                            
                            <!-- Call Stack Visual -->
                            <div class="bg-black/40 rounded-xl border border-white/10 p-4 h-[300px] flex flex-col justify-end relative shadow-inner overflow-hidden">
                                <h4 class="absolute top-4 left-4 font-bold text-xs text-gray-500 uppercase tracking-widest bg-black/80 px-2 py-1 rounded z-10"><i class="fas fa-database mr-1"></i>Pilha de Execução (RAM)</h4>
                                <div id="fac-stack" class="flex flex-col-reverse gap-2 overflow-y-auto w-full mt-10 z-0">
                                    <!-- Stack items -->
                                    <div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-6 flex flex-col items-center justify-center gap-2">
                            <span class="text-gray-400 text-xs uppercase tracking-widest font-bold">Resultado Final (fatorial de 5):</span>
                            <div id="fac-result" class="text-3xl font-mono font-bold text-gray-600 bg-black/50 px-8 py-2 rounded-xl border border-white/5 transition-all duration-500">???</div>
                        </div>
                    </div>
                </div>

                <script>
                    var facState = 0; // 0=start, 1-4=pushing, 5=base, 6-9=popping, 10=done
                    var facN = 5;
                    var stack = [];
                    
                    function resetFac() {
                        facState = 0;
                        facN = 5;
                        stack = [];
                        document.getElementById('fac-stack').innerHTML = '<div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>';
                        document.getElementById('fac-result').innerText = '???';
                        document.getElementById('fac-result').className = 'text-3xl font-mono font-bold text-gray-600 bg-black/50 px-8 py-2 rounded-xl border border-white/5 transition-all duration-500';
                        document.getElementById('fac-n-val').innerText = '';
                        document.getElementById('fac-msg').innerText = 'Aguardando início de fatorial(5)...';
                        document.getElementById('fac-msg').className = 'font-bold text-blue-400 text-[13px] leading-tight';
                        
                        [1,2,3,4].forEach(i => document.getElementById('fac-line-'+i).className = 'transition-colors px-1 rounded');
                    }
                    
                    function hl(line) {
                        [1,2,3,4].forEach(i => document.getElementById('fac-line-'+i).className = 'transition-colors px-1 rounded');
                        if(line) document.getElementById('fac-line-'+line).className = 'transition-colors px-1 rounded bg-blue-500/30 text-blue-200';
                    }

                    function renderStack() {
                        const container = document.getElementById('fac-stack');
                        if(stack.length === 0) {
                            container.innerHTML = '<div class="text-center text-gray-600 text-xs opacity-50 py-4 border border-dashed border-gray-600 rounded mt-auto">Pilha Vazia</div>';
                            return;
                        }
                        
                        let html = '';
                        // Render Top to Bottom
                        [...stack].reverse().forEach((frame, idx) => {
                            const isTop = (idx === 0);
                            
                            html += \`
                                <div class="w-full bg-blue-900/30 border \${isTop ? 'border-blue-400 shadow-[0_0_15px_rgba(56,189,248,0.3)] animate-fade-in-up' : 'border-blue-500/20 opacity-60'} rounded p-3 flex justify-between items-center transition-all duration-300">
                                    <div class="font-mono text-sm font-bold text-white"><span class="text-blue-300">fatorial</span>(\${frame.n})</div>
                                    <div class="text-[10px] font-mono \${frame.val === '?' ? 'text-gray-400 bg-black/50 px-2 py-1 rounded border border-white/10' : 'text-green-400 font-bold bg-green-500/10 border border-green-500/30 px-2 py-1 rounded shadow-[0_0_10px_rgba(74,222,128,0.2)]'}">
                                        \${frame.val === '?' ? (\`Retorno Pendente ( \${frame.n} * fac(\${frame.n-1}) )\`) : 'Retornando: ' + frame.val}
                                    </div>
                                </div>
                            \`;
                        });
                        container.innerHTML = html;
                        container.scrollTop = 0; // Keep top visible
                    }

                    function stepFac() {
                        const msg = document.getElementById('fac-msg');
                        const nVal = document.getElementById('fac-n-val');
                        
                        if (facState === 10) {
                            resetFac();
                            return;
                        }
                        
                        if(facState < 4) {
                            // PUSHING PHASE (from n=5 down to n=2)
                            nVal.innerText = \`// n = \${facN}\`;
                            hl(4);
                            stack.push({n: facN, val: '?'});
                            msg.innerHTML = \`<span class='text-yellow-400'>n (\${facN}) != 1</span>. Pausando execução atual.<br>Empilhando nova chamada para <span class='text-purple-400 font-bold'>fatorial(\${facN-1})</span>\`;
                            renderStack();
                            facN--;
                            facState++;
                        } else if(facState === 4) {
                            // BASE CASE n=1
                            nVal.innerText = \`// n = 1\`;
                            hl(2);
                            stack.push({n: 1, val: 1});
                            msg.innerHTML = "Chegamos ao <span class='text-green-400 font-bold'>CASO BASE (n == 1)</span>.<br>Retorna 1 direto, sem chamar nova função.";
                            renderStack();
                            facState++;
                        } else if(facState >= 5 && facState < 9) {
                            // POPPING PHASE
                            hl(4); 
                            const popped = stack.pop();
                            const currentTop = stack[stack.length - 1]; 
                            
                            if(currentTop) {
                                // Resolving
                                const calcVal = currentTop.n * popped.val;
                                msg.innerHTML = \`<span class='text-green-400'>fatorial(\${popped.n}) retornou \${popped.val}</span>. <br>Resolvendo pendência: <span class='text-white font-bold text-lg'>\${currentTop.n} * \${popped.val} = \${calcVal}</span>\`;
                                currentTop.val = calcVal;
                                nVal.innerText = \`// n = \${currentTop.n}\`;
                            }
                            
                            renderStack();
                            facState++;
                        } else if (facState === 9) {
                            // FINISHED
                            hl(0);
                            nVal.innerText = '';
                            const finalVal = stack.pop().val;
                            renderStack();
                            msg.innerHTML = "Pilha completamente esvaziada!<br>Todas as pendências resolvidas.";
                            msg.className = "font-bold text-green-400 text-[13px] leading-tight";
                            
                            const resBox = document.getElementById('fac-result');
                            resBox.innerText = finalVal;
                            resBox.className = 'text-5xl font-mono font-bold text-green-400 bg-green-500/10 px-10 py-4 rounded-xl border-2 border-green-500/50 shadow-[0_0_40px_rgba(74,222,128,0.3)] animate-bounce-short';
                            facState = 10;
                        }
                    }
                </script>
            `
        },
        {
            id: 903,
            title: "Aula 43: Fibonacci",
            duration: "60 min",
            objectives: ["Sequência", "Dupla Recursão", "Árvore de Chamadas"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Fibonacci e a Árvore de Recursão</h2>
                    <p class="text-gray-300">
                        Cada número é a soma dos dois anteriores. Na programação, <code class="bg-black/50 px-1 rounded text-fuchsia-300">fib(n) = fib(n-1) + fib(n-2)</code> significa que a função se divide em DUAS a cada passo, criando subproblemas repetidos.
                    </p>
                    
                    <div class="lab-box border-fuchsia-500/30">
                        <div class="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
                            <h3 class="font-bold text-lg text-fuchsia-400"><i class="fas fa-sitemap mr-2"></i>Laboratório: Árvore de Chamadas</h3>
                            <div class="flex flex-wrap justify-center items-center gap-4">
                                <div class="text-sm">
                                    <label class="text-gray-400 mr-2">Calcular:</label>
                                    <select id="fib-n-select" class="bg-black/50 border border-white/20 rounded px-3 py-1.5 outline-none text-white focus:border-fuchsia-500 transition cursor-pointer">
                                        <option value="3">Fib(3)</option>
                                        <option value="4" selected>Fib(4)</option>
                                        <option value="5">Fib(5)</option>
                                    </select>
                                </div>
                                <button onclick="startFibTree()" class="btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-fuchsia-500/30"><i class="fas fa-play mr-2"></i>Gerar Árvore</button>
                                <button onclick="resetFibTree()" class="bg-white/10 hover:bg-white/20 py-1.5 px-3 text-sm rounded transition cursor-pointer"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                        
                        <div class="bg-black/40 rounded-xl border border-white/10 p-4 h-[350px] overflow-auto relative shadow-inner">
                            <div id="fib-tree-container" class="flex flex-col items-center justify-start min-w-[600px] w-full pt-4 h-full relative">
                                <div class="text-gray-500 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 italic">
                                    Selecione um número e clique em "Gerar Árvore"
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-4 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
                            <div class="flex-1 bg-black/50 px-4 py-3 rounded border border-white/5 flex items-center justify-between">
                                <span class="text-gray-400 uppercase tracking-widest text-xs">Total de Chamadas</span>
                                <span id="fib-call-count" class="font-bold text-fuchsia-400 text-2xl font-mono leading-none">0</span>
                            </div>
                            <div class="flex-1 bg-black/50 px-4 py-3 rounded border border-white/5 flex items-center justify-between">
                                <span class="text-gray-400 uppercase tracking-widest text-xs">Resultado</span>
                                <span id="fib-result-val" class="font-bold text-green-400 text-2xl font-mono leading-none">-</span>
                            </div>
                        </div>
                        <div class="bg-rose-500/10 border-l-4 border-rose-500 p-3 mt-4 rounded-r">
                            <p class="text-xs text-rose-300">
                                <i class="fas fa-lightbulb text-rose-400 mr-2"></i><strong>Note o desperdício:</strong> Os mesmos cálculos (ex: Fib(2)) são refeitos várias vezes. Isso mostra o alto custo de uma recursão ingênua!
                            </p>
                        </div>
                    </div>
                </div>

                <style>
                    .fib-node { transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
                    .fib-line { transform-origin: top left; z-index: 0; pointer-events: none; }
                </style>
                <script>
                    var fibCallCount = 0;
                    var fibQueue = [];
                    var fibTimer = null;
                    const fibContainer = document.getElementById('fib-tree-container');
                    
                    function resetFibTree() {
                        clearTimeout(fibTimer);
                        fibCallCount = 0;
                        fibQueue = [];
                        fibContainer.innerHTML = \`<div class="text-gray-500 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 italic">Selecione um número e clique em "Gerar Árvore"</div>\`;
                        document.getElementById('fib-call-count').innerText = '0';
                        document.getElementById('fib-result-val').innerText = '-';
                    }

                    function calculateFib(n) {
                        if(n <= 1) return n;
                        return calculateFib(n-1) + calculateFib(n-2);
                    }

                    // Structure generation
                    function buildFibTreeStruct(n, x, y, width, idStr, pX=null, pY=null) {
                        let node = { n: n, x: x, y: y, pX: pX, pY: pY, id: idStr, left: null, right: null };
                        if (n > 1) {
                            node.left = buildFibTreeStruct(n-1, x - width/2, y + 65, width/2.2, idStr + 'L', x, y);
                            node.right = buildFibTreeStruct(n-2, x + width/2, y + 65, width/2.2, idStr + 'R', x, y);
                        }
                        return node;
                    }

                    function enqueueFibNodes(node) {
                        fibQueue.push(node);
                        if(node.left) enqueueFibNodes(node.left);
                        if(node.right) enqueueFibNodes(node.right);
                    }

                    function startFibTree() {
                        resetFibTree();
                        fibContainer.innerHTML = '<div id="fib-canvas" class="w-[800px] h-[350px] relative mx-auto"></div>'; // Fixed size canvas centered
                        
                        const n = parseInt(document.getElementById('fib-n-select').value);
                        
                        // Root at 50% width
                        const root = buildFibTreeStruct(n, 50, 20, 30, 'root');
                        enqueueFibNodes(root);
                        
                        drawNextFibNode();
                        setTimeout(() => {
                           document.getElementById('fib-result-val').innerText = calculateFib(n);
                        }, 500);
                    }

                    function drawNextFibNode() {
                        if (fibQueue.length === 0) return;
                        
                        const node = fibQueue.shift();
                        fibCallCount++;
                        document.getElementById('fib-call-count').innerText = fibCallCount;
                        
                        const canvas = document.getElementById('fib-canvas');
                        
                        // Draw line to parent first (if it has one)
                        if (node.pX !== null && node.pY !== null) {
                            // Convert percentages to roughly pixels for line math
                            const canvasW = 800; // matching wrapper w-[800px]
                            const x1 = (node.pX / 100) * canvasW;
                            const y1 = node.pY + 20; // offset from parent center down
                            const x2 = (node.x / 100) * canvasW;
                            const y2 = node.y + 10;
                            
                            const length = Math.sqrt((x2-x1)*(x2-x1) + (y2-y1)*(y2-y1));
                            const angle  = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
                            
                            const line = document.createElement('div');
                            line.className = 'fib-line absolute h-[2px] bg-white/20 animate-fade-in';
                            line.style.width = length + 'px';
                            line.style.left = x1 + 'px';
                            line.style.top = y1 + 'px';
                            line.style.transform = \`rotate(\${angle}deg)\`;
                            canvas.appendChild(line);
                        }

                        // Determine type/color
                        const isBase = (node.n <= 1);
                        const bgColor = isBase ? 'bg-green-500/20 border-green-400 text-green-300' : 'bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-100';
                        const shadow = isBase ? 'shadow-[0_0_15px_rgba(74,222,128,0.4)]' : 'shadow-[0_0_15px_rgba(217,70,239,0.4)]';
                        const scaleIn = isBase ? 'animate-bounce-short' : 'animate-fade-in';
                        
                        // Create Node HTML
                        const nodeEl = document.createElement('div');
                        nodeEl.id = 'fib-node-' + node.id;
                        nodeEl.className = \`fib-node absolute flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 \${bgColor} \${shadow} \${scaleIn} z-10 text-xs md:text-sm font-bold font-mono\`;
                        nodeEl.style.left = \`calc(\${node.x}% - 24px)\`;
                        nodeEl.style.top = \`\${node.y}px\`;
                        
                        // Small label for the function call
                        const labelHtml = \`<span class="text-[9px] \${isBase ? 'text-green-500/70' : 'text-fuchsia-300/70'} absolute -top-5 bg-black/50 px-1 rounded whitespace-nowrap">F(\${node.n})</span>\`;
                        nodeEl.innerHTML = labelHtml + (isBase ? node.n : '...');
                        
                        if (!isBase) {
                             // Update value visually slightly later to simulate return
                             setTimeout(() => {
                                 const el = document.getElementById('fib-node-' + node.id);
                                 if(el) {
                                     el.innerHTML = labelHtml + calculateFib(node.n);
                                     el.className = el.className.replace('text-fuchsia-100', 'text-fuchsia-300').replace('bg-fuchsia-500/20', 'bg-purple-600/30');
                                 }
                             }, 1200);
                        }

                        canvas.appendChild(nodeEl);
                        
                        fibTimer = setTimeout(drawNextFibNode, isBase ? 100 : 250);
                    }
                </script>
            `
        },
        {
            id: 904,
            title: "Aula 44: Stack Overflow",
            duration: "60 min",
            objectives: ["Pilha de Execução", "Memória", "Loops infinitos recursivos"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Perigo: Stack Overflow</h2>
                    <p class="text-gray-300">
                        O que acontece se <strong>esquecermos o Caso Base</strong>? A função chamará a si mesma infinitamente, enchendo a Memória RAM até o navegador ou sistema operacional forçar a parada (Crash).
                    </p>
                    
                    <div class="lab-box border-red-500/30 relative overflow-hidden" id="crash-sim-box">
                        <div class="flex items-center justify-between mb-4 relative z-10">
                            <h3 class="font-bold text-lg text-red-500"><i class="fas fa-radiation mr-2"></i>Laboratório: Crash Simulator</h3>
                            <button onclick="startCrash()" id="btn-crash" class="bg-red-600 hover:bg-red-500 text-white py-1 px-4 text-sm rounded shadow-[0_0_15px_rgba(220,38,38,0.5)] transition font-bold"><i class="fas fa-bomb mr-2"></i>Executar Loop Infinito</button>
                        </div>
                        
                        <div class="grid md:grid-cols-2 gap-6 relative z-10">
                            <div class="code-editor p-4 text-sm">
                                <span class="syntax-keyword">def</span> falhaCatastrofica()<br>
                                &nbsp;&nbsp;<span class="syntax-comment">// Ops! Esqueci o caso base...</span><br>
                                &nbsp;&nbsp;<span class="syntax-keyword">return</span> falhaCatastrofica()<br>
                                
                                
                                <div class="mt-8 text-center">
                                    <div class="text-xs text-gray-500 uppercase tracking-widest mb-1">Uso de Memória RAM</div>
                                                                        <div id="ram-text" class="text-xs font-mono mt-1 text-gray-400">0 MB / 8000 MB</div>
                                </div>
                            </div>
                            
                            <div class="bg-black/80 rounded-xl border border-red-500/20 p-4 h-[200px] flex flex-col justify-end relative shadow-inner overflow-hidden">
                                <div id="crash-stack" class="flex flex-col-reverse gap-1 overflow-visible w-full absolute bottom-0 max-h-full">
                                    <!-- Stack items -->
                                </div>
                                <div id="crash-overlay" class="absolute inset-0 bg-red-600/30 flex flex-col items-center justify-center opacity-0 transition-opacity duration-300" style="z-index: -1;">
                                    <i class="fas fa-skull text-6xl text-red-500 drop-shadow-[0_0_20px_rgba(220,38,38,1)] animate-bounce"></i>
                                    <span class="mt-4 font-bold text-white text-xl uppercase tracking-widest drop-shadow-md">Stack Overflow</span>
                                    <button onclick="resetCrash()" class="mt-4 bg-white text-red-600 px-4 py-1 rounded text-sm font-bold shadow-lg hover:bg-gray-200 transition">Reset System</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <script>
                    var crashInterval;
                    var ramUsage = 0;
                    var stackFrames = 0;
                    
                    function resetCrash() {
                        clearInterval(crashInterval);
                        ramUsage = 0;
                        stackFrames = 0;
                        document.getElementById('ram-bar').style.width = '0%';
                        document.getElementById('ram-text').innerText = '0 MB / 8000 MB';
                        document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-gray-400';
                        document.getElementById('crash-stack').innerHTML = '';
                        document.getElementById('crash-overlay').classList.replace('opacity-100', 'opacity-0');
                        setTimeout(() => document.getElementById('crash-overlay').style.zIndex = '-1', 300);
                        document.getElementById('crash-sim-box').classList.remove('animate-pulse');
                        const btn = document.getElementById('btn-crash');
                        btn.disabled = false;
                        btn.className = "bg-red-600 hover:bg-red-500 text-white py-1 px-4 text-sm rounded shadow-[0_0_15px_rgba(220,38,38,0.5)] transition font-bold";
                    }

                    function startCrash() {
                        const btn = document.getElementById('btn-crash');
                        btn.disabled = true;
                        btn.className = "bg-gray-600 text-gray-400 py-1 px-4 text-sm rounded cursor-not-allowed";
                        document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-gray-400';
                        
                        const stackContainer = document.getElementById('crash-stack');
                        stackContainer.innerHTML = '';
                        ramUsage = 0;
                        stackFrames = 0;
                        
                        crashInterval = setInterval(() => {
                            // Add memory
                            ramUsage += Math.floor(Math.random() * 300) + 100;
                            const percent = Math.min((ramUsage / 8000) * 100, 100);
                            
                            document.getElementById('ram-bar').style.width = percent + '%';
                            document.getElementById('ram-text').innerText = Math.min(ramUsage, 8000) + ' MB / 8000 MB';
                            
                            // Visual effects as memory fills
                            if(percent > 50) document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-yellow-500 font-bold';
                            if(percent > 80) document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-red-500 font-bold animate-pulse';
                            if(percent > 90) document.getElementById('crash-sim-box').classList.add('animate-pulse');
                            
                            // Add stack frame visual
                            stackFrames++;
                            const frame = document.createElement('div');
                            frame.className = 'w-full h-4 bg-red-500/30 border-b border-red-500/50 text-[10px] font-mono leading-none flex items-center justify-center text-red-200 flex-shrink-0';
                            frame.innerText = 'stack_frame_0x' + Math.floor(Math.random()*99999).toString(16).padStart(5, '0');
                            stackContainer.appendChild(frame);
                            
                            // Keep max 20 visual frames so DOM doesn't actually crash
                            if(stackContainer.children.length > 20) {
                                stackContainer.removeChild(stackContainer.firstChild);
                            }
                            
                            // Check for crash
                            if (ramUsage >= 8000) {
                                clearInterval(crashInterval);
                                document.getElementById('crash-overlay').style.zIndex = '50';
                                document.getElementById('crash-overlay').classList.replace('opacity-0', 'opacity-100');
                                document.getElementById('ram-text').innerText = 'FATAL ERROR: STACK OVERFLOW';
                                document.getElementById('ram-text').className = 'text-xs font-mono mt-1 text-red-500 font-bold text-center border border-red-500 bg-red-500/20 px-2 py-1 rounded inline-block';
                            }
                        }, 50);
                    }
                </script>
            `
        },
        {
            id: 905,
            title: "Aula 45: Torre de Hanoi",
            duration: "60 min",
            objectives: ["Problema complexo", "Solução elegante", "Jogo"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Torre de Hanoi</h2>
                    <p class="text-gray-300">
                        O objetivo é mover todos os discos da Torre A para a Torre C. 
                        <strong>Regra de ouro:</strong> Um disco maior nunca pode ficar sobre um disco menor.
                    </p>
                    
                    <div class="lab-box border-indigo-500/30">
                        <div class="flex items-center justify-between mb-8">
                            <h3 class="font-bold text-lg text-indigo-400"><i class="fas fa-chess-rook mr-2"></i>Laboratório: Torre de Hanoi</h3>
                            <button onclick="solveHanoi()" id="btn-solve-hanoi" class="btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-indigo-500/30"><i class="fas fa-robot mr-2"></i>Resolver com Recursão</button>
                        </div>
                        
                        <div class="flex justify-center gap-6 md:gap-16 relative h-[220px]" id="hanoi-container">
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(0)">
                                                                <div id="hanoi-tower-0" class="flex flex-col-reverse items-center justify-start w-full absolute bottom-0 gap-1 pb-1 pointer-events-none z-10">
                                    <!-- Discos iniciais -->
                                </div>
                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre A</div>
                             </div>
                             
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(1)">
                                                                                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre B</div>
                             </div>
                             
                             <div class="flex flex-col-reverse items-center justify-start w-24 md:w-32 h-full border-b-4 border-white/40 relative cursor-pointer" onclick="clickTower(2)">
                                                                                                <div class="absolute -bottom-10 text-xs font-bold text-gray-400 uppercase tracking-widest bg-black/50 px-3 py-1 rounded">Torre C <i class="fas fa-flag-checkered ml-1 text-green-400/80"></i></div>
                             </div>
                        </div>
                        
                        <div class="mt-20 bg-black/60 p-4 rounded-xl border border-white/10 flex justify-between items-center h-24 shadow-inner relative">
                            <div class="font-mono text-xs text-indigo-300 w-full h-full flex flex-col justify-center leading-relaxed" id="hanoi-log">
                                <span>Aguardando movimento...<br>Clique em uma torre para selecionar o disco do topo, depois clique em outra torre para mover.</span>
                            </div>
                            <div class="flex flex-col items-end ml-4 border-l border-white/10 pl-6 h-full justify-center">
                                <span class="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Movimentos</span>
                                <span id="hanoi-moves" class="text-3xl font-mono font-bold text-white leading-none">0</span>
                                <button onclick="resetHanoi()" class="mt-2 text-[10px] text-gray-400 bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded transition uppercase"><i class="fas fa-redo mr-1"></i>Resetar</button>
                            </div>
                        </div>
                    </div>
                </div>

                <style>
                    .hanoi-disk { transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.2s; }
                    .hanoi-disk.selected { transform: translateY(-40px); filter: drop-shadow(0 0 15px rgba(255,255,255,0.6)); z-index: 50; }
                </style>    
                <script>
                    var hanoiTowers = [[3,2,1], [], []];
                    var hanoiMoves = 0;
                    var selectedTower = null;
                    var isHanoiSolving = false;
                    
                    const diskWidths = {
                        3: 'w-[90%] md:w-28 bg-indigo-700 h-6',
                        2: 'w-[70%] md:w-20 bg-purple-600 h-6',
                        1: 'w-[50%] md:w-12 bg-violet-500 h-6'
                    };

                    function renderHanoi() {
                        for(let i=0; i<3; i++) {
                            const tDiv = document.getElementById('hanoi-tower-'+i);
                            tDiv.innerHTML = '';
                            
                            hanoiTowers[i].forEach((diskSize, idx) => {
                                const d = document.createElement('div');
                                d.className = \`hanoi-disk rounded \${diskWidths[diskSize]} shadow-md border border-white/20\`;
                                
                                // if this is the top disk of the selected tower
                                if (selectedTower === i && idx === hanoiTowers[i].length - 1) {
                                    d.classList.add('selected');
                                }
                                tDiv.appendChild(d);
                            });
                        }
                        document.getElementById('hanoi-moves').innerText = hanoiMoves;
                        
                        // Check win
                        if (hanoiTowers[2].length === 3 && !isHanoiSolving) {
                            document.getElementById('hanoi-log').innerHTML = '<span class="text-green-400 font-bold text-lg"><i class="fas fa-trophy mr-2 text-yellow-400"></i>Você venceu! Torre concluída com sucesso.</span>';
                        }
                    }

                    function clickTower(tIndex) {
                        if (isHanoiSolving) return;
                        const log = document.getElementById('hanoi-log');
                        
                        // Selecting a disk
                        if (selectedTower === null) {
                            if (hanoiTowers[tIndex].length === 0) return; // empty tower
                            selectedTower = tIndex;
                            log.innerHTML = \`<span class="text-gray-400">Disco selecionado da Torre \${['A','B','C'][tIndex]}.<br>Selecione a torre de destino para o movimento.</span>\`;
                        } 
                        // Moving a disk
                        else {
                            if (selectedTower === tIndex) {
                                // deselect
                                selectedTower = null;
                                log.innerHTML = \`<span class="text-gray-400">Seleção cancelada.</span>\`;
                            } else {
                                const movingDisk = hanoiTowers[selectedTower][hanoiTowers[selectedTower].length - 1];
                                const targetTopDisk = hanoiTowers[tIndex][hanoiTowers[tIndex].length - 1] || 999;
                                
                                if (movingDisk > targetTopDisk) {
                                    log.innerHTML = \`<span class="text-red-400 font-bold bg-red-500/10 px-2 py-1 rounded inline-block"><i class="fas fa-times-circle mr-1"></i>Movimento Inválido: Não pode colocar disco maior sobre menor!</span>\`;
                                    selectedTower = null;
                                } else {
                                    // Valid move
                                    hanoiTowers[tIndex].push(hanoiTowers[selectedTower].pop());
                                    hanoiMoves++;
                                    log.innerHTML = \`<span class="text-indigo-300">Disco movido para Torre \${['A','B','C'][tIndex]}.</span>\`;
                                    selectedTower = null;
                                }
                            }
                        }
                        renderHanoi();
                    }

                    function resetHanoi() {
                        isHanoiSolving = false;
                        hanoiTowers = [[3,2,1], [], []];
                        hanoiMoves = 0;
                        selectedTower = null;
                        document.getElementById('hanoi-log').innerHTML = '<span>Aguardando movimento...<br>Clique em uma torre para selecionar o disco.</span>';
                        document.getElementById('btn-solve-hanoi').disabled = false;
                        document.getElementById('btn-solve-hanoi').className = "btn-primary py-1.5 px-4 text-sm rounded shadow-lg shadow-indigo-500/30 transition";
                        renderHanoi();
                    }

                    // Auto Solve
                    var solveMoves = [];
                    function hanoiRecursive(n, source, target, auxiliary) {
                        if (n > 0) {
                            hanoiRecursive(n - 1, source, auxiliary, target);
                            solveMoves.push({s: source, t: target, d: n});
                            hanoiRecursive(n - 1, auxiliary, target, source);
                        }
                    }

                    function solveHanoi() {
                        resetHanoi();
                        isHanoiSolving = true;
                        
                        const btn = document.getElementById('btn-solve-hanoi');
                        btn.disabled = true;
                        btn.className = "bg-gray-600 text-gray-400 py-1.5 px-4 text-sm rounded cursor-not-allowed";
                        
                        solveMoves = [];
                        hanoiRecursive(3, 0, 2, 1); // 3 disks from A(0) to C(2) auxiliary B(1)
                        
                        let moveIdx = 0;
                        const log = document.getElementById('hanoi-log');
                        
                        function executeNextMove() {
                            if (!isHanoiSolving) return; // user cancelled/reset
                            
                            if (moveIdx >= solveMoves.length) {
                                log.innerHTML = '<span class="text-green-400 font-bold bg-green-500/10 px-3 py-2 rounded inline-block border border-green-500/30"><i class="fas fa-robot mr-2"></i>Resolução Automática Concluída! <br><span class="text-xs text-green-500 font-normal">O algoritmo recursivo encontrou a solução com (2^n - 1) = 7 movimentos perfeitos.</span></span>';
                                isHanoiSolving = false;
                                return;
                            }
                            
                            const move = solveMoves[moveIdx];
                            
                            // Visual highlight select
                            selectedTower = move.s;
                            renderHanoi();
                            log.innerHTML = \`<span class="text-purple-400">Passo Recursivo \${moveIdx+1}/7:<br><i class="fas fa-arrow-right mx-2"></i>Mover disco do topo da Torre \${['A','B','C'][move.s]} para Torre \${['A','B','C'][move.t]}</span>\`;
                            
                            setTimeout(() => {
                                if (!isHanoiSolving) return;
                                // actual move
                                hanoiTowers[move.t].push(hanoiTowers[move.s].pop());
                                hanoiMoves++;
                                selectedTower = null;
                                renderHanoi();
                                
                                moveIdx++;
                                setTimeout(executeNextMove, 800); // Wait bit before next move select
                            }, 500); // Time moving disc is selected
                        }
                        
                        executeNextMove();
                    }

                    // Initial render safely after DOM load
                    setTimeout(renderHanoi, 100);
                </script>
            `
        }
    ]
};
