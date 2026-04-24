export const module11 = {
    id: 11,
    title: "Módulo 11: Orientação a Objetos",
    description: "Classes, Objetos e Paradigma OO",
    icon: "fa-project-diagram",
    color: "from-blue-600 to-indigo-600",
    lessons: [
        {
            id: 1101,
            title: "Aula 51: Classes e Objetos",
            duration: "60 min",
            objectives: ["Molde vs Instância", "Abstração", "Mundo Real"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Classes e Objetos</h2>
                    <p>A Classe é a planta da casa. O Objeto é a casa construída.</p>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="glass p-4 text-center border border-blue-400/50">
                            <i class="fas fa-file-blueprint text-4xl text-blue-400 mb-2"></i>
                            <h3 class="font-bold text-blue-400">Classe (Carro)</h3>
                            <ul class="text-xs text-left mt-2 pl-4 list-disc text-gray-400">
                                <li>Cor</li>
                                <li>Modelo</li>
                                <li>Acelerar()</li>
                            </ul>
                        </div>
                        <div class="glass p-4 text-center border border-green-400/50">
                            <i class="fas fa-car text-4xl text-green-400 mb-2"></i>
                            <h3 class="font-bold text-green-400">Objeto (Ferrari)</h3>
                            <ul class="text-xs text-left mt-2 pl-4 list-disc text-gray-400">
                                <li>Vermelho</li>
                                <li>F50</li>
                                <li>VRUUUM!</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1102,
            title: "Aula 52: Atributos e Métodos",
            duration: "60 min",
            objectives: ["Características (Dados)", "Ações (Funções)", "this / self"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Atributos e Métodos</h2>
                    <p>O que o objeto TEM e o que ele FAZ.</p>
                    
                    <div class="code-editor p-4">
                        <span class="syntax-keyword">classe</span> Heroi {<br>
                        &nbsp;&nbsp;<span class="syntax-comment">// Atributos</span><br>
                        &nbsp;&nbsp;nome: texto<br>
                        &nbsp;&nbsp;hp: inteiro<br><br>
                        &nbsp;&nbsp;<span class="syntax-comment">// Método</span><br>
                        &nbsp;&nbsp;<span class="syntax-keyword">metodo</span> atacar() {<br>
                        &nbsp;&nbsp;&nbsp;&nbsp;<span class="syntax-keyword">print</span>(this.nome + " atacou!")<br>
                        &nbsp;&nbsp;}<br>
                        }
                    </div>
                </div>
            `
        },
        {
            id: 1103,
            title: "Aula 53: Encapsulamento",
            duration: "60 min",
            objectives: ["Proteção de dados", "Privado vs Público", "Getters e Setters"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Encapsulamento</h2>
                    <p>Não deixe ninguém mexer nos fios desencapados do seu objeto. Use uma capa!</p>
                    
                    <div class="glass p-6 flex items-center gap-4">
                         <div class="p-4 border border-red-500 rounded bg-red-500/10">
                            <i class="fas fa-lock"></i> Saldo Bancário
                         </div>
                         <i class="fas fa-arrow-right"></i>
                         <div class="text-sm">Só acessível via <span class="text-green-400 font-mono">depositar()</span> ou <span class="text-green-400 font-mono">sacar()</span>.</div>
                    </div>
                </div>
            `
        },
        {
            id: 1104,
            title: "Aula 54: Herança",
            duration: "60 min",
            objectives: ["Reuso de código", "Pai e Filho", "Extends"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Herança</h2>
                    <p>Cachorro É UM Animal. Carro É UM Veículo.</p>
                    
                    <div class="text-center">
                        <div class="inline-block p-4 border border-white/20 rounded mb-4">
                            <i class="fas fa-paw"></i> Animal (Comer, Dormir)
                        </div>
                        <div class="flex justify-center gap-8">
                            <div class="relative">
                                                                <div class="p-3 border border-white/20 rounded bg-white/5">
                                    <i class="fas fa-dog"></i> Cachorro<br><span class="text-xs text-gray-400">+ Latir()</span>
                                </div>
                            </div>
                            <div class="relative">
                                                                <div class="p-3 border border-white/20 rounded bg-white/5">
                                    <i class="fas fa-cat"></i> Gato<br><span class="text-xs text-gray-400">+ Miar()</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: 1105,
            title: "Aula 55: Polimorfismo",
            duration: "60 min",
            objectives: ["Múltiplas formas", "Sobrescrita", "Flexibilidade"],
            content: `
                <div class="space-y-6">
                    <h2 class="text-3xl font-bold">Polimorfismo</h2>
                    <p>O mesmo método se comporta diferente em objetos diferentes.</p>
                    
                    <div class="lab-box">
                        <button onclick="playSound('dog')" class="btn-primary m-2">Animal 1 (Cão)</button>
                        <button onclick="playSound('cat')" class="btn-primary m-2">Animal 2 (Gato)</button>
                        <button onclick="playSound('cow')" class="btn-primary m-2">Animal 3 (Vaca)</button>
                                            </div>
                </div>
                <script>
                    function playSound(type) {
                        const sounds = {
                            dog: "Au Au!",
                            cat: "Miau!",
                            cow: "Muuu!"
                        };
                        document.getElementById('poly-out').innerText = "animal.falar() -> " + sounds[type];
                    }
                </script>
            `
        }
    ]
};
